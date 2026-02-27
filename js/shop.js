/* ============================================================
   Lumière Photography — Shop page
   ============================================================ */

'use strict';

/* ── Product catalogue ────────────────────────────────────── */
const PRODUCTS = [
  {
    id: 'alpine-reflections',
    title: 'Alpine Reflections',
    category: 'landscape',
    desc: 'First light touching a glassy alpine lake — shot at 4 AM after a two-hour hike in the Swiss Alps.',
    price: 149,
    oldPrice: 199,
    badge: 'Bestseller',
    img: 'https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?w=700&q=80',
    featured: true,
    sortOrder: 1
  },
  {
    id: 'starfall-ridge',
    title: 'Starfall Ridge',
    category: 'night',
    desc: 'Milky Way arcing over a granite ridge in the Sierra Nevada. 25-second exposure, f/2.8, ISO 3200.',
    price: 129,
    badge: null,
    img: 'https://images.unsplash.com/photo-1519681393784-d120267933ba?w=700&q=80',
    featured: true,
    sortOrder: 2
  },
  {
    id: 'dawn-valley',
    title: 'Dawn Valley',
    category: 'landscape',
    desc: 'Mist rolling through a forested valley at sunrise in the Dolomites. Shot from 2,200m elevation.',
    price: 119,
    badge: 'New',
    img: 'https://images.unsplash.com/photo-1501854140801-50d01698950b?w=700&q=80',
    sortOrder: 3
  },
  {
    id: 'golden-hour-coast',
    title: 'Golden Hour Coast',
    category: 'landscape',
    desc: 'Sea stacks bathed in warm October light on the Oregon coast. A 1/200s freeze of the Pacific.',
    price: 139,
    badge: null,
    img: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=700&q=80',
    sortOrder: 4
  },
  {
    id: 'northern-lights',
    title: 'Aurora Borealis',
    category: 'night',
    desc: 'Vivid green and violet aurora dancing over a frozen Icelandic lake on a moonless February night.',
    price: 159,
    badge: 'Popular',
    img: 'https://images.unsplash.com/photo-1531366936337-7c912a4589a7?w=700&q=80',
    sortOrder: 5
  },
  {
    id: 'tokyo-rain',
    title: 'Tokyo Rain',
    category: 'urban',
    desc: 'Shibuya crossing at midnight in the rain — neon reflections creating an abstract tapestry of colour.',
    price: 109,
    badge: null,
    img: 'https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=700&q=80',
    sortOrder: 6
  },
  {
    id: 'desert-dunes',
    title: 'Sahara Dunes',
    category: 'landscape',
    desc: 'Perfect sinuous dune ridges in the Erg Chebbi, photographed in the brief window of side-lit dawn.',
    price: 129,
    badge: null,
    img: 'https://images.unsplash.com/photo-1509316785289-025f5b846b35?w=700&q=80',
    sortOrder: 7
  },
  {
    id: 'city-skyline',
    title: 'Manhattan Twilight',
    category: 'urban',
    desc: 'The Manhattan skyline during the blue hour — that 8-minute window where city lights and sky balance perfectly.',
    price: 149,
    badge: 'New',
    img: 'https://images.unsplash.com/photo-1522083165195-3424ed129620?w=700&q=80',
    sortOrder: 8
  },
  {
    id: 'forest-light',
    title: 'Cathedral Light',
    category: 'landscape',
    desc: 'Shafts of morning light cutting through a cathedral-like forest of old-growth Douglas firs in Oregon.',
    price: 99,
    badge: null,
    img: 'https://images.unsplash.com/photo-1448375240586-882707db888b?w=700&q=80',
    sortOrder: 9
  },
  {
    id: 'portrait-light',
    title: 'Window Light',
    category: 'portrait',
    desc: 'A study in diffused window light — soft natural lighting that reveals texture and quiet contemplation.',
    price: 89,
    badge: null,
    img: 'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=700&q=80',
    sortOrder: 10
  },
  {
    id: 'wave-abstract',
    title: 'Motion Study No. 7',
    category: 'abstract',
    desc: 'Long-exposure ocean waves reduced to silky ribbons of motion. The sea as pure form and energy.',
    price: 119,
    badge: null,
    img: 'https://images.unsplash.com/photo-1505118380757-91f5f5632de0?w=700&q=80',
    sortOrder: 11
  },
  {
    id: 'fog-city',
    title: 'Fog City',
    category: 'urban',
    desc: 'Fog rolling through San Francisco streets at dawn, erasing the skyline and leaving only silhouettes.',
    price: 109,
    badge: null,
    img: 'https://images.unsplash.com/photo-1449034446853-66c86144b0ad?w=700&q=80',
    sortOrder: 12
  }
];

