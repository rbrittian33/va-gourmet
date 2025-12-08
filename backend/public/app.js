const API_BASE = '/api';

let menuItems = [];
let cart = [];
let currentItem = null;
let currentQuantity = 1;
let currentCategory = 'all';

const categoryIcons = {
  'Breakfast': `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"></circle><path d="M12 6v6l4 2"></path></svg>`,
  'Lunch & Dinner': `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2"></path><path d="M7 2v20"></path><path d="M21 15V2v0a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3Zm0 0v7"></path></svg>`,
  'Beverages': `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 8h1a4 4 0 0 1 0 8h-1"></path><path d="M2 8h16v9a4 4 0 0 1-4 4H6a4 4 0 0 1-4-4V8z"></path></svg>`,
  'Desserts': `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 2a10 10 0 0 1 10 10 2 2 0 0 1-2 2H4a2 2 0 0 1-2-2A10 10 0 0 1 12 2z"></path><path d="M12 14v8"></path><path d="M8 22h8"></path></svg>`,
};

const subcategoryIcons = {
  'Hot Cereal': `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 2a10 10 0 0 1 10 10H2A10 10 0 0 1 12 2z"></path><path d="M2 12h20"></path><path d="M12 12v10"></path><path d="M8 17a4 4 0 0 0 8 0"></path></svg>`,
  'Cold Cereal': `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="2"></rect><path d="M12 8v8"></path><path d="M8 12h8"></path></svg>`,
  'Hot Entrees': `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 13.87A4 4 0 0 1 7.41 6a5.11 5.11 0 0 1 1.05-1.54 5 5 0 0 1 7.08 0A5.11 5.11 0 0 1 16.59 6 4 4 0 0 1 18 13.87V21H6Z"></path><line x1="6" y1="17" x2="18" y2="17"></line></svg>`,
  'Sides': `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"></circle><path d="M8 12h8"></path></svg>`,
  'Bakery': `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 11h16a1 1 0 0 1 1 1v.5c0 1.5-2.5 3.5-9 3.5s-9-2-9-3.5V12a1 1 0 0 1 1-1z"></path><path d="M12 4a6 6 0 0 1 6 6H6a6 6 0 0 1 6-6z"></path><path d="M5 16l2 5"></path><path d="M19 16l-2 5"></path></svg>`,
  'Fruits': `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 20a8 8 0 0 0 8-8 8 8 0 0 0-8-8 8 8 0 0 0-8 8 8 8 0 0 0 8 8z"></path><path d="M12 12V4"></path></svg>`,
  'Yogurt': `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M8 2h8"></path><path d="M9 2v2.789a4 4 0 0 1-.672 2.219l-.656.984A4 4 0 0 0 7 10.212V20a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2v-9.789a4 4 0 0 0-.672-2.219l-.656-.984A4 4 0 0 1 15 4.789V2"></path></svg>`,
  'Soups': `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 2a10 10 0 0 1 10 10H2A10 10 0 0 1 12 2z"></path><path d="M5 12v6a4 4 0 0 0 4 4h6a4 4 0 0 0 4-4v-6"></path></svg>`,
  'Salads': `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M7 21h10"></path><path d="M12 21a9 9 0 0 0 9-9H3a9 9 0 0 0 9 9z"></path><path d="M11.38 12a2.4 2.4 0 0 1-.4-4.77 2.4 2.4 0 0 1 3.2-2.77 2.4 2.4 0 0 1 3.47-.63 2.4 2.4 0 0 1 3.37 3.37 2.4 2.4 0 0 1-1.1 3.7 2.51 2.51 0 0 1 .03 1.1"></path></svg>`,
  'Grill': `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="10" width="18" height="8" rx="2"></rect><path d="M7 18v3"></path><path d="M17 18v3"></path><path d="M3 14h18"></path><path d="M6 6l.7-.7A2 2 0 0 1 8.1 5h7.8a2 2 0 0 1 1.4.3l.7.7"></path></svg>`,
  'Pizza': `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 2L2 22h20L12 2z"></path><path d="M12 16h.01"></path><path d="M9.5 10h.01"></path><path d="M14.5 12h.01"></path></svg>`,
  'Milk': `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M8 2h8"></path><path d="M9 2v2.789a4 4 0 0 1-.672 2.219l-.656.984A4 4 0 0 0 7 10.212V20a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2v-9.789a4 4 0 0 0-.672-2.219l-.656-.984A4 4 0 0 1 15 4.789V2"></path></svg>`,
  'Juice': `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M17 8h1a4 4 0 1 1 0 8h-1"></path><path d="M3 8h14v9a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4Z"></path><line x1="6" y1="2" x2="6" y2="4"></line><line x1="10" y1="2" x2="10" y2="4"></line><line x1="14" y1="2" x2="14" y2="4"></line></svg>`,
  'Hot Beverages': `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 8h1a4 4 0 0 1 0 8h-1"></path><path d="M2 8h16v9a4 4 0 0 1-4 4H6a4 4 0 0 1-4-4V8z"></path><line x1="6" y1="1" x2="6" y2="4"></line><line x1="10" y1="1" x2="10" y2="4"></line><line x1="14" y1="1" x2="14" y2="4"></line></svg>`,
  default: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"></circle><path d="M12 16v-4"></path><path d="M12 8h.01"></path></svg>`
};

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
      currentCategory = btn.dataset.category;
      filterByCategory(currentCategory);
    });
  });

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

  // Mobile cart toggle
  const cartSection = document.getElementById('cartSection');
  const cartHeader = document.querySelector('.cart-header');
  if (cartHeader) {
    cartHeader.addEventListener('click', () => {
      if (window.innerWidth <= 1024) {
        cartSection.classList.toggle('expanded');
      }
    });
  }
}

