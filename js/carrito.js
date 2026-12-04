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

const NOMBRES_METODO_PAGO = {
  tarjeta: 'Tarjeta de crédito o débito',
  paypal: 'PayPal',
  spei: 'Transferencia SPEI',
  oxxo: 'Pago en efectivo en OXXO'
};

function cajaModalPago(contenidoHTML) {
  document.getElementById('modal-pago').innerHTML = `
    <div class="modal-fondo" style="position:fixed; inset:0; background:rgba(11,58,91,0.6); display:flex; align-items:center; justify-content:center; padding:20px; z-index:10;">
      <div style="background:#fff; border-radius:10px; padding:30px; max-width:460px; width:100%;">${contenidoHTML}</div>
    </div>`;
}

function mostrarModalPago() {
  if (obtenerCarrito().length === 0) return;
  pasoElegirMetodoPago();
}

function pasoElegirMetodoPago() {
  cajaModalPago(`
    <h2>Elige tu método de pago</h2>
    <div class="pago-metodos">
      <label class="pago-metodo-opcion"><input type="radio" name="metodo-pago" value="tarjeta">${ICONOS_PAGO.tarjeta}<span>Tarjeta de crédito o débito</span></label>
      <label class="pago-metodo-opcion"><input type="radio" name="metodo-pago" value="paypal">${ICONOS_PAGO.paypal}<span>PayPal</span></label>
      <label class="pago-metodo-opcion"><input type="radio" name="metodo-pago" value="spei">${ICONOS_PAGO.spei}<span>Transferencia SPEI</span></label>
      <label class="pago-metodo-opcion"><input type="radio" name="metodo-pago" value="oxxo">${ICONOS_PAGO.oxxo}<span>Pago en efectivo en OXXO</span></label>
    </div>
    <button type="button" class="btn btn-primario" id="btn-continuar-metodo">Continuar</button>
    <button type="button" class="btn btn-secundario" id="btn-cancelar-pago">Cancelar</button>`);

  document.querySelectorAll('input[name="metodo-pago"]').forEach((input) => {
    input.addEventListener('change', () => {
      document.querySelectorAll('.pago-metodo-opcion').forEach((l) => l.classList.remove('seleccionado'));
      input.closest('.pago-metodo-opcion').classList.add('seleccionado');
    });
  });
  document.getElementById('btn-cancelar-pago').addEventListener('click', () => {
    document.getElementById('modal-pago').innerHTML = '';
  });
  document.getElementById('btn-continuar-metodo').addEventListener('click', () => {
    const elegido = document.querySelector('input[name="metodo-pago"]:checked');
    if (elegido) pasoDetalleMetodoPago(elegido.value);
  });
}

function pasoDetalleMetodoPago(metodo) {
  const subtotal = calcularSubtotalCarrito();
  const total = subtotal - calcularDescuentoCupon(subtotal);
  const referencia = metodo === 'oxxo'
    ? Array.from({ length: 14 }, () => Math.floor(Math.random() * 10)).join('')
    : 'LAC-' + Math.floor(100000 + Math.random() * 900000);

  let contenido = '';
  if (metodo === 'tarjeta') {
    contenido = `
      <h2>Pagar con tarjeta</h2>
      <form id="form-pago">
        <div class="campo"><label for="pago-nombre">Nombre en la tarjeta</label><input type="text" id="pago-nombre" required></div>
        <div class="campo"><label for="pago-numero">Número de tarjeta</label><input type="text" id="pago-numero" maxlength="19" placeholder="0000 0000 0000 0000" required></div>
        <div class="campo"><label for="pago-vencimiento">Vencimiento</label><input type="text" id="pago-vencimiento" placeholder="MM/AA" required></div>
        <div class="campo"><label for="pago-cvv">CVV</label><input type="password" id="pago-cvv" maxlength="3" pattern="[0-9]{3}" placeholder="123" required></div>
        <button type="submit" class="btn btn-primario">Pagar ahora</button>
        <button type="button" class="btn btn-secundario" id="btn-volver-metodo">← Elegir otro método</button>
      </form>`;
  } else if (metodo === 'paypal') {
    contenido = `
      <h2>PayPal</h2>
      <p>Serás redirigido a PayPal para completar tu pago.</p>
      <button type="button" class="btn btn-primario" id="btn-confirmar-pago">Continuar con PayPal</button>
      <button type="button" class="btn btn-secundario" id="btn-volver-metodo">← Elegir otro método</button>`;
  } else if (metodo === 'spei') {
    contenido = `
      <h2>Transferencia SPEI</h2>
      <div class="caja-pago-info">
        <div class="dato"><span>Banco:</span><strong>Banco de ejemplo</strong></div>
        <div class="dato"><span>CLABE:</span><strong>000 000 0000 0000 0000</strong></div>
        <div class="dato"><span>Beneficiario:</span><strong>Lactigo</strong></div>
        <div class="dato"><span>Referencia:</span><strong>${referencia}</strong></div>
        <div class="dato"><span>Monto:</span><strong>${formatoMXN(total)}</strong></div>
      </div>
      <p>Tu pedido se confirma al recibir la transferencia.</p>
      <button type="button" class="btn btn-primario" id="btn-confirmar-pago">Ya realicé la transferencia</button>
      <button type="button" class="btn btn-secundario" id="btn-volver-metodo">← Elegir otro método</button>`;
  } else if (metodo === 'oxxo') {
    contenido = `
      <h2>Pago en efectivo en OXXO</h2>
      <div class="caja-pago-info">
        <div class="dato"><span>Referencia:</span><strong>${referencia}</strong></div>
        <div class="dato"><span>Total a pagar:</span><strong>${formatoMXN(total)}</strong></div>
      </div>
      <p>Tienes 48 horas para pagar en cualquier tienda OXXO.</p>
      <button type="button" class="btn btn-primario" id="btn-confirmar-pago">Ya tengo mi referencia</button>
      <button type="button" class="btn btn-secundario" id="btn-volver-metodo">← Elegir otro método</button>`;
  }

  cajaModalPago(contenido);
  document.getElementById('btn-volver-metodo').addEventListener('click', pasoElegirMetodoPago);

  if (metodo === 'tarjeta') {
    document.getElementById('form-pago').addEventListener('submit', (e) => {
      e.preventDefault();
      confirmarPedido(metodo);
    });
  } else {
    document.getElementById('btn-confirmar-pago').addEventListener('click', () => confirmarPedido(metodo));
  }
}

function confirmarPedido(metodo) {
  const numeroPedido = 'LAC-' + Math.floor(100000 + Math.random() * 900000);
  guardarCarrito([]);
  localStorage.removeItem(CLAVE_CUPON);
  document.getElementById('mensaje-cupon').textContent = '';
  cajaModalPago(`
    <div style="text-align:center;">
      <h2>¡Gracias por tu compra!</h2>
      <p>Tu número de pedido es:</p>
      <p style="font-size:1.4rem; font-weight:700; color:var(--verde-oscuro);">${numeroPedido}</p>
      <p>Método de pago: <strong>${NOMBRES_METODO_PAGO[metodo]}</strong></p>
      <p>Recibirás tu pedido en menos de 24 horas en la Ciudad de México.</p>
      <a href="index.html" class="btn btn-primario">Volver al inicio</a>
    </div>`);
  renderizarCarrito();
}

document.addEventListener('DOMContentLoaded', () => {
  renderizarCarrito();
  document.getElementById('insignias-carrito').innerHTML = insigniasPagoHTML();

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
