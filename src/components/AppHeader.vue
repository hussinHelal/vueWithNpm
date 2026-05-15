
<template>
  <div class="app-header">
      <span class="brand">Hussien Vue</span>
      <nav>
        <router-link to="/"  exact> Home </router-link>
        <router-link to="/test" > Test </router-link>
        <router-link to="/about" > About </router-link>
        <router-link to="/blog" > Blog </router-link>
        <router-link to="/help" replace> Help </router-link>
      </nav>
      </div>
</template>

<style scoped>
.app-header {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 100;
  display: flex;
  align-items: center;
  justify-content: space-between;  /* add this */
  padding: 0.75rem 2rem;
  background: white;
  border-bottom: 1px solid #eee;
}

.brand {
  font-weight: 600;
  color: #333;
}

nav a {
  margin-right: 1rem;
  text-decoration: none;
  color: #42b883;
}

nav a.router-link-active {
  font-weight: bold;
}
</style>
