<script setup>
// Tetesan minyak beranimasi: terbentuk di atas, menggantung, jatuh, lalu hilang di genangan.
// Dua gambar transparan (tetes + genangan) digerakkan CSS; riak dan percikannya SVG.
// Satu putaran = --dur. Semua animasi memakai durasi yang sama supaya tetap serempak.
import poolImg from '@/assets/images/skema/genangan.webp'
import dropImg from '@/assets/images/skema/tetes.webp'

// Arah lompatan percikan (persen dari lebar), tinggi, dan ukurannya
const SPLASH = [
  { x: -190, y: -330, r: 15 },
  { x: -105, y: -450, r: 21 },
  { x: -30, y: -380, r: 13 },
  { x: 70, y: -470, r: 18 },
  { x: 150, y: -360, r: 23 },
  { x: 225, y: -270, r: 13 },
]
</script>

<template>
  <div class="oil" aria-hidden="true">
    <img :src="poolImg" alt="" width="1040" height="340" decoding="async" class="pool" />

    <!-- riak di permukaan genangan -->
    <svg viewBox="0 0 1100 1500" class="fx">
      <g transform="translate(550 1238)">
        <ellipse v-for="n in 3" :key="n" class="ring" :class="`ring-${n}`" rx="430" ry="118" fill="none" stroke="#fff1b8" stroke-width="7" vector-effect="non-scaling-stroke" />
      </g>
    </svg>

    <!-- tetes; bagian bawah bingkai melengkung mengikuti permukaan sehingga tampak tenggelam -->
    <div class="clip">
      <img :src="dropImg" alt="" width="560" height="890" decoding="async" class="drop" />
    </div>

    <svg viewBox="0 0 1100 1500" class="fx">
      <defs>
        <radialGradient id="oil-bead" cx="0.35" cy="0.3" r="0.8">
          <stop offset="0" stop-color="#fff3c0" />
          <stop offset="0.35" stop-color="#fbb601" />
          <stop offset="1" stop-color="#b86f00" />
        </radialGradient>
      </defs>
      <g transform="translate(550 1235)">
        <g v-for="(s, i) in SPLASH" :key="i" class="bead-x" :style="{ '--x': `${s.x}px` }">
          <circle class="bead-y" :style="{ '--y': `${s.y}px` }" :r="s.r" fill="url(#oil-bead)" />
        </g>
      </g>
    </svg>
  </div>
</template>

<style scoped>
.oil {
  --dur: 5.2s;
  position: relative;
  aspect-ratio: 1100 / 1500;
}
.pool {
  position: absolute;
  left: 2.7%;
  top: 72%;
  width: 94.6%;
  height: auto;
  animation: pool var(--dur) linear infinite;
}
.fx {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  overflow: visible;
}
.clip {
  position: absolute;
  left: 18%;
  right: 18%;
  top: 0;
  height: 85%;
  overflow: hidden;
  border-radius: 0 0 50% 50% / 0 0 8% 8%;
}
.drop {
  position: absolute;
  left: 10.2%;
  top: 16.5%;
  width: 79.6%;
  height: auto;
  transform-origin: 50% 0;
  will-change: transform;
  animation: drop var(--dur) infinite;
}
@keyframes drop {
  0% {
    transform: scale(0.02, 0.02);
    animation-timing-function: cubic-bezier(0.2, 0.7, 0.3, 1);
  }
  20% {
    transform: scale(1.02, 0.98);
    animation-timing-function: ease-in-out;
  }
  30% {
    transform: scale(0.99, 1.015);
    animation-timing-function: ease-in-out;
  }
  42% {
    transform: scale(1.01, 0.99);
    animation-timing-function: ease-in-out;
  }
  /* meregang sesaat sebelum lepas */
  54% {
    transform: scale(0.95, 1.05);
    animation-timing-function: cubic-bezier(0.6, 0.02, 0.9, 0.6);
  }
  69% {
    transform: translateY(122%) scale(0.9, 1.06);
  }
  100% {
    transform: translateY(122%) scale(0.9, 1.06);
  }
}
@keyframes pool {
  0%,
  60% {
    transform: none;
    animation-timing-function: ease-out;
  }
  67% {
    transform: scale(1.015, 0.94);
    animation-timing-function: ease-in-out;
  }
  76% {
    transform: scale(0.995, 1.025);
    animation-timing-function: ease-in-out;
  }
  86%,
  100% {
    transform: none;
  }
}
.ring {
  opacity: 0;
  animation: ring var(--dur) infinite;
}
.ring-2 {
  animation-delay: 0.28s;
}
.ring-3 {
  animation-delay: 0.56s;
}
@keyframes ring {
  0%,
  61% {
    transform: scale(0.12);
    opacity: 0;
    animation-timing-function: cubic-bezier(0.15, 0.6, 0.4, 1);
  }
  64% {
    opacity: 0.95;
  }
  88%,
  100% {
    transform: scale(1);
    opacity: 0;
  }
}
.bead-x,
.bead-y {
  animation: bead-x var(--dur) linear 0.2s infinite;
}
.bead-y {
  animation-name: bead-y;
}
@keyframes bead-x {
  0%,
  63% {
    transform: none;
  }
  80%,
  100% {
    transform: translateX(var(--x));
  }
}
@keyframes bead-y {
  0%,
  63% {
    transform: none;
    opacity: 0;
    animation-timing-function: cubic-bezier(0.2, 0.7, 0.4, 1);
  }
  63.5% {
    opacity: 1;
  }
  71% {
    transform: translateY(var(--y));
    animation-timing-function: cubic-bezier(0.6, 0, 0.9, 0.5);
  }
  79% {
    transform: none;
    opacity: 1;
  }
  80%,
  100% {
    transform: none;
    opacity: 0;
  }
}
@media (prefers-reduced-motion: reduce) {
  .pool,
  .drop,
  .ring,
  .bead-x,
  .bead-y {
    animation: none;
  }
  .bead-y {
    opacity: 0;
  }
}
</style>
