import { products } from "./products.js";
export const cart = [];
export function addToCart(productName) {
  const product = products.find(item => item.productName === productName);
  if (!product) {
    throw new Error("Product not found. Please choose another product.");
  }
  if (!product.inStock) {
    throw new Error(`${productName} is out of stock. Please choose another product.`);
  }
  cart.push(product);
  return product;
}
export function viewCart() {
  return { items: [...cart], total: cart.reduce((sum, item) => sum + item.price, 0) };
}
