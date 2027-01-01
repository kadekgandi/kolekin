// Statistik pengunjung: halaman, klik, bagian yang dilihat, dan artikel yang dibaca.
//  - Umami  : semua kejadian di bawah (tanpa cookie). Aktif setelah UMAMI_WEBSITE_ID di data/site.js diisi.
//  - Vercel : kunjungan halaman. Aktif setelah Web Analytics dinyalakan di dashboard Vercel.
// Klik dicatat otomatis untuk setiap <a> dan <button>; elemen baru tidak perlu disetel.
// Nama kejadian memakai teks Indonesia walau pengunjung memilih EN, supaya laporannya tidak terpecah.
//   data-bagian="Nama"  pada section -> nama bagian di laporan + dicatat saat dilihat
//   data-lacak="Nama"   pada elemen  -> mengganti nama otomatisnya
// Isi formulir dan teks pesan WhatsApp TIDAK PERNAH dikirim. Panduan: docs/PANDUAN-STATISTIK.md
import { START_LOCATION } from 'vue-router'
import { inject, track as vercelTrack } from '@vercel/analytics'
import { STATS_HOSTS, UMAMI_WEBSITE_ID, VERCEL_CUSTOM_EVENTS, WHATSAPP_NUMBER } from '@/data/site'
import { useToast } from '@/composables/useToast'
import { DEFAULT_LOCALE, L, locale, localize, toIndonesian } from '@/i18n'

const UMAMI_URL = 'https://gateway.umami.is/api/send'
const OPT_OUT_KEY = 'kolekin-tanpa-statistik'
const KEPT_PARAMS = ['kategori', 'utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term']

let active = false
let referrer = ''
let currentUrl = ''
let currentRoute = null
let session = null // jawaban pertama Umami, disertakan lagi supaya satu kunjungan tidak terpecah

// Alamat tanpa parameter lain, supaya data pribadi di alamat tidak ikut terkirim
function cleanUrl(href = window.location.href) {
  const url = new URL(href, window.location.origin)
  const kept = new URLSearchParams(KEPT_PARAMS.filter((k) => url.searchParams.has(k)).map((k) => [k, url.searchParams.get(k)]))
  return url.pathname + (kept.size ? `?${kept}` : '')
}

async function post(payload) {
  const waitFor = session
  let done
  if (!session) session = new Promise((resolve) => (done = resolve))
  const cache = await waitFor
  try {
    const res = await fetch(UMAMI_URL, {
      method: 'POST',
      keepalive: true, // tetap terkirim walau halaman langsung ditinggalkan
      credentials: 'omit',
      headers: { 'Content-Type': 'application/json', ...(cache && { 'x-umami-cache': cache }) },
      body: JSON.stringify({ type: 'event', payload }),
    })
    const token = (await res.json())?.cache
    if (token) session = Promise.resolve(token)
    done?.(token)
  } catch {
    done?.(null) // statistik gagal tidak boleh mengganggu pengunjung
  }
}

function send(extra) {
  if (!UMAMI_WEBSITE_ID) return
  post({
    website: UMAMI_WEBSITE_ID,
    hostname: window.location.hostname,
    screen: `${window.screen.width}x${window.screen.height}`,
    language: navigator.language,
    title: document.title,
    url: currentUrl,
    referrer,
    ...extra,
  })
}

/** Catat satu kejadian. Jangan pernah mengirim nama, lokasi, atau isi pesan pengunjung. */
export function track(name, data = {}) {
  if (!active) return
  const event = name.length > 50 ? `${name.slice(0, 49)}…` : name // batas panjang nama di Umami
  const props = { halaman: window.location.pathname, bahasa: locale.value, ...data }
  send({ name: event, data: props })
  if (VERCEL_CUSTOM_EVENTS) vercelTrack(event, props)
}

/* ---------- Klik ---------- */
const clean = (text) => (text || '').replace(/\s+/g, ' ').trim()
const withoutArrows = (text) => text.replace(/^[←→\s]+|[←→\s]+$/g, '')
const inIndonesian = (text) => toIndonesian(text) ?? text.split(': ').map((part) => toIndonesian(part) ?? part).join(': ')

function labelOf(el) {
  const text = el.dataset.lacak || el.getAttribute('aria-label') || el.querySelector('h1,h2,h3,h4')?.textContent || el.textContent || el.querySelector('img')?.alt
  return withoutArrows(inIndonesian(clean(text))) || 'Tanpa nama'
}

function sectionOf(el) {
  const named = el.closest('[data-bagian]')
  if (named) return named.dataset.bagian
  if (el.closest('header')) return 'Menu atas'
  if (el.closest('footer')) return 'Footer'
  return 'Halaman'
}

