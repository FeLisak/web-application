let selectedInspectionId = null;

async function deleteSelectedInspection() {
  if (!selectedInspectionId) return;
  const response = await fetch(`/api/v1/inspections/${selectedInspectionId}`, {
    method: "DELETE",
  });
  if (response.ok) {
    document.getElementById("delete-confirm-popup").style.display = "none";
    const row = document
      .querySelector(
        `.popup-option.delete-btn[data-inspection-id="${selectedInspectionId}"]`
      )
      ?.closest(".inspection-row");
    if (row) row.remove();
    showToast("Inspeção excluída com sucesso!");
    selectedInspectionId = null;
  } else {
    showToast("Erro ao excluir inspeção");
  }
}

document.addEventListener("DOMContentLoaded", function () {
  document.addEventListener("click", function (event) {
    if (event.target.closest(".dots-btn")) {
      event.stopPropagation();
      const btn = event.target.closest(".dots-btn");
      const popupMenu = btn.parentElement.querySelector(".popup-menu");
      document.querySelectorAll(".popup-menu").forEach((menu) => {
        if (menu !== popupMenu) menu.classList.remove("active");
      });
      const rect = btn.getBoundingClientRect();
      popupMenu.classList.add("active");
      if (window.innerWidth <= 600) {
        popupMenu.style.top = `${rect.top}px`;
        popupMenu.style.left = "";
        popupMenu.style.right = `${window.innerWidth - rect.left + 12}px`;
      } else {
        popupMenu.style.top = `${rect.top}px`;
        popupMenu.style.right = "";
        popupMenu.style.left = `${rect.right + 12}px`;
      }
      return;
    }
    document
      .querySelectorAll(".popup-menu")
      .forEach((menu) => menu.classList.remove("active"));
  });

  document.querySelectorAll(".popup-option.edit-btn").forEach((btn) => {
    btn.addEventListener("click", function (e) {
      e.stopPropagation();
      selectedInspectionId = this.getAttribute("data-inspection-id");
      window.location.href = `/inspectionForm/${selectedInspectionId}`;
    });
  });
  document.querySelectorAll(".popup-option.download-btn").forEach((btn) => {
    btn.addEventListener("click", function (e) {
      e.stopPropagation();
      selectedInspectionId = this.getAttribute("data-inspection-id");
      document.getElementById("download-popup").style.display = "flex";
      document
        .querySelectorAll(".popup-menu")
        .forEach((menu) => menu.classList.remove("active"));
    });
  });
  document.querySelectorAll(".popup-option.delete-btn").forEach((btn) => {
    btn.addEventListener("click", function (e) {
      e.stopPropagation();
      selectedInspectionId = this.getAttribute("data-inspection-id");
      document.getElementById("delete-confirm-popup").style.display = "flex";
      document
        .querySelectorAll(".popup-menu")
        .forEach((menu) => menu.classList.remove("active"));
    });
  });
  document.querySelectorAll(".popup-option.visualizar-btn").forEach((btn) => {
    btn.addEventListener("click", function () {
      const inspectionId = this.getAttribute("data-inspection-id");
      if (inspectionId) {
        window.location.href = `/inspectionForm/${inspectionId}`;
      }
    });
  });

  const searchInput = document.getElementById("user-search");
  const rowsContainer = document.getElementById("inspections-table-content");
  let allRows = Array.from(document.querySelectorAll(".inspection-row"));
  const statusFilter = document.getElementById("status-filter");
  const sortHeader = document.getElementById("sort-inspection-title");
  const sortIcon = sortHeader ? sortHeader.querySelector("i") : null;

  let currentSortDirection = "asc";

  function normalize(str) {
    return (str || "")
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .trim();
  }

  function filterRows() {
    const searchInput = document.getElementById("user-search");
    const query = searchInput ? searchInput.value.trim().toLowerCase() : "";
    const selectedStatus = normalize(window.selectedStatusFilter);

    document.querySelectorAll(".inspection-row").forEach((row) => {
      const title = row.getAttribute("data-title") || "";
      const cep = row.getAttribute("data-cep") || "";
      const type = row.getAttribute("data-type") || "";
      const status = normalize(row.getAttribute("data-status"));

      const matchesSearch =
        !query ||
        title.toLowerCase().includes(query) ||
        cep.toLowerCase().includes(query) ||
        type.toLowerCase().includes(query);

      const matchesStatus = !selectedStatus || status === selectedStatus;

      row.style.display = matchesSearch && matchesStatus ? "" : "none";
    });
  }

  window.filterRows = filterRows;
  window.selectedStatusFilter = window.selectedStatusFilter || "";

  function sortRows(columnDataAttribute, sortDirection) {
    allRows.sort((a, b) => {
      const valA = a.getAttribute(columnDataAttribute);
      const valB = b.getAttribute(columnDataAttribute);

      return sortDirection === "asc"
        ? valA.localeCompare(valB)
        : valB.localeCompare(valA);
    });

    allRows.forEach((row) => {
      rowsContainer.appendChild(row);
    });
  }

  if (sortHeader) {
    sortHeader.addEventListener("click", function () {
      currentSortDirection = currentSortDirection === "asc" ? "desc" : "asc";
      this.setAttribute("data-sort-direction", currentSortDirection);

      if (sortIcon) {
        if (currentSortDirection === "asc") {
          sortIcon.classList.remove("rotate-180");
        } else {
          sortIcon.classList.add("rotate-180");
        }
      }

      const columnToSort = this.getAttribute("data-sort-column");
      sortRows(columnToSort, currentSortDirection);
    });
  }

  if (searchInput) {
    searchInput.addEventListener("input", filterRows);
  }

  filterRows();

  const cancelBtn = document.getElementById("download-popup-cancel-btn");
  if (cancelBtn) {
    cancelBtn.addEventListener("click", function () {
      document.getElementById("download-popup").style.display = "none";
    });
  }

  document.addEventListener("click", function (event) {
    const popupOverlay = document.getElementById("download-popup");
    if (!popupOverlay || popupOverlay.style.display === "none") return;
    if (event.target === popupOverlay) {
      popupOverlay.style.display = "none";
    }
  });
});

function downloadReport() {
  const select = document.getElementById("download-type-select");
  const type = select ? select.value : "";
  if (!type) {
    alert("Selecione um tipo de arquivo!");
    return;
  }
  if (!selectedInspectionId) {
    alert("Nenhuma inspeção selecionada!");
    return;
  }
  document.getElementById("download-popup").style.display = "none";

  if (type === "pdf") {
    window.location.href = `/api/v1/inspections/${selectedInspectionId}/download/pdf`;
  } else if (type === "xlsx") {
    window.location.href = `/api/v1/inspections/${selectedInspectionId}/download/xlsx`;
  }
}

if (typeof filterRows === "function") filterRows();
