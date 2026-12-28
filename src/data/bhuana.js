import { L } from '@/i18n'
import aboutImg from '@/assets/images/tentang-bhuana.webp'
import bannerImg from '@/assets/images/banner-daur-ulang.jpg'
import filosofiImg from '@/assets/images/filosofi-bhuana.jpg'
import kolekinImg from '@/assets/images/units/kolekin.jpg'
import pakanImg from '@/assets/images/units/pakan.jpg'
import konsultasiImg from '@/assets/images/units/konsultasi.jpg'
import eventImg from '@/assets/images/units/event.jpg'

export const navLinks = [
  { label: L('Tentang', 'About'), hash: '#tentang' },
  { label: L('Misi', 'Mission'), hash: '#misi' },
  { label: L('Unit Bisnis', 'Business Units'), hash: '#unit' },
  { label: L('Tim', 'Team'), hash: '#tim' },
]

export const backTo = {
  label: L('← Kolekin', '← Kolekin'),
  mobileLabel: L('← Kembali ke Kolekin', '← Back to Kolekin'),
  to: { name: 'kolekin' },
}

export const images = { about: aboutImg, banner: bannerImg, filosofi: filosofiImg }

// Penanda **tebal** diproses komponen RichText.
export const hero = {
  eyebrow: L('Pengelolaan Lingkungan & Ekonomi Sirkular', 'Environmental Management & Circular Economy'),
  title: L('Mengubah sampah yang nyampah banget jadi nilai ekonomi', 'Turning seriously trashy waste into economic value'),
  subtitle: L(
    'Kami bergerak di bidang **pengelolaan lingkungan dan ekonomi sirkular**, khususnya pengumpulan serta daur ulang minyak jelantah melalui unit usaha Kolekin.',
    'We work in **environmental management and the circular economy**, specifically the collection and recycling of used cooking oil through our business unit, Kolekin.',
  ),
}

export const about = {
  title: L('Tentang Kami', 'About Us'),
  paragraphs: [
    L(
      'Setiap aktivitas manusia menghasilkan limbah. Perhatian publik sering tertuju pada plastik, padahal jumlahnya **kurang dari 30%** total limbah. **Limbah organik, elektronik, dan B3** masih menyisakan banyak celah dan peluang.',
      'Every human activity produces waste. Public attention often falls on plastic, even though it makes up **less than 30%** of total waste. **Organic, electronic, and hazardous (B3) waste** still leave many gaps and opportunities.',
    ),
    L(
      'PT Bhuana Enviro Solusi hadir untuk mengisi celah tersebut lewat **unit bisnis khusus** dan **produk kreatif**, lebih dari sekadar mengumpulkan limbah, dengan **R&D yang berkelanjutan.**',
      'PT Bhuana Enviro Solusi exists to fill those gaps through **dedicated business units** and **creative products**, going beyond simply collecting waste, with **continuous R&D.**',
    ),
  ],
  imageAlt: L(
    'Tangan memasukkan sisa makanan dan minyak jelantah ke tong daur ulang hijau',
    'Hands putting food scraps and used cooking oil into a green recycling bin',
  ),
}

export const bannerAlt = L('Pemilahan tempat sampah daur ulang warna-warni', 'Colorful recycling bins for waste sorting')

export const filosofi = {
  title: L('Filosofi Kami', 'Our Philosophy'),
  paragraphs: [
    L(
      'Entropi adalah kecenderungan alami energi dan materi menuju ketidakteraturan. Konsumsi tanpa kendali mempercepatnya di seluruh Bhuana (Bumi), sehingga sumber daya berserakan menjadi limbah.',
      'Entropy is the natural tendency of energy and matter toward disorder. Uncontrolled consumption accelerates it across Bhuana (Earth), scattering resources into waste.',
    ),
    L(
      'Minyak jelantah adalah contoh nyatanya. Kami memasukkan “energi inovasi” lewat R&D dan model bisnis kreatif untuk memulihkan keteraturan dan mengubah beban lingkungan menjadi aset bernilai.',
      'Used cooking oil is a clear example. We inject “innovation energy” through R&D and creative business models to restore order and turn environmental burdens into valuable assets.',
    ),
  ],
  imageAlt: L('Pengelolaan limbah skala besar', 'Large-scale waste management'),
}

