<script setup>
import { computed } from 'vue'
import { locale, setLocale, useCopy } from '@/i18n'

const props = defineProps({
  variant: { type: String, default: 'kolekin' },
})

// wrap = bingkai, active = tombol terpilih, idle = tombol tidak terpilih
const THEMES = {
  kolekin: { wrap: 'border-white/25', active: 'bg-brand-gold text-brand-espresso', idle: 'text-white/75 hover:text-white', focus: 'focus-visible:outline-white' },
  bhuana: { wrap: 'border-slate-300', active: 'bg-brand-ice text-brand-navy', idle: 'text-slate-500 hover:text-brand-navy', focus: 'focus-visible:outline-brand-navy' },
}
const theme = computed(() => THEMES[props.variant])

const ui = useCopy()
const options = [
  { code: 'id', label: 'ID', name: 'Bahasa Indonesia' },
  { code: 'en', label: 'EN', name: 'English' },
]
</script>

<template>
  <div role="group" :aria-label="ui.header.langLabel" class="inline-flex items-center rounded-full border p-0.5 text-xs font-bold"
    :class="theme.wrap">
    <button
      v-for="o in options"
      :key="o.code"
      type="button"
      :lang="o.code"
      :title="o.name"
      :data-lacak="`Ganti bahasa: ${o.name}`"
      :aria-pressed="locale === o.code"
      class="px-2.5 py-1 rounded-full transition-colors focus-visible:outline focus-visible:outline-2"
      :class="[theme.focus, locale === o.code ? theme.active : theme.idle]"
      @click="setLocale(o.code)"
    >
      {{ o.label }}
    </button>
  </div>
</template>
