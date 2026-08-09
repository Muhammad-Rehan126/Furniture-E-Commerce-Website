document.addEventListener('DOMContentLoaded', function() {
  console.log("Furniro Product Comparison page loaded successfully!");

  // 1. Quantity Counter in Comparison Table (+ and - buttons)
  const minusButtons = document.querySelectorAll('.comp-qty-minus');
  const plusButtons = document.querySelectorAll('.comp-qty-plus');

  plusButtons.forEach(btn => {
    btn.addEventListener('click', function() {
      const input = this.parentElement.querySelector('.comp-qty-input');
      if (input) {
        let currentValue = parseInt(input.value) || 1;
        input.value = currentValue + 1;
      }
    });
  });

  minusButtons.forEach(btn => {
    btn.addEventListener('click', function() {
      const input = this.parentElement.querySelector('.comp-qty-input');
      if (input) {
        let currentValue = parseInt(input.value) || 1;
        if (currentValue > 1) {
          input.value = currentValue - 1;
        }
      }
    });
  });

  // 2. Add to Cart from Comparison Table
  const addToCartButtons = document.querySelectorAll('.comp-add-to-cart-btn');
  
  addToCartButtons.forEach(btn => {
    btn.addEventListener('click', function(e) {
      e.preventDefault();
      alert('Product has been added to your cart successfully!');
    });
  });

  // 3. Remove Item from Comparison Table
  const removeCompButtons = document.querySelectorAll('.comp-remove-item');
  
  removeCompButtons.forEach(btn => {
    btn.addEventListener('click', function(e) {
      e.preventDefault();
      const column = this.closest('.comparison-column'); // Agar column structure ho
      if (column) {
        column.remove();
        alert('Product removed from comparison.');
      }
    });
  });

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