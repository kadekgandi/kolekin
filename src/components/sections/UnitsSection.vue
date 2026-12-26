<script setup>
import { units as unitsRaw } from '@/data/bhuana'
import { useLocalized } from '@/i18n'

const units = useLocalized(unitsRaw)
</script>

<template>
  <section id="unit" class="bg-brand-ice py-16 sm:py-24">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <h2 class="text-3xl sm:text-4xl font-black text-brand-navy tracking-tight">{{ units.title }}</h2>

      <div class="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <article
          v-for="unit in units.items"
          :key="unit.title"
          class="bg-white rounded-lg p-6 shadow-sm border-t-4 hover:shadow-md transition-shadow flex flex-col justify-between"
          :class="unit.border"
        >
          <div>
            <h3 class="text-lg font-extrabold text-brand-navy leading-snug">{{ unit.title }}</h3>
            <p class="mt-3 text-sm text-slate-600 leading-relaxed">{{ unit.text }}</p>
          </div>
          <RouterLink
            v-if="unit.link"
            :to="unit.link.to"
            class="mt-5 inline-flex items-center gap-1 text-xs font-bold text-brand-blueMid hover:text-brand-navy"
          >
            {{ unit.link.label }}
          </RouterLink>
        </article>
      </div>
    </div>
  </section>
</template>
