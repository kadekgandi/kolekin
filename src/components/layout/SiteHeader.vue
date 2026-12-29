<script setup>
import { computed, ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import IconMenu from '@/components/icons/IconMenu.vue'
import LanguageSwitch from '@/components/layout/LanguageSwitch.vue'
import { useCopy } from '@/i18n'
import { useContactModal } from '@/composables/useContactModal'
import { BRANDS } from '@/data/site'

const props = defineProps({
  /** 'kolekin' (emas/espresso) atau 'bhuana' (biru/navy) */
  variant: { type: String, default: 'kolekin' },
  /** Nama route halaman ini, dipakai untuk anchor (#tentang, dst.) */
  routeName: { type: String, required: true },
  /** [{ label, hash }] atau [{ label, to }] untuk halaman tersendiri */
  links: { type: Array, required: true },
  /** Tautan kembali ke halaman lain (khusus halaman PT Bhuana) */
  backTo: { type: Object, default: null },
})

const THEMES = {
  kolekin: {
    bar: 'bg-brand-espresso text-white shadow-md',
    mobile: 'bg-brand-espressoDark border-t border-white/10',
    brandText: 'text-white',
    nav: 'text-white/90',
    hover: 'hover:text-brand-gold',
    cta: 'bg-brand-gold hover:bg-brand-amber text-brand-espresso',
    mobileCta: 'bg-brand-gold text-brand-espresso',
    back: 'text-brand-sky hover:text-white',
    burger: 'text-white hover:bg-white/10 focus-visible:outline-white',
    mobileHover: 'hover:bg-white/10',
    focus: 'focus-visible:outline-white',
    brand: BRANDS.kolekin,
    desktopNav: 'hidden lg:flex',
    mobileOnly: 'lg:hidden',
  },
  // Putih, teks kapital, tanpa logo (sesuai desain referensi PT Bhuana)
  bhuana: {
    bar: 'bg-white text-brand-navy border-b border-slate-200 shadow-sm uppercase',
    mobile: 'bg-white border-t border-slate-200 text-brand-navy uppercase',
    brandText: 'text-brand-navy tracking-wide',
    nav: 'text-brand-navy/80 tracking-wider text-[13px]',
    hover: 'hover:text-brand-blueBright',
    cta: 'bg-brand-navy hover:bg-brand-blueMid text-white tracking-wider text-xs',
    mobileCta: 'bg-brand-navy text-white tracking-wider',
    back: 'text-brand-blueBright hover:text-brand-navy',
    burger: 'text-brand-navy hover:bg-slate-100 focus-visible:outline-brand-navy',
    mobileHover: 'hover:bg-brand-ice',
    focus: 'focus-visible:outline-brand-navy',
    brand: BRANDS.bhuana,
    desktopNav: 'hidden md:flex',
    mobileOnly: 'md:hidden',
    shortBrand: 'PT BES', // hanya teks di header; nama lengkap tetap dipakai di tempat lain
  },
}
const theme = computed(() => THEMES[props.variant])

const route = useRoute()
const ui = useCopy()
const { openContact } = useContactModal()
const menuOpen = ref(false)

// Tutup menu mobile setiap kali navigasi terjadi (pindah halaman / anchor)
watch(() => route.fullPath, () => (menuOpen.value = false))

// Klik logo saat sudah di halaman yang sama -> gulir ke atas
function onBrandClick() {
  if (route.name === props.routeName && !route.hash) {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }
}
</script>

<template>
  <header class="sticky top-0 z-40" :class="theme.bar">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="flex items-center justify-between h-16">
        <RouterLink
          :to="{ name: routeName }"
          class="flex items-center rounded focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4"
          :class="theme.focus"
          :aria-label="theme.brand"
          @click="onBrandClick"
        >
          <slot name="brand">
            <span class="text-base sm:text-xl font-extrabold tracking-tight" :class="theme.brandText">{{ theme.shortBrand || theme.brand }}</span>
          </slot>
        </RouterLink>

        <!-- Navigasi desktop -->
        <nav class="items-center gap-5 lg:gap-7 text-sm font-semibold" :class="[theme.desktopNav, theme.nav]" :aria-label="ui.header.mainNav">
          <RouterLink
            v-if="backTo"
            :to="backTo.to"
            class="inline-flex items-center gap-1 font-semibold transition-colors"
            :class="theme.back"
          >
            {{ backTo.label }}
          </RouterLink>
          <RouterLink
            v-for="link in links"
            :key="link.label"
            :to="link.to || { name: routeName, hash: link.hash }"
            class="transition-colors"
            :class="theme.hover"
          >
            {{ link.label }}
          </RouterLink>
        </nav>

        <div class="flex items-center gap-2 sm:gap-3">
          <LanguageSwitch :variant="variant" />
          <button
            type="button"
            class="hidden sm:inline-flex items-center justify-center font-bold text-sm px-4 py-2.5 rounded transition-colors shadow-sm"
            :class="theme.cta"
            @click="openContact(theme.brand)"
          >
            {{ ui.header.contact }}
          </button>
          <button
            type="button"
            class="inline-flex items-center justify-center p-2 rounded focus-visible:outline focus-visible:outline-2"
            :class="[theme.mobileOnly, theme.burger]"
            :aria-label="menuOpen ? ui.header.closeMenu : ui.header.openMenu"
            :aria-expanded="menuOpen"
            @click="menuOpen = !menuOpen"
          >
            <IconMenu class="w-6 h-6" />
          </button>
        </div>
      </div>
    </div>

    <!-- Menu mobile -->
    <div v-show="menuOpen" :class="[theme.mobileOnly, theme.mobile]">
      <div class="px-4 py-3 space-y-1 text-sm font-medium">
        <RouterLink
          v-if="backTo"
          :to="backTo.to"
          class="block px-3 py-2 rounded font-semibold"
          :class="[theme.back, theme.mobileHover]"
        >
          {{ backTo.mobileLabel || backTo.label }}
        </RouterLink>
        <RouterLink
          v-for="link in links"
          :key="link.label"
          :to="link.to || { name: routeName, hash: link.hash }"
          class="block px-3 py-2 rounded"
          :class="theme.mobileHover"
        >
          {{ link.label }}
        </RouterLink>
        <button
          type="button"
          class="mt-2 w-full font-bold py-2.5 rounded"
          :class="theme.mobileCta"
          @click="openContact(theme.brand)"
        >
          {{ ui.header.contact }}
        </button>
      </div>
    </div>
  </header>
</template>
