import { L } from '@/i18n'
import heroImg from '@/assets/images/hero-kolekin.jpg'
import bannerImg from '@/assets/images/banner-minyak.jpg'
import peluangBg from '@/assets/images/peluang-bg.jpg'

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
    text: L('Harga beli dihitung dari jarak dan jumlah yang sudah dikonfirmasi.', 'The purchase price is calculated from the distance and the confirmed quantity.'),
    bg: 'bg-brand-espresso', color: 'text-brand-gold', sub: 'text-white/85', iconBg: 'bg-brand-gold/15 text-brand-gold',
    paths: ['M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z'],
  },
  {
    title: L('Angkut Sisa Makanan', 'Food Waste Pickup'),
    text: L('Diambil sekaligus dengan minyak jelantah Anda, dengan biaya lebih rendah.', 'Collected together with your used cooking oil, at a lower cost.'),
    bg: 'bg-brand-wheat', color: 'text-brand-espresso', sub: 'text-brand-espresso/85', iconBg: 'bg-brand-espresso/10 text-brand-espresso',
    paths: ['M3 6h11v9H3zM14 9h4l3 3v3h-7'],
    circles: [{ cx: 7, cy: 18, r: 2 }, { cx: 17, cy: 18, r: 2 }],
  },
  {
    title: L('Laporan Keberlanjutan', 'Sustainability Report'),
    text: L('Laporan dampak berkala untuk pelaporan keberlanjutan usaha Anda.', 'Regular impact reports to support your business sustainability reporting.'),
    bg: 'bg-brand-sky', color: 'text-brand-navy', sub: 'text-brand-navy/85', iconBg: 'bg-brand-navy/10 text-brand-navy',
    paths: ['M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z'],
  },
]

export const about = {
  title: L('Tentang Kolekin', 'About Kolekin'),
  paragraphs: [
    L(
      'Kolekin mengelola minyak jelantah dan sisa makanan dari vila, hotel, restoran, dan usaha kuliner lainnya di Bali, dimulai dari Kabupaten Buleleng.',
      'Kolekin manages used cooking oil and food waste from villas, hotels, restaurants, and other food businesses in Bali, starting in Buleleng Regency.',
    ),
    L(
      'Kami tidak hanya bersaing soal harga, tetapi menawarkan skema yang kreatif. Minyak yang terkumpul kami salurkan ke mitra penampung untuk dikelola secara bertanggung jawab.',
      'We do not compete on price alone; we offer creative schemes. The oil we collect is passed on to partner collectors to be handled responsibly.',
    ),
  ],
  // TODO: foto ini masih hotlink ke situs Astra Agro. Ganti dengan foto milik sendiri
  // (taruh di src/assets/images lalu import seperti gambar lain).
  image: 'https://www.astra-agro.co.id/wp-content/uploads/2021/06/mengenal-minyak-sawit-merah-dan-manfaatnya-bagi-tubuh-tingkatkan-kesehatan-otak.jpg',
  imageAlt: L('Botol minyak sawit merah dengan latar tandan buah kelapa sawit', 'Bottle of red palm oil against a backdrop of oil palm fruit bunches'),
}

export const bannerAlt = L('Tekstur minyak jelantah dalam wadah', 'Texture of used cooking oil in a container')

