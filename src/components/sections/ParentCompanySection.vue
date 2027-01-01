<script setup>
import IconArrowRight from '@/components/icons/IconArrowRight.vue'
import { parent as parentRaw } from '@/data/kolekin'
import { useLocalized } from '@/i18n'

const parent = useLocalized(parentRaw)
</script>

<template>
  <section id="perusahaan" data-bagian="Tentang perusahaan" class="bg-brand-espresso text-white py-16 sm:py-20 text-center">
    <div class="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
      <h2 class="text-3xl sm:text-4xl font-black tracking-tight">{{ parent.title }}</h2>
      <p class="mt-4 text-sm sm:text-base text-white/85 leading-relaxed">{{ parent.text }}</p>
      <div class="mt-8">
        <RouterLink
          :to="{ name: 'pt-bhuana' }"
          class="inline-flex items-center gap-2 bg-brand-gold hover:bg-brand-amber text-brand-espresso font-bold text-sm px-7 py-3.5 rounded shadow-lg transition-all transform hover:-translate-y-0.5"
        >
          <span>{{ parent.button }}</span>
          <IconArrowRight class="w-4 h-4" />
        </RouterLink>
      </div>
    </div>
  </section>
</template>
