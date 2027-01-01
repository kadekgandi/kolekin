import { L } from '@/i18n'
import heroImg from '@/assets/images/hero-kolekin.jpg'
import bannerImg from '@/assets/images/banner-minyak.jpg'
import peluangBg from '@/assets/images/peluang-bg.jpg'
import aboutImg from '@/assets/images/tentang-kolekin.webp'
import imgPeta from '@/assets/images/skema/foto-peta.webp'
import imgSampah from '@/assets/images/skema/foto-sampah.webp'
import imgTruk from '@/assets/images/skema/foto-truk.webp'
import imgKamera from '@/assets/images/skema/foto-kamera.webp'
import imgSabun from '@/assets/images/skema/foto-sabun.webp'
import imgLaporan from '@/assets/images/skema/foto-laporan.webp'

export const navLinks = [
  { label: L('Tentang', 'About'), hash: '#tentang' },
  { label: L('Cara Kerja', 'How It Works'), hash: '#carakerja' },
  { label: L('Skema', 'Schemes'), hash: '#skema' },
  { label: L('Peluang', 'Opportunity'), hash: '#peluang' },
  { label: L('Tim', 'Team'), hash: '#tim' },
  { label: L('Perusahaan', 'Company'), hash: '#perusahaan' },
  { label: 'Blog', to: { name: 'blog' } },
]

export const images = { hero: heroImg, banner: bannerImg, peluangBg }

export const hero = {
  title: L('Ubah minyak jelantah dan sisa makanan Anda jadi bernilai', 'Turn your used cooking oil and food waste into value'),
  subtitle: L(
    'Pengelolaan dan Pengambilan Minyak Jelantah dan Sampah Makanan yang bertanggung jawab untuk vila, hotel, restoran, dan usaha kuliner di Bali.',
    'Responsible management and collection of used cooking oil and food waste for villas, hotels, restaurants, and food businesses in Bali.',
  ),
  imageAlt: L('Jerigen minyak jelantah yang dikelola secara bertanggung jawab', 'Jerrycans of used cooking oil, managed responsibly'),
}

// Strip 3 pita di bawah hero. Pita pertama sengaja gelap (espresso) supaya tidak
// menyatu dengan overlay kuning hero di atasnya.
export const features = [
  {
    title: L('Harga Transparan', 'Transparent Pricing'),
    text: L('Dibayar per kilogram sesuai area Anda, ditimbang langsung di lokasi.', 'Paid per kilogram based on your area, weighed on the spot.'),
    bg: 'bg-brand-espresso', color: 'text-brand-gold', sub: 'text-white/85', iconBg: 'bg-brand-gold/15 text-brand-gold',
    paths: ['M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z'],
  },
  {
    title: L('Angkut Sisa Makanan', 'Food Waste Pickup'),
    text: L('Diangkut gratis bersama jelantah Anda, dengan batas per kunjungan.', 'Collected free with your used cooking oil, up to a limit per visit.'),
    bg: 'bg-brand-wheat', color: 'text-brand-espresso', sub: 'text-brand-espresso/85', iconBg: 'bg-brand-espresso/10 text-brand-espresso',
    paths: ['M3 6h11v9H3zM14 9h4l3 3v3h-7'],
    circles: [{ cx: 7, cy: 18, r: 2 }, { cx: 17, cy: 18, r: 2 }],
  },
  {
    title: L('Laporan Keberlanjutan', 'Sustainability Report'),
    text: L('Laporan dampak bulanan untuk pelaporan keberlanjutan usaha Anda.', 'Monthly impact reports to support your business sustainability reporting.'),
    bg: 'bg-brand-sky', color: 'text-brand-navy', sub: 'text-brand-navy/85', iconBg: 'bg-brand-navy/10 text-brand-navy',
    paths: ['M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z'],
  },
]

