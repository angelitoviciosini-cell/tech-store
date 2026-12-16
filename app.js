/* ============================================================
   TECH STORE — Lógica de la aplicación
   Catálogo de productos, carrito (LocalStorage), filtros,
   búsqueda, modal de detalle, contacto y notificaciones.
   ============================================================ */

'use strict';

/* ============================================================
   1. CATÁLOGO DE PRODUCTOS
   Estructura pensada para migrar a una API/base de datos:
   cada producto tiene id, nombre, categoría, precio, imagen,
   descripción y especificaciones.
   ============================================================ */
const PRODUCTS = [
  // --- Computadoras y laptops ---
  { id: 1,  name: 'Ultrabook Pro 14',        category: 'Computadoras y laptops', price: 1299, oldPrice: 1599, image: 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&w=800&q=80', desc: 'Laptop ultradelgada con procesador de última generación, 16 GB de RAM y SSD de 512 GB.', specs: ['Procesador Intel Core i7', '16 GB RAM DDR5', 'SSD 512 GB NVMe', 'Pantalla 14" 2.8K OLED', 'Batería 18 h'], stock: true, badge: 'offer' },
  { id: 2,  name: 'Laptop Gamer Titan X',     category: 'Computadoras y laptops', price: 1899, oldPrice: 2199, image: 'https://images.unsplash.com/photo-1593642632823-8f785ba67e45?auto=format&fit=crop&w=800&q=80', desc: 'Equipo gamer de alto rendimiento con gráfica dedicada RTX y refrigeración avanzada.', specs: ['RTX 4070 8 GB', 'Ryzen 7 7840HS', '32 GB RAM', 'SSD 1 TB', 'Pantalla 165 Hz'], stock: true, badge: 'new' },
  { id: 3,  name: 'MacBook Air M3',           category: 'Computadoras y laptops', price: 1199, image: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=800&q=80', desc: 'Silenciosa, rápida y con una batería que dura todo el día.', specs: ['Apple M3', '16 GB RAM unificada', 'SSD 256 GB', 'Pantalla Liquid Retina 13.6"', 'Hasta 18 h de batería'], stock: true },
  { id: 4,  name: 'Laptop Ryzen 5 Everyday',  category: 'Computadoras y laptops', price: 649,  image: 'https://images.unsplash.com/photo-1541807084-5c52b6b3adef?auto=format&fit=crop&w=800&q=80', desc: 'Ideal para trabajo, estudios y entretenimiento diario.', specs: ['Ryzen 5 7530U', '8 GB RAM', 'SSD 512 GB', 'Pantalla 15.6" Full HD'], stock: true },
  { id: 5,  name: 'Laptop Business Secure',   category: 'Computadoras y laptops', price: 999,  image: 'https://images.unsplash.com/photo-1603302576837-37561b2e2302?auto=format&fit=crop&w=800&q=80', desc: 'Diseñada para profesionales: teclado retroiluminado, seguridad biométrica y cámara IR.', specs: ['Core i5 13ª gen', '16 GB RAM', 'SSD 512 GB', 'Windows 11 Pro', 'Lector de huellas'], stock: false },

  // --- Componentes de PC ---
  { id: 6,  name: 'Tarjeta Madre B650 ATX',   category: 'Componentes de PC', price: 189,  oldPrice: 229, image: 'https://images.unsplash.com/photo-1550009158-9ebf69173e03?auto=format&fit=crop&w=800&q=80', desc: 'Placa base ATX con soporte DDR5, Wi-Fi 6E y múltiples opciones de expansión.', specs: ['Socket AM5', 'DDR5 hasta 7200 MHz', 'Wi-Fi 6E + BT 5.3', '3x M.2 NVMe', 'PCIe 5.0'], stock: true, badge: 'offer' },
  { id: 7,  name: 'Gabinete RGB Phalanx',      category: 'Componentes de PC', price: 129,  image: 'https://images.unsplash.com/photo-1587202372775-e229f172b9d7?auto=format&fit=crop&w=800&q=80', desc: 'Gabinete gaming con panel de vidrio templado, 4 ventiladores ARGB incluidos.', specs: ['ATX Mid Tower', '4x ventiladores 120 mm ARGB', 'Panel templado', 'Soporte hasta 360 mm radiador'], stock: true },
  { id: 8,  name: 'Fuente de Poder 850W Gold', category: 'Componentes de PC', price: 109,  oldPrice: 139, image: 'https://images.unsplash.com/photo-1555617981-dac3880eac6e?auto=format&fit=crop&w=800&q=80', desc: 'Alimentación modular 80 Plus Gold, totalmente silenciosa y con protección completa.', specs: ['850 W 80 Plus Gold', '100% modular', 'Certificación ATX 3.0', 'Garantía 10 años'], stock: true, badge: 'discount' },

  // --- Tarjetas gráficas ---
  { id: 9,  name: 'GPU RTX 4060 Ti 8GB',      category: 'Tarjetas gráficas', price: 449,  oldPrice: 529, image: 'https://images.unsplash.com/photo-1615663245857-ac93bb7c39e7?auto=format&fit=crop&w=800&q=80', desc: 'Rendimiento 1440p excelente para juegos y creación de contenido.', specs: ['8 GB GDDR6', 'DLSS 3', 'Ray tracing', 'Triple ventilador'], stock: true, badge: 'offer' },
  { id: 10, name: 'GPU RTX 4070 Super',       category: 'Tarjetas gráficas', price: 599,  image: 'https://images.unsplash.com/photo-1591799264318-7e6ef8ddb7ea?auto=format&fit=crop&w=800&q=80', desc: 'La reina del 1440p: máxima fluidez y soporte para IA generativa.', specs: ['12 GB GDDR6X', 'Ada Lovelace', 'Ray tracing mejorado', 'Ventilación axial'], stock: true },
  { id: 11, name: 'GPU RX 7600 XT',           category: 'Tarjetas gráficas', price: 299,  image: 'https://images.unsplash.com/photo-1589254065878-42c9da997008?auto=format&fit=crop&w=800&q=80', desc: 'Gran relación calidad-precio para gaming en 1080p/1440p.', specs: ['16 GB GDDR6', 'AMD RDNA 3', 'AV1 decode', 'Dual slot'], stock: false },

  // --- Procesadores ---
  { id: 12, name: 'Procesador Ryzen 7 7800X3D', category: 'Procesadores', price: 369, oldPrice: 429, image: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=800&q=80', desc: 'El CPU gaming definitivo gracias a su tecnología 3D V-Cache.', specs: ['8 núcleos / 16 hilos', 'Hasta 5.0 GHz', '3D V-Cache 96 MB', 'Socket AM5'], stock: true, badge: 'discount' },
  { id: 13, name: 'Procesador Core i5-14600K', category: 'Procesadores', price: 289, image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=800&q=80', desc: 'Rendimiento equilibrado para gaming y productividad.', specs: ['14 núcleos / 20 hilos', 'Hasta 5.3 GHz', 'Socket LGA1700', 'Sin iGPU'], stock: true },
  { id: 14, name: 'Procesador Ryzen 5 7600',   category: 'Procesadores', price: 199, image: 'https://images.unsplash.com/photo-1591488320449-011701bb6704?auto=format&fit=crop&w=800&q=80', desc: 'Eficiente y moderno, perfecto para builds AM5 de entrada.', specs: ['6 núcleos / 12 hilos', 'Arquitectura Zen 4', 'Socket AM5', 'Gráficos Radeon'], stock: true },

  // --- Memorias RAM ---
  { id: 15, name: 'RAM DDR5 32GB Kit (2x16)',  category: 'Memorias RAM', price: 109, oldPrice: 139, image: 'https://images.unsplash.com/photo-1591799264318-7e6ef8ddb7ea?auto=format&fit=crop&w=800&q=80', desc: 'Kit de alto rendimiento con disipador RGB y XMP 6000 MHz.', specs: ['DDR5 6000 MHz CL30', '2x16 GB', 'Perfil XMP/EXPO', 'Disipador RGB'], stock: true, badge: 'offer' },
  { id: 16, name: 'RAM DDR4 16GB 3200MHz',     category: 'Memorias RAM', price: 49,  image: 'https://images.unsplash.com/photo-1561154464-82e9adf32764?auto=format&fit=crop&w=800&q=80', desc: 'Memoria confiable para actualizar equipos existentes.', specs: ['DDR4 3200 MHz', '16 GB', 'Perfil XMP', 'Baja latencia'], stock: true },

  // --- Almacenamiento ---
  { id: 17, name: 'SSD NVMe 1TB Gen4',         category: 'Almacenamiento SSD y HDD', price: 79, oldPrice: 99, image: 'https://images.unsplash.com/photo-1593305841991-05c297ba4575?auto=format&fit=crop&w=800&q=80', desc: 'Velocidad extrema de hasta 7000 MB/s con disipador incluido.', specs: ['NVMe PCIe 4.0', 'Hasta 7000 MB/s', '1 TB', 'DRAM caché', '5 años garantía'], stock: true, badge: 'discount' },
  { id: 18, name: 'SSD SATA 2TB',              category: 'Almacenamiento SSD y HDD', price: 129, image: 'https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?auto=format&fit=crop&w=800&q=80', desc: 'Amplio almacenamiento a precio accesible con velocidades SATA.', specs: ['SATA III', 'Hasta 560 MB/s', '2 TB', 'Ideal para laptops'], stock: true },
  { id: 19, name: 'Disco HDD 4TB Surveillance', category: 'Almacenamiento SSD y HDD', price: 89,  image: 'https://images.unsplash.com/photo-1580983561371-7f4b242d8ec5?auto=format&fit=crop&w=800&q=80', desc: 'Almacenamiento masivo para backups, NAS y videovigilancia.', specs: ['4 TB', '7200 RPM', '64 MB caché', 'SATA III'], stock: true },

  // --- Monitores ---
  { id: 20, name: 'Monitor Gaming 27" 165Hz',  category: 'Monitores', price: 349, oldPrice: 429, image: 'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?auto=format&fit=crop&w=800&q=80', desc: 'QHD IPS con 165 Hz, 1 ms y HDR400 para una experiencia inmersiva.', specs: ['27" QHD IPS', '165 Hz / 1 ms', 'HDR400', 'Sincronización adaptativa'], stock: true, badge: 'offer' },
  { id: 21, name: 'Monitor 4K UHD 32"',         category: 'Monitores', price: 499, image: 'https://images.unsplash.com/photo-1547394765-185e1e68f34e?auto=format&fit=crop&w=800&q=80', desc: 'Resolución 4K para diseño, edición y productividad profesional.', specs: ['32" 4K UHD', '60 Hz', '98% DCI-P3', 'Soporte ajustable'], stock: true },

  // --- Teclados y ratones ---
  { id: 22, name: 'Teclado Mecánico RGB Pro',   category: 'Teclados y ratones', price: 99,  image: 'https://images.unsplash.com/photo-1527814050087-3793815479db?auto=format&fit=crop&w=800&q=80', desc: 'Switches mecánicos clicky, keycaps doubleshot y RGB por tecla.', specs: ['Switches mecánicos', 'RGB por tecla', 'Anti-ghosting', 'Estructura aluminio'], stock: true, badge: 'new' },
  { id: 23, name: 'Ratón Gamer Viper 26K',      category: 'Teclados y ratones', price: 59,  oldPrice: 79, image: 'https://images.unsplash.com/photo-1618384887929-16ec33fab9ef?auto=format&fit=crop&w=800&q=80', desc: 'Sensor óptico de 26000 DPI con 8 botones programables.', specs: ['26.000 DPI', '8 botones programables', 'Cable USB-C desmontable', '60 g liviano'], stock: true, badge: 'discount' },
  { id: 24, name: 'Teclado Inalámbrico Slim',   category: 'Teclados y ratones', price: 45,  image: 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?auto=format&fit=crop&w=800&q=80', desc: 'Diseño ultra-delgado, silencioso y con conexión Bluetooth triple.', specs: ['Bluetooth 5.1', 'Ultra delgado', 'Batería 18 meses', 'Retroiluminado'], stock: true },

  // --- Auriculares ---
  { id: 25, name: 'Auriculares Studio Pro X',  category: 'Auriculares', price: 149, oldPrice: 199, image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=800&q=80', desc: 'Cancelación activa de ruido, drivers de 40 mm y 40 h de batería.', specs: ['ANC híbrida', 'Drivers 40 mm', '40 h de batería', 'Bluetooth 5.3', 'Multipunto'], stock: true, badge: 'offer' },
  { id: 26, name: 'Auriculares In-Ear Buds',    category: 'Auriculares', price: 79,  image: 'https://images.unsplash.com/photo-1590658268037-6bf12165a8df?auto=format&fit=crop&w=800&q=80', desc: 'Auriculares inalámbricos compactos con carga inalámbrica.', specs: ['Drivers 11 mm', '24 h totales', 'Carga inalámbrica', 'IPX5 resistente'], stock: true },
  { id: 27, name: 'Auriculares Gamer Onyx',     category: 'Auriculares', price: 89,  image: 'https://images.unsplash.com/photo-1583394838336-acd977736f90?auto=format&fit=crop&w=800&q=80', desc: 'Sonido envolvente 7.1, micrófono con reducción de ruido y RGB.', specs: ['Sonido 7.1', 'Micrófono omnidireccional', 'RGB personalizable', 'Acolchado memoria'], stock: false },

  // --- Accesorios tecnológicos ---
  { id: 28, name: 'Smartphone Galaxy S24',      category: 'Accesorios tecnológicos', price: 899, image: 'https://images.unsplash.com/photo-1611186871348-b1ce696e52c9?auto=format&fit=crop&w=800&q=80', desc: 'Pantalla AMOLED 6.2", cámara de 200 MP y carga ultra rápida.', specs: ['6.2" AMOLED 120 Hz', '200 MP principal', 'Carga 45 W', 'IP68'], stock: true, badge: 'new' },
  { id: 29, name: 'Tablet Pro 11"',             category: 'Accesorios tecnológicos', price: 449, image: 'https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?auto=format&fit=crop&w=800&q=80', desc: 'Pantalla OLED de 11", soporte para lápiz y teclado magnético.', specs: ['11" OLED 120 Hz', 'Soporte lápiz', '8 GB RAM', 'Wi-Fi 6E'], stock: true },
  { id: 30, name: 'Cámara Action 4K',           category: 'Accesorios tecnológicos', price: 249, oldPrice: 299, image: 'https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?auto=format&fit=crop&w=800&q=80', desc: 'Cámara compacta 4K con estabilización y modo sumergible.', specs: ['Video 4K 60 fps', 'Estabilización electrónica', 'Resistente al agua 10 m', 'Pantalla frontal'], stock: true, badge: 'discount' },
];

/* ============================================================
   2. CONSTANTES Y UTILIDADES
   ============================================================ */
const CATEGORIES = [...new Set(PRODUCTS.map(p => p.category))];
const CART_KEY = 'techstore_cart';
const fmt = n => '$' + n.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const byId = id => PRODUCTS.find(p => p.id === Number(id));

/* ============================================================
   3. ESTADO DEL CARRITO (persistente en LocalStorage)
   ============================================================ */
let cart = [];
try { cart = JSON.parse(localStorage.getItem(CART_KEY)) || []; }
catch { cart = []; }

function saveCart() {
  localStorage.setItem(CART_KEY, JSON.stringify(cart));
}

/* ============================================================
   4. TOASTS (notificaciones)
   ============================================================ */
function showToast(title, message, icon = '✅') {
  const container = document.getElementById('toastContainer');
  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.innerHTML = `
    <span class="toast-icon">${icon}</span>
    <div><strong>${title}</strong><span>${message}</span></div>`;
  container.appendChild(toast);
  setTimeout(() => {
    toast.classList.add('removing');
    toast.addEventListener('animationend', () => toast.remove());
  }, 3000);
}

/* ============================================================
   5. RENDERIZADO DE PRODUCTOS
   ============================================================ */
const state = { search: '', category: 'all', sort: 'default' };

function getVisibleProducts() {
  let list = PRODUCTS.filter(p => {
    const matchSearch = p.name.toLowerCase().includes(state.search.toLowerCase());
    const matchCat = state.category === 'all' || p.category === state.category;
    return matchSearch && matchCat;
  });

  switch (state.sort) {
    case 'price-asc':  list.sort((a, b) => a.price - b.price); break;
    case 'price-desc': list.sort((a, b) => b.price - a.price); break;
    case 'name':       list.sort((a, b) => a.name.localeCompare(b.name)); break;
    case 'discount':   list.sort((a, b) => ((b.oldPrice || 0) - b.price) - ((a.oldPrice || 0) - a.price)); break;
  }
  return list;
}

function badgeHTML(p) {
  const badges = [];
  if (p.badge === 'offer') badges.push('<span class="badge badge-offer">Oferta</span>');
  if (p.badge === 'discount') badges.push('<span class="badge badge-discount">-' + Math.round((1 - p.price / p.oldPrice) * 100) + '%</span>');
  if (p.badge === 'new') badges.push('<span class="badge badge-new">Nuevo</span>');
  return badges.join('');
}

function priceHTML(p) {
  return `
    <div class="product-price-row">
      <span class="price">${fmt(p.price)}</span>
      ${p.oldPrice ? `<span class="old-price">${fmt(p.oldPrice)}</span>` : ''}
    </div>`;
}

function productCard(p) {
  return `
    <article class="product-card reveal" data-id="${p.id}">
      <div class="product-img-wrap" data-action="detail" data-id="${p.id}" title="Ver detalles">
        <img src="${p.image}" alt="${p.name}" loading="lazy" />
        ${badgeHTML(p)}
        ${p.stock ? '<span class="badge badge-stock">En stock</span>' : ''}
      </div>
      <div class="product-body">
        <span class="product-category">${p.category}</span>
        <h3 class="product-name" data-action="detail" data-id="${p.id}">${p.name}</h3>
        <p class="product-desc">${p.desc}</p>
        ${priceHTML(p)}
        <div class="product-actions">
          <button class="btn-add" data-action="add" data-id="${p.id}" ${p.stock ? '' : 'disabled'}>
            ${p.stock ? 'Agregar al carrito' : 'Agotado'}
          </button>
          <button class="btn-detail" data-action="detail" data-id="${p.id}" title="Ver detalles">ⓘ</button>
        </div>
      </div>
    </article>`;
}

function renderProducts() {
  const grid = document.getElementById('productsGrid');
  const list = getVisibleProducts();
  const info = document.getElementById('resultsInfo');

  info.textContent = list.length
    ? `${list.length} producto${list.length !== 1 ? 's' : ''} encontrado${list.length !== 1 ? 's' : ''}`
    : 'No se encontraron productos con esos filtros.';

  grid.innerHTML = list.length ? list.map(productCard).join('') : `
    <div style="grid-column:1/-1;text-align:center;padding:60px 20px;color:var(--text-muted)">
      <div style="font-size:3rem;margin-bottom:14px">🔍</div>
      <p>No hay resultados. Intenta con otra búsqueda o categoría.</p>
    </div>`;

  observeReveals(grid);
}

function renderOffers() {
  const offers = PRODUCTS.filter(p => p.oldPrice).sort((a, b) => (b.oldPrice - b.price) - (a.oldPrice - a.price));
  document.getElementById('offersGrid').innerHTML = offers.map(p => {
    const discount = Math.round((1 - p.price / p.oldPrice) * 100);
    const end = new Date(); end.setHours(23, 59, 59, 999);
    return `
    <article class="product-card offer-card reveal">
      <div class="product-img-wrap" data-action="detail" data-id="${p.id}">
        <img src="${p.image}" alt="${p.name}" loading="lazy" />
        <span class="badge badge-discount">-${discount}%</span>
        <div class="offer-timer" data-end="${end.getTime()}">
          <div class="timer-box"><strong data-t="h">00</strong><span>hrs</span></div>
          <div class="timer-box"><strong data-t="m">00</strong><span>min</span></div>
          <div class="timer-box"><strong data-t="s">00</strong><span>seg</span></div>
        </div>
      </div>
      <div class="product-body">
        <span class="product-category">${p.category}</span>
        <h3 class="product-name" data-action="detail" data-id="${p.id}">${p.name}</h3>
        <p class="product-desc">${p.desc}</p>
        ${priceHTML(p)}
        <div class="product-actions">
          <button class="btn-add" data-action="add" data-id="${p.id}" ${p.stock ? '' : 'disabled'}>
            ${p.stock ? 'Aprovechar oferta' : 'Agotado'}
          </button>
          <button class="btn-detail" data-action="detail" data-id="${p.id}">ⓘ</button>
        </div>
      </div>
    </article>`;
  }).join('');
  observeReveals(document.getElementById('offersGrid'));
}

/* ============================================================
   6. CATEGORÍAS
   ============================================================ */
function renderCategories() {
  const grid = document.getElementById('categoriesGrid');
  grid.innerHTML = CATEGORIES.map(cat => {
    const count = PRODUCTS.filter(p => p.category === cat).length;
    const img = PRODUCTS.find(p => p.category === cat).image;
    return `
      <div class="category-card reveal" data-cat="${cat}">
        <img src="${img}" alt="${cat}" loading="lazy" />
        <div>
          <div class="category-name">${cat}</div>
          <div class="category-count">${count} productos</div>
        </div>
      </div>`;
  }).join('');
  observeReveals(grid);
}

function renderCategoryFilter() {
  const select = document.getElementById('categoryFilter');
  select.innerHTML = '<option value="all">Todas las categorías</option>' +
    CATEGORIES.map(c => `<option value="${c}">${c}</option>`).join('');
}

/* ============================================================
   7. CARRITO
   ============================================================ */
const drawer = document.getElementById('cartDrawer');
const overlay = document.getElementById('cartOverlay');

function cartTotal() {
  return cart.reduce((sum, item) => sum + item.price * item.qty, 0);
}

function updateCartUI() {
  const count = cart.reduce((sum, i) => sum + i.qty, 0);
  const badge = document.getElementById('cartCount');
  badge.textContent = count;
  badge.classList.remove('bump');
  void badge.offsetWidth; // reinicia la animación
  badge.classList.add('bump');

  const itemsEl = document.getElementById('cartItems');
  const emptyEl = document.getElementById('cartEmpty');
  const footerEl = document.getElementById('cartFooter');

  if (!cart.length) {
    itemsEl.innerHTML = '';
    emptyEl.classList.add('show');
    footerEl.style.display = 'none';
    return;
  }
  emptyEl.classList.remove('show');
  footerEl.style.display = 'flex';

  itemsEl.innerHTML = cart.map(item => `
    <div class="cart-item" data-id="${item.id}">
      <img src="${item.image}" alt="${item.name}" />
      <div class="cart-item-info">
        <span class="cart-item-name">${item.name}</span>
        <span class="cart-item-price">${fmt(item.price)}</span>
        <div class="qty-control">
          <button data-cart="dec" data-id="${item.id}" aria-label="Disminuir">−</button>
          <span>${item.qty}</span>
          <button data-cart="inc" data-id="${item.id}" aria-label="Aumentar">+</button>
        </div>
      </div>
      <div style="display:flex;flex-direction:column;align-items:flex-end;gap:6px">
        <span class="cart-item-total">${fmt(item.price * item.qty)}</span>
        <button class="cart-item-remove" data-cart="remove" data-id="${item.id}">Eliminar</button>
      </div>
    </div>`).join('');

  const total = cartTotal();
  document.getElementById('cartSubtotal').textContent = fmt(total);
  document.getElementById('cartShipping').textContent = total >= 500 || total === 0 ? 'Gratis' : fmt(10);
  document.getElementById('cartTotal').textContent = fmt(total + (total >= 500 || total === 0 ? 0 : 10));
}

function addToCart(id) {
  const p = byId(id);
  if (!p || !p.stock) return;
  const existing = cart.find(i => i.id === p.id);
  if (existing) existing.qty++;
  else cart.push({ id: p.id, name: p.name, price: p.price, image: p.image, qty: 1 });
  saveCart();
  updateCartUI();
  showToast('Agregado al carrito', p.name, '🛒');
}

function changeQty(id, delta) {
  const item = cart.find(i => i.id === id);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) cart = cart.filter(i => i.id !== id);
  saveCart();
  updateCartUI();
}

function openCart() { drawer.classList.add('open'); overlay.classList.add('open'); document.body.style.overflow = 'hidden'; }
function closeCart() { drawer.classList.remove('open'); overlay.classList.remove('open'); document.body.style.overflow = ''; }

/* ============================================================
   8. MODAL DE DETALLE DE PRODUCTO
   ============================================================ */
const modal = document.getElementById('productModal');
const modalContent = document.getElementById('modalContent');

function openProductModal(id) {
  const p = byId(id);
  if (!p) return;
  modalContent.innerHTML = `
    <div class="modal-img">
      <img src="${p.image}" alt="${p.name}" />
    </div>
    <div class="modal-info">
      <span class="modal-category">${p.category}</span>
      <h2>${p.name}</h2>
      <p class="modal-desc">${p.desc}</p>
      <div class="modal-price">
        <span class="price">${fmt(p.price)}</span>
        ${p.oldPrice ? `<span class="old-price">${fmt(p.oldPrice)}</span>` : ''}
        ${p.oldPrice ? `<span class="badge badge-discount">-${Math.round((1 - p.price / p.oldPrice) * 100)}%</span>` : ''}
      </div>
      <div class="specs">
        <span class="specs-title">Especificaciones</span>
        <ul>${p.specs.map(s => `<li>${s}</li>`).join('')}</ul>
      </div>
      <span class="modal-stock ${p.stock ? 'in' : 'out'}">${p.stock ? '● Disponible — envío en 24-48 h' : '● Agotado temporalmente'}</span>
      <button class="btn btn-primary btn-full" id="modalAddBtn" data-id="${p.id}" ${p.stock ? '' : 'disabled'}>
        ${p.stock ? 'Agregar al carrito' : 'Agotado'}
      </button>
    </div>`;
  modal.classList.add('open');
  modal.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
}

function closeProductModal() {
  modal.classList.remove('open');
  modal.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
}

/* ============================================================
   9. CUENTAS REGRESIVAS DE OFERTAS
   ============================================================ */
function tickOfferTimers() {
  document.querySelectorAll('.offer-timer').forEach(timer => {
    const end = Number(timer.dataset.end);
    let diff = Math.max(0, end - Date.now());
    const h = Math.floor(diff / 3600000);
    const m = Math.floor((diff % 3600000) / 60000);
    const s = Math.floor((diff % 60000) / 1000);
    timer.querySelector('[data-t="h"]').textContent = String(h).padStart(2, '0');
    timer.querySelector('[data-t="m"]').textContent = String(m).padStart(2, '0');
    timer.querySelector('[data-t="s"]').textContent = String(s).padStart(2, '0');
  });
}

/* ============================================================
   10. ANIMACIÓN DE APARICIÓN (IntersectionObserver)
   ============================================================ */
let revealObserver;
function observeReveals(scope) {
  if (!revealObserver) {
    revealObserver = new IntersectionObserver(entries => {
      entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); revealObserver.unobserve(e.target); } });
    }, { threshold: 0.12 });
  }
  scope.querySelectorAll('.reveal:not(.visible)').forEach(el => revealObserver.observe(el));
}

/* ============================================================
   11. EVENTOS GLOBALES (delegación)
   ============================================================ */
document.addEventListener('click', e => {
  const el = e.target.closest('[data-action],[data-cart],[data-cat],#modalAddBtn');
  if (!el) return;

  if (el.id === 'modalAddBtn') {
    addToCart(el.dataset.id);
    closeProductModal();
    return;
  }
  if (el.dataset.cat !== undefined) {
    state.category = el.dataset.cat;
    document.getElementById('categoryFilter').value = el.dataset.cat;
    document.getElementById('productos').scrollIntoView({ behavior: 'smooth' });
    renderProducts();
    return;
  }
  if (el.dataset.cart) {
    const id = Number(el.dataset.id);
    if (el.dataset.cart === 'inc') changeQty(id, 1);
    else if (el.dataset.cart === 'dec') changeQty(id, -1);
    else if (el.dataset.cart === 'remove') {
      cart = cart.filter(i => i.id !== id);
      saveCart(); updateCartUI();
      showToast('Producto eliminado', 'Se quitó del carrito', '🗑️');
    }
    return;
  }
  if (el.dataset.action === 'add') { addToCart(el.dataset.id); return; }
  if (el.dataset.action === 'detail') { openProductModal(el.dataset.id); }
});

/* Buscadores */
function bindSearch(inputId) {
  const input = document.getElementById(inputId);
  input.addEventListener('input', () => {
    state.search = input.value.trim();
    const other = document.getElementById(inputId === 'searchInput' ? 'searchInputMobile' : 'searchInput');
    if (document.activeElement !== other) other.value = input.value;
    renderProducts();
  });
}
bindSearch('searchInput');
bindSearch('searchInputMobile');

/* Filtros */
document.getElementById('categoryFilter').addEventListener('change', e => {
  state.category = e.target.value;
  renderProducts();
});
document.getElementById('sortSelect').addEventListener('change', e => {
  state.sort = e.target.value;
  renderProducts();
});

/* Carrito */
document.getElementById('cartBtn').addEventListener('click', openCart);
document.getElementById('closeCart').addEventListener('click', closeCart);
overlay.addEventListener('click', closeCart);
document.getElementById('continueShopping').addEventListener('click', closeCart);
document.getElementById('checkoutBtn').addEventListener('click', () => {
  if (!cart.length) { showToast('Carrito vacío', 'Agrega productos antes de pagar', '⚠️'); return; }
  showToast('Pago próximamente', 'El sistema de pagos se conectará pronto. Tu carrito está guardado.', '💳');
});

/* Modal */
document.getElementById('closeModal').addEventListener('click', closeProductModal);
modal.addEventListener('click', e => { if (e.target === modal) closeProductModal(); });

/* Menú móvil */
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('navMenu');
hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('open');
  navMenu.classList.toggle('open');
});
navMenu.querySelectorAll('.nav-link').forEach(link => {
  link.addEventListener('click', () => {
    hamburger.classList.remove('open');
    navMenu.classList.remove('open');
  });
});

