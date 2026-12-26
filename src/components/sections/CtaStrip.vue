<script setup>
import { computed } from 'vue'
import { useContactModal } from '@/composables/useContactModal'
import { BRANDS, SITE_TEXT } from '@/data/site'
import { useLocalized } from '@/i18n'

const props = defineProps({
  variant: { type: String, default: 'kolekin' },
  title: { type: String, required: true },
})

const THEMES = {
  kolekin: {
    wrap: 'bg-brand-gold text-brand-espresso',
    item: 'hover:underline text-left sm:text-right',
    brand: BRANDS.kolekin,
  },
  bhuana: {
    wrap: 'bg-gradient-to-r from-brand-blueMid via-brand-blueBright to-brand-sky text-white',
    item: 'hover:underline text-left sm:text-right text-brand-navy font-bold bg-white/80 px-3 py-1 rounded',
    brand: BRANDS.bhuana,
  },
}
const theme = computed(() => THEMES[props.variant])
const { openContact } = useContactModal()
const site = useLocalized(SITE_TEXT)
</script>

<template>
  <section class="py-10 sm:py-12" :class="theme.wrap">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
      <h2 class="text-2xl sm:text-3xl font-black tracking-tight">{{ title }}</h2>
      <div class="text-sm font-semibold flex flex-col sm:items-end gap-1">
        <!-- TODO: ganti dengan nomor telepon & email resmi (data/site.js) -->
        <button type="button" :class="theme.item" @click="openContact(theme.brand)">{{ site.phone }}</button>
        <button type="button" :class="theme.item" @click="openContact(theme.brand)">{{ site.email }}</button>
      </div>
    </div>
  </section>
</template>
