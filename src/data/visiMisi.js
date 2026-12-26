// Visi & Misi halaman Kolekin. (Halaman PT Bhuana memakai misi akronim: data/misiBhuana.js)
import { L } from '@/i18n'

// Visi: tiap baris = array potongan teks. light = teks tipis.
export const visiLines = [
  [{ t: L('Menjadi', 'To be the'), light: true }, { t: L('penggerak utama', 'leading driver') }],
  [{ t: L('dalam mengubah', 'in transforming'), light: true }, { t: L('tantangan limbah global', 'the global waste challenge') }],
  [{ t: L('menjadi', 'into an'), light: true }, { t: L('ekosistem ekonomi', 'economic ecosystem') }],
  [
    { t: L('yang', 'that is'), light: true },
    { t: L('berkelanjutan', 'sustainable') },
    { t: L('dan', 'and'), light: true },
    { t: L('bernilai tinggi', 'high-value') },
  ],
  [{ t: L('melalui', 'through'), light: true }, { t: L('inovasi kreatif.', 'creative innovation.') }],
]

// Isi 6 misi Kolekin: [judul, kalimat lanjutan]
const misi = [
  [L('Membangun', 'Build'), L('unit bisnis kreatif yang mengubah limbah terabaikan menjadi usaha bernilai.', 'creative business units that turn overlooked waste into valuable ventures.')],
  [L('Menyelaraskan', 'Harmonize'), L('pelestarian lingkungan dengan manfaat ekonomi bagi masyarakat dan mitra.', 'environmental preservation with economic benefits for communities and partners.')],
  [L('Menggali', 'Unlock'), L('nilai tersembunyi dari limbah lewat riset dan pengembangan berkelanjutan.', 'hidden value in waste through continuous research and development.')],
  [L('Mempercepat', 'Accelerate'), L('praktik sirkular dengan pengelolaan limbah yang mudah, menarik, dan menguntungkan.', 'circular practices with waste management that is easy, engaging, and rewarding.')],
  [L('Menjawab', 'Navigate'), L('masalah lingkungan yang rumit dengan solusi yang lincah dan tidak biasa.', 'complex environmental problems with agile, unconventional solutions.')],
  [L('Memperluas', 'Amplify'), L('dampak yang terukur, dari rumah tangga hingga rantai pasok industri nasional.', 'measurable impact, from households to national industrial supply chains.')],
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

export const misiKolekin = misi.map(([title, text], i) => ({
  no: String(i + 1).padStart(2, '0'),
  title,
  text,
  ...kolekinStyle[i],
}))
