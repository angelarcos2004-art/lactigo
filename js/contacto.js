// Lactigo — formulario de contacto: validación y confirmación simulada

document.addEventListener('DOMContentLoaded', () => {
  document.getElementById('form-contacto').addEventListener('submit', (e) => {
    e.preventDefault();
    const form = e.target;
    const resultado = document.getElementById('resultado-contacto');

    if (!form.checkValidity()) {
      resultado.innerHTML = '<p class="mensaje-error">Por favor completa todos los campos con un correo válido.</p>';
      return;
    }

    resultado.innerHTML = '<p class="mensaje-confirmacion">¡Gracias! Tu mensaje fue enviado. Te responderemos pronto a tu correo.</p>';
    form.reset();
  });
});
