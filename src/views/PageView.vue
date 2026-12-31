<script setup>
// Halaman teks sederhana: kebijakan privasi & halaman tidak ditemukan (dipilih lewat meta.page)
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import SiteHeader from '@/components/layout/SiteHeader.vue'
import SiteFooter from '@/components/layout/SiteFooter.vue'
import logo from '@/assets/images/logo-kolekin.png'
import { footer, navLinks } from '@/data/kolekin'
import { pages } from '@/data/pages'
import { BRANDS, WA_MESSAGES } from '@/data/site'
import { useCopy, useLocalized } from '@/i18n'

const c = useLocalized({ footer, navLinks, pages })
const waMessages = useLocalized(WA_MESSAGES)
const ui = useCopy()
const route = useRoute()
const page = computed(() => c.value.pages[route.meta.page] ?? c.value.pages.notFound)
</script>

<template>
  <div>
    <SiteHeader variant="kolekin" route-name="kolekin" :links="c.navLinks">
      <template #brand>
        <img :src="logo" alt="Kolekin" class="h-8 sm:h-9 w-auto" />
      </template>
    </SiteHeader>

    <main class="bg-white min-h-[60vh]">
      <div class="max-w-2xl mx-auto px-4 sm:px-6 py-12 sm:py-16">
        <h1 class="text-3xl sm:text-4xl font-black tracking-tight text-brand-espresso">{{ page.title }}</h1>
        <section v-for="(s, i) in page.sections" :key="i" class="mt-8">
          <h2 v-if="s.title" class="text-xl font-extrabold text-brand-espresso">{{ s.title }}</h2>
          <p class="mt-2 text-base leading-relaxed text-slate-700">{{ s.text }}</p>
        </section>
        <RouterLink
          v-if="page.button"
          :to="{ name: 'kolekin' }"
          class="mt-8 inline-flex rounded bg-brand-gold px-6 py-3 text-sm font-bold text-brand-espresso hover:bg-brand-amber transition-colors"
        >
          {{ page.button }}
        </RouterLink>
      </div>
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
