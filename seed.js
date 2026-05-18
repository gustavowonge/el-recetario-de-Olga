const { agregarReceta } = require('./queries');

const recetas = [
  {
    id: "lasana-de-olga",
    nombre: "Lasaña de Olga",
    descripcion: "Lasaña casera con capas de salsa roja, bechamel, guantán, mozzarella y parmesano",
    porciones: 8,
    tiempo_prep_minutos: 45,
    tiempo_coccion_minutos: 45,
    tiempo_total_minutos: 90,
    ingredientes: [
      { nombre: "carne molida", cantidad: 500, unidad: "g", seccion: "salsa roja" },
      { nombre: "tomate", cantidad: 800, unidad: "g", notas: "O 2 latas de salsa de tomate", seccion: "salsa roja" },
      { nombre: "cebolla", cantidad: 1, unidad: "mediana picada", seccion: "salsa roja" },
      { nombre: "ajo", cantidad: 3, unidad: "dientes", seccion: "salsa roja" },
      { nombre: "sal", cantidad: 1, unidad: "cucharadita", seccion: "salsa roja" },
      { nombre: "pimienta", cantidad: 0.5, unidad: "cucharadita", seccion: "salsa roja" },
      { nombre: "hoja de laurel", cantidad: 1, unidad: "unidad", seccion: "salsa roja" },
      { nombre: "leche", cantidad: 1000, unidad: "ml", notas: "1 tarro o 1 bolsa completa", seccion: "salsa blanca" },
      { nombre: "harina", cantidad: 3, unidad: "cucharadas", seccion: "salsa blanca" },
      { nombre: "mantequilla", cantidad: 50, unidad: "g", seccion: "salsa blanca" },
      { nombre: "aceite", cantidad: 1, unidad: "cucharada", seccion: "salsa blanca" },
      { nombre: "nuez moscada", cantidad: 0.25, unidad: "cucharadita", seccion: "salsa blanca" },
      { nombre: "sal", cantidad: 0.5, unidad: "cucharadita", seccion: "salsa blanca" },
      { nombre: "pimienta", cantidad: 0.25, unidad: "cucharadita", seccion: "salsa blanca" },
      { nombre: "hoja de laurel", cantidad: 1, unidad: "unidad", seccion: "salsa blanca" },
      { nombre: "masa de guantán", cantidad: 1, unidad: "paquete", notas: "Rinde para molde 40x20-25 cm", seccion: "armado" },
      { nombre: "queso mozzarella", cantidad: 400, unidad: "g", seccion: "armado" },
      { nombre: "queso parmesano rallado", cantidad: 100, unidad: "g", seccion: "armado" }
    ],
    pasos: [
      { numero: 1, titulo: "Preparar salsa roja", instruccion: "Sofreír cebolla y ajo hasta que estén dorados", tiempo_minutos: 5 },
      { numero: 2, titulo: "Agregar tomate y carne", instruccion: "Incorporar tomate y carne molida. Mezclar bien.", tiempo_minutos: 10 },
      { numero: 3, titulo: "Condimentar salsa roja", instruccion: "Añadir sal, pimienta y hoja de laurel. Cocinar hasta que esté bien integrada y espesa.", tiempo_minutos: 15 },
      { numero: 4, titulo: "Preparar salsa blanca", instruccion: "Derretir mantequilla con aceite a fuego medio.", tiempo_minutos: 2 },
      { numero: 5, titulo: "Hacer roux", instruccion: "Agregar harina y dorar ligeramente, revolviendo constantemente.", tiempo_minutos: 3 },
      { numero: 6, titulo: "Condimentar bechamel", instruccion: "Incorporar nuez moscada, sal, pimienta y hoja de laurel.", tiempo_minutos: 1 },
      { numero: 7, titulo: "Agregar leche", instruccion: "Verter la leche tibia de golpe mientras se revuelve constantemente.", tiempo_minutos: 5 },
      { numero: 8, titulo: "Espesar bechamel", instruccion: "Mantener el fuego y revolver hasta que espese.", tiempo_minutos: 5 },
      { numero: 9, titulo: "Base del molde", instruccion: "Colocar una capa delgada de salsa blanca en el fondo del molde.", tiempo_minutos: 2 },
      { numero: 10, titulo: "Armar capas", instruccion: "Armar en capas alternadas hasta llegar a 1-1.5 cm antes del borde.", tiempo_minutos: 10 },
      { numero: 11, titulo: "Terminar", instruccion: "Colocar una última capa de masa, cubrir con salsas y parmesano.", tiempo_minutos: 5 },
      { numero: 12, titulo: "Hornear", instruccion: "Hornear a 180°C durante 40-45 minutos.", tiempo_minutos: 42 }
    ],
    notas: [
      "No poner las láminas de guantán demasiado juntas; dejar espacio para que la salsa fluya.",
      "La salsa blanca debe poder moverse, no muy espesa.",
      "No abusar del agua al ajustar la bechamel; mejor usar leche.",
      "Molde recomendado: pirex rectangular 40 cm x 20-25 cm"
    ],
    temperatura_horno: 180,
    temperatura_unidad: "celsius",
    metodo_coccion: "horno"
  },
  {
    id: "mazamorra-de-maicena",
    nombre: "Mazamorra de Maicena",
    descripcion: "Postre cremoso y reconfortante de maicena con leche",
    porciones: 4,
    tiempo_prep_minutos: 5,
    tiempo_coccion_minutos: 10,
    tiempo_total_minutos: 15,
    ingredientes: [
      { nombre: "leche", cantidad: 1000, unidad: "ml", notas: "1 tarro completo" },
      { nombre: "agua", cantidad: 1000, unidad: "ml", notas: "Misma medida que la leche" },
      { nombre: "maicena", cantidad: 3, unidad: "cucharadas", notas: "Disuelta en media taza de agua" },
      { nombre: "agua para disolver maicena", cantidad: 120, unidad: "ml", notas: "Media taza aproximadamente" },
      { nombre: "azúcar", cantidad: 4, unidad: "cucharadas", notas: "Al gusto" },
      { nombre: "vainilla", cantidad: 1, unidad: "cucharadita" },
      { nombre: "canela en rama", cantidad: 1, unidad: "rama" },
      { nombre: "clavo de olor", cantidad: 2, unidad: "unidades" },
      { nombre: "canela en polvo", cantidad: 0.5, unidad: "cucharadita", notas: "Para espolvorear" }
    ],
    pasos: [
      { numero: 1, titulo: "Disolver maicena", instruccion: "Disolver las 3 cucharadas de maicena en media taza de agua fría.", tiempo_minutos: 2 },
      { numero: 2, titulo: "Juntar líquidos", instruccion: "Verter la leche y el agua en una ollita.", tiempo_minutos: 1 },
      { numero: 3, titulo: "Agregar condimentos", instruccion: "Añadir canela, clavos y azúcar.", tiempo_minutos: 1 },
      { numero: 4, titulo: "Llevar a hervor", instruccion: "A fuego medio-alto, cuando hierva agregar maicena disueltas revolviendo.", tiempo_minutos: 4 },
      { numero: 5, titulo: "Espesar", instruccion: "Continuar revolviendo hasta que rompa el hervor y espese.", tiempo_minutos: 3 },
      { numero: 6, titulo: "Añadir vainilla", instruccion: "Agregar vainilla y mezclar.", tiempo_minutos: 1 },
      { numero: 7, titulo: "Retirar especias", instruccion: "Sacar canela y clavos.", tiempo_minutos: 1 },
      { numero: 8, titulo: "Servir", instruccion: "Verter en platos individuales y espolvorear con canela.", tiempo_minutos: 2 }
    ],
    notas: [
      "Remover constantemente para evitar grumos.",
      "Maicena debe estar bien disuelta antes de agregarla.",
      "Se puede servir tibia o fría.",
      "Azúcar al gusto; probar y ajustar."
    ],
    temperatura_horno: null,
    temperatura_unidad: null,
    metodo_coccion: "estufa"
  },
  {
    id: "salsa-verde-olga",
    nombre: "Salsa Verde",
    descripcion: "Salsa fresca de albahaca para pasta, lista al momento",
    porciones: 4,
    tiempo_prep_minutos: 10,
    tiempo_coccion_minutos: 0,
    tiempo_total_minutos: 10,
    ingredientes: [
      { nombre: "hojas de albahaca fresca", cantidad: 50, unidad: "g", notas: "Lavar bien" },
      { nombre: "queso fresco o parmesano", cantidad: 100, unidad: "g", notas: "Parmesano queda más espectacular" },
      { nombre: "leche", cantidad: 120, unidad: "ml" },
      { nombre: "aceite de oliva", cantidad: 3, unidad: "cucharadas" },
      { nombre: "pecanas", cantidad: 50, unidad: "g", notas: "Opcional" },
      { nombre: "sal", cantidad: 0.5, unidad: "cucharadita" },
      { nombre: "pimienta", cantidad: 0.25, unidad: "cucharadita" }
    ],
    pasos: [
      { numero: 1, titulo: "Preparar albahaca", instruccion: "Lavar bien las hojas de albahaca fresca.", tiempo_minutos: 3 },
      { numero: 2, titulo: "Licuar", instruccion: "Poner en licuadora: albahaca, queso, leche, aceite, pecanas, sal y pimienta. Licuar hasta homogéneo.", tiempo_minutos: 3 },
      { numero: 3, titulo: "Ajustar sabor", instruccion: "Probar y rectificar sal y pimienta.", tiempo_minutos: 1 },
      { numero: 4, titulo: "Servir", instruccion: "Servir inmediatamente sobre pasta caliente.", tiempo_minutos: 2 }
    ],
    notas: [
      "Salsa se sirve al momento, no se cocina.",
      "Usar albahaca fresca, no seca.",
      "Parmesano en lugar de queso fresco intensifica sabor.",
      "Pecanas añaden textura.",
      "Perfecta para pasta fresca o seca."
    ],
    temperatura_horno: null,
    temperatura_unidad: null,
    metodo_coccion: "crudo/licuadora"
  },
  {
    id: "salsa-tomate-carne-olga",
    nombre: "Salsa de Tomate con Carne",
    descripcion: "Salsa de tomate casera con carne molida dorada, aromática y larga cocción",
    porciones: 6,
    tiempo_prep_minutos: 20,
    tiempo_coccion_minutos: 90,
    tiempo_total_minutos: 110,
    ingredientes: [
      { nombre: "tomate fresco", cantidad: 1000, unidad: "g", notas: "Aproximadamente 1 kilo", seccion: "sancocho" },
      { nombre: "cebolla", cantidad: 1, unidad: "mediana", notas: "Partida en 2-3 partes", seccion: "sancocho" },
      { nombre: "pimiento", cantidad: 1, unidad: "mediano", notas: "Opcional", seccion: "sancocho" },
      { nombre: "clavo de olor", cantidad: 2, unidad: "unidades", seccion: "sancocho" },
      { nombre: "canela en rama", cantidad: 1, unidad: "rama", seccion: "sancocho" },
      { nombre: "hoja de laurel", cantidad: 1, unidad: "hoja", seccion: "sancocho" },
      { nombre: "azúcar", cantidad: 2.5, unidad: "cucharadas", notas: "Para ajustar acidez", seccion: "sancocho" },
      { nombre: "carne molida", cantidad: 500, unidad: "g", notas: "De buena calidad", seccion: "sofrito" },
      { nombre: "zanahoria", cantidad: 4, unidad: "medianas", notas: "Peladas y cortadas", seccion: "sofrito" },
      { nombre: "cebolla", cantidad: 1, unidad: "mediana", notas: "Picada para el sofrito", seccion: "sofrito" },
      { nombre: "hoja de laurel", cantidad: 1, unidad: "hoja", seccion: "sofrito" },
      { nombre: "vino tinto o blanco", cantidad: 180, unidad: "ml", notas: "Tres cuartos de taza", seccion: "coccion" },
      { nombre: "aceite", cantidad: 3, unidad: "cucharadas", seccion: "coccion" },
      { nombre: "sal", cantidad: 1, unidad: "cucharadita", notas: "Al gusto", seccion: "coccion" },
      { nombre: "pimienta", cantidad: 0.5, unidad: "cucharadita", seccion: "coccion" }
    ],
    pasos: [
      { numero: 1, titulo: "Sancochar tomate", instruccion: "Poner 1 kilo de tomate a sancochar con clavo, canela, sal, pimienta, cebolla partida, pimiento, laurel y azúcar.", tiempo_minutos: 25 },
      { numero: 2, titulo: "Colar tomate", instruccion: "Cuando esté bien sancochado, pasar por colador. Reservar el líquido.", tiempo_minutos: 5 },
      { numero: 3, titulo: "Dorar carne", instruccion: "Calentar aceite y dorar la carne molida bien, bien, bien dorada. Retirar.", tiempo_minutos: 10 },
      { numero: 4, titulo: "Dorar zanahoria", instruccion: "En el mismo aceite, dorar zanahorias cortadas, casi caramelizadas.", tiempo_minutos: 15 },
      { numero: 5, titulo: "Sofrito", instruccion: "Agregar cebolla picada a las zanahorias y mezclar bien.", tiempo_minutos: 3 },
      { numero: 6, titulo: "Retornar carne", instruccion: "Volver a agregar la carne dorada y mezclar todo.", tiempo_minutos: 2 },
      { numero: 7, titulo: "Agregar tomate colado", instruccion: "Verter el caldo de tomate colado sobre la mezcla.", tiempo_minutos: 2 },
      { numero: 8, titulo: "Condimentar", instruccion: "Agregar vino y 2 hojas de laurel. Rectificar sal.", tiempo_minutos: 1 },
      { numero: 9, titulo: "Ajustar acidez", instruccion: "Probar. Si está muy ácida, agregar más azúcar. Rectificar sabor.", tiempo_minutos: 2 },
      { numero: 10, titulo: "Cocción larga", instruccion: "Dejar servir (cocinar a fuego bajo) bastante, bastante rato. Mínimo 45-60 minutos.", tiempo_minutos: 60 },
      { numero: 11, titulo: "Servir", instruccion: "Servir sobre pasta.", tiempo_minutos: 2 }
    ],
    notas: [
      "El secreto está en dorar bien la carne y zanahoria, casi caramelizadas.",
      "El sancocho inicial del tomate es crucial.",
      "Cuanto más tiempo cocine a fuego bajo, mejor el sabor.",
      "Rectificar sabor durante la cocción.",
      "Si queda muy ácida, añadir más azúcar poco a poco.",
      "Las zanahorias quedan casi disueltas, dándole dulzor natural.",
      "Ideal para hacer en grandes cantidades y congelar."
    ],
    temperatura_horno: null,
    temperatura_unidad: null,
    metodo_coccion: "estufa"
  }
];

const inicializar = async () => {
  try {
    console.log('Iniciando carga de recetas...');
    for (const receta of recetas) {
      await agregarReceta(receta);
      console.log(`✓ ${receta.nombre}`);
    }
    console.log('\n✓ Todas las recetas cargadas');
    process.exit(0);
  } catch (err) {
    console.error('Error:', err.message);
    process.exit(1);
  }
};

inicializar();
