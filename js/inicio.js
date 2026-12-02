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

  document.getElementById('btn-suscribirme').addEventListener('click', mostrarModalSuscripcion);
  document.getElementById('btn-info-botellas').addEventListener('click', mostrarModalInfoBotellas);
});

function mostrarModalInfoBotellas() {
  const modal = document.getElementById('modal-info-botellas');
  modal.innerHTML = `
    <div class="modal-fondo" style="position:fixed; inset:0; background:rgba(11,58,91,0.6); display:flex; align-items:center; justify-content:center; padding:20px; z-index:10;">
      <div style="background:#fff; border-radius:10px; padding:30px; max-width:420px; width:100%; text-align:center;">
        <h2>Regresa tu botella y obtén un descuento</h2>
        <p>Nuestros lácteos se entregan en botellas de vidrio retornables. Entrega tu botella vacía y limpia al repartidor en tu próximo pedido y recibe un cupón de descuento para tu siguiente compra.</p>
        <button type="button" class="btn btn-primario" id="btn-cerrar-info-botellas">Entendido</button>
      </div>
    </div>`;

  document.getElementById('btn-cerrar-info-botellas').addEventListener('click', () => {
    modal.innerHTML = '';
  });
}

function mostrarModalSuscripcion() {
  const modal = document.getElementById('modal-suscripcion');
  modal.innerHTML = `
    <div class="modal-fondo" style="position:fixed; inset:0; background:rgba(11,58,91,0.6); display:flex; align-items:center; justify-content:center; padding:20px; z-index:10;">
      <div style="background:#fff; border-radius:10px; padding:30px; max-width:420px; width:100%;">
        <h2>Suscripción semanal</h2>
        <form id="form-suscripcion">
          <div class="campo">
            <label for="suscripcion-correo">Correo electrónico</label>
            <input type="email" id="suscripcion-correo" required>
          </div>
          <button type="submit" class="btn btn-primario">Confirmar suscripción</button>
          <button type="button" class="btn btn-secundario" id="btn-cancelar-suscripcion">Cancelar</button>
        </form>
      </div>
    </div>`;

  document.getElementById('btn-cancelar-suscripcion').addEventListener('click', () => {
    modal.innerHTML = '';
  });

  document.getElementById('form-suscripcion').addEventListener('submit', (e) => {
    e.preventDefault();
    modal.innerHTML = `
      <div class="modal-fondo" style="position:fixed; inset:0; background:rgba(11,58,91,0.6); display:flex; align-items:center; justify-content:center; padding:20px; z-index:10;">
        <div style="background:#fff; border-radius:10px; padding:30px; max-width:420px; width:100%; text-align:center;">
          <h2>¡Listo!</h2>
          <p>Te suscribiste a la entrega semanal con descuento. Te contactaremos a tu correo para confirmar los detalles.</p>
          <button type="button" class="btn btn-primario" id="btn-cerrar-suscripcion">Cerrar</button>
        </div>
      </div>`;
    document.getElementById('btn-cerrar-suscripcion').addEventListener('click', () => {
      modal.innerHTML = '';
    });
  });
}
