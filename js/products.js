/* ===========================================================
   Leoruss Water Treatment and Supply Services — js/products.js
   Product and category data, product cards, product details
   modal, category filters and product search.

   To add, edit or remove products, change the PRODUCTS array
   below. Every field is optional except id, name, category and
   description; set "featured" to true to show a product in the
   homepage featured section.
   =========================================================== */

const FACEBOOK_URL = 'https://www.facebook.com/leoruss.enterprise';
const PRODUCT_CONTACT_EMAIL = 'leorussbuilders2022@gmail.com';

const PRODUCT_CATEGORIES = [
  { id: 'pool-chemicals', label: 'Pool Chemicals', image: 'assets/images/categories/pool-chemicals.svg', description: 'Chlorine tablets, pH testers, shock treatments, algicides and more.' },
  { id: 'led-pool-lights', label: 'LED Pool Lights', image: 'assets/images/categories/led-pool-lights.svg', description: 'Underwater LED and RGB pool lighting for dramatic effect.' },
  { id: 'pool-cleaning', label: 'Pool Cleaning', image: 'assets/images/categories/pool-cleaning.svg', description: 'Skimmers, vacuums, leaf rakes and other cleaning accessories.' },
  { id: 'pool-equipment', label: 'Pool Equipment', image: 'assets/images/categories/pool-equipment.svg', description: 'Sand filters, variable speed pumps and other essential equipment.' },
  { id: 'pool-fittings', label: 'Pool Fittings', image: 'assets/images/categories/pool-fittings.svg', description: 'PVC unions, pipe elbows, flanges and replacement fittings.' }
];

