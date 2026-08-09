document.addEventListener('DOMContentLoaded', function() {
  console.log("Furniro Shop page loaded successfully!");

  // 1. Filter and Sorting Controls interaction
  const filterIconBtn = document.querySelector('.filter-toggle-btn'); // Agar filter button ho
  const productGrid = document.querySelector('.shop-products-grid');

  // 2. Newsletter Form Subscription Handling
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

  // 3. Pagination Click Event Simulation
  const paginationBtns = document.querySelectorAll('.shop-pagination .page-btn');
  paginationBtns.forEach(btn => {
    btn.addEventListener('click', function(e) {
      e.preventDefault();
      paginationBtns.forEach(b => b.classList.remove('active'));
      this.classList.add('active');
    });
  });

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