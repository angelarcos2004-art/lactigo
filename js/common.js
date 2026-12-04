// Lactigo — comportamiento compartido del encabezado (contador de carrito y sesión simulada)

const CLAVE_CUENTAS = 'lactigo_cuentas';
const CLAVE_SESION = 'lactigo_sesion';

function obtenerCuentas() {
  try {
    return JSON.parse(localStorage.getItem(CLAVE_CUENTAS)) || [];
  } catch {
    return [];
  }
}

function obtenerSesion() {
  const correo = localStorage.getItem(CLAVE_SESION);
  if (!correo) return null;
  return obtenerCuentas().find((c) => c.correo === correo) || null;
}

function cerrarSesion() {
  localStorage.removeItem(CLAVE_SESION);
  actualizarEncabezado();
}

function actualizarEncabezado() {
  const contador = document.getElementById('carrito-contador');
  if (contador) contador.textContent = contarArticulosCarrito();

  const zonaSesion = document.getElementById('zona-sesion');
  if (!zonaSesion) return;
  const usuario = obtenerSesion();
  if (usuario) {
    zonaSesion.innerHTML = `Hola, ${usuario.nombre} <span class="separador">|</span> <a href="#" id="link-cerrar-sesion">Cerrar sesión</a> <span class="separador">|</span>`;
    document.getElementById('link-cerrar-sesion').addEventListener('click', (e) => {
      e.preventDefault();
      cerrarSesion();
    });
  } else {
    zonaSesion.innerHTML = '<a href="registro.html">Registro</a> <span class="separador">|</span>';
  }
}

const ICONOS_PAGO = {
  tarjeta: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><rect x="2" y="5" width="20" height="14" rx="2"/><line x1="2" y1="9" x2="22" y2="9"/><line x1="5" y1="14" x2="10" y2="14"/></svg>',
  mastercard: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><circle cx="9" cy="12" r="6"/><circle cx="15" cy="12" r="6"/></svg>',
  paypal: '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><circle cx="12" cy="12" r="10" fill="none" stroke="currentColor" stroke-width="1.6"/><text x="12" y="16" text-anchor="middle" font-size="11" font-family="Arial, sans-serif" fill="currentColor">P</text></svg>',
  spei: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M3 9l9-5 9 5"/><rect x="4" y="9" width="16" height="9"/><line x1="4" y1="18" x2="20" y2="18"/><line x1="8" y1="9" x2="8" y2="18"/><line x1="12" y1="9" x2="12" y2="18"/><line x1="16" y1="9" x2="16" y2="18"/></svg>',
  oxxo: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M6 8h12l-1 12H7L6 8z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/></svg>'
};

function insigniaPagoHTML(icono, nombre) {
  return `<span class="insignia-pago">${ICONOS_PAGO[icono]}<span>${nombre}</span></span>`;
}

function insigniasPagoHTML() {
  return insigniaPagoHTML('tarjeta', 'Visa') + insigniaPagoHTML('mastercard', 'Mastercard') +
    insigniaPagoHTML('paypal', 'PayPal') + insigniaPagoHTML('spei', 'SPEI') + insigniaPagoHTML('oxxo', 'OXXO');
}

function insertarMetodosPagoFooter() {
  const legal = document.querySelector('.footer-legal');
  if (!legal) return;
  const bloque = document.createElement('div');
  bloque.className = 'metodos-pago-footer';
  bloque.innerHTML = `
    <h4>Métodos de pago</h4>
    <div class="insignias-pago">${insigniasPagoHTML()}</div>
    <p class="nota-pago-footer">Pagos simulados con fines de demostración. Tus datos no se guardan.</p>`;
  legal.parentNode.insertBefore(bloque, legal);
}

document.addEventListener('DOMContentLoaded', () => {
  actualizarEncabezado();
  insertarMetodosPagoFooter();
});