// Moto + alur kerja (menggantikan Visi & Misi di halaman Kolekin; Visi/Misi perusahaan ada di halaman PT Bhuana)
export const caraKerja = {
  motto: {
    eyebrow: L('Moto', 'Our Motto'),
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
  // intro + points = isi pop-up "Klik Detail"; schemes = tampilkan 6 skema (langkah 4); cta = tombol WhatsApp
  steps: [
    {
      label: L('Hubungi', 'Contact'),
      title: L('Hubungi Kami', 'Contact Us'),
      short: L('Kirim pesan WhatsApp berisi lokasi dan perkiraan jumlah.', 'Send a WhatsApp message with your location and estimated amount.'),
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
      cta: true,
    },
    {
      label: L('Konfirmasi', 'Confirm'),
      title: L('Konfirmasi dan Harga', 'Confirm and Price'),
      short: L('Kami jadwalkan pengambilan dan hitung harga dari jarak dan jumlah.', 'We schedule the pickup and price it by distance and quantity.'),
      intro: L(
        'Setelah menerima informasi Anda, kami mengatur jadwal dan menghitung harganya.',
        'Once we receive your details, we arrange the schedule and work out the price.',
      ),
      points: [
        L('Minyak dibeli per kilogram', 'Oil is bought per kilogram'),
        L('Harga dihitung otomatis dari jarak ke gudang kami dan jumlah yang dikonfirmasi', 'The price is calculated automatically from the distance to our warehouse and the confirmed quantity'),
        L('Jadwal pengambilan disepakati bersama', 'The pickup schedule is agreed together'),
      ],
    },
    {
      label: L('Pengambilan', 'Pickup'),
      title: L('Pengambilan', 'Pickup'),
      short: L('Tim kami ambil minyak dan sisa makanan sekaligus di lokasi Anda.', 'Our team collects the oil and food waste together at your location.'),
      intro: L('Tim Kolekin datang ke lokasi Anda sesuai jadwal yang disepakati.', 'The Kolekin team comes to your location at the agreed time.'),
      points: [
        L('Minyak jelantah dan sisa makanan diangkut dalam satu kunjungan', 'Used cooking oil and food waste are collected in a single visit'),
        L('Diambil bersama minyak, biaya angkut sisa makanan lebih rendah', 'Collected together with the oil, food waste pickup costs less'),
        L('Minyak yang terkumpul disalurkan ke mitra penampung untuk dikelola secara bertanggung jawab', 'The collected oil is passed to partner collectors to be handled responsibly'),
      ],
    },
    {
      label: L('Skema', 'Scheme'),
      title: L('Kesepakatan Skema', 'Agree on a Scheme'),
      short: L('Pilih satu dari enam skema yang paling cocok untuk usaha Anda.', 'Choose one of six schemes that best fits your business.'),
      intro: L(
        'Kita sepakati bersama bagaimana nilai minyak jelantah Anda dimanfaatkan. Pilih satu dari enam skema berikut:',
        'Together we agree on how the value of your used cooking oil is put to use. Choose one of the six schemes below:',
      ),
      points: [],
      schemes: true,
      cta: true,
    },
    {
      label: L('Laporan', 'Report'),
      title: L('Laporan Keberlanjutan', 'Sustainability Report'),
      short: L('Setiap pengambilan tercatat digital, lengkap dengan laporan berkala.', 'Every pickup is logged digitally, with regular reports.'),
      intro: L(
        'Setiap pengambilan dicatat secara digital sebagai dasar laporan untuk usaha Anda.',
        'Every pickup is recorded digitally as the basis for reports for your business.',
      ),
      points: [
        L('Catatan digital untuk setiap pengambilan', 'A digital record of every pickup'),
        L('Laporan berkala untuk perusahaan Anda', 'Regular reports for your company'),
        L('Bahan untuk laporan keberlanjutan dan kebutuhan sertifikasi ramah lingkungan', 'Material for sustainability reporting and eco-certification needs'),
      ],
    },
  ],
}

// paths: kumpulan path SVG (viewBox 24x24, stroke). circle opsional.
export const skema = {
  title: L('Skema Kreatif', 'Creative Schemes'),
  subtitle: L('Enam cara minyak jelantah Anda memberi nilai lebih.', 'Six ways your used cooking oil can give you more value.'),
  items: [
    {
      title: L('Harga Sesuai Jarak dan Jumlah', 'Pricing Based on Distance and Volume'),
      text: L(
        'Minyak dibeli per kilogram. Harga dihitung otomatis dari jarak gudang kami dan jumlah yang dikonfirmasi.',
        'Oil is bought per kilogram. The price is calculated automatically from the distance to our warehouse and the confirmed quantity.',
      ),
      tags: [L('Per kilogram', 'Per kilogram'), L('Harga otomatis', 'Automatic price')],
      highlight: L('Per kg', 'Per kg'),
      paths: ['M12 21s-6-5.686-6-10a6 6 0 1112 0c0 4.314-6 10-6 10z'],
      circle: { cx: 12, cy: 11, r: 2.2 },
    },
    {
      title: L('Paket Sisa Makanan', 'Food Waste Package'),
      text: L('Sisa makanan diangkut bersamaan dengan minyak jelantah.', 'Food waste is collected together with the used cooking oil.'),
      tags: [L('Sisa makanan', 'Food waste'), L('Sekali angkut', 'Single pickup')],
      highlight: L('Sekaligus', 'Combined'),
      paths: ['M6 7h12l-1 13H7L6 7zM9 7V5a3 3 0 016 0v2'],
    },
    {
      title: L('Skema Potong Biaya (Net-Off)', 'Cost Offset Scheme (Net-Off)'),
      text: L(
        'Nilai minyak jelantah Anda memotong biaya pengangkutan sisa makanan.',
        'The value of your used cooking oil is deducted from the cost of collecting food waste.',
      ),
      tags: [L('Potong biaya', 'Cost offset'), L('Sisa makanan', 'Food waste')],
      highlight: 'Net-Off',
      paths: ['M4 9h13m-4-4l4 4-4 4M20 15H7m4-4l-4 4 4 4'],
    },
    {
      title: L('Barter Promosi', 'Promotional Barter'),
      text: L(
        'Tukar nilai minyak dengan artikel, foto produk, konten kampanye, atau desain digital.',
        'Exchange the value of your oil for articles, product photos, campaign content, or digital design.',
      ),
      tags: [L('Barter', 'Barter'), L('Konten & desain', 'Content & design')],
      highlight: L('Promosi', 'Promotion'),
      paths: ['M11 5.882V19.24a1.76 1.76 0 01-3.417.592l-2.147-6.15M18 13a3 3 0 100-6M5.436 13.683A4.001 4.001 0 017 6h1.832c4.1 0 7.625-1.234 9.168-3v14c-1.543-1.766-5.067-3-9.168-3H7a3.988 3.988 0 01-1.564-.317z'],
    },
    {
      title: L('Laporan Dampak dan Apresiasi', 'Impact Reports and Recognition'),
      text: L(
        'Setiap pengambilan tercatat secara digital, dengan laporan rutin untuk perusahaan Anda.',
        'Every pickup is recorded digitally, with regular reports for your company.',
      ),
      tags: [L('Digital', 'Digital'), L('Berkala', 'Regular')],
      highlight: L('Laporan', 'Reports'),
      paths: ['M9 17v-2m3 2v-4m3 4v-6m2 10H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z'],
    },
    {
      title: L('Barter Produk Daur Ulang', 'Recycled Product Barter'),
      text: L(
        'Tukar nilai minyak dengan pakan unggas, kompos, atau lilin dari minyak jelantah.',
        'Exchange the value of your oil for poultry feed, compost, or candles made from used cooking oil.',
      ),
      tags: [L('Barter', 'Barter'), L('Daur ulang', 'Recycled')],
      highlight: L('Produk', 'Products'),
      paths: ['M5 19c2-7 8-12 14-14-2 6-7 12-14 14z', 'M5 19l5-5'],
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
        'Harga transparan, angkut sekaligus, potong biaya, barter, dan laporan keberlanjutan.',
        'Transparent pricing, combined pickup, cost offsetting, barter, and sustainability reports.',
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
        { label: L('Paket Sisa Makanan', 'Food Waste Package'), to: { name: 'kolekin', hash: '#skema' } },
        { label: L('Skema Potong Biaya (Net-Off)', 'Cost Offset Scheme (Net-Off)'), to: { name: 'kolekin', hash: '#skema' } },
        { label: L('Laporan Keberlanjutan', 'Sustainability Reports'), to: { name: 'kolekin', hash: '#skema' } },
      ],
    },
  ],
}
