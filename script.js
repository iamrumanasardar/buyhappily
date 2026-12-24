const products = [
  { id: 1, name: "Sunday Mug", category: "Home", detail: "Speckled stoneware", price: 24, bg: "#ddd7c4", color: "#d8aa78", kind: "mug" },
  { id: 2, name: "Garden Tote", category: "Accessories", detail: "Organic cotton", price: 38, bg: "#c9d0bd", color: "#6d7d61", kind: "tote" },
  { id: 3, name: "Cozy Candle", category: "Lifestyle", detail: "Fig & cedar, 40 hr", price: 32, bg: "#e7c1b8", color: "#b66e61", kind: "candle" },
  { id: 4, name: "Pocket Journal", category: "Lifestyle", detail: "Linen-bound pages", price: 18, bg: "#c9c0a9", color: "#6d7557", kind: "book" },
  { id: 5, name: "Daybreak Vase", category: "Home", detail: "Hand-glazed ceramic", price: 46, bg: "#eadfca", color: "#df9278", kind: "mug" },
  { id: 6, name: "Little Market Bag", category: "Accessories", detail: "Recycled canvas", price: 42, bg: "#d8cfb2", color: "#a58e58", kind: "bag" },
  { id: 7, name: "Soft Morning Candle", category: "Lifestyle", detail: "Vanilla & oat, 40 hr", price: 34, bg: "#d7dabb", color: "#f1c85b", kind: "candle" },
  { id: 8, name: "Notes Journal", category: "Lifestyle", detail: "Recycled paper", price: 20, bg: "#c8bbb2", color: "#9a6c63", kind: "book" }
];

let cart = [];
let activeCategory = "All";

const productGrid = document.getElementById("productGrid");
const cartCount = document.getElementById("cartCount");
const cartItems = document.getElementById("cartItems");
const cartSubtotal = document.getElementById("cartSubtotal");
const cartDrawer = document.getElementById("cartDrawer");
const overlay = document.getElementById("overlay");
const searchRow = document.getElementById("searchRow");
const searchInput = document.getElementById("searchInput");

function renderProducts() {
  const search = searchInput.value.trim().toLowerCase();
  const filtered = products.filter((product) => {
    const matchesCategory = activeCategory === "All" || activeCategory === "New" || product.category === activeCategory;
    const matchesSearch = !search || `${product.name} ${product.detail} ${product.category}`.toLowerCase().includes(search);
    return matchesCategory && matchesSearch;
  });

  productGrid.innerHTML = filtered.length ? filtered.map((product) => `
    <article class="product-card">
      <div class="product-image" data-kind="${product.kind}" style="--product-bg:${product.bg};--product-color:${product.color}">
        <div class="shape"></div>
        <button class="add-button" data-id="${product.id}" aria-label="Add ${product.name} to cart">Add to cart</button>
      </div>
      <div class="product-info">
        <div>
          <h3>${product.name}</h3>
          <p>${product.detail}</p>
        </div>
        <strong>$${product.price}</strong>
      </div>
    </article>
  `).join("") : '<p class="cart-empty">No products found.</p>';
}

function renderCart() {
  cartCount.textContent = cart.length;
  if (!cart.length) {
    cartItems.innerHTML = '<p class="cart-empty">Your cart is currently empty.</p>';
  } else {
    cartItems.innerHTML = cart.map((item) => `
      <div class="cart-item" style="--item-bg:${item.bg};--item-color:${item.color}">
        <div class="cart-item-swatch"><span></span></div>
        <div>
          <h3>${item.name}</h3>
          <p>$${item.price}</p>
        </div>
        <button class="remove-button" data-id="${item.id}">Remove</button>
      </div>
    `).join("");
  }
  cartSubtotal.textContent = `$${cart.reduce((total, item) => total + item.price, 0).toFixed(2)}`;
}

function openCart() {
  cartDrawer.classList.add("open");
  cartDrawer.setAttribute("aria-hidden", "false");
  overlay.classList.add("visible");
}

function closeCart() {
  cartDrawer.classList.remove("open");
  cartDrawer.setAttribute("aria-hidden", "true");
  overlay.classList.remove("visible");
}

productGrid.addEventListener("click", (event) => {
  const button = event.target.closest(".add-button");
  if (!button) return;
  const product = products.find((item) => item.id === Number(button.dataset.id));
  cart.push(product);
  renderCart();
  openCart();
});

cartItems.addEventListener("click", (event) => {
  const button = event.target.closest(".remove-button");
  if (!button) return;
  cart = cart.filter((item) => item.id !== Number(button.dataset.id));
  renderCart();
});

document.getElementById("filters").addEventListener("click", (event) => {
  const button = event.target.closest(".filter");
  if (!button) return;
  activeCategory = button.dataset.category;
  document.querySelectorAll(".filter").forEach((filter) => filter.classList.toggle("active", filter === button));
  renderProducts();
});

document.querySelectorAll(".nav-link").forEach((button) => {
  button.addEventListener("click", () => {
    activeCategory = button.dataset.category === "New" ? "All" : button.dataset.category;
    document.querySelectorAll(".nav-link").forEach((link) => link.classList.toggle("active", link === button));
    document.querySelectorAll(".filter").forEach((filter) => filter.classList.toggle("active", filter.dataset.category === activeCategory));
    renderProducts();
    document.getElementById("shop").scrollIntoView();
  });
});

document.getElementById("shopButton").addEventListener("click", () => document.getElementById("shop").scrollIntoView());
document.getElementById("cartButton").addEventListener("click", openCart);
document.getElementById("closeCart").addEventListener("click", closeCart);
overlay.addEventListener("click", closeCart);
document.getElementById("searchButton").addEventListener("click", () => {
  searchRow.hidden = !searchRow.hidden;
  if (!searchRow.hidden) searchInput.focus();
});
searchInput.addEventListener("input", renderProducts);

document.getElementById("newsletterForm").addEventListener("submit", (event) => {
  event.preventDefault();
  const email = document.getElementById("emailInput");
  document.getElementById("formMessage").textContent = `You're on the list, ${email.value}!`;
  email.value = "";
});

renderProducts();
renderCart();
