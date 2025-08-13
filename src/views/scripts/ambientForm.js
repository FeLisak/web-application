document.addEventListener("DOMContentLoaded", function () {
  const form = document.querySelector(".inspection-form");
  if (!form) return;

  const placeId = form.querySelector('[name="placeId"]')?.value;
  const isViewMode = form.hasAttribute("data-view");

  if (isViewMode) {
    form.querySelectorAll("input, textarea, select").forEach((el) => {
      el.setAttribute("readonly", "readonly");
      el.setAttribute("disabled", "disabled");
    });
    form.querySelectorAll("button[type='submit']").forEach((btn) => {
      btn.style.display = "none";
    });
  }

  form.addEventListener("submit", async function (event) {
    event.preventDefault();

    const isEdit = form.hasAttribute("data-edit");
    const url = form.action;
    const method = isEdit ? "PUT" : "POST";

    const data = {
      name_room: form.querySelector('[name="name"]').value,
      observation_room: (() => {
        const div = form.querySelector(
          '.editable-div[contenteditable="true"][name="description"]'
        );
        return div ? div.innerText.trim() : "";
      })(),
      placeId: window.placeId,
    };

    try {
      const response = await fetch(url, {
        method: method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      if (response.ok) {
        showToast(
          isEdit
            ? "Ambiente atualizado com sucesso!"
            : "Ambiente criado com sucesso!"
        );
        setTimeout(() => {
          if (placeId) {
            window.location.href = `/ambients/${encodeURIComponent(placeId)}`;
          } else {
            window.location.href = "/ambients";
          }
        }, 1200);
      } else {
        showToast("Erro ao salvar ambiente!");
      }
    } catch (err) {
      showToast("Erro ao salvar ambiente!");
    }
  });
});
