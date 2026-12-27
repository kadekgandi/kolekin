// Misi PT Bhuana Enviro Solusi — akronim B-H-U-A-N-A (6 pilar strategis).
// Singkatan & kata kunci SELALU bahasa Inggris (Build, Harmonize, ...), di kedua bahasa.
// `alt` = padanan Indonesia, hanya ditampilkan di versi Indonesia.
// Judul topik & deskripsi mengikuti bahasa yang dipilih.
import { L } from '@/i18n'

const pillars = [
  {
    letter: 'B',
    keyword: 'Build',
    alt: L('Bangun', null),
    topic: L('Ekonomi Sirkular & Unit Usaha Kreatif', 'Circular Economy & Creative Business Units'),
    text: L(
      'Bangun unit-unit usaha kreatif yang terspesialisasi untuk mengubah aliran limbah yang terabaikan menjadi bisnis komersial yang berdaya saing.',
      'Build specialized, creative business units that turn overlooked waste streams into viable commercial ventures.',
    ),
  },
  {
    letter: 'H',
    keyword: 'Harmonize',
    alt: L('Harmonisasi', null),
    topic: L('Ekosistem & Kesejahteraan', 'Ecosystem & Well-being'),
    text: L(
      'Harmonisasi kelestarian lingkungan dengan manfaat ekonomi yang inklusif melalui skema saling menguntungkan (trade-off) bagi masyarakat dan mitra.',
      'Harmonize environmental preservation with inclusive economic benefits through mutually rewarding schemes for communities and partners.',
    ),
  },
  {
    letter: 'U',
    keyword: 'Unlock',
    alt: L('Ungkap', null),
    topic: L('Nilai Ekonomi Melalui R&D', 'Economic Value Through R&D'),
    text: L(
      'Ungkap dan gali nilai ekonomi serta fungsi baru dari limbah melalui Riset dan Pengembangan (R&D) yang berkelanjutan dan berbasis data.',
      'Unlock untapped economic and functional value from waste through continuous, evidence-based Research and Development (R&D).',
    ),
  },
  {
    letter: 'A',
    keyword: 'Accelerate',
    alt: L('Akselerasi', null),
    topic: L('Transisi & Partisipasi Publik', 'Transition & Public Participation'),
    text: L(
      'Akselerasi partisipasi publik dan transisi industri menuju praktik ekonomi sirkular dengan menghadirkan pengelolaan limbah yang mudah, menarik, dan menguntungkan.',
      'Accelerate public participation and industry transition toward circular practices by making waste management accessible, engaging, and rewarding.',
    ),
  },
  {
    letter: 'N',
    keyword: 'Navigate',
    alt: L('Navigasi', null),
    topic: L('Inovasi Berkelanjutan & Talenta', 'Sustainable Innovation & Talent'),
    text: L(
      'Navigasi berbagai persoalan lingkungan yang kompleks menggunakan solusi adaptif dan out-of-the-box yang melampaui model pengelolaan limbah konvensional.',
      'Navigate complex environmental problems with agile, out-of-the-box solutions that outperform conventional waste management models.',
    ),
  },
  {
    letter: 'A',
    keyword: 'Amplify',
    alt: L('Amplifikasi', null),
    topic: L('Dampak Skala Luas', 'Large-Scale Impact'),
    text: L(
      'Amplifikasi dampak lingkungan dan sosial yang terukur di seluruh sektor—mulai dari skala rumah tangga hingga rantai pasok industri nasional.',
      'Amplify measurable environmental and social impact across every sector—from households to national industrial supply chains.',
    ),
  },
]

// Gaya tiap band (warna + motif ukiran Buleleng). Class ditulis utuh agar terbaca Tailwind.
const styles = [
  { bg: 'bg-white', pattern: 'motif motif-bun-bunan text-brand-navy opacity-[0.08]', letterClass: 'text-brand-blueBright', titleClass: 'text-brand-navy', topicClass: 'text-brand-blueMid', textClass: 'text-slate-700' },
  { bg: 'bg-brand-navy', pattern: 'motif motif-don-sungenge text-white opacity-[0.10]', letterClass: 'text-white/30', titleClass: 'text-brand-sky', topicClass: 'text-white/60', textClass: 'text-white/90' },
  { bg: 'bg-brand-sky', pattern: 'motif motif-simbar-menjangan text-brand-navy opacity-[0.13]', letterClass: 'text-brand-navy/30', titleClass: 'text-brand-navy', topicClass: 'text-brand-navy/70', textClass: 'text-brand-navy/90' },
  { bg: 'bg-brand-blueMid', pattern: 'motif motif-don-paye text-white opacity-[0.12]', letterClass: 'text-brand-sky/60', titleClass: 'text-white', topicClass: 'text-brand-sky', textClass: 'text-white/90' },
  { bg: 'bg-brand-mist', pattern: 'motif motif-don-semangka text-brand-navy opacity-[0.12]', letterClass: 'text-brand-navy/30', titleClass: 'text-brand-navy', topicClass: 'text-brand-navy/70', textClass: 'text-brand-navy/90' },
  { bg: 'bg-brand-ice', pattern: 'motif motif-bun-bunan -scale-x-100 text-brand-navy opacity-[0.09]', letterClass: 'text-brand-blueBright', titleClass: 'text-brand-navy', topicClass: 'text-brand-blueMid', textClass: 'text-brand-navy/85' },
]

export const misiBhuana = pillars.map((p, i) => ({ ...p, ...styles[i] }))
