document.querySelectorAll(".category-content").forEach(function (el) {
  el.addEventListener("click", function () {
    const icon = el.querySelector("i");
    if (icon) {
      icon.classList.toggle("rotate-180");
      const dir = el.getAttribute("data-sort-direction");
      if (dir) {
        el.setAttribute("data-sort-direction", dir === "asc" ? "desc" : "asc");
      }
    }
  });
});
