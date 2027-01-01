<script setup>
// Peta hero PT Bhuana: Indonesia -> (zoom in) Bali -> (zoom in) Buleleng -> (zoom out) Indonesia, berulang.
// Tiga gambar cat air ditumpuk di ruang koordinat yang sama (data/peta.js); tiap frame hanya
// `transform` dan `opacity` yang berubah, jadi ringan di HP.
import { onBeforeUnmount, onMounted, ref } from 'vue'
import { labels as labelsRaw, layers, views } from '@/data/peta'
import { useCopy, useLocalized } from '@/i18n'

const ASPECT = 1.5 // harus sama dengan aspect-[3/2] di template

const ui = useCopy()
const labels = useLocalized(labelsRaw)
const frame = ref(null)
const imgs = ref([])
const groups = ref([])
const LEVELS = ['indonesia', 'bali', 'buleleng']

// Urutan: tahan -> zoom -> tahan ... (detik)
const TIMELINE = [
  { hold: 'indonesia', dur: 3.2 },
  { from: 'indonesia', to: 'bali', dur: 2.8 },
  { hold: 'bali', dur: 3.2 },
  { from: 'bali', to: 'buleleng', dur: 1.8 },
  { hold: 'buleleng', dur: 4.6 },
  { from: 'buleleng', to: 'indonesia', dur: 3.2 },
]

const clamp01 = (x) => Math.max(0, Math.min(1, x))
const smooth = (x) => ((x = clamp01(x)), x * x * (3 - 2 * x))
const ease = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2)
// 0 saat lebar >= from, 1 saat lebar <= to (logaritmik)
const appear = (w, from, to) => smooth(Math.log(from / w) / Math.log(from / to))

// Lebar berubah eksponensial; pusat bergerak lebih awal saat zoom-in dan lebih akhir saat zoom-out
// supaya tujuan tidak keluar bingkai di tengah jalan.
function mix(a, b, t) {
  const e = ease(t)
  const u = b.w < a.w ? smooth(e / 0.72) : smooth((e - 0.28) / 0.72)
  return {
    w: a.w * Math.pow(b.w / a.w, e),
    c: [a.c[0] + (b.c[0] - a.c[0]) * u, a.c[1] + (b.c[1] - a.c[1]) * u],
    detail: a.detail + (b.detail - a.detail) * (b.w < a.w ? smooth(e) : smooth(e / 0.35)),
  }
}

let stop = () => {}

