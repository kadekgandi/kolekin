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
import { useCopy, useLocalized } from '@/i18n'

// Semua teks dipilih sesuai bahasa aktif (reaktif saat tombol ID/EN ditekan)
const c = useLocalized({ about, bannerAlt, cta, features, footer, images, navLinks })
const visiMisi = useLocalized({ visiLines, misiKolekin })
const people = useLocalized(team)
const waMessages = useLocalized(WA_MESSAGES)
const ui = useCopy()
</script>

<template>
  <div>
    <SiteHeader variant="kolekin" route-name="kolekin" :links="c.navLinks">
      <template #brand>
        <img :src="logo" alt="Kolekin" class="h-8 sm:h-9 w-auto" />
      </template>
    </SiteHeader>

    <main>
      <KolekinHero />
      <FeatureStrip :items="c.features" />
      <AboutSection id="tentang" variant="kolekin" cover v-bind="c.about" />
      <ImageBanner :src="c.images.banner" :alt="c.bannerAlt" bg-class="bg-brand-espressoDark" />
      <VisiMisiSection :lines="visiMisi.visiLines" :bands="visiMisi.misiKolekin" />
      <SkemaSection />
      <PeluangSection />
      <TeamSection variant="kolekin" :members="people" />
      <CtaStrip variant="kolekin" :title="c.cta.title" />
      <div class="palette-bar"></div>
      <ParentCompanySection />
    </main>

    <SiteFooter
      variant="kolekin"
      :description="c.footer.description"
      :columns="c.footer.columns"
      :wa-message="waMessages.kolekin"
      :brand-name="BRANDS.kolekin"
      :brand-suffix="ui.footer.kolekinSuffix"
    >
      <template #brand>
        <img :src="logo" alt="Kolekin" class="h-9 w-auto" />
      </template>
    </SiteFooter>
  </div>
</template>
