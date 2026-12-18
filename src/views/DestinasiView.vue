<script setup>
import { RouterLink } from 'vue-router'
import { destinasi } from '../data/destinasi.js'
</script>

<template>
  <h1>Daftar Destinasi</h1>

  <div class="grid">
    <RouterLink
      v-for="d in destinasi"
      :key="d.id"
      :to="`/destinasi/${d.id}`"
      class="card item"
    >
      <span class="kategori">{{ d.kategori }}</span>
      <h3>{{ d.nama }}</h3>
      <p class="lokasi">{{ d.lokasi }}</p>
    </RouterLink>
  </div>
</template>

<style scoped>
.grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(260px, 1fr));
  gap: 16px;
}

.item {
  text-decoration: none;
  color: inherit;
  transition: transform 0.15s, box-shadow 0.15s;
}

.item:hover {
  transform: translateY(-3px);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.12);
}

.item h3 {
  margin: 8px 0 4px;
  color: #0f5e6b;
}

.kategori {
  font-size: 0.75rem;
  background: #e0f2f1;
  color: #0f5e6b;
  padding: 2px 8px;
  border-radius: 999px;
}

.lokasi {
  margin: 0;
  color: #5b6b6d;
}
</style>
