let selectedAmbientId = null;

async function deleteSelectedAmbient() {
  if (!selectedAmbientId) return;

  const inspectionsResponse = await fetch(
    `/api/v1/roomsInspection/${selectedAmbientId}`,
    {
      method: "DELETE",
    }
  );

  if (!inspectionsResponse.ok) {
    if (typeof showToast === "function")
      showToast("Erro ao excluir inspeções do ambiente");
    return;
  }

  const response = await fetch(`/api/v1/rooms/${selectedAmbientId}`, {
    method: "DELETE",
  });

  if (response.ok) {
    document.getElementById("delete-confirm-popup").style.display = "none";
    const row = document
      .querySelector(
        `.popup-option.delete-btn[data-room-id="${selectedAmbientId}"]`
      )
      ?.closest(".ambient-row");
    if (row) row.remove();
    if (typeof showToast === "function")
      showToast("Ambiente excluído com sucesso!");
    selectedAmbientId = null;
  } else {
    if (typeof showToast === "function") showToast("Erro ao excluir ambiente");
  }
}

document.addEventListener("DOMContentLoaded", function () {
  const searchInput = document.getElementById("user-search");
  const rowsContainer = document.getElementById("ambients-table-content");
  let allRows = Array.from(document.querySelectorAll(".ambient-row"));
  const sortHeader = document.getElementById("sort-ambient-name");
  const sortIcon = sortHeader ? sortHeader.querySelector("i") : null;
  let currentSortDirection = "asc";

  function filterRows() {
    const query = searchInput.value.trim().toLowerCase();
    allRows.forEach((row) => {
      const name = row.getAttribute("data-name");
      const observation = row.getAttribute("data-observation");
      row.style.display =
        name.includes(query) || observation.includes(query) ? "" : "none";
    });
  }

  function sortRows(columnDataAttribute, direction) {
    allRows.sort((a, b) => {
      const valA = a.getAttribute(columnDataAttribute);
      const valB = b.getAttribute(columnDataAttribute);
      return direction === "asc"
        ? valA.localeCompare(valB)
        : valB.localeCompare(valA);
    });
    allRows.forEach((row) => rowsContainer.appendChild(row));
  }

  if (sortHeader) {
    sortHeader.addEventListener("click", function () {
      currentSortDirection = currentSortDirection === "asc" ? "desc" : "asc";
      this.setAttribute("data-sort-direction", currentSortDirection);
      if (sortIcon) {
        sortIcon.classList.toggle(
          "rotate-180",
          currentSortDirection === "desc"
        );
      }
      const columnToSort = this.getAttribute("data-sort-column");
      sortRows(columnToSort, currentSortDirection);
    });
  }

  if (searchInput) searchInput.addEventListener("input", filterRows);
  filterRows();

  document.querySelectorAll(".popup-option.edit-btn").forEach((btn) => {
    btn.addEventListener("click", function (e) {
      e.stopPropagation();
      const roomId =
        this.getAttribute("data-ambient-id") ||
        this.getAttribute("data-room-id");
      const placeId =
        this.getAttribute("data-place-id") || this.getAttribute("data-placeId");
      if (roomId && placeId) {
        window.location.href = `/roomForm/${roomId}?placeId=${placeId}`;
      } else if (roomId) {
        window.location.href = `/roomForm/${roomId}`;
      } else {
        showToast && showToast("Erro ao obter dados do ambiente");
      }
    });
  });

  document.querySelectorAll(".popup-option.delete-btn").forEach((btn) => {
    btn.addEventListener("click", function (e) {
      e.stopPropagation();
      selectedAmbientId = this.getAttribute("data-room-id");
      document.getElementById("delete-confirm-popup").style.display = "flex";
      document
        .querySelectorAll(".popup-menu")
        .forEach((menu) => menu.classList.remove("active"));
    });
  });
});
