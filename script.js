/* ═══════════════════════════════════════════════
   GLOBAL BOTANIQUE — JavaScript
═══════════════════════════════════════════════ */

'use strict';

/* ─── Catalogue Produits ─── */
const products = [
  {
    id: 1,
    name: 'Moringa en Poudre',
    category: 'poudres',
    categoryLabel: 'Poudre',
    price: 14.90,
    unit: '100g',
    emoji: '🌿',
    bg: 'linear-gradient(135deg,#e8f5e9,#c8e6c9)',
    badge: 'Best-seller',
    desc: 'Riche en vitamines et minéraux. Idéale dans les smoothies et plats.',
  },
  {
    id: 2,
    name: 'Fleurs d\'Hibiscus Séchées',
    category: 'seches',
    categoryLabel: 'Plante Séchée',
    price: 9.90,
    unit: '50g',
    emoji: '🌺',
    bg: 'linear-gradient(135deg,#fce4ec,#f8bbd0)',
    badge: null,
    desc: 'Couleur rubis intense. Parfaite pour tisanes, thés glacés et cocktails.',
  },
  {
    id: 3,
    name: 'Gingembre en Poudre',
    category: 'poudres',
    categoryLabel: 'Poudre',
    price: 8.50,
    unit: '100g',
    emoji: '🫚',
    bg: 'linear-gradient(135deg,#fff8e1,#ffecb3)',
    badge: null,
    desc: 'Piquant et réchauffant. Incontournable en cuisine asiatique et boissons.',
  },
  {
    id: 4,
    name: 'Curcuma en Poudre',
    category: 'poudres',
    categoryLabel: 'Poudre',
    price: 7.90,
    unit: '100g',
    emoji: '🌕',
    bg: 'linear-gradient(135deg,#fff9c4,#fff176)',
    badge: 'Nouveau',
    desc: 'Épice dorée aux puissantes propriétés anti-inflammatoires naturelles.',
  },
  {
    id: 5,
    name: 'Camomille Séchée',
    category: 'infusions',
    categoryLabel: 'Infusion',
    price: 8.90,
    unit: '30g',
    emoji: '🌼',
    bg: 'linear-gradient(135deg,#fffde7,#fff9c4)',
    badge: null,
    desc: 'Fleurs délicates pour infusions apaisantes. Idéale avant de dormir.',
  },
  {
    id: 6,
    name: 'Poudre de Baobab',
    category: 'poudres',
    categoryLabel: 'Poudre',
    price: 16.90,
    unit: '150g',
    emoji: '🌳',
    bg: 'linear-gradient(135deg,#efebe9,#d7ccc8)',
    badge: 'Premium',
    desc: 'Fruit du "pain de singe". Naturellement riche en vitamine C et fibres.',
  },
  {
    id: 7,
    name: 'Menthe Poivrée Séchée',
    category: 'infusions',
    categoryLabel: 'Infusion',
    price: 6.90,
    unit: '25g',
    emoji: '🌱',
    bg: 'linear-gradient(135deg,#e8f5e9,#a5d6a7)',
    badge: null,
    desc: 'Fraîche et digestive. Préparez des thés à la menthe comme au Maroc.',
  },
  {
    id: 8,
    name: 'Ashwagandha Poudre',
    category: 'poudres',
    categoryLabel: 'Poudre',
    price: 19.90,
    unit: '100g',
    emoji: '🌾',
    bg: 'linear-gradient(135deg,#fff3e0,#ffe0b2)',
    badge: 'Premium',
    desc: 'Adaptogène ayurvédique pour réduire le stress et renforcer la vitalité.',
  },
];

/* ─── État Panier ─── */
let cart = JSON.parse(localStorage.getItem('gb_cart') || '[]');

/* ─── Utilitaires ─── */
const $ = (sel) => document.querySelector(sel);
const $$ = (sel) => document.querySelectorAll(sel);

const formatPrice = (p) =>
  p.toFixed(2).replace('.', ',') + ' €';

const saveCart = () =>
  localStorage.setItem('gb_cart', JSON.stringify(cart));

/* ─── Toast ─── */
function showToast(msg) {
  let toast = $('.toast');
  if (!toast) {
    toast = document.createElement('div');
    toast.className = 'toast';
    document.body.appendChild(toast);
  }
  toast.innerHTML = `<i class="fas fa-check-circle"></i> ${msg}`;
  toast.classList.add('show');
  clearTimeout(toast._timer);
  toast._timer = setTimeout(() => toast.classList.remove('show'), 3000);
}