/* Price add-ons per size */
const SIZE_PRICES = { Small: 0, Medium: 50, Large: 100, XL: 180 };

/* ── State ────────────────────────────────────────────────── */
let activeFilter = 'all';
let activeSort   = 'featured';
let lightboxProduct = null;
let selectedSize   = 'Small';
let selectedFinish = 'Matte';

/* ── Render shop grid ─────────────────────────────────────── */
function renderGrid() {
  const grid = document.getElementById('shopGrid');
  if (!grid) return;

  let products = [...PRODUCTS];

  // Filter
  if (activeFilter !== 'all') {
    products = products.filter(p => p.category === activeFilter);
  }

  // Sort
  switch (activeSort) {
    case 'price-asc':  products.sort((a, b) => a.price - b.price); break;
    case 'price-desc': products.sort((a, b) => b.price - a.price); break;
    case 'newest':     products.sort((a, b) => (b.badge === 'New' ? 1 : 0) - (a.badge === 'New' ? 1 : 0)); break;
    default:           products.sort((a, b) => a.sortOrder - b.sortOrder);
  }

  if (products.length === 0) {
    grid.innerHTML = `<div style="grid-column:1/-1;text-align:center;padding:80px;color:var(--muted);">
      <div style="font-size:2.5rem;margin-bottom:16px;">📷</div>
      <p>No prints found in this category.</p>
    </div>`;
    return;
  }

  grid.innerHTML = products.map(p => `
    <article class="shop-card" role="listitem" data-id="${p.id}">
      <div class="shop-card__img-wrap">
        <img
          class="shop-card__img"
          src="${p.img}"
          alt="${p.title} — fine art photography print"
          loading="lazy"
        >
        ${p.badge ? `<span class="shop-card__badge">${p.badge}</span>` : ''}
        <button class="shop-card__quick" onclick="openLightbox('${p.id}')" aria-label="Quick view ${p.title}">
          Quick View
        </button>
      </div>
      <div class="shop-card__body">
        <div class="shop-card__category">${capitalize(p.category)}</div>
        <h3 class="shop-card__title">${p.title}</h3>
        <p class="shop-card__desc">${p.desc}</p>
        <div class="shop-card__footer">
          <div class="shop-card__price">
            $${p.price}
            ${p.oldPrice ? `<span>$${p.oldPrice}</span>` : ''}
          </div>
          <button
            class="shop-card__add"
            id="add-${p.id}"
            onclick="quickAddToCart('${p.id}')"
            aria-label="Add ${p.title} to cart"
          >
            + Add
          </button>
        </div>
      </div>
    </article>
  `).join('');
}

function capitalize(str) {
  return str.charAt(0).toUpperCase() + str.slice(1);
}

/* ── Quick add (no size/finish selection) ─────────────────── */
function quickAddToCart(productId) {
  const p = PRODUCTS.find(x => x.id === productId);
  if (!p) return;

  Cart.add({
    id: p.id,
    title: p.title,
    price: p.price,
    img: p.img,
    size: 'Small',
    finish: 'Matte'
  });

  showToast(`"${p.title}" added to cart!`);

  const btn = document.getElementById(`add-${productId}`);
  if (btn) {
    btn.classList.add('added');
    btn.textContent = '✓ Added';
    setTimeout(() => {
      btn.classList.remove('added');
      btn.textContent = '+ Add';
    }, 2000);
  }
}

