<script setup>
import { skema as skemaRaw } from '@/data/kolekin'
import { whatsappLink } from '@/data/site'
import { fmt, useCopy, useLocalized } from '@/i18n'

const skema = useLocalized(skemaRaw)
const ui = useCopy()
</script>

<template>
  <section id="skema" class="bg-brand-cream py-16 sm:py-24">
    <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="text-center">
        <h2 class="text-3xl sm:text-4xl font-black text-brand-espresso tracking-tight">{{ skema.title }}</h2>
        <span aria-hidden="true" class="mx-auto mt-4 block h-[3px] w-12 rounded-full bg-brand-gold"></span>
        <p class="mt-4 text-sm sm:text-base text-slate-600">{{ skema.subtitle }}</p>
      </div>

      <!-- satu panel; garis pemisah tipis berasal dari gap-px di atas warna dasar -->
      <div class="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-brand-wheat/50 border border-brand-wheat/50 rounded-2xl overflow-hidden shadow-xl shadow-brand-espresso/5">
        <article
          v-for="(item, i) in skema.items"
          :key="item.title"
          class="group relative flex flex-col bg-white p-8 lg:p-10 transition-colors duration-300 hover:bg-[#fffdf5]"
        >
          <span aria-hidden="true" class="absolute inset-x-0 top-0 h-[3px] bg-brand-gold origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-500 motion-reduce:transition-none"></span>

          <div class="flex items-center justify-between">
            <svg class="w-8 h-8 text-brand-espresso" fill="none" stroke="currentColor" stroke-width="1.4" viewBox="0 0 24 24" aria-hidden="true">
              <path v-for="d in item.paths" :key="d" stroke-linecap="round" stroke-linejoin="round" :d="d" />
              <circle v-if="item.circle" v-bind="item.circle" />
            </svg>
            <span aria-hidden="true" class="text-4xl font-light tabular-nums text-brand-wheat">0{{ i + 1 }}</span>
          </div>

          <h3 class="mt-8 text-lg font-bold text-brand-espresso leading-snug">{{ item.title }}</h3>
          <p class="mt-3 mb-6 text-sm text-slate-600 leading-7">{{ item.text }}</p>

          <a
            :href="whatsappLink(fmt(ui.skema.message, { title: item.title }))"
            target="_blank"
            rel="noopener noreferrer"
            class="mt-auto self-start inline-flex items-center gap-2 text-sm font-semibold text-brand-espresso border-b border-brand-gold pb-0.5 hover:gap-3 transition-all"
            :aria-label="`${ui.skema.ask}: ${item.title}`"
          >
            {{ ui.skema.ask }} <span aria-hidden="true">→</span>
          </a>
        </article>
      </div>
    </div>
  </section>
</template>
