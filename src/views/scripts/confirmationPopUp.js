document.addEventListener("click", function (event) {
  const popupOverlay = document.getElementById("delete-confirm-popup");
  if (!popupOverlay || popupOverlay.style.display === "none") return;

  if (event.target === popupOverlay) {
    popupOverlay.style.display = "none";
    return;
  }

  const cancelBtn = document.getElementById("popup-cancel-btn");
  if (cancelBtn) {
    cancelBtn.addEventListener("click", function (e) {
      e.stopPropagation();
      document.getElementById("delete-confirm-popup").style.display = "none";
      document
        .querySelectorAll(".popup-menu")
        .forEach((menu) => menu.classList.remove("active"));
    });
  }
});
