<script setup>
import { computed } from 'vue'
import IconWhatsApp from '@/components/icons/IconWhatsApp.vue'
import { EMAIL, WA_MESSAGES, whatsappLink } from '@/data/site'
import { useCopy, useLocalized } from '@/i18n'

const props = defineProps({
  variant: { type: String, default: 'kolekin' },
  title: { type: String, required: true },
})

const THEMES = {
  kolekin: {
    wrap: 'bg-[linear-gradient(120deg,#ffe08a_0%,#fbb601_48%,#f39200_100%)] text-brand-espresso',
    button: 'bg-brand-espresso text-white hover:bg-brand-espressoDark',
    message: 'kolekin',
  },
  bhuana: {
    wrap: 'bg-gradient-to-r from-brand-blueMid via-brand-blueBright to-brand-sky text-white',
    button: 'bg-brand-navy text-white hover:bg-brand-navyDeep',
    message: 'bhuanaFooter',
  },
}
const theme = computed(() => THEMES[props.variant])
const ui = useCopy()
const waMessages = useLocalized(WA_MESSAGES)
</script>

<template>
  <section data-bagian="Ajakan setor" class="py-10 sm:py-12" :class="theme.wrap">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
      <h2 class="text-2xl sm:text-3xl font-black tracking-tight">{{ title }}</h2>
      <div class="flex flex-col items-start sm:items-end gap-2">
        <a :href="whatsappLink(waMessages[theme.message])" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-2 rounded px-6 py-3 text-sm font-bold shadow-md transition-colors" :class="theme.button">
          <IconWhatsApp class="w-4 h-4" />
          {{ ui.skema.consultGeneral }}
        </a>
        <a v-if="EMAIL" :href="`mailto:${EMAIL}`" class="text-sm font-semibold hover:underline">{{ EMAIL }}</a>
      </div>
    </div>
  </section>
</template>
