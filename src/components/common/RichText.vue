<script setup>
// Teks dengan penanda tebal: "biasa **tebal** biasa". Tanpa v-html (aman).
//   variant "bold" -> hanya tebal (navy); "espresso" -> tebal warna Kolekin
//   variant "mark" -> tebal + sorotan (marker) di belakang kata
import { computed } from 'vue'

const props = defineProps({
  text: { type: String, required: true },
  variant: { type: String, default: 'bold' },
})

const parts = computed(() =>
  props.text
    .split(/(\*\*[^*]+\*\*)/g)
    .filter(Boolean)
    .map((p) => (p.startsWith('**') ? { strong: true, t: p.slice(2, -2) } : { strong: false, t: p })),
)

const CLS = {
  bold: 'font-bold text-brand-navy',
  espresso: 'font-bold text-brand-espresso',
  hero: 'font-bold text-white lg:text-brand-navy',
  mark: 'font-extrabold text-brand-navy bg-white/75 px-1.5 py-0.5 rounded [box-decoration-break:clone] [-webkit-box-decoration-break:clone]',
}
</script>

<template>
  <template v-for="(p, i) in parts" :key="i"><strong v-if="p.strong" :class="CLS[variant]">{{ p.t }}</strong><template v-else>{{ p.t }}</template></template>
</template>