export const about = {
  title: L('Tentang Kolekin', 'About Kolekin'),
  paragraphs: [
    L(
      'Kolekin mengelola **minyak jelantah dan sisa makanan** dari vila, hotel, restoran, dan usaha kuliner lainnya di Bali, dimulai dari **Kabupaten Buleleng**.',
      'Kolekin manages **used cooking oil and food waste** from villas, hotels, restaurants, and other food businesses in Bali, starting in **Buleleng Regency**.',
    ),
    L(
      'Kami tidak hanya bersaing soal harga, tetapi menawarkan **skema yang kreatif**. Minyak yang terkumpul kami salurkan ke mitra penampung untuk **dikelola secara bertanggung jawab**.',
      'We do not compete on price alone; we offer **creative schemes**. The oil we collect is passed on to partner collectors to be **handled responsibly**.',
    ),
  ],
  // Foto: Firman Marek_Brew (Bandung), Pexels, lisensi gratis — https://www.pexels.com/photo/41186590/
  // Orang di foto bukan mitra Kolekin: jangan ditulis seolah-olah ia merekomendasikan Kolekin.
  image: aboutImg,
  imageAlt: L('Pedagang gorengan di Indonesia menggoreng dengan wajan besar berisi minyak', 'Indonesian street vendor frying snacks in a large wok of oil'),
}

export const bannerAlt = L('Tekstur minyak jelantah dalam wadah', 'Texture of used cooking oil in a container')

