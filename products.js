// Live inventory is empty until the API request completes.
export let products = [];

// Fetch the JSON data and convert its fields to the shop's product format.
async function fetchProducts() {
  try {
    const response = await fetch("https://dummyjson.com/products");
    if (!response.ok) {
      throw new Error("HTTP status: " + response.status);
    }
    const data = await response.json();
    if (!Array.isArray(data.products)) {
      throw new Error("Invalid product data");
    }
    return data.products.map(product => ({
      productName: product.title,
      price: product.price,
      category: product.category,
      stock: product.stock,
      inStock: product.stock > 0,
      thumbnail: product.thumbnail
    }));
  } catch (error) {
    // Convert network, HTTP, and parsing errors into a friendly error.
    throw new Error("Unable to load products. Please check your connection and try again.", { cause: error });
  }
}

// Catch the friendly error and return an empty array so the app can continue.
export async function loadProducts(showError = () => {}) {
  try {
    products = await fetchProducts();
    return products;
  } catch (error) {
    products = [];
    showError(error.message);
    return products;
  }
}
