<script setup>
// Ilustrasi Cara Kerja: diorama isometrik 3D + ikon melayang.
// Gambar dirender transparan per lapis (jalan, truk, ikon) supaya truk bisa berjalan, ikon bisa bergerak,
// dan label tetap berupa teks website (tajam, dua bahasa). Nomor mengikuti urutan kartu di bawahnya.
import docImg from '@/assets/images/cara-kerja/dokumen.webp'
import calendarImg from '@/assets/images/cara-kerja/kalender.webp'
import panelImg from '@/assets/images/cara-kerja/panel.webp'
import phoneImg from '@/assets/images/cara-kerja/ponsel.webp'
import streetImg from '@/assets/images/cara-kerja/jalan.webp'
import truckImg from '@/assets/images/cara-kerja/truk.webp'

defineProps({
  /** Kata pendek tiap langkah (5 item) yang tampil di label gambar */
  labels: { type: Array, required: true },
  /** Indeks langkah yang sedang disorot (0-4) atau null */
  active: { type: Number, default: null },
})
const emit = defineEmits(['select', 'hover'])

// Urutan sama dengan data/kolekin.js: Hubungi, Skema, Konfirmasi, Pengambilan, Laporan.
// Pengambilan tidak punya ikon melayang karena digambarkan oleh truk dan jerigen di jalan.
const ICONS = [phoneImg, panelImg, calendarImg, null, docImg]
const TONES = ['espresso', 'navy', 'blue', 'espresso', 'blue']

// Panah 1→2→3→4→5, terpisah untuk layar lebar (1600x900) dan HP (400x500)
const ARROWS = {
  wide: [
    'M268 116 C298 82, 328 82, 358 106',
    'M592 116 C616 84, 640 84, 662 106',
    'M764 322 C766 372, 716 378, 712 436',
    'M846 474 C880 440, 838 262, 1142 236',
  ],
  small: [
    'M104 78 C108 54, 124 44, 144 48',
    'M258 48 C270 36, 284 36, 296 46',
    'M288 144 C214 160, 178 224, 184 300',
    'M246 320 C252 290, 230 256, 262 247',
  ],
}
const VIEW = { wide: '0 0 1600 900', small: '0 0 400 500' }

const hit = (i) => ({
  click: () => emit('select', i),
  mouseenter: () => emit('hover', i),
  mouseleave: () => emit('hover', null),
})
</script>

<template>
  <!-- Dekoratif: padanan interaktifnya ada di kartu langkah di bawah gambar -->
  <div class="ck" aria-hidden="true">
    <div class="street">
      <img :src="streetImg" alt="" width="1920" height="1080" loading="lazy" decoding="async" class="block w-full h-auto" />
      <img :src="truckImg" alt="" width="480" height="360" loading="lazy" decoding="async" class="truck" :data-lacak="`Buka langkah: ${labels[3]}`" v-on="hit(3)" />
    </div>

    <svg v-for="(paths, size) in ARROWS" :key="size" :viewBox="VIEW[size]" class="arrows" :class="`arrows-${size}`">
      <defs>
        <marker :id="`ck-head-${size}`" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="4.2" markerHeight="4.2" orient="auto">
          <path d="M0.8 0.8 L9.2 5 L0.8 9.2 Z" fill="#fbb601" stroke="#fbb601" stroke-width="1.6" stroke-linejoin="round" />
        </marker>
      </defs>
      <path v-for="d in paths" :key="d" :d="d" class="flow" :marker-end="`url(#ck-head-${size})`" />
    </svg>

    <template v-for="(label, i) in labels" :key="i">
      <img v-if="ICONS[i]" :src="ICONS[i]" alt="" width="560" height="560" loading="lazy" decoding="async" class="icon" :class="`icon-${i + 1}`" :data-lacak="`Buka langkah: ${label}`" v-on="hit(i)" />
      <span class="pill" :data-lacak="`Buka langkah: ${label}`" :class="[`pill-${i + 1}`, TONES[i], { 'is-active': active === i }]" v-on="hit(i)">
        <span class="badge">{{ i + 1 }}</span>
        <span class="word">{{ label }}</span>
      </span>
    </template>
  </div>
</template>

