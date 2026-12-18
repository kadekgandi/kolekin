<script setup>
import SiteHeader from '@/components/layout/SiteHeader.vue'
import SiteFooter from '@/components/layout/SiteFooter.vue'
import KolekinHero from '@/components/sections/KolekinHero.vue'
import FeatureStrip from '@/components/sections/FeatureStrip.vue'
import AboutSection from '@/components/sections/AboutSection.vue'
import ImageBanner from '@/components/sections/ImageBanner.vue'
import VisiMisiSection from '@/components/sections/VisiMisiSection.vue'
import SkemaSection from '@/components/sections/SkemaSection.vue'
import PeluangSection from '@/components/sections/PeluangSection.vue'
import TeamSection from '@/components/sections/TeamSection.vue'
import CtaStrip from '@/components/sections/CtaStrip.vue'
import ParentCompanySection from '@/components/sections/ParentCompanySection.vue'

import logo from '@/assets/images/logo-kolekin.png'
import { about, bannerAlt, cta, features, footer, images, navLinks } from '@/data/kolekin'
import { misiKolekin, visiLines } from '@/data/visiMisi'
import { team } from '@/data/team'
import { BRANDS, WA_MESSAGES } from '@/data/site'
</script>

<template>
  <div>
    <SiteHeader variant="kolekin" route-name="kolekin" :links="navLinks">
      <template #brand>
        <img :src="logo" alt="Kolekin" class="h-8 sm:h-9 w-auto" />
      </template>
    </SiteHeader>

    <main>
      <KolekinHero />
      <FeatureStrip :items="features" />
      <AboutSection id="tentang" variant="kolekin" cover v-bind="about" />
      <ImageBanner :src="images.banner" :alt="bannerAlt" bg-class="bg-brand-espressoDark" />
      <VisiMisiSection variant="kolekin" :lines="visiLines" :bands="misiKolekin" />
      <SkemaSection />
      <PeluangSection />
      <TeamSection variant="kolekin" :members="team" />
      <CtaStrip variant="kolekin" :title="cta.title" />
      <div class="palette-bar"></div>
      <ParentCompanySection />
    </main>

    <SiteFooter
      variant="kolekin"
      :description="footer.description"
      :columns="footer.columns"
      :wa-message="WA_MESSAGES.kolekin"
      :brand-name="BRANDS.kolekin"
      brand-suffix=", unit bisnis PT Bhuana Enviro Solusi"
    >
      <template #brand>
        <img :src="logo" alt="Kolekin" class="h-9 w-auto" />
      </template>
    </SiteFooter>
  </div>
</template>
