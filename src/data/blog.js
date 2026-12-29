import { L } from '@/i18n'

// Tambah berita baru di bagian paling atas. `slug` menjadi alamat: /blog/<slug>
export const posts = [
  {
    slug: 'banjir-sambangan',
    title: L('Hujan di Buleleng, Banjir di Sambangan Diduga Dipicu Sampah', 'Rain in Buleleng: Sambangan Flood Believed to Be Linked to Waste'),
    summary: L(
      'Sampah organik dan plastik diduga menghambat aliran air saat hujan turun di Buleleng.',
      'Organic and plastic waste is believed to have blocked water flow when rain fell in Buleleng.',
    ),
    paragraphs: [
      L(
        'Hujan yang mengguyur Buleleng diikuti banjir di daerah Sambangan, Kecamatan Sukasada. Tumpukan sampah organik dan sampah plastik diduga menjadi penyebabnya.',
        'Rain in Buleleng was followed by flooding in the Sambangan area, Sukasada District. A build-up of organic and plastic waste is believed to be the cause.',
      ),
      L(
        'Daun, ranting, sisa makanan, dan kemasan plastik yang masuk ke selokan atau sungai dapat menyumbat aliran. Ketika debit air naik, air mencari jalan lain dan meluap ke jalan serta permukiman.',
        'Leaves, twigs, food scraps and plastic packaging that end up in drains or rivers can block the flow. When the water rises, it finds another way and spills onto roads and homes.',
      ),
      L(
        'Pencegahannya bisa dimulai dari rumah dan tempat usaha. Pisahkan sampah organik dari plastik, jangan membuang apa pun ke saluran air, dan bersihkan selokan di sekitar sebelum hujan deras.',
        'Prevention can start at home and at work. Separate organic waste from plastic, never dump anything into waterways, and clear nearby drains before heavy rain.',
      ),
      L(
        'Pemerintah Kabupaten Buleleng juga telah mewajibkan warga memilah sampah dari rumah mulai 1 Mei 2026.',
        'The Buleleng Regency government has also required residents to sort waste at home since 1 May 2026.',
      ),
      L(
        'Bagi vila, hotel, restoran, dan usaha kuliner, Kolekin dapat mengambil sisa makanan bersama minyak jelantah agar tidak berakhir di lingkungan.',
        'For villas, hotels, restaurants and food businesses, Kolekin can collect food waste together with used cooking oil so it does not end up in the environment.',
      ),
    ],
    source: {
      label: L('Aturan pilah sampah: Koran Buleleng', 'Waste sorting rule: Koran Buleleng'),
      url: 'https://koranbuleleng.com/2026/04/14/pemkab-buleleng-wajibkan-warga-pilah-sampah-dari-rumah-mulai-1-mei-2026-pelanggar-terancam-sanksi/',
    },
  },
]

export const blogText = {
  heading: L('Blog Kolekin', 'Kolekin Blog'),
  intro: L('Berita dan cerita seputar sampah dan lingkungan di Buleleng.', 'News and stories about waste and the environment in Buleleng.'),
  read: L('Baca berita', 'Read story'),
  back: L('Kembali ke Blog', 'Back to Blog'),
}