<style scoped>
/* ---- HP: rasio lebih tinggi supaya ikon dan label tetap terbaca ---- */
.ck {
  position: relative;
  aspect-ratio: 4 / 5;
  overflow: hidden;
  background: radial-gradient(120% 90% at 50% 20%, #fffdf5 0%, #fdf7e3 60%, #fbeecb 100%);
}
.street {
  position: absolute;
  left: -5%;
  bottom: -1%;
  width: 110%;
}
.icon {
  position: absolute;
  width: 27%;
  height: auto;
  translate: -50% 0;
  cursor: pointer;
  animation: float 5s ease-in-out infinite;
}
.icon-1 {
  left: 20%;
  top: 6%;
  width: 45%;
}
.icon-2 {
  left: 50%;
  top: 1%;
  animation-delay: -1.4s;
}
.icon-3 {
  left: 85%;
  top: 1%;
  animation-delay: -2.8s;
}
.icon-5 {
  left: 84%;
  top: 28.5%;
  width: 24%;
  animation-delay: -4s;
}
.pill {
  position: absolute;
  translate: -50% 0;
  display: inline-flex;
  align-items: center;
  cursor: pointer;
  transition: scale 0.2s ease;
}
.pill.is-active {
  scale: 1.1;
}
.pill-1 {
  left: 23%;
  top: 38%;
}
.pill-1 .badge {
  width: 31px;
  height: 31px;
  font-size: 17px;
}
.pill-1 .word {
  margin-left: -14px;
  padding: 6px 12px 6px 20px;
  font-size: 12px;
}
.pill-2 {
  left: 50%;
  top: 22%;
}
.pill-3 {
  left: 82%;
  top: 22%;
}
.pill-4 {
  left: 42%;
  top: 62%;
}
.pill-5 {
  left: 83%;
  top: 46.5%;
}
.badge {
  position: relative;
  z-index: 1;
  display: grid;
  place-items: center;
  width: 24px;
  height: 24px;
  flex: none;
  border-radius: 50%;
  color: #3d2e00;
  font-size: 13px;
  font-weight: 900;
  background: radial-gradient(circle at 35% 28%, #ffe08a 0%, #fbb601 48%, #e29c00 100%);
  box-shadow: 0 0 0 2px #3d2e00, 0 3px 6px rgba(61, 46, 0, 0.35), inset 0 -2px 3px rgba(140, 90, 0, 0.45);
}
.word {
  margin-left: -11px;
  padding: 4px 9px 4px 16px;
  border-radius: 999px;
  color: #fff;
  font-size: 9.5px;
  line-height: 1.35;
  font-weight: 800;
  letter-spacing: 0.03em;
  text-transform: uppercase;
  white-space: nowrap;
  box-shadow: 0 4px 8px rgba(61, 46, 0, 0.28), inset 0 1.5px 1px rgba(255, 255, 255, 0.35), inset 0 -3px 4px rgba(0, 0, 0, 0.28);
}
.espresso .word {
  background: linear-gradient(#5c4806, #3d2e00);
}
.navy .word {
  background: linear-gradient(#1c3c66, #0c2340);
}
.blue .word {
  background: linear-gradient(#2f6fb6, #1e4f87);
}

/* ---- panah titik-titik yang mengalir ---- */
.arrows {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
}
.arrows-wide {
  display: none;
}
.flow {
  fill: none;
  stroke: #fbb601;
  stroke-width: 4;
  stroke-linecap: round;
  stroke-dasharray: 0.1 8;
  filter: drop-shadow(0 0 3px rgba(251, 182, 1, 0.75));
  animation: flow-small 0.8s linear infinite;
}

/* ---- truk: berangkat dari toko, sampai di gudang ---- */
.truck {
  position: absolute;
  left: 11.65%;
  top: 54.37%;
  width: 25%;
  height: auto;
  cursor: pointer;
  animation: drive 9s cubic-bezier(0.45, 0.05, 0.4, 1) infinite;
}
@keyframes drive {
  0% {
    transform: translate(0, 0);
    opacity: 0;
  }
  7% {
    transform: translate(0, 0);
    opacity: 1;
  }
  80%,
  92% {
    transform: translate(232.40%, -56.39%);
    opacity: 1;
  }
  100% {
    transform: translate(232.40%, -56.39%);
    opacity: 0;
  }
}
@keyframes float {
  50% {
    transform: translateY(-4%);
  }
}
@keyframes flow-small {
  to {
    stroke-dashoffset: -8.1;
  }
}
@keyframes flow-wide {
  to {
    stroke-dashoffset: -18.1;
  }
}

/* ---- tablet & desktop: 16:9 ---- */
@media (min-width: 640px) {
  .ck {
    aspect-ratio: 16 / 9;
  }
  .street {
    left: 10%;
    bottom: -4%;
    width: 82%;
  }
  .icon {
    width: 17%;
  }
  .icon-1 {
    left: 12%;
    top: 0;
    width: 17%;
  }
  .icon-2 {
    left: 30%;
    top: 0;
  }
  .icon-3 {
    left: 48%;
    top: 0;
  }
  .icon-5 {
    left: 84%;
    top: -2%;
    width: 15%;
  }
  .pill-1 {
    left: 12%;
    top: 27.5%;
  }
  .pill-2 {
    left: 30%;
    top: 27.5%;
  }
  .pill-3 {
    left: 48%;
    top: 27.5%;
  }
  .pill-4 {
    left: 44%;
    top: 49.5%;
  }
  .pill-5 {
    left: 81.5%;
    top: 22%;
  }
  .badge,
  .pill-1 .badge {
    width: 34px;
    height: 34px;
    font-size: 18px;
    box-shadow: 0 0 0 2.5px #3d2e00, 0 4px 8px rgba(61, 46, 0, 0.35), inset 0 -3px 4px rgba(140, 90, 0, 0.45);
  }
  .word,
  .pill-1 .word {
    margin-left: -15px;
    padding: 6px 15px 6px 23px;
    font-size: 13px;
  }
  .arrows-small {
    display: none;
  }
  .arrows-wide {
    display: block;
  }
  .flow {
    stroke-width: 9;
    stroke-dasharray: 0.1 18;
    filter: drop-shadow(0 0 6px rgba(251, 182, 1, 0.75));
    animation-name: flow-wide;
  }
}
@media (min-width: 1024px) {
  .badge,
  .pill-1 .badge {
    width: 42px;
    height: 42px;
    font-size: 22px;
  }
  .word,
  .pill-1 .word {
    margin-left: -19px;
    padding: 8px 20px 8px 29px;
    font-size: 16px;
  }
}

@media (prefers-reduced-motion: reduce) {
  .icon,
  .flow {
    animation: none;
  }
  .truck {
    animation: none;
    transform: translate(calc(232.40% / 2), calc(-56.39% / 2));
  }
}
</style>
