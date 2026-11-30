// Lactigo — preguntas frecuentes: búsqueda en vivo

document.addEventListener('DOMContentLoaded', () => {
  const buscador = document.getElementById('buscador-faq');
  const preguntas = document.querySelectorAll('.pregunta');
  const bloques = document.querySelectorAll('.bloque-faq');

  buscador.addEventListener('input', () => {
    const texto = buscador.value.trim().toLowerCase();

    preguntas.forEach((p) => {
      const coincide = p.textContent.toLowerCase().includes(texto);
      p.style.display = coincide ? '' : 'none';
      p.open = texto ? coincide : true;
    });

    bloques.forEach((bloque) => {
      const hayVisibles = Array.from(bloque.querySelectorAll('.pregunta')).some((p) => p.style.display !== 'none');
      bloque.style.display = hayVisibles ? '' : 'none';
    });
  });
});
