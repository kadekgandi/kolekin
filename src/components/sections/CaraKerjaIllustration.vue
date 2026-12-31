<script setup>
import { computed } from 'vue'

const props = defineProps({
  /** Kata pendek tiap langkah (5 item) yang tampil di label gambar */
  labels: { type: Array, required: true },
  /** Indeks langkah yang sedang disorot (0-4) atau null */
  active: { type: Number, default: null },
})
const emit = defineEmits(['select', 'hover'])

// Posisi pusat lencana tiap langkah (x, y atas label) dan warna label
const SPOTS = [
  { x: 78, y: 152, color: '#3d2e00' },
  { x: 252, y: 126, color: '#0c2340' },
  { x: 474, y: 124, color: '#1e4f87' },
  { x: 318, y: 286, color: '#3d2e00' },
  { x: 668, y: 150, color: '#1e4f87' },
]

const pills = computed(() =>
  SPOTS.map((s, i) => {
    const text = String(props.labels[i] ?? '').toUpperCase()
    return { ...s, n: i + 1, i, text, w: 44 + text.length * 11 }
  }),
)

// Panah alur 1→2→3→4→5 (garis putus-putus yang bergerak)
const ARROWS = [
  { d: 'M136 78 C166 48, 200 46, 230 66', color: '#d99500' },
  { d: 'M360 66 C392 42, 436 42, 468 66', color: '#0c2340' },
  { d: 'M520 164 C512 220, 456 226, 424 280', color: '#1e4f87' },
  { d: 'M490 300 C540 276, 566 204, 640 172', color: '#3d2e00' },
]

const TILES = ['#fbb601', '#f2b94a', '#8ac8ff', '#afc4dc', '#e8bb72']
const BARS = [20, 34, 48, 62]

// Handler klik/hover untuk objek & label pada gambar
const hit = (i) => ({
  click: () => emit('select', i),
  mouseenter: () => emit('hover', i),
  mouseleave: () => emit('hover', null),
})
</script>

