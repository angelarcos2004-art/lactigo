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

document.addEventListener('DOMContentLoaded', actualizarEncabezado);
