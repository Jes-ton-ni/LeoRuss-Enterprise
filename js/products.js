/* ===========================================================
   Leoruss Water Treatment and Supply Services — js/products.js
   Product and category data, product cards, product details
   modal, category filters, product search, and gallery lightbox.

   To add, edit, or remove products, change the PRODUCTS array
   below. Every field is optional except name and category;
   set "featured" to true to show a product in the homepage
   featured section. Each product can use its own image path
   (SVG, PNG, JPG or WebP), an optional fallbackImage, an
   optional imageAlt, and optional specs as a key/value object.
   Gallery content is managed separately in PRODUCT_GALLERY.
   =========================================================== */

const FACEBOOK_URL = 'https://www.facebook.com/leoruss.enterprise';
const PRODUCT_CONTACT_EMAIL = 'leorussbuilders2022@gmail.com';
const PRODUCT_FALLBACK_IMAGE = 'assets/images/image-fallback.svg';

const PRODUCT_CATEGORIES = [
  { id: 'pool-chemicals', label: 'Pool Chemicals', image: 'assets/images/categories/pool-chemicals.svg', description: 'Chlorine tablets, pH testers, shock treatments, algicides and more.' },
  { id: 'led-pool-lights', label: 'LED Pool Lights', image: 'assets/images/categories/led-pool-lights.svg', description: 'Underwater LED and RGB pool lighting for dramatic effect.' },
  { id: 'pool-cleaning', label: 'Pool Cleaning', image: 'assets/images/categories/pool-cleaning.svg', description: 'Skimmers, vacuums, leaf rakes and other cleaning accessories.' },
  { id: 'pool-equipment', label: 'Pool Equipment', image: 'assets/images/categories/pool-equipment.svg', description: 'Sand filters, variable speed pumps and other essential equipment.' },
  { id: 'pool-fittings', label: 'Pool Fittings', image: 'assets/images/categories/pool-fittings.svg', description: 'PVC unions, pipe elbows, flanges and replacement fittings.' }
];

/* ---------------- Helpers ---------------- */
function escapeHtml(value) {
  return String(value == null ? '' : value).replace(/[&<>"']/g, character => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;'
  }[character]));
}

function hasValidCategory(categoryId) {
  return PRODUCT_CATEGORIES.some(category => category.id === categoryId);
}

function categoryLabel(categoryId) {
  const category = PRODUCT_CATEGORIES.find(item => item.id === categoryId);
  return category ? category.label : 'Other Pool Supplies';
}

function categoryImage(categoryId) {
  const category = PRODUCT_CATEGORIES.find(item => item.id === categoryId);
  return category ? category.image : '';
}

function isInquirePrice(product) {
  return !product.price || /inquire/i.test(product.price);
}

function normalizeProduct(raw, index) {
  if (!raw || typeof raw !== 'object') return null;
  const name = typeof raw.name === 'string' ? raw.name.trim() : '';
  if (!name) return null;

  const id = typeof raw.id === 'string' && raw.id.trim() ? raw.id.trim() : 'product-' + (index + 1);
  const category = hasValidCategory(raw.category) ? raw.category : 'uncategorized';
  const description = typeof raw.description === 'string' && raw.description.trim()
    ? raw.description.trim()
    : 'Contact us for details about this product.';
  const price = typeof raw.price === 'string' && raw.price.trim()
    ? raw.price.trim()
    : 'Inquire for Price';
  const image = typeof raw.image === 'string' && raw.image.trim() ? raw.image.trim() : '';
  const fallbackImage = typeof raw.fallbackImage === 'string' && raw.fallbackImage.trim()
    ? raw.fallbackImage.trim()
    : '';
  const imageAlt = typeof raw.imageAlt === 'string' && raw.imageAlt.trim() ? raw.imageAlt.trim() : '';
  const specs = raw.specs && typeof raw.specs === 'object' && !Array.isArray(raw.specs) ? raw.specs : null;

  return {
    ...raw,
    id,
    name,
    category,
    description,
    price,
    image,
    fallbackImage,
    imageAlt,
    specs,
    featured: raw.featured === true
  };
}

function productFallbackImage(product) {
  return product.fallbackImage || PRODUCT_FALLBACK_IMAGE;
}

function productImageSource(product) {
  return product.image || categoryImage(product.category) || productFallbackImage(product);
}

