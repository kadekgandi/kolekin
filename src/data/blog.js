import { L } from '@/i18n'

export const categories = {
  berita: L('Berita', 'News'),
  edukasi: L('Edukasi', 'Explainers'),
  tips: L('Tips', 'Tips'),
}

// Satu artikel = satu file di src/content/blog/<slug>.json; alamatnya /blog/<slug>.
// Ditulis lewat panel /admin (lihat docs/PANDUAN-ADMIN-BLOG.md). Versi `en` boleh tidak ada.
const files = import.meta.glob('/src/content/blog/*.json', { eager: true, import: 'default' })

const httpsUrl = (u) => (/^https:\/\/\S+$/.test(u || '') ? u : null)

function toPost([path, file]) {
  const id = file?.id
  // Artikel yang belum lengkap dilewati supaya satu file rusak tidak menjatuhkan seluruh website
  if (!id?.title || !id.summary || !id.body || !id.image || !(id.category in categories) || !/^\d{4}-\d{2}-\d{2}/.test(id.date || '')) {
    console.warn(`Artikel dilewati karena belum lengkap: ${path}`)
    return []
  }
  const both = (key) => L(id[key] || '', file.en?.[key] || id[key] || '')
  const url = httpsUrl(id.sourceUrl)
  return {
    slug: path.split('/').pop().replace('.json', ''),
    category: id.category,
    date: id.date.slice(0, 10),
    image: id.image,
    title: both('title'),
    summary: both('summary'),
    imageAlt: both('imageAlt'),
    body: both('body'),
    source: url && { url, label: id.sourceLabel || new URL(url).hostname },
  }
}

export const posts = Object.entries(files)
  .flatMap(toPost)
  .sort((a, b) => b.date.localeCompare(a.date) || a.slug.localeCompare(b.slug))

export const blogText = {
  heading: L('Berita seputaran lingkungan', 'News about the environment'),
  intro: L('Berita dan cerita seputar sampah dan lingkungan di dunia.', 'News and stories about waste and the environment around the world.'),
  all: L('Semua', 'All'),
  categoriesLabel: L('Kategori', 'Categories'),
  latest: L('Terbaru', 'Latest'),
  more: L('Berita lainnya', 'More stories'),
  empty: L('Belum ada artikel di kategori ini.', 'No articles in this category yet.'),
  readAlso: L('Baca juga', 'Read also'),
  author: L('Redaksi Kolekin', 'Kolekin Editorial Team'),
  minutes: L('{n} menit baca', '{n} min read'),
  source: L('Sumber', 'Source'),
  share: L('Bagikan', 'Share'),
  copy: L('Salin tautan', 'Copy link'),
  copied: L('Tautan sudah disalin.', 'Link copied.'),
  ctaTitle: L('Punya minyak jelantah?', 'Got used cooking oil?'),
  ctaText: L('Kirim lokasi dan perkiraan jumlahnya, tim kami yang jemput.', 'Send your location and estimated amount, and our team will collect it.'),
}
