document.addEventListener('DOMContentLoaded', function() {
  
  // 1. Contact Form Validation & Submission
  const contactForm = document.querySelector('.contact-form');
  
  if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
      e.preventDefault(); // Page refresh hone se rokne ke liye
      
      const nameInput = contactForm.querySelector('input[type="text"]');
      const emailInput = contactForm.querySelector('input[type="email"]');
      const messageInput = contactForm.querySelector('textarea');
      
      // Simple validation check
      if (nameInput.value.trim() === '' || emailInput.value.trim() === '' || messageInput.value.trim() === '') {
        alert('Please fill in all required fields!');
        return;
      }
      
      // Success message (Aap ise apne backend/API se connect kar sakte hain)
      alert('Thank you! Your message has been successfully sent.');
      contactForm.reset();
    });
  }

  // 2. Newsletter Subscription Handling
  const newsletterForm = document.querySelector('.prod-detail-footer-col.newsletter form');
  
  if (newsletterForm) {
    newsletterForm.addEventListener('submit', function(e) {
      e.preventDefault();
      
      const newsletterInput = newsletterForm.querySelector('input[type="email"]');
      
      if (newsletterInput.value.trim() === '') {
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

    // Open Drawer
    if (cartIcon && cartDrawer) {
        cartIcon.addEventListener('click', (e) => {
            e.preventDefault();
            cartDrawer.classList.add('active');
        });
    }

    // Close Drawer
    if (closeCartBtn && cartDrawer) {
        closeCartBtn.addEventListener('click', () => {
            cartDrawer.classList.remove('active');
        });
    }

    // Close on Overlay Click
    if (cartDrawer) {
        cartDrawer.addEventListener('click', (e) => {
            if (e.target === cartDrawer) {
                cartDrawer.classList.remove('active');
            }
        });
    }
});