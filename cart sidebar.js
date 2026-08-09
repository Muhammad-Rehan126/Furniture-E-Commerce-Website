document.addEventListener("DOMContentLoaded", function () {
  
  // 1. Mobile Menu Toggle Logic
  const hamburgerBtn = document.getElementById("hamburgerBtn");
  const mobileMenu = document.getElementById("mobileMenu");

  if (hamburgerBtn && mobileMenu) {
    hamburgerBtn.addEventListener("click", function () {
      mobileMenu.classList.toggle("active");
      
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

  // 2. Cart Sidebar Toggle Logic
  const cartIcon = document.getElementById("cart-icon");
  const cartDrawer = document.getElementById("cart-drawer");
  const closeCartBtn = document.getElementById("close-cart-btn");

  if (cartIcon && cartDrawer) {
    cartIcon.addEventListener("click", function (e) {
      e.preventDefault();
      cartDrawer.classList.add("active");
      document.body.classList.add("cart-open");
    });
  }

  if (closeCartBtn && cartDrawer) {
    closeCartBtn.addEventListener("click", function () {
      cartDrawer.classList.remove("active");					
      document.body.classList.remove("cart-open");
    });
  }

  // Overlay click par cart close karne ke liye
  if (cartDrawer) {
    cartDrawer.addEventListener("click", function (e) {
      if (e.target === cartDrawer) {
        cartDrawer.classList.remove("active");
        document.body.classList.remove("cart-open");
      }
    });
  }

  // 3. Product Quantity Increment / Decrement
  const qtyMinusBtn = document.querySelector(".quantity-selector button:first-child");
  const qtyPlusBtn = document.querySelector(".quantity-selector button:last-child");
  const qtySpan = document.querySelector(".quantity-selector span");

  if (qtyMinusBtn && qtyPlusBtn && qtySpan) {
    let currentQty = parseInt(qtySpan.textContent) || 1;

    qtyPlusBtn.addEventListener("click", function () {
      currentQty++;
      qtySpan.textContent = currentQty;
    });

    qtyMinusBtn.addEventListener("click", function () {
      if (currentQty > 1) {
        currentQty--;
        qtySpan.textContent = currentQty;
      }
    });
  }

  // 4. Size Buttons Active Switcher
  const sizeButtons = document.querySelectorAll(".size-btn");
  sizeButtons.forEach(function (btn) {
    btn.addEventListener("click", function () {
      sizeButtons.forEach(b => b.classList.remove("active"));
      this.classList.add("active");
    });
  });

  // 5. Color Swatches Active Switcher
  const swatches = document.querySelectorAll(".swatch");
  swatches.forEach(function (swatch) {
    swatch.addEventListener("click", function () {
      swatches.forEach(s => s.classList.remove("active"));
      this.classList.add("active");
    });
  });

  // 6. Tabs Switching Logic (Description / Additional Info / Reviews)
  const tabItems = document.querySelectorAll(".tabs-header .tab-item");
  tabItems.forEach(function (tab) {
    tab.addEventListener("click", function () {
      tabItems.forEach(t => t.classList.remove("active"));
      this.classList.add("active");
    });
  });

  // 7. Cart Delete Items Animation/Removal
  const deleteButtons = document.querySelectorAll(".drawer-delete");
  deleteButtons.forEach(function (delBtn) {
    delBtn.addEventListener("click", function () {
      const itemRow = this.closest(".drawer-item");
      if (itemRow) {
        itemRow.style.transition = "all 0.3s ease";
        itemRow.style.opacity = "0";
        setTimeout(() => {
          itemRow.remove();
        }, 300);
      }
    });
  });

});