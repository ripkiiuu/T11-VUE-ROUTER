import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'
import DestinasiView from '../views/DestinasiView.vue'
import DetailView from '../views/DetailView.vue'
import TentangView from '../views/TentangView.vue'
import NotFoundView from '../views/NotFoundView.vue'

const routes = [
  { path: '/', name: 'home', component: HomeView },
  { path: '/destinasi', name: 'destinasi', component: DestinasiView },
  { path: '/destinasi/:id', name: 'detail', component: DetailView },
  { path: '/tentang', name: 'tentang', component: TentangView },
  // Harus paling bawah: menangkap semua URL yang tidak cocok dengan route di atas
  { path: '/:pathMatch(.*)*', name: 'not-found', component: NotFoundView },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
})

export default router
