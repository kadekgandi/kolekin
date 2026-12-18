import heroImg from '@/assets/images/hero-kolekin.jpg'
import bannerImg from '@/assets/images/banner-minyak.jpg'
import peluangBg from '@/assets/images/peluang-bg.jpg'

export const navLinks = [
  { label: 'Tentang', hash: '#tentang' },
  { label: 'Visi Misi', hash: '#visimisi' },
  { label: 'Skema', hash: '#skema' },
  { label: 'Peluang', hash: '#peluang' },
  { label: 'Tim', hash: '#tim' },
  { label: 'Perusahaan', hash: '#perusahaan' },
]

export const images = { hero: heroImg, banner: bannerImg, peluangBg }

export const hero = {
  title: 'Ubah minyak jelantah dan sisa makanan Anda jadi bernilai',
  subtitle: 'Pengambilan yang bertanggung jawab untuk vila, hotel, restoran, dan usaha kuliner di Bali.',
  imageAlt: 'Jerigen minyak jelantah yang dikelola secara bertanggung jawab',
}

// Strip 3 pita di bawah hero. Pita pertama sengaja gelap (espresso) supaya tidak
// menyatu dengan overlay kuning hero di atasnya.
export const features = [
  {
    title: 'Harga Transparan',
    text: 'Harga beli dihitung dari jarak dan jumlah yang sudah dikonfirmasi.',
    bg: 'bg-brand-espresso', color: 'text-brand-gold', sub: 'text-white/85', iconBg: 'bg-brand-gold/15 text-brand-gold',
    paths: ['M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z'],
  },
  {
    title: 'Angkut Sisa Makanan',
    text: 'Diambil sekaligus dengan minyak jelantah Anda, dengan biaya lebih rendah.',
    bg: 'bg-brand-wheat', color: 'text-brand-espresso', sub: 'text-brand-espresso/85', iconBg: 'bg-brand-espresso/10 text-brand-espresso',
    paths: ['M3 6h11v9H3zM14 9h4l3 3v3h-7'],
    circles: [{ cx: 7, cy: 18, r: 2 }, { cx: 17, cy: 18, r: 2 }],
  },
  {
    title: 'Laporan ESG',
    text: 'Laporan dampak berkala untuk pelaporan keberlanjutan usaha Anda.',
    bg: 'bg-brand-sky', color: 'text-brand-navy', sub: 'text-brand-navy/85', iconBg: 'bg-brand-navy/10 text-brand-navy',
    paths: ['M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z'],
  },
]

export const about = {
  title: 'Tentang Kolekin',
  paragraphs: [
    'Kolekin mengelola minyak jelantah dan sisa makanan dari vila, hotel, restoran, dan usaha kuliner lainnya di Bali, dimulai dari Kabupaten Buleleng.',
    'Kami tidak hanya bersaing soal harga, tetapi menawarkan skema yang kreatif. Minyak yang terkumpul kami salurkan ke mitra penampung untuk dikelola secara bertanggung jawab.',
  ],
  // TODO: foto ini masih hotlink ke situs Astra Agro. Ganti dengan foto milik sendiri
  // (taruh di src/assets/images lalu import seperti gambar lain).
  image: 'https://www.astra-agro.co.id/wp-content/uploads/2021/06/mengenal-minyak-sawit-merah-dan-manfaatnya-bagi-tubuh-tingkatkan-kesehatan-otak.jpg',
  imageAlt: 'Botol minyak sawit merah dengan latar tandan buah kelapa sawit',
}

export const bannerAlt = 'Tekstur minyak jelantah dalam wadah'

