<script setup>
// Strip 3 kolom berwarna. items: [{ title, text, bg, color, sub }]
defineProps({ items: { type: Array, required: true } })
</script>

<template>
  <section class="grid grid-cols-1 md:grid-cols-3">
    <div v-for="item in items" :key="item.title" class="px-6 sm:px-10 py-8 sm:py-10" :class="[item.bg, item.color]">
      <h2 class="text-lg font-extrabold">{{ item.title }}</h2>
      <p class="mt-2 text-sm leading-relaxed" :class="item.sub">{{ item.text }}</p>
    </div>
  </section>
</template>
