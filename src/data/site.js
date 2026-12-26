// Info kontak & merek yang dipakai di banyak tempat.
// Ganti nilai di sini — semua komponen akan ikut berubah.
import { L } from '@/i18n'

export const WHATSAPP_NUMBER = '6282145108485' // format internasional tanpa +
export const WHATSAPP_DISPLAY = '082145108485'
export const LOCATION = 'Singaraja, Buleleng, Bali'

// TODO: isi saat data kontak resmi sudah ada
export const SITE_TEXT = {
  phone: L('[Nomor telepon]', '[Phone number]'),
  email: L('[Alamat email]', '[Email address]'),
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