function productImageAlt(product, imageSrc) {
  if (product.imageAlt) return product.imageAlt;
  return /\.svg(?:[?#].*)?$/i.test(imageSrc)
    ? 'Illustrative image of ' + product.name
    : product.name;
}

/* ---------------- Product data ---------------- */
const PRODUCTS = [
  { id: 'p-001', name: 'AquaClear Chlorine Tablets (1kg)', category: 'pool-chemicals', featured: true,
    description: 'White chlorine tablets for comprehensive pool sanitation. Ideal for residential pools up to 40,000 L.',
    image: 'assets/images/products/chemicals.svg', price: 'Inquire for Price' },
  { id: 'p-002', name: 'Pool pH Test Strips Kit (100 strips)', category: 'pool-chemicals', featured: true,
    description: 'Fast and accurate pH and alkalinity test strips with a quick-read color chart for routine water checks.',
    image: 'assets/images/products/chemicals.svg', price: 'Inquire for Price' },
  { id: 'p-003', name: 'Algae-Free Solution Gallon', category: 'pool-chemicals', featured: false,
    description: 'Effective algae control for crystal-clear water. Safe for residential use when dosed correctly.',
    image: 'assets/images/products/chemicals.svg', price: 'Inquire for Price' },
  { id: 'p-004', name: 'RGB LED Pool Light (12" In-Ground)', category: 'led-pool-lights', featured: true,
    description: 'Underwater RGB LED pool light with remote control and 5 color modes for dramatic pool lighting.',
    image: 'assets/images/products/led-lights.svg', price: 'Inquire for Price' },
  { id: 'p-005', name: 'Above Ground Pool LED Strip Kit', category: 'led-pool-lights', featured: true,
    description: 'Waterproof LED strip for above-ground pools: clips to the rim, easy installation, colored accent lighting.',
    image: 'assets/images/products/led-lights.svg', price: 'Inquire for Price' },
  { id: 'p-006', name: 'Hand Skimmer (48" Handle)', category: 'pool-cleaning', featured: true,
    description: 'Lightweight hand skimmer with a 48-inch fiberglass handle to gather leaves and debris from the pool surface.',
    image: 'assets/images/products/cleaning.svg', price: 'Inquire for Price' },
  { id: 'p-007', name: 'Vacuum Hose with Brush Head', category: 'pool-cleaning', featured: true,
    description: 'Heavy-duty vacuum hose with a quick-connect brush head for deep cleaning pool walls and the floor.',
    image: 'assets/images/products/cleaning.svg', price: 'Inquire for Price' },
  { id: 'p-008', name: 'Leaf Rake & Telescopic Pole', category: 'pool-cleaning',
    description: 'Stainless steel leaf rake attached to a telescopic pole for reaching deep ends of the pool.',
    image: 'assets/images/products/cleaning.svg', price: 'Inquire for Price' },
  { id: 'p-009', name: 'Sand Filter Tank (18" x 52")', category: 'pool-equipment', featured: true,
    description: 'Heavy-duty sand filter with automatic backwash and replacement sand included.',
    image: 'assets/images/products/equipment.svg', price: 'Inquire for Price' },
  { id: 'p-010', name: 'Variable Speed Pump (1.5 HP)', category: 'pool-equipment',
    description: 'Energy-efficient variable speed pump, perfect for reducing water waste and saving electricity.',
    image: 'assets/images/products/equipment.svg', price: 'Inquire for Price' },
  { id: 'p-011', name: 'PVC Union Fitting Kit', category: 'pool-fittings', featured: true,
    description: 'Assorted PVC union fittings, couplings and pipe elbows for plumbing repairs.',
    image: 'assets/images/products/fittings.svg', price: 'Inquire for Price' },
  { id: 'p-012', name: 'Drain Cover Set (Large)', category: 'pool-fittings',
    description: 'Safety drain covers with stainless steel bars and rubber feet, sold in a set of two.',
    image: 'assets/images/products/fittings.svg', price: 'Inquire for Price' }
];

/* Normalize the editable catalog in place so existing IDs, category IDs,
   and the editing workflow stay intact while missing or invalid fields
   are handled safely. */
(function normalizeCatalog() {
  const normalized = PRODUCTS.map(normalizeProduct).filter(Boolean);
  PRODUCTS.length = 0;
  PRODUCTS.push(...normalized);
})();

/* Illustrative gallery items; replace image paths, alt text, and titles
   with real business photographs when they become available. */
const PRODUCT_GALLERY = [
  { image: 'assets/images/products/chemicals.svg',
    title: 'Pool Chemicals',
    description: 'Chlorine tablets, pH testers, and water-treatment essentials.',
    alt: 'Illustration of pool chemicals and water-testing supplies',
    category: 'pool-chemicals' },
  { image: 'assets/images/products/led-lights.svg',
    title: 'LED Pool Lights',
    description: 'Underwater and accent lighting options for pools.',
    alt: 'Illustration of underwater and accent LED pool lights',
    category: 'led-pool-lights' },
  { image: 'assets/images/products/cleaning.svg',
    title: 'Pool Cleaning Accessories',
    description: 'Skimmers, vacuums, hoses, and poles for routine upkeep.',
    alt: 'Illustration of pool cleaning accessories, including a skimmer and pole',
    category: 'pool-cleaning' },
  { image: 'assets/images/products/equipment.svg',
    title: 'Pool Equipment',
    description: 'Filters, pumps, and essential pool system equipment.',
    alt: 'Illustration of a pool filter and pump',
    category: 'pool-equipment' },
  { image: 'assets/images/products/fittings.svg',
    title: 'Pool Fittings',
    description: 'PVC unions, couplings, elbows, and replacement fittings.',
    alt: 'Illustration of PVC pool fittings and plumbing parts',
    category: 'pool-fittings' },
  { image: 'assets/images/home-about-pool.jpg',
    title: 'Pool Setting Inspiration',
    description: 'Illustrative poolside setting for planning your next pool project.',
    alt: 'Illustrative photo of a clean residential swimming pool with patio seating',
    fallback: PRODUCT_FALLBACK_IMAGE }
];

let currentFilter = 'all';
let currentQuery = '';

/* ---------------- Product cards ---------------- */
function renderProductCard(product) {
  const imageSrc = productImageSource(product);
  const fallback = productFallbackImage(product);
  const alt = productImageAlt(product, imageSrc);
  const safeId = escapeHtml(product.id);
  const safeName = escapeHtml(product.name);
  const safeCategory = escapeHtml(categoryLabel(product.category));
  const safeDescription = escapeHtml(product.description || 'Contact us for details about this product.');
  const safePrice = escapeHtml(product.price || 'Inquire for Price');
  const safeImage = escapeHtml(imageSrc);
  const safeFallback = escapeHtml(fallback);
  const safeAlt = escapeHtml(alt);
  const safeFacebookUrl = escapeHtml(FACEBOOK_URL);

  return [
    '<article class="product-card" data-product-id="' + safeId + '">',
      '<div class="product-card-media">',
        '<img class="product-card-img" src="' + safeImage + '" data-fallback="' + safeFallback + '" alt="' + safeAlt + '" loading="lazy" decoding="async">',
      '</div>',
      '<div class="product-card-body">',
        '<span class="product-tag">' + safeCategory + '</span>',
        '<h3 class="product-name">' + safeName + '</h3>',
        '<p class="product-desc">' + safeDescription + '</p>',
        '<div class="product-footer">',
          '<span class="product-price">' + safePrice + '</span>',
          '<div class="product-actions">',
            '<button type="button" class="btn btn-blue view-details" data-id="' + safeId + '"><i class="fas fa-eye" aria-hidden="true"></i> <span>View Details</span></button>',
            '<a class="btn btn-blue-outline product-inquire" href="' + safeFacebookUrl + '" target="_blank" rel="noopener" aria-label="Inquire about ' + safeName + ' on Facebook"><i class="fab fa-facebook" aria-hidden="true"></i> <span>Inquire on Facebook</span></a>',
          '</div>',
        '</div>',
      '</div>',
    '</article>'
  ].join('');
}

function attachProductListeners(root) {
  root.querySelectorAll('.view-details').forEach(button => {
    button.addEventListener('click', () => openProductModal(button.dataset.id, button));
  });
  root.querySelectorAll('.product-card-img').forEach(attachImageFallback);
}

function updateProductCount(count, filter, query) {
  const countEl = document.getElementById('product-count');
  if (!countEl) return;
  const parts = [count === 1 ? '1 product' : count + ' products'];
  if (filter && filter !== 'all') parts.push('in ' + categoryLabel(filter));
  if (query && query.trim()) parts.push('matching "' + query.trim() + '"');
  countEl.textContent = 'Showing ' + parts.join(' ');
}

function updateCategoryUrl(filter) {
  try {
    const url = new URL(window.location.href);
    if (filter && filter !== 'all') url.searchParams.set('category', filter);
    else url.searchParams.delete('category');
    window.history.replaceState(null, '', url.pathname + url.search + url.hash);
  } catch (error) {
    /* Ignore URL updates in environments that disallow them. */
  }
}

function resetProductFilters() {
  currentFilter = 'all';
  currentQuery = '';
  const input = document.getElementById('product-search');
  if (input) input.value = '';
  const clear = document.getElementById('product-search-clear');
  if (clear) clear.hidden = true;
  document.querySelectorAll('.filter-btn').forEach(btn => {
    const isAll = (btn.dataset.categoryFilter || 'all') === 'all';
    btn.classList.toggle('active', isAll);
    btn.setAttribute('aria-pressed', isAll ? 'true' : 'false');
  });
  updateCategoryUrl('all');
  renderProductGrid('product-grid', { filter: 'all', query: '' });
  if (input) input.focus();
}

function renderProductGrid(containerId, options) {
  const opts = options || {};
  const filter = opts.filter || 'all';
  const query = opts.query || '';
  const container = document.getElementById(containerId);
  if (!container) return [];
  const q = query.trim().toLowerCase();
  const products = PRODUCTS
    .filter(product => (filter === 'all' || product.category === filter))
    .filter(product => {
      if (!q) return true;
      return product.name.toLowerCase().includes(q) ||
        categoryLabel(product.category).toLowerCase().includes(q) ||
        product.description.toLowerCase().includes(q);
    });
  if (!products.length) {
    container.innerHTML = [
      '<div class="no-results">',
        '<span class="no-results-icon" aria-hidden="true"><i class="fas fa-search"></i></span>',
        '<h3>No products found</h3>',
        '<p>We could not find any products matching your search or category. Try a different term or reset the filters to view the full catalog.</p>',
        '<button type="button" class="btn btn-blue reset-filters-btn">Reset Filters</button>',
      '</div>'
    ].join('');
    const resetButton = container.querySelector('.reset-filters-btn');
    if (resetButton) resetButton.addEventListener('click', resetProductFilters);
  } else {
    container.innerHTML = products.map(renderProductCard).join('');
  }
  updateProductCount(products.length, filter, query);
  attachProductListeners(container);
  return products;
}

function renderFeaturedProducts() {
  const container = document.getElementById('featured-grid');
  if (!container) return;
  const featured = PRODUCTS.filter(product => product.featured);
  container.innerHTML = featured.map(renderProductCard).join('');
  attachProductListeners(container);
}

function initCategoryFilters() {
  const bar = document.getElementById('filter-bar');
  const grid = document.getElementById('product-grid');
  if (!bar || !grid) return;
  const buttons = bar.querySelectorAll('.filter-btn');
  const requested = new URLSearchParams(window.location.search).get('category') || 'all';
  const initialFilter = (requested === 'all' || hasValidCategory(requested)) ? requested : 'all';
  if (requested !== 'all' && initialFilter === 'all') updateCategoryUrl('all');
  currentFilter = initialFilter;
  buttons.forEach(button => {
    button.classList.toggle('active', (button.dataset.categoryFilter || 'all') === initialFilter);
    button.setAttribute('aria-pressed', (button.dataset.categoryFilter || 'all') === initialFilter ? 'true' : 'false');
    button.addEventListener('click', () => {
      currentFilter = button.dataset.categoryFilter || 'all';
      renderProductGrid(grid.id, { filter: currentFilter, query: currentQuery });
      buttons.forEach(item => {
        const isActive = item === button;
        item.classList.toggle('active', isActive);
        item.setAttribute('aria-pressed', isActive ? 'true' : 'false');
      });
      updateCategoryUrl(currentFilter);
    });
  });
  renderProductGrid(grid.id, { filter: currentFilter, query: currentQuery });
}

function initProductSearch() {
  const input = document.getElementById('product-search');
  if (!input) return;
  const clear = document.getElementById('product-search-clear');
  const syncClear = () => { if (clear) clear.hidden = !input.value; };
  const applySearch = () => {
    currentQuery = input.value;
    syncClear();
    const grid = document.getElementById('product-grid');
    if (grid) renderProductGrid(grid.id, { filter: currentFilter, query: currentQuery });
  };
  input.addEventListener('input', applySearch);
  if (clear) {
    clear.addEventListener('click', () => {
      input.value = '';
      applySearch();
      input.focus();
    });
  }
  syncClear();
}

/* ---------------- Product details modal ---------------- */
let productModalOverlay = null;
let productModalTrigger = null;

function getFocusableElements(container) {
  return Array.from(container.querySelectorAll(
    'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
  )).filter(element => element.getClientRects().length > 0);
}

function handleProductModalKey(event) {
  if (!productModalOverlay) return;
  if (event.key === 'Escape') {
    event.preventDefault();
    closeProductModal();
    return;
  }
  if (event.key === 'Tab') {
    const focusable = getFocusableElements(productModalOverlay);
    if (!focusable.length) return;
    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    const activeInside = productModalOverlay.contains(document.activeElement);
    if (event.shiftKey && (document.activeElement === first || !activeInside)) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && (document.activeElement === last || !activeInside)) {
      event.preventDefault();
      first.focus();
    }
  }
}

function renderProductSpecs(product) {
  if (!product.specs) return '';
  const rows = Object.entries(product.specs)
    .filter(([, value]) => value !== null && value !== undefined && String(value).trim() !== '');
  if (!rows.length) return '';
  return [
    '<dl class="product-modal-specs" aria-label="Product specifications">',
      ...rows.map(([label, value]) =>
        '<div><dt>' + escapeHtml(label) + '</dt><dd>' + escapeHtml(value) + '</dd></div>'
      ),
    '</dl>'
  ].join('');
}

function openProductModal(productId, trigger) {
  closeProductModal();
  const product = PRODUCTS.find(item => item.id === productId);
  if (!product) return;

  const imageSrc = productImageSource(product);
  const fallback = productFallbackImage(product);
  const alt = productImageAlt(product, imageSrc);
  const price = product.price || 'Inquire for Price';
  const subject = 'Leoruss Water Treatment and Supply Services – Product Inquiry: ' + product.name;
  const body = [
    'Hello Leoruss Water Treatment and Supply Services,',
    '',
    'I would like to inquire about this product: ' + product.name + '.',
    'Listed price: ' + price,
    '',
    'Please share pricing and availability for the quantity I need.',
    '',
    'Thank you.'
  ].join('\n');
  const mailto = 'mailto:' + PRODUCT_CONTACT_EMAIL +
    '?subject=' + encodeURIComponent(subject) +
    '&body=' + encodeURIComponent(body);

  const overlay = document.createElement('div');
  overlay.className = 'modal-overlay';
  overlay.setAttribute('role', 'dialog');
  overlay.setAttribute('aria-modal', 'true');
  overlay.setAttribute('aria-labelledby', 'product-modal-heading');
  overlay.setAttribute('aria-describedby', 'product-modal-desc');
  overlay.innerHTML = [
    '<div class="product-modal">',
      '<div class="product-modal-head">',
        '<span class="product-modal-title">Product Details</span>',
        '<button type="button" class="product-modal-close" aria-label="Close product details"><i class="fas fa-times" aria-hidden="true"></i></button>',
      '</div>',
      '<div class="product-modal-body">',
        '<div class="product-modal-media">',
          '<img class="product-modal-img" src="' + escapeHtml(imageSrc) + '" data-fallback="' + escapeHtml(fallback) + '" alt="' + escapeHtml(alt) + '" decoding="async">',
        '</div>',
        '<div class="product-modal-info">',
          '<span class="product-tag">' + escapeHtml(categoryLabel(product.category)) + '</span>',
          '<h2 class="product-modal-name" id="product-modal-heading">' + escapeHtml(product.name) + '</h2>',
          '<p class="product-modal-desc" id="product-modal-desc">' + escapeHtml(product.description) + '</p>',
          renderProductSpecs(product),
          '<div class="product-modal-price">' + escapeHtml(price) + '</div>',
          '<p class="product-modal-note"><i class="fas fa-circle-info" aria-hidden="true"></i><span>Price and availability are confirmed after inquiry. When messaging us on Facebook, please mention the product name so we can assist you faster.</span></p>',
          '<div class="product-modal-actions">',
            '<a class="btn btn-blue product-modal-inquire" href="' + escapeHtml(FACEBOOK_URL) + '" target="_blank" rel="noopener"><i class="fab fa-facebook" aria-hidden="true"></i> Inquire on Facebook</a>',
            '<a class="btn btn-blue-outline product-modal-email" href="' + escapeHtml(mailto) + '"><i class="fas fa-envelope" aria-hidden="true"></i> Email Inquiry</a>',
          '</div>',
        '</div>',
      '</div>',
    '</div>'
  ].join('');

  attachImageFallback(overlay.querySelector('.product-modal-img'));
  overlay.addEventListener('click', event => { if (event.target === overlay) closeProductModal(); });
  overlay.querySelector('.product-modal-close').addEventListener('click', closeProductModal);
  productModalOverlay = overlay;
  productModalTrigger = trigger || document.activeElement;
  document.body.appendChild(overlay);
  overlay.classList.add('open');
  setPageScrollLocked('product-modal', true);
  document.addEventListener('keydown', handleProductModalKey);
  overlay.querySelector('.product-modal-close').focus({ preventScroll: true });
}

function closeProductModal() {
  if (!productModalOverlay) return;
  document.removeEventListener('keydown', handleProductModalKey);
  productModalOverlay.remove();
  productModalOverlay = null;
  setPageScrollLocked('product-modal', false);
  if (productModalTrigger && document.contains(productModalTrigger)) {
    productModalTrigger.focus({ preventScroll: true });
  }
  productModalTrigger = null;
}

/* ---------------- Independent product gallery ---------------- */
function renderImageGallery(containerId) {
  const container = document.getElementById(containerId);
  if (!container || !PRODUCT_GALLERY.length) return;
  container.innerHTML = PRODUCT_GALLERY.map((item, index) => {
    const fallback = item.fallback || PRODUCT_FALLBACK_IMAGE;
    const safeTitle = escapeHtml(item.title);
    return [
      '<figure class="gallery-item" tabindex="0" role="button" aria-haspopup="dialog" aria-label="View larger image: ' + safeTitle + '" data-index="' + index + '">',
        '<div class="gallery-media">',
          '<img src="' + escapeHtml(item.image || fallback) + '" data-fallback="' + escapeHtml(fallback) + '" alt="' + escapeHtml(item.alt || 'Illustrative image: ' + item.title) + '" loading="lazy" decoding="async">',
          '<div class="gallery-item-overlay"><span class="gallery-item-icon"><i class="fas fa-expand-alt" aria-hidden="true"></i></span></div>',
        '</div>',
        '<figcaption class="gallery-caption">',
          '<span class="gallery-title">' + safeTitle + '</span>',
          '<span class="gallery-desc">' + escapeHtml(item.description) + '</span>',
        '</figcaption>',
      '</figure>'
    ].join('');
  }).join('');
  container.querySelectorAll('.gallery-item').forEach(item => {
    const open = () => openLightbox(Number(item.dataset.index), item);
    item.addEventListener('click', open);
    item.addEventListener('keydown', event => {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        open();
      }
    });
  });
  container.querySelectorAll('.gallery-media img').forEach(attachImageFallback);
}

