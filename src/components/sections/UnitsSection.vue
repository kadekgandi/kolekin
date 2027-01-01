<script setup>
// Unit Bisnis: kapsul tinggi berfoto dengan nama unit di tengah (terinspirasi infografis SBU).
// Bentuk kapsul sama di semua ukuran layar: 2 kolom di HP, 4 kolom mulai tablet.
import { units as unitsRaw } from '@/data/bhuana'
import { useLocalized } from '@/i18n'

const units = useLocalized(unitsRaw)
</script>

<template>
  <section id="unit" data-bagian="Unit bisnis" class="relative overflow-hidden bg-[#eef3f8] py-16 sm:py-24">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <h2 class="text-3xl sm:text-4xl font-black text-brand-navy tracking-tight uppercase">{{ units.title }}</h2>
      <p class="mt-2 text-base text-slate-600 max-w-2xl">{{ units.subtitle }}</p>

      <div class="mt-10 sm:mt-14 grid grid-cols-2 md:grid-cols-4 gap-x-4 gap-y-8 lg:gap-7">
        <article
          v-for="u in units.items"
          :key="u.name"
          class="unit-pill group bg-white text-black relative isolate overflow-hidden flex flex-col aspect-[1/2.05] max-[359px]:aspect-[1/2.7] px-3.5 pt-5 pb-10 ring-[3px] lg:ring-[5px] ring-white transition-transform duration-300 hover:-translate-y-1.5 lg:px-7 lg:pt-9 lg:pb-16"
        >
          <!-- foto latar + lapisan warna kapsul supaya teks tetap terbaca -->
          <template v-if="u.photo">
            <img :src="u.photo" alt="" loading="lazy" decoding="async" class="absolute inset-0 -z-10 w-full h-full object-cover" :style="{ objectPosition: u.photoPos }" />
            <div aria-hidden="true" class="unit-overlay absolute inset-0 -z-10 bg-white"></div>
          </template>

          <!-- nama unit, tepat di bawah tengah kapsul -->
          <h3 class="unit-name absolute inset-x-1.5 lg:inset-x-2 top-[58%] lg:top-[55%] -translate-y-1/2 text-white text-center text-[1.02rem] lg:text-[1.3rem] xl:text-[1.7rem] font-black uppercase tracking-wide leading-tight">{{ u.name }}</h3>

          <!-- deskripsi di bagian atas kapsul -->
          <div>
            <p class="text-[12.5px] leading-[1.5] lg:text-[15px] lg:leading-relaxed">{{ u.text }}</p>
            <RouterLink
              v-if="u.link"
              :to="u.link.to"
              class="mt-2 lg:mt-3 inline-block text-[12px] tracking-tighter lg:tracking-normal lg:text-sm font-extrabold underline underline-offset-4 decoration-2 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 rounded"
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
/* Nama unit: isi putih, garis tepi dan bayangan biru */
.unit-name {
  -webkit-text-stroke: 4px #1e4f87;
  paint-order: stroke fill;
  text-shadow: 0 4px 12px rgba(30, 79, 135, 0.75);
}

/* Kapsul tegak: sisi atas hampir lurus, bawah setengah lingkaran, plus bayangan diagonal */
.unit-pill {
  border-radius: 1.1rem 1.1rem 50% 50% / 1.1rem 1.1rem 21% 21%;
  box-shadow: 10px 14px 22px -12px rgba(12, 35, 64, 0.32);
}

/* warna pekat di area teks, lebih tipis di tengah agar fotonya terlihat */
.unit-overlay {
  -webkit-mask-image: linear-gradient(to bottom, rgba(0, 0, 0, 0.92) 0%, rgba(0, 0, 0, 0.85) 38%, rgba(0, 0, 0, 0.4) 54%, rgba(0, 0, 0, 0.2) 100%);
  mask-image: linear-gradient(to bottom, rgba(0, 0, 0, 0.92) 0%, rgba(0, 0, 0, 0.85) 38%, rgba(0, 0, 0, 0.4) 54%, rgba(0, 0, 0, 0.2) 100%);
}

@media (min-width: 1024px) {
  .unit-name {
    -webkit-text-stroke-width: 5px;
  }
  .unit-pill {
    box-shadow: 16px 22px 28px -12px rgba(12, 35, 64, 0.32);
  }
  .unit-overlay {
    -webkit-mask-image: linear-gradient(to bottom, rgba(0, 0, 0, 0.92) 0%, rgba(0, 0, 0, 0.85) 32%, rgba(0, 0, 0, 0.4) 50%, rgba(0, 0, 0, 0.2) 100%);
    mask-image: linear-gradient(to bottom, rgba(0, 0, 0, 0.92) 0%, rgba(0, 0, 0, 0.85) 32%, rgba(0, 0, 0, 0.4) 50%, rgba(0, 0, 0, 0.2) 100%);
  }
}
</style>
