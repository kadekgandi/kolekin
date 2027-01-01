// Sistem dua bahasa ringan (ID default, EN opsional).
//
// Cara kerja:
//  - Setiap teks yang perlu diterjemahkan ditulis dengan L('teks Indonesia', 'English text').
//  - useLocalized(data) mengembalikan salinan `data` yang semua L(...)-nya sudah dipilih
//    sesuai bahasa aktif. Class Tailwind, URL gambar, dsb. tidak tersentuh.
//  - Bahasa default SELALU Indonesia. Bahasa browser pengunjung tidak dipakai untuk menebak.
//    Pilihan EN disimpan di perangkat (localStorage) atau lewat ?lang=en pada URL.
import { computed, ref, watch } from 'vue'

export const LOCALES = ['id', 'en']
export const DEFAULT_LOCALE = 'id'
const STORAGE_KEY = 'kolekin-locale'

function initialLocale() {
  try {
    const fromUrl = new URLSearchParams(window.location.search).get('lang')
    if (LOCALES.includes(fromUrl)) return fromUrl
    const saved = window.localStorage.getItem(STORAGE_KEY)
    if (LOCALES.includes(saved)) return saved
  } catch {
    /* localStorage bisa diblokir (mode privat) — abaikan */
  }
  return DEFAULT_LOCALE
}

export const locale = ref(initialLocale())

// Dipanggil saat pengunjung menekan tombol ID/EN. Hanya pilihan sadar ini yang disimpan;
// tautan ?lang=en berlaku untuk kunjungan itu saja, jadi kunjungan pertama tetap Indonesia.
export function setLocale(next) {
  if (!LOCALES.includes(next)) return
  locale.value = next
  try {
    window.localStorage.setItem(STORAGE_KEY, next)
  } catch {
    /* localStorage diblokir — pilihan berlaku sampai halaman ditutup */
  }
  // Buang ?lang= dari alamat supaya tidak mengalahkan pilihan pengunjung saat dimuat ulang
  const url = new URL(window.location.href)
  if (url.searchParams.has('lang')) {
    url.searchParams.delete('lang')
    window.history.replaceState(window.history.state, '', url)
  }
}

watch(
  locale,
  (value) => {
    if (typeof document !== 'undefined') document.documentElement.lang = value
  },
  { immediate: true },
)

const idByEn = new Map()

/** Tandai teks dua bahasa: L('Halo', 'Hello') */
export const L = (id, en) => {
  if (en && !(idByEn.get(en)?.length <= id.length)) idByEn.set(en, id) // teks Inggris sama: pakai yang terpendek
  return { __t: true, id, en }
}

/** Padanan Indonesia dari teks Inggris yang dibuat dengan L(). Dipakai statistik supaya laporannya satu bahasa. */
export const toIndonesian = (text) => idByEn.get(text)

const isTranslation = (v) => v !== null && typeof v === 'object' && v.__t === true

/** Pilih bahasa secara rekursif pada objek/array apa pun. */
export function localize(value, loc) {
  if (isTranslation(value)) return value[loc]
  if (Array.isArray(value)) return value.map((v) => localize(v, loc))
  if (value !== null && typeof value === 'object') {
    const out = {}
    for (const key of Object.keys(value)) out[key] = localize(value[key], loc)
    return out
  }
  return value
}

/** Versi reaktif: berubah otomatis saat bahasa diganti. */
export function useLocalized(raw) {
  return computed(() => localize(raw, locale.value))
}

/** Isi {nama} di dalam teks: fmt('Halo {name}', { name: 'Budi' }) */
export const fmt = (text, vars = {}) => text.replace(/\{(\w+)\}/g, (_, k) => vars[k] ?? '')

