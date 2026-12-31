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
    schemesTitle: L('Daftar skema', 'List of schemes'),
    goTo: L('Ke langkah {n}', 'Go to step {n}'),
  },
  skema: {
    consult: L('Konsultasi', 'Consult'),
    consultGeneral: L('Konsultasi via WhatsApp', 'Consult on WhatsApp'),
    message: L('Halo Kolekin, saya ingin konsultasi tentang skema “{title}” untuk usaha saya.', 'Hello Kolekin, I would like to consult about the “{title}” scheme for my business.'),
    otherMessage: L(
      'Halo Kolekin, saya ingin berdiskusi. Lokasi saya di luar area layanan atau punya kebutuhan khusus.',
      'Hello Kolekin, I would like to talk. My location is outside the service area or I have a special request.',
    ),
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
    privacy: L('Kebijakan Privasi', 'Privacy Policy'),
  },
  modal: {
    title: L('Hubungi {brand}', 'Contact {brand}'),
    official: L('Kontak resmi:', 'Official contact:'),
    nameLabel: L('Nama / Nama Usaha', 'Name / Business name'),
    namePh: L('Contoh: Villa Indah Lovina', 'e.g. Villa Indah Lovina'),
    locationLabel: L('Lokasi', 'Location'),
    locationPh: L('Contoh: Kalibukbuk, Lovina', 'e.g. Kalibukbuk, Lovina'),
    messageLabel: L('Pesan / Kebutuhan', 'Message / Needs'),
    messagePh: L(
      'Tuliskan estimasi volume minyak jelantah, sisa makanan, atau konsultasi yang dibutuhkan...',
      'Describe your estimated volume of used cooking oil, food waste, or the consultation you need...',
    ),
    cancel: L('Batal', 'Cancel'),
    send: L('Kirim lewat WhatsApp', 'Send on WhatsApp'),
    close: L('Tutup', 'Close'),
    required: L('Bagian ini perlu diisi.', 'Please fill this in.'),
    success: L('WhatsApp sudah dibuka. Tekan kirim di sana agar pesan Anda sampai ke kami.', 'WhatsApp is open. Press send there so your message reaches us.'),
    waGreeting: L('Halo {brand}, saya {name} dari {location}.', 'Hello {brand}, this is {name} from {location}.'),
  },
}