function onClick(e) {
  if (e.type === 'auxclick' && e.button !== 1) return
  const el = e.target.closest?.('[data-lacak], a[href], button')
  if (!el || el.disabled || el.type === 'submit') return // kirim formulir dicatat di komponennya
  const label = labelOf(el)
  const bagian = sectionOf(el)
  const url = el.href ? new URL(el.href) : null
  const article = url?.origin === window.location.origin && url.pathname.startsWith('/blog/')

  let name = `${bagian}: ${label}`
  if (url?.hostname === 'wa.me' && url.pathname === `/${WHATSAPP_NUMBER}`) name = `WhatsApp: ${label.split(': ')[1] || bagian}`
  else if (article) name = `Artikel: ${label}`
  else if (el.dataset.lacak || label.includes(': ')) name = label

  // Parameter tautan keluar dibuang: isinya bisa berupa teks pesan
  const tujuan = url && (url.origin === window.location.origin ? url.pathname + url.hash : url.origin + url.pathname)
  track(name, { bagian, tombol: label.slice(0, 200), ...(tujuan && { tujuan }) })
}

/* ---------- Bagian yang dilihat & artikel yang dibaca ---------- */
let observer = null
let timers = new Map()
let stopReading = null

function stopWatching() {
  observer?.disconnect()
  timers.forEach(clearTimeout)
  timers = new Map()
  stopReading?.()
}

/** Mulai mengamati halaman yang sedang tampil. Dipanggil ulang dari App.vue setelah transisi halaman selesai. */
export function watchPage() {
  if (!active) return
  stopWatching()

  // Dihitung kalau bagian itu berada di tengah layar minimal 1 detik; sekali per kunjungan halaman
  observer = new IntersectionObserver(
    (entries) => {
      for (const { target, isIntersecting } of entries) {
        clearTimeout(timers.get(target))
        if (!isIntersecting) continue
        timers.set(
          target,
          setTimeout(() => {
            observer.unobserve(target)
            if (target.isConnected) track(`Lihat: ${target.dataset.bagian}`)
          }, 1000),
        )
      }
    },
    { rootMargin: '-45% 0px -45% 0px' },
  )
  document.querySelectorAll('main [data-bagian]:not(nav, article)').forEach((el) => observer.observe(el))

  const body = document.querySelector('[data-artikel]')
  if (body) watchReading(body)
}

function watchReading(body) {
  const artikel = body.dataset.artikel
  const start = Date.now()
  const marks = [
    { name: 'Artikel dibaca setengah', at: 0.5, after: 4000 },
    { name: 'Artikel dibaca sampai habis', at: 1, after: 8000 },
  ]
  const check = () => {
    const { top, height } = body.getBoundingClientRect()
    const seen = (window.innerHeight - top) / height
    while (marks.length && seen >= marks[0].at && Date.now() - start >= marks[0].after) track(marks.shift().name, { artikel })
    if (!marks.length) stopReading?.()
  }
  const timer = setInterval(check, 1000)
  stopReading = () => {
    clearInterval(timer)
    stopReading = null
  }
}

/* ---------- Mulai ---------- */
// ?statistik=mati di alamat mana pun: perangkat ini tidak dihitung lagi (untuk tim sendiri). ?statistik=nyala membatalkan.
function optedOut() {
  try {
    const choice = new URLSearchParams(window.location.search).get('statistik')
    if (choice === 'mati') window.localStorage.setItem(OPT_OUT_KEY, '1')
    if (choice === 'nyala') window.localStorage.removeItem(OPT_OUT_KEY)
    const { showToast } = useToast()
    if (choice === 'mati') showToast(localize(L('Kunjungan dari perangkat ini tidak lagi dihitung.', 'Visits from this device are no longer counted.'), locale.value), 6000)
    if (choice === 'nyala') showToast(localize(L('Kunjungan dari perangkat ini dihitung lagi.', 'Visits from this device are counted again.'), locale.value), 6000)
    if (window.localStorage.getItem(OPT_OUT_KEY)) return true
  } catch {
    /* localStorage diblokir */
  }
  return navigator.globalPrivacyControl === true || navigator.doNotTrack === '1'
}

export function startAnalytics(router) {
  active = STATS_HOSTS.includes(window.location.hostname) && !optedOut()
  if (!active) return

  inject({ mode: 'production', framework: 'vue', beforeSend: (event) => ({ ...event, url: window.location.origin + cleanUrl(event.url) }) })

  referrer = document.referrer
  router.afterEach((to, from, failure) => {
    if (failure) return
    const url = cleanUrl(to.fullPath)
    if (url === currentUrl) return // hanya pindah ke bagian (#...) di halaman yang sama
    stopWatching() // halaman lama masih terlihat sebentar selama transisi
    if (currentUrl) referrer = currentUrl
    currentUrl = url
    currentRoute = to
    setTimeout(() => {
      if (currentRoute !== to) return
      send({})
      if (to.name === 'tidak-ditemukan') track('Halaman tidak ditemukan')
      if (from === START_LOCATION && locale.value !== DEFAULT_LOCALE) track('Datang dengan versi Inggris')
    }, 0)
    // Ganti jenis halaman: App.vue memanggil watchPage setelah transisi. Kunjungan pertama & antarartikel tidak bertransisi.
    if (from === START_LOCATION || from.name === to.name) setTimeout(() => currentRoute === to && watchPage(), 500)
  })
  document.addEventListener('click', onClick, { capture: true })
  document.addEventListener('auxclick', onClick, { capture: true })
}
