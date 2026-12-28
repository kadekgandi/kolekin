// Teks antarmuka (tombol, label, form, footer) — dua bahasa.
import { L } from './core'

export const copy = {
  header: {
    contact: L('Hubungi Kami', 'Contact Us'),
    mainNav: L('Navigasi utama', 'Main navigation'),
    openMenu: L('Buka menu', 'Open menu'),
    closeMenu: L('Tutup menu', 'Close menu'),
    langLabel: L('Bahasa', 'Language'),
  },
  hero: {
    viewScheme: L('Lihat Skema Kami', 'See Our Schemes'),
    consult: L('Konsultasi Sampahmu', 'Consult About Your Waste'),
    viewUnits: L('Lihat Unit Bisnis', 'See Our Business Units'),
    freeConsult: L('Konsultasi Gratis', 'Free Consultation'),
  },
  caraKerja: {
    ask: L('Boleh dijelaskan soal “{title}”?', 'Can you explain “{title}”?'),
    online: L('Tim Kolekin', 'Kolekin team'),
    inputPh: L('Tulis pertanyaan Anda…', 'Write your question…'),
    send: L('Kirim', 'Send'),
    detail: L('Klik Detail', 'See Details'),
    hint: L(
      'Klik nomor pada gambar atau kartu di bawah untuk melihat detail setiap langkah.',
      'Click a number in the picture or a card below to see the details of each step.',
    ),
    stepOf: L('Langkah {n} dari {total}', 'Step {n} of {total}'),
    prev: L('Sebelumnya', 'Previous'),
    next: L('Berikutnya', 'Next'),
    close: L('Tutup', 'Close'),
    whatsapp: L('Tanya lewat WhatsApp', 'Ask on WhatsApp'),
    schemesTitle: L('Enam skema yang bisa dipilih', 'Six schemes to choose from'),
  },
  skema: {
    number: L('Skema {n}', 'Scheme {n}'),
    area: L('Buleleng, Bali', 'Buleleng, Bali'),
    ask: L('Tanya', 'Ask'),
    message: L('Halo Kolekin, saya ingin bertanya tentang skema “{title}”.', 'Hello Kolekin, I would like to ask about the “{title}” scheme.'),
  },
  heroMap: {
    caption: L('Kami ada di Indonesia, Bali, Buleleng', 'We are in Indonesia, Bali, Buleleng'),
    label: L(
      'Animasi peta: dari Indonesia, zoom ke Bali, lalu ke Kabupaten Buleleng, dan kembali ke Indonesia',
      'Map animation: from Indonesia, zooming into Bali, then Buleleng Regency, and back out to Indonesia',
    ),
    levelsLabel: L('Tingkat peta', 'Map level'),
    levels: { indonesia: L('Indonesia', 'Indonesia'), bali: L('Bali', 'Bali'), buleleng: L('Buleleng', 'Buleleng') },
    credit: L(
      'Peta: © OpenStreetMap contributors · batas wilayah: cahyadsn/wilayah_boundaries (MIT)',
      'Map: © OpenStreetMap contributors · boundaries: cahyadsn/wilayah_boundaries (MIT)',
    ),
  },
  team: {
    title: L('Struktur Tim', 'Our Team'),
    photo: L('Foto', 'Photo'),
  },
  misiBhuana: {
    eyebrow: L('Misi · Mission', 'Mission'),
    srOnly: L('Misi, akronim ', 'Mission, acronym '),
    intro: L(
      'Setiap huruf mewakili satu pilar strategis yang memandu langkah PT Bhuana Enviro Solusi.',
      'Each letter represents one strategic pillar that guides PT Bhuana Enviro Solusi.',
    ),
  },
  footer: {
    kolekinSuffix: L(', unit bisnis PT Bhuana Enviro Solusi', ', a business unit of PT Bhuana Enviro Solusi'),
    contactTitle: L('Hubungi Kami', 'Contact Us'),
    whatsapp: L('WhatsApp', 'WhatsApp'),
    email: L('Email', 'Email'),
    location: L('Lokasi', 'Location'),
    terms: L('Syarat & Ketentuan', 'Terms & Conditions'),
    privacy: L('Kebijakan Privasi', 'Privacy Policy'),
  },
  modal: {
    title: L('Hubungi {brand}', 'Contact {brand}'),
    official: L('Kontak resmi:', 'Official contact:'),
    nameLabel: L('Nama / Nama Usaha', 'Name / Business name'),
    namePh: L('Contoh: Villa Indah Lovina', 'e.g. Villa Indah Lovina'),
    contactLabel: L('Nomor WhatsApp / Email', 'WhatsApp number / Email'),
    contactPh: L('08xx-xxxx-xxxx atau email@usaha.com', '08xx-xxxx-xxxx or email@business.com'),
    messageLabel: L('Pesan / Kebutuhan', 'Message / Needs'),
    messagePh: L(
      'Tuliskan estimasi volume minyak jelantah, sisa makanan, atau konsultasi yang dibutuhkan...',
      'Describe your estimated volume of used cooking oil, food waste, or the consultation you need...',
    ),
    cancel: L('Batal', 'Cancel'),
    send: L('Kirim Pesan', 'Send Message'),
    sending: L('Mengirim…', 'Sending…'),
    close: L('Tutup', 'Close'),
    success: L(
      'Terima kasih, {name}! Permintaan ke {brand} sudah tersimpan secara lokal (mode pratinjau).',
      'Thank you, {name}! Your request to {brand} has been saved locally (preview mode).',
    ),
    error: L(
      'Pesan belum terkirim. Periksa koneksi Anda, lalu coba lagi.',
      'Your message could not be sent. Please check your connection and try again.',
    ),
  },
}