let lightboxOverlay = null;
let lightboxTrigger = null;
let lightboxIndex = 0;

function handleLightboxKey(event) {
  if (!lightboxOverlay) return;
  if (event.key === 'Escape') {
    event.preventDefault();
    closeLightbox();
  } else if (event.key === 'ArrowLeft') {
    event.preventDefault();
    showLightboxItem(lightboxIndex - 1);
  } else if (event.key === 'ArrowRight') {
    event.preventDefault();
    showLightboxItem(lightboxIndex + 1);
  } else if (event.key === 'Home') {
    event.preventDefault();
    showLightboxItem(0);
  } else if (event.key === 'End') {
    event.preventDefault();
    showLightboxItem(PRODUCT_GALLERY.length - 1);
  } else if (event.key === 'Tab') {
    const focusable = getFocusableElements(lightboxOverlay);
    if (!focusable.length) return;
    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    const activeInside = lightboxOverlay.contains(document.activeElement);
    if (event.shiftKey && (document.activeElement === first || !activeInside)) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && (document.activeElement === last || !activeInside)) {
      event.preventDefault();
      first.focus();
    }
  }
}

function showLightboxItem(index) {
  if (!lightboxOverlay || !PRODUCT_GALLERY.length) return;
  const total = PRODUCT_GALLERY.length;
  lightboxIndex = ((index % total) + total) % total;
  const item = PRODUCT_GALLERY[lightboxIndex];
  const image = lightboxOverlay.querySelector('.lightbox-img');
  const fallback = item.fallback || PRODUCT_FALLBACK_IMAGE;
  lightboxOverlay.style.removeProperty('--image-ratio');
  image.dataset.fallback = fallback;
  image.alt = item.alt || 'Illustrative image: ' + item.title;
  image.src = item.image || fallback;
  const fitImage = () => {
    if (image.naturalHeight) {
      lightboxOverlay.style.setProperty('--image-ratio', image.naturalWidth / image.naturalHeight);
    }
  };
  image.onload = fitImage;
  if (image.complete) fitImage();
  lightboxOverlay.querySelector('.lightbox-title').textContent = item.title;
  const categoryText = item.category ? categoryLabel(item.category) : '';
  const categorySuffix = categoryText && categoryText !== item.title ? ' · ' + categoryText : '';
  lightboxOverlay.querySelector('.lightbox-desc').textContent = item.description + categorySuffix;
  const counter = lightboxOverlay.querySelector('.lightbox-counter');
  if (counter) counter.textContent = (lightboxIndex + 1) + ' / ' + total;
}