/* ═══════════════════════════════════════════════
   RENDER PRODUCTS
═══════════════════════════════════════════════ */
function renderProducts(filter = 'tous') {
  const grid = $('#productsGrid');
  const filtered = filter === 'tous' ? products : products.filter(p => p.category === filter);

  grid.innerHTML = filtered.map(p => `
    <div class="product-card" data-id="${p.id}" data-category="${p.category}">
      <div class="product-img" style="background:${p.bg}">
        <div class="product-img-inner">${p.emoji}</div>
        ${p.badge ? `<span class="product-badge">${p.badge}</span>` : ''}
      </div>
      <div class="product-info">
        <div class="product-category">${p.categoryLabel}</div>
        <h3 class="product-name">${p.name}</h3>
        <p class="product-desc">${p.desc}</p>
        <div class="product-footer">
          <div class="product-price">
            ${formatPrice(p.price)}
            <span>/ ${p.unit}</span>
          </div>
          <button class="add-to-cart-btn" data-id="${p.id}" aria-label="Ajouter au panier">
            <i class="fas fa-plus"></i>
          </button>
        </div>
      </div>
    </div>
  `).join('');

  /* Bind add-to-cart buttons */
  $$('.add-to-cart-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      addToCart(parseInt(btn.dataset.id));
    });
  });
}

/* ═══════════════════════════════════════════════
   CART LOGIC
═══════════════════════════════════════════════ */
function addToCart(productId) {
  const product = products.find(p => p.id === productId);
  if (!product) return;
  const existing = cart.find(i => i.id === productId);
  if (existing) {
    existing.qty++;
  } else {
    cart.push({ id: product.id, qty: 1 });
  }
  saveCart();
  updateCartUI();
  showToast(`${product.name} ajouté au panier`);
  animateCartBtn();
}

function removeFromCart(productId) {
  cart = cart.filter(i => i.id !== productId);
  saveCart();
  updateCartUI();
}

function changeQty(productId, delta) {
  const item = cart.find(i => i.id === productId);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) removeFromCart(productId);
  else { saveCart(); updateCartUI(); }
}

function getTotal() {
  return cart.reduce((sum, item) => {
    const p = products.find(p => p.id === item.id);
    return sum + (p ? p.price * item.qty : 0);
  }, 0);
}

function getCartCount() {
  return cart.reduce((sum, i) => sum + i.qty, 0);
}

function animateCartBtn() {
  const btn = $('#cartBtn');
  btn.classList.add('bounce-anim');
  setTimeout(() => btn.classList.remove('bounce-anim'), 400);
}

function updateCartUI() {
  const count = getCartCount();
  const total = getTotal();

  /* Badge */
  $('#cartCount').textContent = count;
  $('#cartCount').style.display = count > 0 ? 'flex' : 'none';

  /* Total */
  $('#cartTotal').textContent = formatPrice(total);

  /* Items list */
  const itemsEl = $('#cartItems');
  const emptyEl = $('#cartEmpty');
  const footerEl = $('#cartFooter');

  if (cart.length === 0) {
    emptyEl.style.display = 'flex';
    footerEl.style.display = 'none';
    itemsEl.innerHTML = '';
    itemsEl.appendChild(emptyEl);
    return;
  }

  emptyEl.style.display = 'none';
  footerEl.style.display = 'block';

  const itemsHTML = cart.map(item => {
    const p = products.find(p => p.id === item.id);
    if (!p) return '';
    return `
      <div class="cart-item" data-id="${p.id}">
        <div class="cart-item-icon" style="background:${p.bg}">${p.emoji}</div>
        <div class="cart-item-info">
          <div class="cart-item-name">${p.name}</div>
          <div class="cart-item-price">${formatPrice(p.price)} / ${p.unit}</div>
        </div>
        <div class="cart-item-actions">
          <button class="qty-btn" data-id="${p.id}" data-delta="-1">−</button>
          <span class="cart-item-qty">${item.qty}</span>
          <button class="qty-btn" data-id="${p.id}" data-delta="1">+</button>
          <button class="remove-item" data-id="${p.id}" aria-label="Supprimer"><i class="fas fa-trash-alt"></i></button>
        </div>
      </div>
    `;
  }).join('');

  itemsEl.innerHTML = itemsHTML;

  /* Bind qty & remove buttons */
  $$('.qty-btn').forEach(btn => {
    btn.addEventListener('click', () =>
      changeQty(parseInt(btn.dataset.id), parseInt(btn.dataset.delta))
    );
  });
  $$('.remove-item').forEach(btn => {
    btn.addEventListener('click', () => removeFromCart(parseInt(btn.dataset.id)));
  });
}

/* ═══════════════════════════════════════════════
   CART SIDEBAR OPEN / CLOSE
═══════════════════════════════════════════════ */
function openCart() {
  $('#cartSidebar').classList.add('open');
  $('#cartOverlay').classList.add('active');
  document.body.style.overflow = 'hidden';
}

function closeCart() {
  $('#cartSidebar').classList.remove('open');
  $('#cartOverlay').classList.remove('active');
  document.body.style.overflow = '';
}

$('#cartBtn').addEventListener('click', openCart);
$('#cartClose').addEventListener('click', closeCart);
$('#cartOverlay').addEventListener('click', closeCart);
$('#continueShopping').addEventListener('click', () => {
  closeCart();
  document.querySelector('#boutique').scrollIntoView({ behavior: 'smooth' });
});

/* ═══════════════════════════════════════════════
   PAYPAL CHECKOUT MODAL
═══════════════════════════════════════════════ */
let paypalRendered = false;

