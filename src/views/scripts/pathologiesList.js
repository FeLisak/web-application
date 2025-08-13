let selectedPathologyId = null;

async function deleteSelectedPathology() {
  if (!selectedPathologyId) return;

  const relatedResponse = await fetch(
    `/api/v1/pathologiesroom/${selectedPathologyId}`,
    {
      method: "DELETE",
    }
  );

  if (!relatedResponse.ok) {
    if (typeof showToast === "function")
      showToast("Erro ao excluir relações da patologia");
    return;
  }

  const response = await fetch(`/api/v1/pathologies/${selectedPathologyId}`, {
    method: "DELETE",
  });

  if (response.ok) {
    document.getElementById("delete-confirm-popup").style.display = "none";
    const row = document
      .querySelector(
        `.popup-option.delete-btn[data-pathology-id="${selectedPathologyId}"]`
      )
      ?.closest(".pathology-row");
    if (row) row.remove();
    if (typeof showToast === "function")
      showToast("Patologia excluída com sucesso!");
    selectedPathologyId = null;
  } else {
    if (typeof showToast === "function") showToast("Erro ao excluir patologia");
  }
}

document.addEventListener("DOMContentLoaded", function () {
  const searchInput = document.getElementById("user-search");
  const rowsContainer = document.getElementById("pathologies-table-content");
  let allRows = Array.from(document.querySelectorAll(".pathology-row"));
  const sortHeader = document.getElementById("sort-pathology-header");
  const sortIcon = sortHeader ? sortHeader.querySelector("i") : null;
  let currentSortDirection = "asc";

  function filterRows() {
    const query = searchInput.value.trim().toLowerCase();
    allRows.forEach((row) => {
      const header = row.getAttribute("data-header");
      const description = row.getAttribute("data-description");
      row.style.display =
        header.includes(query) || description.includes(query) ? "" : "none";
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

  document.querySelectorAll(".popup-option.delete-btn").forEach((btn) => {
    btn.addEventListener("click", function (e) {
      e.stopPropagation();
      selectedPathologyId = this.getAttribute("data-pathology-id");
      document.getElementById("delete-confirm-popup").style.display = "flex";
      document
        .querySelectorAll(".popup-menu")
        .forEach((menu) => menu.classList.remove("active"));
    });
  });

  const confirmBtn = document.getElementById("popup-confirm-btn");
  if (confirmBtn) {
    confirmBtn.onclick = function (e) {
      e.stopPropagation();
      deleteSelectedPathology();
    };
  }

  document.querySelectorAll(".popup-option.edit-btn").forEach((btn) => {
    btn.addEventListener("click", function (e) {
      e.stopPropagation();
      const pathologyId = this.getAttribute("data-pathology-id");
      const roomId = this.getAttribute("data-room-id");
      if (pathologyId && roomId) {
        window.location.href = `/registerPathology/${roomId}?id_pathology=${pathologyId}`;
      }
    });
  });
});