const PRODUCTS = [
  { id: 'p-001', name: 'AquaClear Chlorine Tablets (1kg)', category: 'pool-chemicals', featured: true,
    description: 'White chlorine tablets for comprehensive pool sanitation. Ideal for residential pools up to 40,000 L.',
    image: 'assets/images/products/chemicals.svg', price: 'Inquire for Price' },
  { id: 'p-002', name: 'Pool pH Test Strips Kit (100 strips)', category: 'pool-chemicals', featured: true,
    description: 'Fast and accurate pH and alkalinity test strips with a quick-read color chart for routine water checks.',
    image: 'assets/images/products/chemicals.svg', price: 'Inquire for Price' },
  { id: 'p-003', name: 'Algae-Free Solution Gallon', category: 'pool-chemicals', featured: true,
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

let currentFilter = 'all';
let currentQuery = '';
let productModalOverlay = null;

function categoryLabel(categoryId) {
  const category = PRODUCT_CATEGORIES.find(c => c.id === categoryId);
  return category ? category.label : categoryId;
}

function categoryImage(categoryId) {
  const category = PRODUCT_CATEGORIES.find(c => c.id === categoryId);
  return category ? category.image : '';
}

function isInquirePrice(product) {
  return !product.price || /inquire/i.test(product.price);
}

function productFallbackImage(product) {
  return product.fallbackImage || categoryImage(product.category) || 'assets/images/logo-mark.svg';
}

function renderProductCard(product) {
  const inquireButton = isInquirePrice(product)
    ? '<a class="btn btn-blue-outline product-inquire" href="' + FACEBOOK_URL + '" target="_blank" rel="noopener"><i class="fab fa-facebook"></i> <span>Inquire on Facebook</span></a>'
    : '';
  return [
    '<article class="product-card" data-product-id="' + product.id + '">',
      '<div class="product-card-media">',
        '<img class="product-card-img" src="' + product.image + '" data-fallback="' + productFallbackImage(product) + '" alt="' + product.name + '" loading="lazy" decoding="async">',
      '</div>',
      '<div class="product-card-body">',
        '<span class="product-tag">' + categoryLabel(product.category) + '</span>',
        '<h3 class="product-name">' + product.name + '</h3>',
        '<p class="product-desc">' + product.description + '</p>',
        '<div class="product-footer">',
          '<span class="product-price">' + (product.price || 'Inquire for Price') + '</span>',
          '<div class="product-actions">',
            '<button type="button" class="btn btn-blue view-details" data-id="' + product.id + '"><i class="fas fa-eye" aria-hidden="true"></i> <span>View Details</span></button>',
            inquireButton,
          '</div>',
        '</div>',
      '</div>',
    '</article>'
  ].join('');
}

function attachProductListeners(root) {
  root.querySelectorAll('.view-details').forEach(button => {
    button.addEventListener('click', () => openProductModal(button.dataset.id));
  });
  root.querySelectorAll('.product-card-img').forEach(img => {
    img.addEventListener('error', () => {
      const fallback = img.dataset.fallback;
      if (fallback && !img.src.endsWith(fallback)) {
        img.src = fallback;
      } else {
        img.style.visibility = 'hidden';
      }
    }, { once: true });
  });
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
    btn.classList.toggle('active', (btn.dataset.categoryFilter || 'all') === 'all');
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
    .filter(p => (filter === 'all' || p.category === filter))
    .filter(p => {
      if (!q) return true;
      return p.name.toLowerCase().includes(q) ||
        categoryLabel(p.category).toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q);
    });
  if (!products.length) {
    container.innerHTML = [
      '<div class="no-results">',
        '<span class="no-results-icon" aria-hidden="true"><i class="fas fa-search"></i></span>',
        '<h3>No products found</h3>',
        '<p>We could not find any products matching your search or category. Try a different term or view all products.</p>',
        '<button type="button" class="btn btn-blue reset-filters-btn">View All Products</button>',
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
  const featured = PRODUCTS.filter(p => p.featured);
  container.innerHTML = featured.map(renderProductCard).join('');
  attachProductListeners(container);
}

function initCategoryFilters() {
  const bar = document.getElementById('filter-bar');
  const grid = document.getElementById('product-grid');
  if (!bar || !grid) return;
  const buttons = bar.querySelectorAll('.filter-btn');
  const requested = new URLSearchParams(window.location.search).get('category') || 'all';
  const initialFilter = (requested === 'all' || PRODUCT_CATEGORIES.some(c => c.id === requested)) ? requested : 'all';
  currentFilter = initialFilter;
  buttons.forEach(button => {
    button.classList.toggle('active', (button.dataset.categoryFilter || 'all') === initialFilter);
    button.setAttribute('aria-pressed', (button.dataset.categoryFilter || 'all') === initialFilter ? 'true' : 'false');
    button.addEventListener('click', () => {
      currentFilter = button.dataset.categoryFilter || 'all';
      renderProductGrid(grid.id, { filter: currentFilter, query: currentQuery });
      buttons.forEach(b => {
        const isActive = b === button;
        b.classList.toggle('active', isActive);
        b.setAttribute('aria-pressed', isActive ? 'true' : 'false');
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

function openProductModal(productId) {
  closeProductModal();
  const product = PRODUCTS.find(p => p.id === productId);
  if (!product) return;
  const subject = 'Leoruss Water Treatment and Supply Services – Inquiry: ' + product.name;
  const body = 'Hello Leoruss Enterprise,\n\nI would like to inquire about: ' + product.name + '.\n\nPlease share pricing and availability.\n\nThank you.';
  const mailto = 'mailto:' + PRODUCT_CONTACT_EMAIL +
    '?subject=' + encodeURIComponent(subject) +
    '&body=' + encodeURIComponent(body);
  const inquiryActions = isInquirePrice(product)
    ? [
        '<div class="product-modal-actions">',
          '<a class="btn btn-blue product-modal-inquire" href="' + FACEBOOK_URL + '" target="_blank" rel="noopener"><i class="fab fa-facebook"></i> Inquire on Facebook</a>',
          '<a class="btn btn-blue-outline" href="' + mailto + '"><i class="fas fa-envelope"></i> Email Inquiry</a>',
        '</div>'
      ].join('')
    : '';
  const overlay = document.createElement('div');
  overlay.className = 'modal-overlay';
  overlay.setAttribute('role', 'dialog');
  overlay.setAttribute('aria-modal', 'true');
  overlay.innerHTML = [
    '<div class="product-modal">',
      '<div class="product-modal-head">',
        '<span class="product-modal-title">Product Details</span>',
        '<button type="button" class="product-modal-close" aria-label="Close"><i class="fas fa-times"></i></button>',
      '</div>',
      '<div class="product-modal-body">',
        '<div class="product-modal-media">',
          '<img class="product-modal-img" src="' + product.image + '" data-fallback="' + productFallbackImage(product) + '" alt="' + product.name + '" loading="lazy" decoding="async">',
        '</div>',
        '<div class="product-modal-info">',
          '<span class="product-tag">' + categoryLabel(product.category) + '</span>',
          '<h2 class="product-modal-name">' + product.name + '</h2>',
          '<p class="product-modal-desc">' + product.description + '</p>',
          '<div class="product-modal-price">' + (product.price || 'Inquire for Price') + '</div>',
          inquiryActions,
        '</div>',
      '</div>',
    '</div>'
  ].join('');
  document.body.appendChild(overlay);
  const modalImg = overlay.querySelector('.product-modal-img');
  if (modalImg) {
    modalImg.addEventListener('error', () => {
      const fallback = modalImg.dataset.fallback;
      if (fallback && !modalImg.src.endsWith(fallback)) modalImg.src = fallback;
    }, { once: true });
  }
  overlay.addEventListener('click', e => { if (e.target === overlay) closeProductModal(); });
  overlay.querySelector('.product-modal-close').addEventListener('click', closeProductModal);
  productModalOverlay = overlay;
  setPageScrollLocked('product-modal', true);
  setTimeout(() => overlay.classList.add('open'), 20);
}

function closeProductModal() {
  if (productModalOverlay) {
    productModalOverlay.remove();
    productModalOverlay = null;
    setPageScrollLocked('product-modal', false);
  }
}

/* ---------------- Image gallery (responsive) ---------------- */
function getGalleryImages() {
  return Array.from(new Set(PRODUCTS.map(p => p.image)));
}

function renderImageGallery(containerId) {
  const container = document.getElementById(containerId);
  if (!container) return;
  const images = getGalleryImages();
  container.innerHTML = images.map((src, i) => [
    '<div class="gallery-item" tabindex="0" role="button" aria-label="View product image ' + (i + 1) + '" data-index="' + i + '">',
      '<img src="' + src + '" alt="Pool product image ' + (i + 1) + '" loading="lazy" decoding="async">',
      '<div class="gallery-item-overlay"><span class="gallery-item-icon"><i class="fas fa-expand-alt"></i></span></div>',
    '</div>'
  ].join('')).join('');
  container.querySelectorAll('.gallery-item').forEach(item => {
    const open = () => openLightbox(Number(item.dataset.index), item);
    item.addEventListener('click', open);
    item.addEventListener('keydown', e => {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open(); }
    });
  });
}

let lightboxOverlay = null;
let lightboxTrigger = null;

function handleLightboxKey(event) {
  if (event.key === 'Escape') {
    event.preventDefault();
    closeLightbox();
  } else if (event.key === 'Tab') {
    event.preventDefault();
    lightboxOverlay.querySelector('.lightbox-close').focus();
  }
}

function closeLightbox() {
  if (!lightboxOverlay) return;
  document.removeEventListener('keydown', handleLightboxKey);
  lightboxOverlay.remove();
  lightboxOverlay = null;
  setPageScrollLocked('lightbox', false);
  lightboxTrigger?.focus({ preventScroll: true });
  lightboxTrigger = null;
}

function openLightbox(index, trigger) {
  const images = getGalleryImages();
  if (!images[index]) return;
  closeLightbox();
  const overlay = document.createElement('div');
  overlay.className = 'lightbox open';
  overlay.setAttribute('role', 'dialog');
  overlay.setAttribute('aria-modal', 'true');
  overlay.setAttribute('aria-label', 'Product image preview');
  overlay.innerHTML = [
    '<button type="button" class="lightbox-close" aria-label="Close image preview">&times;</button>',
    '<div class="lightbox-content">',
      '<img src="' + images[index] + '" alt="Pool product image ' + (index + 1) + '">',
    '</div>',
    '<div class="lightbox-caption">Product image</div>'
  ].join('');
  const image = overlay.querySelector('img');
  const fitImage = () => {
    if (image.naturalHeight) {
      overlay.style.setProperty('--image-ratio', image.naturalWidth / image.naturalHeight);
    }
  };
  image.addEventListener('load', fitImage, { once: true });
  fitImage();
  overlay.addEventListener('click', e => { if (e.target === overlay) closeLightbox(); });
  const closeButton = overlay.querySelector('.lightbox-close');
  closeButton.addEventListener('click', closeLightbox);
  lightboxOverlay = overlay;
  lightboxTrigger = trigger;
  document.addEventListener('keydown', handleLightboxKey);
  document.body.appendChild(overlay);
  setPageScrollLocked('lightbox', true);
  closeButton.focus({ preventScroll: true });
}
