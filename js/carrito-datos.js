// Lactigo — carrito de compras compartido (localStorage). Sitio de demostración escolar: no hay cobros reales.

const CLAVE_CARRITO = 'lactigo_carrito';
const CLAVE_CUPON = 'lactigo_cupon';
const CUPONES = { BOTELLA10: 0.10 };

function obtenerCarrito() {
  try {
    return JSON.parse(localStorage.getItem(CLAVE_CARRITO)) || [];
  } catch {
    return [];
  }
}

function guardarCarrito(carrito) {
  localStorage.setItem(CLAVE_CARRITO, JSON.stringify(carrito));
}

function buscarProducto(id) {
  return LACTIGO_DATOS.productos.find((p) => p.id === id);
}

function agregarAlCarrito(id, cantidad = 1) {
  const carrito = obtenerCarrito();
  const item = carrito.find((i) => i.id === id);
  if (item) {
    item.cantidad += cantidad;
  } else {
    carrito.push({ id, cantidad });
  }
  guardarCarrito(carrito);
}

function cambiarCantidadCarrito(id, delta) {
  const carrito = obtenerCarrito();
  const item = carrito.find((i) => i.id === id);
  if (!item) return;
  item.cantidad += delta;
  if (item.cantidad <= 0) {
    quitarDelCarrito(id);
    return;
  }
  guardarCarrito(carrito);
}

function quitarDelCarrito(id) {
  guardarCarrito(obtenerCarrito().filter((i) => i.id !== id));
}

function contarArticulosCarrito() {
  return obtenerCarrito().reduce((total, i) => total + i.cantidad, 0);
}

function calcularSubtotalCarrito() {
  return obtenerCarrito().reduce((total, i) => {
    const producto = buscarProducto(i.id);
    return producto ? total + producto.precio_mxn * i.cantidad : total;
  }, 0);
}

function obtenerCuponAplicado() {
  return localStorage.getItem(CLAVE_CUPON) || '';
}

function aplicarCupon(codigo) {
  const normalizado = (codigo || '').trim().toUpperCase();
  if (CUPONES[normalizado]) {
    localStorage.setItem(CLAVE_CUPON, normalizado);
    return true;
  }
  return false;
}

function calcularDescuentoCupon(subtotal) {
  const cupon = obtenerCuponAplicado();
  return cupon && CUPONES[cupon] ? subtotal * CUPONES[cupon] : 0;
}

function formatoMXN(valor) {
  return '$' + valor.toFixed(2) + ' MXN';
}
