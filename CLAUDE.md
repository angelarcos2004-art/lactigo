# Proyecto: tienda en línea Lactigo (HTML, CSS y JavaScript)

Eres el desarrollador de la tienda virtual **Lactigo**, un proyecto escolar de la materia Comercio Electrónico (Grupo 15701, Dra. Claudia Morán Sánchez). Alumno: Arcos Yáñez Angel.
Construye el sitio con **HTML, CSS y JavaScript puros** (sin frameworks ni backend), listo para publicarse gratis en GitHub Pages o Netlify.

## Regla principal
El profesor revisará que el sitio sea **idéntico a los wireframes** de la carpeta `wireframes/`. Respeta en cada página el mismo orden de secciones, los mismos textos de botones y la misma distribución (columnas, filas, posición de elementos). Los wireframes están en escala de grises: la estructura es la del wireframe y los colores, fuentes y logo son los de la marca (abajo). Cuando un detalle no esté en el wireframe, usa la opción más sencilla y consistente con el resto del sitio.

## Contenido de la carpeta
| Ruta | Qué es |
|---|---|
| `wireframes/00_mapa_del_sitio.png` | Mapa del sitio (estructura de navegación) |
| `wireframes/01_inicio.png` … `07_preguntas_frecuentes.png` | Wireframe de cada página |
| `wireframes/Lactigo_Arquitectura_del_Sitio.drawio` | Archivo editable de los wireframes (texto exacto de cada elemento) |
| `datos/productos.json` | Las 6 categorías y los 50 productos (id, nombre, categoría, descripción, precio, existencias, imagen, destacado) |
| `img/productos/LAC001.jpg` … `LAC050.jpg` | Foto de cada producto (1024×1024, fondo blanco) |
| `img/logo/` | Logo con fondo transparente, logo con fondo blanco y símbolo |
| `proyecto_resumen.md` | Resumen de las Actividades 1 a 6: negocio, mercado meta, cliente ideal, competencia, marca y reglas de coherencia (léelo primero) |
| `documentos/` | PDF de cada actividad (1 a 6) y el Excel del catálogo, como referencia |
| `textos/actividad6_textos_legales.md` | Descripción de la empresa, política de devoluciones, política de privacidad y condiciones de compra (usar el texto tal cual) |

## Identidad de marca
- Nombre: **Lactigo** · Lema: **«Lácteos frescos que van contigo»**
- Logo: `img/logo/lactigo_logo_transparente.png` (encabezado y pie de página); `lactigo_simbolo.png` como favicon.
- Colores: Azul claro `#8BDAFC` (principal) · Verde `#46A434` (secundario, botones de acción) · Azul marino `#0B3A5B` (títulos y textos de apoyo) · Blanco `#FFFFFF` (fondos).
- Tipografías (Google Fonts): **Poppins** para títulos, **Open Sans** para textos.
- Estilo: limpio, fresco, con bordes redondeados suaves; diseño responsivo (escritorio y celular).
- Todo el sitio en **español de México**. Precios en pesos: `$38.00 MXN`.

## Datos de contacto
- Teléfono: **55 6708 1352**
- Correo: **ayavpn.2025@gmail.com**
- Ubicación: Ciudad de México (mapa de Google embebido de la CDMX)
- Redes sociales: solo **Facebook** e **Instagram** (íconos con enlace; puede ser `#` si no hay cuentas).

## Páginas (según el mapa del sitio)
Archivos sugeridos: `index.html`, `catalogo.html`, `producto.html`, `carrito.html`, `nosotros.html`, `contacto.html`, `registro.html`, `preguntas-frecuentes.html` y las tres páginas legales (ver abajo). Usa un solo `css/estilos.css` y `js/` compartido.

**Encabezado (todas las páginas):** logo a la izquierda · menú `Inicio | Catálogo | Nosotros | Contacto | Preguntas frecuentes` · a la derecha `Registro | Carrito (0)` (el número se actualiza con el carrito). Marca la página activa.