/* ── Lightbox ─────────────────────────────────────────────── */
function openLightbox(productId) {
  const p = PRODUCTS.find(x => x.id === productId);
  if (!p) return;
  lightboxProduct = p;
  selectedSize   = 'Small';
  selectedFinish = 'Matte';

  document.getElementById('lightboxImg').src = p.img;
  document.getElementById('lightboxImg').alt = p.title;
  document.getElementById('lightboxCat').textContent = capitalize(p.category);
  document.getElementById('lightboxTitle').textContent = p.title;
  document.getElementById('lightboxDesc').textContent = p.desc;
  updateLightboxPrice();

  // Reset variant buttons
  document.querySelectorAll('#sizeVariants .variant-btn').forEach(btn => {
    btn.classList.toggle('selected', btn.dataset.size === 'Small');
  });
  document.querySelectorAll('#finishVariants .variant-btn').forEach(btn => {
    btn.classList.toggle('selected', btn.dataset.finish === 'Matte');
  });

  const lb = document.getElementById('lightbox');
  lb.classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeLightbox() {
  document.getElementById('lightbox').classList.remove('open');
  document.body.style.overflow = '';
}

function updateLightboxPrice() {
  if (!lightboxProduct) return;
  const add = SIZE_PRICES[selectedSize] || 0;
  document.getElementById('lightboxPrice').textContent = `$${lightboxProduct.price + add}`;
}

/* ── Lightbox events ──────────────────────────────────────── */
document.addEventListener('DOMContentLoaded', () => {
  const lb = document.getElementById('lightbox');
  if (!lb) return;

  document.getElementById('lightboxClose').addEventListener('click', closeLightbox);
  lb.addEventListener('click', e => { if (e.target === lb) closeLightbox(); });

  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') closeLightbox();
  });

  // Size variants
  document.querySelectorAll('#sizeVariants .variant-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      selectedSize = btn.dataset.size;
      document.querySelectorAll('#sizeVariants .variant-btn')
        .forEach(b => b.classList.toggle('selected', b === btn));
      updateLightboxPrice();
    });
  });

  // Finish variants
  document.querySelectorAll('#finishVariants .variant-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      selectedFinish = btn.dataset.finish;
      document.querySelectorAll('#finishVariants .variant-btn')
        .forEach(b => b.classList.toggle('selected', b === btn));
    });
  });

  // Add to cart from lightbox
  document.getElementById('lightboxAdd').addEventListener('click', () => {
    if (!lightboxProduct) return;
    const add = SIZE_PRICES[selectedSize] || 0;
    Cart.add({
      id: lightboxProduct.id,
      title: lightboxProduct.title,
      price: lightboxProduct.price + add,
      img: lightboxProduct.img,
      size: selectedSize,
      finish: selectedFinish
    });
    showToast(`"${lightboxProduct.title}" (${selectedSize}) added to cart!`);
    closeLightbox();
  });
});

/* ── Filter tabs ──────────────────────────────────────────── */
document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('.filter-tab').forEach(tab => {
    tab.addEventListener('click', () => {
      activeFilter = tab.dataset.filter;
      document.querySelectorAll('.filter-tab').forEach(t => {
        t.classList.toggle('active', t === tab);
        t.setAttribute('aria-selected', t === tab);
      });
      renderGrid();
    });
  });

  const sortSelect = document.getElementById('sortSelect');
  if (sortSelect) {
    sortSelect.addEventListener('change', () => {
      activeSort = sortSelect.value;
      renderGrid();
    });
  }

  renderGrid();
});

/* expose for onclick in HTML */
window.openLightbox     = openLightbox;
window.quickAddToCart   = quickAddToCart;
