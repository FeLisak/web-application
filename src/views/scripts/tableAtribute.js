document.addEventListener("click", function (event) {
  if (event.target.closest(".dots-btn")) {
    event.stopPropagation();
    const btn = event.target.closest(".dots-btn");
    const popupMenu = btn.parentElement.querySelector(".popup-menu");
    document.querySelectorAll(".popup-menu").forEach((menu) => {
      if (menu !== popupMenu) menu.classList.remove("active");
    });

    popupMenu.style.visibility = "hidden";
    popupMenu.style.display = "block";
    const menuHeight = popupMenu.offsetHeight;
    popupMenu.style.display = "";
    popupMenu.style.visibility = "";

    const rect = btn.getBoundingClientRect();
    const mouseY = event.clientY;
    const spaceBelow = window.innerHeight - mouseY;
    const spaceAbove = mouseY;

    popupMenu.classList.add("active");
    popupMenu.style.left = `${rect.left}px`;
    popupMenu.style.right = "";
    popupMenu.style.top = "";
    popupMenu.style.bottom = "";

    if (spaceBelow < menuHeight && spaceAbove > menuHeight) {
      popupMenu.style.top = `${mouseY - menuHeight}px`;
    } else {
      popupMenu.style.top = `${mouseY}px`;
    }
    return;
  }
  document
    .querySelectorAll(".popup-menu")
    .forEach((menu) => menu.classList.remove("active"));
});
