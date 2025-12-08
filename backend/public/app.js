const API_BASE = '/api';

let menuItems = [];
let cart = [];
let currentItem = null;
let currentQuantity = 1;

document.addEventListener('DOMContentLoaded', () => {
  loadMenu();
  setupEventListeners();
});

async function loadMenu() {
  try {
    const response = await fetch(`${API_BASE}/menu`);
    menuItems = await response.json();
    renderMenu(menuItems);
  } catch (error) {
    console.error('Error loading menu:', error);
    document.getElementById('menuGrid').innerHTML = '<p class="no-items">Failed to load menu. Please refresh.</p>';
  }
}

function setupEventListeners() {
  document.querySelectorAll('.category-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.category-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      filterByCategory(btn.dataset.category);
    });
  });

  document.getElementById('closeModal').addEventListener('click', closeItemModal);
  document.getElementById('closeOrderModal').addEventListener('click', closeOrderModal);
  document.getElementById('closeOrderBtn').addEventListener('click', closeOrderModal);

  document.getElementById('qtyMinus').addEventListener('click', () => {
    if (currentQuantity > 1) {
      currentQuantity--;
      document.getElementById('itemQuantity').textContent = currentQuantity;
    }
  });

  document.getElementById('qtyPlus').addEventListener('click', () => {
    currentQuantity++;
    document.getElementById('itemQuantity').textContent = currentQuantity;
  });

  document.getElementById('addToCartBtn').addEventListener('click', addToCart);
  document.getElementById('placeOrderBtn').addEventListener('click', placeOrder);

  document.getElementById('itemModal').addEventListener('click', (e) => {
    if (e.target.id === 'itemModal') closeItemModal();
  });

  document.getElementById('orderModal').addEventListener('click', (e) => {
    if (e.target.id === 'orderModal') closeOrderModal();
  });
}

function filterByCategory(category) {
  if (category === 'all') {
    renderMenu(menuItems);
  } else {
    const filtered = menuItems.filter(item => 
      item.category.toLowerCase().includes(category.toLowerCase())
    );
    renderMenu(filtered);
  }
}

function renderMenu(items) {
  const grid = document.getElementById('menuGrid');
  
  if (items.length === 0) {
    grid.innerHTML = '<p class="no-items">No items found in this category.</p>';
    return;
  }

  grid.innerHTML = items.map(item => `
    <div class="menu-item" onclick="openItemModal(${item.id})">
      <h3>${item.name}</h3>
      <p>${item.description || item.category}</p>
      <div class="item-badges">
        <span class="carb-badge ${getCarbClass(parseFloat(item.carbServings))}">${item.carbServings} carb servings</span>
        ${item.highSodium ? '<span class="sodium-badge">High Sodium</span>' : ''}
      </div>
    </div>
  `).join('');
}

function getCarbClass(carbs) {
  if (carbs < 2) return 'low';
  if (carbs <= 4) return 'medium';
  return 'high';
}

function openItemModal(itemId) {
  currentItem = menuItems.find(item => item.id === itemId);
  if (!currentItem) return;

  currentQuantity = 1;

  document.getElementById('modalItemName').textContent = currentItem.name;
  document.getElementById('modalItemDescription').textContent = currentItem.description || '';
  document.getElementById('modalCarbBadge').textContent = `${currentItem.carbServings} carb servings`;
  document.getElementById('modalCarbBadge').className = `carb-badge ${getCarbClass(parseFloat(currentItem.carbServings))}`;
  document.getElementById('modalSodiumBadge').style.display = currentItem.highSodium ? 'inline-block' : 'none';
  document.getElementById('itemQuantity').textContent = '1';

  const optionsSection = document.getElementById('optionsSection');
  if (currentItem.options && currentItem.options.length > 0) {
    optionsSection.innerHTML = `
      <h4>Options:</h4>
      ${currentItem.options.map(opt => `
        <div class="option-item">
          <input type="checkbox" id="opt-${opt.id}" data-option-id="${opt.id}">
          <label for="opt-${opt.id}">${opt.optionName} ${opt.additionalCarbs > 0 ? `(+${opt.additionalCarbs} carbs)` : ''}</label>
        </div>
      `).join('')}
    `;
  } else {
    optionsSection.innerHTML = '';
  }

  document.getElementById('itemModal').classList.add('show');
}

function closeItemModal() {
  document.getElementById('itemModal').classList.remove('show');
  currentItem = null;
}

