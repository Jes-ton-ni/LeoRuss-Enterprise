/* ===========================================================
   Leoruss Water Treatment and Supply Services — js/main.js
   Shared frontend behaviors:
     - Sticky navigation (mobile drawer + overlay)
     - Smooth scrolling between sections
     - Scroll-reveal animations
     - Back-to-top button
     - Product details modal escape-close
     - Footer copyright year
   =========================================================== */

function initNav() {
  const navbar = document.getElementById('navbar');
  const toggle = document.getElementById('nav-toggle');
  const menu = document.getElementById('nav-menu');
  const overlay = document.getElementById('nav-overlay');
  const navClose = document.getElementById('nav-close');
  if (!navbar || !toggle) return;

  const setIcon = (html) => { toggle.innerHTML = html; };

  const openMenu = () => {
    navbar.classList.add('open');
    toggle.setAttribute('aria-expanded', 'true');
    setIcon('<i class="fas fa-times"></i>');
    menu.querySelectorAll('a, button').forEach((el, i) => {
      el.style.transitionDelay = (0.06 + i * 0.06) + 's';
    });
  };
  const closeMenu = () => {
    navbar.classList.remove('open');
    toggle.setAttribute('aria-expanded', 'false');
    setIcon('<i class="fas fa-bars"></i>');
    menu.querySelectorAll('a, button').forEach(el => { el.style.transitionDelay = '0s'; });
  };
  const toggleMenu = () => {
    if (navbar.classList.contains('open')) closeMenu();
    else openMenu();
  };

  toggle.addEventListener('click', toggleMenu);
  if (navClose) navClose.addEventListener('click', closeMenu);
  if (overlay) overlay.addEventListener('click', closeMenu);
  if (menu) menu.querySelectorAll('a').forEach(a => a.addEventListener('click', closeMenu));
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && navbar.classList.contains('open')) closeMenu();
  });
}

function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', event => {
      const href = anchor.getAttribute('href') || '';
      if (!href.startsWith('#')) return;
      const targetId = href.slice(1);
      if (!targetId) return;
      const target = document.getElementById(targetId);
      if (!target) return;
      event.preventDefault();
      const top = target.getBoundingClientRect().top + window.scrollY - 70;
      window.scrollTo({ top, behavior: 'smooth' });
    });
  });
}

function initScrollAnimations() {
  const elements = document.querySelectorAll('[data-reveal]');
  if (!elements.length) return;
  if (typeof IntersectionObserver === 'undefined') {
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
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

function initFooterYear() {
  const el = document.getElementById('current-year');
  if (el) el.textContent = new Date().getFullYear();
}

function initProductModalEsc() {
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') closeProductModal();
  });
}

function initActiveNav() {
  const path = (location.pathname || '/').split('?')[0].replace(/\/+$/, '');
  const last = path.split('/').pop() || '';
  const current = /\.[a-z]+$/i.test(last) ? last : 'index.html';
  document.querySelectorAll('.nav-links a').forEach(a => {
    const target = ((a.getAttribute('href') || '').split('?')[0].split('#')[0].split('/').pop() || '') || 'index.html';
    const isActive = target === current;
    a.classList.toggle('active', isActive);
    if (isActive) a.setAttribute('aria-current', 'page');
  });
}

document.addEventListener('DOMContentLoaded', () => {
  initNav();
  initActiveNav();
  initSmoothScroll();
  initScrollAnimations();
  initBackToTop();
  initFooterYear();
  initProductModalEsc();
  if (typeof renderFeaturedProducts === 'function') renderFeaturedProducts();
  if (typeof initCategoryFilters === 'function') initCategoryFilters();
  if (typeof initProductSearch === 'function') initProductSearch();
  if (typeof renderImageGallery === 'function') renderImageGallery('product-gallery');
});
