<script setup>
import IconWhatsApp from '@/components/icons/IconWhatsApp.vue'
import { hero as heroRaw, images } from '@/data/kolekin'
import { WA_MESSAGES, whatsappLink } from '@/data/site'
import { useCopy, useLocalized } from '@/i18n'

const hero = useLocalized(heroRaw)
const waMessages = useLocalized(WA_MESSAGES)
const ui = useCopy()
</script>

<template>
  <section data-bagian="Pembuka Kolekin" class="relative overflow-hidden min-h-[430px] sm:min-h-[470px] flex items-center">
    <img :src="images.hero" :alt="hero.imageAlt" fetchpriority="high" class="absolute inset-0 w-full h-full object-cover object-center" />
    <div class="kolekin-hero-overlay absolute inset-0"></div>
    <div class="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 w-full">
      <div class="max-w-2xl">
        <h1 class="uppercase text-3xl sm:text-5xl font-black text-brand-espresso leading-[1.15] sm:leading-tight sm:tracking-tight">{{ hero.title }}</h1>
        <p class="mt-4 text-lg sm:text-lg text-brand-espresso/90 font-medium leading-relaxed max-w-xl">{{ hero.subtitle }}</p>
        <div class="mt-8 flex flex-wrap gap-3">
          <RouterLink
            :to="{ name: 'kolekin', hash: '#skema' }"
            class="inline-flex items-center justify-center bg-brand-espresso hover:bg-brand-espressoDark text-white font-bold text-sm px-6 py-3 rounded shadow-md transition-colors"
          >
            {{ ui.hero.viewScheme }}
          </RouterLink>
          <a
            :href="whatsappLink(waMessages.kolekin)"
            target="_blank"
            rel="noopener noreferrer"
            class="inline-flex items-center justify-center gap-2 bg-white hover:bg-brand-cream text-brand-espresso font-bold text-sm px-5 py-3 rounded shadow-sm transition-colors"
          >
            <IconWhatsApp class="w-4 h-4 text-brand-gold shrink-0" />
            <span>{{ ui.hero.consult }}</span>
          </a>
        </div>
      </div>
    </div>
  </section>
</template>
