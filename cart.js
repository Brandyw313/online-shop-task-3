import { products } from "./products.js";

export const cart = [];

export function addToCart(productName) {
  const product = products.find(item => item.productName === productName);
  if (!product) {
    throw new Error("Product not found. Please choose another product.");
  }
  if (!product.inStock) {
    throw new Error(productName + " is out of stock.");
  }

  const existingItem = cart.find(item => item.productName === productName);
  if (existingItem) {
    if (existingItem.quantity >= product.stock) {
      throw new Error("No more units of this product are available.");
    }
    // UPDATE: increase quantity instead of adding a duplicate.
    existingItem.quantity += 1;
    return existingItem;
  }

  // CREATE: copy the product and give the new cart item a quantity of one.
  const newItem = { ...product, quantity: 1 };
  cart.push(newItem);
  return newItem;
}

// DELETE: remove the selected cart entry.
export function removeFromCart(productName) {
  const index = cart.findIndex(item => item.productName === productName);
  if (index !== -1) {
    cart.splice(index, 1);
  }
}

// READ: return a snapshot of the current cart.
export function viewCart() {
  return {
    items: cart.map(item => ({ ...item })),
    total: cart.reduce((sum, item) => sum + Math.round(item.price * 100) * item.quantity, 0) / 100
  };
}
