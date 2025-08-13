document.addEventListener("DOMContentLoaded", function () {
  document.querySelectorAll(".dropdown select").forEach(function (select) {
    const dropdown = select.closest(".dropdown");

    select.addEventListener("focus", function () {
      dropdown.classList.add("open");
    });

    select.addEventListener("blur", function () {
      dropdown.classList.remove("open");
    });

    select.addEventListener("change", function () {
      dropdown.classList.remove("open");
    });
  });
});
