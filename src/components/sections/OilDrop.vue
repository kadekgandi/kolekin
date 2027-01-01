<script setup>
// Tetesan minyak: tetes besar mengambang naik turun dengan santai, sementara tetes-tetes kecil
// terbentuk di bawah dan di kedua sisinya, jatuh bergantian, lalu hilang di genangan dengan riak kecil.
import poolImg from '@/assets/images/skema/genangan.webp'
import dropImg from '@/assets/images/skema/tetes.webp'

// Tetes kecil dalam koordinat 1100x1500: x = posisi, top = titik lepas di balik tetes besar,
// hit = permukaan genangan, w = lebar, delay = giliran jatuh (detik),
// out = seberapa jauh ia merembes keluar dari sisi tetes besar sebelum jatuh
const DRIPS = [
  { x: 550, top: 775, hit: 1245, w: 108, delay: 0 },
  { x: 268, top: 520, hit: 1225, w: 92, delay: -1.1, out: -105 },
  { x: 672, top: 715, hit: 1268, w: 88, delay: -2.2 },
  { x: 832, top: 545, hit: 1232, w: 98, delay: -3.3, out: 105 },
  { x: 428, top: 725, hit: 1262, w: 78, delay: -4.4 },
]
const RATIO = 890 / 560 // tinggi : lebar gambar tetes
const style = (d) => ({ '--fall': `${d.hit - d.top + 12}px`, '--in': `${-(d.out || 0)}px`, animationDelay: `${d.delay}s` })
</script>

<template>
  <div class="oil" aria-hidden="true">
    <img :src="poolImg" alt="" width="1040" height="340" decoding="async" class="pool" />

    <svg viewBox="0 0 1100 1500" class="fx">
      <defs>
        <!-- tetes kecil terpotong tepat di permukaan, jadi tampak masuk ke genangan -->
        <clipPath v-for="(d, i) in DRIPS" :id="`oil-surface-${i}`" :key="i">
          <rect :x="d.x - 80" y="0" width="160" :height="d.hit" />
        </clipPath>
        <radialGradient id="oil-bead" cx="0.35" cy="0.3" r="0.8">
          <stop offset="0" stop-color="#fff3c0" />
          <stop offset="0.35" stop-color="#fbb601" />
          <stop offset="1" stop-color="#b86f00" />
        </radialGradient>
      </defs>
      <template v-for="(d, i) in DRIPS" :key="i">
        <g :transform="`translate(${d.x} ${d.hit})`">
          <ellipse v-for="n in 2" :key="n" class="ring" :style="{ animationDelay: `${d.delay + (n - 1) * 0.22}s` }" :rx="d.w * 2" :ry="d.w * 0.55" fill="none" stroke="#fff1b8" stroke-width="5" />
        </g>
        <g :clip-path="`url(#oil-surface-${i})`">
          <image class="drip" :style="style(d)" :href="dropImg" :x="d.x - d.w / 2" :y="d.top" :width="d.w" :height="d.w * RATIO" />
        </g>
        <g :transform="`translate(${d.x} ${d.hit})`">
          <circle v-for="s in [-1, 1]" :key="s" class="bead" :style="{ '--x': `${s * d.w * 0.8}px`, '--y': `${-d.w * 1.2}px`, animationDelay: `${d.delay}s` }" :r="d.w * 0.12" fill="url(#oil-bead)" />
        </g>
      </template>
    </svg>

    <img :src="dropImg" alt="" width="560" height="890" decoding="async" class="drop" />
  </div>
</template>

<style scoped>
.oil {
  position: relative;
  aspect-ratio: 1100 / 1500;
}
.pool {
  position: absolute;
  left: 2.7%;
  top: 72%;
  width: 94.6%;
  height: auto;
}
.fx {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
}

/* tetes besar: hanya mengambang pelan */
.drop {
  position: absolute;
  left: 29%;
  top: 8.5%;
  width: 42%;
  height: auto;
  animation: float 6s ease-in-out infinite;
}
@keyframes float {
  0%,
  100% {
    transform: translateY(-2%);
  }
  50% {
    transform: translateY(2%);
  }
}

/* tetes kecil, riak, dan percikannya memakai durasi yang sama supaya serempak */
.drip,
.ring,
.bead {
  transform-box: fill-box;
  animation: 5.5s infinite backwards;
}
.drip {
  transform-origin: 50% 0;
  animation-name: drip;
}
@keyframes drip {
  0% {
    transform: translateX(var(--in)) scale(0.3);
    animation-timing-function: ease-out;
  }
  /* menggantung sebentar di bawah tetes besar */
  38% {
    transform: translateY(42px) scale(1);
    animation-timing-function: ease-in-out;
  }
  46% {
    transform: translateY(54px) scale(0.92, 1.1);
    animation-timing-function: cubic-bezier(0.55, 0.05, 0.9, 0.6);
  }
  62%,
  100% {
    transform: translateY(var(--fall)) scale(0.9, 1.12);
  }
}
.ring {
  transform-origin: center;
  animation-name: ring;
}
@keyframes ring {
  0%,
  59% {
    transform: scale(0.15);
    opacity: 0;
    animation-timing-function: cubic-bezier(0.15, 0.6, 0.4, 1);
  }
  62% {
    opacity: 0.9;
  }
  88%,
  100% {
    transform: scale(1);
    opacity: 0;
  }
}
.bead {
  transform-origin: center;
  animation-name: bead;
}
@keyframes bead {
  0%,
  60.9% {
    transform: none;
    opacity: 0;
  }
  61% {
    transform: none;
    opacity: 1;
    animation-timing-function: cubic-bezier(0.2, 0.7, 0.4, 1);
  }
  68% {
    transform: translate(calc(var(--x) * 0.6), var(--y));
    animation-timing-function: cubic-bezier(0.6, 0, 0.9, 0.5);
  }
  76% {
    transform: translate(var(--x), 0);
    opacity: 1;
  }
  77%,
  100% {
    transform: translate(var(--x), 0);
    opacity: 0;
  }
}

@media (prefers-reduced-motion: reduce) {
  .drop,
  .drip,
  .ring,
  .bead {
    animation: none;
  }
  .drip,
  .ring,
  .bead {
    opacity: 0;
  }
}
</style>
