let selectedBuildingId = null;

async function deleteSelectedBuilding() {
  if (!selectedBuildingId) return;

  const inspectionsResponse = await fetch(
    `/api/v1/placesInspection/${selectedBuildingId}`,
    {
      method: "DELETE",
    }
  );

  if (!inspectionsResponse.ok) {
    if (typeof showToast === "function")
      showToast("Erro ao excluir inspeções do prédio");
    return;
  }

  const response = await fetch(`/api/v1/places/${selectedBuildingId}`, {
    method: "DELETE",
  });

  if (response.ok) {
    document.getElementById("delete-confirm-popup").style.display = "none";
    const row = document
      .querySelector(
        `.popup-option.delete-btn[data-building-id="${selectedBuildingId}"]`
      )
      ?.closest(".building-row");
    if (row) row.remove();
    if (typeof showToast === "function")
      showToast("Prédio excluído com sucesso!");
    selectedBuildingId = null;
  } else {
    if (typeof showToast === "function") showToast("Erro ao excluir prédio");
  }
}

document.addEventListener("DOMContentLoaded", function () {
  const searchInput = document.getElementById("user-search");
  const rowsContainer = document.getElementById("buildings-table-content");
  let allRows = Array.from(document.querySelectorAll(".building-row"));
  const sortHeader = document.getElementById("sort-building-name");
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
      const buildingId = this.getAttribute("data-building-id");
      const inspectionId = this.getAttribute("data-inspection-id");
      if (buildingId && inspectionId) {
        window.location.href = `/placeForm/${buildingId}?inspectionId=${inspectionId}`;
      } else if (buildingId) {
        showToast("Erro ao obter dados do prédio");
      }
    });
  });
  document.querySelectorAll(".popup-option.delete-btn").forEach((btn) => {
    btn.addEventListener("click", function (e) {
      e.stopPropagation();
      selectedBuildingId = this.getAttribute("data-building-id");
      document.getElementById("delete-confirm-popup").style.display = "flex";
      document
        .querySelectorAll(".popup-menu")
        .forEach((menu) => menu.classList.remove("active"));
    });
  });
});
