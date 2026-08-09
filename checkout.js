document.addEventListener('DOMContentLoaded', function() {
  console.log("Furniro Checkout page loaded successfully!");

  // 1. Payment Method Toggling (Direct Bank Transfer vs Cash on Delivery)
  const paymentRadios = document.querySelectorAll('input[name="payment_method"]');
  const bankDetailsBox = document.querySelector('.bank-details-box'); // Agar bank details ka section ho

  paymentRadios.forEach(radio => {
    radio.addEventListener('change', function() {
      if (this.id === 'bank-transfer' && bankDetailsBox) {
        bankDetailsBox.style.display = 'block';
      } else if (bankDetailsBox) {
        bankDetailsBox.style.display = 'none';
      }
    });
  });

  // 2. Checkout Form Validation & Order Submission
  const checkoutForm = document.querySelector('.checkout-form');

  if (checkoutForm) {
    checkoutForm.addEventListener('submit', function(e) {
      e.preventDefault();

      // Required fields check (e.g., First name, Last name, Phone, Email, Address, City)
      const firstName = checkoutForm.querySelector('#first-name');
      const lastName = checkoutForm.querySelector('#last-name');
      const phone = checkoutForm.querySelector('#phone');
      const email = checkoutForm.querySelector('#email');
      const address = checkoutForm.querySelector('#address');
      const city = checkoutForm.querySelector('#city');

      if (firstName && firstName.value.trim() === '' ||
          lastName && lastName.value.trim() === '' ||
          phone && phone.value.trim() === '' ||
          email && email.value.trim() === '' ||
          address && address.value.trim() === '' ||
          city && city.value.trim() === '') {
        alert('Please fill in all required billing details!');
        return;
      }

      // Order success message
      alert('Thank you! Your order has been successfully placed.');
      checkoutForm.reset();
    });
  }

  // 3. Newsletter Subscription Handling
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
      navMenu.classList.toggle('active');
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