onMounted(() => {
  const still = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false
  let px = frame.value.clientWidth
  let cam = still ? views.buleleng : views.indonesia
  let seg = 0
  let t = 0
  let raf = 0
  let last = 0
  let visible = true

  function show(el, o) {
    el.style.opacity = o.toFixed(3)
    el.style.visibility = o < 0.01 ? 'hidden' : 'visible'
  }

  function draw() {
    const s = px / cam.w // piksel layar per unit peta
    const left = cam.c[0] - cam.w / 2
    const top = cam.c[1] - cam.w / ASPECT / 2
    const near = appear(cam.w, 40000, 15000)
    const alpha = [1 - appear(cam.w, 26000, 9000), near * (1 - cam.detail), near * cam.detail]
    layers.forEach((l, i) => {
      const el = imgs.value[i]
      el.style.transform = `translate3d(${((l.x - left) * s).toFixed(2)}px, ${((l.y - top) * s).toFixed(2)}px, 0) scale(${((l.w * s) / px).toFixed(5)})`
      show(el, alpha[i])
    })
    LEVELS.forEach((lv, i) => {
      const g = groups.value[i]
      // label memudar lebih cepat daripada petanya supaya tidak saling tumpuk
      const a = i === 0 ? alpha[0] : alpha[i] * appear(cam.w, 4200, 2700)
      show(g, smooth((a - 0.6) / 0.4))
      if (a <= 0.6) return
      for (const el of g.children) {
        const x = (+el.dataset.x - left) * s
        const y = (+el.dataset.y - top) * s
        el.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0)`
      }
    })
  }

  function tick(now) {
    raf = requestAnimationFrame(tick)
    const dt = Math.min(0.1, (now - last) / 1000)
    last = now
    if (!visible || document.hidden) return
    t += dt
    while (t >= TIMELINE[seg].dur) {
      t -= TIMELINE[seg].dur
      seg = (seg + 1) % TIMELINE.length
    }
    const now_ = TIMELINE[seg]
    cam = now_.hold ? views[now_.hold] : mix(views[now_.from], views[now_.to], t / now_.dur)
    draw()
  }

  const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting), { threshold: 0.05 })
  const ro = new ResizeObserver(([e]) => {
    px = e.contentRect.width || px
    draw()
  })
  io.observe(frame.value)
  ro.observe(frame.value)
  draw()
  if (!still) {
    raf = requestAnimationFrame((n) => {
      last = n
      tick(n)
    })
  }
  stop = () => {
    cancelAnimationFrame(raf)
    io.disconnect()
    ro.disconnect()
  }
})
onBeforeUnmount(() => stop())
</script>

<template>
  <div>
    <div ref="frame" role="img" :aria-label="ui.heroMap.label" class="relative w-full aspect-[3/2] overflow-hidden">
      <img
        v-for="(l, i) in layers"
        :key="l.id"
        ref="imgs"
        :src="l.src"
        alt=""
        width="1800"
        height="1012"
        :fetchpriority="i === 0 ? 'high' : 'low'"
        class="map-img"
        :class="{ invisible: i > 0 }"
      />
      <div v-for="lv in LEVELS" :key="lv" ref="groups" class="absolute inset-0 invisible" aria-hidden="true">
        <div v-for="b in labels[lv]" :key="b.text" class="absolute left-0 top-0" :data-x="b.at[0]" :data-y="b.at[1]">
          <template v-if="b.kind === 'pin'">
            <span class="pulse"></span>
            <svg viewBox="0 0 28 36" class="absolute w-6 sm:w-7 -translate-x-1/2 -translate-y-full drop-shadow-md">
              <path d="M14 34C8 25 3 20 3 13a11 11 0 1 1 22 0c0 7-5 12-11 21z" fill="#0c2340" stroke="#fff" stroke-width="2" stroke-linejoin="round" />
              <circle cx="14" cy="13" r="4" fill="#fff" />
            </svg>
            <span class="absolute -translate-x-1/2 -top-[58px] sm:-top-[68px] whitespace-nowrap rounded-full bg-white px-3 py-1 text-[11px] sm:text-xs font-extrabold tracking-wide text-brand-navy shadow-md">{{ b.text }}</span>
          </template>
          <span v-else-if="b.kind === 'sea'" class="absolute -translate-x-1/2 -translate-y-1/2 whitespace-nowrap text-[9px] sm:text-[11px] font-semibold italic tracking-[0.18em] text-brand-blueMid/70">{{ b.text }}</span>
          <span v-else class="kec absolute -translate-x-1/2 -translate-y-1/2 whitespace-nowrap text-[9.5px] sm:text-[13px] font-bold text-brand-navy">{{ b.text }}</span>
        </div>
      </div>
    </div>

    <p class="mt-2 lg:mt-4 text-center text-sm sm:text-base font-bold text-brand-navy">{{ ui.heroMap.caption }}</p>
  </div>
</template>

<style scoped>
.map-img {
  position: absolute;
  left: 0;
  top: 0;
  width: 100%;
  max-width: none;
  height: auto;
  transform-origin: 0 0;
  will-change: transform, opacity;
}
.kec {
  text-shadow: 0 0 3px #fff, 0 0 3px #fff, 0 0 6px #fff;
}
.pulse {
  position: absolute;
  width: 14px;
  height: 14px;
  margin: -7px;
  border-radius: 50%;
  background: #0c2340;
  animation: map-pulse 2.2s ease-out infinite;
}
@keyframes map-pulse {
  0% {
    transform: scale(0.5);
    opacity: 0.5;
  }
  80%,
  100% {
    transform: scale(3.2);
    opacity: 0;
  }
}
@media (prefers-reduced-motion: reduce) {
  .pulse {
    animation: none;
    opacity: 0;
  }
}
</style>
