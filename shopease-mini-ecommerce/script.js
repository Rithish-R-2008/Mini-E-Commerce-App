// ShopEase: sample product data and cart state.
const products = [
  { id: 1, name: "Studio Headphones", category: "Tech", price: 2499, emoji: "🎧", color: "#e8e3f4", tag: "BESTSELLER" },
  { id: 2, name: "Everyday Backpack", category: "Lifestyle", price: 1899, emoji: "🎒", color: "#f1e4d4", tag: "POPULAR" },
  { id: 3, name: "Classic Wristwatch", category: "Accessories", price: 3299, emoji: "⌚", color: "#e2eee5", tag: "NEW" },
  { id: 4, name: "Wireless Speaker", category: "Tech", price: 1599, emoji: "🔊", color: "#e5edf2", tag: "" },
  { id: 5, name: "Travel Bottle", category: "Lifestyle", price: 599, emoji: "🧴", color: "#f3e9dc", tag: "" },
  { id: 6, name: "Minimal Sunglasses", category: "Accessories", price: 899, emoji: "🕶️", color: "#ece8d8", tag: "TRENDING" },
  { id: 7, name: "Desk Lamp", category: "Lifestyle", price: 1299, emoji: "💡", color: "#f4e6c8", tag: "" },
  { id: 8, name: "Smart Fitness Band", category: "Tech", price: 2199, emoji: "⌚", color: "#e6e5f1", tag: "" }
];

const cart = {};
const productGrid = document.getElementById("productGrid");
const cartCount = document.getElementById("cartCount");
const cartItems = document.getElementById("cartItems");
const cartTotal = document.getElementById("cartTotal");
const overlay = document.getElementById("overlay");
const cartDrawer = document.getElementById("cartDrawer");
const checkoutModal = document.getElementById("checkoutModal");

const formatPrice = amount => `₹${amount.toLocaleString("en-IN")}`;

function renderProducts(category = "All") {
  const visibleProducts = category === "All"
    ? products
    : products.filter(product => product.category === category);

  productGrid.innerHTML = visibleProducts.map(product => `
    <article class="product-card">
      <div class="product-visual" style="background:${product.color}">
        ${product.tag ? `<span class="product-tag">${product.tag}</span>` : ""}
        <span class="emoji" aria-hidden="true">${product.emoji}</span>
      </div>
      <div class="product-info">
        <span class="product-category">${product.category}</span>
        <h3>${product.name}</h3>
        <div class="product-bottom">
          <span class="price">${formatPrice(product.price)}</span>
          <button class="add-button" data-add="${product.id}" aria-label="Add ${product.name} to cart">+</button>
        </div>
      </div>
    </article>
  `).join("");
}

function getCartQuantity() {
  return Object.values(cart).reduce((sum, quantity) => sum + quantity, 0);
}

function getCartTotal() {
  return products.reduce((sum, product) => sum + product.price * (cart[product.id] || 0), 0);
}

function addToCart(id) {
  cart[id] = (cart[id] || 0) + 1;
  renderCart();
}

function changeQuantity(id, change) {
  cart[id] = (cart[id] || 0) + change;
  if (cart[id] <= 0) delete cart[id];
  renderCart();
}

function renderCart() {
  cartCount.textContent = getCartQuantity();
  const items = products.filter(product => cart[product.id]);

  if (items.length === 0) {
    cartItems.innerHTML = `<div class="empty-cart"><span>🛍️</span>Your cart is waiting for something nice.</div>`;
  } else {
    cartItems.innerHTML = items.map(product => `
      <div class="cart-line">
        <div class="cart-thumb" style="background:${product.color}">${product.emoji}</div>
        <div>
          <h4>${product.name}</h4>
          <small>${formatPrice(product.price)} each</small>
          <div class="quantity">
            <button data-quantity="${product.id}" data-change="-1" aria-label="Decrease ${product.name} quantity">−</button>
            <span>${cart[product.id]}</span>
            <button data-quantity="${product.id}" data-change="1" aria-label="Increase ${product.name} quantity">+</button>
          </div>
        </div>
        <span class="line-price">${formatPrice(product.price * cart[product.id])}</span>
      </div>
    `).join("");
  }
  cartTotal.textContent = formatPrice(getCartTotal());
}

function openCart() {
  overlay.classList.add("show");
  cartDrawer.classList.add("open");
  cartDrawer.setAttribute("aria-hidden", "false");
}
function closeCart() {
  overlay.classList.remove("show");
  cartDrawer.classList.remove("open");
  cartDrawer.setAttribute("aria-hidden", "true");
}
function openCheckout() {
  if (getCartQuantity() === 0) {
    alert("Your cart is empty. Add a product before checkout.");
    return;
  }
  const items = products.filter(product => cart[product.id]);
  document.getElementById("checkoutSummary").innerHTML = items.map(product => `
    <div class="summary-line">
      <span>${product.name} × ${cart[product.id]}</span>
      <span>${formatPrice(product.price * cart[product.id])}</span>
    </div>
  `).join("");
  document.getElementById("checkoutTotal").textContent = formatPrice(getCartTotal());
  closeCart();
  checkoutModal.classList.add("show");
  checkoutModal.setAttribute("aria-hidden", "false");
}
function closeCheckout() {
  checkoutModal.classList.remove("show");
  checkoutModal.setAttribute("aria-hidden", "true");
}

// Event delegation keeps dynamically rendered buttons working.
productGrid.addEventListener("click", event => {
  const button = event.target.closest("[data-add]");
  if (button) addToCart(Number(button.dataset.add));
});
cartItems.addEventListener("click", event => {
  const button = event.target.closest("[data-quantity]");
  if (button) changeQuantity(Number(button.dataset.quantity), Number(button.dataset.change));
});

document.querySelectorAll(".category").forEach(button => {
  button.addEventListener("click", () => {
    document.querySelector(".category.active")?.classList.remove("active");
    button.classList.add("active");
    renderProducts(button.dataset.category);
  });
});

document.getElementById("openCart").addEventListener("click", openCart);
document.getElementById("closeCart").addEventListener("click", closeCart);
document.getElementById("continueShopping").addEventListener("click", closeCart);
document.getElementById("checkoutButton").addEventListener("click", openCheckout);
document.getElementById("closeModal").addEventListener("click", closeCheckout);
document.getElementById("finishCheckout").addEventListener("click", closeCheckout);
overlay.addEventListener("click", closeCart);
checkoutModal.addEventListener("click", event => {
  if (event.target === checkoutModal) closeCheckout();
});
document.addEventListener("keydown", event => {
  if (event.key === "Escape") {
    closeCart();
    closeCheckout();
  }
});

renderProducts();
renderCart();
