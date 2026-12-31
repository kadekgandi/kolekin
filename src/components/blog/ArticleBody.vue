<script setup>
// Mengubah isi artikel (penanda sederhana, lihat data/blog.js) menjadi elemen. Tanpa v-html, jadi aman.
import { computed } from 'vue'
import RichText from '@/components/common/RichText.vue'

const props = defineProps({ text: { type: String, required: true } })

const blocks = computed(() =>
  props.text
    .trim()
    .split(/\n\s*\n/)
    .map((block) => {
      const lines = block.split('\n').map((l) => l.trim())
      if (lines[0].startsWith('## ')) return { tag: 'h2', text: lines[0].slice(3) }
      if (lines.every((l) => l.startsWith('- '))) return { tag: 'ul', items: lines.map((l) => l.slice(2)) }
      if (lines.every((l) => /^\d+\. /.test(l))) return { tag: 'ol', items: lines.map((l) => l.replace(/^\d+\. /, '')) }
      return { tag: 'p', text: lines.join(' ') }
    }),
)
</script>

<template>
  <div class="text-[17px] sm:text-lg leading-8 text-slate-800">
    <template v-for="(b, i) in blocks" :key="i">
      <h2 v-if="b.tag === 'h2'" class="mt-10 text-2xl font-extrabold leading-snug text-brand-espresso">{{ b.text }}</h2>
      <component :is="b.tag" v-else-if="b.items" class="mt-5 space-y-2 pl-6 marker:font-bold marker:text-brand-gold" :class="b.tag === 'ol' ? 'list-decimal' : 'list-disc'">
        <li v-for="(it, k) in b.items" :key="k" class="pl-1"><RichText :text="it" variant="espresso" /></li>
      </component>
      <p v-else class="mt-5"><RichText :text="b.text" variant="espresso" /></p>
    </template>
  </div>
</template>
