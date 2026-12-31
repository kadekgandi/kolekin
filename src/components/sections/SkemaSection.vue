<script setup>
// Skema Kreatif: tetesan minyak 3D di tengah, kartu kaca di atasnya.
// Tata letaknya sengaja sama di HP dan desktop; hanya ukurannya yang menyesuaikan.
import { computed } from 'vue'
import IconWhatsApp from '@/components/icons/IconWhatsApp.vue'
import dropImg from '@/assets/images/skema/tetesan.webp'
import { skema as skemaRaw } from '@/data/kolekin'
import { WA_MESSAGES, whatsappLink } from '@/data/site'
import { fmt, useCopy, useLocalized } from '@/i18n'

const skema = useLocalized(skemaRaw)
const waMessages = useLocalized(WA_MESSAGES)
const ui = useCopy()

const featured = computed(() => skema.value.items[0])
const rest = computed(() => skema.value.items.slice(1))
const waFor = (item) => whatsappLink(fmt(ui.value.skema.message, { title: item.title }))
</script>

<template>
  <section id="skema" class="skema relative overflow-hidden text-white py-14 sm:py-24">
    <div class="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
      <!-- Tetesan minyak di tengah, di belakang kartu -->
      <img
        :src="dropImg"
        alt=""
        width="1100"
        height="1500"
        loading="lazy"
        decoding="async"
        class="skema-drop pointer-events-none select-none absolute left-1/2 top-24 sm:-top-6 lg:-top-10 w-[280px] sm:w-[440px] lg:w-[500px] max-w-none h-auto"
      />

      <!-- Judul di kiri, skema utama di kanan. min-h menyisakan ruang setinggi tetesan minyak -->
      <div class="relative grid grid-cols-2 items-start min-h-[465px] sm:min-h-[555px] lg:min-h-[620px] gap-x-4 sm:gap-x-24 lg:gap-x-56">
        <div>
          <h2 class="text-[2.1rem] sm:text-6xl lg:text-7xl font-black leading-[0.98] tracking-tight">{{ skema.title }}</h2>
          <p class="mt-3 sm:mt-5 text-sm sm:text-lg leading-relaxed text-white/85">{{ skema.subtitle }}</p>
          <a :href="whatsappLink(waMessages.kolekin)" target="_blank" rel="noopener noreferrer" class="btn btn-gold mt-5 sm:mt-8">
            <IconWhatsApp class="w-4 h-4 shrink-0" />
            {{ ui.skema.consult }}
          </a>
        </div>

        <article class="glass mt-16 sm:mt-24 px-3 min-[360px]:px-4 pb-5 sm:px-7 sm:pb-7">
          <div class="photo mx-auto -mt-14 sm:-mt-20 h-28 sm:h-44">
            <img :src="featured.image" alt="" decoding="async" />
          </div>
          <h3 class="mt-1 text-lg sm:text-2xl font-extrabold leading-tight">{{ featured.title }}</h3>
          <p class="mt-2 text-[13px] sm:text-base leading-normal text-white/85">{{ featured.text }}</p>
          <a :href="waFor(featured)" target="_blank" rel="noopener noreferrer" class="btn btn-line mt-4" :aria-label="`${ui.skema.consult}: ${featured.title}`">
            <IconWhatsApp class="w-4 h-4 shrink-0" />
            {{ ui.skema.consult }}
          </a>
        </article>
      </div>

      <h3 class="relative mt-6 sm:mt-8 text-center text-xl sm:text-3xl font-extrabold tracking-tight">{{ skema.listTitle }}</h3>

      <!-- Kartu lebar: gambar bergantian kiri dan kanan -->
      <div class="relative mt-12 sm:mt-20 space-y-12 sm:space-y-16">
        <article
          v-for="(item, i) in rest"
          :key="item.title"
          class="glass flex items-center gap-2 sm:gap-8 py-5 sm:py-9"
          :class="i % 2 ? 'flex-row-reverse pl-5 pr-1 sm:pl-12 sm:pr-8' : 'pr-5 pl-1 sm:pr-12 sm:pl-8'"
        >
          <div class="photo shrink-0 w-[42%] h-36 sm:w-72 sm:h-72 self-start sm:self-center -mt-12 sm:-mt-24 sm:-mb-6">
            <img :src="item.image" alt="" loading="lazy" decoding="async" />
          </div>
          <div class="min-w-0 flex-1">
            <h4 class="text-lg sm:text-3xl font-extrabold leading-tight">{{ item.title }}</h4>
            <p class="mt-2 sm:mt-3 text-[13px] sm:text-lg leading-normal sm:leading-relaxed text-white/85">{{ item.text }}</p>
            <a :href="waFor(item)" target="_blank" rel="noopener noreferrer" class="btn btn-line mt-4 sm:mt-6" :aria-label="`${ui.skema.consult}: ${item.title}`">
              <IconWhatsApp class="w-4 h-4 shrink-0" />
              {{ ui.skema.consult }}
            </a>
          </div>
        </article>
      </div>

      <p class="relative mt-12 sm:mt-16 text-center text-sm sm:text-base text-white/85">
        {{ skema.other }}
        <a :href="whatsappLink(ui.skema.otherMessage)" target="_blank" rel="noopener noreferrer" class="font-bold text-brand-gold underline underline-offset-4 hover:text-white">{{ skema.otherCta }}</a>
      </p>
    </div>
  </section>
</template>

<style scoped>
.skema {
  background: radial-gradient(90% 700px at 50% 380px, #5c4300 0%, #3d2e00 38%, #261c00 100%);
}
.skema-drop {
  animation: skema-float 7s ease-in-out infinite;
}
@keyframes skema-float {
  0%,
  100% {
    transform: translate(-50%, 0);
  }
  50% {
    transform: translate(-50%, -12px);
  }
}
.glass {
  border: 1px solid rgba(255, 248, 225, 0.38);
  border-radius: 1.75rem;
  background: rgba(38, 28, 0, 0.58);
  -webkit-backdrop-filter: blur(14px) saturate(1.2);
  backdrop-filter: blur(14px) saturate(1.2);
}
@media (min-width: 640px) {
  .glass {
    border-radius: 2.75rem;
  }
}
.photo {
  @apply relative flex items-center justify-center;
}
/* cahaya hangat di belakang foto supaya objek gelap tetap terbaca */
.photo::before {
  content: '';
  position: absolute;
  inset: 6% 0 0;
  background: radial-gradient(closest-side, rgba(251, 182, 1, 0.3), transparent);
}
.photo img {
  @apply relative object-contain object-top;
  height: 100%;
  width: 100%;
}
.btn {
  @apply inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl px-2 min-[360px]:px-4 sm:px-6 text-sm font-bold transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white;
}
.btn-gold {
  @apply bg-brand-gold text-brand-espresso hover:bg-brand-amber;
}
.btn-line {
  @apply border border-brand-gold text-white hover:bg-brand-gold hover:text-brand-espresso;
}
@media (prefers-reduced-motion: reduce) {
  .skema-drop {
    animation: none;
    transform: translate(-50%, 0);
  }
}
</style>
