const MAXIMO = 10;
const CLAVE = 'maqueta-carrito-2';
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const euros = (n) => `${Number.isInteger(n) ? n : n.toFixed(2).replace('.', ',')} €`;
const crear = (etiqueta, props = {}, ...hijos) => {
  const e = Object.assign(document.createElement(etiqueta), props);
  e.append(...hijos);
  return e;
};
const pendiente = (t) => crear('span', { className: 'pendiente', textContent: t });
const producto = (id) => PRODUCTOS.find((p) => p.id === id);
const desde = (p) => {
  const precios = p.formatos.map((f) => f.precio).filter((x) => x !== null);
  return precios.length ? Math.min(...precios) : null;
};

// Carrito: { "producto|color|formato": cantidad }
function abrir(clave) {
  const [id, color, formato] = clave.split('|');
  const p = producto(id);
  const f = p?.formatos.find((x) => x.id === formato);
  const c = p?.colores?.find((x) => x.id === color);
  return f && f.precio !== null && (c || !p.colores) ? { p, f, c } : null;
}
function leer() {
  try {
    const c = JSON.parse(localStorage.getItem(CLAVE)) ?? {};
    return Object.fromEntries(Object.entries(c).filter(([k, n]) => abrir(k) && Number.isInteger(n) && n > 0 && n <= MAXIMO));
  } catch { return {}; }
}
function guardar(c) { localStorage.setItem(CLAVE, JSON.stringify(c)); contar(); }
function contar() {
  const n = Object.values(leer()).reduce((a, b) => a + b, 0);
  $$('[data-contador]').forEach((e) => { e.textContent = n; });
}
contar();

// Tarjetas de producto (portada, catálogo y "más regalos")
$$('[data-productos]').forEach((zona) => {
  const actual = new URLSearchParams(location.search).get('id') ?? PRODUCTOS[0].id;
  const lista = zona.dataset.productos === 'otros' ? PRODUCTOS.filter((p) => p.id !== actual) : PRODUCTOS;
  zona.append(...lista.map((p) => {
    const d = desde(p);
    const precio = crear('p', { className: 'precio' });
    precio.append(d === null ? pendiente('Precio por decidir') : `${p.formatos.length > 1 ? 'Desde ' : ''}${euros(d)}`);
    return crear('li', {},
      crear('div', { className: 'panel' }, crear('img', { src: p.imagen(), alt: '' })),
      crear('h3', {}, crear('a', { href: `producto.html?id=${p.id}`, textContent: p.nombre })),
      crear('p', { textContent: p.resumen }), precio);
  }));
});

