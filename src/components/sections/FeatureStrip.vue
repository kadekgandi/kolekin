<script setup>
// Strip 3 pita berwarna.
// items: [{ title, text, bg, color, sub, iconBg, paths, circles? }]
defineProps({ items: { type: Array, required: true } })
</script>

<template>
  <section data-bagian="Keunggulan" class="grid grid-cols-1 md:grid-cols-3">
    <article
      v-for="item in items"
      :key="item.title"
      class="flex items-start gap-4 px-6 sm:px-10 py-9 sm:py-12"
      :class="[item.bg, item.color]"
    >
      <div v-if="item.paths" class="shrink-0 w-12 h-12 rounded-full flex items-center justify-center" :class="item.iconBg">
        <svg class="w-6 h-6" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24" aria-hidden="true">
          <path v-for="d in item.paths" :key="d" stroke-linecap="round" stroke-linejoin="round" :d="d" />
          <circle v-for="c in item.circles || []" :key="`${c.cx}-${c.cy}`" v-bind="c" />
        </svg>
      </div>
      <div>
        <h2 class="text-2xl md:text-xl lg:text-2xl font-extrabold leading-snug tracking-tight">{{ item.title }}</h2>
        <p class="mt-2.5 text-base md:text-sm lg:text-base leading-relaxed" :class="item.sub">{{ item.text }}</p>
      </div>
    </article>
  </section>
</template>
