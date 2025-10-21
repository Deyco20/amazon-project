// Inicializamos el carrito. Intentamos cargarlo desde localStorage.
// Si no hay nada, empieza como un arreglo vacío.
let cart = JSON.parse(localStorage.getItem('cart')) || [];

// Función para guardar el carrito en localStorage
function saveCart() {
  localStorage.setItem('cart', JSON.stringify(cart));
}

// Función para agregar un producto al carrito
export function addToCart(productId) {
  // Verificamos si el producto ya está en el carrito
  const existingItem = cart.find(item => item.id === productId);

  if (existingItem) {
    // Si ya existe, solo aumentamos la cantidad
    existingItem.quantity += 1;
  } else {
    // Si es nuevo, lo agregamos con cantidad 1
    cart.push({
      id: productId,
      quantity: 1
    });
  }
  
  // Guardamos los cambios en localStorage
  saveCart();
}

// Función para obtener el número total de artículos en el carrito
export function getCartItemCount() {
    let totalCount = 0;
    cart.forEach(item => {
        totalCount += item.quantity;
    });
    return totalCount;
}

// NUEVA FUNCIÓN: Eliminar un producto completamente
export function removeFromCart(productId) {
  // Filtramos el carrito, creando uno nuevo solo con los items que NO
  // tengan el productId que queremos eliminar.
  cart = cart.filter(item => item.id !== productId);
  saveCart(); // Guardamos el nuevo estado del carrito
}

// NUEVA FUNCIÓN: Disminuir la cantidad (o eliminar si llega a 0)
export function decreaseQuantity(productId) {
  const item = cart.find(item => item.id === productId);

  if (item) {
    if (item.quantity > 1) {
      // Si la cantidad es mayor a 1, solo restamos
      item.quantity -= 1;
    } else {
      // Si la cantidad es 1, llamamos a la función de eliminar
      removeFromCart(productId);
    }
    saveCart(); // Guardamos los cambios
  }
}

// Exportamos el carrito para usarlo en otras partes
export { cart };