**Pie de página (todas las páginas), 3 columnas:**
1. Logo, «Lácteos frescos que van contigo», «© 2026 Lactigo».
2. **Enlaces:** Catálogo · Nosotros · Contacto · Preguntas frecuentes · Registro.
3. **Síguenos:** íconos de Facebook e Instagram y el correo.
Debajo, en una línea pequeña: Política de devoluciones · Política de privacidad · Condiciones de compra (estas páginas no están en los wireframes, pero la Actividad 6 exige publicarlas; agrégalas solo como enlaces discretos en el pie).

1. **Inicio** (`01_inicio.png`): banner principal con imagen de lácteos frescos y la frase «Lácteos frescos que van contigo», texto «Entregas en menos de 24 horas en la Ciudad de México» y botones **Comprar ahora** y **Ver catálogo** (ambos a catalogo.html) → **Productos destacados**: 4 tarjetas en una fila (los productos con `destacado: true`: Leche entera 1 L, Queso Oaxaca 500 g, Yogur natural 1 kg, Helado artesanal 1 L) con imagen, nombre, precio y **Agregar al carrito** → **Promociones**: 2 tarjetas lado a lado: «PROMOCIÓN 1 · Suscripción semanal con descuento» con botón **Suscribirme**, y «PROMOCIÓN 2 · Regresa tu botella y obtén un descuento» con botón **Más información** (pueden llevar a la sección de Suscripción y botellas de Preguntas frecuentes).
2. **Catálogo** (`02_catalogo.png`): barra de búsqueda «Buscar productos…» con botón **Buscar** → columna izquierda: **CATEGORÍAS** (casillas: Leches, Yogures, Quesos, Cremas y untables, Dulces de leche, Helados y paletas) y **FILTROS**: Precio (Menos de $50 · $50 a $150 · Más de $150) y Presentación (Botella / litro · Pieza / gramos · Sin lactosa), botón **Aplicar filtros** → a la derecha «Ordenar por: [Más vendidos ▾]» (opciones: Más vendidos, Precio menor a mayor, Precio mayor a menor, Nombre A-Z) y la cuadrícula de 3 columnas con imagen, nombre, precio y **Agregar al carrito** → paginación «< 1 2 3 4 >». Todo funciona con JavaScript sobre `productos.json`. Permite abrir `catalogo.html?categoria=Quesos`. Para «Presentación», deduce del nombre: litro/ml → Botella / litro; g/kg/piezas → Pieza / gramos; «Deslactosada» → Sin lactosa. «Más vendidos» = orden del JSON.
3. **Página de producto** (no tiene wireframe; mantenla sencilla): imagen grande, nombre, precio, descripción, existencias, selector de cantidad y **Agregar al carrito**.
4. **Carrito** (`03_carrito.png`): título «Mi carrito de compras», tabla con columnas Producto · Precio individual · Cantidad ([ − ] 1 [ + ]) · Subtotal · Quitar (✕) → debajo «¿Tienes un cupón?» con campo «Código de descuento» y botón **Aplicar** → «← Seguir comprando» → a la derecha **RESUMEN DEL PEDIDO**: Subtotal, Envío, **TOTAL DE LA COMPRA** y botón **Proceder al pago**. Guarda el carrito en `localStorage`. Cupón de ejemplo: `BOTELLA10` = 10 % de descuento. Envío: $0.00. «Proceder al pago» muestra un formulario de pago simulado (sin cobrar) y una confirmación con número de pedido.
5. **Nosotros** (`04_nosotros.png`): fotografía representativa grande → **Nuestra historia** → dos recuadros **MISIÓN** y **VISIÓN** lado a lado → **Nuestros valores**: 4 tarjetas con ícono: Rapidez, Frescura, Cercanía, Confianza.
6. **Contacto** (`05_contacto.png`): título «Contáctanos» → izquierda: **FORMULARIO DE CONTACTO** (Nombre completo, Correo electrónico, Asunto, Mensaje, botón **Enviar mensaje**, con validación y mensaje de confirmación) → derecha: Teléfono, Correo electrónico, Redes sociales (Facebook e Instagram), Ubicación «Ciudad de México» y el **MAPA**.
7. **Registro** (`06_registro.png`): tarjeta centrada **CREAR CUENTA** con Nombre completo, Correo electrónico, Contraseña, Confirmar contraseña, casilla «Acepto los términos y la política de privacidad» (enlazada a la política) y botón **Registrarme**; abajo «¿Ya tienes cuenta? Inicia sesión» que cambia a un formulario de inicio de sesión (correo y contraseña). Valida que las contraseñas coincidan; guarda la cuenta de prueba en `localStorage` y muestra «Hola, [nombre]» en el encabezado al iniciar sesión.
8. **Preguntas frecuentes** (`07_preguntas_frecuentes.png`): título, buscador «Buscar una pregunta…» (filtra en vivo) y 4 recuadros en cuadrícula de 2×2, con preguntas desplegables:
   - PEDIDOS Y PAGOS: ¿Cómo hago un pedido? → Elige tus productos, agrégalos al carrito y paga en línea. · ¿Qué formas de pago aceptan? → Tarjeta de crédito y de débito.
   - ENVÍOS Y ENTREGAS: ¿Cuánto tarda mi pedido? → Buscamos entregarlo en menos de 24 horas. · ¿A qué zonas entregan? → A toda la Ciudad de México.
   - PRODUCTOS: ¿Tienen opciones sin lactosa? → Sí, contamos con leche deslactosada. · ¿Cómo llegan los helados? → Congelados, en hieleras especiales.
   - SUSCRIPCIÓN Y BOTELLAS: ¿Cómo funciona la suscripción? → Recibes tus lácteos cada semana con descuento. · ¿Qué hago con las botellas? → Entrégalas vacías y limpias al repartidor y recibe un cupón de descuento.