// icon: kumpulan path SVG (viewBox 24x24, stroke). circle opsional.
export const skema = {
  title: 'Skema Kreatif',
  subtitle: 'Enam cara minyak jelantah Anda memberi nilai lebih.',
  items: [
    {
      title: 'Harga Sesuai Jarak dan Jumlah',
      text: 'Minyak dibeli per kilogram. Harga dihitung otomatis dari jarak gudang kami dan jumlah yang dikonfirmasi.',
      paths: ['M12 21s-6-5.686-6-10a6 6 0 1112 0c0 4.314-6 10-6 10z'],
      circle: { cx: 12, cy: 11, r: 2.2 },
    },
    {
      title: 'Paket Sisa Makanan',
      text: 'Sisa makanan diangkut bersamaan dengan minyak jelantah.',
      paths: ['M6 7h12l-1 13H7L6 7zM9 7V5a3 3 0 016 0v2'],
    },
    {
      title: 'Skema Potong Biaya (Net-Off)',
      text: 'Nilai minyak jelantah Anda memotong biaya pengangkutan sisa makanan.',
      paths: ['M4 9h13m-4-4l4 4-4 4M20 15H7m4-4l-4 4 4 4'],
    },
    {
      title: 'Barter Promosi',
      text: 'Tukar nilai minyak dengan artikel, foto produk, konten kampanye, atau desain digital.',
      paths: ['M11 5.882V19.24a1.76 1.76 0 01-3.417.592l-2.147-6.15M18 13a3 3 0 100-6M5.436 13.683A4.001 4.001 0 017 6h1.832c4.1 0 7.625-1.234 9.168-3v14c-1.543-1.766-5.067-3-9.168-3H7a3.988 3.988 0 01-1.564-.317z'],
    },
    {
      title: 'Laporan Dampak dan Apresiasi',
      text: 'Setiap pengambilan tercatat secara digital, dengan laporan rutin untuk perusahaan Anda.',
      paths: ['M9 17v-2m3 2v-4m3 4v-6m2 10H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z'],
    },
    {
      title: 'Barter Produk Daur Ulang',
      text: 'Tukar nilai minyak dengan pakan unggas, kompos, atau lilin dari minyak jelantah.',
      paths: ['M5 19c2-7 8-12 14-14-2 6-7 12-14 14z', 'M5 19l5-5'],
    },
  ],
}

export const peluang = {
  title: 'Peluang',
  chart: {
    title: 'Komposisi sampah di Bali, 2024',
    subtitle: 'Sisa makanan serta kayu dan ranting mencapai sekitar 66%.',
    source: 'Sumber: SIPSN, dikutip Tirto.id. Total timbulan 2024 sekitar 1,17 juta ton.',
    bars: [
      { label: 'Kayu dan ranting', display: '38,2%', value: 38.2, color: 'bg-brand-gold' },
      { label: 'Sisa makanan', display: '27,66%', value: 27.66, color: 'bg-brand-amber' },
      { label: 'Plastik', display: '16,91%', value: 16.91, color: 'bg-brand-sky' },
      { label: 'Kertas dan karton', display: '8,22%', value: 8.22, color: 'bg-brand-mist' },
      { label: 'Lainnya', display: '9,01%', value: 9.01, color: 'bg-brand-stone' },
    ],
  },
  points: [
    { title: 'Pusat Pariwisata Ramai', text: 'Buleleng, termasuk Lovina, Sudaji, dan Munduk, punya lebih dari 50 calon mitra hotel serta banyak vila dan usaha kuliner.' },
    { title: 'Pasar Belum Transparan', text: 'Harga yang tidak konsisten dan tidak terbuka membuat pelaku usaha sulit mendapat mitra andal.' },
    { title: 'Layanan Bernilai Tambah', text: 'Harga transparan, angkut sekaligus, potong biaya, barter, dan laporan ESG.' },
    { title: 'Kebutuhan Sertifikasi Hijau', text: 'Regulasi dan tuntutan sertifikasi ramah lingkungan mendorong hotel mencari mitra keberlanjutan.' },
  ],
}

export const cta = { title: 'Mulai setor sampahmu bersama Kolekin' }

export const parent = {
  title: 'PT Bhuana Enviro Solusi',
  text: 'Kolekin adalah unit bisnis pertama PT Bhuana Enviro Solusi, perusahaan yang mengembangkan solusi pengelolaan limbah yang kreatif dan berbasis riset.',
  button: 'Tentang PT Bhuana Enviro Solusi',
}

export const footer = {
  description: 'Pengelolaan minyak jelantah dan sisa makanan yang bertanggung jawab untuk vila, hotel, restoran, dan usaha kuliner di Bali.',
  columns: [
    {
      title: 'Jelajahi',
      links: [
        { label: 'Tentang Kami', to: { name: 'kolekin', hash: '#tentang' } },
        { label: 'Visi & Misi', to: { name: 'kolekin', hash: '#visimisi' } },
        { label: 'Skema Kreatif', to: { name: 'kolekin', hash: '#skema' } },
        { label: 'Peluang', to: { name: 'kolekin', hash: '#peluang' } },
        { label: 'Struktur Tim', to: { name: 'kolekin', hash: '#tim' } },
        { label: 'PT Bhuana Enviro Solusi', to: { name: 'pt-bhuana' } },
      ],
    },
    {
      title: 'Layanan Utama',
      links: [
        { label: 'Pengambilan Minyak Jelantah', to: { name: 'kolekin', hash: '#skema' } },
        { label: 'Paket Sisa Makanan', to: { name: 'kolekin', hash: '#skema' } },
        { label: 'Skema Potong Biaya (Net-Off)', to: { name: 'kolekin', hash: '#skema' } },
        { label: 'Laporan Dampak & ESG', to: { name: 'kolekin', hash: '#skema' } },
      ],
    },
  ],
}
