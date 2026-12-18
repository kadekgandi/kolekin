<script setup>
defineProps({
  src: { type: String, required: true },
  alt: { type: String, default: '' },
  bgClass: { type: String, default: 'bg-slate-100' },
})
</script>

<template>
  <div class="w-full h-44 sm:h-60 overflow-hidden" :class="bgClass">
    <img :src="src" :alt="alt" loading="lazy" decoding="async" class="w-full h-full object-cover object-center" />
  </div>
</template>
