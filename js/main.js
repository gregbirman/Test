/* ============================================================
   Lumière Photography — Shared utilities (all pages)
   ============================================================ */

'use strict';

/* ── Cart storage helpers ─────────────────────────────────── */
const Cart = {
  KEY: 'lumiere_cart',

  get() {
    try { return JSON.parse(localStorage.getItem(this.KEY)) || []; }
    catch { return []; }
  },

  save(items) {
    localStorage.setItem(this.KEY, JSON.stringify(items));
    Cart.updateBadge();
  },

  add(item) {
    const items = this.get();
    const existing = items.find(
      i => i.id === item.id && i.size === item.size && i.finish === item.finish
    );
    if (existing) {
      existing.qty = (existing.qty || 1) + 1;
    } else {
      items.push({ ...item, qty: 1 });
    }
    this.save(items);
  },

  remove(id, size, finish) {
    const items = this.get().filter(
      i => !(i.id === id && i.size === size && i.finish === finish)
    );
    this.save(items);
  },

  updateQty(id, size, finish, qty) {
    const items = this.get();
    const item = items.find(
      i => i.id === id && i.size === size && i.finish === finish
    );
    if (item) {
      item.qty = Math.max(1, parseInt(qty) || 1);
      this.save(items);
    }
  },

  clear() { this.save([]); },

  total() {
    return this.get().reduce((sum, i) => sum + i.price * (i.qty || 1), 0);
  },

  count() {
    return this.get().reduce((sum, i) => sum + (i.qty || 1), 0);
  },

  updateBadge() {
    const count = this.count();
    document.querySelectorAll('#cartCount').forEach(el => {
      el.textContent = count;
      el.classList.toggle('visible', count > 0);
    });
  }
};

/* ── Toast notifications ──────────────────────────────────── */
function showToast(message, type = 'success') {
  const container = document.getElementById('toastContainer');
  if (!container) return;

  const toast = document.createElement('div');
  toast.className = `toast toast--${type}`;
  toast.setAttribute('role', 'alert');
  toast.innerHTML = `<span>${type === 'success' ? '✓' : '✕'}</span> ${message}`;
  container.appendChild(toast);

  setTimeout(() => {
    toast.classList.add('hide');
    toast.addEventListener('animationend', () => toast.remove());
  }, 3000);
}

/* ── Sticky nav ───────────────────────────────────────────── */
(function initNav() {
  const nav = document.getElementById('nav');
  if (!nav) return;

  const isAlwaysScrolled = nav.classList.contains('scrolled');

  function onScroll() {
    if (isAlwaysScrolled) return;
    nav.classList.toggle('scrolled', window.scrollY > 60);
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
})();

/* ── Mobile hamburger ─────────────────────────────────────── */
(function initHamburger() {
  const btn = document.getElementById('hamburger');
  const menu = document.getElementById('mobileNav');
  if (!btn || !menu) return;

  btn.addEventListener('click', () => {
    const open = menu.classList.toggle('open');
    btn.setAttribute('aria-expanded', open);
    document.body.style.overflow = open ? 'hidden' : '';
  });

  // close on outside click
  document.addEventListener('click', e => {
    if (!btn.contains(e.target) && !menu.contains(e.target)) {
      menu.classList.remove('open');
      btn.setAttribute('aria-expanded', 'false');
      document.body.style.overflow = '';
    }
  });
})();

/* ── Hero animation ───────────────────────────────────────── */
(function initHero() {
  const hero = document.getElementById('hero');
  if (!hero) return;
  requestAnimationFrame(() => hero.classList.add('loaded'));
})();

/* ── Cart badge on load ───────────────────────────────────── */
document.addEventListener('DOMContentLoaded', () => {
  Cart.updateBadge();
});

/* ── Cart button → cart page ──────────────────────────────── */
const cartBtnEl = document.getElementById('cartBtn');
if (cartBtnEl && !cartBtnEl.getAttribute('onclick')) {
  cartBtnEl.addEventListener('click', () => {
    window.location.href = 'cart.html';
  });
}

/* expose globally */
window.Cart = Cart;
window.showToast = showToast;
