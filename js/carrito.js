// Lactigo — carrito de compras: tabla, cupón y pago simulado

function filaCarritoHTML(item, producto) {
  const subtotal = producto.precio_mxn * item.cantidad;
  return `
    <tr data-id="${producto.id}">
      <td class="celda-producto"><img src="${producto.imagen}" alt="${producto.nombre}"><span>${producto.nombre}</span></td>
      <td>${formatoMXN(producto.precio_mxn)}</td>
      <td>
        <div class="cantidad-controles">
          <button type="button" data-delta="-1">−</button>
          <span>${item.cantidad}</span>
          <button type="button" data-delta="1">+</button>
        </div>
      </td>
      <td>${formatoMXN(subtotal)}</td>
      <td><button type="button" class="btn-quitar" title="Quitar">✕</button></td>
    </tr>`;
}

function renderizarCarrito() {
  const carrito = obtenerCarrito();
  const cuerpo = document.getElementById('cuerpo-carrito');

  if (carrito.length === 0) {
    cuerpo.innerHTML = '<tr><td colspan="5">Tu carrito está vacío. <a href="catalogo.html">Ver catálogo</a>.</td></tr>';
  } else {
    cuerpo.innerHTML = carrito.map((item) => {
      const producto = buscarProducto(item.id);
      return producto ? filaCarritoHTML(item, producto) : '';
    }).join('');
  }

  const subtotal = calcularSubtotalCarrito();
  const descuento = calcularDescuentoCupon(subtotal);
  const total = subtotal - descuento;

  document.getElementById('resumen-subtotal').textContent = formatoMXN(subtotal);
  document.getElementById('resumen-envio').textContent = formatoMXN(0);
  document.getElementById('resumen-total').textContent = formatoMXN(total);

  const lineaDescuento = document.getElementById('linea-descuento');
  if (descuento > 0) {
    lineaDescuento.style.display = 'flex';
    document.getElementById('resumen-descuento').textContent = '-' + formatoMXN(descuento);
  } else {
    lineaDescuento.style.display = 'none';
  }

  actualizarEncabezado();
}

function mostrarModalPago() {
  if (obtenerCarrito().length === 0) return;
  document.getElementById('modal-pago').innerHTML = `
    <div class="modal-fondo" style="position:fixed; inset:0; background:rgba(11,58,91,0.6); display:flex; align-items:center; justify-content:center; padding:20px; z-index:10;">
      <div style="background:#fff; border-radius:10px; padding:30px; max-width:420px; width:100%;">
        <h2>Pago simulado</h2>
        <p class="aviso-demo" style="margin:0 0 16px;">Sitio de demostración escolar: no se realiza ningún cobro real.</p>
        <form id="form-pago">
          <div class="campo">
            <label for="pago-nombre">Nombre en la tarjeta</label>
            <input type="text" id="pago-nombre" required>
          </div>
          <div class="campo">
            <label for="pago-numero">Número de tarjeta</label>
            <input type="text" id="pago-numero" maxlength="19" placeholder="0000 0000 0000 0000" required>
          </div>
          <div class="campo">
            <label for="pago-vencimiento">Vencimiento</label>
            <input type="text" id="pago-vencimiento" placeholder="MM/AA" required>
          </div>
          <button type="submit" class="btn btn-primario">Pagar ahora</button>
          <button type="button" class="btn btn-secundario" id="btn-cancelar-pago">Cancelar</button>
        </form>
      </div>
    </div>`;

  document.getElementById('btn-cancelar-pago').addEventListener('click', () => {
    document.getElementById('modal-pago').innerHTML = '';
  });

  document.getElementById('form-pago').addEventListener('submit', (e) => {
    e.preventDefault();
    const numeroPedido = 'LAC-' + Math.floor(100000 + Math.random() * 900000);
    guardarCarrito([]);
    localStorage.removeItem(CLAVE_CUPON);
    document.getElementById('mensaje-cupon').textContent = '';
    document.getElementById('modal-pago').innerHTML = `
      <div class="modal-fondo" style="position:fixed; inset:0; background:rgba(11,58,91,0.6); display:flex; align-items:center; justify-content:center; padding:20px; z-index:10;">
        <div style="background:#fff; border-radius:10px; padding:30px; max-width:420px; width:100%; text-align:center;">
          <h2>¡Gracias por tu compra!</h2>
          <p>Tu número de pedido es:</p>
          <p style="font-size:1.4rem; font-weight:700; color:var(--verde-oscuro);">${numeroPedido}</p>
          <p>Recibirás tu pedido en menos de 24 horas en la Ciudad de México.</p>
          <a href="index.html" class="btn btn-primario">Volver al inicio</a>
        </div>
      </div>`;
    renderizarCarrito();
  });
}

document.addEventListener('DOMContentLoaded', () => {
  renderizarCarrito();

  document.getElementById('cuerpo-carrito').addEventListener('click', (e) => {
    const fila = e.target.closest('tr[data-id]');
    if (!fila) return;
    const id = fila.dataset.id;

    const botonDelta = e.target.closest('[data-delta]');
    if (botonDelta) {
      cambiarCantidadCarrito(id, Number(botonDelta.dataset.delta));
      renderizarCarrito();
      return;
    }
    if (e.target.closest('.btn-quitar')) {
      quitarDelCarrito(id);
      renderizarCarrito();
    }
  });

  document.getElementById('btn-aplicar-cupon').addEventListener('click', () => {
    const codigo = document.getElementById('campo-cupon').value;
    const mensaje = document.getElementById('mensaje-cupon');
    if (aplicarCupon(codigo)) {
      mensaje.textContent = 'Cupón aplicado: 10 % de descuento.';
      mensaje.style.color = 'var(--verde-oscuro)';
    } else {
      mensaje.textContent = 'Código de descuento no válido.';
      mensaje.style.color = '#b00020';
    }
    renderizarCarrito();
  });

  document.getElementById('btn-pagar').addEventListener('click', mostrarModalPago);
});
