<template>
  <div class="mens">
    <header class="header">
      <div class="header-icons">
        <img src="https://img.icons8.com/ios-filled/50/000000/user-male-circle.png" alt="Profile" />
      </div>
      <div class="logo-section">
        <img src="@/assets/company logo.png" alt="Logo" class="logo" />
      </div>
      <div class="header-icons">
        <img src="https://img.icons8.com/ios/50/search--v1.png" alt="Search" />
        <img src="https://img.icons8.com/ios/50/like--v1.png" alt="Wishlist" />
        <img src="https://img.icons8.com/ios/50/shopping-cart--v1.png" alt="Cart" />
      </div>
    </header><br>
    <h2 class="section-title">Men</h2>
    <div class="filters">
      <button class="filter-btn">Teams <img class="img" src="https://img.icons8.com/ios/20/filter--v1.png" alt="Filter"></button>
      <button class="filter-btn">Leagues <img class="img" src="https://img.icons8.com/ios/20/filter--v1.png" alt="Filter"></button>
    </div>
    <div class="product-cards">
      <div class="product-list" v-for="product in products" :key="product.id">
        <div class="product-card">
          <div class="product-image">
            <!-- Example: <img :src="product.image" alt="Product Image" /> -->
          </div>
          <div class="product-actions">
            <button class="add-btn">ADD TO CART</button>
            <button class="fav-btn">
              <img src="https://img.icons8.com/ios/30/like--v1.png" alt="Favorite" />
            </button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: "MensProduct",
  data() {
    return {
      products: [
        { id: 1 },
        { id: 2 },
        { id: 3 },
        { id: 4 },
        { id: 5 },
        { id: 6 },
        { id: 7 },
        { id: 8 },
        { id: 9 },
        { id: 10 },
        { id: 11 },
        { id: 12 },
        
      ]
    };
  }
};
</script>
<style scoped>
.header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 16px 24px 0 24px;
  background: #fff;
  box-shadow: 0 4px 8px 0 rgba(0,0,0,0.2);
}
.logo-section {
  display: flex;
  align-items: center;
  flex-direction: column;
}
.logo {
  width: 400px;
  margin-bottom: 4px;
}
.header-icons{
  margin-bottom: 15px;
}
.header-icons img {
  width: 40px;
  margin-left: 16px;
  cursor: pointer;
}
.section-title {
  text-align: center;
  font-size: 3rem;
  margin: 13px 0 8px 0;
}
.filters {
  display: flex;
  gap: 12px;
  justify-content: flex-start;
  margin: 0 0 24px 24px;
  
}
.filter-btn {
  border: 1px solid #222;
  background: #fff;
  padding: 8px 20px;
  font-size: 1rem;
  display: flex;
  align-items: center;
  gap: 8px;
  cursor: pointer;
  border-radius: 4px;
  transition: background 0.2s, color 0.2s;
}
.filter-btn:hover {
  background: #222;
  color: #fff;
}
/* .img{
  color: black;
} */
 .product-list {
  display: flex;
  gap: 24px;
  justify-content: flex-start;
  margin: 0 24px;
}
.product-card {
  background: #eee;
  width: 350px;
  height: 400px;
  display: flex;
  flex-direction: column;
  justify-content: flex-end;
  border-radius: 4px;
  overflow: hidden;
}
.product-image {
  flex: 1;
  background: #d3d3d3;
}
.product-actions {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 16px;
  justify-content: center;
}

.add-btn {
  background: #000;
  color: #fff;
  border: none;
  padding: 12px 24px;
  font-size: 1.1rem;
  cursor: pointer;
  border-radius: 4px;
  transition: background 0.2s;
}
.add-btn:hover {
  background: #222;
}

.fav-btn {
  background: #eee;
  border: 1px solid #ccc;
  padding: 8px 12px;
  cursor: pointer;
  border-radius: 4px;
  transition: background 0.2s, border 0.2s;
  display: flex;
  align-items: center;
}
.fav-btn:hover {
  background: #ffd6e0;
  border: 1px solid #ff69b4;
}
.product-cards {
  display: flex;
  flex-wrap: wrap;
  gap: 24px;
  justify-content: center;
  margin: 0 24px;
}
</style>
