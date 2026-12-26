<script setup>
import { skema as skemaRaw } from '@/data/kolekin'
import { useLocalized } from '@/i18n'

const skema = useLocalized(skemaRaw)
</script>

<template>
  <section id="skema" class="bg-brand-cream py-16 sm:py-24">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <h2 class="text-3xl sm:text-4xl font-black text-brand-espresso tracking-tight">{{ skema.title }}</h2>
      <p class="mt-2 text-sm sm:text-base text-slate-600">{{ skema.subtitle }}</p>

      <div class="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <article
          v-for="item in skema.items"
          :key="item.title"
          class="bg-white rounded-xl p-6 shadow-sm border border-brand-wheat/40 hover:shadow-md transition-shadow flex gap-4"
        >
          <div class="shrink-0 w-11 h-11 rounded-full bg-brand-gold/25 text-brand-espresso flex items-center justify-center">
            <svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="2.2" viewBox="0 0 24 24" aria-hidden="true">
              <path v-for="d in item.paths" :key="d" stroke-linecap="round" stroke-linejoin="round" :d="d" />
              <circle v-if="item.circle" v-bind="item.circle" />
            </svg>
          </div>
          <div>
            <h3 class="font-bold text-brand-espresso text-base leading-snug">{{ item.title }}</h3>
            <p class="mt-2 text-sm text-slate-600 leading-relaxed">{{ item.text }}</p>
          </div>
        </article>
      </div>
    </div>
  </section>
</template>
