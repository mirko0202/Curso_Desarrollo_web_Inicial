"use strict";
const form = document.querySelector(".formulario");

if (form) {
    const feedback = document.createElement("p");
    form.append(feedback);

    form.addEventListener("submit", (event) => {
        event.preventDefault();

        const formData = new FormData(form);
        const name = formData.get("name") || "hincha";

        form.reset();
        feedback.textContent = `Gracias ${name}! Pronto nos pondremos en contacto.`;
    });
}
