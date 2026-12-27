<script setup>
// Peta hero PT Bhuana: Indonesia -> (zoom in) Bali -> (zoom in) Buleleng -> (zoom out) Indonesia, berulang.
// Data peta dimuat belakangan (chunk terpisah) supaya teks hero tampil lebih dulu.
import { computed, nextTick, onBeforeUnmount, onMounted, ref, shallowRef } from 'vue'
import HeroMapSvg from '@/components/maps/HeroMapSvg.vue'
import { useCopy } from '@/i18n'

const ui = useCopy()
const data = shallowRef(null)
const frame = ref(null)
const svgComp = ref(null)
const level = ref('indonesia')
const reduce = ref(false)

// Geser label kecamatan yang berdesakan (px layar) -> digambar dengan garis penunjuk
const KEC_OFF = { Buleleng: [-64, -42], Sawan: [20, -82], Kubutambahan: [58, 74], Tejakula: [30, 40] }

const labels = computed(() => {
  const d = data.value
  if (!d) return null
  const P = d.labels.pins
  return {
    l0: [{ kind: 'pin', at: P.bali, text: 'BALI' }],
    l1: [
      { kind: 'pin', at: P.buleleng, text: 'KAB. BULELENG', part: 'bul' },
      ...d.labels.sea.map((s) => ({ kind: 'sea', at: s.at, text: s.name })),
    ],
    l2: [
      ...d.l2.kec.map((k) => ({ kind: 'kec', at: k.at, text: k.name, off: KEC_OFF[k.name] || null })),
      ...d.labels.sea2.map((s) => ({ kind: 'sea', at: s.at, text: s.name })),
      { kind: 'pin', at: P.singaraja, text: 'SINGARAJA' },
    ],
  }
})

const initialViewBox = computed(() => {
  const v = data.value?.views.indonesia
  if (!v) return '0 0 100 66'
  const h = v.w / data.value.meta.aspect
  return `${v.cx - v.w / 2} ${v.cy - h / 2} ${v.w} ${h}`
})

const LEVELS = ['indonesia', 'bali', 'buleleng']

// ---------------------------------------------------------------- pengendali animasi
let stop = () => {}
let goTo = () => {}

