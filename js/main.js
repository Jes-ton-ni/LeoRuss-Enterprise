/* ===========================================================
   Leoruss Water Treatment and Supply Services — js/main.js
   Shared frontend behaviors:
     - Sticky navigation (mobile drawer + overlay)
     - Active navigation state
     - Smooth scrolling between sections
     - Scroll-reveal animations
     - Back-to-top button
     - FAQ accordion (one answer open at a time)
     - Shared image fallback handling
     - Product modal escape-close helper
     - Footer copyright year
   =========================================================== */

const pageScrollLocks = new Set();

function prefersReducedMotion() {
  return typeof window.matchMedia === 'function' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

function setPageScrollLocked(source, locked) {
  if (locked) pageScrollLocks.add(source);
  else pageScrollLocks.delete(source);
  document.documentElement.classList.toggle('page-scroll-locked', pageScrollLocks.size > 0);
}

/* Swap a missing image for its declared fallback, then hide it if the
   fallback is missing too. Shared by static pages and product scripts. */
function attachImageFallback(img) {
  if (!img) return;
  const onError = () => {
    const fallback = img.dataset.fallback;
    if (fallback && !img.src.endsWith(fallback)) {
      img.src = fallback;
    } else {
      img.removeEventListener('error', onError);
      img.style.visibility = 'hidden';
    }
  };
  img.addEventListener('error', onError);
  if (img.getAttribute('src') && img.complete && img.naturalWidth === 0) onError();
}

function initNav() {
  const navbar = document.getElementById('navbar');
  const toggle = document.getElementById('nav-toggle');
  const menu = document.getElementById('nav-menu');
  const overlay = document.getElementById('nav-overlay');
  const navClose = document.getElementById('nav-close');
  if (!navbar || !toggle || !menu || !navClose || !overlay) return;
  const mobile = window.matchMedia('(max-width: 900px)');
  toggle.setAttribute('aria-controls', menu.id);
  menu.inert = mobile.matches;

  const openMenu = () => {
    if (!mobile.matches) return;
    menu.inert = false;
    navbar.classList.add('open');
    setPageScrollLocked('nav', true);
    toggle.setAttribute('aria-expanded', 'true');
    toggle.setAttribute('aria-label', 'Close main menu');
    navClose.focus({ preventScroll: true });
  };
  const closeMenu = () => {
    const wasOpen = navbar.classList.contains('open');
    navbar.classList.remove('open');
    setPageScrollLocked('nav', false);
    toggle.setAttribute('aria-expanded', 'false');
    toggle.setAttribute('aria-label', 'Open main menu');
    menu.inert = mobile.matches;
    if (wasOpen && mobile.matches) toggle.focus({ preventScroll: true });
  };
  const toggleMenu = () => {
    if (navbar.classList.contains('open')) closeMenu();
    else openMenu();
  };

  toggle.addEventListener('click', toggleMenu);
  navClose.addEventListener('click', closeMenu);
  overlay.addEventListener('click', closeMenu);
  menu.querySelectorAll('a').forEach(a => a.addEventListener('click', closeMenu));
  mobile.addEventListener('change', closeMenu);
  document.addEventListener('keydown', e => {
    if (!navbar.classList.contains('open')) return;
    if (e.key === 'Escape') closeMenu();
    if (e.key === 'Tab') {
      const controls = Array.from(menu.querySelectorAll('a[href], button:not([disabled])'))
        .filter(el => el.getClientRects().length > 0);
      if (!controls.length) return;
      const first = controls[0];
      const last = controls[controls.length - 1];
      if (e.shiftKey ? document.activeElement === first : document.activeElement === last) {
        e.preventDefault();
        (e.shiftKey ? last : first).focus();
      }
    }
  });
}

function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', event => {
      const href = anchor.getAttribute('href') || '';
      if (!href.startsWith('#') || anchor.classList.contains('skip-link')) return;
      const targetId = href.slice(1);
      if (!targetId) return;
      const target = document.getElementById(targetId);
      if (!target) return;
      event.preventDefault();
      const navHeight = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--nav-height')) || 76;
      const top = Math.max(0, target.getBoundingClientRect().top + window.scrollY - navHeight - 8);
      window.scrollTo({ top, behavior: prefersReducedMotion() ? 'auto' : 'smooth' });
    });
  });
}

function initScrollAnimations() {
  const elements = document.querySelectorAll('[data-reveal]');
  if (!elements.length) return;
  if (typeof IntersectionObserver === 'undefined' || prefersReducedMotion()) {
    elements.forEach(el => el.classList.add('in-view'));
    return;
  }
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => entry.target.classList.add('in-view'));
  }, { threshold: 0.08, rootMargin: '0px 0px -60px 0px' });
  elements.forEach(el => observer.observe(el));
}

function initBackToTop() {
  const button = document.getElementById('back-to-top');
  if (!button) return;
  const footer = document.getElementById('footer');
  let footerVisible = false;
  const update = () => {
    button.style.display = window.scrollY > 300 && !footerVisible ? 'flex' : 'none';
  };
  if (footer && 'IntersectionObserver' in window) {
    const observer = new IntersectionObserver(entries => {
      footerVisible = entries[0].isIntersecting;
      update();
    }, { threshold: 0.05 });
    observer.observe(footer);
  }
  window.addEventListener('scroll', update);
  update();
  button.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: prefersReducedMotion() ? 'auto' : 'smooth' });
  });
}

function initImageFallbacks() {
  document.querySelectorAll('img[data-fallback]').forEach(attachImageFallback);
}

function initFooterYear() {
  const el = document.getElementById('current-year');
  if (el) el.textContent = new Date().getFullYear();
}

function initFaqAccordion() {
  const items = Array.from(document.querySelectorAll('.faq-item'));
  if (!items.length) return;
  items.forEach(item => {
    item.addEventListener('toggle', () => {
      if (!item.open) return;
      items.forEach(other => {
        if (other === item || !other.open) return;
        // Keep one FAQ answer open at a time, including in browsers
        // that do not yet support exclusive <details name="...">.
        if (other.getAttribute('name') && other.getAttribute('name') === item.getAttribute('name')) {
          other.open = false;
        }
      });
    });
  });
}

function initProductModalEsc() {
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && typeof closeProductModal === 'function') closeProductModal();
  });
}

function initActiveNav() {
  const normalize = value => {
    const segment = (value || '').split('?')[0].split('#')[0].split('/').pop() || '';
    const name = segment.replace(/\.html$/i, '');
    return (!name || name === '.' || name === 'index') ? 'index' : name;
  };
  const current = normalize(location.pathname || '/');
  document.querySelectorAll('.nav-links a').forEach(a => {
    const target = normalize(a.getAttribute('href'));
    const isActive = target === current;
    a.classList.toggle('active', isActive);
    if (isActive) a.setAttribute('aria-current', 'page');
    else a.removeAttribute('aria-current');
  });
}

document.addEventListener('DOMContentLoaded', () => {
  initNav();
  initActiveNav();
  initSmoothScroll();
  initScrollAnimations();
  initBackToTop();
  initFooterYear();
  initFaqAccordion();
  initImageFallbacks();
  initProductModalEsc();
  if (typeof renderFeaturedProducts === 'function') renderFeaturedProducts();
  if (typeof initCategoryFilters === 'function') initCategoryFilters();
  if (typeof initProductSearch === 'function') initProductSearch();
  if (typeof renderImageGallery === 'function') renderImageGallery('product-gallery');
});
