/* Atlas Roasters — Widget Test Site */

const products = {
  'ETH-001': { name: 'Yirgacheffe Natural',  origin: 'Ethiopia · Natural Process',  price: 24.00 },
  'COL-002': { name: 'Huila Honey Process',  origin: 'Colombia · Honey Process',    price: 22.00 },
  'GTM-003': { name: 'Antigua Washed',       origin: 'Guatemala · Washed Process',  price: 20.00 },
};

let currentProduct = products['COL-002'];
let qty = 1;

function selectProduct(sku, name, price) {
  currentProduct = products[sku];
  qty = 1;
  updateCheckout();
  document.getElementById('checkout').scrollIntoView({ behavior: 'smooth' });
  document.getElementById('qty-display').textContent = qty;
}

function changeQty(delta) {
  qty = Math.max(1, qty + delta);
  document.getElementById('qty-display').textContent = qty;
  updateTotal();
}

function updateCheckout() {
  document.getElementById('checkout-name').textContent    = currentProduct.name;
  document.getElementById('checkout-origin').textContent  = currentProduct.origin;
  updateTotal();
}

function updateTotal() {
  const total = (currentProduct.price * qty).toFixed(2);
  document.getElementById('checkout-total').textContent = `$${total}`;
}

/* Scroll-triggered fade-in */
const observer = new IntersectionObserver(
  (entries) => entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible'); }),
  { threshold: 0.15 }
);
document.querySelectorAll('.product-card, .stat, .about__text, .checkout__detail, .checkout__widget-zone')
  .forEach(el => { el.classList.add('fade-in'); observer.observe(el); });