<template>
  <!-- Dekoratif: padanan interaktifnya ada di kartu langkah di bawah gambar -->
  <svg viewBox="0 0 800 460" class="ck w-full h-auto block" font-family="Inter, system-ui, sans-serif" aria-hidden="true">
    <defs>
      <clipPath id="ck-panel"><rect width="800" height="460" rx="24" /></clipPath>

      <linearGradient id="ck-light" gradientUnits="userSpaceOnUse" x1="756" y1="202" x2="650" y2="350">
        <stop offset="0" stop-color="#3b82d6" stop-opacity="0.75" />
        <stop offset="1" stop-color="#8ac8ff" stop-opacity="0.18" />
      </linearGradient>

      <!-- jerigen minyak -->
      <g id="ck-can">
        <rect x="0" y="0" width="30" height="38" rx="5" fill="#fbb601" stroke="#3d2e00" stroke-width="3" />
        <rect x="18" y="-8" width="8" height="8" rx="2" fill="#3d2e00" />
        <path d="M5 4 V-3 H14 V4" fill="none" stroke="#3d2e00" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" />
        <rect x="5" y="15" width="20" height="11" rx="2" fill="#fff8e1" />
        <path d="M9 21 H21" stroke="#3d2e00" stroke-width="2" stroke-linecap="round" />
      </g>

      <marker v-for="(a, i) in ARROWS" :id="`ck-arrow-${i}`" :key="i" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="16" markerHeight="16" markerUnits="userSpaceOnUse" orient="auto">
        <path d="M0 0 L10 5 L0 10 Z" :fill="a.color" />
      </marker>
    </defs>

    <g clip-path="url(#ck-panel)">
      <!-- latar, tanah, jalan -->
      <rect width="800" height="460" fill="#fff8e1" />
      <rect x="0" y="350" width="800" height="110" fill="#f2e1b8" />
      <rect x="0" y="372" width="800" height="52" fill="#3d2e00" />
      <line class="ck-road" x1="0" y1="398" x2="800" y2="398" stroke="#fff8e1" stroke-width="4" stroke-dasharray="26 22" />

      <!-- ========== Panah alur ========== -->
      <path
        v-for="(a, i) in ARROWS"
        :key="i"
        class="ck-flow"
        :d="a.d"
        fill="none"
        :stroke="a.color"
        stroke-width="4"
        stroke-linecap="round"
        stroke-dasharray="9 9"
        :marker-end="`url(#ck-arrow-${i})`"
      />

      <!-- ========== Langkah 1: ponsel WhatsApp ========== -->
      <g class="ck-hit" v-on="hit(0)">
        <rect x="60" y="24" width="70" height="112" rx="12" fill="#0c2340" />
        <rect x="66" y="34" width="58" height="92" rx="6" fill="#eef6ff" />
        <rect x="84" y="28" width="22" height="3" rx="1.5" fill="#3b4f6b" />
        <rect class="ck-bubble" style="animation-delay: 0s" x="72" y="44" width="38" height="16" rx="8" fill="#8ac8ff" />
        <rect class="ck-bubble" style="animation-delay: 0.7s" x="80" y="66" width="38" height="16" rx="8" fill="#fbb601" />
        <rect class="ck-bubble" style="animation-delay: 1.4s" x="72" y="88" width="30" height="16" rx="8" fill="#8ac8ff" />
        <circle cx="95" cy="116" r="3" fill="#c7c1b9" />
      </g>

      <!-- ========== Langkah 3: kalender + label harga ========== -->
      <g class="ck-hit" transform="translate(228 0)" v-on="hit(2)">
        <rect x="250" y="34" width="92" height="78" rx="8" fill="#fff" stroke="#3d2e00" stroke-width="3" />
        <path d="M250 50 V42 a8 8 0 0 1 8 -8 H334 a8 8 0 0 1 8 8 V50 Z" fill="#fbb601" stroke="#3d2e00" stroke-width="3" stroke-linejoin="round" />
        <rect x="272" y="26" width="7" height="16" rx="3" fill="#3d2e00" />
        <rect x="313" y="26" width="7" height="16" rx="3" fill="#3d2e00" />
        <template v-for="r in 3" :key="`r${r}`">
          <rect v-for="c in 3" :key="`c${c}`" :class="r === 2 && c === 2 ? 'ck-blink' : ''" :x="260 + (c - 1) * 26" :y="58 + (r - 1) * 18" width="18" height="12" rx="3" :fill="r === 2 && c === 2 ? '#fbb601' : '#e8e0cc'" />
        </template>
        <g class="ck-tag">
          <path d="M326 86 H350 L364 100 L350 114 H326 Z" fill="#1e4f87" stroke="#3d2e00" stroke-width="3" stroke-linejoin="round" />
          <circle cx="333" cy="100" r="3" fill="#fff" />
          <text x="339" y="104.5" font-size="11" font-weight="900" fill="#fff">Rp</text>
        </g>
      </g>

      <!-- ========== Gedung (usaha penghasil minyak jelantah) ========== -->
      <g class="ck-hit" v-on="hit(3)">
        <rect x="36" y="214" width="180" height="136" rx="4" fill="#fff" stroke="#3d2e00" stroke-width="3" />
        <g stroke="#3d2e00" stroke-width="3" stroke-linejoin="round">
          <rect v-for="s in 6" :key="s" :x="30 + (s - 1) * 32" y="214" width="32" height="36" :fill="s % 2 ? '#fbb601' : '#ffffff'" />
        </g>
        <rect x="96" y="192" width="60" height="22" rx="4" fill="#3d2e00" />
        <circle cx="126" cy="203" r="5" fill="#fbb601" />
        <rect x="50" y="262" width="40" height="40" rx="3" fill="#8ac8ff" stroke="#3d2e00" stroke-width="3" />
        <rect x="162" y="262" width="40" height="40" rx="3" fill="#8ac8ff" stroke="#3d2e00" stroke-width="3" />
        <path d="M70 262 V302 M50 282 H90 M182 262 V302 M162 282 H202" stroke="#3d2e00" stroke-width="2" />
        <rect x="104" y="270" width="44" height="80" rx="3" fill="#3d2e00" />
        <circle cx="140" cy="312" r="3" fill="#fbb601" />
        <!-- jerigen di depan gedung -->
        <use class="ck-can" style="animation-delay: 0s" href="#ck-can" x="226" y="312" />
        <use class="ck-can" style="animation-delay: 0.35s" href="#ck-can" x="258" y="312" />
        <use class="ck-can" style="animation-delay: 0.7s" href="#ck-can" x="242" y="272" />
      </g>

      <!-- ========== Gudang Kolekin ========== -->
      <g class="ck-hit" v-on="hit(3)">
        <rect x="580" y="252" width="180" height="98" fill="#afc4dc" stroke="#3d2e00" stroke-width="3" />
        <polygon points="570,256 670,206 770,256" fill="#0c2340" stroke="#3d2e00" stroke-width="3" stroke-linejoin="round" />
        <rect x="630" y="286" width="80" height="64" fill="#3d2e00" />
        <path d="M634 302 H706 M634 318 H706 M634 334 H706" stroke="#fff8e1" stroke-opacity="0.35" stroke-width="3" />
        <rect x="738" y="274" width="14" height="22" rx="2" fill="#fff8e1" stroke="#3d2e00" stroke-width="2" />
        <circle cx="670" cy="238" r="7" fill="#fbb601" stroke="#fff8e1" stroke-width="2" />
        <!-- drum penampung -->
        <rect x="534" y="310" width="28" height="40" rx="4" fill="#1e4f87" stroke="#3d2e00" stroke-width="3" />
        <rect x="562" y="310" width="28" height="40" rx="4" fill="#3b82d6" stroke="#3d2e00" stroke-width="3" />
        <path d="M534 322 H562 M534 338 H562 M562 322 H590 M562 338 H590" stroke="#3d2e00" stroke-opacity="0.5" stroke-width="2" />
      </g>

      <!-- ========== Lampu sorot biru ke gudang ========== -->
      <g class="ck-lamp" style="pointer-events: none">
        <path class="ck-beam" d="M756 202 L578 350 L728 350 Z" fill="url(#ck-light)" />
        <ellipse class="ck-beam" cx="653" cy="350" rx="80" ry="9" fill="#3b82d6" opacity="0.35" />
        <path d="M787 350 V202 Q787 190 775 190 H766" fill="none" stroke="#0c2340" stroke-width="6" stroke-linecap="round" />
        <path d="M746 203 Q748 186 764 186 Q778 188 772 204 Z" fill="#1e4f87" stroke="#0c2340" stroke-width="3" stroke-linejoin="round" />
        <circle class="ck-beam" cx="759" cy="204" r="13" fill="#8ac8ff" opacity="0.55" />
        <circle cx="759" cy="203" r="6" fill="#eef6ff" />
      </g>

      <!-- ========== Langkah 2: kartu skema ========== -->
      <g class="ck-hit" transform="translate(-234 0)" v-on="hit(1)">
        <rect x="470" y="24" width="118" height="92" rx="10" fill="#fff" stroke="#3d2e00" stroke-width="3" />
        <template v-for="(color, t) in TILES" :key="t">
          <g class="ck-tile" :style="{ animationDelay: `${t * 0.25}s` }">
            <rect :x="481 + (t % 3) * 34 + (t > 2 ? 17 : 0)" :y="38 + Math.floor(t / 3) * 34" width="28" height="28" rx="6" :fill="color" />
            <circle :cx="495 + (t % 3) * 34 + (t > 2 ? 17 : 0)" :cy="52 + Math.floor(t / 3) * 34" r="5" fill="#fff" fill-opacity="0.9" />
          </g>
        </template>
      </g>

      <!-- ========== Langkah 5: laporan ========== -->
      <g class="ck-hit" v-on="hit(4)">
        <path d="M650 22 H730 L750 42 V140 H650 Z" fill="#fff" stroke="#3d2e00" stroke-width="3" stroke-linejoin="round" />
        <path d="M730 22 V42 H750" fill="#eef6ff" stroke="#3d2e00" stroke-width="3" stroke-linejoin="round" />
        <rect x="662" y="34" width="44" height="6" rx="2" fill="#c7c1b9" />
        <rect x="662" y="44" width="30" height="5" rx="2" fill="#e0dacb" />
        <path d="M662 116 H738" stroke="#3d2e00" stroke-width="2" />
        <rect v-for="(h, b) in BARS" :key="b" class="ck-bar" :style="{ animationDelay: `${b * 0.18}s` }" :x="664 + b * 18" :y="116 - h" width="12" :height="h" rx="2" :fill="['#fbb601', '#f2b94a', '#8ac8ff', '#3b82d6'][b]" />
        <circle cx="728" cy="128" r="10" fill="#3b82d6" />
        <path d="M723 128 L727 132 L734 124" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" />
      </g>

      <!-- ========== Langkah 4: truk pengangkut (berjalan) ========== -->
      <g transform="translate(0 346)">
        <g class="ck-truck ck-hit" v-on="hit(3)">
          <rect x="0" y="18" width="80" height="36" rx="4" fill="#1e4f87" />
          <rect x="0" y="18" width="80" height="6" rx="3" fill="#3b82d6" />
          <use href="#ck-can" transform="translate(8 -10) scale(0.75)" />
          <use href="#ck-can" transform="translate(32 -10) scale(0.75)" />
          <use href="#ck-can" transform="translate(54 -10) scale(0.75)" />
          <path d="M80 54 V14 H106 L128 34 V54 Z" fill="#8ac8ff" stroke="#3d2e00" stroke-width="3" stroke-linejoin="round" />
          <path d="M87 20 H103 L118 34 H87 Z" fill="#fff8e1" stroke="#3d2e00" stroke-width="2.5" stroke-linejoin="round" />
          <rect x="-2" y="52" width="132" height="8" rx="3" fill="#c7c1b9" />
          <circle cx="125" cy="44" r="3" fill="#fbb601" />
          <g transform="translate(28 58)">
            <g class="ck-spin">
              <circle r="13" fill="#1f2428" stroke="#fff8e1" stroke-width="2" />
              <circle r="5" fill="#c7c1b9" />
              <rect x="-1.5" y="-11" width="3" height="6" fill="#fff8e1" />
            </g>
          </g>
          <g transform="translate(104 58)">
            <g class="ck-spin">
              <circle r="13" fill="#1f2428" stroke="#fff8e1" stroke-width="2" />
              <circle r="5" fill="#c7c1b9" />
              <rect x="-1.5" y="-11" width="3" height="6" fill="#fff8e1" />
            </g>
          </g>
        </g>
      </g>

      <!-- ========== Label bernomor (lencana + kata pendek) ========== -->
      <g v-for="p in pills" :key="p.n" :transform="`translate(${p.x} ${p.y})`">
        <g class="ck-pill ck-hit" :class="{ 'is-active': active === p.i }" v-on="hit(p.i)">
          <g class="hidden sm:block">
            <rect x="0" y="0" :width="p.w" height="34" rx="17" :fill="p.color" />
            <text x="30" y="22.5" font-size="15" font-weight="800" fill="#fff" letter-spacing="0.5">{{ p.text }}</text>
          </g>
          <g class="ck-badge">
            <circle class="ck-pulse" cx="0" cy="17" r="20" fill="none" stroke="#fbb601" stroke-width="3" :style="{ animationDelay: `${p.i * 0.6}s` }" />
            <circle cx="0" cy="17" r="20" fill="#fbb601" stroke="#3d2e00" stroke-width="3" />
            <text x="0" y="25" text-anchor="middle" font-size="22" font-weight="900" fill="#3d2e00">{{ p.n }}</text>
          </g>
        </g>
      </g>
    </g>
  </svg>
