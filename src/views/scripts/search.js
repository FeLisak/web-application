document.addEventListener("DOMContentLoaded", async function () {
  var hasStatus = window.hasStatus;
  if (hasStatus) {
    const btn = document.getElementById("status-filter-btn");
    const menu = document.getElementById("status-filter-menu");

    try {
      const response = await fetch("/api/v1/inspectionStatus");
      const statuses = await response.json();
      statuses.forEach((status) => {
        const value = (status.name_inspection_status || "")
          .toLowerCase()
          .normalize("NFD")
          .replace(/[\u0300-\u036f]/g, "")
          .trim();
        const text = status.name_inspection_status || "";
        const li = document.createElement("li");
        li.innerHTML = `<a class="dropdown-item" href="#" data-value="${value}">
            <i class="bi bi-check-lg check-icon"></i>
            ${text}
          </a>`;
        menu.appendChild(li);
      });
    } catch (err) {
      console.error("Erro ao carregar status:", err);
    }

    btn.addEventListener("click", function (e) {
      e.stopPropagation();
      menu.style.display = menu.style.display === "block" ? "none" : "block";
    });

    menu.addEventListener("click", function (e) {
      const item = e.target.closest(".dropdown-item");
      if (item) {
        e.preventDefault();
        menu
          .querySelectorAll(".dropdown-item")
          .forEach((i) => i.classList.remove("selected"));
        item.classList.add("selected");
        btn.setAttribute("data-value", item.getAttribute("data-value"));
        menu.style.display = "none";
        window.selectedStatusFilter = (item.getAttribute("data-value") || "")
          .toLowerCase()
          .normalize("NFD")
          .replace(/[\u0300-\u036f]/g, "")
          .trim();
        if (typeof filterRows === "function") filterRows();
      }
    });

    document.addEventListener("click", function () {
      menu.style.display = "none";
    });

    window.selectedStatusFilter = "";
  }
});
