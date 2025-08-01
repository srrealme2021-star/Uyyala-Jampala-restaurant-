document.addEventListener('DOMContentLoaded', () => {
  // --- DATA WITH RATINGS ---
  const menuData = [
    { id: 1, name: 'Chicken Biryani', category: 'Biryani', price: 250, desc: 'Aromatic basmati rice with tender chicken pieces', imageUrl: 'https://picsum.photos/id/10/300/200', isBestSeller: true, rating: 4.5, reviewCount: 128, userRating: 0 },
    { id: 2, name: 'Paneer Butter Masala', category: 'Veg', price: 240, desc: 'Soft paneer cubes in a rich, creamy tomato gravy', imageUrl: 'https://picsum.photos/id/20/300/200', rating: 4.2, reviewCount: 89, userRating: 0 },
    { id: 3, name: 'Chicken 65', category: 'Non-Veg', price: 180, desc: 'Spicy, deep-fried chicken bites with curry leaves', imageUrl: 'https://picsum.photos/id/30/300/200', isBestSeller: true, rating: 4.7, reviewCount: 156, userRating: 0 },
    { id: 4, name: 'Gobi Manchurian', category: 'Chinese', price: 150, desc: 'Crispy cauliflower florets in tangy Manchurian sauce', imageUrl: 'https://picsum.photos/id/40/300/200', rating: 4.0, reviewCount: 67, userRating: 0 },
    { id: 5, name: 'Masala Dosa', category: 'Tiffins', price: 80, desc: 'Crispy rice crepe filled with spiced potato curry', imageUrl: 'https://picsum.photos/id/50/300/200', isBestSeller: true, rating: 4.6, reviewCount: 201, userRating: 0 },
    { id: 6, name: 'Veg Fried Rice', category: 'Chinese', price: 130, desc: 'Wok-tossed rice with fresh vegetables and soy sauce', imageUrl: 'https://picsum.photos/id/60/300/200', rating: 3.9, reviewCount: 45, userRating: 0 },
    { id: 7, name: 'Mutton Rogan Josh', category: 'Non-Veg', price: 350, desc: 'Tender mutton cooked in aromatic spices and yogurt', imageUrl: 'https://picsum.photos/id/70/300/200', isBestSeller: true, rating: 4.8, reviewCount: 93, userRating: 0 },
    { id: 8, name: 'Idli Sambar (2 Pcs)', category: 'Tiffins', price: 60, desc: 'Steamed rice cakes served with lentil stew', imageUrl: 'https://picsum.photos/id/80/300/200', rating: 4.3, reviewCount: 112, userRating: 0 },
    { id: 9, name: 'Fresh Lime Soda', category: 'Drinks', price: 50, desc: 'Refreshing lime soda with mint and ice', imageUrl: 'https://picsum.photos/id/90/300/200', rating: 4.1, reviewCount: 78, userRating: 0 },
    { id: 10, name: 'Veg Biryani', category: 'Biryani', price: 210, desc: 'Fragrant basmati rice layered with mixed vegetables', imageUrl: 'https://picsum.photos/id/12/300/200', rating: 4.4, reviewCount: 167, userRating: 0 }
  ];

  const categories = [
    { name: 'All', iconUrl: 'https://cdn-icons-png.flaticon.com/128/7358/7358397.png' },
    { name: 'Biryani', iconUrl: 'https://cdn-icons-png.flaticon.com/128/3157/3157358.png' },
    { name: 'Non-Veg', iconUrl: 'https://cdn-icons-png.flaticon.com/128/3143/3143041.png' },
    { name: 'Veg', iconUrl: 'https://cdn-icons-png.flaticon.com/128/3075/3075977.png' },
    { name: 'Starters', iconUrl: 'https://cdn-icons-png.flaticon.com/128/2497/2497914.png' },
    { name: 'Tiffins', iconUrl: 'https://cdn-icons-png.flaticon.com/128/948/948048.png' },
    { name: 'Chinese', iconUrl: 'https://cdn-icons-png.flaticon.com/128/3480/3480603.png' },
    { name: 'Drinks', iconUrl: 'https://cdn-icons-png.flaticon.com/128/931/931898.png' }
  ];

  // --- STATE ---
  let cart = [];
  let wishlist = [];
  let isLoggedIn = false;
  let simulatedOtp = null;
  let currentSlide = 0;
  let sliderInterval;
  let currentRatingItem = null;
  let selectedRating = 0;

  // --- DOM ELEMENTS ---
  const elements = {
    mainPageView: document.getElementById('main-page-view'),
    categoryPageView: document.getElementById('category-page-view'),
    categoryPageTitle: document.getElementById('category-page-title'),
    categoryLinksContainer: document.getElementById('category-links-container'),
    mainItemsContainer: document.getElementById('main-items-container'),
    mainListTitle: document.getElementById('main-list-title'),
    categoryItemsContainer: document.getElementById('category-items-container'),
    backToMainBtn: document.getElementById('back-to-main-btn'),
    sidebar: document.getElementById('sidebar'),
    overlay: document.getElementById('overlay'),
    closeSidebarBtn: document.getElementById('close-sidebar-btn'),
    sidebarTitle: document.getElementById('sidebar-title'),
    sidebarContent: document.getElementById('sidebar-content'),
    sidebarFooter: document.getElementById('sidebar-footer'),
    cartBtn: document.getElementById('cart-btn'),
    wishlistBtn: document.getElementById('wishlist-btn'),
    wishlistCountElement: document.getElementById('wishlist-count'),
    cartCountElement: document.getElementById('cart-count'),
    authModal: document.getElementById('auth-modal'),
    profileBtn: document.getElementById('profile-btn'),
    closeAuthModalBtn: document.getElementById('close-auth-modal-btn'),
    loginFormContainer: document.getElementById('login-form-container'),
    signupFormContainer: document.getElementById('signup-form-container'),
    showSignupBtn: document.getElementById('show-signup'),
    showLoginBtn: document.getElementById('show-login'),
    loginForm: document.getElementById('login-form'),
    signupForm: document.getElementById('signup-form'),
    searchInput: document.getElementById('search-input'),
    checkoutModal: document.getElementById('checkout-modal'),
    checkoutForm: document.getElementById('checkout-form'),
    ratingModal: document.getElementById('rating-modal'),
    closeRatingModalBtn: document.getElementById('close-rating-modal-btn')
  };

  // --- RATING FUNCTIONS ---
  const renderStars = (rating, maxStars = 5) => {
    let starsHtml = '';
    for (let i = 1; i <= maxStars; i++) {
      const filled = i <= Math.floor(rating) ? 'filled' : '';
      const halfFilled = i === Math.ceil(rating) && rating % 1 !== 0 ? 'filled' : '';
      starsHtml += `<span class="rating-star ${filled || halfFilled}">★</span>`;
    }
    return starsHtml;
  };

  const openRatingModal = (itemId) => {
    if (!isLoggedIn) {
      openAuthModal();
      return;
    }

    const item = menuData.find(i => i.id === itemId);
    if (!item) return;

    currentRatingItem = item;
    selectedRating = item.userRating || 0;

    // Populate modal with item details
    document.getElementById('rating-item-image').src = item.imageUrl;
    document.getElementById('rating-item-name').textContent = item.name;
    document.getElementById('rating-item-category').textContent = item.category;
    document.getElementById('current-rating-stars').innerHTML = renderStars(item.rating);
    document.getElementById('current-rating-text').textContent = `${item.rating.toFixed(1)} (${item.reviewCount} reviews)`;
    
    // Reset interactive rating
    updateInteractiveRating(selectedRating);
    document.getElementById('review-text').value = '';
    document.getElementById('submit-rating-btn').disabled = selectedRating === 0;
    
    elements.ratingModal.style.display = 'flex';
  };

  const closeRatingModal = () => {
    elements.ratingModal.style.display = 'none';
    currentRatingItem = null;
    selectedRating = 0;
  };

  const updateInteractiveRating = (rating) => {
    const stars = document.querySelectorAll('.interactive-rating .rating-star');
    const message = document.getElementById('rating-message');
    
    stars.forEach((star, index) => {
      const starRating = index + 1;
      star.classList.toggle('selected', starRating <= rating);
    });

    const messages = {
      0: 'Click stars to rate',
      1: 'Poor - Not satisfied',
      2: 'Fair - Below expectations',
      3: 'Good - Satisfactory',
      4: 'Very Good - Exceeded expectations',
      5: 'Excellent - Outstanding!'
    };

    message.textContent = messages[rating] || 'Click stars to rate';
    message.classList.toggle('has-rating', rating > 0);
    
    document.getElementById('submit-rating-btn').disabled = rating === 0;
  };

  const submitRating = () => {
    if (!currentRatingItem || selectedRating === 0) return;

    const reviewText = document.getElementById('review-text').value.trim();
    
    // Update item rating (simulate rating calculation)
    const item = currentRatingItem;
    const oldTotal = item.rating * item.reviewCount;
    const newReviewCount = item.reviewCount + 1;
    const newRating = (oldTotal + selectedRating) / newReviewCount;
    
    item.rating = Math.round(newRating * 10) / 10; // Round to 1 decimal
    item.reviewCount = newReviewCount;
    item.userRating = selectedRating;

    // Show success message
    alert(`🌟 Thank you for rating ${item.name}!\n\nYour rating: ${selectedRating} star${selectedRating > 1 ? 's': ''}\n${reviewText ? `Review: "${reviewText}"` : ''}\n\nYour feedback helps other customers make better choices!`);

    // Close modal and refresh display
    closeRatingModal();
    
    // Refresh the current view
    if (elements.mainPageView.style.display !== 'none') {
      if (elements.mainListTitle.textContent === 'Best Seller') {
        displayBestSellers();
      } else if (elements.mainListTitle.textContent === 'All Items') {
        showAllItems();
      }
    } else {
      const categoryName = elements.categoryPageTitle.textContent;
      showCategory(categoryName);
    }

    // Add success animation to the item
    const menuItem = document.querySelector(`[data-id="${item.id}"]`);
    if (menuItem) {
      menuItem.classList.add('rating-success');
      setTimeout(() => menuItem.classList.remove('rating-success'), 300);
    }
  };

  // --- HERO SLIDER FUNCTIONALITY ---
  const slides = document.querySelectorAll('.slide');
  const dots = document.querySelectorAll('.dot');
  const prevBtn = document.getElementById('prev-btn');
  const nextBtn = document.getElementById('next-btn');

  const showSlide = (n) => {
    slides[currentSlide].classList.remove('active');
    dots[currentSlide].classList.remove('active');
    
    currentSlide = (n + slides.length) % slides.length;
    
    slides[currentSlide].classList.add('active');
    dots[currentSlide].classList.add('active');
  };

  const nextSlide = () => showSlide(currentSlide + 1);
  const prevSlide = () => showSlide(currentSlide - 1);

  const startSlider = () => {
    sliderInterval = setInterval(nextSlide, 5000);
  };

  const stopSlider = () => {
    if (sliderInterval) {
      clearInterval(sliderInterval);
      sliderInterval = null;
    }
  };

  // --- UTILITY FUNCTIONS ---
  const addBounce = (el) => {
    if (el) {
      el.classList.add('bouncing');
      setTimeout(() => el.classList.remove('bouncing'), 300);
    }
  };

  const updateCounters = () => {
    if (elements.cartCountElement) {
      elements.cartCountElement.textContent = cart.reduce((total, item) => total + item.quantity, 0);
    }
    if (elements.wishlistCountElement) {
      elements.wishlistCountElement.textContent = wishlist.length;
    }
  };

  // --- ENHANCED CTA FUNCTIONS FOR BANNER BUTTONS ---
  const handleOrderNow = () => {
    // Close any open modals first
    closeAllModals();
    closeSidebar();
    
    if (!isLoggedIn) {
      openAuthModal();
      return;
    }

    // Show main page and scroll to menu
    showMainPage();
    
    // Add biryani items to cart automatically since this is the Biryani offer banner
    const biryaniItems = menuData.filter(item => item.category === 'Biryani');
    
    biryaniItems.forEach(item => {
      const existingItem = cart.find(cartItem => cartItem.id === item.id);
      if (existingItem) {
        existingItem.quantity++;
      } else {
        cart.push({ id: item.id, quantity: 1 });
      }
    });

    updateCounters();
    
    // Scroll to menu section and then open cart
    setTimeout(() => {
      const menuSection = document.querySelector('.categories-section');
      if (menuSection) {
        menuSection.scrollIntoView({ behavior: 'smooth' });
      }
      
      // Show success message and open cart
      setTimeout(() => {
        alert('🍽️ Biryani Special Offer Applied!\n\n✅ All Biryani items added to your cart\n🎉 30% OFF on orders above ₹500\n\nReview your order in the cart!');
        openSidebar(renderCart);
      }, 1000);
    }, 300);
  };

  const handleExploreMenu = () => {
    // Close any open modals first
    closeAllModals();
    closeSidebar();
    
    // Show all menu items
    showAllItems();
    
    // Scroll to menu section
    setTimeout(() => {
      const menuSection = document.querySelector('.categories-section');
      if (menuSection) {
        menuSection.scrollIntoView({ behavior: 'smooth' });
      }
      
      // Show notification about free delivery
      setTimeout(() => {
        alert('🚚 Free Delivery Weekend Special!\n\n✅ Browse our complete menu\n🆓 No minimum order required\n🚛 Free delivery on all orders\n\nExplore delicious food options!');
      }, 800);
    }, 300);
  };

  const handleTryNow = () => {
    // Close any open modals first
    closeAllModals();
    closeSidebar();
    
    // Show South Indian specialties (Tiffins category)
    showCategory('Tiffins');
    
    // Scroll to menu section
    setTimeout(() => {
      const menuSection = document.querySelector('.categories-section');
      if (menuSection) {
        menuSection.scrollIntoView({ behavior: 'smooth' });
      }
      
      // Show notification about new menu
      setTimeout(() => {
        alert('🥘 New South Indian Menu Launch!\n\n✅ Authentic traditional flavors\n🍛 Fresh Tiffin items available\n⭐ Highly rated specialties\n\nPerfect for breakfast, lunch, or dinner!');
      }, 800);
    }, 300);
  };

  // --- UTILITY FUNCTION TO CLOSE ALL MODALS ---
  const closeAllModals = () => {
    // Close auth modal
    if (elements.authModal) elements.authModal.style.display = 'none';
    if (elements.checkoutModal) elements.checkoutModal.style.display = 'none';
    if (elements.ratingModal) elements.ratingModal.style.display = 'none';
    
    // Close footer modals
    Object.values(modals).forEach(modal => {
      if (modal) modal.style.display = 'none';
    });
  };

  // --- RENDER FUNCTIONS WITH RATINGS ---
  const renderMenuItems = (container, items) => {
    if (!container) return;
    container.innerHTML = '';
    
    if (!items || items.length === 0) {
      container.innerHTML = '<p style="text-align: center; color: #666; padding: 40px;">No items found.</p>';
      return;
    }

    items.forEach(item => {
      const isWished = wishlist.includes(item.id);
      const menuItemEl = document.createElement('div');
      menuItemEl.className = 'menu-item';
      menuItemEl.dataset.id = item.id;
      
      // Add rating badge for highly rated items
      const ratingBadge = item.rating >= 4.5 ? 
        `<div class="rating-badge">
          <span class="rating-star">★</span>
          ${item.rating.toFixed(1)}
        </div>` : '';
      
      menuItemEl.innerHTML = `
        <img src="${item.imageUrl}" alt="${item.name}" class="menu-item-image">
        ${ratingBadge}
        <i class="fa fa-heart wishlist-icon ${isWished ? 'active' : ''}" data-id="${item.id}"></i>
        <div class="menu-item-info">
          <h3>${item.name}</h3>
          <p>${item.desc}</p>
        </div>
        <div class="menu-item-rating">
          <div class="rating-display">
            <div class="rating-stars">${renderStars(item.rating)}</div>
            <span class="rating-text">${item.rating.toFixed(1)} (${item.reviewCount})</span>
          </div>
          <button class="rate-button" data-id="${item.id}">Rate</button>
        </div>
        <div class="menu-item-footer">
          <span class="price">₹${item.price.toFixed(2)}</span>
          <button class="add-to-cart-btn" data-id="${item.id}">Add to Cart</button>
        </div>
      `;
      container.appendChild(menuItemEl);
    });
  };

  const renderCategoryLinks = () => {
    if (!elements.categoryLinksContainer) return;
    elements.categoryLinksContainer.innerHTML = '';
    
    categories.forEach(category => {
      const categoryLink = document.createElement('div');
      categoryLink.className = 'category-item';
      categoryLink.dataset.category = category.name;
      categoryLink.innerHTML = `<img src="${category.iconUrl}" alt="${category.name}" class="category-icon"><span>${category.name}</span>`;
      categoryLink.onclick = () => category.name === 'All' ? showAllItems() : showCategory(category.name);  
      elements.categoryLinksContainer.appendChild(categoryLink);
    });
  };

  // ENHANCED CART RENDER FUNCTION WITH RATINGS
  const renderCart = () => {
    if (!elements.sidebarTitle || !elements.sidebarContent || !elements.sidebarFooter) return;

    elements.sidebarTitle.textContent = 'Your Order';
    elements.sidebarContent.innerHTML = '';
    elements.sidebarFooter.innerHTML = '';

    if (cart.length === 0) {
      elements.sidebarContent.innerHTML = `
        <div style="text-align: center; padding: 40px 20px; color: #666;">
          <i class="fa fa-shopping-cart" style="font-size: 3rem; margin-bottom: 15px; opacity: 0.3;"></i>
          <p>Your cart is empty</p>
          <p style="font-size: 0.9rem;">Add some delicious items!</p>
        </div>
      `;
      return;
    }

    let total = 0;
    cart.forEach(cartItem => {
      const menuItem = menuData.find(item => item.id === cartItem.id);
      if (!menuItem) return;

      const itemTotal = menuItem.price * cartItem.quantity;
      total += itemTotal;
      const isWished = wishlist.includes(menuItem.id);

      const cartItemDiv = document.createElement('div');
      cartItemDiv.className = 'cart-item cart-card';
      cartItemDiv.innerHTML = `
        <div class="cart-card-img-wrap">
          <img src="${menuItem.imageUrl}" alt="${menuItem.name}" class="cart-card-img">
          <i class="fa fa-heart cart-wishlist-icon ${isWished ? 'active' : ''}" data-id="${menuItem.id}" title="Add to wishlist"></i>
        </div>
        <div class="cart-card-body">
          <h4 class="cart-card-title">${menuItem.name}</h4>
          <span class="cart-card-category">${menuItem.category}</span>
          <div class="cart-card-rating">
            <div class="rating-stars">${renderStars(menuItem.rating)}</div>
            <span class="rating-text">${menuItem.rating.toFixed(1)}</span>
          </div>
          <p class="cart-card-price">₹${menuItem.price.toFixed(2)} each</p>
          <div class="cart-card-bottom">
            <div class="quantity-controls">
              <button class="quantity-btn minus-btn" data-id="${menuItem.id}" data-action="decrease">-</button>
              <span class="quantity-display">${cartItem.quantity}</span>
              <button class="quantity-btn plus-btn" data-id="${menuItem.id}" data-action="increase">+</button>
            </div>
            <div class="cart-item-total">
              <span class="item-total-price">₹${itemTotal.toFixed(2)}</span>
              <button class="remove-item-btn" data-id="${menuItem.id}" data-type="cart" title="Remove from cart">&times;</button>
            </div>
          </div>
        </div>
      `;
      elements.sidebarContent.appendChild(cartItemDiv);
    });

    elements.sidebarFooter.innerHTML = `
      <div style="border-top: 2px solid #d32f2f; padding-top: 15px; margin-top: 15px;">
        <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 15px;">
          <h3 style="margin: 0; font-size: 1.2rem;">Total: ₹${total.toFixed(2)}</h3>
        </div>
        <button id="proceed-to-checkout-btn" class="checkout-btn">Proceed to Checkout</button>
      </div>
    `;
  };

  // ENHANCED WISHLIST RENDER FUNCTION WITH RATINGS
  const renderWishlist = () => {
    if (!elements.sidebarTitle || !elements.sidebarContent || !elements.sidebarFooter) return;

    elements.sidebarTitle.textContent = 'Your Wishlist';
    elements.sidebarContent.innerHTML = '';
    elements.sidebarFooter.innerHTML = '';

    if (wishlist.length === 0) {
      elements.sidebarContent.innerHTML = `
        <div style="text-align: center; padding: 40px 20px; color: #666;">
          <i class="fa fa-heart" style="font-size: 3rem; margin-bottom: 15px; opacity: 0.3;"></i>
          <p>Your wishlist is empty</p>
          <p style="font-size: 0.9rem;">Save your favorite items here!</p>
        </div>
      `;
      return;
    }

    wishlist.forEach(itemId => {
      const item = menuData.find(menuItem => menuItem.id === itemId);
      if (!item) return;

      const wishlistItemDiv = document.createElement('div');
      wishlistItemDiv.className = 'wishlist-item wishlist-card';
      wishlistItemDiv.innerHTML = `
        <div class="wishlist-card-img-wrap">
          <img src="${item.imageUrl}" alt="${item.name}" class="wishlist-card-img">
          <button class="remove-item-btn" data-id="${item.id}" data-type="wishlist" title="Remove from wishlist">&times;</button>
        </div>
        <div class="wishlist-card-body">
          <h4 class="wishlist-card-title">${item.name}</h4>
          <span class="wishlist-card-category">${item.category}</span>
          <div class="wishlist-card-rating">
            <div class="rating-stars">${renderStars(item.rating)}</div>
            <span class="rating-text">${item.rating.toFixed(1)} (${item.reviewCount})</span>
          </div>
          <p class="wishlist-card-desc">${item.desc}</p>
          <div class="wishlist-card-bottom">
            <span class="wishlist-card-price">₹${item.price.toFixed(2)}</span>
            <button class="add-to-cart-btn from-wishlist" data-id="${item.id}">Add to Cart</button>
          </div>
        </div>
      `;
      elements.sidebarContent.appendChild(wishlistItemDiv);
    });
  };

  // --- NAVIGATION FUNCTIONS ---
  const updateActiveCategoryButton = (categoryName) => {
    document.querySelectorAll('.category-item').forEach(item => {
      item.classList.toggle('active', item.dataset.category === categoryName);
    });
  };

  const displayBestSellers = () => {
    const bestSellerItems = menuData.filter(item => item.isBestSeller);
    renderMenuItems(elements.mainItemsContainer, bestSellerItems);
    if (elements.mainListTitle) elements.mainListTitle.textContent = 'Best Seller';
    updateActiveCategoryButton('');
  };

  const showAllItems = () => {
    if (elements.mainPageView) elements.mainPageView.style.display = 'block';
    if (elements.categoryPageView) elements.categoryPageView.style.display = 'none';
    renderMenuItems(elements.mainItemsContainer, menuData);
    if (elements.mainListTitle) elements.mainListTitle.textContent = 'All Items';
    updateActiveCategoryButton('All');
  };

  const showMainPage = () => {
    if (elements.searchInput) elements.searchInput.value = '';
    if (elements.mainPageView) elements.mainPageView.style.display = 'block';
    if (elements.categoryPageView) elements.categoryPageView.style.display = 'none';
    displayBestSellers();
    startSlider();
    window.scrollTo(0, 0);
  };

  const showCategory = (categoryName) => {
    if (elements.searchInput) elements.searchInput.value = '';
    if (elements.mainPageView) elements.mainPageView.style.display = 'none';
    if (elements.categoryPageView) elements.categoryPageView.style.display = 'block';
    if (elements.categoryPageTitle) elements.categoryPageTitle.textContent = categoryName;
    
    const categoryItems = menuData.filter(item => item.category === categoryName);
    renderMenuItems(elements.categoryItemsContainer, categoryItems);
    stopSlider();
    updateActiveCategoryButton(categoryName);
    window.scrollTo(0, 0);
  };

  // --- SIDEBAR FUNCTIONS ---
  const openSidebar = (renderFunction) => {
    renderFunction();
    if (elements.sidebar) elements.sidebar.classList.add('active');
    if (elements.overlay) elements.overlay.classList.add('active');
  };

  const closeSidebar = () => {
    if (elements.sidebar) elements.sidebar.classList.remove('active');
    if (elements.overlay) elements.overlay.classList.remove('active');
  };

  // --- AUTH FUNCTIONS ---
  const openAuthModal = () => {
    if (elements.authModal) elements.authModal.style.display = 'flex';
  };

  const closeAuthModal = () => {
    if (elements.authModal) elements.authModal.style.display = 'none';
    document.querySelectorAll('.otp-container').forEach(el => el.style.display = 'none');
    document.querySelectorAll('.send-otp-btn').forEach(el => el.style.display = 'block');
    if (elements.loginForm) elements.loginForm.reset();
    if (elements.signupForm) elements.signupForm.reset();
    simulatedOtp = null;
  };

  // --- CHECKOUT FUNCTIONS ---
  const openCheckoutModal = () => {
    closeSidebar();
    if (elements.checkoutModal) elements.checkoutModal.style.display = 'flex';
  };

  const closeCheckoutModal = () => {
    if (elements.checkoutModal) elements.checkoutModal.style.display = 'none';
  };

  // --- SEARCH FUNCTIONALITY ---
  if (elements.searchInput) {
    elements.searchInput.addEventListener('input', (e) => {
      const searchTerm = e.target.value.trim().toLowerCase();
      
      if (searchTerm === '') {
        displayBestSellers();
        return;
      }

      if (elements.mainPageView) elements.mainPageView.style.display = 'block';
      if (elements.categoryPageView) elements.categoryPageView.style.display = 'none';
      
      const searchResults = menuData.filter(item =>
        item.name.toLowerCase().includes(searchTerm) ||
        item.category.toLowerCase().includes(searchTerm)
      );
      
      if (elements.mainListTitle) elements.mainListTitle.textContent = `Results for "${e.target.value}"`;
      renderMenuItems(elements.mainItemsContainer, searchResults);
      updateActiveCategoryButton('');
    });
  }

  // --- PAYMENT INPUT FORMATTING ---
  const cardNumberInput = document.getElementById('card-number-input');
  if (cardNumberInput) {
    cardNumberInput.addEventListener('input', (e) => {
      let value = e.target.value.replace(/\s/g, '').replace(/[^0-9]/gi, '');
      let formattedValue = value.match(/.{1,4}/g)?.join(' ') || value;
      if (formattedValue.length > 19) formattedValue = formattedValue.substring(0, 19);
      e.target.value = formattedValue;
    });
  }

  const expiryInput = document.getElementById('expiry-input');
  if (expiryInput) {
    expiryInput.addEventListener('input', (e) => {
      let value = e.target.value.replace(/\D/g, '');
      if (value.length >= 2) {
        value = value.substring(0, 2) + '/' + value.substring(2, 4);
      }
      e.target.value = value;
    });
  }

  const cvvInput = document.getElementById('cvv-input');
  if (cvvInput) {
    cvvInput.addEventListener('input', (e) => {
      e.target.value = e.target.value.replace(/[^0-9]/g, '');
    });
  }

  const upiIdInput = document.getElementById('upi-id-input');
  if (upiIdInput) {
    upiIdInput.addEventListener('blur', (e) => {
      const upiPattern = /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+$/;
      if (e.target.value && !upiPattern.test(e.target.value)) {
        e.target.classList.add('error');
        alert('Please enter a valid UPI ID (e.g., user@paytm)');
      } else {
        e.target.classList.remove('error');
      }
    });
  }

  // --- NEWSLETTER FUNCTIONALITY ---
  const newsletterForm = document.getElementById('newsletter-form');
  const newsletterEmail = document.getElementById('newsletter-email');

  if (newsletterForm) {
    newsletterForm.addEventListener('submit', (e) => {
      e.preventDefault();
      
      const email = newsletterEmail.value.trim();
      
      if (!email || !email.includes('@')) {
        alert('Please enter a valid email address.');
        return;
      }
      
      const submitBtn = newsletterForm.querySelector('.newsletter-btn');
      const originalText = submitBtn.innerHTML;
      
      submitBtn.innerHTML = '<i class="fa fa-spinner fa-spin"></i> Subscribing...';
      submitBtn.disabled = true;
      
      setTimeout(() => {
        alert(`🎉 Welcome to Uyyala Jampala Newsletter!\n\nThank you for subscribing with: ${email}\n\nYou'll receive exclusive offers, new menu updates, and special discounts in your inbox.`);
        
        newsletterEmail.value = '';
        submitBtn.innerHTML = '<i class="fa fa-check"></i> Subscribed!';
        submitBtn.style.background = '#4CAF50';
        
        setTimeout(() => {
          submitBtn.innerHTML = originalText;
          submitBtn.style.background = '#333';
          submitBtn.disabled = false;
        }, 3000);
      }, 2000);
    });
  }

  // --- ENHANCED FOOTER FUNCTIONALITY ---
  
  // Modal Management
  const modals = {
    help: document.getElementById('help-modal'),
    tracking: document.getElementById('tracking-modal'),
    giftCard: document.getElementById('gift-card-modal'),
    catering: document.getElementById('catering-modal'),
    partner: document.getElementById('partner-modal'),
    contact: document.getElementById('contact-modal'),
    socialShare: document.getElementById('social-share-modal'),
    offers: document.getElementById('offers-modal')
  };

  const openModal = (modalName) => {
    // Close all other modals first
    closeAllModals();
    closeSidebar();
    
    if (modals[modalName]) {
      modals[modalName].style.display = 'flex';
    }
  };

  const closeModal = (modalName) => {
    if (modals[modalName]) {
      modals[modalName].style.display = 'none';
    }
  };

  // Help Center Functionality
  const helpTabs = document.querySelectorAll('.help-tab');
  helpTabs.forEach(tab => {
    tab.addEventListener('click', () => {
      const targetTab = tab.dataset.tab;
      
      // Update active tab
      helpTabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      
      // Update active content
      document.querySelectorAll('.tab-content').forEach(content => {
        content.classList.remove('active');
      });
      document.getElementById(`${targetTab}-content`).classList.add('active');
    });
  });

  // Order Tracking Functionality
  document.getElementById('track-order-btn').addEventListener('click', () => {
    const orderId = document.getElementById('order-id-input').value.trim();
    const phone = document.getElementById('phone-input').value.trim();
    
    if (!orderId || !phone) {
      alert('Please enter both Order ID and Phone Number');
      return;
    }
    
    if (phone.length !== 10) {
      alert('Please enter a valid 10-digit phone number');
      return;
    }
    
    // Simulate order tracking
    document.getElementById('tracked-order-id').textContent = orderId;
    document.getElementById('tracking-result').style.display = 'block';
    
    // Scroll to result
    document.getElementById('tracking-result').scrollIntoView({ behavior: 'smooth' });
  });

  // Gift Card Functionality
  const amountButtons = document.querySelectorAll('.amount-btn');
  const customAmountInput = document.getElementById('custom-amount');
  let selectedAmount = 0;

  amountButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      amountButtons.forEach(b => b.classList.remove('selected'));
      btn.classList.add('selected');
      selectedAmount = parseInt(btn.dataset.amount);
      customAmountInput.value = '';
    });
  });

  customAmountInput.addEventListener('input', () => {
    amountButtons.forEach(b => b.classList.remove('selected'));
    selectedAmount = parseInt(customAmountInput.value) || 0;
  });

  document.getElementById('purchase-gift-card-btn').addEventListener('click', () => {
    if (selectedAmount < 100) {
      alert('Minimum gift card amount is ₹100');
      return;
    }
    
    if (selectedAmount > 10000) {
      alert('Maximum gift card amount is ₹10,000');
      return;
    }
    
    alert(`🎁 Gift Card Purchase Initiated!\n\nAmount: ₹${selectedAmount}\n\nYou will be redirected to payment gateway.\nThe gift card will be emailed to the recipient after successful payment.`);
    closeModal('giftCard');
  });

  // Catering Form Submission
  document.getElementById('submit-catering-btn').addEventListener('click', (e) => {
    e.preventDefault();
    alert('🍽️ Catering Request Submitted!\n\nThank you for your interest in our catering services.\n\nOur team will contact you within 2 hours to discuss your requirements and provide a detailed quote.\n\nFor urgent requests, please call us at +91 98765 43210');
    closeModal('catering');
  });

  // Partner Registration
  document.getElementById('submit-partner-btn').addEventListener('click', (e) => {
    e.preventDefault();
    alert('🏍️ Partner Application Submitted!\n\nThank you for your interest in becoming a delivery partner.\n\nOur recruitment team will review your application and contact you within 48 hours.\n\nNext steps:\n1. Document verification\n2. Background check\n3. Training session\n4. Welcome kit delivery');
    closeModal('partner');
  });

  // Contact Form Submission
  document.getElementById('contact-form').addEventListener('submit', (e) => {
    e.preventDefault();
    alert('📧 Message Sent Successfully!\n\nThank you for contacting us.\n\nWe have received your message and will respond within 24 hours.\n\nFor urgent matters, please call us at +91 98765 43210 or use WhatsApp chat.');
    closeModal('contact');
    e.target.reset();
  });

  // Social Share Functionality
  document.querySelector('.facebook-share').addEventListener('click', () => {
    const shareUrl = 'https://uyyalajampala.com';
    const shareText = 'Check out Uyyala Jampala - Amazing Indian food delivery!';
    const facebookUrl = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(shareUrl)}&quote=${encodeURIComponent(shareText)}`;
    window.open(facebookUrl, '_blank', 'width=600,height=400');
  });

  document.querySelector('.whatsapp-share').addEventListener('click', () => {
    const shareText = 'Check out Uyyala Jampala - Amazing Indian food delivery! https://uyyalajampala.com';
    const whatsappUrl = `https://wa.me/?text=${encodeURIComponent(shareText)}`;
    window.open(whatsappUrl, '_blank');
  });

  document.querySelector('.twitter-share').addEventListener('click', () => {
    const shareUrl = 'https://uyyalajampala.com';
    const shareText = 'Check out Uyyala Jampala - Amazing Indian food delivery!';
    const twitterUrl = `https://twitter.com/intent/tweet?url=${encodeURIComponent(shareUrl)}&text=${encodeURIComponent(shareText)}`;
    window.open(twitterUrl, '_blank', 'width=600,height=400');
  });

  document.getElementById('copy-link-btn').addEventListener('click', () => {
    const linkInput = document.getElementById('share-link-input');
    linkInput.select();
    linkInput.setSelectionRange(0, 99999);
    navigator.clipboard.writeText(linkInput.value).then(() => {
      const btn = document.getElementById('copy-link-btn');
      const originalText = btn.textContent;
      btn.textContent = 'Copied!';
      btn.style.background = '#4CAF50';
      setTimeout(() => {
        btn.textContent = originalText;
        btn.style.background = '#d32f2f';
      }, 2000);
    });
  });

  // Special Offers Functionality
  document.querySelectorAll('.use-offer-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const code = btn.dataset.code;
      navigator.clipboard.writeText(code).then(() => {
        btn.textContent = 'Copied!';
        btn.style.background = '#4CAF50';
        setTimeout(() => {
          btn.textContent = 'Use Offer';
          btn.style.background = '#d32f2f';
        }, 2000);
      });
      alert(`🎟️ Offer Code Copied!\n\nCode: ${code}\n\nThe code has been copied to your clipboard.\nUse it during checkout to get your discount!`);
    });
  });

  // WhatsApp Contact Button
  document.querySelector('.whatsapp-btn').addEventListener('click', () => {
    const message = 'Hello! I need help with my order from Uyyala Jampala.';
    const whatsappUrl = `https://wa.me/919876543210?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
  });

  // Modal Close Event Listeners
  document.getElementById('close-help-modal-btn').addEventListener('click', () => closeModal('help'));
  document.getElementById('close-tracking-modal-btn').addEventListener('click', () => closeModal('tracking'));
  document.getElementById('close-gift-card-modal-btn').addEventListener('click', () => closeModal('giftCard'));
  document.getElementById('close-catering-modal-btn').addEventListener('click', () => closeModal('catering'));
  document.getElementById('close-partner-modal-btn').addEventListener('click', () => closeModal('partner'));
  document.getElementById('close-contact-modal-btn').addEventListener('click', () => closeModal('contact'));
  document.getElementById('close-social-share-modal-btn').addEventListener('click', () => closeModal('socialShare'));
  document.getElementById('close-offers-modal-btn').addEventListener('click', () => closeModal('offers'));

  // --- EVENT LISTENERS ---
  
  // Hero Slider Event Listeners
  if (nextBtn) nextBtn.addEventListener('click', () => { stopSlider(); nextSlide(); startSlider(); });
  if (prevBtn) prevBtn.addEventListener('click', () => { stopSlider(); prevSlide(); startSlider(); });
  
  dots.forEach((dot, index) => {
    dot.addEventListener('click', () => {
      stopSlider();
      showSlide(index);
      startSlider();
    });
  });

  // Rating Modal Event Listeners
  if (elements.closeRatingModalBtn) {
    elements.closeRatingModalBtn.addEventListener('click', closeRatingModal);
  }

  document.getElementById('cancel-rating-btn').addEventListener('click', closeRatingModal);
  document.getElementById('submit-rating-btn').addEventListener('click', submitRating);

  // Interactive Rating Stars
  document.querySelectorAll('.interactive-rating .rating-star').forEach((star, index) => {
    const rating = index + 1;
    
    star.addEventListener('mouseenter', () => {
      document.querySelectorAll('.interactive-rating .rating-star').forEach((s, i) => {
        s.classList.toggle('hover', i < rating);
      });
    });
    
    star.addEventListener('mouseleave', () => {
      document.querySelectorAll('.interactive-rating .rating-star').forEach(s => {
        s.classList.remove('hover');
      });
    });
    
    star.addEventListener('click', () => {
      selectedRating = rating;
      updateInteractiveRating(rating);
    });
  });

  // ENHANCED CTA BUTTON FUNCTIONALITY
  document.addEventListener('click', (e) => {
    if (e.target.matches('.cta-btn')) {
      const slideIndex = Array.from(slides).findIndex(slide => 
        slide.classList.contains('active')
      );
      
      switch(slideIndex) {
        case 0:
          handleOrderNow();
          break;
        case 1:
          handleExploreMenu();
          break;
        case 2:
          handleTryNow();
          break;
        default:
          const menuSection = document.querySelector('.categories-section');
          if (menuSection) {
            menuSection.scrollIntoView({ behavior: 'smooth' });
          }
      }
    }

    // Handle rating button clicks
    if (e.target.matches('.rate-button')) {
      const itemId = parseInt(e.target.dataset.id);
      openRatingModal(itemId);
    }

    // ENHANCED FOOTER QUICK LINKS FUNCTIONALITY
    if (e.target.closest('.footer-links a')) {
      e.preventDefault();
      const linkText = e.target.closest('.footer-links a').textContent.trim();
      
      switch(linkText) {
        case '🍽️ Menu':
          // Close all modals and show complete menu
          closeAllModals();
          closeSidebar();
          showAllItems();
          setTimeout(() => {
            document.querySelector('.categories-section').scrollIntoView({ behavior: 'smooth' });
          }, 300);
          break;
          
        case '⭐ Best Sellers':
          // Close all modals and show best sellers
          closeAllModals();
          closeSidebar();
          showMainPage();
          setTimeout(() => {
            document.querySelector('.menu-section').scrollIntoView({ behavior: 'smooth' });
          }, 300);
          break;
          
        case '🏷️ Special Offers':
          // Open special offers modal
          openModal('offers');
          break;
          
        case '🎁 Gift Cards':
          // Open gift card modal
          openModal('giftCard');
          break;
          
        case '👥 Catering':
          // Open catering modal
          openModal('catering');
          break;
          
        case '🏍️ Become a Partner':
          // Open partner registration modal
          openModal('partner');
          break;
          
        case '❓ Help Center':
          openModal('help');
          break;
        case '🚛 Track Your Order':
          openModal('tracking');
          break;
        case '↩️ Returns & Refunds':
          alert('📋 Returns & Refunds Policy\n\n• Full refund if order is cancelled within 5 minutes\n• Partial refund for damaged/incorrect items\n• No refund for consumed items\n• Refund processed within 3-5 business days\n• Contact support for refund requests');
          break;
        case '📄 Terms & Conditions':
          alert('📋 Terms & Conditions\n\n• By using our service, you agree to our terms\n• Orders are subject to availability\n• Delivery charges may apply\n• We reserve the right to refuse service\n• Full terms available on our website\n\nFor detailed terms, visit: uyyalajampala.com/terms');
          break;
        case '🛡️ Privacy Policy':
          alert('🔒 Privacy Policy\n\n• We protect your personal information\n• Data used only for order processing\n• No sharing with third parties\n• Secure payment processing\n• Cookie usage for better experience\n\nFor detailed policy, visit: uyyalajampala.com/privacy');
          break;
        case '✉️ Contact Us':
          openModal('contact');
          break;
      }
    }

    // Enhanced social media functionality
    if (e.target.closest('.social-link')) {
      e.preventDefault();
      const platform = e.target.closest('.social-link').classList[1];
      
      switch(platform) {
        case 'facebook':
          openModal('socialShare');
          break;
        case 'instagram':
          alert('📸 Follow us on Instagram!\n\n@uyyalajampala\n\nSee mouth-watering photos of our dishes, behind-the-scenes content, and customer reviews!\n\nIn a real app, this would open Instagram.');
          break;
        case 'twitter':
          openModal('socialShare');
          break;
        case 'youtube':
          alert('📺 Subscribe to our YouTube Channel!\n\n"Uyyala Jampala Kitchen"\n\nWatch cooking videos, chef interviews, and food preparation process!\n\nIn a real app, this would open YouTube.');
          break;
        case 'whatsapp':
          const message = 'Hello! I want to know more about Uyyala Jampala services.';
          const whatsappUrl = `https://wa.me/919876543210?text=${encodeURIComponent(message)}`;
          window.open(whatsappUrl, '_blank');
          break;
      }
    }

    // Handle app download links
    if (e.target.closest('.app-link')) {
      e.preventDefault();
      const appStore = e.target.closest('.app-link').querySelector('img').alt;
      alert(`📱 Redirecting to ${appStore}...\n\nIn a real app, this would open the app store to download our mobile app.`);
    }
  });

  document.addEventListener('click', (e) => {
    // Category item bounce effect
    const categoryItem = e.target.closest('.category-item');
    if (categoryItem) addBounce(categoryItem);

    // Add to cart (from main menu)
    if (e.target.matches('.add-to-cart-btn') && !e.target.matches('.from-wishlist')) {
      if (!isLoggedIn) return openAuthModal();
      
      addBounce(e.target);
      const itemId = parseInt(e.target.dataset.id);
      const existingItem = cart.find(item => item.id === itemId);
      
      if (existingItem) {
        existingItem.quantity++;
      } else {
        cart.push({ id: itemId, quantity: 1 });
      }
      
      updateCounters();
      openSidebar(renderCart);
    }

    // Add to cart from wishlist
    if (e.target.matches('.add-to-cart-btn.from-wishlist')) {
      if (!isLoggedIn) return openAuthModal();
      
      const itemId = parseInt(e.target.dataset.id);
      const item = menuData.find(i => i.id === itemId);
      if (!item) return;
      
      const cartItem = cart.find(ci => ci.id === itemId);
      if (cartItem) {
        cartItem.quantity++;
      } else {
        cart.push({ id: itemId, quantity: 1 });
      }
      
      updateCounters();
      
      e.target.textContent = "Added!";
      e.target.style.background = "#2e7d32";
      setTimeout(() => { 
        e.target.textContent = "Add to Cart"; 
        e.target.style.background = "#4CAF50";
      }, 1100);
    }

    // Toggle wishlist (main menu items)
    if (e.target.matches('.wishlist-icon')) {
      if (!isLoggedIn) return openAuthModal();
      
      addBounce(e.target);
      const itemId = parseInt(e.target.dataset.id);
      
      if (wishlist.includes(itemId)) {
        wishlist = wishlist.filter(id => id !== itemId);
        e.target.classList.remove('active');
      } else {
        wishlist.push(itemId);
        e.target.classList.add('active');
      }
      
      updateCounters();
    }

    // Handle cart wishlist icon clicks
    if (e.target.matches('.cart-wishlist-icon')) {
      const itemId = parseInt(e.target.dataset.id);
      
      if (wishlist.includes(itemId)) {
        wishlist = wishlist.filter(id => id !== itemId);
        e.target.classList.remove('active');
      } else {
        wishlist.push(itemId);
        e.target.classList.add('active');
      }
      
      updateCounters();
      
      const menuHeartIcon = document.querySelector(`.wishlist-icon[data-id="${itemId}"]`);
      if (menuHeartIcon) {
        menuHeartIcon.classList.toggle('active', wishlist.includes(itemId));
      }
    }

    // Handle quantity increase/decrease buttons
    if (e.target.matches('.quantity-btn')) {
      const itemId = parseInt(e.target.dataset.id);
      const action = e.target.dataset.action;
      const cartItem = cart.find(item => item.id === itemId);
      
      if (cartItem) {
        if (action === 'increase') {
          cartItem.quantity++;
        } else if (action === 'decrease') {
          if (cartItem.quantity > 1) {
            cartItem.quantity--;
          } else {
            cart = cart.filter(item => item.id !== itemId);
          }
        }
        
        updateCounters();
        renderCart();
      }
    }

    // Remove items from cart/wishlist
    if (e.target.matches('.remove-item-btn')) {
      const itemId = parseInt(e.target.dataset.id);
      const type = e.target.dataset.type;

      if (type === 'cart') {
        cart = cart.filter(item => item.id !== itemId);
        updateCounters();
        renderCart();
      } else if (type === 'wishlist') {
        wishlist = wishlist.filter(id => id !== itemId);
        updateCounters();
        renderWishlist();
        
        const heartIcon = document.querySelector(`.wishlist-icon[data-id="${itemId}"]`);
        if (heartIcon) heartIcon.classList.remove('active');
        
        const cartHeartIcon = document.querySelector(`.cart-wishlist-icon[data-id="${itemId}"]`);
        if (cartHeartIcon) cartHeartIcon.classList.remove('active');
      }
    }

    // Send OTP
    if (e.target.matches('.send-otp-btn')) {
      const form = e.target.closest('form');
      const emailField = form.querySelector('input[name="email"]');
      
      if (!emailField || !emailField.value.includes('@')) {
        return alert('Please enter a valid email address.');
      }
      
      simulatedOtp = '123456';
      console.log('(FOR DEMO) OTP sent:', simulatedOtp);
      alert('OTP sent to console (Press F12 to view). Demo OTP is: 123456');
      
      const otpContainer = form.querySelector('.otp-container');
      if (otpContainer) otpContainer.style.display = 'block';
      e.target.style.display = 'none';
    }

    // Proceed to checkout
    if (e.target.id === 'proceed-to-checkout-btn') {
      openCheckoutModal();
    }

    // ENHANCED PAYMENT METHOD HANDLING
    if (e.target.matches('input[name="paymentMethod"]')) {
      const paymentMethod = e.target.value;
      const cardDetails = document.getElementById('card-details');
      const upiDetails = document.getElementById('upi-details');
      
      if (paymentMethod === 'Credit Card' || paymentMethod === 'Debit Card') {
        if (cardDetails) cardDetails.style.display = 'block';
        if (upiDetails) upiDetails.style.display = 'none';
      } else if (paymentMethod === 'Google Pay' || paymentMethod === 'PhonePe' || paymentMethod === 'UPI') {
        if (cardDetails) cardDetails.style.display = 'none';
        if (upiDetails) upiDetails.style.display = 'block';
      } else {
        if (cardDetails) cardDetails.style.display = 'none';
        if (upiDetails) upiDetails.style.display = 'none';
      }
    }

    // Handle UPI button clicks
    if (e.target.matches('.upi-btn')) {
      const upiType = e.target.dataset.upi;
      
      if (upiType === 'gpay') {
        alert('🔄 Redirecting to Google Pay...\n\nIn a real app, this would open Google Pay with your order details.');
      } else if (upiType === 'phonepe') {
        alert('🔄 Redirecting to PhonePe...\n\nIn a real app, this would open PhonePe with your order details.');
      }
    }

    // Use current location
    if (e.target.id === 'use-location-btn') {
      if (!navigator.geolocation) {
        return alert('Geolocation is not supported by this browser.');
      }

      e.target.textContent = 'Fetching Location...';
      e.target.disabled = true;

      navigator.geolocation.getCurrentPosition(
        async (position) => {
          try {
            const { latitude, longitude } = position.coords;
            const response = await fetch(`https://nominatim.openstreetmap.org/reverse?format=jsonv2&lat=${latitude}&lon=${longitude}`);
            const data = await response.json();
            const address = data.address || {};

            const form = elements.checkoutForm;
            if (form) {
              const fields = {
                addressLine1: address.road || address.street || '',
                dNo: address.house_number || '',
                area: address.suburb || address.neighbourhood || address.quarter || '',
                street: address.road || address.street || '',
                city: address.city || address.town || address.village || '',
                state: address.state || address.region || '',
                country: address.country || ''
              };

              Object.entries(fields).forEach(([fieldName, value]) => {
                const input = form.querySelector(`[name="${fieldName}"]`);
                if (input) input.value = value;
              });
            }

            alert('📍 Location details filled automatically!');
          } catch (error) {
            console.error('Geocoding error:', error);
            alert('Unable to fetch address details. Please enter manually.');
          }

          e.target.textContent = 'Use Current Location';
          e.target.disabled = false;
        },
        (error) => {
          console.error('Geolocation error:', error);
          alert('Unable to get your location. Please check your browser permissions.');
          e.target.textContent = 'Use Current Location';
          e.target.disabled = false;
        }
      );
    }
  });

  // Form submission handlers
  if (elements.loginForm) {
    elements.loginForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const otpField = e.target.querySelector('input[name="otp"]');
      
      if (!otpField || otpField.value !== simulatedOtp) {
        return alert('Invalid OTP. Please try again.');
      }

      isLoggedIn = true;
      if (elements.profileBtn) elements.profileBtn.innerHTML = '<i class="fa fa-user"></i> Welcome!';
      closeAuthModal();
      alert('✅ Login successful!');
    });
  }

  if (elements.signupForm) {
    elements.signupForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const otpField = e.target.querySelector('input[name="otp"]');
      
      if (!otpField || otpField.value !== simulatedOtp) {
        return alert('Invalid OTP. Please try again.');
      }

      isLoggedIn = true;
      if (elements.profileBtn) elements.profileBtn.innerHTML = '<i class="fa fa-user"></i> Welcome!';
      closeAuthModal();
      alert('✅ Account created successfully!');
    });
  }

  if (elements.checkoutForm) {
    elements.checkoutForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const formData = new FormData(elements.checkoutForm);
      
      const orderDetails = {
        address: `${formData.get('dNo')}, ${formData.get('street')}, ${formData.get('area')}, ${formData.get('city')}, ${formData.get('state')}, ${formData.get('country')}`,
        payment: formData.get('paymentMethod'),
        coupon: formData.get('couponCode') || 'None',
        items: cart.length,
        total: cart.reduce((total, item) => {
          const menuItem = menuData.find(m => m.id === item.id);
          return total + (menuItem ? menuItem.price * item.quantity : 0);
        }, 0)
      };

      let paymentInfo = '';
      if (orderDetails.payment === 'Credit Card' || orderDetails.payment === 'Debit Card') {
        const cardNumber = formData.get('cardNumber');
        if (cardNumber) {
          paymentInfo = `\n💳 ${orderDetails.payment}: ****${cardNumber.slice(-4)}`;
        }
      } else if (orderDetails.payment === 'Google Pay' || orderDetails.payment === 'PhonePe' || orderDetails.payment === 'UPI') {
        const upiId = formData.get('upiId');
        if (upiId) {
          paymentInfo = `\n💰 ${orderDetails.payment}: ${upiId}`;
        } else {
          paymentInfo = `\n💰 ${orderDetails.payment}`;
        }
      } else {
        paymentInfo = `\n💰 ${orderDetails.payment}`;
      }

      alert(`🎉 Order Placed Successfully!\n\n📦 Items: ${orderDetails.items}\n💰 Total: ₹${orderDetails.total.toFixed(2)}${paymentInfo}\n\n📍 Delivery Address:\n${orderDetails.address}\n\n🎫 Coupon: ${orderDetails.coupon}\n\nThank you for choosing Uyyala Jampala! 🍽️`);

      cart = [];
      updateCounters();
      closeCheckoutModal();
    });
  }

  // Button event listeners
  if (elements.cartBtn) {
    elements.cartBtn.addEventListener('click', (e) => {
      e.preventDefault();
      isLoggedIn ? openSidebar(renderCart) : openAuthModal();
    });
  }

  if (elements.wishlistBtn) {
    elements.wishlistBtn.addEventListener('click', (e) => {
      e.preventDefault();
      isLoggedIn ? openSidebar(renderWishlist) : openAuthModal();
    });
  }

  if (elements.closeSidebarBtn) elements.closeSidebarBtn.addEventListener('click', closeSidebar);
  if (elements.overlay) elements.overlay.addEventListener('click', closeSidebar);

  if (elements.profileBtn) {
    elements.profileBtn.addEventListener('click', (e) => {
      e.preventDefault();
      if (!isLoggedIn) openAuthModal();
    });
  }

  if (elements.showSignupBtn) {
    elements.showSignupBtn.addEventListener('click', (e) => {
      e.preventDefault();
      if (elements.loginFormContainer) elements.loginFormContainer.style.display = 'none';
      if (elements.signupFormContainer) elements.signupFormContainer.style.display = 'block';
    });
  }

  if (elements.showLoginBtn) {
    elements.showLoginBtn.addEventListener('click', (e) => {
      e.preventDefault();
      if (elements.signupFormContainer) elements.signupFormContainer.style.display = 'none';
      if (elements.loginFormContainer) elements.loginFormContainer.style.display = 'block';
    });
  }

  if (elements.closeAuthModalBtn) elements.closeAuthModalBtn.addEventListener('click', closeAuthModal);

  const closeCheckoutModalBtn = document.getElementById('close-checkout-modal-btn');
  if (closeCheckoutModalBtn) closeCheckoutModalBtn.addEventListener('click', closeCheckoutModal);

  if (elements.backToMainBtn) elements.backToMainBtn.addEventListener('click', showMainPage);

  // Modal overlay clicks
  window.addEventListener('click', (e) => {
    if (e.target === elements.authModal) closeAuthModal();
    if (e.target === elements.checkoutModal) closeCheckoutModal();
    if (e.target === elements.ratingModal) closeRatingModal();
  });

  // Close modals when clicking overlay
  Object.values(modals).forEach(modal => {
    if (modal) {
      modal.addEventListener('click', (e) => {
        if (e.target === modal) {
          modal.style.display = 'none';
        }
      });
    }
  });

  // --- INITIALIZATION ---
  renderCategoryLinks();
  showMainPage();
  updateCounters();

  console.log('🍽️ Uyyala Jampala App Initialized Successfully with Enhanced Button Functionality! ⭐🚀');
});
