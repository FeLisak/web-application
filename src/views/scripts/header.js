document.addEventListener("DOMContentLoaded", function () {
  const modeBtn = document.querySelector(".screen-mode-container");
  const icon = document.getElementById("theme-icon");
  const prefixLogoImg = document.getElementById("prefix-logo-img");
  const IPTLogoImg = document.getElementById("ipt-logo-img");

  function setLogoForTheme(theme) {
    if (theme === "dark") {
      prefixLogoImg.src = "/images/prefix-white-logo.png";
      IPTLogoImg.src = "/images/ipt-logo-white.png";
    } else {
      prefixLogoImg.src = "/images/prefix-logo.png";
      IPTLogoImg.src = "/images/ipt-logo.png";
    }
  }

  setLogoForTheme(document.body.getAttribute("data-theme"));

  if (modeBtn && icon) {
    if (document.body.getAttribute("data-theme") === "dark") {
      icon.className = "bi bi-sun";
    } else {
      icon.className = "bi bi-moon";
    }
    modeBtn.addEventListener("click", function () {
      const body = document.body;
      const currentTheme = body.getAttribute("data-theme");
      if (currentTheme === "dark") {
        body.setAttribute("data-theme", "light");
        icon.className = "bi bi-moon";
        localStorage.setItem("theme", "light");
        setLogoForTheme("light");
      } else {
        body.setAttribute("data-theme", "dark");
        icon.className = "bi bi-sun";
        localStorage.setItem("theme", "dark");
        setLogoForTheme("dark");
      }
    });
  }

  const userContainer = document.getElementById("user-container");
  const userMenu = document.getElementById("user-menu-popup");
  if (userContainer && userMenu) {
    userContainer.addEventListener("click", function (e) {
      e.stopPropagation();
      userMenu.classList.toggle("open");
    });
    document.addEventListener("click", function (e) {
      if (!userMenu.contains(e.target)) {
        userMenu.classList.remove("open");
      }
    });
  }
});
