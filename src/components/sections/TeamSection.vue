<script setup>
import { computed } from 'vue'
import { useCopy } from '@/i18n'

const props = defineProps({
  id: { type: String, default: 'tim' },
  variant: { type: String, default: 'kolekin' },
  /** [{ name, role, photo }] — photo null = inisial */
  members: { type: Array, required: true },
})

const THEMES = {
  kolekin: { text: 'text-brand-espresso', ph: 'bg-brand-amber/75', phText: 'text-brand-espresso/75' },
  bhuana: { text: 'text-brand-navy', ph: 'bg-brand-sky/45', phText: 'text-brand-navy/70' },
}
const theme = computed(() => THEMES[props.variant])
const ui = useCopy()

// Inisial dua kata pertama, tanpa gelar di depan ("Ir. ")
const initials = (name) =>
  name
    .replace(/^(\w+\.\s*)+/, '')
    .split(' ')
    .slice(0, 2)
    .map((w) => w[0])
    .join('')
</script>

<template>
  <section data-bagian="Struktur tim" :id="id" class="bg-white py-16 sm:py-24">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <h2 class="text-3xl sm:text-4xl font-black tracking-tight" :class="theme.text">{{ ui.team.title }}</h2>

      <div class="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        <div v-for="m in members" :key="m.name" class="team-card">
          <div
            class="aspect-square overflow-hidden rounded-lg"
            :class="m.photo ? 'bg-slate-100' : `${theme.ph} flex items-center justify-center`"
          >
            <img v-if="m.photo" :src="m.photo" :alt="m.name" loading="lazy" decoding="async" class="w-full h-full object-cover object-top" />
            <span v-else aria-hidden="true" class="text-6xl font-black tracking-tight" :class="theme.phText">{{ initials(m.name) }}</span>
          </div>
          <h3 class="mt-4 font-bold text-base leading-snug" :class="theme.text">{{ m.name }}</h3>
          <p class="mt-1 text-sm text-slate-600">{{ m.role }}</p>
        </div>
      </div>
    </div>
  </section>
</template>
