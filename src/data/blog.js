import { L } from '@/i18n'

// Satu artikel = satu file di src/content/blog/<slug>.json; alamatnya /blog/<slug>.
// Gambar artikel ditaruh di public/uploads/blog/ (1200x675, JPG).
// Isi (`body`) memakai penanda sederhana: baris kosong = paragraf baru, "## " = subjudul,
// "- " = poin, "1. " = daftar bernomor, **teks** = tebal.
const files = import.meta.glob('/src/content/blog/*.json', { eager: true, import: 'default' })

const both = (t) => t && L(t.id, t.en || t.id)

export const posts = Object.entries(files)
  .map(([path, p]) => ({
    ...p,
    slug: path.split('/').pop().replace('.json', ''),
    title: both(p.title),
    summary: both(p.summary),
    imageAlt: both(p.imageAlt),
    body: both(p.body),
    source: p.source && { ...p.source, label: both(p.source.label) },
  }))
  .sort((a, b) => b.date.localeCompare(a.date) || a.slug.localeCompare(b.slug))

export const categories = {
  berita: L('Berita', 'News'),
  edukasi: L('Edukasi', 'Explainers'),
  tips: L('Tips', 'Tips'),
}

export const blogText = {
  heading: L('Blog Kolekin', 'Kolekin Blog'),
  intro: L('Berita dan cerita seputar sampah dan lingkungan di Buleleng.', 'News and stories about waste and the environment in Buleleng.'),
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
