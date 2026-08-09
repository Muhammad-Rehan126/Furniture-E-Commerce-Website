document.addEventListener('DOMContentLoaded', function() {
  console.log("Furniro Blog page loaded successfully!");

  // 1. Blog Search Widget Handling
  const searchInput = document.querySelector('.sidebar-search-box input');
  const searchBtn = document.querySelector('.sidebar-search-box button');
  const blogCards = document.querySelectorAll('.blog-card');

  if (searchInput && searchBtn) {
    searchBtn.addEventListener('click', function(e) {
      e.preventDefault();
      filterBlogs(searchInput.value.toLowerCase());
    });

    searchInput.addEventListener('keyup', function(e) {
      if (e.key === 'Enter') {
        filterBlogs(searchInput.value.toLowerCase());
      }
    });
  }

  function filterBlogs(query) {
    blogCards.forEach(card => {
      const title = card.querySelector('h2').textContent.toLowerCase();
      const content = card.querySelector('p').textContent.toLowerCase();
      
      if (title.includes(query) || content.includes(query)) {
        card.style.display = 'flex';
      } else {
        card.style.display = 'none';
      }
    });
  }

  // 2. Categories Filter Click Interaction
  const categoryLinks = document.querySelectorAll('.categories-list a');

  categoryLinks.forEach(link => {
    link.addEventListener('click', function(e) {
      e.preventDefault();
      categoryLinks.forEach(l => l.style.color = '#9f9f9f');
      this.style.color = '#b8860b';
      
      // Aap yahan category ke mutabiq posts filter karne ka logic add kar sakte hain
    });
  });

  // 3. Pagination Click Event Active Toggle
  const pageButtons = document.querySelectorAll('.blog-pagination .page-btn');

  pageButtons.forEach(btn => {
    btn.addEventListener('click', function(e) {
      e.preventDefault();
      if (!this.classList.contains('next')) {
        pageButtons.forEach(b => b.classList.remove('active'));
        this.classList.add('active');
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

document.addEventListener("DOMContentLoaded", function () {
    const hamburgerBtn = document.getElementById("hamburgerBtn");
    const mobileMenu = document.getElementById("mobileMenu");

    if (hamburgerBtn && mobileMenu) {
      hamburgerBtn.addEventListener("click", function () {
        mobileMenu.classList.toggle("active");
        
        // Hamburger icon ko cross (X) mein convert karne ke liye
        const icon = hamburgerBtn.querySelector("i");
        if (mobileMenu.classList.contains("active")) {
          icon.classList.remove("fa-bars");
          icon.classList.add("fa-xmark");
        } else {
          icon.classList.remove("fa-xmark");
          icon.classList.add("fa-bars");
        }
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