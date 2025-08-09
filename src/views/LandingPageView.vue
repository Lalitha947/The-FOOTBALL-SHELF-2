<template>
  <div class="home-page">
    <header class="header">
      <div class="header-top">
        <img src="@/assets/company logo.png" alt="thefootballshelf  logo" width="150px" length="120px">
        <div class="action-icons">
          <div class="account-dropdown">
            <button class="icon-btn" @click="toggleAccountDropdown">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
                <circle cx="12" cy="7" r="4"></circle>
              </svg>
            </button>
            <div v-if="showAccountDropdown" class="dropdown-content">
              <a href="#" @click.prevent="navigateToAccount">My Account</a>
              <a href="#" @click.prevent="logout">Logout</a>
            </div>
          </div>
          <button class="icon-btn" @click="toggleWishlist">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
            </svg>
            <span v-if="wishlistCount > 0" class="badge">{{ wishlistCount }}</span>
          </button>
          <button class="icon-btn" @click="toggleCart">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <circle cx="9" cy="21" r="1"></circle>
              <circle cx="20" cy="21" r="1"></circle>
              <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path>
            </svg>
            <span v-if="cartCount > 0" class="badge">{{ cartCount }}</span>
          </button>
        </div>
      </div>
      <!-- <nav class="nav">
        <a
          href="#"
          class="nav-link"
          :class="{ 'active': activeCategory === 'men' }"
          @click.prevent="setActiveCategory('men')"
        >
          Men
        </a>
        <a
          href="#"
          class="nav-link"
          :class="{ 'active': activeCategory === 'women' }"
          @click.prevent="setActiveCategory('women')"
        >
          Women
        </a>
        <a
          href="#"
          class="nav-link"
          :class="{ 'active': activeCategory === 'kids' }"
          @click.prevent="setActiveCategory('kids')"
        >
          Kids
        </a>
      </nav> -->
      <nav class="nav">
    <router-link to="/" class="nav-link">Home</router-link>
    <router-link to="/mens" class="nav-link">Men</router-link>
    <router-link to="/womens" class="nav-link">Women</router-link>
    <router-link to="/kids" class="nav-link">Kids</router-link>
  </nav>
    </header>
    
    <!-- Side Panels -->
    <div class="side-panel cart-panel" :class="{ 'active': showCart }">
      <div class="panel-header">
        <h3>Your Cart</h3>
        <button @click="toggleCart" class="close-btn">&times;</button>
      </div>
      <div class="panel-content">
        <div v-if="cartItems.length === 0" class="empty-message">
          Your cart is empty
        </div>
        <div v-else>
          <div v-for="(item, index) in cartItems" :key="index" class="cart-item">
            <img :src="item.image" :alt="item.name" class="item-image">
            <div class="item-details">
              <h4>{{ item.name }}</h4>
              <p>${{ item.price }}</p>
              <div class="quantity-controls">
                <button @click="decreaseQuantity(item)">-</button>
                <span>{{ item.quantity }}</span>
                <button @click="increaseQuantity(item)">+</button>
              </div>
            </div>
            <button @click="removeFromCart(index)" class="remove-btn">&times;</button>
          </div>
          <div class="cart-total">
            <p>Total: ${{ cartTotal }}</p>
            <button class="checkout-btn" @click="checkout">Checkout</button>
          </div>
        </div>
      </div>
    </div>
    <div class="side-panel wishlist-panel" :class="{ 'active': showWishlist }">
      <div class="panel-header">
        <h3>Your Wishlist</h3>
        <button @click="toggleWishlist" class="close-btn">&times;</button>
      </div>
      <div class="panel-content">
        <div v-if="wishlistItems.length === 0" class="empty-message">
          Your wishlist is empty
        </div>
        <div v-else>
          <div v-for="(item, index) in wishlistItems" :key="index" class="wishlist-item">
            <img :src="item.image" :alt="item.name" class="item-image">
            <div id="app">
            <nav class="navbar">
              <router-link to="/" class="nav-link">Home</router-link>
              <router-link to="/mens" class="nav-link">Men</router-link>
              <router-link to="/womens" class="nav-link">Women</router-link>
              <router-link to="/kids" class="nav-link">Kids</router-link>
            </nav>
            <div class="item-details">
              <h4>{{ item.name }}</h4>
              <p>${{ item.price }}</p>
              <button @click="addToCart(item)" class="add-to-cart-btn">Add to Cart</button>
            </div>
            <button @click="removeFromWishlist(index)" class="remove-btn">&times;</button>
          </div>
        </div>
      </div>
    </div>
    <!-- Overlay when panels are open -->
    <div class="overlay" :class="{ 'active': showCart || showWishlist }" @click="closeAllPanels"></div>

    <!-- This will display your current route's component -->
    <router-view />
  </div>
    <!-- Hero Section with Image Tag -->
    <section class="hero">
      <img
        class="hero-image"
        src="@/assets/ecommerce cp (1).png"
        alt="Football gear collection"
      >
      <div class="hero-overlay"></div>
      <div class="hero-content">
        <h2 class="hero-title">New Season Collection</h2>
        <p class="hero-subtitle">Discover the latest football gear for all players</p>
        <button class="hero-button" @click="scrollToProducts">Shop Now</button>
      </div>
    </section>

    <main class="main-content" ref="productsSection">
      <h1 class="main-title">THE FOOTBALL SHELF</h1>
      <div class="category-content">
        <div class="products-grid">
          <div
            v-for="(product, index) in filteredProducts"
            :key="index"
            class="product-card"
          >
            <div class="product-image-container">
              <img :src="product.image" :alt="product.name" class="product-image">
              <button
                @click="toggleWishlistItem(product)"
                class="wishlist-btn"
                :class="{ 'active': isInWishlist(product) }"
              >
                :hearts:
              </button>
            </div>
            <div class="product-info">
              <h3>{{ product.name }}</h3>
              <p class="product-price">R{{ product.price }}</p>
              <button @click="addToCart(product)" class="add-to-cart-btn">Add to Cart</button>
            </div>
          </div>
        </div>
        <div v-if="filteredProducts.length === 0" class="empty-category">
          <p>No products found in this category.</p>
        </div>
      </div>
    </main>
    <footer class="footer">
      <div class="footer-content">
        <div class="sponsor">Fly Emirates</div>
        <div class="footer-links">
          <a href="#">About Us</a>
          <a href="#">Contact</a>
          <a href="#">Shipping Policy</a>
          <a href="#">Returns</a>
        </div>
        <div class="social-icons">
          <a href="#"><i class="fab fa-facebook"></i></a>
          <a href="#"><i class="fab fa-twitter"></i></a>
          <a href="#"><i class="fab fa-instagram"></i></a>
        </div>
      </div>
    </footer>
  </div>
