import { products, loadProducts } from "./products.js";
import { addToCart, removeFromCart, viewCart } from "./cart.js";

const grid = document.getElementById("product-grid");
const filters = document.getElementById("filters");
const errorMessage = document.getElementById("error-message");
const status = document.getElementById("product-status");
const money = amount => "$" + amount.toFixed(2);

function showError(message) {
  errorMessage.textContent = message;
}

function updateCart() {
  const { items } = viewCart();
  const list = document.getElementById("cart-items");
  list.replaceChildren();
  document.getElementById("cart-count").textContent =
    items.reduce((count, item) => count + item.quantity, 0);

  items.forEach(item => {
    const li = document.createElement("li");
    const details = document.createElement("span");
    details.textContent = item.productName + " — " + money(item.price) +
      " × " + item.quantity + " = " + money(item.price * item.quantity);

    const remove = document.createElement("button");
    remove.textContent = "Remove";
    remove.setAttribute("aria-label", "Remove " + item.productName);
    // Selecting the button with a mouse or keyboard triggers a click.
    remove.addEventListener("click", () => {
      showError("");
      removeFromCart(item.productName);
      updateCart();
    });
    li.append(details, remove);
    list.append(li);
  });

  if (items.length === 0) {
    const empty = document.createElement("li");
    empty.textContent = "Your cart is empty.";
    list.append(empty);
  }

  // Calculate the running total after rendering all cart items.
  const total = items.reduce((sum, item) =>
    sum + Math.round(item.price * 100) * item.quantity, 0) / 100;
  document.getElementById("cart-total").textContent = "Total: " + money(total);
}

function renderProducts(items = products) {
  grid.replaceChildren();
  items.forEach(({ productName, price, category, inStock, thumbnail }) => {
    const card = document.createElement("article");
    card.className = "product";

    const image = document.createElement("img");
    image.src = thumbnail;
    image.alt = productName;
    image.loading = "lazy";
    const name = document.createElement("h2");
    name.textContent = productName;
    const details = document.createElement("p");
    details.textContent = category + " | " + money(price);
    const stock = document.createElement("p");
    stock.className = "stock";
    stock.textContent = inStock ? "In stock" : "Out of stock";
    const button = document.createElement("button");
    button.textContent = "Add to Cart";
    button.setAttribute("aria-label", "Add " + productName + " to cart");

    button.addEventListener("click", () => {
      button.disabled = true;
      showError("");
      try {
        addToCart(productName);
      } catch (error) {
        showError(error.message);
      } finally {
        button.disabled = false;
        updateCart();
      }
    });
    card.append(image, name, details, stock, button);
    grid.append(card);
  });
}

function filterByCategory(category) {
  return category === "All" ? products :
    products.filter(product => product.category === category);
}

function renderFilters() {
  filters.replaceChildren();
  const categories = ["All", ...new Set(products.map(product => product.category))];
  categories.forEach(category => {
    const button = document.createElement("button");
    button.textContent = category === "All" ? "All" : category.replaceAll("-", " ");
    button.setAttribute("aria-pressed", String(category === "All"));
    button.addEventListener("click", () => {
      filters.querySelectorAll("button").forEach(item =>
        item.setAttribute("aria-pressed", String(item === button)));
      renderProducts(filterByCategory(category));
    });
    filters.append(button);
  });
}

async function initializeShop() {
  status.textContent = "Loading products...";
  showError("");
  updateCart();
  // Wait for the API data before generating product cards and filters.
  await loadProducts(showError);
  renderFilters();
  renderProducts();
  status.textContent = products.length ?
    products.length + " products loaded from DummyJSON." : "No products available.";
}

initializeShop();
