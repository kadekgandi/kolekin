<script setup>
import { useInView } from '@/composables/useInView'
import { images, peluang as peluangRaw } from '@/data/kolekin'
import { useLocalized } from '@/i18n'

const peluang = useLocalized(peluangRaw)

// Batang grafik terisi saat kartu pertama kali terlihat di layar
const { target, visible } = useInView(0.3)
</script>

<template>
  <section id="peluang" data-bagian="Peluang" class="relative overflow-hidden bg-brand-espresso text-white py-16 sm:py-24">
    <img
      :src="images.peluangBg"
      alt=""
      aria-hidden="true"
      loading="lazy"
      class="pointer-events-none select-none absolute inset-0 w-full h-full object-cover object-center scale-150 sm:scale-[1.42] -translate-y-6 sm:-translate-y-8 opacity-60 mix-blend-lighten"
    />
    <div class="pointer-events-none absolute inset-0 bg-gradient-to-r from-brand-espresso/65 via-brand-espresso/30 to-brand-espresso/75"></div>

    <div class="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <h2 class="text-3xl sm:text-4xl font-black tracking-tight">{{ peluang.title }}</h2>

      <div class="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        <!-- Kartu grafik -->
        <div ref="target" class="lg:col-span-6 bg-white text-slate-900 rounded-xl p-6 sm:p-8 shadow-lg">
          <h3 class="text-lg font-extrabold text-brand-espresso">{{ peluang.chart.title }}</h3>
          <p class="mt-1 text-xs sm:text-sm text-slate-600">{{ peluang.chart.subtitle }}</p>

          <div class="mt-6 space-y-4">
            <div v-for="bar in peluang.chart.bars" :key="bar.label">
              <div class="flex justify-between text-xs sm:text-sm font-semibold mb-1.5">
                <span>{{ bar.label }}</span>
                <span>{{ bar.display }}</span>
              </div>
              <div class="w-full h-2.5 bg-slate-100 rounded-full overflow-hidden" aria-hidden="true">
                <div class="bar-fill h-full rounded-full" :class="bar.color" :style="{ width: visible ? `${bar.value}%` : '0%' }"></div>
              </div>
            </div>
          </div>

          <p class="mt-6 text-xs text-slate-500">{{ peluang.chart.source }}</p>
        </div>

        <!-- 4 poin peluang -->
        <div class="lg:col-span-6 space-y-6 lg:pl-4">
          <div v-for="point in peluang.points" :key="point.title">
            <h3 class="text-lg font-bold text-brand-gold">{{ point.title }}</h3>
            <p class="mt-1.5 text-sm text-white/85 leading-relaxed">{{ point.text }}</p>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
