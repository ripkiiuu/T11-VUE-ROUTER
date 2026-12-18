<script setup>
import { computed } from 'vue'
import { useRoute, RouterLink } from 'vue-router'
import { destinasi } from '../data/destinasi.js'

const route = useRoute()

// route.params.id selalu string ("3"), sedangkan id di data bertipe number (3).
// Dengan === , "3" === 3 bernilai false, jadi id harus diubah ke number dulu.
const item = computed(() => destinasi.find((d) => d.id === Number(route.params.id)))

function formatHarga(harga) {
  return harga === 0 ? 'Gratis' : `Rp ${harga.toLocaleString('id-ID')}`
}
</script>

<template>
  <div v-if="item" class="card">
    <span class="kategori">{{ item.kategori }}</span>
    <h1>{{ item.nama }}</h1>
    <table>
      <tbody>
        <tr><th>ID</th><td>{{ item.id }}</td></tr>
        <tr><th>Lokasi</th><td>{{ item.lokasi }}</td></tr>
        <tr><th>Kategori</th><td>{{ item.kategori }}</td></tr>
        <tr><th>Harga tiket</th><td>{{ formatHarga(item.hargaTiket) }}</td></tr>
        <tr><th>Deskripsi</th><td>{{ item.deskripsi }}</td></tr>
      </tbody>
    </table>
    <RouterLink to="/destinasi" class="btn">&larr; Kembali ke daftar</RouterLink>
  </div>

  <div v-else class="card">
    <h1>Destinasi tidak ditemukan</h1>
    <p>Tidak ada destinasi dengan ID <strong>{{ route.params.id }}</strong>.</p>
    <RouterLink to="/destinasi" class="btn">&larr; Kembali ke daftar</RouterLink>
  </div>
</template>

<style scoped>
table {
  width: 100%;
  border-collapse: collapse;
  margin: 16px 0 24px;
}

th,
td {
  text-align: left;
  padding: 8px;
  border-bottom: 1px solid #e3e9ea;
  vertical-align: top;
}

th {
  width: 140px;
  color: #5b6b6d;
}

.kategori {
  font-size: 0.75rem;
  background: #e0f2f1;
  color: #0f5e6b;
  padding: 2px 8px;
  border-radius: 999px;
}
</style>
