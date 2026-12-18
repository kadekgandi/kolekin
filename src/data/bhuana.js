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
  { title: 'Rekayasa Kreatif', text: 'Limbah bukan akhir dari sebuah siklus. Lewat R&D dan kreativitas, kami mengolahnya menjadi solusi bernilai tinggi.', bg: 'bg-brand-blueMid', color: 'text-white', sub: 'text-white/85' },
  { title: 'Tanggung Jawab Menyeluruh', text: 'Setiap langkah dirancang untuk mengurangi entropi lingkungan dengan pengelolaan yang bersih, tepat, dan akuntabel.', bg: 'bg-brand-mist', color: 'text-brand-navy', sub: 'text-brand-navy/90' },
  { title: 'Nilai Timbal Balik', text: 'Aksi lingkungan harus memberi manfaat yang adil bagi masyarakat, mitra, dan alam.', bg: 'bg-brand-sky', color: 'text-brand-navy', sub: 'text-brand-navy/90' },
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
