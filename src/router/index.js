import { createRouter, createWebHistory } from 'vue-router'
import { watch } from 'vue'
import { L, locale, localize } from '@/i18n'

// Tinggi header sticky (h-16 = 64px) — dipakai sebagai offset saat scroll ke anchor.
const HEADER_OFFSET = 64
// Jeda singkat saat pindah halaman supaya transisi selesai sebelum scroll.
const PAGE_SWITCH_DELAY = 350

const routes = [
  {
    path: '/',
    name: 'kolekin',
    component: () => import('@/views/KolekinView.vue'),
    meta: {
      title: L('Kolekin Solusi Sampahmu', 'Kolekin: Your Waste Solution'),
      description: L(
        'Kolekin: pengambilan minyak jelantah dan sisa makanan untuk vila, hotel, restoran, dan usaha kuliner di Bali. Unit bisnis PT Bhuana Enviro Solusi.',
        'Kolekin: collection of used cooking oil and food waste for villas, hotels, restaurants, and food businesses in Bali. A business unit of PT Bhuana Enviro Solusi.',
      ),
    },
  },
  {
    path: '/pt-bhuana',
    name: 'pt-bhuana',
    component: () => import('@/views/BhuanaView.vue'),
    meta: {
      title: 'PT Bhuana Enviro Solusi',
      hideIcon: true,
      description: L(
        'PT Bhuana Enviro Solusi: unit bisnis kreatif untuk pengelolaan limbah, didukung riset dan pengembangan.',
        'PT Bhuana Enviro Solusi: creative business units for waste management, backed by research and development.',
      ),
    },
  },
  {
    path: '/blog/:slug?',
    name: 'blog',
    component: () => import('@/views/BlogView.vue'),
    meta: {
      title: 'Blog Kolekin',
      description: L('Berita dan cerita seputar sampah dan lingkungan di Buleleng.', 'News and stories about waste and the environment in Buleleng.'),
    },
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

// Ikon tab: halaman dengan meta.hideIcon memakai ikon transparan (tanpa logo Kolekin)
const BLANK_ICON = 'data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22/%3E'

function applyIcon(route) {
  document.querySelectorAll('link[rel="icon"]').forEach((link) => {
    link.dataset.original ??= link.getAttribute('href')
    link.setAttribute('href', route.meta.hideIcon ? BLANK_ICON : link.dataset.original)
  })
}

// Judul tab & meta description mengikuti halaman + bahasa aktif
function applyMeta(route) {
  if (typeof document === 'undefined') return
  const meta = localize(route.meta, locale.value)
  applyIcon(route)
  if (meta.title) document.title = meta.title
  if (meta.description) {
    document.querySelector('meta[name="description"]')?.setAttribute('content', meta.description)
  }
}

router.afterEach(applyMeta)
watch(locale, () => applyMeta(router.currentRoute.value))

export default router
