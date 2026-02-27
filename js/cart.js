/* ============================================================
   Lumière Photography — Cart page
   ============================================================ */

'use strict';

/* ── Promo codes ──────────────────────────────────────────── */
const PROMO_CODES = {
  'LUMIERE10': { type: 'percent', value: 10, label: '10% off' },
  'WELCOME20': { type: 'percent', value: 20, label: '20% off' },
  'SAVE50':    { type: 'fixed',   value: 50, label: '$50 off' }
};

let appliedPromo = null;

/* ── Render cart ──────────────────────────────────────────── */
function renderCart() {
  const items = Cart.get();
  const empty  = document.getElementById('cartEmpty');
  const layout = document.getElementById('cartLayout');
  const itemsEl = document.getElementById('cartItems');
  if (!empty || !layout || !itemsEl) return;

  if (items.length === 0) {
    empty.style.display  = 'block';
    layout.style.display = 'none';
    return;
  }

  empty.style.display  = 'none';
  layout.style.display = 'grid';

  document.getElementById('itemCount').textContent = Cart.count();

  itemsEl.innerHTML = items.map((item, idx) => `
    <div class="cart-item" role="listitem" data-idx="${idx}">
      <img
        class="cart-item__img"
        src="${item.img || ''}"
        alt="${item.title}"
        loading="lazy"
        onerror="this.style.background='var(--border)'"
      >
      <div>
        <div class="cart-item__title">${item.title}</div>
        <div class="cart-item__variant">${item.size} · ${item.finish} paper</div>
        <div class="qty-control" style="margin-top:10px;">
          <button class="qty-btn" onclick="changeQty(${idx}, -1)" aria-label="Decrease quantity">−</button>
          <input
            class="qty-input"
            type="number"
            min="1"
            max="99"
            value="${item.qty || 1}"
            onchange="setQty(${idx}, this.value)"
            aria-label="Quantity"
          >
          <button class="qty-btn" onclick="changeQty(${idx}, 1)" aria-label="Increase quantity">+</button>
        </div>
        <button class="cart-item__remove" onclick="removeItem(${idx})" style="margin-top:10px;">✕ Remove</button>
      </div>
      <div class="cart-item__price">$${(item.price * (item.qty || 1)).toFixed(2)}</div>
    </div>
  `).join('');

  updateSummary();
}

/* ── Quantity helpers ─────────────────────────────────────── */
function changeQty(idx, delta) {
  const items = Cart.get();
  if (!items[idx]) return;
  items[idx].qty = Math.max(1, (items[idx].qty || 1) + delta);
  Cart.save(items);
  renderCart();
}

function setQty(idx, val) {
  const items = Cart.get();
  if (!items[idx]) return;
  items[idx].qty = Math.max(1, parseInt(val) || 1);
  Cart.save(items);
  renderCart();
}

function removeItem(idx) {
  const items = Cart.get();
  const removed = items.splice(idx, 1)[0];
  Cart.save(items);
  renderCart();
  if (removed) showToast(`"${removed.title}" removed from cart.`, 'error');
}

/* ── Summary ──────────────────────────────────────────────── */
function updateSummary() {
  const subtotal = Cart.total();
  const tax = subtotal * 0.08;

  let discount = 0;
  if (appliedPromo) {
    if (appliedPromo.type === 'percent') {
      discount = subtotal * appliedPromo.value / 100;
    } else {
      discount = Math.min(appliedPromo.value, subtotal);
    }
  }

  const shipping = subtotal - discount >= 200 ? 0 : null;
  const total = subtotal - discount + tax + (shipping || 0);

  document.getElementById('summarySubtotal').textContent = `$${subtotal.toFixed(2)}`;
  document.getElementById('summaryTax').textContent = `$${tax.toFixed(2)}`;

  const discountRow = document.getElementById('discountRow');
  if (discount > 0) {
    discountRow.style.display = 'flex';
    document.getElementById('summaryDiscount').textContent = `−$${discount.toFixed(2)}`;
  } else {
    discountRow.style.display = 'none';
  }

  const shippingEl = document.getElementById('summaryShipping');
  if (shipping === 0) {
    shippingEl.textContent = 'FREE';
    shippingEl.style.color = '#2ecc71';
    shippingEl.style.fontWeight = '600';
  } else {
    shippingEl.textContent = 'Calculated at checkout';
    shippingEl.style.color = '';
    shippingEl.style.fontWeight = '';
  }

  document.getElementById('summaryTotal').textContent = `$${total.toFixed(2)}`;
}

/* ── Promo code ───────────────────────────────────────────── */
document.addEventListener('DOMContentLoaded', () => {
  const promoBtn   = document.getElementById('promoBtn');
  const promoInput = document.getElementById('promoInput');
  const promoMsg   = document.getElementById('promoMsg');
  if (!promoBtn) return;

  promoBtn.addEventListener('click', () => {
    const code = promoInput.value.trim().toUpperCase();
    if (!code) return;

    const promo = PROMO_CODES[code];
    if (promo) {
      appliedPromo = promo;
      promoMsg.style.color = '#2ecc71';
      promoMsg.textContent = `✓ Code applied: ${promo.label}`;
      promoInput.disabled = true;
      promoBtn.disabled = true;
      promoBtn.textContent = 'Applied';
      updateSummary();
    } else {
      promoMsg.style.color = 'var(--danger)';
      promoMsg.textContent = '✕ Invalid promo code. Try LUMIERE10 or WELCOME20.';
    }
  });

  promoInput.addEventListener('keydown', e => {
    if (e.key === 'Enter') promoBtn.click();
  });
});

/* ── Clear cart ───────────────────────────────────────────── */
document.addEventListener('DOMContentLoaded', () => {
  const clearBtn = document.getElementById('clearCartBtn');
  if (!clearBtn) return;
  clearBtn.addEventListener('click', () => {
    if (Cart.get().length === 0) return;
    if (confirm('Remove all items from your cart?')) {
      Cart.clear();
      appliedPromo = null;
      renderCart();
    }
  });
});

/* ── Checkout ─────────────────────────────────────────────── */
document.addEventListener('DOMContentLoaded', () => {
  const checkoutBtn = document.getElementById('checkoutBtn');
  const modal       = document.getElementById('checkoutModal');
  const closeBtn    = document.getElementById('checkoutClose');
  if (!checkoutBtn || !modal) return;

  checkoutBtn.addEventListener('click', () => {
    if (Cart.get().length === 0) return;
    modal.classList.add('open');
    document.body.style.overflow = 'hidden';
    Cart.clear();
    renderCart();
    Cart.updateBadge();
  });

  closeBtn.addEventListener('click', () => {
    modal.classList.remove('open');
    document.body.style.overflow = '';
  });

  modal.addEventListener('click', e => {
    if (e.target === modal) {
      modal.classList.remove('open');
      document.body.style.overflow = '';
    }
  });
});

/* ── Init ─────────────────────────────────────────────────── */
document.addEventListener('DOMContentLoaded', renderCart);

/* expose for onclick */
window.changeQty  = changeQty;
window.setQty     = setQty;
window.removeItem = removeItem;
