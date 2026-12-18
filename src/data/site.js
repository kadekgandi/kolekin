// Info kontak & merek yang dipakai di banyak tempat.
// Ganti nilai di sini — semua komponen akan ikut berubah.

export const WHATSAPP_NUMBER = '6282145108485' // format internasional tanpa +
export const WHATSAPP_DISPLAY = '082145108485'

// TODO: isi saat data kontak resmi sudah ada
export const PHONE_PLACEHOLDER = '[Nomor telepon]'
export const EMAIL_PLACEHOLDER = '[Alamat email]'
export const LOCATION = 'Singaraja, Buleleng, Bali'

export const BRANDS = {
  kolekin: 'Kolekin',
  bhuana: 'PT Bhuana Enviro Solusi',
}

export function whatsappLink(message) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`
}

export const WA_MESSAGES = {
  kolekin: 'Halo Kolekin, saya ingin konsultasi mengenai pengelolaan minyak jelantah dan sisa makanan.',
  bhuanaHero: 'Halo PT Bhuana Enviro Solusi, saya ingin konsultasi gratis mengenai solusi pengelolaan limbah.',
  bhuanaFooter: 'Halo PT Bhuana Enviro Solusi, saya ingin berdiskusi mengenai solusi pengelolaan limbah.',
}

// Subjudul modal per merek
export const MODAL_COPY = {
  [BRANDS.kolekin]: 'Jadwalkan pengambilan minyak jelantah dan sisa makanan di Bali.',
  [BRANDS.bhuana]: 'Diskusikan kolaborasi riset, unit bisnis, atau jasa konsultasi.',
}
