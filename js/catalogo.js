// Lactigo — catálogo: búsqueda, categorías, filtros, orden y paginación

const PRODUCTOS_POR_PAGINA = 6;
let paginaActual = 1;

function tarjetaProductoHTML(producto) {
  return `
    <div class="tarjeta-producto">
      <a href="producto.html?id=${producto.id}"><img src="${producto.imagen}" alt="${producto.nombre}"></a>
      <a href="producto.html?id=${producto.id}" class="nombre-link"><p class="nombre">${producto.nombre}</p></a>
      <p class="precio">${formatoMXN(producto.precio_mxn)}</p>
      <button class="btn btn-primario" data-agregar="${producto.id}">Agregar al carrito</button>
    </div>`;
}

function deducirPresentaciones(nombre) {
  const tags = [];
  if (/deslactosada/i.test(nombre)) tags.push('Sin lactosa');
  if (/\bl\b|litro|\bml\b/i.test(nombre)) tags.push('Botella / litro');
  if (/\bg\b|\bkg\b|pieza|piezas/i.test(nombre)) tags.push('Pieza / gramos');
  return tags;
}

function cumplePrecio(producto, codigos) {
  if (codigos.length === 0) return true;
  return codigos.some((c) => {
    if (c === 'menos-50') return producto.precio_mxn < 50;
    if (c === '50-150') return producto.precio_mxn >= 50 && producto.precio_mxn <= 150;
    if (c === 'mas-150') return producto.precio_mxn > 150;
    return false;
  });
}

function valoresMarcados(selector) {
  return Array.from(document.querySelectorAll(selector + ' input:checked')).map((i) => i.value);
}

function obtenerProductosFiltrados() {
  const texto = document.getElementById('campo-busqueda').value.trim().toLowerCase();
  const categorias = valoresMarcados('#filtro-categorias');
  const precios = valoresMarcados('#filtro-precio');
  const presentaciones = valoresMarcados('#filtro-presentacion');

  return LACTIGO_DATOS.productos.filter((p) => {
    if (texto && !p.nombre.toLowerCase().includes(texto)) return false;
    if (categorias.length && !categorias.includes(p.categoria)) return false;
    if (!cumplePrecio(p, precios)) return false;
    if (presentaciones.length) {
      const tags = deducirPresentaciones(p.nombre);
      if (!presentaciones.some((pr) => tags.includes(pr))) return false;
    }
    return true;
  });
}

function ordenarProductos(lista) {
  const orden = document.getElementById('select-orden').value;
  const copia = lista.slice();
  if (orden === 'precio-asc') copia.sort((a, b) => a.precio_mxn - b.precio_mxn);
  else if (orden === 'precio-desc') copia.sort((a, b) => b.precio_mxn - a.precio_mxn);
  else if (orden === 'nombre') copia.sort((a, b) => a.nombre.localeCompare(b.nombre));
  return copia;
}

function renderizarCatalogo() {
  const filtrados = ordenarProductos(obtenerProductosFiltrados());
  const totalPaginas = Math.max(1, Math.ceil(filtrados.length / PRODUCTOS_POR_PAGINA));
  if (paginaActual > totalPaginas) paginaActual = totalPaginas;

  const inicio = (paginaActual - 1) * PRODUCTOS_POR_PAGINA;
  const pagina = filtrados.slice(inicio, inicio + PRODUCTOS_POR_PAGINA);

  const grid = document.getElementById('grid-catalogo');
  grid.innerHTML = pagina.length
    ? pagina.map(tarjetaProductoHTML).join('')
    : '<p>No se encontraron productos.</p>';

  const paginacion = document.getElementById('paginacion-catalogo');
  let html = `<button data-pagina="${paginaActual - 1}" ${paginaActual === 1 ? 'disabled' : ''}>&lt;</button>`;
  for (let i = 1; i <= totalPaginas; i++) {
    html += `<button data-pagina="${i}" class="${i === paginaActual ? 'activa' : ''}">${i}</button>`;
  }
  html += `<button data-pagina="${paginaActual + 1}" ${paginaActual === totalPaginas ? 'disabled' : ''}>&gt;</button>`;
  paginacion.innerHTML = html;
}

document.addEventListener('DOMContentLoaded', () => {
  const parametros = new URLSearchParams(window.location.search);
  const categoriaInicial = parametros.get('categoria');
  if (categoriaInicial) {
    const casilla = document.querySelector(`#filtro-categorias input[value="${categoriaInicial}"]`);
    if (casilla) casilla.checked = true;
  }

  renderizarCatalogo();

  document.getElementById('form-busqueda').addEventListener('submit', (e) => {
    e.preventDefault();
    paginaActual = 1;
    renderizarCatalogo();
  });

  document.getElementById('btn-aplicar-filtros').addEventListener('click', () => {
    paginaActual = 1;
    renderizarCatalogo();
  });

  document.getElementById('select-orden').addEventListener('change', () => {
    paginaActual = 1;
    renderizarCatalogo();
  });

  document.getElementById('paginacion-catalogo').addEventListener('click', (e) => {
    const boton = e.target.closest('button[data-pagina]');
    if (!boton || boton.disabled) return;
    paginaActual = Number(boton.dataset.pagina);
    renderizarCatalogo();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  document.getElementById('grid-catalogo').addEventListener('click', (e) => {
    const boton = e.target.closest('[data-agregar]');
    if (!boton) return;
    agregarAlCarrito(boton.dataset.agregar, 1);
    actualizarEncabezado();
    boton.textContent = 'Agregado ✓';
    setTimeout(() => { boton.textContent = 'Agregar al carrito'; }, 1200);
  });
});