</template>
<script>
import { ref, computed } from 'vue';
export default {
  name: 'HomePage',
  setup() {
    // State management
    const activeCategory = ref(null);
    const showCart = ref(false);
    const showWishlist = ref(false);
    const showAccountDropdown = ref(false);
    const productsSection = ref(null);
    // Sample product data
    const products = ref([
      {
        id: 1,
        name: 'Men\'s Football Jersey',
        price: 490.99,
        category: 'men',
        image: '/images/mens-jersey.jpg'
      },
      {
        id: 2,
        name: 'Women\'s Football Cleats',
        price: 790.99,
        category: 'women',
        image: '/images/womens-cleats.jpg'
      },
      {
        id: 3,
        name: 'Kids Football',
        price: 240.99,
        category: 'kids',
        image: '/images/kids-ball.jpg'
      },
      {
        id: 4,
        name: 'Men\'s Football Shorts',
        price: 290.99,
        category: 'men',
        image: '/images/mens-shorts.jpg'
      },
      {
        id: 5,
        name: 'Women\'s Training Top',
        price: 390.99,
        category: 'women',
        image: '/images/womens-top.jpg'
      },
      {
        id: 6,
        name: 'Kids Goalkeeper Gloves',
        price: 190.99,
        category: 'kids',
        image: '/images/kids-gloves.jpg'
      }
    ]);
    // Cart functionality
    const cartItems = ref([]);
    const cartCount = computed(() => {
      return cartItems.value.reduce((total, item) => total + item.quantity, 0);
    });
    const cartTotal = computed(() => {
      return cartItems.value.reduce((total, item) => total + (item.price * item.quantity), 0).toFixed(2);
    });
    // Wishlist functionality
    const wishlistItems = ref([]);
    const wishlistCount = computed(() => wishlistItems.value.length);
    // Filtered products based on category
    const filteredProducts = computed(() => {
      if (!activeCategory.value) return products.value;
      return products.value.filter(product => product.category === activeCategory.value);
    });
    // Methods
    const setActiveCategory = (category) => {
      activeCategory.value = category;
      scrollToProducts();
    };
    const toggleCart = () => {
      showCart.value = !showCart.value;
      showWishlist.value = false;
      showAccountDropdown.value = false;
    };
    const toggleWishlist = () => {
      showWishlist.value = !showWishlist.value;
      showCart.value = false;
      showAccountDropdown.value = false;
    };
    const toggleAccountDropdown = () => {
      showAccountDropdown.value = !showAccountDropdown.value;
      showCart.value = false;
      showWishlist.value = false;
    };
    const closeAllPanels = () => {
      showCart.value = false;
      showWishlist.value = false;
      showAccountDropdown.value = false;
    };
    const addToCart = (product) => {
      const existingItem = cartItems.value.find(item => item.id === product.id);
      if (existingItem) {
        existingItem.quantity++;
      } else {
        cartItems.value.push({
          ...product,
          quantity: 1
        });
      }
      // Show cart panel when adding an item
      showCart.value = true;
    };
    const removeFromCart = (index) => {
      cartItems.value.splice(index, 1);
    };
    const increaseQuantity = (item) => {
      item.quantity++;
    };
    const decreaseQuantity = (item) => {
      if (item.quantity > 1) {
        item.quantity--;
      } else {
        const index = cartItems.value.findIndex(cartItem => cartItem.id === item.id);
        if (index !== -1) {
          cartItems.value.splice(index, 1);
        }
      }
    };
    const toggleWishlistItem = (product) => {
      const index = wishlistItems.value.findIndex(item => item.id === product.id);
      if (index === -1) {
        wishlistItems.value.push(product);
      } else {
        wishlistItems.value.splice(index, 1);
      }
    };
    const isInWishlist = (product) => {
      return wishlistItems.value.some(item => item.id === product.id);
    };
    const removeFromWishlist = (index) => {
      wishlistItems.value.splice(index, 1);
    };
    const checkout = () => {
      alert(`Checkout complete! Total: $${cartTotal.value}`);
      cartItems.value = [];
      showCart.value = false;
    };
    const navigateToAccount = () => {
      alert('Navigate to account page');
      showAccountDropdown.value = false;
    };
    const logout = () => {
      alert('Logged out successfully');
      showAccountDropdown.value = false;
    };
    const scrollToProducts = () => {
      if (productsSection.value) {
        productsSection.value.scrollIntoView({ behavior: 'smooth' });
      }
    };
    return {
      activeCategory,
      showCart,
      showWishlist,
      showAccountDropdown,
      productsSection,
      cartItems,
      cartCount,
      cartTotal,
      wishlistItems,
      wishlistCount,
      filteredProducts,
      setActiveCategory,
      toggleCart,
      toggleWishlist,
      toggleAccountDropdown,
      closeAllPanels,
      addToCart,
      removeFromCart,
      increaseQuantity,
      decreaseQuantity,
      toggleWishlistItem,
      isInWishlist,
      removeFromWishlist,
      checkout,
      navigateToAccount,
      logout,
      scrollToProducts
    };
  }
}
</script>
9:44
<style scoped>
.home-page {
  display: flex;
  flex-direction: column;
  min-height: 100vh;
  font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
  position: relative;
}
.header {
  display: flex;
  flex-direction: column;
  padding: 1rem 2rem;
  background-color: #F8F8F8;
  border-bottom: 1px solid #EAEAEA;
  /* position: sticky; */
  top: 0;
  z-index: 100;
}
.header-top {
  display: flex;
  justify-content: center;
  align-items: center;
  margin-bottom: 1rem;
  position: relative;
}
.logo {
  font-size: 1.8rem;
  font-weight: bold;
  text-align: left;
  flex-grow: 1;
  color: #000000;
  justify-content: center;
}
.action-icons {
  display: flex;
  gap: 1.5rem;
  position: absolute; /* Changed from relative to absolute */
  right: 2rem; /* Position from the right */
  top: 50%; /* Center vertically */
  transform: translateY(-50%); /* Center vertically */
}
.icon-btn {
  background: none;
  border: none;
  cursor: pointer;
  padding: 0.5rem;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #333;
  transition: all 0.3s ease;
  position: relative;
}
.icon-btn:hover {
  color: #666;
  transform: scale(1.1);
}
.badge {
  position: absolute;
  top: 0;
  right: 0;
  background-color: #E74C3C;
  color: white;
  border-radius: 50%;
  width: 18px;
  height: 18px;
  font-size: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
}
.account-dropdown {
  position: relative;
}
.dropdown-content {
  display: none;
  position: absolute;
  right: 0;
  background-color: #F9F9F9;
  min-width: 160px;
  box-shadow: 0px 8px 16px 0px rgba(0,0,0,0.2);
  z-index: 1;
  border-radius: 4px;
  overflow: hidden;
}
.dropdown-content a {
  color: #333;
  padding: 12px 16px;
  text-decoration: none;
  display: block;
  transition: background-color 0.3s;
}
.dropdown-content a:hover {
  background-color: #F1F1F1;
}
.account-dropdown:hover .dropdown-content {
  display: block;
}
.nav {
  display: flex;
  justify-content: center;
  gap: 2rem;
  padding: 0.5rem 0;
}
.nav-link {
  text-decoration: none;
  color: #333;
  font-weight: 500;
  padding: 0.5rem 1rem;
  border-radius: 4px;
  transition: all 0.3s ease;
}
.nav-link:hover {
  background-color: #F0F0F0;
}
.nav-link.active {
  background-color: #333;
  color: white;
}
/* Hero Section */
.hero {
  position: relative;
  height: 350px;
  width: 100%;
  overflow: hidden;
  margin-bottom: 2rem;
}
.hero-image {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}
.hero-overlay {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: linear-gradient(to right, rgba(0,0,0,0.7), rgba(0,0,0,0.3));
}
.hero-content {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  text-align: center;
  color: white;
  z-index: 2;
  width: 100%;
  max-width: 800px;
  padding: 0 2rem;
}
.hero-title {
  font-size: 3rem;
  margin-bottom: 1rem;
  text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.5);
}
.hero-subtitle {
  font-size: 1.5rem;
  margin-bottom: 2rem;
  text-shadow: 1px 1px 2px rgba(0, 0, 0, 0.5);
}
.hero-button {
  background-color: #fff;
  color: #333;
  border: none;
  padding: 0.8rem 2rem;
  font-size: 1.1rem;
  font-weight: bold;
  border-radius: 4px;
  cursor: pointer;
  transition: all 0.3s ease;
}
.hero-button:hover {
  background-color: #F0F0F0;
  transform: translateY(-2px);
}
/* Main Content */
.main-content {
  flex: 1;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  background-color: #fff;
  padding: 2rem;
}
.main-title {
  font-size: 3rem;
  text-align: center;
  margin-bottom: 2rem;
  color: #333;
}
.category-content {
  text-align: center;
  max-width: 1200px;
  margin: 0 auto;
  width: 100%;
}
.products-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
  gap: 2rem;
  padding: 1rem;
}
.product-card {
  background-color: #fff;
  border-radius: 8px;
  overflow: hidden;
  box-shadow: 0 4px 8px rgba(0,0,0,0.1);
  transition: transform 0.3s ease;
}
.product-card:hover {
  transform: translateY(-5px);
}
.product-image-container {
  position: relative;
  height: 200px;
  overflow: hidden;
}
.product-image {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.3s ease;
}
.product-card:hover .product-image {
  transform: scale(1.05);
}
.wishlist-btn {
  position: absolute;
  top: 10px;
  right: 10px;
  background-color: rgba(255,255,255,0.8);
  border: none;
  width: 30px;
  height: 30px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  font-size: 16px;
  color: #ccc;
  transition: all 0.3s ease;
}
.wishlist-btn:hover, .wishlist-btn.active {
  color: #E74C3C;
}
.product-info {
  padding: 1rem;
  text-align: left;
}
.product-info h3 {
  margin: 0 0 0.5rem 0;
  font-size: 1.1rem;
  color: #333;
}
.product-price {
  font-weight: bold;
  color: #E74C3C;
  margin-bottom: 1rem;
}
.add-to-cart-btn {
  width: 100%;
  padding: 0.5rem;
  background-color: #333;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  transition: background-color 0.3s;
}
.add-to-cart-btn:hover {
  background-color: #555;
}
.empty-category {
  padding: 2rem;
  color: #666;
}
/* Side Panels */
.side-panel {
  position: fixed;
  top: 0;
  width: 350px;
  height: 100%;
  background-color: #fff;
  box-shadow: -2px 0 10px rgba(0,0,0,0.1);
  transition: transform 0.3s ease;
  z-index: 1000;
  display: flex;
  flex-direction: column;
}
.cart-panel {
  right: -350px;
}
.cart-panel.active {
  transform: translateX(-350px);
}
.wishlist-panel {
  right: -350px;
}
.wishlist-panel.active {
  transform: translateX(-350px);
}
.panel-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 1rem;
  border-bottom: 1px solid #eee;
}
.panel-header h3 {
  margin: 0;
  font-size: 1.2rem;
}
.close-btn {
  background: none;
  border: none;
  font-size: 1.5rem;
  cursor: pointer;
  color: #666;
}
.panel-content {
  flex: 1;
  overflow-y: auto;
  padding: 1rem;
}
.empty-message {
  padding: 2rem;
  text-align: center;
  color: #666;
}
.cart-item, .wishlist-item {
  display: flex;
  margin-bottom: 1rem;
  padding-bottom: 1rem;
  border-bottom: 1px solid #eee;
  position: relative;
}
.item-image {
  width: 80px;
  height: 80px;
  object-fit: cover;
  border-radius: 4px;
  margin-right: 1rem;
}
.item-details {
  flex: 1;
}
.item-details h4 {
  margin: 0 0 0.5rem 0;
  font-size: 1rem;
}
.item-details p {
  margin: 0 0 0.5rem 0;
  color: #E74C3C;
  font-weight: bold;
}
.quantity-controls {
  display: flex;
  align-items: center;
  gap: 0.5rem;
}
.quantity-controls button {
  width: 25px;
  height: 25px;
  border: 1px solid #ddd;
  background-color: #F9F9F9;
  cursor: pointer;
  border-radius: 4px;
}
.remove-btn {
  position: absolute;
  top: 0;
  right: 0;
  background: none;
  border: none;
  font-size: 1.2rem;
  color: #999;
  cursor: pointer;
}
.cart-total {
  padding: 1rem;
  border-top: 1px solid #eee;
  display: flex;
  justify-content: space-between;
  align-items: center;
}
.cart-total p {
  font-weight: bold;
  font-size: 1.1rem;
  margin: 0;
}
.checkout-btn {
  padding: 0.5rem 1rem;
  background-color: #E74C3C;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  transition: background-color 0.3s;
}
.checkout-btn:hover {
  background-color: #C0392B;
}
/* Overlay */
.overlay {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-color: rgba(0,0,0,0.5);
  z-index: 999;
  opacity: 0;
  pointer-events: none;
  transition: opacity 0.3s ease;
}
.overlay.active {
  opacity: 1;
  pointer-events: all;
}
/* Footer */
.footer {
  padding: 2rem 1rem;
  background-color: #333;
  color: white;
}
.footer-content {
  max-width: 1200px;
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 1.5rem;
}
.sponsor {
  font-size: 1.5rem;
  font-weight: bold;
  color: #fff;
}
.footer-links {
  display: flex;
  gap: 1.5rem;
  flex-wrap: wrap;
  justify-content: center;
}
.footer-links a {
  color: #fff;
  text-decoration: none;
  transition: color 0.3s;
}
.footer-links a:hover {
  color: #ccc;
}
.social-icons {
  display: flex;
  gap: 1rem;
}
.social-icons a {
  color: white;
  font-size: 1.2rem;
  transition: color 0.3s;
}
.social-icons a:hover {
  color: #ccc;
}
/* Responsive adjustments */
@media (max-width: 768px) {
  .header {
    padding: 1rem;
  }
  .logo {
    font-size: 1.5rem;
  }
  .hero-title {
    font-size: 2rem;
  }
  .hero-subtitle {
    font-size: 1.2rem;
  }
  .main-title {
    font-size: 2rem;
  }
  .products-grid {
    grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
  }
  .side-panel {
    width: 300px;
  }
  .cart-panel.active {
    transform: translateX(-300px);
  }
  .wishlist-panel.active {
    transform: translateX(-300px);
  }
}
@media (max-width: 480px) {
  .nav {
    gap: 0.5rem;
  }
  .nav-link {
    padding: 0.5rem;
  }
  .hero {
    height: 400px;
  }
  .hero-title {
    font-size: 1.8rem;
  }
  .hero-subtitle {
    font-size: 1rem;
  }
  .hero-button {
    padding: 0.6rem 1.5rem;
    font-size: 1rem;
  }
  .products-grid {
    grid-template-columns: 1fr;
  }
  .side-panel {
    width: 280px;
  }
  .cart-panel.active {
    transform: translateX(-280px);
  }
  .wishlist-panel.active {
    transform: translateX(-280px);
  }
}
/* .nav {
  display: flex;
  justify-content: center;
  gap: 2rem;
  padding: 0.5rem 0 1rem;
  background-color: #f8f8f8;
  border-top: 1px solid #eaeaea;
  border-bottom: 1px solid #eaeaea;
}

.nav-link {
  text-decoration: none;
  color: #333;
  font-weight: 500;
  padding: 0.5rem 1rem;
  border-radius: 4px;
  transition: all 0.3s ease;
}

.nav-link:hover {
  background-color: #f0f0f0;
}

.nav-link.active {
  background-color: #333;
  color: white;
} */

</style>