</template>

<style scoped>
.ck-hit {
  cursor: pointer;
}

/* sorotan saat kartu/label diarahkan */
.ck-pill {
  transform-box: fill-box;
  transform-origin: left center;
  transition: transform 0.2s ease;
}
.ck-pill.is-active {
  transform: scale(1.1);
}

/* lencana lebih besar di layar kecil agar terbaca & mudah ditap */
@media (max-width: 639px) {
  .ck-badge {
    transform-box: fill-box;
    transform-origin: center;
    transform: scale(1.5);
  }
}

/* ---------- animasi ---------- */
.ck-beam {
  animation: ck-beam 3s ease-in-out infinite;
}
@keyframes ck-beam {
  50% {
    fill-opacity: 0.55;
  }
}
.ck-flow {
  animation: ck-flow 1s linear infinite;
}
.ck-road {
  animation: ck-road 0.9s linear infinite;
}
.ck-truck {
  animation: ck-drive 12s linear infinite;
}
.ck-spin {
  transform-box: fill-box;
  transform-origin: center;
  animation: ck-spin 0.7s linear infinite;
}
.ck-can {
  animation: ck-bounce 2.4s ease-in-out infinite;
}
.ck-bubble {
  transform-box: fill-box;
  transform-origin: center;
  animation: ck-bubble 4.2s ease-in-out infinite;
}
.ck-tile {
  transform-box: fill-box;
  transform-origin: center;
  animation: ck-tile 2.4s ease-in-out infinite;
}
.ck-bar {
  transform-box: fill-box;
  transform-origin: bottom;
  animation: ck-grow 4s ease-in-out infinite;
}
.ck-blink {
  animation: ck-blink 1.6s ease-in-out infinite;
}
.ck-tag {
  transform-box: fill-box;
  transform-origin: left center;
  animation: ck-tag 2.2s ease-in-out infinite;
}
.ck-pulse {
  transform-box: fill-box;
  transform-origin: center;
  animation: ck-pulse 3s ease-out infinite;
  opacity: 0;
}

