document.addEventListener("DOMContentLoaded", async function () {
  const cepInput = document.querySelector('input[name="cep"]');
  const logradouroInput = document.querySelector('input[name="street"]');
  const bairroInput = document.querySelector('input[name="neighborhood"]');
  const cidadeInput = document.querySelector('input[name="city"]');
  const ufSelect = document.querySelector('select[name="state"]');
  const numeroInput = document.querySelector('input[name="number"]');
  const complementoInput = document.querySelector('input[name="complement"]');
  const form = document.querySelector(".inspection-form");
  const coordinatorDropdown = document.getElementById("id_coordinator");

  let addressUF = "";
  let addressId = null;
  const match = window.location.pathname.match(/\/inspectionForm\/(\w+)/);
  const editingId = match ? match[1] : null;
  if (editingId) {
    const floorplanContainer = document.getElementById(
      "floorplan-preview-container"
    );
    floorplanContainer.innerHTML = "Carregando imagem...";
    try {
      const inspectionRes = await fetch(`/api/v1/inspections/${editingId}`);
      if (!inspectionRes.ok) throw new Error("Erro ao buscar inspeção");
      const inspection = await inspectionRes.json();

      const inspectionFields = [
        "title_inspection",
        "name_building_inspection",
        "id_inspection_type",
        "id_inspection_status",
      ];
      inspectionFields.forEach((field) => {
        const input = document.querySelector(`[name="${field}"]`);
        if (input && inspection[field]) input.value = inspection[field];
      });

      const dateInput = document.querySelector(
        '[name="start_date_inspection"]'
      );
      if (dateInput && inspection.start_date_inspection) {
        const date = new Date(inspection.start_date_inspection);
        const formatted = date.toISOString().split("T")[0];
        dateInput.value = formatted;
      }

      if (inspection.id_inspection_address) {
        addressId = inspection.id_inspection_address;
        const addressRes = await fetch(
          `/api/v1/inspectionAddress/${inspection.id_inspection_address}`
        );
        if (addressRes.ok) {
          const address = await addressRes.json();
          const addressMap = {
            cep_inspection_address: "cep",
            street_inspection_address: "street",
            number_inspection_address: "number",
            neighborhood_inspection_address: "neighborhood",
            reference_inspection_address: "complement",
            city_inspection_address: "city",
            state_inspection_address: "state",
          };
          Object.entries(addressMap).forEach(([dbField, inputName]) => {
            const input = document.querySelector(`[name="${inputName}"]`);
            if (input && address[dbField]) input.value = address[dbField];
          });
          addressUF = address.state_inspection_address || "";
          const cep =
            address.cep_inspection_address || "Endereço não encontrado.";
          if (cep) {
            const viacepRes = await fetch(
              `https://viacep.com.br/ws/${cep}/json/`
            );
            if (viacepRes.ok) {
              const viacepData = await viacepRes.json();
              if (!viacepData.error) {
                if (cidadeInput) {
                  cidadeInput.value = viacepData.localidade;
                }
              }
            }
          }
        }
      }

      if (floorplanContainer) {
        floorplanContainer.innerHTML = "";
        const imgUrl = `/api/v1/inspections/${editingId}/image`;
        const img = document.createElement("img");
        img.src = imgUrl;
        img.alt = "Planta/Croqui";
        img.style.width = "100%";
        img.style.height = "auto";
        img.style.objectFit = "contain";
        floorplanContainer.appendChild(img);
      }
    } catch (err) {
      console.error("Erro ao preencher formulário:", err);
    }
  }

  async function populateUFSelect(selectedUF) {
    const response = await fetch(
      "https://servicodados.ibge.gov.br/api/v1/localidades/estados?orderBy=nome"
    );
    const estados = await response.json();
    ufSelect.innerHTML = '<option value="">UF</option>';
    estados.forEach((estado) => {
      const option = document.createElement("option");
      option.value = estado.sigla;
      option.textContent = estado.sigla;
      ufSelect.appendChild(option);
    });
    if (selectedUF) {
      ufSelect.value = selectedUF;
    }
  }

  await populateUFSelect(addressUF);

  cepInput.addEventListener("input", function () {
    let value = cepInput.value.replace(/\D/g, "");
    if (value.length > 5) {
      value = value.slice(0, 5) + "-" + value.slice(5, 8);
    }
    cepInput.value = value.slice(0, 9);

    const cep = value.replace(/\D/g, "");
    fetch(`https://viacep.com.br/ws/${cep}/json/`)
      .then((response) => response.json())
      .then((data) => {
        if (!data.error) {
          logradouroInput.value = data.logradouro || "";
          bairroInput.value = data.bairro || "";
          cidadeInput.value = data.localidade || "";
          ufSelect.value = data.uf || "";
          numeroInput.value = "";
          complementoInput.value = "";
        }
      });
  });

  form.addEventListener("submit", async function (event) {
    event.preventDefault();
    const formData = new FormData(form);

    let cepValue = formData.get("cep");
    cepValue = cepValue.replace(/\D/g, "");
    formData.set("cep", cepValue);

    const addressData = {
      cep_inspection_address: cepValue,
      street_inspection_address: formData.get("street"),
      number_inspection_address: formData.get("number"),
      neighborhood_inspection_address: formData.get("neighborhood"),
      reference_inspection_address: formData.get("complement"),
      city_inspection_address: formData.get("city"),
      state_inspection_address: formData.get("state"),
    };

    let addressResponse;
    let idAddress = formData.get("id_inspection_address") || addressId;
    if (idAddress) {
      addressResponse = await fetch(`/api/v1/inspectionAddress/${idAddress}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(addressData),
      });
    } else {
      addressResponse = await fetch(`/api/v1/inspectionAddress`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(addressData),
      });
      if (addressResponse.ok) {
        const addressResult = await addressResponse.json();
        formData.set(
          "id_inspection_address",
          addressResult.id_inspection_address
        );
      }
    }

    if (!addressResponse.ok) {
      showToast("Erro ao salvar endereço!");
      return;
    }

    const statusSelect = document.querySelector(
      '[name="id_inspection_status"]'
    );
    const selectedStatusText = statusSelect.options[
      statusSelect.selectedIndex
    ].text
      .trim()
      .toLowerCase();
    if (selectedStatusText === "concluído") {
      const today = new Date().toISOString().split("T")[0];
      formData.set("conclusion_date_inspection", today);
    } else {
      formData.delete("conclusion_date_inspection");
    }

    let url = form.action;
    let method = "POST";
    if (editingId) {
      url = `/api/v1/inspections/${editingId}`;
      method = "PUT";
    }

    try {
      const response = await fetch(url, {
        method: method,
        body: formData,
      });
      if (response.ok) {
        showToast(
          editingId
            ? "Inspeção atualizada com sucesso!"
            : "Inspeção criada com sucesso!"
        );
        setTimeout(() => {
          window.location.href = "/inspections";
        }, 1200);
      } else {
        showToast("Erro ao salvar inspeção!");
      }
    } catch (err) {
      showToast("Erro ao salvar inspeção!");
    }
  });

  document.getElementById("open-inspectors-popup").onclick = function () {
    document.getElementById("inspectors-popup").style.display = "flex";
  };

  document.getElementById("popup-cancel-inspectors").onclick = function () {
    document.getElementById("inspectors-popup").style.display = "none";
  };

  document.getElementById("popup-save-inspectors").onclick = function () {
    const checkboxes = document.querySelectorAll(".inspector-checkbox");
    const selected = [];
    const selectedNames = [];
    checkboxes.forEach((cb) => {
      if (cb.checked) {
        selected.push(cb.value);
        selectedNames.push(cb.parentElement.textContent.trim());
      }
    });

    document.getElementById("id_user_inspection_hidden").value =
      selected.join(",");

    const listDiv = document.getElementById("selected-inspectors-list");
    listDiv.innerHTML = "";
    selectedNames.forEach((name) => {
      const span = document.createElement("span");
      span.className = "badge badge-info";
      span.style.marginRight = "4px";
      span.textContent = name;
      listDiv.appendChild(span);
    });

    const coordinatorDropdown = document.getElementById("id_coordinator");
    if (coordinatorDropdown) {
      coordinatorDropdown.innerHTML =
        '<option value="">Selecione o coordenador</option>';
      selected.forEach((id, index) => {
        const opt = document.createElement("option");
        opt.value = id;
        opt.textContent = selectedNames[index];
        coordinatorDropdown.appendChild(opt);
      });
    }

    document.getElementById("inspectors-popup").style.display = "none";
  };
});
