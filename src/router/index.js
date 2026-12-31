import { createRouter, createWebHistory } from 'vue-router'
import { watch } from 'vue'
import { posts } from '@/data/blog'
import { SEO } from '@/data/seo'
import { locale, localize } from '@/i18n'

// Tinggi header sticky (h-16 = 64px) — dipakai sebagai offset saat scroll ke anchor.
const HEADER_OFFSET = 64
// Jeda singkat saat pindah halaman supaya transisi selesai sebelum scroll.
const PAGE_SWITCH_DELAY = 350

// Judul & deskripsi tiap halaman ada di data/seo.js (dipakai juga untuk pratinjau tautan saat build)
const routes = [
  { path: '/', name: 'kolekin', component: () => import('@/views/KolekinView.vue'), meta: SEO.kolekin },
  { path: '/pt-bhuana', name: 'pt-bhuana', component: () => import('@/views/BhuanaView.vue'), meta: { ...SEO.bhuana, hideIcon: true } },
  { path: '/blog/:slug?', name: 'blog', component: () => import('@/views/BlogView.vue'), meta: SEO.blog },
  { path: '/kebijakan-privasi', name: 'privasi', component: () => import('@/views/PageView.vue'), meta: { ...SEO.privasi, page: 'privacy' } },
  { path: '/:pathMatch(.*)*', name: 'tidak-ditemukan', component: () => import('@/views/PageView.vue'), meta: { ...SEO.notFound, page: 'notFound' } },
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
  const post = route.name === 'blog' && posts.find((p) => p.slug === route.params.slug)
  const meta = localize(post ? { title: post.title, description: post.summary } : route.meta, locale.value)
  applyIcon(route)
  if (meta.title) document.title = meta.title
  if (meta.description) {
    document.querySelector('meta[name="description"]')?.setAttribute('content', meta.description)
  }
}

router.afterEach(applyMeta)
watch(locale, () => applyMeta(router.currentRoute.value))

export default router