// Moto + alur kerja (menggantikan Visi & Misi di halaman Kolekin; Visi/Misi perusahaan ada di halaman PT Bhuana)
export const caraKerja = {
  motto: {
    eyebrow: L('Semboyan Kami', 'Our Motto'),
    // Moto resmi Kolekin — sengaja tetap berbahasa Inggris di kedua bahasa
    lead: 'Solving Environmental Problems',
    strong: 'in Creative Ways',
  },
  title: L('Cara Kerja', 'How It Works'),
  subtitle: L(
    'Dari pesan pertama sampai laporan, hanya lima langkah.',
    'From your first message to your report, in just five steps.',
  ),
  // label = kata pendek di ilustrasi; short = deskripsi singkat di kartu;
  // ask = pertanyaan pengunjung di pop-up chat; intro + points = jawabannya;
  // schemes = tampilkan daftar skema (langkah 2)
  steps: [
    {
      label: L('Hubungi', 'Contact'),
      title: L('Hubungi Kami', 'Contact Us'),
      short: L('Kirim pesan WhatsApp berisi lokasi dan perkiraan jumlah.', 'Send a WhatsApp message with your location and estimated amount.'),
      ask: L(
        'Mau dong dijelasin tahap awal kita harus ngapain buat jual minyak bekas atau jelantahnya',
        'Can you walk me through the first step for selling my used cooking oil?',
      ),
      intro: L(
        'Mulai dengan satu pesan lewat WhatsApp atau tombol Hubungi Kami. Agar cepat diproses, siapkan informasi berikut:',
        'Start with one message through WhatsApp or the Contact Us button. To speed things up, have this information ready:',
      ),
      points: [
        L('Nama usaha dan lokasi (vila, hotel, restoran, atau usaha kuliner)', 'Business name and location (villa, hotel, restaurant, or food business)'),
        L('Perkiraan jumlah minyak jelantah per pengambilan', 'Estimated amount of used cooking oil per pickup'),
        L('Apakah sisa makanan juga ingin diangkut', 'Whether you also want food waste collected'),
        L('Waktu pengambilan yang Anda inginkan', 'Your preferred pickup time'),
      ],
    },
    {
      label: L('Skema', 'Scheme'),
      title: L('Pilih Skema', 'Choose a Scheme'),
      short: L('Tentukan skema yang paling cocok sebelum minyak dijemput.', 'Settle on the scheme that suits you before the oil is collected.'),
      ask: L('Skemanya ada apa aja, dan mana yang cocok buat usaha saya?', 'What schemes are there, and which one suits my business?'),
      intro: L(
        'Kita sepakati dulu bagaimana nilai jelantah Anda dimanfaatkan. Ini pilihannya:',
        'First we agree on how the value of your used oil is put to use. Here are the options:',
      ),
      points: [],
      schemes: true,
    },
    {
      label: L('Konfirmasi', 'Confirm'),
      title: L('Konfirmasi Harga dan Jadwal', 'Confirm Price and Schedule'),
      short: L('Harga dan jadwal jemput disepakati bersama di awal.', 'Price and pickup schedule are agreed together up front.'),
      ask: L('Harganya dihitung gimana, terus kapan dijemput?', 'How is the price worked out, and when will you collect?'),
      intro: L(
        'Setelah skemanya cocok, kami konfirmasi harga dan jadwalnya sebelum datang.',
        'Once the scheme fits, we confirm the price and schedule before we come.',
      ),
      points: [
        L('Minyak dibeli per kilogram, harganya mengikuti area lokasi Anda', 'Oil is bought per kilogram, with the price based on your area'),
        L('Ada jumlah setor minimal yang berbeda di tiap area', 'There is a minimum amount, which differs by area'),
        L('Hari penjemputan disepakati bersama', 'The pickup day is agreed together'),
        L('Untuk restoran, hotel, dan vila, kesepakatan ditulis dalam MOU sebelum penjemputan pertama', 'For restaurants, hotels, and villas, the agreement is set out in an MOU before the first pickup'),
      ],
    },
    {
      label: L('Pengambilan', 'Pickup'),
      title: L('Pengambilan', 'Pickup'),
      short: L('Tim kami datang, menimbang, lalu mengangkut di lokasi Anda.', 'Our team comes, weighs, and collects at your location.'),
      ask: L('Pas hari penjemputan nanti prosesnya gimana?', 'What happens on pickup day?'),
      intro: L('Tim Kolekin datang ke lokasi Anda sesuai jadwal yang disepakati.', 'The Kolekin team comes to your location at the agreed time.'),
      points: [
        L('Jelantah ditimbang langsung di lokasi Anda', 'The oil is weighed right at your location'),
        L('Sampah makanan bisa ikut diangkut gratis, dengan batas per kunjungan', 'Food waste can be collected free of charge, up to a limit per visit'),
        L('Minyak yang terkumpul disalurkan ke mitra penampung untuk dikelola secara bertanggung jawab', 'The collected oil is passed to partner collectors to be handled responsibly'),
      ],
    },
    {
      label: L('Laporan', 'Report'),
      title: L('Laporan Dampak', 'Impact Report'),
      short: L('Setiap pengambilan dicatat dan dilaporkan setiap bulan.', 'Every pickup is recorded and reported each month.'),
      ask: L('Setelah dijemput, saya dapat laporannya juga?', 'Will I get a report after the pickup?'),
      intro: L(
        'Dapat. Setiap pengambilan kami catat sebagai dasar laporan untuk usaha Anda.',
        'Yes. We record every pickup as the basis for your report.',
      ),
      points: [
        L('Catatan jumlah untuk setiap pengambilan', 'A record of the amount for every pickup'),
        L('Laporan dampak setiap bulan, apa pun skema yang dipilih', 'An impact report every month, whichever scheme you choose'),
        L('Bahan pendukung laporan ESG dan sertifikasi hijau', 'Supporting material for ESG reports and green certification'),
      ],
    },
  ],
}

