<script setup>
import { computed } from 'vue'

const props = defineProps({
  id: { type: String, default: 'visimisi' },
  variant: { type: String, default: 'kolekin' },
  /** Lihat data/visiMisi.js */
  lines: { type: Array, required: true },
  bands: { type: Array, required: true },
})

const THEMES = {
  kolekin: {
    wrap: 'bg-brand-sky text-brand-navy',
    pattern: 'batik-mega-dark opacity-[0.09]',
    eyebrow: 'text-brand-navy/75',
    heading: 'text-brand-navy',
    light: 'text-brand-navy/65',
    accent: '',
    bar: 'bg-brand-espressoDark text-white/80',
    barLabel: 'text-brand-gold',
  },
  bhuana: {
    wrap: 'bg-brand-navy text-white',
    pattern: 'batik-mega-light opacity-[0.08]',
    eyebrow: 'text-brand-sky',
    heading: 'text-white',
    light: 'text-white/60',
    accent: 'text-brand-sky',
    bar: 'bg-brand-navyDeep',
    barLabel: 'text-brand-sky',
  },
}
const theme = computed(() => THEMES[props.variant])
</script>

<template>
  <section :id="id" :class="theme.wrap">
    <!-- Visi -->
    <div class="relative overflow-hidden">
      <div aria-hidden="true" class="pointer-events-none absolute inset-0" :class="theme.pattern"></div>
      <div class="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
        <div class="max-w-5xl">
          <span class="text-xs font-bold uppercase tracking-[0.2em]" :class="theme.eyebrow">Visi</span>
          <h2 class="mt-4 text-2xl sm:text-4xl lg:text-5xl uppercase leading-[1.08] tracking-tight" :class="theme.heading">
            <template v-for="(line, i) in lines" :key="i">
              <template v-for="(part, j) in line" :key="j">
                <span
                  :class="[part.light ? `font-light ${theme.light}` : 'font-black', part.accent ? theme.accent : '']"
                >{{ part.t }}</span>{{ ' ' }}
              </template>
              <br v-if="i < lines.length - 1" class="hidden sm:block" />
            </template>
          </h2>
        </div>
      </div>
    </div>

    <!-- Label Misi -->
    <div class="py-3" :class="theme.bar">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <span class="text-xs font-bold uppercase tracking-[0.25em]" :class="theme.barLabel">Misi</span>
      </div>
    </div>

    <!-- 6 band misi, masing-masing dengan motif batik sendiri -->
    <div class="w-full">
      <div v-for="band in bands" :key="band.no" class="relative overflow-hidden py-9 sm:py-11" :class="band.bg">
        <div aria-hidden="true" class="pointer-events-none absolute inset-0" :class="band.pattern"></div>
        <div class="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h3 class="text-3xl sm:text-5xl font-black tracking-tight" :class="band.titleClass">
            <span :class="band.numClass">{{ band.no }}</span> {{ band.title }}
          </h3>
          <p class="mt-2.5 text-sm sm:text-lg font-medium max-w-3xl" :class="band.textClass">{{ band.text }}</p>
        </div>
      </div>
    </div>
  </section>
</template>