function setup(d) {
  const svg = svgComp.value.$el
  const views = d.views
  const aspect = d.meta.aspect

  // Urutan: tahan -> zoom -> tahan ... (detik)
  const TL = [
    { type: 'hold', level: 'indonesia', dur: 3.4 },
    { type: 'zoom', from: 'indonesia', to: 'bali', dur: 2.6 },
    { type: 'hold', level: 'bali', dur: 3.2 },
    { type: 'zoom', from: 'bali', to: 'buleleng', dur: 2.1 },
    { type: 'hold', level: 'buleleng', dur: 3.8 },
    { type: 'zoom', from: 'buleleng', to: 'indonesia', dur: 3.2 },
  ]
  const HOLD_AT = { indonesia: 0, bali: 2, buleleng: 4 }

  const q = (sel) => svg.querySelector(sel)
  const layers = { l0: q('[data-layer="l0"]'), l1: q('[data-layer="l1"]'), l2: q('[data-layer="l2"]'), bul: q('[data-part="bul-l1"]') }
  const lbl = {}
  for (const lv of ['l0', 'l1', 'l2']) {
    lbl[lv] = {
      g: q(`[data-labels="${lv}"]`),
      items: [...svg.querySelectorAll(`[data-labels="${lv}"] .lbl`)].map((el) => ({ el, x: +el.dataset.x, y: +el.dataset.y, bul: el.dataset.part === 'bul' })),
    }
  }

  let framePx = frame.value.clientWidth || 700
  let cur = { ...views.indonesia }
  let segIdx = 0
  let segT = 0
  let override = null
  let running = false
  let visible = true
  let raf = 0
  let last = 0

  const ease = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2)
  const clamp01 = (x) => Math.max(0, Math.min(1, x))
  const smooth = (x) => {
    x = clamp01(x)
    return x * x * (3 - 2 * x)
  }
  // 0 saat w >= from, 1 saat w <= to (interpolasi logaritmik)
  const appear = (w, from, to) => smooth((Math.log(from) - Math.log(w)) / (Math.log(from) - Math.log(to)))

  // Interpolasi tampilan: lebar berubah eksponensial; pusat kamera bergerak lebih awal saat zoom-in
  // (supaya tujuan tidak keluar bingkai di tengah zoom) dan lebih akhir saat zoom-out.
  function mix(a, b, e) {
    const w = Math.exp(Math.log(a.w) + (Math.log(b.w) - Math.log(a.w)) * e)
    const u = b.w < a.w ? smooth(e / 0.72) : smooth((e - 0.28) / 0.72)
    return { w, cx: a.cx + (b.cx - a.cx) * u, cy: a.cy + (b.cy - a.cy) * u }
  }

  function advance(dt) {
    if (override) {
      segT += dt
      const t = Math.min(1, segT / override.dur)
      cur = mix(override.from, override.to, ease(t))
      if (t >= 1) {
        segIdx = override.then
        segT = 0
        override = null
      }
      return
    }
    segT += dt
    let seg = TL[segIdx]
    while (segT >= seg.dur) {
      segT -= seg.dur
      segIdx = (segIdx + 1) % TL.length
      seg = TL[segIdx]
    }
    cur = seg.type === 'zoom' ? mix(views[seg.from], views[seg.to], ease(segT / seg.dur)) : { ...views[seg.level] }
  }

  function setLayer(el, o) {
    el.style.opacity = o.toFixed(3)
    el.style.display = o < 0.01 ? 'none' : ''
  }

  function apply() {
    const w = cur.w
    const h = w / aspect
    svg.setAttribute('viewBox', `${(cur.cx - w / 2).toFixed(3)} ${(cur.cy - h / 2).toFixed(3)} ${w.toFixed(3)} ${h.toFixed(3)}`)
    const s = w / framePx // unit peta per piksel layar

    const a0 = 1 - appear(w, 130, 70)
    const a1 = appear(w, 190, 120)
    const a2 = appear(w, 52, 34)
    setLayer(layers.l0, a0)
    setLayer(layers.l1, a1)
    setLayer(layers.l2, a2)
    layers.bul.style.opacity = (1 - a2).toFixed(3)

    const vis = { l0: a0, l1: a1, l2: a2 }
    for (const lv of ['l0', 'l1', 'l2']) {
      const o = vis[lv]
      lbl[lv].g.style.display = o < 0.01 ? 'none' : ''
      if (o < 0.01) continue
      lbl[lv].g.style.opacity = o.toFixed(3)
      for (const it of lbl[lv].items) {
        it.el.setAttribute('transform', `translate(${it.x} ${it.y}) scale(${s.toFixed(5)})`)
        if (it.bul) it.el.style.opacity = (1 - a2).toFixed(3)
      }
    }
    const lv = w > 300 ? 'indonesia' : w > 42 ? 'bali' : 'buleleng'
    if (lv !== level.value) level.value = lv
  }

  function tick(now) {
    raf = requestAnimationFrame(tick)
    const dt = Math.min(0.1, (now - last) / 1000)
    last = now
    if (!running) return
    advance(dt)
    apply()
  }

  function refreshRunning() {
    running = visible && !document.hidden && !reduce.value
  }

  goTo = (target) => {
    if (reduce.value) {
      cur = { ...views[target] }
      segIdx = HOLD_AT[target]
      segT = 0
      apply()
      return
    }
    override = { from: { ...cur }, to: views[target], dur: 1.9, then: HOLD_AT[target] }
    segT = 0
  }

  const io = new IntersectionObserver(([e]) => {
    visible = e.isIntersecting
    refreshRunning()
  }, { threshold: 0.05 })
  io.observe(frame.value)
  const ro = new ResizeObserver(([e]) => {
    framePx = e.contentRect.width || framePx
    apply()
  })
  ro.observe(frame.value)
  const onVis = () => refreshRunning()
  document.addEventListener('visibilitychange', onVis)

  apply()
  refreshRunning()
  raf = requestAnimationFrame((t) => {
    last = t
    tick(t)
  })

  stop = () => {
    cancelAnimationFrame(raf)
    io.disconnect()
    ro.disconnect()
    document.removeEventListener('visibilitychange', onVis)
  }
}

onMounted(async () => {
  reduce.value = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false
  const mod = await import('@/data/maps.generated.js')
  data.value = mod.default
  await nextTick()
  if (frame.value && svgComp.value) setup(data.value)
})
onBeforeUnmount(() => stop())
</script>

<template>
  <div>
    <div ref="frame" class="relative w-full aspect-[3/2]">
      <HeroMapSvg
        v-if="data"
        ref="svgComp"
        :data="data"
        :labels="labels"
        :view-box="initialViewBox"
        :aria-label="ui.heroMap.label"
        :reduce="reduce"
      />
      <!-- placeholder selagi data peta dimuat -->
      <div v-else class="absolute inset-0 rounded-3xl bg-gradient-to-br from-brand-ice to-white animate-pulse" aria-hidden="true"></div>
    </div>

    <!-- penunjuk tingkat zoom (bisa diklik) -->
    <div class="mt-4 flex flex-wrap items-center justify-center gap-2" role="group" :aria-label="ui.heroMap.levelsLabel">
      <button
        v-for="lv in LEVELS"
        :key="lv"
        type="button"
        class="px-4 py-1.5 rounded-full text-[11px] sm:text-xs font-extrabold uppercase tracking-[0.14em] border transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-blueBright"
        :class="level === lv ? 'bg-brand-navy text-white border-brand-navy' : 'bg-white text-brand-blueMid border-brand-mist hover:border-brand-blueBright hover:text-brand-navy'"
        :aria-pressed="level === lv"
        :disabled="!data"
        @click="goTo(lv)"
      >
        {{ ui.heroMap.levels[lv] }}
      </button>
    </div>
    <p class="mt-2 text-center text-[10px] text-slate-400">{{ ui.heroMap.credit }}</p>
  </div>
</template>
