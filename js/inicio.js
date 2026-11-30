// Lactigo — página de inicio: productos destacados

function tarjetaProductoHTML(producto) {
  return `
    <div class="tarjeta-producto">
      <a href="producto.html?id=${producto.id}"><img src="${producto.imagen}" alt="${producto.nombre}"></a>
      <a href="producto.html?id=${producto.id}" class="nombre-link"><p class="nombre">${producto.nombre}</p></a>
      <p class="precio">${formatoMXN(producto.precio_mxn)}</p>
      <button class="btn btn-primario" data-agregar="${producto.id}">Agregar al carrito</button>
    </div>`;
}

document.addEventListener('DOMContentLoaded', () => {
  const grid = document.getElementById('grid-destacados');
  const destacados = LACTIGO_DATOS.productos.filter((p) => p.destacado);
  grid.innerHTML = destacados.map(tarjetaProductoHTML).join('');

  grid.addEventListener('click', (e) => {
    const boton = e.target.closest('[data-agregar]');
    if (!boton) return;
    agregarAlCarrito(boton.dataset.agregar, 1);
    actualizarEncabezado();
    boton.textContent = 'Agregado ✓';
    setTimeout(() => { boton.textContent = 'Agregar al carrito'; }, 1200);
  });
});
