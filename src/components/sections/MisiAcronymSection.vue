<script setup>
import { misiBhuana as misiRaw } from '@/data/misiBhuana'
import { useCopy, useLocalized } from '@/i18n'

defineProps({ id: { type: String, default: 'misi' } })

const misi = useLocalized(misiRaw)
const ui = useCopy()
</script>

<template>
  <section data-bagian="Misi" :id="id">
    <!-- Kepala: akronim besar (selalu BHUANA, bahasa Inggris di kedua bahasa) -->
    <div class="relative overflow-hidden bg-brand-navy text-white">
      <div aria-hidden="true" class="pointer-events-none absolute inset-0 motif motif-simbar-menjangan text-white opacity-[0.10]"></div>
      <div class="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
        <span class="text-xs font-bold uppercase tracking-[0.2em] text-brand-sky">{{ ui.misiBhuana.eyebrow }}</span>
        <h2 class="mt-4 text-[3.25rem] sm:text-8xl lg:text-9xl font-black leading-none tracking-[0.08em]">
          <span class="sr-only">{{ ui.misiBhuana.srOnly }}</span>BHUANA
        </h2>
        <p class="mt-6 text-lg sm:text-xl text-white/80 font-medium leading-relaxed max-w-2xl">{{ ui.misiBhuana.intro }}</p>
      </div>
    </div>

    <!-- 6 band, satu huruf per pilar -->
    <div v-for="p in misi" :key="p.keyword" class="relative overflow-hidden py-10 sm:py-14" :class="p.bg">
      <div aria-hidden="true" class="pointer-events-none absolute inset-0" :class="p.pattern"></div>
      <div class="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-start gap-5 sm:gap-10">
        <span
          aria-hidden="true"
          class="shrink-0 w-16 sm:w-32 text-7xl sm:text-9xl font-black leading-[0.85] text-center"
          :class="p.letterClass"
        >{{ p.letter }}</span>
        <div class="min-w-0">
          <h3 class="text-3xl sm:text-5xl font-black tracking-tight leading-tight" :class="p.titleClass">
            {{ p.keyword }}<template v-if="p.alt"> <span class="font-light opacity-60">/</span> {{ p.alt }}</template>
          </h3>
          <p class="mt-2 text-xs sm:text-sm font-bold uppercase tracking-[0.14em]" :class="p.topicClass">{{ p.topic }}</p>
          <p class="mt-4 text-base sm:text-lg font-medium leading-relaxed max-w-3xl" :class="p.textClass">{{ p.text }}</p>
        </div>
      </div>
    </div>
  </section>
</template>
