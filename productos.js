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
      { id: 'uno', nombre: '1 oso', precio: 40, unidades: 1 },
      { id: 'dos', nombre: 'Pack de 2 osos', precio: 60, unidades: 2 },
    ],
    datos: [['Altura', '25 cm'], ['Caja de regalo', 'No incluida']],
  },
  {
    id: 'rosa-eterna',
    nombre: 'Rosa eterna',
    resumen: 'Una sola rosa, dentro de una cúpula.',
    texto: ['Idea de producto. Falta elegir el modelo y el proveedor.'],
    imagen: () => 'img/rosa-eterna.svg',
    formatos: [{ id: 'unico', nombre: 'Único', precio: null, unidades: 1 }],
    datos: [['Medidas', null], ['Tipo de rosa', null]],
  },
  {
    id: 'joyero-de-rosas',
    nombre: 'Caja de rosas con joyero',
    resumen: 'Rosas arriba y un cajón para joyas debajo.',
    texto: ['Idea de producto. Falta elegir el modelo y el proveedor.'],
    imagen: () => 'img/joyero.svg',
    formatos: [{ id: 'unico', nombre: 'Único', precio: null, unidades: 1 }],
    datos: [['Medidas', null], ['Joyas', 'No incluidas']],
  },
];
