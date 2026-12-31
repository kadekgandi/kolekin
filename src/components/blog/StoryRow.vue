<script setup>
// Baris berita: gambar kecil + kategori, judul, tanggal.
defineProps({
  post: { type: Object, required: true },
  category: { type: String, required: true },
  date: { type: String, required: true },
  /** Tampilkan ringkasan (layar lebar) */
  summary: { type: Boolean, default: false },
})
</script>

<template>
  <RouterLink :to="{ name: 'blog', params: { slug: post.slug } }" class="group flex gap-4 sm:gap-5">
    <img :src="post.image" alt="" width="1200" height="675" loading="lazy" decoding="async" class="w-28 sm:w-56 aspect-[4/3] sm:aspect-video shrink-0 rounded-md object-cover" />
    <div class="min-w-0">
      <p class="text-xs font-bold text-[#8a6100]">{{ category }}</p>
      <h3 class="mt-1 text-base sm:text-xl font-extrabold leading-snug text-brand-espresso group-hover:underline decoration-brand-gold decoration-2 underline-offset-4">{{ post.title }}</h3>
      <p v-if="summary" class="mt-2 hidden sm:block text-[15px] leading-relaxed text-slate-600">{{ post.summary }}</p>
      <p class="mt-1.5 text-xs text-slate-500">{{ date }}</p>
    </div>
  </RouterLink>
</template>
