// Judul, deskripsi, dan gambar pratinjau tautan (WhatsApp, Facebook, dll.) tiap halaman.
// Dipakai router (judul tab) dan vite.config.js (tag Open Graph + sitemap saat build).
import { L } from '@/i18n'

export const SEO = {
  kolekin: {
    path: '/',
    image: '/og-kolekin.jpg',
    siteName: 'Kolekin',
    title: L('Kolekin Solusi Sampahmu', 'Kolekin: Your Waste Solution'),
    description: L(
      'Kolekin: pengambilan minyak jelantah dan sisa makanan untuk vila, hotel, restoran, dan usaha kuliner di Bali. Unit bisnis PT Bhuana Enviro Solusi.',
      'Kolekin: collection of used cooking oil and food waste for villas, hotels, restaurants, and food businesses in Bali. A business unit of PT Bhuana Enviro Solusi.',
    ),
  },
  bhuana: {
    path: '/pt-bhuana',
    image: '/og-bhuana.jpg',
    siteName: 'PT Bhuana Enviro Solusi',
    title: 'PT Bhuana Enviro Solusi',
    description: L(
      'PT Bhuana Enviro Solusi: unit bisnis kreatif untuk pengelolaan limbah, didukung riset dan pengembangan.',
      'PT Bhuana Enviro Solusi: creative business units for waste management, backed by research and development.',
    ),
  },
  blog: {
    path: '/blog',
    image: '/og-kolekin.jpg',
    siteName: 'Kolekin',
    title: L('Berita seputaran lingkungan | Kolekin', 'News about the environment | Kolekin'),
    description: L('Berita dan cerita seputar sampah dan lingkungan di dunia.', 'News and stories about waste and the environment around the world.'),
  },
  privasi: {
    path: '/kebijakan-privasi',
    image: '/og-kolekin.jpg',
    siteName: 'Kolekin',
    title: L('Kebijakan Privasi Kolekin', 'Kolekin Privacy Policy'),
    description: L('Data apa yang dipakai website Kolekin dan bagaimana kami memakainya.', 'What data the Kolekin website uses and how we use it.'),
  },
  notFound: {
    title: L('Halaman tidak ditemukan', 'Page not found'),
    description: L('Halaman yang Anda cari tidak ada.', 'The page you are looking for does not exist.'),
  },
}
