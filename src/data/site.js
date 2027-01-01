// Info kontak & merek yang dipakai di banyak tempat.
// Ganti nilai di sini — semua komponen akan ikut berubah.
import { L } from '@/i18n'

export const WHATSAPP_NUMBER = '6282145108485' // format internasional tanpa +
export const WHATSAPP_DISPLAY = '082145108485'
export const LOCATION = 'Singaraja, Buleleng, Bali'

// Kosong ('') = tidak ditampilkan di website. Isi begitu sudah ada, baris/tombolnya langsung muncul.
export const EMAIL = '' // contoh: 'halo@domainanda.com'
export const SOCIAL_LINKS = {
  instagram: '', // contoh: 'https://www.instagram.com/namaakun'
  facebook: '',
  tiktok: '',
}

// Nama merek: dipakai sebagai penanda (bukan untuk diterjemahkan)
export const BRANDS = {
  kolekin: 'Kolekin',
  bhuana: 'PT Bhuana Enviro Solusi',
}

export function whatsappLink(message) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`
}

export const WA_MESSAGES = {
  kolekin: L(
    'Halo Kolekin, saya ingin konsultasi mengenai pengelolaan minyak jelantah dan sisa makanan.',
    'Hello Kolekin, I would like to consult about managing used cooking oil and food waste.',
  ),
  bhuanaHero: L(
    'Halo PT Bhuana Enviro Solusi, saya ingin konsultasi gratis mengenai solusi pengelolaan limbah.',
    'Hello PT Bhuana Enviro Solusi, I would like a free consultation about waste management solutions.',
  ),
  bhuanaFooter: L(
    'Halo PT Bhuana Enviro Solusi, saya ingin berdiskusi mengenai solusi pengelolaan limbah.',
    'Hello PT Bhuana Enviro Solusi, I would like to discuss waste management solutions.',
  ),
}

// Subjudul modal per merek
export const MODAL_COPY = {
  [BRANDS.kolekin]: L(
    'Jadwalkan pengambilan minyak jelantah dan sisa makanan di Bali.',
    'Schedule a pickup of used cooking oil and food waste in Bali.',
  ),
  [BRANDS.bhuana]: L(
    'Diskusikan kolaborasi riset, unit bisnis, atau jasa konsultasi.',
    'Discuss research collaboration, business units, or consulting services.',
  ),
}

// Statistik pengunjung (lihat docs/PANDUAN-STATISTIK.md). Website ID Umami bukan rahasia; kosong = Umami belum aktif.
export const UMAMI_WEBSITE_ID = 'cf042fdd-017d-4485-bd11-81b7ff5d9c72'
// Hanya domain ini yang dihitung, jadi staging dan komputer pengembang tidak mengotori data.
export const STATS_HOSTS = ['kolekin.id', 'www.kolekin.id', 'kolekin.vercel.app']
// Ubah ke true setelah Vercel memakai paket Pro: klik tombol ikut tampil di Vercel Analytics.
export const VERCEL_CUSTOM_EVENTS = false
