document.addEventListener('DOMContentLoaded', function() {
  console.log("Furniro Single Product page loaded successfully!");

  // 1. Quantity Counter (Plus / Minus buttons)
  const minusBtn = document.querySelector('.qty-minus'); // Agar aapke paas minus button ho
  const plusBtn = document.querySelector('.qty-plus');   // Agar plus button ho
  const qtyInput = document.querySelector('.qty-input'); // Quantity input field

  if (minusBtn && plusBtn && qtyInput) {
    plusBtn.addEventListener('click', function() {
      let currentValue = parseInt(qtyInput.value) || 1;
      qtyInput.value = currentValue + 1;
    });

    minusBtn.addEventListener('click', function() {
      let currentValue = parseInt(qtyInput.value) || 1;
      if (currentValue > 1) {
        qtyInput.value = currentValue - 1;
      }
    });
  }

  // 2. Thumbnail Gallery Switching (Click to change main product image)
  const thumbnails = document.querySelectorAll('.product-thumbnails img');
  const mainImage = document.querySelector('.main-product-image');

  if (thumbnails.length > 0 && mainImage) {
    thumbnails.forEach(thumb => {
      thumb.addEventListener('click', function() {
        // Main image ka src thumbnail ke src se replace ho jayega
        mainImage.src = this.src;
        
        // Active class toggle karne ke liye
        thumbnails.forEach(t => t.classList.remove('active'));
        this.classList.add('active');
      });
    });
  }

  // 3. Size / Color Selection Option
  const sizeOptions = document.querySelectorAll('.size-option');
  sizeOptions.forEach(option => {
    option.addEventListener('click', function() {
      sizeOptions.forEach(o => o.classList.remove('selected'));
      this.classList.add('selected');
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