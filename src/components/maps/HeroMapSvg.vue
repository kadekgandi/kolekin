<script setup>
// Markup statis peta. Semua gerakan (viewBox, opacity layer, ukuran label) diatur dari luar oleh HeroMap.vue
// lewat manipulasi DOM langsung, jadi komponen ini tidak pernah di-render ulang saat animasi berjalan.
defineProps({
  /** isi src/data/maps.generated.js */
  data: { type: Object, required: true },
  /** daftar label per level: { l0: [], l1: [], l2: [] } */
  labels: { type: Object, required: true },
  viewBox: { type: String, required: true },
  ariaLabel: { type: String, default: '' },
  reduce: { type: Boolean, default: false },
})

// Warna daratan: variasi tipis dari palet biru agar tiap wilayah terbaca (gaya cat air)
const LAND = ['#c3d6ea', '#b7cde6', '#aac6e2', '#bfd3e8', '#b2cbe5']
const KEC = ['#8ac8ff', '#6fb6f5', '#5aa6ee', '#7cc0fb', '#4f9be6']
const BASE_LAND = '#d3e2f1'
const COAST = '#1e4f87'

const pillW = (text) => Math.round(28 + text.length * 8.4)
const tint = (arr, i) => arr[i % arr.length]
</script>

<template>
  <svg :viewBox="viewBox" preserveAspectRatio="xMidYMid meet" role="img" :aria-label="ariaLabel" class="mp-svg absolute inset-0 w-full h-full" font-family="Inter, system-ui, sans-serif">
    <defs>
      <linearGradient id="mp-hl" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="#8ac8ff" />
        <stop offset="0.55" stop-color="#3b82d6" />
        <stop offset="1" stop-color="#1e4f87" />
      </linearGradient>
      <!-- kilau yang menyapu area sorotan -->
      <linearGradient id="mp-shine" x1="0" y1="0" x2="1" y2="0.35">
        <stop offset="0" stop-color="#fff" stop-opacity="0" />
        <stop offset="0.42" stop-color="#fff" stop-opacity="0" />
        <stop offset="0.5" stop-color="#fff" stop-opacity="0.55" />
        <stop offset="0.58" stop-color="#fff" stop-opacity="0" />
        <stop offset="1" stop-color="#fff" stop-opacity="0" />
        <animateTransform v-if="!reduce" attributeName="gradientTransform" type="translate" from="-1 0" to="1 0" dur="3.6s" repeatCount="indefinite" />
      </linearGradient>
      <clipPath id="mp-land1"><path :d="data.l1.land" /></clipPath>
      <clipPath id="mp-land2"><path :d="data.l2.land" /></clipPath>
      <filter id="mp-shadow" x="-25%" y="-40%" width="150%" height="200%">
        <feDropShadow dx="0" dy="2" stdDeviation="2.5" flood-color="#0c2340" flood-opacity="0.28" />
      </filter>
    </defs>

    <!-- ============ Level 0: Indonesia ============ -->
    <g data-layer="l0">
      <path
        v-for="(p, i) in data.l0"
        :key="p.id"
        :d="p.d"
        :fill="p.id === '51' ? 'url(#mp-hl)' : tint(LAND, i)"
        :stroke="p.id === '51' ? COAST : '#ffffff'"
        :stroke-width="p.id === '51' ? 1.2 : 0.8"
        stroke-linejoin="round"
        fill-rule="evenodd"
        vector-effect="non-scaling-stroke"
      />
      <!-- kilau + cincin cahaya di Bali -->
      <path v-for="p in data.l0.filter((x) => x.id === '51')" :key="'s' + p.id" :d="p.d" fill="url(#mp-shine)" fill-rule="evenodd" />
      <path v-for="p in data.l0.filter((x) => x.id === '51')" :key="'h' + p.id" :d="p.d" fill="none" stroke="#3b82d6" stroke-opacity="0.3" stroke-width="5" stroke-linejoin="round" vector-effect="non-scaling-stroke" />
    </g>

    <!-- ============ Level 1: Bali ============ -->
    <g data-layer="l1">
      <path :d="data.l1.land" :fill="BASE_LAND" fill-rule="evenodd" />
      <g clip-path="url(#mp-land1)">
        <path
          v-for="(k, i) in data.l1.kab.filter((x) => !x.hl)"
          :key="k.id"
          :d="k.d"
          :fill="tint(LAND, i + 1)"
          :stroke="tint(LAND, i + 1)"
          stroke-width="5"
          stroke-linejoin="round"
          fill-rule="evenodd"
          vector-effect="non-scaling-stroke"
        />
        <path v-for="k in data.l1.kab" :key="'b' + k.id" :d="k.d" fill="none" stroke="#fff" stroke-width="1.3" stroke-linejoin="round" vector-effect="non-scaling-stroke" />
        <!-- Buleleng tersorot (memudar saat zoom ke level 2) -->
        <g data-part="bul-l1">
          <path
            v-for="k in data.l1.kab.filter((x) => x.hl)"
            :key="'hl' + k.id"
            :d="k.d"
            fill="url(#mp-hl)"
            stroke="url(#mp-hl)"
            stroke-width="5"
            stroke-linejoin="round"
            fill-rule="evenodd"
            vector-effect="non-scaling-stroke"
          />
          <path v-for="k in data.l1.kab.filter((x) => x.hl)" :key="'sh' + k.id" :d="k.d" fill="url(#mp-shine)" fill-rule="evenodd" />
          <path v-for="k in data.l1.kab.filter((x) => x.hl)" :key="'ln' + k.id" :d="k.d" fill="none" stroke="#fff" stroke-width="1.4" vector-effect="non-scaling-stroke" />
        </g>
      </g>
      <path :d="data.l1.land" fill="none" :stroke="COAST" stroke-opacity="0.75" stroke-width="1.1" stroke-linejoin="round" vector-effect="non-scaling-stroke" />
    </g>

    <!-- ============ Level 2: Kabupaten Buleleng ============ -->
    <g data-layer="l2">
      <path :d="data.l2.land" :fill="BASE_LAND" fill-rule="evenodd" />
      <g clip-path="url(#mp-land2)">
        <path
          v-for="(k, i) in data.l2.kec"
          :key="k.id"
          :d="k.d"
          :fill="tint(KEC, i)"
          :stroke="tint(KEC, i)"
          stroke-width="5"
          stroke-linejoin="round"
          fill-rule="evenodd"
          vector-effect="non-scaling-stroke"
        />
        <path v-for="k in data.l2.kec" :key="'b' + k.id" :d="k.d" fill="none" stroke="#fff" stroke-width="1.5" stroke-linejoin="round" vector-effect="non-scaling-stroke" />
        <path :d="data.l2.outline" fill="url(#mp-shine)" fill-rule="evenodd" />
      </g>
      <path :d="data.l2.land" fill="none" :stroke="COAST" stroke-opacity="0.75" stroke-width="1.2" stroke-linejoin="round" vector-effect="non-scaling-stroke" />
    </g>

    <!-- ============ Label (ukuran tetap dalam piksel layar; diskalakan ulang tiap frame) ============ -->
    <g v-for="lv in ['l0', 'l1', 'l2']" :key="lv" :data-labels="lv">
      <g v-for="(L, i) in labels[lv]" :key="lv + i" class="lbl" :data-x="L.at[0]" :data-y="L.at[1]" :data-part="L.part || null">
        <!-- pin + pill nama -->
        <template v-if="L.kind === 'pin'">
          <circle class="mp-pulse" r="7" fill="#3b82d6" />
          <g :filter="'url(#mp-shadow)'">
            <path d="M0 0 C-6 -9 -11 -14 -11 -21 a11 11 0 1 1 22 0 C11 -14 6 -9 0 0 Z" fill="#0c2340" stroke="#fff" stroke-width="2" stroke-linejoin="round" />
            <circle cx="0" cy="-21" r="4" fill="#fff" />
          </g>
          <g transform="translate(0 -52)" :filter="'url(#mp-shadow)'">
            <rect :x="-pillW(L.text) / 2" y="-14" :width="pillW(L.text)" height="28" rx="14" fill="#fff" />
            <text x="0" y="4.4" text-anchor="middle" font-size="12" font-weight="800" fill="#0c2340" letter-spacing="0.5">{{ L.text }}</text>
          </g>
        </template>
        <!-- nama laut / wilayah tetangga -->
        <text v-else-if="L.kind === 'sea'" x="0" y="0" text-anchor="middle" font-size="11" font-weight="600" font-style="italic" letter-spacing="2" fill="#1e4f87" fill-opacity="0.6">{{ L.text }}</text>
        <!-- nama kecamatan (dengan garis penunjuk bila digeser) -->
        <template v-else>
          <template v-if="L.off">
            <line x1="0" y1="0" :x2="L.off[0]" :y2="L.off[1]" stroke="#0c2340" stroke-opacity="0.5" stroke-width="1" />
            <circle r="2.6" fill="#0c2340" />
          </template>
          <text
            :x="L.off ? L.off[0] : 0"
            :y="(L.off ? L.off[1] : 0) + 4"
            text-anchor="middle"
            font-size="12"
            font-weight="700"
            fill="#0c2340"
            paint-order="stroke"
            stroke="#fff"
            stroke-opacity="0.92"
            stroke-width="3.5"
            stroke-linejoin="round"
          >{{ L.text }}</text>
        </template>
      </g>
    </g>
  </svg>
</template>

<style scoped>
.mp-pulse {
  transform-box: fill-box;
  transform-origin: center;
  animation: mp-pulse 2.2s ease-out infinite;
}
@keyframes mp-pulse {
  0% {
    transform: scale(0.5);
    opacity: 0.6;
  }
  80%,
  100% {
    transform: scale(3.4);
    opacity: 0;
  }
}
@media (prefers-reduced-motion: reduce) {
  .mp-pulse {
    animation: none;
    opacity: 0;
  }
}
</style>