function addToCart() {
  if (!currentItem) return;

  const selectedOptions = [];
  document.querySelectorAll('#optionsSection input:checked').forEach(input => {
    const option = currentItem.options.find(o => o.id === parseInt(input.dataset.optionId));
    if (option) selectedOptions.push(option);
  });

  let totalCarbs = parseFloat(currentItem.carbServings);
  selectedOptions.forEach(opt => {
    totalCarbs += parseFloat(opt.additionalCarbs || 0);
  });

  const cartItem = {
    id: Date.now(),
    menuItemId: currentItem.id,
    name: currentItem.name,
    quantity: currentQuantity,
    carbServings: totalCarbs * currentQuantity,
    selectedOptions: selectedOptions.map(o => o.optionName)
  };

  cart.push(cartItem);
  updateCart();
  closeItemModal();
}

function removeFromCart(cartItemId) {
  cart = cart.filter(item => item.id !== cartItemId);
  updateCart();
}

function updateCart() {
  const cartItems = document.getElementById('cartItems');
  const cartCount = document.getElementById('cartCount');
  const totalCarbsEl = document.getElementById('totalCarbs');
  const cartTotalCarbs = document.getElementById('cartTotalCarbs');
  const placeOrderBtn = document.getElementById('placeOrderBtn');

  if (cart.length === 0) {
    cartItems.innerHTML = '<p class="empty-cart">Your cart is empty</p>';
    cartCount.textContent = '0';
    totalCarbsEl.textContent = '0';
    cartTotalCarbs.textContent = '0';
    placeOrderBtn.disabled = true;
    updateCarbIndicator(0);
    return;
  }

  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
  const totalCarbs = cart.reduce((sum, item) => sum + item.carbServings, 0);

  cartItems.innerHTML = cart.map(item => `
    <div class="cart-item">
      <div class="cart-item-info">
        <h4>${item.name} x${item.quantity}</h4>
        <span>${item.carbServings.toFixed(1)} carbs${item.selectedOptions.length ? ' | ' + item.selectedOptions.join(', ') : ''}</span>
      </div>
      <div class="cart-item-actions">
        <button class="remove-btn" onclick="removeFromCart(${item.id})">x</button>
      </div>
    </div>
  `).join('');

  cartCount.textContent = totalItems;
  totalCarbsEl.textContent = totalCarbs.toFixed(1);
  cartTotalCarbs.textContent = totalCarbs.toFixed(1);
  placeOrderBtn.disabled = false;
  updateCarbIndicator(totalCarbs);
}

function updateCarbIndicator(totalCarbs) {
  const fill = document.getElementById('carbFill');
  const message = document.getElementById('carbMessage');

  const percentage = Math.min((totalCarbs / 6) * 100, 100);
  fill.style.width = percentage + '%';

  fill.classList.remove('green', 'yellow', 'red');

  if (totalCarbs === 0) {
    message.textContent = 'Add items to start your meal';
    fill.style.width = '0%';
  } else if (totalCarbs < 4) {
    fill.classList.add('green');
    message.textContent = 'Consider adding more to meet nutritional needs (4-6 recommended)';
  } else if (totalCarbs <= 6) {
    fill.classList.add('yellow');
    message.textContent = 'Perfect! Within recommended carb range (4-6 servings)';
  } else {
    fill.classList.add('red');
    fill.style.width = '100%';
    message.textContent = 'Warning: Exceeding recommended carb servings';
  }
}

async function placeOrder() {
  if (cart.length === 0) return;

  const totalCarbs = cart.reduce((sum, item) => sum + item.carbServings, 0);

  const orderData = {
    items: cart.map(item => ({
      menuItemId: item.menuItemId,
      menuItemName: item.name,
      quantity: item.quantity,
      carbServings: item.carbServings,
      selectedOptions: item.selectedOptions
    })),
    totalCarbs: totalCarbs
  };

  try {
    const response = await fetch(`${API_BASE}/orders`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(orderData)
    });

    if (response.ok) {
      const order = await response.json();
      document.getElementById('orderNumber').textContent = order.orderNumber;
      document.getElementById('orderCarbs').textContent = totalCarbs.toFixed(1);
      document.getElementById('orderModal').classList.add('show');
      cart = [];
      updateCart();
    } else {
      alert('Failed to place order. Please try again.');
    }
  } catch (error) {
    console.error('Error placing order:', error);
    alert('Failed to place order. Please try again.');
  }
}

function closeOrderModal() {
  document.getElementById('orderModal').classList.remove('show');
}

window.openItemModal = openItemModal;
window.removeFromCart = removeFromCart;
