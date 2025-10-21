import { cart, getCartItemCount, addToCart, removeFromCart, decreaseQuantity } from './cart.js';
import { products } from './data.js';

function renderOrderSummary(itemsTotal) {
    const shipping = 4.99; // Valor fijo para el ejemplo
    const subtotal = itemsTotal + shipping;
    const tax = subtotal * 0.10; // 10% de impuesto
    const finalTotal = subtotal + tax;
    
    const cartQuantity = getCartItemCount();

    document.querySelector('.summary-quantity').textContent = cartQuantity;
    document.querySelector('.items-total').textContent = itemsTotal.toFixed(2);
    document.querySelector('.shipping-total').textContent = shipping.toFixed(2);
    document.querySelector('.subtotal').textContent = subtotal.toFixed(2);
    document.querySelector('.tax-total').textContent = tax.toFixed(2);
    document.querySelector('.final-total').textContent = finalTotal.toFixed(2);
}

function updateHeaderQuantity() {
    const cartQuantity = getCartItemCount();
    document.querySelector('.cart-quantity').textContent = cartQuantity;
}

// --- EJECUCIÓN ---
function renderCheckoutPage() {
    let checkoutHTML = '';
    let itemsTotal = 0;

    cart.forEach(cartItem => {
        const product = products.find(p => p.id === cartItem.id);

        if (product) {
            const itemSubtotal = product.price * cartItem.quantity;
            itemsTotal += itemSubtotal;

            // --- HTML MODIFICADO AQUÍ ---
            checkoutHTML += `
                <div class="cart-item">
                    <img src="${product.image}" />
                    <div class="item-details">
                        <div class="item-name">${product.name}</div>
                        <div class="item-price">$${product.price.toFixed(2)}</div>
                        
                        <div class="item-quantity-controls">
                            <button class="quantity-btn decrease-btn" data-product-id="${product.id}">-</button>
                            <span class="item-quantity">Quantity: ${cartItem.quantity}</span>
                            <button class="quantity-btn increase-btn" data-product-id="${product.id}">+</button>
                            
                            <a href="#" class="delete-link" data-product-id="${product.id}">
                              Delete
                            </a>
                        </div>
                    </div>
                </div>
            `;
            // --- FIN DE LA MODIFICACIÓN ---
        }
    });

    document.querySelector('.order-items-container').innerHTML = checkoutHTML;
    
    // ¡NUEVO! Llamamos a la función para añadir los eventos
    addCartEventListeners();

    renderOrderSummary(itemsTotal);
    updateHeaderQuantity();
}

// NUEVA FUNCIÓN: Añade los "event listeners" a los botones del carrito
function addCartEventListeners() {
    
  // Eventos para los enlaces "Delete"
  document.querySelectorAll('.delete-link').forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault(); // Evita que el link '#' recargue la página
      const productId = Number(link.dataset.productId);
      
      removeFromCart(productId);
      renderCheckoutPage(); // ¡Volver a dibujar todo para actualizar!
    });
  });

  // Eventos para los botones de "Sumar" (+)
  document.querySelectorAll('.increase-btn').forEach(button => {
    button.addEventListener('click', () => {
      const productId = Number(button.dataset.productId);
      
      addToCart(productId); // Usamos la misma función de "Añadir al carrito"
      renderCheckoutPage(); // ¡Volver a dibujar todo!
    });
  });

  // Eventos para los botones de "Restar" (-)
  document.querySelectorAll('.decrease-btn').forEach(button => {
    button.addEventListener('click', () => {
      const productId = Number(button.dataset.productId);
      
      decreaseQuantity(productId);
      renderCheckoutPage(); // ¡Volver a dibujar todo!
    });
  });
}

// --- EJECUCIÓN ---
// ¡Esta línea faltaba!
renderCheckoutPage();