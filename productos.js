// Catálogo de la maqueta. Aquí se añaden productos y se cambian nombres, precios y textos.
// precio: null = por decidir (se ve en la web, pero no se puede añadir al carrito).
const PRODUCTOS = [
  {
    id: 'oso-de-rosas',
    nombre: 'Oso de rosas',
    resumen: 'De 25 cm, en cinco colores.',
    texto: ['Un oso cubierto de rosas artificiales, con un lazo negro. No necesita agua ni cuidados y no se marchita.', 'Trae flores de recambio por si alguna se suelta.'],
    colores: [
      { id: 'rojo', nombre: 'Rojo', muestra: '#b91335' },
      { id: 'blanco', nombre: 'Blanco', muestra: '#ffffff' },
      { id: 'rosa', nombre: 'Rosa', muestra: '#ff9fae' },
      { id: 'morado', nombre: 'Morado', muestra: '#7d55b8' },
      { id: 'negro', nombre: 'Negro', muestra: '#2a2427' },
    ],
    imagen: (color) => `img/oso-${color ?? 'rojo'}.svg`,
    formatos: [
      { id: 'uno', nombre: '1 oso', precio: 24.9, unidades: 1 },
      { id: 'dos', nombre: 'Pack de 2 osos', precio: 39.9, unidades: 2 },
    ],
    datos: [['Altura', '25 cm'], ['Caja de regalo', 'No incluida']],
  },
  {
    id: 'rosa-eterna',
    nombre: 'Rosas en cúpula con luz',
    resumen: 'Dos rosas de tela, cúpula de cristal y luz LED.',
    texto: ['Dos rosas de tela dentro de una cúpula de cristal, con una base de madera y pequeñas luces LED cálidas alrededor.', 'Son artificiales: no necesitan agua ni cuidados.'],
    colores: [
      { id: 'rojo', nombre: 'Rojo vino', muestra: '#b91335' },
      { id: 'blanco', nombre: 'Blanco marfil', muestra: '#fffaf0' },
    ],
    imagen: (color) => `img/cupula-${color ?? 'rojo'}.svg`,
    formatos: [{ id: 'unico', nombre: 'Único', precio: 29.9, unidades: 1 }],
    datos: [['Altura', '20 cm'], ['Diámetro de la base', '9 cm'], ['Material', 'Tela, cristal y madera']],
  },
  {
    id: 'joyero-de-rosas',
    nombre: 'Caja de rosa con joyero',
    resumen: 'Una rosa arriba y un cajón para joyas debajo.',
    texto: ['Una rosa artificial bajo una tapa transparente y, debajo, un cajón para guardar anillos, broches o cadenas finas.', 'Viene con una bolsa de regalo a juego.'],
    imagen: () => 'img/joyero.svg',
    formatos: [{ id: 'unico', nombre: 'Único', precio: 24.9, unidades: 1 }],
    datos: [['Medidas', '7 x 7 x 10 cm'], ['Material', 'Plástico y resina'], ['Bolsa de regalo', 'Incluida'], ['Joyas', 'No incluidas']],
  },
];