function filterByCategory(category) {
  let filtered;
  let title;
  
  if (category === 'all') {
    filtered = menuItems;
    title = 'All Items';
  } else {
    filtered = menuItems.filter(item => item.category === category);
    title = category;
  }
  
  document.getElementById('categoryTitle').textContent = title;
  renderMenu(filtered);
}

function getItemIcon(item) {
  const icon = subcategoryIcons[item.subcategory] || categoryIcons[item.category] || subcategoryIcons.default;
  return icon;
}

function renderMenu(items) {
  const grid = document.getElementById('menuGrid');
  const countEl = document.getElementById('itemCount');
  
  countEl.textContent = `${items.length} item${items.length !== 1 ? 's' : ''}`;
  
  if (items.length === 0) {
    grid.innerHTML = '<p class="no-items">No items found in this category.</p>';
    return;
  }

  grid.innerHTML = items.map(item => `
    <div class="menu-item" onclick="openItemModal(${item.id})">
      <div class="menu-item-header">
        <div class="menu-item-icon">
          ${getItemIcon(item)}
        </div>
        <div class="menu-item-info">
          <h3>${item.name}</h3>
          <span class="subcategory">${item.subcategory || item.category}</span>
        </div>
      </div>
      ${item.description ? `<p class="description">${item.description}</p>` : ''}
      <div class="item-badges">
        <span class="carb-badge ${getCarbClass(parseFloat(item.carbServings))}">
          ${item.carbServings} carb${parseFloat(item.carbServings) !== 1 ? 's' : ''}
        </span>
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

  document.getElementById('modalIcon').innerHTML = getItemIcon(currentItem);
  document.getElementById('modalItemName').textContent = currentItem.name;
  document.getElementById('modalItemDescription').textContent = currentItem.description || currentItem.subcategory || currentItem.category;
  document.getElementById('modalCarbBadge').textContent = `${currentItem.carbServings} carb servings`;
  document.getElementById('modalCarbBadge').className = `carb-badge ${getCarbClass(parseFloat(currentItem.carbServings))}`;
  document.getElementById('modalSodiumBadge').style.display = currentItem.highSodium ? 'inline-flex' : 'none';
  document.getElementById('itemQuantity').textContent = '1';

  const optionsSection = document.getElementById('optionsSection');
  if (currentItem.options && currentItem.options.length > 0) {
    optionsSection.innerHTML = `
      <h4>Customize your order:</h4>
      ${currentItem.options.map(opt => `
        <div class="option-item" onclick="toggleOption(this)">
          <input type="checkbox" id="opt-${opt.id}" data-option-id="${opt.id}">
          <label for="opt-${opt.id}">${opt.optionName} ${parseFloat(opt.additionalCarbs) > 0 ? `(+${opt.additionalCarbs} carbs)` : ''}</label>
        </div>
      `).join('')}
    `;
  } else {
    optionsSection.innerHTML = '';
  }

  document.getElementById('itemModal').classList.add('show');
  document.body.style.overflow = 'hidden';
}

function toggleOption(el) {
  const checkbox = el.querySelector('input[type="checkbox"]');
  checkbox.checked = !checkbox.checked;
}

function closeItemModal() {
  document.getElementById('itemModal').classList.remove('show');
  document.body.style.overflow = '';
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
  
  // Flash cart on mobile
  if (window.innerWidth <= 1024) {
    const cartSection = document.getElementById('cartSection');
    cartSection.classList.add('expanded');
    setTimeout(() => cartSection.classList.remove('expanded'), 2000);
  }
}

function removeFromCart(cartItemId) {
  cart = cart.filter(item => item.id !== cartItemId);
  updateCart();
}

function updateCart() {
  const cartItems = document.getElementById('cartItems');
  const cartFooter = document.getElementById('cartFooter');
  const cartCount = document.getElementById('cartCount');
  const totalCarbsEl = document.getElementById('totalCarbs');
  const cartTotalCarbs = document.getElementById('cartTotalCarbs');
  const cartItemCount = document.getElementById('cartItemCount');
  const carbBadgeHeader = document.getElementById('carbBadgeHeader');

  if (cart.length === 0) {
    cartItems.innerHTML = `
      <div class="empty-cart">
        <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
          <circle cx="9" cy="21" r="1"></circle>
          <circle cx="20" cy="21" r="1"></circle>
          <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path>
        </svg>
        <p>Your cart is empty</p>
        <span>Add items from the menu</span>
      </div>
    `;
    cartFooter.style.display = 'none';
    cartCount.textContent = '0';
    totalCarbsEl.textContent = '0';
    carbBadgeHeader.className = 'carb-badge-header';
    updateCarbIndicator(0);
    return;
  }

  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
  const totalCarbs = cart.reduce((sum, item) => sum + item.carbServings, 0);

  cartItems.innerHTML = cart.map(item => `
    <div class="cart-item">
      <div class="cart-item-info">
        <h4>${item.name}</h4>
        <span>${item.carbServings.toFixed(1)} carbs${item.selectedOptions.length ? ' · ' + item.selectedOptions.join(', ') : ''}</span>
      </div>
      <div class="cart-item-actions">
        <span class="cart-item-qty">x${item.quantity}</span>
        <button class="remove-btn" onclick="removeFromCart(${item.id})">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M3 6h18"></path>
            <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6"></path>
            <path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
          </svg>
        </button>
      </div>
    </div>
  `).join('');

  cartFooter.style.display = 'block';
  cartCount.textContent = totalItems;
  cartItemCount.textContent = totalItems;
  totalCarbsEl.textContent = totalCarbs.toFixed(1);
  cartTotalCarbs.textContent = totalCarbs.toFixed(1);
  updateCarbIndicator(totalCarbs);
}

function updateCarbIndicator(totalCarbs) {
  const fill = document.getElementById('carbFill');
  const message = document.getElementById('carbMessage');
  const carbValue = document.getElementById('carbValue');
  const carbIcon = document.querySelector('.carb-icon');
  const carbBadgeHeader = document.getElementById('carbBadgeHeader');

  const percentage = Math.min((totalCarbs / 6) * 100, 100);
  fill.style.width = percentage + '%';
  carbValue.textContent = totalCarbs.toFixed(1);

  fill.classList.remove('green', 'yellow', 'red');
  carbBadgeHeader.classList.remove('green', 'yellow', 'red');

  if (totalCarbs === 0) {
    message.textContent = 'Add items to start your meal';
    fill.style.width = '0%';
    carbIcon.style.color = 'var(--gray-500)';
  } else if (totalCarbs < 4) {
    fill.classList.add('green');
    carbIcon.style.color = 'var(--success)';
    message.textContent = 'Under recommended range (4-6 servings)';
  } else if (totalCarbs <= 6) {
    fill.classList.add('yellow');
    carbIcon.style.color = 'var(--warning)';
    message.textContent = 'Within recommended range!';
  } else {
    fill.classList.add('red');
    fill.style.width = '100%';
    carbIcon.style.color = 'var(--danger)';
    message.textContent = 'Exceeding recommended carb servings';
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
      document.body.style.overflow = 'hidden';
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
  document.body.style.overflow = '';
}

function scrollToCart() {
  if (window.innerWidth <= 1024) {
    const cartSection = document.getElementById('cartSection');
    cartSection.classList.toggle('expanded');
  } else {
    document.getElementById('cartSection').scrollIntoView({ behavior: 'smooth' });
  }
}

window.openItemModal = openItemModal;
window.removeFromCart = removeFromCart;
window.closeItemModal = closeItemModal;
window.closeOrderModal = closeOrderModal;
window.toggleOption = toggleOption;
window.scrollToCart = scrollToCart;