// Isi mengikuti dokumen "SKEMA BISNIS KOLEKIN" (skema 4.1 sampai 4.6).
// Jangan cantumkan angka harga di sini: harga dibahas lewat WhatsApp (panduan brand bagian 7).
// Item pertama tampil sebagai kartu utama di samping judul, sisanya sebagai kartu lebar.
export const skema = {
  title: L('Skema Kreatif', 'Creative Schemes'),
  subtitle: L('Enam cara jelantah Anda memberi nilai lebih.', 'Six ways your used oil gives you more.'),
  listTitle: L('Pilih yang cocok untuk usaha Anda', 'Pick what suits your business'),
  other: L(
    'Belum yakin skema mana yang cocok?',
    'Not sure which scheme fits?',
  ),
  otherCta: L('Ceritakan ke kami', 'Tell us about it'),
  items: [
    {
      image: imgPeta,
      title: L('Harga per Area', 'Price by Area'),
      text: L(
        'Jelantah dibayar per kilogram sesuai lokasi Anda, ditimbang langsung di tempat.',
        'Your oil is paid per kilogram based on your location, weighed on the spot.',
      ),
    },
    {
      image: imgSampah,
      title: L('Bundling Sampah Makanan', 'Food Waste Bundling'),
      text: L(
        'Sampah makanan ikut diangkut gratis saat kami menjemput jelantah, dengan batas per kunjungan.',
        'We collect your food waste for free when we pick up your oil, up to a limit per visit.',
      ),
    },
    {
      image: imgTruk,
      title: L('Potong Biaya (Net‑Off)', 'Cost Offset (Net‑Off)'),
      text: L(
        'Untuk lokasi di luar area layanan: nilai jelantah Anda memotong biaya angkut, termasuk sampah makanan.',
        'For locations outside our service area: the value of your oil offsets the pickup cost, food waste included.',
      ),
    },
    {
      image: imgKamera,
      title: L('Barter Eksposur', 'Exposure Barter'),
      text: L(
        'Tukar jelantah dengan video dan artikel promosi untuk usaha Anda, tanpa uang tunai.',
        'Swap your oil for promotional videos and articles about your business, no cash involved.',
      ),
    },
    {
      image: imgSabun,
      title: L('Barter Produk Olahan', 'Product Barter'),
      text: L(
        'Jelantah kembali kepada Anda sebagai sabun atau lilin. Jumlahnya disepakati sebelum penjemputan.',
        'Your oil comes back to you as soap or candles. The amount is agreed before pickup.',
      ),
    },
    {
      image: imgLaporan,
      title: L('Laporan Dampak', 'Impact Report'),
      text: L(
        'Setiap mitra menerima laporan bulanan, apa pun skemanya. Berguna untuk ESG dan sertifikasi hijau.',
        'Every partner gets a monthly report, whatever the scheme. Useful for ESG and green certification.',
      ),
    },
  ],
}

export const peluang = {
  title: L('Peluang', 'Opportunity'),
  chart: {
    title: L('Komposisi sampah di Bali, 2024', 'Waste composition in Bali, 2024'),
    subtitle: L('Sisa makanan serta kayu dan ranting mencapai sekitar 66%.', 'Food waste plus wood and twigs make up about 66%.'),
    source: L(
      'Sumber: SIPSN, dikutip Tirto.id. Total timbulan 2024 sekitar 1,17 juta ton.',
      'Source: SIPSN, as cited by Tirto.id. Total waste generated in 2024 was about 1.17 million tons.',
    ),
    bars: [
      { label: L('Kayu dan ranting', 'Wood and twigs'), display: L('38,2%', '38.2%'), value: 38.2, color: 'bg-brand-gold' },
      { label: L('Sisa makanan', 'Food waste'), display: L('27,66%', '27.66%'), value: 27.66, color: 'bg-brand-amber' },
      { label: L('Plastik', 'Plastic'), display: L('16,91%', '16.91%'), value: 16.91, color: 'bg-brand-sky' },
      { label: L('Kertas dan karton', 'Paper and cardboard'), display: L('8,22%', '8.22%'), value: 8.22, color: 'bg-brand-mist' },
      { label: L('Lainnya', 'Others'), display: L('9,01%', '9.01%'), value: 9.01, color: 'bg-brand-stone' },
    ],
  },
  points: [
    {
      title: L('Pusat Pariwisata Ramai', 'A Busy Tourism Hub'),
      text: L(
        'Buleleng, termasuk Lovina, Sudaji, dan Munduk, punya lebih dari 50 calon mitra hotel serta banyak vila dan usaha kuliner.',
        'Buleleng, including Lovina, Sudaji, and Munduk, has more than 50 potential hotel partners as well as many villas and food businesses.',
      ),
    },
    {
      title: L('Pasar Belum Transparan', 'A Market Lacking Transparency'),
      text: L(
        'Harga yang tidak konsisten dan tidak terbuka membuat pelaku usaha sulit mendapat mitra andal.',
        'Inconsistent and undisclosed prices make it hard for businesses to find reliable partners.',
      ),
    },
    {
      title: L('Layanan Bernilai Tambah', 'Value-Added Services'),
      text: L(
        'Harga transparan, angkut sekaligus, barter, dan laporan dampak bulanan.',
        'Transparent pricing, combined pickup, barter, and monthly impact reports.',
      ),
    },
    {
      title: L('Kebutuhan Sertifikasi Hijau', 'Demand for Green Certification'),
      text: L(
        'Regulasi dan tuntutan sertifikasi ramah lingkungan mendorong hotel mencari mitra keberlanjutan.',
        'Regulations and eco-certification requirements push hotels to look for sustainability partners.',
      ),
    },
  ],
}

