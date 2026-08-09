document.addEventListener('DOMContentLoaded', function() {
  console.log("Furniro Cart page loaded successfully!");

  // 1. Quantity Counter Change (Cart Page Table Inputs)
  const qtyInputs = document.querySelectorAll('.cart-table-qty-input');
  
  qtyInputs.forEach(input => {
    input.addEventListener('change', function() {
      if (parseInt(this.value) < 1 || isNaN(this.value)) {
        this.value = 1;
      }
      updateCartTotals();
    });
  });

  // 2. Remove Item from Cart Table
  const removeButtons = document.querySelectorAll('.cart-table-remove-btn');
  
  removeButtons.forEach(btn => {
    btn.addEventListener('click', function(e) {
      e.preventDefault();
      const row = this.closest('tr');
      if (row) {
        row.remove();
        updateCartTotals();
      }
    });
  });

  // 3. Dynamic Cart Totals Calculation Function
  function updateCartTotals() {
    let subtotal = 0;
    const cartRows = document.querySelectorAll('.cart-table-row');
    
    cartRows.forEach(row => {
      const priceElement = row.querySelector('.cart-item-price');
      const qtyElement = row.querySelector('.cart-table-qty-input');
      const subtotalElement = row.querySelector('.cart-item-subtotal');
      
      if (priceElement && qtyElement && subtotalElement) {
        let price = parseFloat(priceElement.getAttribute('data-price')) || 0;
        let qty = parseInt(qtyElement.value) || 1;
        let itemTotal = price * qty;
        
        subtotalElement.textContent = 'Rs. ' + itemTotal.toLocaleString() + '.00';
        subtotal += itemTotal;
      }
    });

    // Update Totals on Cart Totals Box
    const subtotalDisplay = document.querySelector('.cart-totals-subtotal');
    const totalDisplay = document.querySelector('.cart-totals-total');
    
    if (subtotalDisplay) {
      subtotalDisplay.textContent = 'Rs. ' + subtotal.toLocaleString() + '.00';
    }
    if (totalDisplay) {
      totalDisplay.textContent = 'Rs. ' + subtotal.toLocaleString() + '.00';
    }
  }

  // 4. Newsletter Subscription Handling
  const newsletterForm = document.querySelector('.prod-detail-footer-col.newsletter form');
  
  if (newsletterForm) {
    newsletterForm.addEventListener('submit', function(e) {
      e.preventDefault();
      const emailInput = newsletterForm.querySelector('input[type="email"]');
      
      if (emailInput.value.trim() === '') {
        alert('Please enter a valid email address.');
        return;
      }
      
      alert('Thank you for subscribing to our newsletter!');
      newsletterForm.reset();
    });
  }

});
  document.addEventListener('DOMContentLoaded', () => {
  const menuToggle = document.getElementById('menuToggle');
  const navMenu = document.getElementById('navMenu');

  if (menuToggle && navMenu) {
    menuToggle.addEventListener('click', () => {
      // Toggle Menu Dropdown
      navMenu.classList.toggle('active');
      // Toggle Hamburger Icon Animation (Cross Icon)
      menuToggle.classList.toggle('active');
    });
  }
});



document.addEventListener('DOMContentLoaded', () => {
    const cartIcon = document.getElementById('cart-icon');
    const cartDrawer = document.getElementById('cart-drawer');
    const closeCartBtn = document.getElementById('close-cart-btn');

    // Open Cart Drawer
    if (cartIcon && cartDrawer) {
        cartIcon.addEventListener('click', (e) => {
            e.preventDefault();
            cartDrawer.classList.add('active');
        });
    }

    // Close Cart Drawer on Cross Click
    if (closeCartBtn && cartDrawer) {
        closeCartBtn.addEventListener('click', () => {
            cartDrawer.classList.remove('active');
        });
    }

    // Close Cart Drawer on Outside Click
    if (cartDrawer) {
        cartDrawer.addEventListener('click', (e) => {
            if (e.target === cartDrawer) {
                cartDrawer.classList.remove('active');
            }
        });
    }
});