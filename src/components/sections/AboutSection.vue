<script setup>
import { computed } from 'vue'
import RichText from '@/components/common/RichText.vue'

const props = defineProps({
  id: { type: String, default: undefined },
  title: { type: String, required: true },
  paragraphs: { type: Array, required: true },
  image: { type: String, required: true },
  imageAlt: { type: String, default: '' },
  variant: { type: String, default: 'kolekin' },
  /** Gambar di kanan pada desktop (di mobile tetap tampil lebih dulu) */
  imageRight: { type: Boolean, default: false },
  /** Paksa rasio 4:3 dengan object-cover */
  cover: { type: Boolean, default: false },
  /** 'light' = latar putih; 'blue' = latar biru + kata penting disorot (**kata** pada teks) */
  tone: { type: String, default: 'light' },
})

const THEMES = {
  kolekin: { title: 'text-brand-espresso', border: 'border-brand-stone/30' },
  bhuana: { title: 'text-brand-navy', border: 'border-brand-mist/40' },
}
const theme = computed(() => THEMES[props.variant])
const blue = computed(() => props.tone === 'blue')
</script>

<template>
  <section :id="id" class="relative overflow-hidden py-16 sm:py-24" :class="blue ? 'bg-brand-sky' : 'bg-white'">
    <!-- tekstur motif ukiran halus untuk nada biru -->
    <div v-if="blue" aria-hidden="true" class="pointer-events-none absolute inset-0 motif motif-bun-bunan text-brand-navy opacity-[0.07]"></div>

    <div class="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="grid grid-cols-1 md:grid-cols-12 gap-10 items-center">
        <div class="md:col-span-6" :class="imageRight ? 'order-1 md:order-2' : ''">
          <img
            :src="image"
            :alt="imageAlt"
            loading="lazy"
            decoding="async"
            class="w-full"
            :class="[
              blue ? 'rounded-2xl shadow-2xl shadow-brand-navy/25 ring-4 ring-white/70' : ['rounded-lg shadow-sm border', theme.border],
              cover ? 'aspect-[4/3] object-cover' : 'h-auto',
            ]"
          />
        </div>
        <div class="md:col-span-6" :class="imageRight ? 'order-2 md:order-1' : 'md:pl-4'">
          <h2 class="text-3xl sm:text-4xl font-black tracking-tight" :class="theme.title">{{ title }}</h2>
          <p
            v-for="(text, i) in paragraphs"
            :key="i"
            class="text-base leading-relaxed"
            :class="[i === 0 ? 'mt-5' : 'mt-4', blue ? 'text-brand-navy/90 sm:text-lg sm:leading-8' : 'text-slate-700']"
          >
            <RichText :text="text" :variant="variant === 'kolekin' ? 'espresso' : 'bold'" />
          </p>
        </div>
      </div>
    </div>
  </section>
</template>