export const cta = { title: L('Mulai setor sampahmu bersama Kolekin', 'Start handing over your waste with Kolekin') }

export const parent = {
  title: 'PT Bhuana Enviro Solusi',
  text: L(
    'Kolekin adalah unit bisnis pertama PT Bhuana Enviro Solusi, perusahaan yang mengembangkan solusi pengelolaan limbah yang kreatif dan berbasis riset.',
    'Kolekin is the first business unit of PT Bhuana Enviro Solusi, a company that develops creative, research-based waste management solutions.',
  ),
  button: L('Tentang PT Bhuana Enviro Solusi', 'About PT Bhuana Enviro Solusi'),
}

export const footer = {
  description: L(
    'Pengelolaan minyak jelantah dan sisa makanan yang bertanggung jawab untuk vila, hotel, restoran, dan usaha kuliner di Bali.',
    'Responsible management of used cooking oil and food waste for villas, hotels, restaurants, and food businesses in Bali.',
  ),
  columns: [
    {
      title: L('Jelajahi', 'Explore'),
      links: [
        { label: L('Tentang Kami', 'About Us'), to: { name: 'kolekin', hash: '#tentang' } },
        { label: L('Cara Kerja', 'How It Works'), to: { name: 'kolekin', hash: '#carakerja' } },
        { label: L('Skema Kreatif', 'Creative Schemes'), to: { name: 'kolekin', hash: '#skema' } },
        { label: L('Peluang', 'Opportunity'), to: { name: 'kolekin', hash: '#peluang' } },
        { label: L('Struktur Tim', 'Our Team'), to: { name: 'kolekin', hash: '#tim' } },
        { label: 'Blog', to: { name: 'blog' } },
        { label: 'PT Bhuana Enviro Solusi', to: { name: 'pt-bhuana' } },
      ],
    },
    {
      title: L('Layanan Utama', 'Main Services'),
      links: [
        { label: L('Pengambilan Minyak Jelantah', 'Used Cooking Oil Collection'), to: { name: 'kolekin', hash: '#skema' } },
        { label: L('Bundling Sampah Makanan', 'Food Waste Bundling'), to: { name: 'kolekin', hash: '#skema' } },
        { label: L('Barter Eksposur dan Produk', 'Exposure and Product Barter'), to: { name: 'kolekin', hash: '#skema' } },
        { label: L('Laporan Keberlanjutan', 'Sustainability Reports'), to: { name: 'kolekin', hash: '#skema' } },
      ],
    },
  ],
}
