import { products } from "./products.js";
import { addToCart, viewCart } from "./cart.js";
const grid = document.getElementById("product-grid");
const errorMessage = document.getElementById("error-message");
const money = amount => `$${amount.toFixed(2)}`;
function updateCart() {
  const { items, total } = viewCart();
  document.getElementById("cart-count").textContent = items.length;
  const list = document.getElementById("cart-items");
  list.replaceChildren();
  items.forEach(item => {
    const li = document.createElement("li");
    li.textContent = `${item.productName} — ${money(item.price)}`;
    list.append(li);
  });
  document.getElementById("cart-total").textContent = `Total: ${money(total)}`;
}
function renderProducts(items) {
  grid.replaceChildren();
  items.forEach(({ productName, price, category, inStock }) => {
    const card = document.createElement("article");
    card.className = "product";
    const name = document.createElement("h2");
    name.textContent = productName;
    const details = document.createElement("p");
    details.textContent = `${category} | ${money(price)}`;
    const stock = document.createElement("p");
    stock.className = "stock";
    stock.textContent = inStock ? "In stock" : "Out of stock";
    const button = document.createElement("button");
    button.textContent = "Add to Cart";
    button.addEventListener("click", () => {
      button.disabled = true;
      errorMessage.textContent = "";
      try {
        addToCart(productName);
      } catch (error) {
        errorMessage.textContent = error.message;
      } finally {
        button.disabled = false;
        updateCart();
      }
    });
    card.append(name, details, stock, button);
    grid.append(card);
  });
}
function filterByCategory(category) {
  return category === "All" ? products : products.filter(product => product.category === category);
}
document.querySelectorAll("#filters button").forEach(button => {
  button.addEventListener("click", () => {
    errorMessage.textContent = "";
    renderProducts(filterByCategory(button.dataset.category));
  });
});
renderProducts(products);
updateCart();
