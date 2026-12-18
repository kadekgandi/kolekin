// Visi: tiap baris = array potongan teks. light = teks tipis, accent = disorot (khusus tema biru).
export const visiLines = [
  [{ t: 'Menjadi', light: true }, { t: 'penggerak utama' }],
  [{ t: 'dalam mengubah', light: true }, { t: 'tantangan limbah global', accent: true }],
  [{ t: 'menjadi', light: true }, { t: 'ekosistem ekonomi' }],
  [{ t: 'yang', light: true }, { t: 'berkelanjutan' }, { t: 'dan', light: true }, { t: 'bernilai tinggi' }],
  [{ t: 'melalui', light: true }, { t: 'inovasi kreatif.', accent: true }],
]

// Isi 6 misi (sama untuk kedua halaman)
const misi = [
  ['Membangun', 'unit bisnis kreatif yang mengubah limbah terabaikan menjadi usaha bernilai.'],
  ['Menyelaraskan', 'pelestarian lingkungan dengan manfaat ekonomi bagi masyarakat dan mitra.'],
  ['Menggali', 'nilai tersembunyi dari limbah lewat riset dan pengembangan berkelanjutan.'],
  ['Mempercepat', 'praktik sirkular dengan pengelolaan limbah yang mudah, menarik, dan menguntungkan.'],
  ['Menjawab', 'masalah lingkungan yang rumit dengan solusi yang lincah dan tidak biasa.'],
  ['Memperluas', 'dampak yang terukur, dari rumah tangga hingga rantai pasok industri nasional.'],
]

// Gaya tiap band per tema. Semua class ditulis utuh supaya terbaca Tailwind.
const kolekinStyle = [
  { bg: 'bg-white', pattern: 'batik-parang-dark opacity-[0.06]', titleClass: 'text-brand-espresso', numClass: 'text-brand-gold', textClass: 'text-slate-700' },
  { bg: 'bg-brand-espresso', pattern: 'batik-kawung-light opacity-[0.09]', titleClass: 'uppercase text-brand-gold', numClass: 'text-white/40', textClass: 'text-white/90' },
  { bg: 'bg-brand-sky', pattern: 'batik-truntum-dark opacity-[0.09]', titleClass: 'italic text-brand-navy', numClass: 'not-italic text-brand-navy/40', textClass: 'text-brand-navy/90' },
  { bg: 'bg-brand-gold', pattern: 'batik-lereng-dark opacity-[0.08]', titleClass: 'uppercase text-brand-espresso', numClass: 'text-brand-espresso/40', textClass: 'text-brand-espresso/90' },
  { bg: 'bg-brand-mist', pattern: 'batik-ceplok-dark opacity-[0.08]', titleClass: 'italic text-brand-navy', numClass: 'not-italic text-brand-navy/40', textClass: 'text-brand-navy/90' },
  { bg: 'bg-brand-sand', pattern: 'batik-sido-dark opacity-[0.08]', titleClass: 'uppercase text-brand-espresso', numClass: 'text-brand-espresso/40', textClass: 'text-brand-espresso/90' },
]

const bhuanaStyle = [
  { bg: 'bg-white', pattern: 'batik-parang-dark opacity-[0.06]', titleClass: 'text-brand-navy', numClass: 'text-brand-blueBright', textClass: 'text-slate-700' },
  { bg: 'bg-brand-navy', pattern: 'batik-kawung-light opacity-[0.09]', titleClass: 'uppercase text-brand-sky', numClass: 'text-white/40', textClass: 'text-white/90' },
  { bg: 'bg-brand-sky', pattern: 'batik-truntum-dark opacity-[0.09]', titleClass: 'italic text-brand-navy', numClass: 'not-italic text-brand-navy/40', textClass: 'text-brand-navy/90' },
  { bg: 'bg-brand-blueMid', pattern: 'batik-lereng-light opacity-[0.09]', titleClass: 'uppercase text-white', numClass: 'text-brand-sky/70', textClass: 'text-white/90' },
  { bg: 'bg-brand-mist', pattern: 'batik-ceplok-dark opacity-[0.08]', titleClass: 'italic text-brand-navy', numClass: 'not-italic text-brand-navy/40', textClass: 'text-brand-navy/90' },
  { bg: 'bg-brand-ice', pattern: 'batik-sido-dark opacity-[0.07]', titleClass: 'uppercase text-brand-navy', numClass: 'text-brand-blueBright', textClass: 'text-brand-navy/85' },
]

const build = (styles) =>
  misi.map(([title, text], i) => ({
    no: String(i + 1).padStart(2, '0'),
    title,
    text,
    ...styles[i],
  }))

export const misiKolekin = build(kolekinStyle)
export const misiBhuana = build(bhuanaStyle)
