<script setup>
import { RouterLink, RouterView, useRoute } from 'vue-router'

const route = useRoute()
</script>

<template>
  <header class="navbar">
    <span class="brand">Wisata Lombok</span>
    <nav>
      <RouterLink to="/">Home</RouterLink>
      <RouterLink
        to="/destinasi"
        :class="{ aktif: route.path.startsWith('/destinasi') }"
      >
        Destinasi
      </RouterLink>
      <RouterLink to="/tentang">Tentang</RouterLink>
    </nav>
  </header>

  <main class="container">
    <RouterView />
  </main>

  <footer class="footer">Muhammad Rifqy Habibi · F1D02410080</footer>
</template>

<style scoped>
.navbar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 14px 24px;
  background: #0f5e6b;
  color: #fff;
}

.brand {
  font-weight: 700;
  font-size: 1.1rem;
}

nav {
  display: flex;
  gap: 8px;
}

nav a {
  color: #d6f1f4;
  text-decoration: none;
  padding: 6px 12px;
  border-radius: 6px;
}

nav a:hover {
  background: rgba(255, 255, 255, 0.12);
}

/* Link aktif: class bawaan router-link-exact-active, ditambah class
   "aktif" agar menu Destinasi tetap menyala di halaman /destinasi/:id
   (detail bukan route anak, jadi router-link-active tidak terpasang). */
nav a.router-link-exact-active,
nav a.aktif {
  background: #fff;
  color: #0f5e6b;
  font-weight: 600;
}
.footer {
  text-align: center;
  padding: 16px;
  color: #5b6b6d;
  font-size: 0.875rem;
}
</style>