// Ficha
const compra = $('#compra');
if (compra) {
  const q = new URLSearchParams(location.search);
  const p = producto(q.get('id')) ?? PRODUCTOS[0];
  let cantidad = 1;
  document.title = `${p.nombre} | Provisional`;
  $('h1').textContent = p.nombre;
  $('#texto').append(...p.texto.map((t) => crear('p', { textContent: t })));
  $('#datos').prepend(...p.datos.map(([k, v]) => crear('div', {}, crear('dt', { textContent: k }), crear('dd', {}, v ?? pendiente('Pendiente')))));
  const opcion = (grupo, o, i, muestra) => {
    const texto = crear('span', { textContent: o.nombre });
    if (muestra) { const m = crear('i'); m.style.background = muestra; texto.prepend(m); }
    return crear('label', { className: 'opcion' }, crear('input', { type: 'radio', name: grupo, value: o.id, checked: i === 0 }), texto);
  };
  if (p.colores) $('#colores').append(...p.colores.map((c, i) => opcion('color', c, i, c.muestra)));
  else $('#colores').hidden = true;
  $('#formatos').append(...p.formatos.map((f, i) => opcion('formato', f, i)));
  $('#formatos').hidden = p.formatos.length < 2;
  if (p.formatos.some((f) => f.id === q.get('formato'))) compra.elements.formato.value = q.get('formato');

  const eleccion = () => {
    const d = new FormData(compra);
    return { color: d.get('color') ?? '', f: p.formatos.find((x) => x.id === d.get('formato')) };
  };
  const pintar = () => {
    const { color, f } = eleccion();
    const hay = f.precio !== null;
    $('#precio').replaceChildren(hay ? euros(f.precio) : pendiente('Precio por decidir'));
    $('#zona-cantidad').hidden = !hay;
    $('#anadir').disabled = !hay;
    $('#anadir').textContent = hay ? 'Añadir al carrito' : 'Todavía no se puede comprar';
    $('#cantidad').textContent = cantidad;
    $('#menos').disabled = cantidad <= 1;
    $('#mas').disabled = cantidad >= MAXIMO;
    const nombreColor = p.colores?.find((c) => c.id === color)?.nombre.toLowerCase();
    $('#foto').className = f.unidades > 1 ? 'doble' : '';
    $('#foto').replaceChildren(...Array.from({ length: f.unidades }, (_, i) =>
      crear('img', { src: p.imagen(color || undefined), alt: i ? '' : `Dibujo: ${p.nombre}${nombreColor ? `, color ${nombreColor}` : ''}` })));
  };
  compra.addEventListener('change', pintar);
  $('#menos').addEventListener('click', () => { cantidad--; pintar(); });
  $('#mas').addEventListener('click', () => { cantidad++; pintar(); });
  compra.addEventListener('submit', (e) => {
    e.preventDefault();
    const { color, f } = eleccion();
    if (f.precio === null) return;
    const c = leer();
    const clave = `${p.id}|${color}|${f.id}`;
    c[clave] = Math.min(MAXIMO, (c[clave] ?? 0) + cantidad);
    guardar(c);
    location.href = 'carrito.html';
  });
  pintar();
}

// Página del carrito
const lineas = $('#lineas');
if (lineas) {
  const pintar = () => {
    const carrito = leer();
    const claves = Object.keys(carrito);
    $('#vacio').hidden = claves.length > 0;
    $('#lleno').hidden = claves.length === 0;
    lineas.replaceChildren(...claves.map((k) => {
      const { p, f, c } = abrir(k);
      const n = carrito[k];
      const li = $('#linea').content.firstElementChild.cloneNode(true);
      const detalle = [p.formatos.length > 1 && f.nombre, c?.nombre].filter(Boolean).join(', ');
      $('img', li).src = p.imagen(c?.id);
      $('h2', li).textContent = p.nombre;
      $('.detalle', li).textContent = detalle;
      $('output', li).textContent = n;
      $('.precio', li).textContent = euros(f.precio * n);
      const cambiar = (x) => { const t = leer(); if (x) t[k] = x; else delete t[k]; guardar(t); pintar(); };
      const [menos, mas] = $$('.cantidad button', li);
      const quitar = $('.enlace', li);
      menos.setAttribute('aria-label', `Quitar uno: ${p.nombre}, ${detalle}`);
      mas.setAttribute('aria-label', `Añadir uno: ${p.nombre}, ${detalle}`);
      quitar.setAttribute('aria-label', `Quitar del carrito: ${p.nombre}, ${detalle}`);
      menos.disabled = n <= 1;
      mas.disabled = n >= MAXIMO;
      menos.addEventListener('click', () => cambiar(n - 1));
      mas.addEventListener('click', () => cambiar(n + 1));
      quitar.addEventListener('click', () => cambiar(0));
      return li;
    }));
    $('#total').textContent = euros(claves.reduce((t, k) => t + abrir(k).f.precio * carrito[k], 0));
  };
  $('#pagar').addEventListener('click', () => { $('#nota-pago').hidden = false; });
  pintar();
}

// Contacto: en la maqueta no se envía nada
$('#contacto')?.addEventListener('submit', (e) => { e.preventDefault(); $('#nota-contacto').hidden = false; });