@keyframes ck-flow {
  to {
    stroke-dashoffset: -18;
  }
}
@keyframes ck-road {
  to {
    stroke-dashoffset: 48;
  }
}
@keyframes ck-drive {
  from {
    transform: translateX(-190px);
  }
  to {
    transform: translateX(870px);
  }
}
@keyframes ck-spin {
  to {
    transform: rotate(360deg);
  }
}
@keyframes ck-bounce {
  0%,
  100% {
    transform: translateY(0);
  }
  50% {
    transform: translateY(-5px);
  }
}
@keyframes ck-bubble {
  0%,
  8% {
    opacity: 0;
    transform: scale(0.6);
  }
  22%,
  80% {
    opacity: 1;
    transform: scale(1);
  }
  95%,
  100% {
    opacity: 0;
    transform: scale(1);
  }
}
@keyframes ck-tile {
  0%,
  100% {
    transform: scale(1);
  }
  50% {
    transform: scale(1.12);
  }
}
@keyframes ck-grow {
  0%,
  8% {
    transform: scaleY(0.05);
  }
  40%,
  85% {
    transform: scaleY(1);
  }
  100% {
    transform: scaleY(0.05);
  }
}
@keyframes ck-blink {
  0%,
  100% {
    opacity: 1;
  }
  50% {
    opacity: 0.35;
  }
}
@keyframes ck-tag {
  0%,
  100% {
    transform: rotate(-5deg);
  }
  50% {
    transform: rotate(5deg);
  }
}
@keyframes ck-pulse {
  0% {
    opacity: 0.7;
    transform: scale(1);
  }
  25%,
  100% {
    opacity: 0;
    transform: scale(1.9);
  }
}

/* Hormati pengaturan "kurangi gerakan": gambar tetap tampil, tanpa animasi */
@media (prefers-reduced-motion: reduce) {
  .ck-beam,
  .ck-flow,
  .ck-road,
  .ck-truck,
  .ck-spin,
  .ck-can,
  .ck-bubble,
  .ck-tile,
  .ck-bar,
  .ck-blink,
  .ck-tag,
  .ck-pulse {
    animation: none;
  }
  .ck-truck {
    transform: translateX(300px);
  }
  .ck-pulse {
    opacity: 0;
  }
  .ck-pill {
    transition: none;
  }
}
</style>