function openCheckout() {
  if (cart.length === 0) return;

  const total = getTotal();
  const overlay = $('#modalOverlay');
  const summaryEl = $('#modalOrderSummary');
  $('#modalTotal').textContent = 'Total : ' + formatPrice(total);

  /* Order summary */
  summaryEl.innerHTML = cart.map(item => {
    const p = products.find(p => p.id === item.id);
    if (!p) return '';
    return `<div class="modal-order-item">
      <span>${p.emoji} ${p.name} × ${item.qty}</span>
      <span>${formatPrice(p.price * item.qty)}</span>
    </div>`;
  }).join('');

  overlay.classList.add('active');
  document.body.style.overflow = 'hidden';
  closeCart();

  /* Render PayPal buttons (only once) */
  if (!paypalRendered && window.paypal) {
    paypalRendered = true;
    paypal.Buttons({
      style: {
        layout: 'vertical',
        color:  'blue',
        shape:  'pill',
        label:  'pay',
      },
      createOrder: (data, actions) => {
        return actions.order.create({
          purchase_units: [{
            description: 'Global Botanique — Commande en ligne',
            amount: {
              currency_code: 'EUR',
              value: getTotal().toFixed(2),
              breakdown: {
                item_total: {
                  currency_code: 'EUR',
                  value: getTotal().toFixed(2),
                }
              }
            },
            items: cart.map(item => {
              const p = products.find(p => p.id === item.id);
              return {
                name: p.name,
                unit_amount: { currency_code: 'EUR', value: p.price.toFixed(2) },
                quantity: String(item.qty),
              };
            })
          }]
        });
      },
      onApprove: (data, actions) => {
        return actions.order.capture().then((details) => {
          closeCheckout();
          cart = [];
          saveCart();
          updateCartUI();
          showSuccess();
        });
      },
      onError: (err) => {
        console.error('PayPal error:', err);
        alert('Une erreur est survenue avec PayPal. Veuillez réessayer.');
      },
      onCancel: () => {
        /* user cancelled — do nothing */
      }
    }).render('#paypal-button-container');
  } else if (!window.paypal) {
    $('#paypal-button-container').innerHTML = `
      <div style="text-align:center;padding:20px;color:#e74c3c;font-weight:bold;">
        <i class="fas fa-exclamation-triangle"></i>
        PayPal n'est pas disponible. Vérifiez votre connexion internet ou configurez votre Client ID PayPal.
      </div>`;
  }
}

function closeCheckout() {
  $('#modalOverlay').classList.remove('active');
  document.body.style.overflow = '';
}

function showSuccess() {
  $('#successOverlay').classList.add('active');
}

$('#checkoutBtn').addEventListener('click', openCheckout);
$('#modalClose').addEventListener('click', closeCheckout);
$('#modalOverlay').addEventListener('click', (e) => {
  if (e.target === $('#modalOverlay')) closeCheckout();
});
$('#successClose').addEventListener('click', () => {
  $('#successOverlay').classList.remove('active');
  document.body.style.overflow = '';
});

/* ═══════════════════════════════════════════════
   HEADER SCROLL
═══════════════════════════════════════════════ */
window.addEventListener('scroll', () => {
  const header = $('#header');
  if (window.scrollY > 60) {
    header.classList.add('scrolled');
  } else {
    header.classList.remove('scrolled');
  }
});

/* ═══════════════════════════════════════════════
   BURGER MENU
═══════════════════════════════════════════════ */
const burger = $('#burger');
const navLinks = $('#navLinks');

burger.addEventListener('click', () => {
  navLinks.classList.toggle('open');
});

navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => navLinks.classList.remove('open'));
});

/* ═══════════════════════════════════════════════
   FILTER BUTTONS
═══════════════════════════════════════════════ */
$$('.filter-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    $$('.filter-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    renderProducts(btn.dataset.filter);
  });
});

/* ═══════════════════════════════════════════════
   CONTACT FORM
═══════════════════════════════════════════════ */
$('#contactForm').addEventListener('submit', (e) => {
  e.preventDefault();
  const successEl = $('#formSuccess');
  successEl.style.display = 'flex';
  e.target.reset();
  setTimeout(() => (successEl.style.display = 'none'), 5000);
});

/* ═══════════════════════════════════════════════
   SCROLL REVEAL (intersection observer)
═══════════════════════════════════════════════ */
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.style.opacity = '1';
        e.target.style.transform = 'translateY(0)';
        observer.unobserve(e.target);
      }
    });
  },
  { threshold: 0.1 }
);

document.querySelectorAll('.feature-card, .temo-card').forEach(el => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(24px)';
  el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
  observer.observe(el);
});

/* ═══════════════════════════════════════════════
   CART BOUNCE ANIMATION CSS (injected)
═══════════════════════════════════════════════ */
const style = document.createElement('style');
style.textContent = `
  @keyframes cartBounce {
    0%,100% { transform: scale(1); }
    40% { transform: scale(1.25); }
    60% { transform: scale(0.95); }
  }
  .bounce-anim { animation: cartBounce 0.4s ease; }
`;
document.head.appendChild(style);

/* ─── Init ─── */
renderProducts();
updateCartUI();
