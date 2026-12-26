<script setup>
import { caraKerja as caraKerjaRaw } from '@/data/kolekin'
import { useLocalized } from '@/i18n'

const c = useLocalized(caraKerjaRaw)
</script>

<template>
  <section id="carakerja">
    <!-- Moto -->
    <div class="relative overflow-hidden bg-brand-sky text-brand-navy">
      <div aria-hidden="true" class="pointer-events-none absolute inset-0 batik-mega-dark opacity-[0.09]"></div>
      <div class="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
        <span class="text-xs font-bold uppercase tracking-[0.2em] text-brand-navy/75">{{ c.motto.eyebrow }}</span>
        <p class="mt-4 text-4xl sm:text-6xl lg:text-7xl uppercase leading-[1.05] tracking-tight">
          <span class="font-light text-brand-navy/65">{{ c.motto.lead }}</span><br />
          <span class="font-black">{{ c.motto.strong }}</span>
        </p>
      </div>
    </div>

    <!-- Alur kerja -->
    <div class="bg-white py-16 sm:py-24">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 class="text-3xl sm:text-4xl font-black text-brand-espresso tracking-tight">{{ c.title }}</h2>
        <p class="mt-2 text-base text-slate-600">{{ c.subtitle }}</p>

        <ol class="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-5">
          <li
            v-for="(step, i) in c.steps"
            :key="step.title"
            class="flex gap-5 lg:block lg:border-t-4 lg:border-brand-gold lg:pt-6"
          >
            <span
              class="shrink-0 w-12 h-12 rounded-full bg-brand-gold text-brand-espresso text-xl font-black flex items-center justify-center"
              aria-hidden="true"
            >{{ i + 1 }}</span>
            <div class="lg:mt-4">
              <h3 class="text-xl font-extrabold text-brand-espresso leading-snug">{{ step.title }}</h3>
              <p class="mt-2 text-base text-slate-600 leading-relaxed">{{ step.text }}</p>
            </div>
          </li>
        </ol>
      </div>
    </div>
  </section>
</template>
