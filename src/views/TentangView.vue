<script setup>
import { computed } from 'vue'
import { destinasi } from '../data/destinasi.js'

// Jumlah data dihitung dari panjang array, bukan diketik manual
const jumlahDestinasi = computed(() => destinasi.length)
</script>

<template>
  <div class="card">
    <h1>Tentang Aplikasi</h1>
    <p>Aplikasi daftar destinasi wisata Lombok, dibuat untuk Tugas 11 Pemrograman Web Lanjut.</p>
    <table>
      <tbody>
        <tr><th>Nama</th><td>Muhammad Rifqy Habibi</td></tr>
        <tr><th>NIM</th><td>F1D02410080</td></tr>
        <tr><th>Tema</th><td>Destinasi Wisata Lombok</td></tr>
        <tr><th>Jumlah data</th><td>{{ jumlahDestinasi }} destinasi</td></tr>
      </tbody>
    </table>
  </div>
</template>

<style scoped>
table {
  border-collapse: collapse;
  margin-top: 12px;
}

th,
td {
  text-align: left;
  padding: 8px 16px 8px 0;
  border-bottom: 1px solid #e3e9ea;
}

th {
  color: #5b6b6d;
}
</style>
