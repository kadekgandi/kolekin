import { createRouter, createWebHistory } from 'vue-router'

// Tinggi header sticky (h-16 = 64px) — dipakai sebagai offset saat scroll ke anchor.
const HEADER_OFFSET = 64
// Jeda singkat saat pindah halaman supaya transisi selesai sebelum scroll.
const PAGE_SWITCH_DELAY = 350

const routes = [
  {
    path: '/',
    name: 'kolekin',
    component: () => import('@/views/KolekinView.vue'),
    meta: { title: 'Kolekin — Unit Bisnis PT Bhuana Enviro Solusi' },
  },
  {
    path: '/pt-bhuana',
    name: 'pt-bhuana',
    component: () => import('@/views/BhuanaView.vue'),
    meta: { title: 'PT Bhuana Enviro Solusi — Inovasi Pengelolaan Limbah' },
  },
  // Rute tak dikenal kembali ke beranda
  { path: '/:pathMatch(.*)*', redirect: { name: 'kolekin' } },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
  scrollBehavior(to, from, savedPosition) {
    const delay = to.name === from.name ? 0 : PAGE_SWITCH_DELAY
    return new Promise((resolve) => {
      setTimeout(() => {
        if (savedPosition) resolve(savedPosition)
        else if (to.hash) resolve({ el: to.hash, top: HEADER_OFFSET, behavior: 'smooth' })
        else resolve({ top: 0, behavior: 'smooth' })
      }, delay)
    })
  },
})

router.afterEach((to) => {
  if (to.meta.title) document.title = to.meta.title
})

export default router
