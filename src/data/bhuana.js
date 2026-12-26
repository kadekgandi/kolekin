import { L } from '@/i18n'
import heroImg from '@/assets/images/hero-bhuana.jpg'
import aboutImg from '@/assets/images/tentang-bhuana.jpg'
import bannerImg from '@/assets/images/banner-daur-ulang.jpg'
import filosofiImg from '@/assets/images/filosofi-bhuana.jpg'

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

export const images = { hero: heroImg, about: aboutImg, banner: bannerImg, filosofi: filosofiImg }

export const hero = {
  title: L('Mengubah limbah terabaikan menjadi nilai ekonomi', 'Turning overlooked waste into economic value'),
  subtitle: L(
    'Unit bisnis kreatif untuk pengelolaan limbah, didukung riset dan pengembangan.',
    'Creative business units for waste management, backed by research and development.',
  ),
}

export const about = {
  title: L('Tentang Kami', 'About Us'),
  paragraphs: [
    L(
      'Setiap aktivitas manusia menghasilkan limbah. Perhatian publik sering tertuju pada plastik, padahal jumlahnya kurang dari 30% total limbah. Limbah organik, elektronik, dan B3 masih menyisakan banyak celah dan peluang.',
      'Every human activity produces waste. Public attention often falls on plastic, even though it makes up less than 30% of total waste. Organic, electronic, and hazardous (B3) waste still leave many gaps and opportunities.',
    ),
    L(
      'PT Bhuana Enviro Solusi hadir untuk mengisi celah tersebut lewat unit bisnis khusus dan produk kreatif, lebih dari sekadar mengumpulkan limbah, dengan R&D yang berkelanjutan.',
      'PT Bhuana Enviro Solusi exists to fill those gaps through dedicated business units and creative products, going beyond simply collecting waste, with continuous R&D.',
    ),
  ],
  imageAlt: L('Tetesan minyak limbah yang diolah secara riset', 'Drops of waste oil processed through research'),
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

export const units = {
  title: L('Unit Bisnis', 'Business Units'),
  items: [
    {
      title: 'Kolekin',
      text: L('Pengumpulan dan pengelolaan minyak jelantah serta sisa makanan di Bali.', 'Collection and management of used cooking oil and food waste in Bali.'),
      border: 'border-brand-gold',
      link: { label: L('Buka website Kolekin →', 'Open the Kolekin website →'), to: { name: 'kolekin' } },
    },
    {
      title: L('Produk Pakan Unggas', 'Poultry Feed Products'),
      text: L(
        'Pakan unggas dari limbah organik, berbasis R&D dan praktik peternakan organik.',
        'Poultry feed made from organic waste, based on R&D and organic farming practices.',
      ),
      border: 'border-brand-sky',
    },
    {
      title: L('Jasa Konsultasi', 'Consulting Services'),
      text: L(
        'Solusi berkelanjutan untuk industri dan kelompok dengan pendekatan kreatif dan sistematis.',
        'Sustainable solutions for industries and groups using a creative, systematic approach.',
      ),
      border: 'border-brand-blueBright',
    },
    {
      title: L('Management Event', 'Event Management'),
      text: L(
        'Konsultasi acara dan MICE agar brand Anda berdampak positif bagi lingkungan.',
        'Event and MICE consulting so your brand makes a positive environmental impact.',
      ),
      border: 'border-brand-mist',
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
