<script setup>
import { computed } from 'vue'
import { locale, setLocale, useCopy } from '@/i18n'

const props = defineProps({
  variant: { type: String, default: 'kolekin' },
})

const THEMES = {
  kolekin: 'bg-brand-gold text-brand-espresso',
  bhuana: 'bg-brand-sky text-brand-navy',
}
const activeClass = computed(() => THEMES[props.variant])

const ui = useCopy()
const options = [
  { code: 'id', label: 'ID', name: 'Bahasa Indonesia' },
  { code: 'en', label: 'EN', name: 'English' },
]
</script>

<template>
  <div role="group" :aria-label="ui.header.langLabel" class="inline-flex items-center rounded-full border border-white/25 p-0.5 text-xs font-bold">
    <button
      v-for="o in options"
      :key="o.code"
      type="button"
      :lang="o.code"
      :title="o.name"
      :aria-pressed="locale === o.code"
      class="px-2.5 py-1 rounded-full transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-white"
      :class="locale === o.code ? activeClass : 'text-white/75 hover:text-white'"
      @click="setLocale(o.code)"
    >
      {{ o.label }}
    </button>
  </div>
</template>
