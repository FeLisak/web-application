document.addEventListener("DOMContentLoaded", function () {
  const form = document.querySelector(".inspection-form");
  if (!form) return;

  const inspectionId = document.querySelector(
    'input[name="inspectionId"]'
  )?.value;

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
      name: form.querySelector('[name="name"]').value,
      description: (() => {
        const div = form.querySelector(
          '.editable-div[contenteditable="true"][name="description"]'
        );
        return div ? div.innerText.trim() : "";
      })(),
      inspectionId: form.querySelector('[name="inspectionId"]')?.value,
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
            ? "Edifício atualizado com sucesso!"
            : "Edifício criado com sucesso!"
        );
        setTimeout(() => {
          if (data.inspectionId) {
            window.location.href = `/buildings/${data.inspectionId}`;
          } else {
            window.location.href = "/buildings";
          }
        }, 1200);
      } else {
        showToast("Erro ao salvar edifício!");
      }
    } catch (err) {
      showToast("Erro ao salvar edifício!");
    }
  });
});
