const form = document.querySelector(".inspection-form");

form.addEventListener("submit", async function (event) {
  event.preventDefault();

  const formData = new FormData(form);

  try {
    const response = await fetch(form.action, {
      method: "POST",
      body: formData,
    });

    if (response.ok) {
      window.location.href = "/users";
    } else {
      alert("Erro ao criar usuário");
    }
  } catch (err) {
    alert("Erro ao criar usuário");
  }
});