function closeLightbox() {
  if (!lightboxOverlay) return;
  document.removeEventListener('keydown', handleLightboxKey);
  lightboxOverlay.remove();
  lightboxOverlay = null;
  setPageScrollLocked('lightbox', false);
  if (lightboxTrigger && document.contains(lightboxTrigger)) {
    lightboxTrigger.focus({ preventScroll: true });
  }
  lightboxTrigger = null;
}

function openLightbox(index, trigger) {
  if (!PRODUCT_GALLERY.length) return;
  closeLightbox();
  const overlay = document.createElement('div');
  overlay.className = 'lightbox open';
  overlay.setAttribute('role', 'dialog');
  overlay.setAttribute('aria-modal', 'true');
  overlay.setAttribute('aria-label', 'Product gallery image preview');
  overlay.innerHTML = [
    '<button type="button" class="lightbox-close" aria-label="Close image preview"><i class="fas fa-times" aria-hidden="true"></i></button>',
    '<button type="button" class="lightbox-nav lightbox-prev" aria-label="Previous image"><i class="fas fa-chevron-left" aria-hidden="true"></i></button>',
    '<button type="button" class="lightbox-nav lightbox-next" aria-label="Next image"><i class="fas fa-chevron-right" aria-hidden="true"></i></button>',
    '<div class="lightbox-content">',
      '<img class="lightbox-img" src="" alt="">',
    '</div>',
    '<div class="lightbox-caption">',
      '<strong class="lightbox-title"></strong>',
      '<span class="lightbox-desc"></span>',
      '<span class="lightbox-counter"></span>',
    '</div>'
  ].join('');
  const image = overlay.querySelector('.lightbox-img');
  attachImageFallback(image);
  overlay.addEventListener('click', event => { if (event.target === overlay) closeLightbox(); });
  overlay.querySelector('.lightbox-close').addEventListener('click', closeLightbox);
  overlay.querySelector('.lightbox-prev').addEventListener('click', () => showLightboxItem(lightboxIndex - 1));
  overlay.querySelector('.lightbox-next').addEventListener('click', () => showLightboxItem(lightboxIndex + 1));
  lightboxOverlay = overlay;
  lightboxTrigger = trigger;
  document.body.appendChild(overlay);
  const closeButton = overlay.querySelector('.lightbox-close');
  const navButtons = overlay.querySelectorAll('.lightbox-nav');
  if (PRODUCT_GALLERY.length < 2) navButtons.forEach(button => { button.hidden = true; });
  showLightboxItem(index);
  document.addEventListener('keydown', handleLightboxKey);
  setPageScrollLocked('lightbox', true);
  closeButton.focus({ preventScroll: true });
}
