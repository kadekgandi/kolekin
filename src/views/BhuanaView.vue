<script setup>
import SiteHeader from '@/components/layout/SiteHeader.vue'
import SiteFooter from '@/components/layout/SiteFooter.vue'
import BhuanaHero from '@/components/sections/BhuanaHero.vue'
import AboutSection from '@/components/sections/AboutSection.vue'
import ImageBanner from '@/components/sections/ImageBanner.vue'
import VisiMisiSection from '@/components/sections/VisiMisiSection.vue'
import FeatureStrip from '@/components/sections/FeatureStrip.vue'
import UnitsSection from '@/components/sections/UnitsSection.vue'
import TeamSection from '@/components/sections/TeamSection.vue'
import CtaStrip from '@/components/sections/CtaStrip.vue'

import { about, bannerAlt, cta, filosofi, footer, images, navLinks, pillars } from '@/data/bhuana'
import { misiBhuana, visiLines } from '@/data/visiMisi'
import { team } from '@/data/team'
import { BRANDS, WA_MESSAGES } from '@/data/site'

const backTo = { label: '← Kolekin', mobileLabel: '← Kembali ke Kolekin', to: { name: 'kolekin' } }
</script>

<template>
  <div>
    <SiteHeader variant="bhuana" route-name="pt-bhuana" :links="navLinks" :back-to="backTo" />

    <main>
      <BhuanaHero />
      <div class="palette-bar-blue"></div>
      <AboutSection id="tentang" variant="bhuana" :title="about.title" :paragraphs="about.paragraphs" :image="images.about" :image-alt="about.imageAlt" />
      <ImageBanner :src="images.banner" :alt="bannerAlt" bg-class="bg-brand-ice" />
      <VisiMisiSection variant="bhuana" :lines="visiLines" :bands="misiBhuana" />
      <AboutSection variant="bhuana" image-right :title="filosofi.title" :paragraphs="filosofi.paragraphs" :image="images.filosofi" :image-alt="filosofi.imageAlt" />
      <FeatureStrip :items="pillars" />
      <UnitsSection />
      <TeamSection variant="bhuana" :members="team" />
      <CtaStrip variant="bhuana" :title="cta.title" />
    </main>

    <SiteFooter
      variant="bhuana"
      :description="footer.description"
      :columns="footer.columns"
      :wa-message="WA_MESSAGES.bhuanaFooter"
      :brand-name="BRANDS.bhuana"
    >
      <template #brand>
        <span class="text-xl font-black tracking-tight text-white">{{ BRANDS.bhuana }}</span>
      </template>
    </SiteFooter>
  </div>
</template>
