<script setup>
import SiteHeader from '@/components/layout/SiteHeader.vue'
import SiteFooter from '@/components/layout/SiteFooter.vue'
import BhuanaHero from '@/components/sections/BhuanaHero.vue'
import AboutSection from '@/components/sections/AboutSection.vue'
import ImageBanner from '@/components/sections/ImageBanner.vue'
import MisiAcronymSection from '@/components/sections/MisiAcronymSection.vue'
import FeatureStrip from '@/components/sections/FeatureStrip.vue'
import UnitsSection from '@/components/sections/UnitsSection.vue'
import TeamSection from '@/components/sections/TeamSection.vue'
import CtaStrip from '@/components/sections/CtaStrip.vue'

import { about, backTo, bannerAlt, cta, filosofi, footer, images, navLinks, pillars } from '@/data/bhuana'
import { team } from '@/data/team'
import { BRANDS, WA_MESSAGES } from '@/data/site'
import { useLocalized } from '@/i18n'

// Semua teks dipilih sesuai bahasa aktif (reaktif saat tombol ID/EN ditekan)
const c = useLocalized({ about, backTo, bannerAlt, cta, filosofi, footer, images, navLinks, pillars })
const people = useLocalized(team)
const waMessages = useLocalized(WA_MESSAGES)
</script>

<template>
  <div>
    <SiteHeader variant="bhuana" route-name="pt-bhuana" :links="c.navLinks" :back-to="c.backTo" />

    <main>
      <BhuanaHero />
      <div class="palette-bar-blue"></div>
      <AboutSection id="tentang" data-bagian="Tentang PT Bhuana" variant="bhuana" tone="blue" :title="c.about.title" :paragraphs="c.about.paragraphs" :image="c.images.about" :image-alt="c.about.imageAlt" />
      <ImageBanner :src="c.images.banner" :alt="c.bannerAlt" bg-class="bg-brand-ice" />
      <MisiAcronymSection />
      <AboutSection data-bagian="Filosofi" variant="bhuana" image-right :title="c.filosofi.title" :paragraphs="c.filosofi.paragraphs" :image="c.images.filosofi" :image-alt="c.filosofi.imageAlt" />
      <FeatureStrip :items="c.pillars" />
      <UnitsSection />
      <TeamSection variant="bhuana" :members="people" />
      <CtaStrip variant="bhuana" :title="c.cta.title" />
    </main>

    <SiteFooter
      variant="bhuana"
      :description="c.footer.description"
      :columns="c.footer.columns"
      :wa-message="waMessages.bhuanaFooter"
      :brand-name="BRANDS.bhuana"
    >
      <template #brand>
        <span class="text-xl font-black tracking-tight text-white">{{ BRANDS.bhuana }}</span>
      </template>
    </SiteFooter>
  </div>
</template>
