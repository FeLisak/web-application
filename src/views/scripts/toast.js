function showToast(message, duration = 3000) {
  let toast = document.getElementById("toast");
  if (!toast) {
    toast = document.createElement("div");
    toast.id = "toast";
    toast.style.display = "none";
    toast.style.position = "fixed";
    toast.style.bottom = "32px";
    toast.style.right = "32px";
    toast.style.zIndex = "9999";
    toast.style.padding = "16px 32px";
    toast.style.background = "#222";
    toast.style.color = "#fff";
    toast.style.borderRadius = "8px";
    toast.style.fontSize = "1.1rem";
    toast.style.boxShadow = "0 2px 8px rgba(0,0,0,0.15)";
    document.body.appendChild(toast);
  }
  toast.textContent = message;
  toast.style.display = "block";
  clearTimeout(window.__toastTimeout);
  window.__toastTimeout = setTimeout(() => {
    toast.style.display = "none";
  }, duration);
}
window.showToast = showToast;
