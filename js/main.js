// Importamos los datos y las funciones que necesitamos
import { products } from './data.js';
import { addToCart, getCartItemCount } from './cart.js';

// Función para mostrar los productos en la página
function renderProducts() {
  let productsHTML = '';

  products.forEach(product => {
    productsHTML += `
      <div class="product-container">
        <img class="product-image" src="${product.image}">
        <div class="product-name">${product.name}</div>
        <div class="product-price">$${product.price.toFixed(2)}</div>
        <button class="add-to-cart-button" data-product-id="${product.id}">
          Add to Cart
        </button>
      </div>
    `;
  });

  document.querySelector('.products-grid').innerHTML = productsHTML;
}

// Función para actualizar el contador del carrito en el header
function updateCartQuantity() {
    const cartQuantity = getCartItemCount();
    document.querySelector('.cart-quantity').textContent = cartQuantity;
}


// --- EVENTOS ---
// 1. Renderizar productos al cargar la página
renderProducts();
// 2. Actualizar el contador del header al cargar
updateCartQuantity();

// 3. Añadir evento a los botones "Add to Cart"
document.querySelectorAll('.add-to-cart-button').forEach(button => {
  button.addEventListener('click', () => {
    const productId = Number(button.dataset.productId);
    addToCart(productId);
    updateCartQuantity(); // Actualizamos el contador visualmente
    alert('Producto añadido al carrito!');
  });
});