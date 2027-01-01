<script setup>
import HeroMap from '@/components/maps/HeroMap.vue'
import IconWhatsApp from '@/components/icons/IconWhatsApp.vue'
import IconArrowRight from '@/components/icons/IconArrowRight.vue'
import RichText from '@/components/common/RichText.vue'
import { hero as heroRaw } from '@/data/bhuana'
import { WA_MESSAGES, whatsappLink } from '@/data/site'
import { useCopy, useLocalized } from '@/i18n'

const hero = useLocalized(heroRaw)
const waMessages = useLocalized(WA_MESSAGES)
const ui = useCopy()
</script>

<template>
  <!-- HP & tablet: peta di panggung biru muda, lalu panel navy berisi pesan utama.
       Desktop: dua kolom di latar putih. -->
  <section data-bagian="Pembuka PT Bhuana" class="relative overflow-hidden bg-[linear-gradient(180deg,#8ac8ff_0%,#d5ebff_60%,#eef6ff_100%)] lg:bg-none lg:bg-white">
    <!-- cahaya biru tipis di belakang peta (desktop) -->
    <div aria-hidden="true" class="hidden lg:block pointer-events-none absolute -right-32 top-1/2 -translate-y-1/2 w-[70rem] h-[44rem] rounded-full bg-[radial-gradient(closest-side,rgba(138,200,255,0.28),rgba(255,255,255,0))]"></div>

    <div class="relative max-w-7xl mx-auto lg:px-8 lg:py-16 flex flex-col-reverse lg:grid lg:grid-cols-12 lg:gap-8 lg:items-center">
      <div class="relative overflow-hidden rounded-t-[2rem] bg-brand-navy px-5 pt-8 pb-10 text-white sm:px-10 sm:py-12 lg:col-span-5 lg:overflow-visible lg:rounded-none lg:bg-transparent lg:p-0 lg:text-brand-navy">
        <div aria-hidden="true" class="lg:hidden pointer-events-none absolute inset-0 motif motif-bun-bunan text-brand-sky opacity-[0.07]"></div>

        <div class="relative">
          <h1 class="text-[clamp(1.9rem,9.2vw,3.25rem)] leading-[1.08] font-black tracking-tight [text-wrap:balance] lg:text-[2.4rem] xl:text-[2.75rem] lg:uppercase lg:leading-[1.15] xl:leading-[1.15]">
            {{ hero.title }} <span class="text-brand-sky lg:text-brand-blueBright">{{ hero.titleAccent }}</span>
          </h1>

          <p class="mt-4 lg:mt-6 text-base sm:text-lg leading-relaxed text-white/80 lg:text-slate-600 max-w-xl">
            <RichText :text="hero.subtitle" variant="hero" />
          </p>

          <div class="mt-7 lg:mt-9 grid gap-3 min-[380px]:grid-cols-2 sm:flex sm:flex-wrap">
            <RouterLink
              :to="{ name: 'pt-bhuana', hash: '#unit' }"
              class="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-lg bg-brand-sky px-2 sm:px-6 whitespace-nowrap text-[13px] min-[420px]:text-sm font-bold text-brand-navy transition-colors hover:bg-white lg:bg-brand-navy lg:text-white lg:shadow-lg lg:shadow-brand-navy/20 lg:hover:bg-brand-blueMid"
            >
              {{ ui.hero.viewUnits }}
              <IconArrowRight class="w-4 h-4 shrink-0" />
            </RouterLink>
            <a
              :href="whatsappLink(waMessages.bhuanaHero)"
              target="_blank"
              rel="noopener noreferrer"
              class="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-lg border-2 border-white/35 px-2 sm:px-6 whitespace-nowrap text-[13px] min-[420px]:text-sm font-bold text-white transition-colors hover:border-white lg:border-brand-mist lg:bg-white lg:text-brand-blueMid lg:hover:border-brand-blueBright lg:hover:bg-brand-ice"
            >
              <IconWhatsApp class="w-5 h-5 shrink-0 text-brand-sky lg:text-brand-blueBright" />
              <span>{{ ui.hero.freeConsult }}</span>
            </a>
          </div>
        </div>
      </div>

      <div class="pt-3 pb-5 sm:px-10 lg:col-span-7 lg:p-0">
        <HeroMap />
      </div>
    </div>
  </section>
</template>
