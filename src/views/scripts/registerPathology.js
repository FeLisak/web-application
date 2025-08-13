async function fetchRoomAndPlace(roomId) {
  let name_room = "";
  let name_place = "";

  const roomRes = await fetch(`/api/v1/rooms/${window.roomId}`);
  if (roomRes.ok) {
    const roomData = await roomRes.json();
    name_room = roomData.name_room || "";
  }

  let id_place = null;
  const roomInspectionRes = await fetch(
    `/api/v1/roomsInspection?room=${window.roomId}`
  );
  if (roomInspectionRes.ok) {
    const inspections = await roomInspectionRes.json();
    if (inspections.length > 0) {
      id_place = inspections[0].id_place;
    }
  }

  if (id_place) {
    const placeRes = await fetch(`/api/v1/places/${id_place}`);
    if (placeRes.ok) {
      const placeData = await placeRes.json();
      name_place = placeData.name_place || "";
    }
  }

  return { ambiente: name_room, edificio: name_place };
}

function setDropdownOptions(
  selectId,
  options,
  placeholder,
  disabled,
  selectedValue = null
) {
  const select = document.getElementById(selectId);
  select.innerHTML = `<option disabled>${placeholder}</option>`;
  options.forEach((opt) => {
    const option = document.createElement("option");
    option.value = opt.value;
    option.textContent = opt.label;
    select.appendChild(option);
  });
  select.disabled = !!disabled;
  if (selectedValue !== null && selectedValue !== undefined) {
    select.value = String(selectedValue);
  } else {
    select.selectedIndex = 0;
  }
}

async function populateSystems(selectedSystemId = null) {
  const res = await fetch("/api/v1/systems");
  const data = await res.json();
  const options = data.map((item) => ({
    value: String(item.id_system),
    label: item.name_system,
  }));

  setDropdownOptions(
    "systemSelect",
    options,
    "Sistemas",
    false,
    selectedSystemId
  );
}

async function populateManifestationsBySystem(
  id_system,
  selectedManifestationId = null
) {
  const manifestationSelect = document.getElementById("manifestationSelect");
  setDropdownOptions("manifestationSelect", [], "Nome da Manifestação", true);
  manifestationSelect.closest(".dropdown").classList.add("disabled");
  if (!id_system) return;

  const res = await fetch(`/api/v1/manifestations/${id_system}`);
  if (res.ok) {
    const data = await res.json();
    const options = data.map((item) => ({
      value: String(item.id_manifestation),
      label: item.name_manifestation,
    }));

    setDropdownOptions(
      "manifestationSelect",
      options,
      "Nome da Manifestação",
      false,
      selectedManifestationId
    );
    manifestationSelect.closest(".dropdown").classList.remove("disabled");
  }
}

document.addEventListener("DOMContentLoaded", async function () {
  const form = document.getElementById("registerPathologyForm");
  const isEdit = form.hasAttribute("data-edit");

  if (window.roomId) {
    const { ambiente, edificio } = await fetchRoomAndPlace(window.roomId);
    document.querySelector('[name="tower_pathology"]').value = edificio;
    document.querySelector('[name="ambiente"]').value = ambiente;
  }

  if (
    isEdit &&
    window.prefillPathology &&
    window.prefillPathology.id_pathology
  ) {
    let id_manifestation = window.prefillPathology.id_manifestation;
    let id_system = null;

    if (id_manifestation) {
      try {
        const manifestationRes = await fetch(
          `/api/v1/manifestations/manifestation/${id_manifestation}`
        );
        if (manifestationRes.ok) {
          const manifestationData = await manifestationRes.json();
          id_system = manifestationData.id_system;
        }
      } catch (err) {
        id_system = null;
      }
    }

    await populateSystems(id_system ? String(id_system) : undefined);

    const systemSelect = document.getElementById("systemSelect");
    if (
      id_system &&
      [...systemSelect.options].some((opt) => opt.value === String(id_system))
    ) {
      systemSelect.value = String(id_system);
    } else {
      systemSelect.selectedIndex = 0;
    }

    await populateManifestationsBySystem(
      id_system,
      id_manifestation ? String(id_manifestation) : undefined
    );
    const manifestationSelect = document.getElementById("manifestationSelect");
    if (
      id_manifestation &&
      [...manifestationSelect.options].some(
        (opt) => opt.value === String(id_manifestation)
      )
    ) {
      manifestationSelect.value = String(id_manifestation);
    } else {
      manifestationSelect.selectedIndex = 0;
    }

    document.querySelector('[name="torre_bloco"]').value =
      window.prefillPathology.tower_pathology || "";

    document.querySelector('[name="description_pathology"]').value =
      window.prefillPathology.description_pathology || "";
  } else {
    await populateSystems();
    setDropdownOptions("manifestationSelect", [], "Nome da Manifestação", true);
    document.querySelector('[name="torre_bloco"]').value = "";
    document.querySelector('[name="description_pathology"]').value = "";
  }

  document
    .getElementById("systemSelect")
    .addEventListener("change", function () {
      const id_system = this.value;
      populateManifestationsBySystem(id_system);
    });

  form.addEventListener("submit", async function (e) {
    e.preventDefault();

    const tower_pathology = document.querySelector(
      '[name="torre_bloco"]'
    ).value;
    const description_pathology = document.querySelector(
      '[name="description_pathology"]'
    ).textContent;
    const id_manifestation = parseInt(
      document.querySelector('[name="id_manifestation"]').value
    );
    const id_app_user = 1;
    const date_pathology = new Date().toISOString();
    const form = document.getElementById("registerPathologyForm");

    const formData = new FormData(form);

    const payload = {
      tower_pathology,
      description_pathology,
      date_pathology,
      id_app_user: parseInt(id_app_user),
      id_manifestation,
      roomId: parseInt(window.roomId),
    };

    formData.set("tower_pathology", payload.tower_pathology);
    formData.set("description_pathology", payload.tower_pathology);
    formData.set("date_pathology", payload.date_pathology);
    formData.set("id_app_user", payload.id_app_user);
    formData.set("roomId", payload.roomId);

    if (
      isEdit &&
      window.prefillPathology &&
      window.prefillPathology.id_pathology
    ) {
      payload.id_pathology = window.prefillPathology.id_pathology;
      await fetch(`/api/v1/pathologies/${payload.id_pathology}`, {
        method: "PUT",
        body: formData,
      });
      window.location.href = `/pathologies/${window.roomId}`;
      return;
    }
    const response = await fetch("/api/v1/pathologies", {
      method: "POST",
      body: formData,
    });

    if (response.ok) {
      window.location.href = `/pathologies/${payload.roomId}`;
    } else {
      alert("Erro ao registrar patologia");
    }
  });

  function getIdPathologyFromUrl() {
    const params = new URLSearchParams(window.location.search);
    return params.get("id_pathology");
  }

  const id_pathology = getIdPathologyFromUrl();
  const savedImagesContainer = document.getElementById(
    "saved-images-container"
  );
  if (id_pathology && savedImagesContainer) {
    try {
      const res = await fetch(`/api/v1/photographiesPathology/${id_pathology}`);
      const data = await res.json();
      if (data) {
        const img = document.createElement("img");
        img.src = `/api/v1/photographies/${data[0].id_photography}`;
        img.alt = "Imagem registrada";
        img.style.maxWidth = "150px";
        img.style.maxHeight = "150px";
        img.style.objectFit = "cover";
        savedImagesContainer.appendChild(img);
      }
    } catch (e) {}
  }
});
