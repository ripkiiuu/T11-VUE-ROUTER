<script setup>
import { RouterLink } from 'vue-router'
</script>

<template>
  <section class="card hero">
    <h1>Selamat Datang di Wisata Lombok</h1>
    <p>
      Aplikasi ini berisi daftar destinasi wisata di Pulau Lombok, Nusa Tenggara Barat:
      pantai, pulau, air terjun, bukit, sampai desa adat Sasak.
    </p>
    <RouterLink to="/destinasi" class="btn">Lihat Daftar Destinasi</RouterLink>
  </section>
</template>

<style scoped>
.hero {
  text-align: center;
  padding: 48px 24px;
}
</style>
