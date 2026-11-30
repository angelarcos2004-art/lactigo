const LACTIGO_DATOS = {
  "categorias": [
    "Leches",
    "Yogures",
    "Quesos",
    "Cremas y untables",
    "Dulces de leche",
    "Helados y paletas"
  ],
  "productos": [
    {
      "id": "LAC001",
      "nombre": "Leche Entera Fresca en Botella de Vidrio 1 L",
      "categoria": "Leches",
      "descripcion": "Leche de vaca entera y pasteurizada, envasada en botella de vidrio retornable de 1 litro con tapa azul. Tiene color blanco cremoso y sabor natural. Sirve para tomarse sola, con café o en recetas. Aporta proteína y calcio, y la botella se puede regresar para obtener un descuento.",
      "precio_mxn": 38,
      "existencias": 60,
      "imagen": "img/productos/LAC001.jpg",
      "destacado": true
    },
    {
      "id": "LAC002",
      "nombre": "Leche Deslactosada Fresca en Botella de Vidrio 1 L",
      "categoria": "Leches",
      "descripcion": "Leche de vaca fresca a la que se le retira la lactosa, envasada en botella de vidrio retornable de 1 litro con tapa verde. Tiene color blanco y un sabor ligeramente dulce. Permite disfrutar la leche sin molestias estomacales y conserva el mismo calcio y proteína que la leche entera.",
      "precio_mxn": 42,
      "existencias": 45,
      "imagen": "img/productos/LAC002.jpg",
      "destacado": false
    },
    {
      "id": "LAC003",
      "nombre": "Leche Semidescremada Fresca 1 L",
      "categoria": "Leches",
      "descripcion": "Leche de vaca fresca con la mitad de la grasa, envasada en botella de vidrio retornable de 1 litro con tapa azul claro. Es de color blanco y sabor suave. Es ideal para el desayuno y para personas que buscan reducir el consumo de grasa sin dejar de aportar calcio a su dieta.",
      "precio_mxn": 38,
      "existencias": 35,
      "imagen": "img/productos/LAC003.jpg",
      "destacado": false
    },
    {
      "id": "LAC004",
      "nombre": "Leche Descremada Light 1 L",
      "categoria": "Leches",
      "descripcion": "Leche de vaca fresca sin grasa, envasada en botella de vidrio retornable de 1 litro con tapa blanca. Tiene color blanco ligero y sabor suave. Está pensada para quienes cuidan su peso o su colesterol, ya que conserva la proteína y el calcio de la leche con menos calorías.",
      "precio_mxn": 38,
      "existencias": 30,
      "imagen": "img/productos/LAC004.jpg",
      "destacado": false
    },
    {
      "id": "LAC005",
      "nombre": "Leche de Cabra Fresca 1 L",
      "categoria": "Leches",
      "descripcion": "Leche de cabra pasteurizada, envasada en botella de vidrio retornable de 1 litro con tapa café. Tiene color blanco intenso y un sabor ligeramente más fuerte que la de vaca. Es más fácil de digerir para algunas personas y aporta calcio, proteína y vitaminas para toda la familia.",
      "precio_mxn": 85,
      "existencias": 15,
      "imagen": "img/productos/LAC005.jpg",
      "destacado": false
    },
    {
      "id": "LAC006",
      "nombre": "Leche con Chocolate Natural 1 L",
      "categoria": "Leches",
      "descripcion": "Bebida de leche entera con cacao natural y poca azúcar, envasada en botella de vidrio retornable de 1 litro. Tiene color café claro y sabor cremoso a chocolate. Se toma fría o caliente y es ideal para el lunch de los niños, ya que no contiene colorantes artificiales.",
      "precio_mxn": 45,
      "existencias": 40,
      "imagen": "img/productos/LAC006.jpg",
      "destacado": false
    },
    {
      "id": "LAC007",
      "nombre": "Leche Sabor Fresa con Fruta Natural 1 L",
      "categoria": "Leches",
      "descripcion": "Bebida de leche entera preparada con pulpa de fresa natural, envasada en botella de vidrio retornable de 1 litro. Tiene color rosa claro y sabor dulce y afrutado. Es una opción nutritiva para niños y jóvenes, más saludable que los refrescos, y no lleva colorantes artificiales.",
      "precio_mxn": 45,
      "existencias": 35,
      "imagen": "img/productos/LAC007.jpg",
      "destacado": false
    },
    {
      "id": "LAC008",
      "nombre": "Leche Sabor Vainilla Natural 1 L",
      "categoria": "Leches",
      "descripcion": "Bebida de leche entera con extracto natural de vainilla, envasada en botella de vidrio retornable de 1 litro. Tiene color marfil y aroma suave. Puede tomarse sola o usarse para preparar licuados y malteadas, y aporta los nutrientes de la leche fresca sin saborizantes artificiales.",
      "precio_mxn": 45,
      "existencias": 30,
      "imagen": "img/productos/LAC008.jpg",
      "destacado": false
    },
    {
      "id": "LAC009",
      "nombre": "Leche Sabor Café de Olla 1 L",
      "categoria": "Leches",
      "descripcion": "Bebida de leche entera con café, canela y piloncillo, envasada en botella de vidrio retornable de 1 litro. Tiene color café con leche y un sabor tradicional mexicano. Es práctica para el desayuno o la tarde, porque ya viene lista para servir fría o caliente.",
      "precio_mxn": 48,
      "existencias": 20,
      "imagen": "img/productos/LAC009.jpg",
      "destacado": false
    },
    {
      "id": "LAC010",
      "nombre": "Leche Sabor Nuez 1 L",
      "categoria": "Leches",
      "descripcion": "Bebida de leche entera con nuez molida y un toque de canela, envasada en botella de vidrio retornable de 1 litro. Tiene color beige y sabor dulce y tostado. Es una alternativa diferente a las leches de sabor comunes y aporta energía para el día.",
      "precio_mxn": 48,
      "existencias": 20,
      "imagen": "img/productos/LAC010.jpg",
      "destacado": false
    },
    {
      "id": "LAC011",
      "nombre": "Yogur Natural sin Azúcar 1 kg",
      "categoria": "Yogures",
      "descripcion": "Yogur espeso elaborado con leche entera y cultivos lácticos vivos, en bote de plástico de 1 kilo con tapa. Es de color blanco y sabor ligeramente ácido. Sirve para el desayuno con fruta o para cocinar. No tiene azúcar añadida y ayuda a la digestión.",
      "precio_mxn": 75,
      "existencias": 40,
      "imagen": "img/productos/LAC011.jpg",
      "destacado": true
    },
    {
      "id": "LAC012",
      "nombre": "Yogur Bebible de Frutas 250 ml",
      "categoria": "Yogures",
      "descripcion": "Yogur líquido elaborado con leche entera y fruta natural, en botella de plástico de 250 mililitros. Se ofrece en sabores fresa, durazno, mango y frutos rojos, con colores claros según la fruta. Es práctico para llevar a la escuela o al trabajo y aporta proteína y calcio.",
      "precio_mxn": 22,
      "existencias": 50,
      "imagen": "img/productos/LAC012.jpg",
      "destacado": false
    },
    {
      "id": "LAC013",
      "nombre": "Yogur Griego Natural 500 g",
      "categoria": "Yogures",
      "descripcion": "Yogur estilo griego muy espeso, elaborado con leche entera colada, en bote de plástico de 500 gramos. Es de color blanco y textura cremosa. Tiene el doble de proteína que un yogur común, mantiene la saciedad por más tiempo y no contiene azúcar añadida.",
      "precio_mxn": 85,
      "existencias": 30,
      "imagen": "img/productos/LAC013.jpg",
      "destacado": false
    },
    {
      "id": "LAC014",
      "nombre": "Yogur Griego con Miel 500 g",
      "categoria": "Yogures",
      "descripcion": "Yogur estilo griego espeso endulzado con miel de abeja natural, en bote de plástico de 500 gramos. Tiene color blanco con vetas doradas y sabor suave y dulce. Es ideal como postre saludable o colación, ya que aporta proteína sin azúcares refinados.",
      "precio_mxn": 95,
      "existencias": 20,
      "imagen": "img/productos/LAC014.jpg",
      "destacado": false
    },
    {
      "id": "LAC015",
      "nombre": "Yogur de Fresa con Trozos de Fruta 1 kg",
      "categoria": "Yogures",
      "descripcion": "Yogur cremoso elaborado con leche entera y trozos de fresa natural, en bote de plástico de 1 kilo. Tiene color rosa y sabor dulce y afrutado. Rinde para toda la familia durante la semana y es una forma rica de comer fruta en el desayuno.",
      "precio_mxn": 82,
      "existencias": 25,
      "imagen": "img/productos/LAC015.jpg",
      "destacado": false
    },
    {
      "id": "LAC016",
      "nombre": "Yogur de Mango con Trozos de Fruta 1 kg",
      "categoria": "Yogures",
      "descripcion": "Yogur cremoso elaborado con leche entera y trozos de mango natural, en bote de plástico de 1 kilo. Tiene color amarillo claro y sabor tropical. Es perfecto para el desayuno o el lunch y aporta proteína, calcio y la frescura de la fruta.",
      "precio_mxn": 82,
      "existencias": 20,
      "imagen": "img/productos/LAC016.jpg",
      "destacado": false
    },
    {
      "id": "LAC017",
      "nombre": "Kéfir Natural 1 L",
      "categoria": "Yogures",
      "descripcion": "Bebida de leche fermentada con granos de kéfir, envasada en botella de vidrio retornable de 1 litro. Tiene color blanco y sabor ácido y refrescante. Contiene probióticos que ayudan a cuidar la flora intestinal y a mejorar la digestión.",
      "precio_mxn": 95,
      "existencias": 15,
      "imagen": "img/productos/LAC017.jpg",
      "destacado": false
    },
    {
      "id": "LAC018",
      "nombre": "Yogur con Granola y Miel 200 g",
      "categoria": "Yogures",
      "descripcion": "Vaso de plástico de 200 gramos con yogur natural, granola crujiente de avena y un toque de miel en compartimento separado. Tiene color blanco y dorado. Es un desayuno completo y práctico para llevar, que aporta energía y fibra.",
      "precio_mxn": 35,
      "existencias": 30,
      "imagen": "img/productos/LAC018.jpg",
      "destacado": false
    },
    {
      "id": "LAC019",
      "nombre": "Queso Fresco Artesanal 500 g",
      "categoria": "Quesos",
      "descripcion": "Queso fresco elaborado a mano con leche de vaca pasteurizada, en pieza redonda de 500 gramos empacada al vacío. Es de color blanco, suave y se desmorona fácilmente. Es ideal para enchiladas, chilaquiles y frijoles, y tiene menos grasa que los quesos madurados.",
      "precio_mxn": 110,
      "existencias": 30,
      "imagen": "img/productos/LAC019.jpg",
      "destacado": false
    },
    {
      "id": "LAC020",
      "nombre": "Queso Oaxaca Artesanal 500 g",
      "categoria": "Quesos",
      "descripcion": "Queso de hebra enrollado a mano en forma de bola, elaborado con leche de vaca pasteurizada, en presentación de 500 gramos empacada al vacío. Es de color blanco y textura elástica. Se deshebra fácilmente y se derrite parejo, ideal para quesadillas y tlayudas.",
      "precio_mxn": 150,
      "existencias": 35,
      "imagen": "img/productos/LAC020.jpg",
      "destacado": true
    },
    {
      "id": "LAC021",
      "nombre": "Queso Panela Artesanal 500 g",
      "categoria": "Quesos",
      "descripcion": "Queso fresco con forma de canasta, elaborado con leche de vaca pasteurizada, en pieza de 500 gramos empacada individualmente. Es de color blanco, firme y poco salado. No se derrite al calentarse, por lo que puede asarse, y es bajo en grasa y alto en proteína.",
      "precio_mxn": 115,
      "existencias": 30,
      "imagen": "img/productos/LAC021.jpg",
      "destacado": false
    },
    {
      "id": "LAC022",
      "nombre": "Queso Cotija Añejo 250 g",
      "categoria": "Quesos",
      "descripcion": "Queso madurado tradicional de textura firme y seca, elaborado con leche de vaca, en cuña de 250 gramos empacada al vacío. Es de color blanco amarillento y sabor intenso y salado. Se ralla fácilmente para elotes, frijoles y antojitos, y dura más en el refrigerador.",
      "precio_mxn": 95,
      "existencias": 25,
      "imagen": "img/productos/LAC022.jpg",
      "destacado": false
    },
    {
      "id": "LAC023",
      "nombre": "Queso Gouda Madurado 400 g",
      "categoria": "Quesos",
      "descripcion": "Queso semiduro madurado varias semanas, elaborado con leche de vaca, en bloque de 400 gramos con corteza de cera. Es de color amarillo pálido y sabor suave con toque a nuez. Se derrite de forma uniforme y es ideal para sándwiches, botanas y gratinados.",
      "precio_mxn": 165,
      "existencias": 15,
      "imagen": "img/productos/LAC023.jpg",
      "destacado": false
    },
    {
      "id": "LAC024",
      "nombre": "Queso Manchego Artesanal 400 g",
      "categoria": "Quesos",
      "descripcion": "Queso semimaduro elaborado con leche de vaca pasteurizada, en bloque de 400 gramos empacado al vacío. Es de color amarillo claro, textura firme y sabor suave. Se rebana y se derrite fácilmente, por lo que es perfecto para sándwiches, quesadillas y gratinados.",
      "precio_mxn": 135,
      "existencias": 25,
      "imagen": "img/productos/LAC024.jpg",
      "destacado": false
    },
    {
      "id": "LAC025",
      "nombre": "Queso Chihuahua Menonita 400 g",
      "categoria": "Quesos",
      "descripcion": "Queso semiduro de tradición menonita, elaborado con leche de vaca, en bloque de 400 gramos empacado al vacío. Es de color amarillo pálido y sabor ligeramente ácido. Funde muy bien, por lo que es ideal para queso fundido, chiles rellenos y molletes.",
      "precio_mxn": 125,
      "existencias": 20,
      "imagen": "img/productos/LAC025.jpg",
      "destacado": false
    },
    {
      "id": "LAC026",
      "nombre": "Queso Asadero 400 g",
      "categoria": "Quesos",
      "descripcion": "Queso fresco de pasta hilada, elaborado con leche de vaca pasteurizada, en presentación de 400 gramos en rebanadas o bloque. Es de color blanco crema y textura suave. Se derrite rápidamente y es perfecto para quesadillas, hamburguesas y platillos al horno.",
      "precio_mxn": 130,
      "existencias": 20,
      "imagen": "img/productos/LAC026.jpg",
      "destacado": false
    },
    {
      "id": "LAC027",
      "nombre": "Queso de Cabra Natural 200 g",
      "categoria": "Quesos",
      "descripcion": "Queso fresco elaborado con leche de cabra pasteurizada, en rollo de 200 gramos empacado en plástico. Es de color blanco intenso, textura cremosa y sabor ligeramente ácido. Es ideal para ensaladas, tostadas y botanas, y suele ser más fácil de digerir.",
      "precio_mxn": 105,
      "existencias": 15,
      "imagen": "img/productos/LAC027.jpg",
      "destacado": false
    },
    {
      "id": "LAC028",
      "nombre": "Queso Doble Crema Estilo Chiapas 500 g",
      "categoria": "Quesos",
      "descripcion": "Queso fresco muy cremoso elaborado con leche entera y crema, en pieza de 500 gramos envuelta en papel. Es de color blanco marfil y sabor suave y salado. Se unta o se desmorona sobre tostadas, frijoles y empanadas, y es tradicional del sur de México.",
      "precio_mxn": 150,
      "existencias": 15,
      "imagen": "img/productos/LAC028.jpg",
      "destacado": false
    },
    {
      "id": "LAC029",
      "nombre": "Queso de Bola Estilo Ocosingo 500 g",
      "categoria": "Quesos",
      "descripcion": "Queso madurado de forma esférica con corteza dura de cera roja, elaborado con leche de vaca, en pieza de 500 gramos. Su interior es amarillo claro, firme y con sabor intenso. Es un queso tradicional ideal para botanas y reuniones especiales.",
      "precio_mxn": 185,
      "existencias": 10,
      "imagen": "img/productos/LAC029.jpg",
      "destacado": false
    },
    {
      "id": "LAC030",
      "nombre": "Queso Adobera 500 g",
      "categoria": "Quesos",
      "descripcion": "Queso fresco de origen jalisciense, elaborado con leche de vaca pasteurizada, en bloque rectangular de 500 gramos. Es de color blanco y textura firme. Se funde sin soltar grasa, por lo que es el favorito para quesadillas, tortas ahogadas y gratinados.",
      "precio_mxn": 160,
      "existencias": 15,
      "imagen": "img/productos/LAC030.jpg",
      "destacado": false
    },
    {
      "id": "LAC031",
      "nombre": "Queso Mozzarella Fresco 250 g",
      "categoria": "Quesos",
      "descripcion": "Queso fresco de pasta hilada en forma de bola, elaborado con leche de vaca, en bolsa con suero de 250 gramos. Es de color blanco brillante, suave y húmedo. Es ideal para pizzas, ensaladas y pastas, y se derrite de forma uniforme.",
      "precio_mxn": 95,
      "existencias": 20,
      "imagen": "img/productos/LAC031.jpg",
      "destacado": false
    },
    {
      "id": "LAC032",
      "nombre": "Queso Añejo Enchilado 300 g",
      "categoria": "Quesos",
      "descripcion": "Queso madurado de textura firme cubierto con chile rojo molido, elaborado con leche de vaca, en cuña de 300 gramos empacada al vacío. Por dentro es blanco y por fuera rojo. Tiene sabor salado y ligeramente picante, ideal para tacos, ensaladas y antojitos.",
      "precio_mxn": 115,
      "existencias": 15,
      "imagen": "img/productos/LAC032.jpg",
      "destacado": false
    },
    {
      "id": "LAC033",
      "nombre": "Crema de Rancho 450 ml",
      "categoria": "Cremas y untables",
      "descripcion": "Crema espesa obtenida de la nata de la leche y acidificada de forma natural, en envase de plástico de 450 mililitros con tapa resellable. Es de color blanco marfil y sabor fresco. Sirve para tacos, enchiladas y postres, y no contiene aceites vegetales.",
      "precio_mxn": 55,
      "existencias": 40,
      "imagen": "img/productos/LAC033.jpg",
      "destacado": false
    },
    {
      "id": "LAC034",
      "nombre": "Media Crema Natural 250 ml",
      "categoria": "Cremas y untables",
      "descripcion": "Crema ligera de leche, en envase de cartón de 250 mililitros. Es de color blanco y textura líquida. Se usa para preparar salsas, sopas, rajas con crema y postres, y aporta suavidad a los platillos sin un sabor ácido.",
      "precio_mxn": 25,
      "existencias": 30,
      "imagen": "img/productos/LAC034.jpg",
      "destacado": false
    },
    {
      "id": "LAC035",
      "nombre": "Mantequilla Artesanal con Sal 250 g",
      "categoria": "Cremas y untables",
      "descripcion": "Mantequilla elaborada al batir crema fresca de leche de vaca con un toque de sal, en barra de 250 gramos envuelta en papel encerado. Es de color amarillo natural y se unta fácilmente. Mejora el sabor de panes y postres y no contiene grasas artificiales.",
      "precio_mxn": 72,
      "existencias": 30,
      "imagen": "img/productos/LAC035.jpg",
      "destacado": false
    },
    {
      "id": "LAC036",
      "nombre": "Mantequilla sin Sal 250 g",
      "categoria": "Cremas y untables",
      "descripcion": "Mantequilla elaborada solo con crema fresca de leche de vaca, en barra de 250 gramos envuelta en papel encerado. Es de color amarillo claro y sabor suave. Es la mejor opción para repostería, porque permite controlar la sal en galletas, panqués y pasteles.",
      "precio_mxn": 72,
      "existencias": 25,
      "imagen": "img/productos/LAC036.jpg",
      "destacado": false
    },
    {
      "id": "LAC037",
      "nombre": "Mantequilla con Ajo y Finas Hierbas 125 g",
      "categoria": "Cremas y untables",
      "descripcion": "Mantequilla de crema fresca mezclada con ajo y hierbas como perejil y orégano, en recipiente de plástico de 125 gramos. Es de color amarillo con puntos verdes. Es ideal para pan de ajo, carnes y verduras, y ahorra tiempo en la cocina.",
      "precio_mxn": 55,
      "existencias": 15,
      "imagen": "img/productos/LAC037.jpg",
      "destacado": false
    },
    {
      "id": "LAC038",
      "nombre": "Queso Crema Untable 190 g",
      "categoria": "Cremas y untables",
      "descripcion": "Queso suave y cremoso elaborado con leche y crema, en recipiente de plástico de 190 gramos con tapa. Es de color blanco y sabor ligeramente ácido. Se unta en pan, bagels y galletas, y es la base para preparar pays de queso y dips.",
      "precio_mxn": 48,
      "existencias": 25,
      "imagen": "img/productos/LAC038.jpg",
      "destacado": false
    },
    {
      "id": "LAC039",
      "nombre": "Requesón Fresco 500 g",
      "categoria": "Cremas y untables",
      "descripcion": "Producto lácteo tradicional de textura suave y granulada, obtenido del suero de la leche, en envase de plástico de 500 gramos con tapa. Es de color blanco. Sirve para rellenar tlacoyos, quesadillas y pays, y es alto en proteína y bajo en grasa.",
      "precio_mxn": 70,
      "existencias": 20,
      "imagen": "img/productos/LAC039.jpg",
      "destacado": false
    },
    {
      "id": "LAC040",
      "nombre": "Jocoque Natural 500 g",
      "categoria": "Cremas y untables",
      "descripcion": "Lácteo fermentado de textura espesa, elaborado con leche de vaca, en envase de plástico de 500 gramos. Es de color blanco y sabor ácido y fresco. Se usa como dip, en tacos árabes y aderezos, y es una opción más sana que la crema o la mayonesa.",
      "precio_mxn": 85,
      "existencias": 15,
      "imagen": "img/productos/LAC040.jpg",
      "destacado": false
    },
    {
      "id": "LAC041",
      "nombre": "Cajeta de Leche de Cabra 350 g",
      "categoria": "Dulces de leche",
      "descripcion": "Dulce tradicional mexicano hecho con leche de cabra, azúcar y canela, cocinado a fuego lento, en frasco de vidrio de 350 gramos. Es de color café dorado y textura espesa. Se disfruta con crepas, pan o helado, y no contiene conservadores.",
      "precio_mxn": 85,
      "existencias": 25,
      "imagen": "img/productos/LAC041.jpg",
      "destacado": false
    },
    {
      "id": "LAC042",
      "nombre": "Leche Condensada Artesanal 375 g",
      "categoria": "Dulces de leche",
      "descripcion": "Leche de vaca concentrada y endulzada, en frasco de vidrio de 375 gramos con tapa. Es de color marfil y textura espesa y muy dulce. Es el ingrediente base para flanes, pays de limón y pasteles de tres leches, y el frasco permite guardar lo que sobra.",
      "precio_mxn": 45,
      "existencias": 25,
      "imagen": "img/productos/LAC042.jpg",
      "destacado": false
    },
    {
      "id": "LAC043",
      "nombre": "Cajeta Envinada de Leche de Cabra 350 g",
      "categoria": "Dulces de leche",
      "descripcion": "Cajeta de leche de cabra preparada con un toque de vino de jerez, en frasco de vidrio de 350 gramos. Es de color café oscuro y sabor intenso y aromático. Es ideal para postres especiales y como regalo, y se elabora de forma artesanal.",
      "precio_mxn": 90,
      "existencias": 15,
      "imagen": "img/productos/LAC043.jpg",
      "destacado": false
    },
    {
      "id": "LAC044",
      "nombre": "Jamoncillo de Leche con Nuez (6 piezas)",
      "categoria": "Dulces de leche",
      "descripcion": "Dulce tradicional mexicano de leche y azúcar con nuez picada, en caja de cartón con 6 piezas rectangulares de 30 gramos cada una. Es de color beige con trozos de nuez. Es un postre práctico para compartir o regalar, sin colorantes artificiales.",
      "precio_mxn": 65,
      "existencias": 20,
      "imagen": "img/productos/LAC044.jpg",
      "destacado": false
    },
    {
      "id": "LAC045",
      "nombre": "Arroz con Leche Artesanal 250 g",
      "categoria": "Dulces de leche",
      "descripcion": "Postre tradicional de arroz cocido en leche entera con canela y pasas, en vaso de plástico de 250 gramos con tapa. Es de color blanco cremoso con canela espolvoreada. Se come frío o caliente y es un postre casero listo para servir.",
      "precio_mxn": 32,
      "existencias": 30,
      "imagen": "img/productos/LAC045.jpg",
      "destacado": false
    },
    {
      "id": "LAC046",
      "nombre": "Flan Napolitano Individual 150 g",
      "categoria": "Dulces de leche",
      "descripcion": "Postre de leche, huevo y leche condensada con caramelo, en vaso de plástico de 150 gramos con tapa. Es de color amarillo dorado con caramelo café. Es un postre individual práctico para el lunch o después de la comida, elaborado de forma casera.",
      "precio_mxn": 35,
      "existencias": 25,
      "imagen": "img/productos/LAC046.jpg",
      "destacado": false
    },
    {
      "id": "LAC047",
      "nombre": "Helado Artesanal de Leche 1 L",
      "categoria": "Helados y paletas",
      "descripcion": "Helado cremoso elaborado con leche entera y crema, en envase de cartón de 1 litro. Se ofrece en sabores vainilla, chocolate, fresa, nuez y cajeta, cada uno con su color natural. Es ideal para compartir en casa y se entrega congelado en hielera especial.",
      "precio_mxn": 195,
      "existencias": 20,
      "imagen": "img/productos/LAC047.jpg",
      "destacado": true
    },
    {
      "id": "LAC048",
      "nombre": "Paletas de Leche (paquete de 6)",
      "categoria": "Helados y paletas",
      "descripcion": "Paletas heladas tradicionales de leche con fruta, nuez o canela, en paquete con 6 piezas de 80 gramos envueltas individualmente. Se ofrecen en sabores nuez, fresa, mango, rompope y arroz con leche. Son un antojo refrescante y se entregan congeladas.",
      "precio_mxn": 210,
      "existencias": 20,
      "imagen": "img/productos/LAC048.jpg",
      "destacado": false
    },
    {
      "id": "LAC049",
      "nombre": "Helado de Yogur Natural 500 ml",
      "categoria": "Helados y paletas",
      "descripcion": "Postre congelado elaborado con yogur natural y un toque de miel, en envase de cartón de 500 mililitros. Es de color blanco y sabor ligeramente ácido. Es una alternativa más ligera al helado tradicional y conserva los cultivos del yogur.",
      "precio_mxn": 110,
      "existencias": 15,
      "imagen": "img/productos/LAC049.jpg",
      "destacado": false
    },
    {
      "id": "LAC050",
      "nombre": "Paletas de Yogur con Fruta (paquete de 6)",
      "categoria": "Helados y paletas",
      "descripcion": "Paletas heladas de yogur con trozos de fresa, mango y frutos rojos, en paquete con 6 piezas de 70 gramos envueltas individualmente. Tienen colores claros según la fruta. Son una colación fresca y nutritiva para niños y se entregan congeladas.",
      "precio_mxn": 180,
      "existencias": 15,
      "imagen": "img/productos/LAC050.jpg",
      "destacado": false
    }
  ]
};
