<template>
  <div id="app">
    <!-- <nav class="navbar">
      <router-link to="/" class="nav-link">Home</router-link>
      <router-link to="/mens" class="nav-link">Men</router-link>
      <router-link to="/womens" class="nav-link">Women</router-link>
      <router-link to="/kids" class="nav-link">Kids</router-link>
    </nav> -->

    <!-- This will display your current route's component -->
    <router-view />
  </div>
</template>

<script>
export default {
  name: 'App'
}
</script>

<style scoped>
/* Basic styling for navigation */
/* .navbar {
  display: flex;
  justify-content: center;
  gap: 20px;
  background: #f8f8f8;
  padding: 16px;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
}

.nav-link {
  text-decoration: none;
  font-size: 1.2rem;
  color: #333;
  font-weight: bold;
  transition: color 0.3s;
}

.nav-link:hover {
  color: #007BFF;
} */
</style>
