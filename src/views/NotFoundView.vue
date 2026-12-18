<script setup>
import { useRoute, RouterLink } from 'vue-router'

const route = useRoute()
</script>

<template>
  <div class="card notfound">
    <h1>404</h1>
    <p>Halaman <code>{{ route.fullPath }}</code> tidak ditemukan.</p>
    <RouterLink to="/" class="btn">Kembali ke Home</RouterLink>
  </div>
</template>

<style scoped>
.notfound {
  text-align: center;
  padding: 48px 24px;
}

.notfound h1 {
  font-size: 4rem;
  margin: 0;
}
</style>
