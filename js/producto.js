// Lactigo — página de producto individual (?id=LACxxx)

document.addEventListener('DOMContentLoaded', () => {
  const id = new URLSearchParams(window.location.search).get('id');
  const producto = buscarProducto(id);
  const contenedor = document.getElementById('detalle-producto');

  if (!producto) {
    contenedor.innerHTML = '<p class="seccion">Producto no encontrado. <a href="catalogo.html">Volver al catálogo</a>.</p>';
    return;
  }

  document.title = producto.nombre + ' — Lactigo';
  contenedor.innerHTML = `
    <div class="detalle-producto">
      <div class="imagen"><img src="${producto.imagen}" alt="${producto.nombre}"></div>
      <div class="info">
        <h1>${producto.nombre}</h1>
        <p class="precio">${formatoMXN(producto.precio_mxn)}</p>
        <p>${producto.descripcion}</p>
        <p>Existencias: ${producto.existencias}</p>
        <div class="selector-cantidad">
          <button type="button" id="menos-cantidad">−</button>
          <span id="valor-cantidad">1</span>
          <button type="button" id="mas-cantidad">+</button>
        </div>
        <button class="btn btn-primario" id="btn-agregar">Agregar al carrito</button>
      </div>
    </div>`;

  let cantidad = 1;
  const spanCantidad = document.getElementById('valor-cantidad');

  document.getElementById('menos-cantidad').addEventListener('click', () => {
    if (cantidad > 1) cantidad--;
    spanCantidad.textContent = cantidad;
  });
  document.getElementById('mas-cantidad').addEventListener('click', () => {
    if (cantidad < producto.existencias) cantidad++;
    spanCantidad.textContent = cantidad;
  });
  document.getElementById('btn-agregar').addEventListener('click', (e) => {
    agregarAlCarrito(producto.id, cantidad);
    actualizarEncabezado();
    e.target.textContent = 'Agregado ✓';
    setTimeout(() => { e.target.textContent = 'Agregar al carrito'; }, 1200);
  });
});
