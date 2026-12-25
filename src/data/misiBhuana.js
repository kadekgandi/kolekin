// Misi PT Bhuana Enviro Solusi — akronim B-H-U-A-N-A (6 pilar strategis).
// `en` disimpan untuk versi dwibahasa nanti; saat ini yang ditampilkan: id.

export const misiIntro = 'Setiap huruf mewakili satu pilar strategis yang memandu langkah PT Bhuana Enviro Solusi.'

const pillars = [
  {
    letter: 'B',
    keyword: ['Build', 'Bangun'],
    topic: 'Ekonomi Sirkular & Unit Usaha Kreatif',
    id: 'Bangun unit-unit usaha kreatif yang terspesialisasi untuk mengubah aliran limbah yang terabaikan menjadi bisnis komersial yang berdaya saing.',
    en: 'Build specialized, creative business units that turn overlooked waste streams into viable commercial ventures.',
  },
  {
    letter: 'H',
    keyword: ['Harmonize', 'Harmonisasi'],
    topic: 'Ekosistem & Kesejahteraan',
    id: 'Harmonisasi kelestarian lingkungan dengan manfaat ekonomi yang inklusif melalui skema saling menguntungkan (trade-off) bagi masyarakat dan mitra.',
    en: 'Harmonize environmental preservation with inclusive economic benefits through mutually rewarding schemes for communities and partners.',
  },
  {
    letter: 'U',
    keyword: ['Unlock', 'Ungkap'],
    topic: 'Nilai Ekonomi Melalui R&D',
    id: 'Ungkap dan gali nilai ekonomi serta fungsi baru dari limbah melalui Riset dan Pengembangan (R&D) yang berkelanjutan dan berbasis data.',
    en: 'Unlock untapped economic and functional value from waste through continuous, evidence-based Research and Development (R&D).',
  },
  {
    letter: 'A',
    keyword: ['Accelerate', 'Akselerasi'],
    topic: 'Transisi & Partisipasi Publik',
    id: 'Akselerasi partisipasi publik dan transisi industri menuju praktik ekonomi sirkular dengan menghadirkan pengelolaan limbah yang mudah, menarik, dan menguntungkan.',
    en: 'Accelerate public participation and industry transition toward circular practices by making waste management accessible, engaging, and rewarding.',
  },
  {
    letter: 'N',
    keyword: ['Navigate', 'Navigasi'],
    topic: 'Inovasi Berkelanjutan & Talenta',
    id: 'Navigasi berbagai persoalan lingkungan yang kompleks menggunakan solusi adaptif dan out-of-the-box yang melampaui model pengelolaan limbah konvensional.',
    en: 'Navigate complex environmental problems with agile, out-of-the-box solutions that outperform conventional waste management models.',
  },
  {
    letter: 'A',
    keyword: ['Amplify', 'Amplifikasi'],
    topic: 'Dampak Skala Luas',
    id: 'Amplifikasi dampak lingkungan dan sosial yang terukur di seluruh sektor—mulai dari skala rumah tangga hingga rantai pasok industri nasional.',
    en: 'Amplify measurable environmental and social impact across every sector—from households to national industrial supply chains.',
  },
]

// Gaya tiap band (warna + motif batik). Class ditulis utuh agar terbaca Tailwind.
const styles = [
  { bg: 'bg-white', pattern: 'batik-parang-dark opacity-[0.06]', letterClass: 'text-brand-blueBright', titleClass: 'text-brand-navy', topicClass: 'text-brand-blueMid', textClass: 'text-slate-700' },
  { bg: 'bg-brand-navy', pattern: 'batik-kawung-light opacity-[0.09]', letterClass: 'text-white/30', titleClass: 'text-brand-sky', topicClass: 'text-white/60', textClass: 'text-white/90' },
  { bg: 'bg-brand-sky', pattern: 'batik-truntum-dark opacity-[0.09]', letterClass: 'text-brand-navy/30', titleClass: 'text-brand-navy', topicClass: 'text-brand-navy/70', textClass: 'text-brand-navy/90' },
  { bg: 'bg-brand-blueMid', pattern: 'batik-lereng-light opacity-[0.09]', letterClass: 'text-brand-sky/60', titleClass: 'text-white', topicClass: 'text-brand-sky', textClass: 'text-white/90' },
  { bg: 'bg-brand-mist', pattern: 'batik-ceplok-dark opacity-[0.08]', letterClass: 'text-brand-navy/30', titleClass: 'text-brand-navy', topicClass: 'text-brand-navy/70', textClass: 'text-brand-navy/90' },
  { bg: 'bg-brand-ice', pattern: 'batik-sido-dark opacity-[0.07]', letterClass: 'text-brand-blueBright', titleClass: 'text-brand-navy', topicClass: 'text-brand-blueMid', textClass: 'text-brand-navy/85' },
]

export const misiBhuana = pillars.map((p, i) => ({ ...p, ...styles[i] }))