9. **Páginas legales** (`politica-devoluciones.html`, `politica-privacidad.html`, `condiciones-compra.html`): mismo encabezado y pie; el contenido es el de `textos/actividad6_textos_legales.md`, con sus títulos y subtítulos, **sin cambiar el texto**.

## Textos de Nosotros
- **Nuestra historia:** Lactigo nació en la Ciudad de México con una idea sencilla: que las familias tengan lácteos frescos y de buena calidad sin salir de casa. Hoy vende leches, yogures, quesos, cremas, dulces de leche, helados y paletas por internet y los entrega en frío, en botellas de vidrio retornables.
- **Misión:** Llevar lácteos frescos y de buena calidad hasta la puerta de las familias de la Ciudad de México, de forma rápida y sin que tengan que salir de casa.
- **Visión:** Ser en cinco años la tienda en línea de lácteos favorita del centro de México, reconocida por su frescura y por llegar siempre a tiempo.
- **Valores:** Rapidez (entregamos en menos de 24 horas) · Frescura (cuidamos la calidad hasta tu puerta) · Cercanía (atención amable y personal) · Confianza (cumplimos lo que prometemos).

## Requisitos mínimos del profesor (Actividad 7) que deben cumplirse
Página principal · Catálogo de productos · Información de la empresa · Formulario de contacto · Carrito de compras · Integración de redes sociales · Diseño visual uniforme.

## Restricciones
- No inventar ranchos, productores ni datos de origen de los productos.
- No prometer cosas que el sitio no hace (pagos reales, facturas, rastreo). Pagos y registro son simulados y así debe indicarse con un aviso pequeño («Sitio de demostración escolar»).
- Accesible: textos alternativos en imágenes (usa el nombre del producto), contraste adecuado, navegable con teclado.
- Sin dependencias externas salvo Google Fonts y el mapa embebido.

## Forma de trabajo sugerida
1. Lee `proyecto_resumen.md`, revisa los 8 wireframes y `productos.json` antes de escribir código.
2. Crea primero el CSS base, el encabezado y el pie; después cada página en el orden del menú.
3. Al terminar cada página, compárala lado a lado con su wireframe y corrige diferencias.
4. Al final, prueba: agregar productos al carrito desde Inicio, Catálogo y Producto; filtros, búsqueda, orden y paginación; cupón; registro e inicio de sesión; formulario de contacto; vista en celular.
5. Publica en GitHub Pages o Netlify y entrega la liga.
