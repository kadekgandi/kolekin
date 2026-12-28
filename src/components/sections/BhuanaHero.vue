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
  <section class="relative overflow-hidden bg-white">
    <!-- cahaya biru tipis di belakang peta -->
    <div aria-hidden="true" class="pointer-events-none absolute -right-32 top-1/2 -translate-y-1/2 w-[70rem] h-[44rem] rounded-full bg-[radial-gradient(closest-side,rgba(138,200,255,0.28),rgba(255,255,255,0))]"></div>

    <div class="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-12 sm:pt-12 sm:pb-16 lg:py-16 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
      <div class="lg:col-span-5">
        <h1 class="text-[1.75rem] sm:text-4xl lg:text-[2.4rem] xl:text-[2.75rem] font-black uppercase leading-[1.15] sm:leading-[1.15] lg:leading-[1.15] xl:leading-[1.15] [text-wrap:balance] tracking-tight text-brand-navy">
          {{ hero.title }}
        </h1>

        <p class="mt-6 text-lg leading-relaxed text-slate-600 max-w-xl">
          <RichText :text="hero.subtitle" variant="bold" />
        </p>

        <div class="mt-9 flex flex-wrap gap-3">
          <RouterLink
            :to="{ name: 'pt-bhuana', hash: '#unit' }"
            class="inline-flex items-center justify-center gap-2.5 bg-brand-navy hover:bg-brand-blueMid text-white font-bold text-sm px-6 py-3.5 rounded-lg shadow-lg shadow-brand-navy/20 transition-colors"
          >
            {{ ui.hero.viewUnits }}
            <IconArrowRight class="w-4 h-4" />
          </RouterLink>
          <a
            :href="whatsappLink(waMessages.bhuanaHero)"
            target="_blank"
            rel="noopener noreferrer"
            class="inline-flex items-center justify-center gap-2.5 bg-white hover:bg-brand-ice text-brand-blueMid border-2 border-brand-mist hover:border-brand-blueBright font-bold text-sm px-6 py-3 rounded-lg transition-colors"
          >
            <IconWhatsApp class="w-5 h-5 text-brand-blueBright shrink-0" />
            <span>{{ ui.hero.freeConsult }}</span>
          </a>
        </div>
      </div>

      <div class="lg:col-span-7">
        <HeroMap />
      </div>
    </div>
  </section>
</template>
