/* JavaScript del navegador — Camisetas (se carga en todas las páginas) */

/* Filtro por color en la página de estilo: oculta las tarjetas de otro color */
const filtroColor = document.querySelector('#filtro-color');

filtroColor?.addEventListener('change', () => {
  const tarjetas = document.querySelectorAll('.tarjeta');
  tarjetas.forEach((tarjeta) => {
    const mostrar = filtroColor.value === 'todos' || tarjeta.dataset.color === filtroColor.value;
    tarjeta.classList.toggle('oculto', !mostrar);
  });
});

/* Galería de la ficha: al pulsar una miniatura, su imagen pasa a la grande */
const imagenPrincipal = document.querySelector('#imagen-principal');
const miniaturas = document.querySelectorAll('.miniatura');

miniaturas.forEach((miniatura) => {
  miniatura.addEventListener('click', () => {
    imagenPrincipal.src = miniatura.dataset.imagen;
  });
});