export const pillars = [
  {
    title: L('Rekayasa Kreatif', 'Creative Engineering'),
    text: L(
      'Limbah bukan akhir dari sebuah siklus. Lewat R&D dan kreativitas, kami mengolahnya menjadi solusi bernilai tinggi.',
      'Waste is not the end of a cycle. Through R&D and creativity, we turn it into high-value solutions.',
    ),
    bg: 'bg-brand-blueMid', color: 'text-white', sub: 'text-white/85', iconBg: 'bg-white/15 text-white',
    paths: ['M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z'],
  },
  {
    title: L('Tanggung Jawab Menyeluruh', 'Comprehensive Responsibility'),
    text: L(
      'Setiap langkah dirancang untuk mengurangi entropi lingkungan dengan pengelolaan yang bersih, tepat, dan akuntabel.',
      'Every step is designed to reduce environmental entropy through clean, precise, and accountable management.',
    ),
    bg: 'bg-brand-mist', color: 'text-brand-navy', sub: 'text-brand-navy/85', iconBg: 'bg-brand-navy/10 text-brand-navy',
    paths: ['M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z'],
  },
  {
    title: L('Nilai Timbal Balik', 'Mutual Value'),
    text: L(
      'Aksi lingkungan harus memberi manfaat yang adil bagi masyarakat, mitra, dan alam.',
      'Environmental action must deliver fair benefits to communities, partners, and nature.',
    ),
    bg: 'bg-brand-sky', color: 'text-brand-navy', sub: 'text-brand-navy/85', iconBg: 'bg-brand-navy/10 text-brand-navy',
    paths: ['M4 9h13m-4-4l4 4-4 4M20 15H7m4-4l-4 4 4 4'],
  },
]

// Unit Bisnis: kapsul gradasi biru. bg/fg/sub = class warna; letter = nama unit di tengah kapsul.
export const units = {
  title: L('Unit Bisnis', 'Business Units'),
  subtitle: L('Empat unit usaha dengan satu tujuan: mengubah limbah menjadi nilai.', 'Four business units with one goal: turning waste into value.'),
  items: [
    {
      name: 'Kolekin',
      // photo: foto latar kapsul; photoPos: titik fokus saat foto terpotong
      photo: kolekinImg,
      photoPos: '55% 55%',
      text: L('Pengumpulan dan pengelolaan minyak jelantah serta sisa makanan di Bali.', 'Collection and management of used cooking oil and food waste in Bali.'),
      bg: 'bg-gradient-to-b from-white via-[#f1f8ff] to-[#d4e8ff]', fg: 'text-brand-navy', sub: 'text-brand-navy/80',
      link: { label: L('Buka website Kolekin →', 'Open the Kolekin website →'), to: { name: 'kolekin' } },
    },
    {
      photo: pakanImg,
      photoPos: '75% 45%',
      name: L('Produk Pakan Unggas', 'Poultry Feed Products'),
      text: L(
        'Pakan unggas dari limbah organik, berbasis R&D dan praktik peternakan organik.',
        'Poultry feed made from organic waste, based on R&D and organic farming practices.',
      ),
      bg: 'bg-gradient-to-b from-[#e0efff] to-brand-sky', fg: 'text-brand-navy', sub: 'text-brand-navy/85',
    },
    {
      photo: konsultasiImg,
      photoPos: '50% 45%',
      name: L('Jasa Konsultasi', 'Consulting Services'),
      text: L(
        'Solusi berkelanjutan untuk industri dan kelompok dengan pendekatan kreatif dan sistematis.',
        'Sustainable solutions for industries and groups using a creative, systematic approach.',
      ),
      bg: 'bg-gradient-to-b from-brand-sky to-brand-blueBright', fg: 'text-brand-navy', sub: 'text-brand-navy/90',
    },
    {
      photo: eventImg,
      photoPos: '20% 30%',
      name: L('Management Event', 'Event Management'),
      text: L(
        'Konsultasi acara dan MICE agar brand Anda berdampak positif bagi lingkungan.',
        'Event and MICE consulting so your brand makes a positive environmental impact.',
      ),
      bg: 'bg-gradient-to-b from-brand-blueBright to-brand-blueMid', fg: 'text-white', sub: 'text-white/90',
    },
  ],
}

export const cta = { title: L('Mari ubah limbah Anda jadi bernilai', "Let's turn your waste into value") }

export const footer = {
  description: L(
    'Unit bisnis kreatif untuk pengelolaan limbah berbasis riset dan pengembangan berkelanjutan di Indonesia.',
    'Creative business units for waste management, driven by continuous research and development in Indonesia.',
  ),
  columns: [
    {
      title: L('Jelajahi', 'Explore'),
      links: [
        { label: L('← Kembali ke Kolekin', '← Back to Kolekin'), to: { name: 'kolekin' } },
        { label: L('Tentang Kami', 'About Us'), to: { name: 'pt-bhuana', hash: '#tentang' } },
        { label: L('Misi', 'Mission'), to: { name: 'pt-bhuana', hash: '#misi' } },
        { label: L('Unit Bisnis', 'Business Units'), to: { name: 'pt-bhuana', hash: '#unit' } },
        { label: L('Struktur Tim', 'Our Team'), to: { name: 'pt-bhuana', hash: '#tim' } },
      ],
    },
    {
      title: L('Unit Bisnis', 'Business Units'),
      links: [
        { label: 'Kolekin', to: { name: 'kolekin' } },
        { label: L('Produk Pakan Unggas', 'Poultry Feed Products'), to: { name: 'pt-bhuana', hash: '#unit' } },
        { label: L('Jasa Konsultasi', 'Consulting Services'), to: { name: 'pt-bhuana', hash: '#unit' } },
        { label: L('Management Event', 'Event Management'), to: { name: 'pt-bhuana', hash: '#unit' } },
      ],
    },
  ],
}
