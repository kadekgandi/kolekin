<script setup>
import IconWhatsApp from '@/components/icons/IconWhatsApp.vue'
import { hero as heroRaw, images } from '@/data/bhuana'
import { WA_MESSAGES, whatsappLink } from '@/data/site'
import { useCopy, useLocalized } from '@/i18n'

const hero = useLocalized(heroRaw)
const waMessages = useLocalized(WA_MESSAGES)
const ui = useCopy()
</script>

<template>
  <section class="bhuana-hero-bg text-brand-navy relative overflow-hidden">
    <img
      :src="images.hero"
      alt=""
      aria-hidden="true"
      fetchpriority="high"
      class="pointer-events-none select-none absolute inset-0 w-full h-full object-cover object-center opacity-50 mix-blend-multiply"
    />
    <div class="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#8ac8ff]/80 via-[#a6d4ff]/35 to-[#d4e9ff]/20"></div>
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 sm:py-32 relative z-10">
      <div class="max-w-2xl">
        <h1 class="text-3xl sm:text-5xl font-black text-brand-navy leading-[1.15] sm:leading-tight sm:tracking-tight">{{ hero.title }}</h1>
        <p class="mt-4 text-lg sm:text-lg text-brand-navy/90 font-medium leading-relaxed max-w-xl">{{ hero.subtitle }}</p>
        <div class="mt-8 flex flex-wrap gap-3">
          <RouterLink
            :to="{ name: 'pt-bhuana', hash: '#unit' }"
            class="inline-flex items-center justify-center bg-brand-navy hover:bg-brand-blueMid text-white font-bold text-sm px-6 py-3 rounded shadow-md transition-colors"
          >
            {{ ui.hero.viewUnits }}
          </RouterLink>
          <a
            :href="whatsappLink(waMessages.bhuanaHero)"
            target="_blank"
            rel="noopener noreferrer"
            class="inline-flex items-center justify-center gap-2 bg-white hover:bg-brand-ice text-brand-navy font-bold text-sm px-5 py-3 rounded shadow-sm transition-colors"
          >
            <IconWhatsApp class="w-4 h-4 text-brand-blueBright shrink-0" />
            <span>{{ ui.hero.freeConsult }}</span>
          </a>
        </div>
      </div>
    </div>
  </section>
</template>