/* Header con efecto al hacer scroll */
const header = document.getElementById('header');
window.addEventListener('scroll', () => {
  header.classList.toggle('scrolled', window.scrollY > 40);
}, { passive: true });

/* Enlace activo según la sección visible */
const sections = ['inicio', 'productos', 'categorias', 'ofertas', 'contacto'];
window.addEventListener('scroll', () => {
  let current = 'inicio';
  for (const id of sections) {
    const sec = document.getElementById(id);
    if (sec && sec.getBoundingClientRect().top <= 120) current = id;
  }
  document.querySelectorAll('.nav-link').forEach(l => {
    l.classList.toggle('active', l.getAttribute('href') === '#' + current);
  });
}, { passive: true });

/* Cerrar modales/carrito con Escape */
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') { closeProductModal(); closeCart(); }
});

/* Formulario de contacto */
document.getElementById('contactForm').addEventListener('submit', e => {
  e.preventDefault();
  const form = e.target;
  const note = document.getElementById('formNote');
  const data = new FormData(form);
  const nombre = (data.get('nombre') || '').toString().trim();
  const email = (data.get('email') || '').toString().trim();
  const asunto = (data.get('asunto') || '').toString().trim();
  const mensaje = (data.get('mensaje') || '').toString().trim();

  if (!nombre || !email || !asunto || !mensaje) {
    note.textContent = 'Por favor completa todos los campos.';
    note.className = 'form-note err';
    return;
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    note.textContent = 'Ingresa un correo electrónico válido.';
    note.className = 'form-note err';
    return;
  }
  // Punto de integración: aquí se enviaría el mensaje a una API/base de datos.
  note.textContent = `¡Gracias, ${nombre}! Tu mensaje fue recibido. Te contactaremos pronto.`;
  note.className = 'form-note ok';
  form.reset();
  showToast('Mensaje enviado', 'Te responderemos a la brevedad', '✉️');
});

/* ============================================================
   12. INICIALIZACIÓN
   ============================================================ */
document.getElementById('year').textContent = new Date().getFullYear();
renderCategories();
renderCategoryFilter();
renderProducts();
renderOffers();
updateCartUI();
observeReveals(document);
setInterval(tickOfferTimers, 1000);
tickOfferTimers();
