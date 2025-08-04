// Toast notification
function showToast(message) {
  const toast = document.createElement('div');
  toast.textContent = message;
  toast.style.position = 'fixed';
  toast.style.bottom = '20px';
  toast.style.left = '50%';
  toast.style.transform = 'translateX(-50%)';
  toast.style.background = '#28a745';
  toast.style.color = 'white';
  toast.style.padding = '12px 20px';
  toast.style.borderRadius = '8px';
  toast.style.boxShadow = '0 4px 8px rgba(0,0,0,0.2)';
  toast.style.zIndex = 9999;
  document.body.appendChild(toast);
  setTimeout(() => toast.remove(), 3000);
}

// Add product to cart
function addToCart(name, price) {
  let cart = JSON.parse(localStorage.getItem("cartItems") || "[]");
  cart.push({ name, price });
  localStorage.setItem("cartItems", JSON.stringify(cart));
  showToast(`${name} added to your cart!`);
}

// Calculate total price from cart
function calculateCartTotal() {
  const cart = JSON.parse(localStorage.getItem("cartItems") || "[]");
  return cart.reduce((total, item) => total + item.price, 0);
}

// Checkout function (used in cart.html)
function checkout() {
  const cart = JSON.parse(localStorage.getItem("cartItems") || "[]");
  if (cart.length === 0) {
    alert('Your cart is empty.');
    return;
  }

  const username = localStorage.getItem('loggedInUser');
  if (!username) {
    alert('Please log in to complete purchase.');
    window.location.href = 'profile.html';
    return;
  }

  const existingOrders = JSON.parse(localStorage.getItem('orders_' + username) || '[]');
  const newOrders = cart.map(item => item.name + ' - $' + item.price);
  const allOrders = existingOrders.concat(newOrders);
  localStorage.setItem('orders_' + username, JSON.stringify(allOrders));
  localStorage.removeItem('cartItems');
  alert('Purchase successful!');
  window.location.href = 'profile.html';
}