let selectedUserId = null;

async function deleteSelectedUser() {
  if (!selectedUserId) return;
  const response = await fetch(`/api/v1/users/${selectedUserId}`, {
    method: "DELETE",
  });
  if (response.ok) {
    document.getElementById("delete-confirm-popup").style.display = "none";
    const row = document
      .querySelector(
        `.popup-option.delete-btn[data-user-id="${selectedUserId}"]`
      )
      ?.closest(".user-row");
    if (row) row.remove();
    showToast("Usuário excluído com sucesso!");
    selectedUserId = null;
  } else {
    showToast("Erro ao excluir usuário");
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
    });
  });
  document.querySelectorAll(".popup-option.delete-btn").forEach((btn) => {
    btn.addEventListener("click", function (e) {
      e.stopPropagation();
      selectedUserId = this.getAttribute("data-user-id");
      document.getElementById("delete-confirm-popup").style.display = "flex";
      document
        .querySelectorAll(".popup-menu")
        .forEach((menu) => menu.classList.remove("active"));
    });
  });

  const searchInput = document.getElementById("user-search");
  const rowsContainer = document.getElementById("users-table-content");
  let allRows = Array.from(document.querySelectorAll(".user-row"));
  const sortHeader = document.getElementById("sort-user-name");
  const sortIcon = sortHeader ? sortHeader.querySelector("i") : null;

  let currentSortDirection = "asc";

  function filterRows() {
    const query = searchInput.value.trim().toLowerCase();

    allRows.forEach((row) => {
      const name = row.getAttribute("data-name");
      const surname = row.getAttribute("data-surname");
      const email = row.getAttribute("data-email");
      const matches =
        name.includes(query) ||
        surname.includes(query) ||
        email.includes(query);
      row.style.display = matches ? "" : "none";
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
});
