<script setup>
import { computed } from 'vue'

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
})

const THEMES = {
  kolekin: { title: 'text-brand-espresso', border: 'border-brand-stone/30' },
  bhuana: { title: 'text-brand-navy', border: 'border-brand-mist/40' },
}
const theme = computed(() => THEMES[props.variant])
</script>

<template>
  <section :id="id" class="py-16 sm:py-24 bg-white">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="grid grid-cols-1 md:grid-cols-12 gap-10 items-center">
        <div class="md:col-span-6" :class="imageRight ? 'order-1 md:order-2' : ''">
          <img
            :src="image"
            :alt="imageAlt"
            loading="lazy"
            decoding="async"
            class="w-full rounded-lg shadow-sm border"
            :class="[theme.border, cover ? 'aspect-[4/3] object-cover' : 'h-auto']"
          />
        </div>
        <div class="md:col-span-6" :class="imageRight ? 'order-2 md:order-1' : 'md:pl-4'">
          <h2 class="text-3xl sm:text-4xl font-black tracking-tight" :class="theme.title">{{ title }}</h2>
          <p
            v-for="(text, i) in paragraphs"
            :key="i"
            class="text-base text-slate-700 leading-relaxed"
            :class="i === 0 ? 'mt-5' : 'mt-4'"
          >
            {{ text }}
          </p>
        </div>
      </div>
    </div>
  </section>
</template>
