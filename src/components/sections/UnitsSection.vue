<script setup>
// Unit Bisnis: kapsul tinggi berwarna gradasi dengan huruf besar (terinspirasi infografis SBU).
// Mobile: kapsul horizontal (huruf di kiri). Desktop (lg): empat kapsul tegak.
import { units as unitsRaw } from '@/data/bhuana'
import { useLocalized } from '@/i18n'

const units = useLocalized(unitsRaw)
</script>

<template>
  <section id="unit" class="relative overflow-hidden bg-[#eef3f8] py-16 sm:py-24">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <h2 class="text-3xl sm:text-4xl font-black text-brand-navy tracking-tight uppercase">{{ units.title }}</h2>
      <p class="mt-2 text-base text-slate-600 max-w-2xl">{{ units.subtitle }}</p>

      <div class="mt-12 sm:mt-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6 lg:gap-7">
        <article
          v-for="u in units.items"
          :key="u.name"
          class="unit-pill group relative grid grid-cols-[auto_1fr] items-center gap-x-5 gap-y-1 px-6 py-6 ring-[5px] ring-white transition-transform duration-300 hover:-translate-y-1.5
                 rounded-[2.5rem] lg:rounded-none lg:flex lg:flex-col lg:justify-between lg:aspect-[1/2.05] lg:px-7 lg:pt-9 lg:pb-16"
          :class="[u.bg, u.fg]"
        >
          <!-- huruf besar -->
          <span aria-hidden="true" class="row-span-2 text-[5.5rem] sm:text-[6.5rem] lg:text-[8.5rem] font-black leading-[0.8] tracking-tight lg:order-2 lg:self-center lg:row-span-1 transition-transform duration-300 group-hover:scale-105">{{ u.letter }}</span>

          <!-- nama unit -->
          <h3 class="text-base sm:text-lg lg:text-[15px] font-extrabold uppercase tracking-wide leading-tight self-end lg:order-3 lg:text-center lg:self-auto">{{ u.name }}</h3>

          <!-- deskripsi (di desktop tampil di bagian atas kapsul) -->
          <div class="self-start lg:order-1">
            <p class="text-sm lg:text-[15px] leading-relaxed" :class="u.sub">{{ u.text }}</p>
            <RouterLink
              v-if="u.link"
              :to="u.link.to"
              class="mt-3 inline-flex items-center gap-1 text-sm font-extrabold underline underline-offset-4 decoration-2 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 rounded"
            >
              {{ u.link.label }}
            </RouterLink>
          </div>
        </article>
      </div>
    </div>
  </section>
</template>

<style scoped>
/* Kapsul tegak: sisi atas hampir lurus, bawah setengah lingkaran, plus bayangan panjang diagonal seperti referensi */
@media (min-width: 1024px) {
  .unit-pill {
    border-radius: 1.1rem 1.1rem 50% 50% / 1.1rem 1.1rem 21% 21%;
    box-shadow: 16px 22px 28px -12px rgba(12, 35, 64, 0.32);
  }
}
.unit-pill {
  box-shadow: 10px 14px 22px -12px rgba(12, 35, 64, 0.3);
}
</style>
