import heroImg from '@/assets/images/hero-bhuana.jpg'
import aboutImg from '@/assets/images/tentang-bhuana.jpg'
import bannerImg from '@/assets/images/banner-daur-ulang.jpg'
import filosofiImg from '@/assets/images/filosofi-bhuana.jpg'

export const navLinks = [
  { label: 'Tentang', hash: '#tentang' },
  { label: 'Visi Misi', hash: '#visimisi' },
  { label: 'Unit Bisnis', hash: '#unit' },
  { label: 'Tim', hash: '#tim' },
]

export const images = { hero: heroImg, about: aboutImg, banner: bannerImg, filosofi: filosofiImg }

export const hero = {
  title: 'Mengubah limbah terabaikan menjadi nilai ekonomi',
  subtitle: 'Unit bisnis kreatif untuk pengelolaan limbah, didukung riset dan pengembangan.',
}

export const about = {
  title: 'Tentang Kami',
  paragraphs: [
    'Setiap aktivitas manusia menghasilkan limbah. Perhatian publik sering tertuju pada plastik, padahal jumlahnya kurang dari 30% total limbah. Limbah organik, elektronik, dan B3 masih menyisakan banyak celah dan peluang.',
    'PT Bhuana Enviro Solusi hadir untuk mengisi celah tersebut lewat unit bisnis khusus dan produk kreatif, lebih dari sekadar mengumpulkan limbah, dengan R&D yang berkelanjutan.',
  ],
  imageAlt: 'Tetesan minyak limbah yang diolah secara riset',
}

export const bannerAlt = 'Pemilahan tempat sampah daur ulang warna-warni'

export const filosofi = {
  title: 'Filosofi Kami',
  paragraphs: [
    'Entropi adalah kecenderungan alami energi dan materi menuju ketidakteraturan. Konsumsi tanpa kendali mempercepatnya di seluruh Bhuana (Bumi), sehingga sumber daya berserakan menjadi limbah.',
    'Minyak jelantah adalah contoh nyatanya. Kami memasukkan “energi inovasi” lewat R&D dan model bisnis kreatif untuk memulihkan keteraturan dan mengubah beban lingkungan menjadi aset bernilai.',
  ],
  imageAlt: 'Pengelolaan limbah skala besar',
}

export const pillars = [
  {
    title: 'Rekayasa Kreatif',
    text: 'Limbah bukan akhir dari sebuah siklus. Lewat R&D dan kreativitas, kami mengolahnya menjadi solusi bernilai tinggi.',
    bg: 'bg-brand-blueMid', color: 'text-white', sub: 'text-white/85', iconBg: 'bg-white/15 text-white',
    paths: ['M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z'],
  },
  {
    title: 'Tanggung Jawab Menyeluruh',
    text: 'Setiap langkah dirancang untuk mengurangi entropi lingkungan dengan pengelolaan yang bersih, tepat, dan akuntabel.',
    bg: 'bg-brand-mist', color: 'text-brand-navy', sub: 'text-brand-navy/85', iconBg: 'bg-brand-navy/10 text-brand-navy',
    paths: ['M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z'],
  },
  {
    title: 'Nilai Timbal Balik',
    text: 'Aksi lingkungan harus memberi manfaat yang adil bagi masyarakat, mitra, dan alam.',
    bg: 'bg-brand-sky', color: 'text-brand-navy', sub: 'text-brand-navy/85', iconBg: 'bg-brand-navy/10 text-brand-navy',
    paths: ['M4 9h13m-4-4l4 4-4 4M20 15H7m4-4l-4 4 4 4'],
  },
]

export const units = {
  title: 'Unit Bisnis',
  items: [
    { title: 'Kolekin', text: 'Pengumpulan dan pengelolaan minyak jelantah serta sisa makanan di Bali.', border: 'border-brand-gold', link: { label: 'Buka website Kolekin →', to: { name: 'kolekin' } } },
    { title: 'Produk Pakan Unggas', text: 'Pakan unggas dari limbah organik, berbasis R&D dan praktik peternakan organik.', border: 'border-brand-sky' },
    { title: 'Jasa Konsultasi', text: 'Solusi berkelanjutan untuk industri dan kelompok dengan pendekatan kreatif dan sistematis.', border: 'border-brand-blueBright' },
    { title: 'Manajemen Acara', text: 'Konsultasi acara dan MICE agar brand Anda berdampak positif bagi lingkungan.', border: 'border-brand-mist' },
  ],
}

export const cta = { title: 'Mari ubah limbah Anda jadi bernilai' }

export const footer = {
  description: 'Unit bisnis kreatif untuk pengelolaan limbah berbasis riset dan pengembangan berkelanjutan di Indonesia.',
  columns: [
    {
      title: 'Jelajahi',
      links: [
        { label: '← Kembali ke Kolekin', to: { name: 'kolekin' } },
        { label: 'Tentang Kami', to: { name: 'pt-bhuana', hash: '#tentang' } },
        { label: 'Visi & Misi', to: { name: 'pt-bhuana', hash: '#visimisi' } },
        { label: 'Unit Bisnis', to: { name: 'pt-bhuana', hash: '#unit' } },
        { label: 'Struktur Tim', to: { name: 'pt-bhuana', hash: '#tim' } },
      ],
    },
    {
      title: 'Unit Bisnis',
      links: [
        { label: 'Kolekin', to: { name: 'kolekin' } },
        { label: 'Produk Pakan Unggas', to: { name: 'pt-bhuana', hash: '#unit' } },
        { label: 'Jasa Konsultasi', to: { name: 'pt-bhuana', hash: '#unit' } },
        { label: 'Manajemen Acara', to: { name: 'pt-bhuana', hash: '#unit' } },
      ],
    },
  ],
}
