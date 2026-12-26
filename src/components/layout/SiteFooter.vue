<script setup>
import { computed } from 'vue'
import IconWhatsApp from '@/components/icons/IconWhatsApp.vue'
import IconInstagram from '@/components/icons/IconInstagram.vue'
import IconFacebook from '@/components/icons/IconFacebook.vue'
import IconTikTok from '@/components/icons/IconTikTok.vue'
import IconMail from '@/components/icons/IconMail.vue'
import IconPin from '@/components/icons/IconPin.vue'
import { useContactModal } from '@/composables/useContactModal'
import { BRANDS, LOCATION, SITE_TEXT, WHATSAPP_DISPLAY, whatsappLink } from '@/data/site'
import { useCopy, useLocalized } from '@/i18n'

const props = defineProps({
  variant: { type: String, default: 'kolekin' },
  description: { type: String, required: true },
  /** [{ title, links: [{ label, to }] }] — dua kolom tautan */
  columns: { type: Array, required: true },
  /** Pesan awal WhatsApp (sudah sesuai bahasa) */
  waMessage: { type: String, required: true },
  /** Nama merek di baris hak cipta */
  brandName: { type: String, required: true },
  /** Teks setelah nama merek, mis. ", unit bisnis PT Bhuana Enviro Solusi" */
  brandSuffix: { type: String, default: '' },
})

const THEMES = {
  kolekin: {
    bar: 'bg-brand-espressoDark',
    hover: 'hover:text-brand-gold',
    iconHover: 'hover:bg-brand-gold hover:text-brand-espresso',
    groupHover: 'group-hover:bg-brand-gold group-hover:text-brand-espresso',
    groupText: 'group-hover:text-brand-gold',
    contactBrand: BRANDS.kolekin,
  },
  bhuana: {
    bar: 'bg-brand-navyDeep',
    hover: 'hover:text-brand-sky',
    iconHover: 'hover:bg-brand-sky hover:text-brand-navy',
    groupHover: 'group-hover:bg-brand-sky group-hover:text-brand-navy',
    groupText: 'group-hover:text-brand-sky',
    contactBrand: BRANDS.bhuana,
  },
}
const theme = computed(() => THEMES[props.variant])
const year = new Date().getFullYear()

const { openContact } = useContactModal()
const ui = useCopy()
const site = useLocalized(SITE_TEXT)

// TODO: ganti dengan tautan akun resmi (href) begitu tersedia.
// Sekarang tombol-tombol ini membuka modal kontak, sama seperti draft awal.
const socials = [
  { label: 'Instagram', icon: IconInstagram },
  { label: 'Facebook', icon: IconFacebook },
  { label: 'TikTok', icon: IconTikTok },
]
</script>

<template>
  <footer class="text-white" :class="theme.bar">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
        <!-- Kolom merek -->
        <div class="lg:col-span-4">
          <slot name="brand" />
          <p class="mt-4 text-sm text-white/70 leading-relaxed max-w-xs">{{ description }}</p>
          <div class="mt-6 flex items-center gap-3">
            <button
              v-for="s in socials"
              :key="s.label"
              type="button"
              :aria-label="`${s.label} ${brandName}`"
              class="w-10 h-10 rounded-full bg-white/10 text-white/80 flex items-center justify-center transition-colors"
              :class="theme.iconHover"
              @click="openContact(theme.contactBrand)"
            >
              <component :is="s.icon" class="w-4 h-4" />
            </button>
          </div>
        </div>

        <!-- Dua kolom tautan -->
        <div
          v-for="(col, i) in columns"
          :key="col.title"
          :class="i === 0 ? 'lg:col-span-2' : 'lg:col-span-3'"
        >
          <h3 class="text-xs font-bold uppercase tracking-[0.18em] text-white">{{ col.title }}</h3>
          <ul class="mt-5 space-y-3 text-sm text-white/75">
            <li v-for="link in col.links" :key="link.label">
              <RouterLink :to="link.to" class="transition-colors" :class="theme.hover">
                {{ link.label }}
              </RouterLink>
            </li>
          </ul>
        </div>

        <!-- Kolom kontak -->
        <div class="lg:col-span-3">
          <h3 class="text-xs font-bold uppercase tracking-[0.18em] text-white">{{ ui.footer.contactTitle }}</h3>
          <ul class="mt-5 space-y-4">
            <li>
              <a :href="whatsappLink(waMessage)" target="_blank" rel="noopener noreferrer" class="flex items-start gap-3 group">
                <span class="shrink-0 w-9 h-9 rounded-full bg-white/10 text-white/85 flex items-center justify-center transition-colors" :class="theme.groupHover">
                  <IconWhatsApp class="w-4 h-4" />
                </span>
                <div>
                  <p class="text-[11px] font-semibold uppercase tracking-wider text-white/45">{{ ui.footer.whatsapp }}</p>
                  <p class="text-sm font-medium text-white transition-colors" :class="theme.groupText">{{ WHATSAPP_DISPLAY }}</p>
                </div>
              </a>
            </li>
            <li>
              <button type="button" class="flex items-start gap-3 group text-left" @click="openContact(theme.contactBrand)">
                <span class="shrink-0 w-9 h-9 rounded-full bg-white/10 text-white/85 flex items-center justify-center transition-colors" :class="theme.groupHover">
                  <IconMail class="w-4 h-4" />
                </span>
                <div>
                  <p class="text-[11px] font-semibold uppercase tracking-wider text-white/45">{{ ui.footer.email }}</p>
                  <p class="text-sm font-medium text-white transition-colors" :class="theme.groupText">{{ site.email }}</p>
                </div>
              </button>
            </li>
            <li class="flex items-start gap-3">
              <span class="shrink-0 w-9 h-9 rounded-full bg-white/10 text-white/85 flex items-center justify-center">
                <IconPin class="w-4 h-4" />
              </span>
              <div>
                <p class="text-[11px] font-semibold uppercase tracking-wider text-white/45">{{ ui.footer.location }}</p>
                <p class="text-sm font-medium text-white">{{ LOCATION }}</p>
              </div>
            </li>
          </ul>
        </div>
      </div>
    </div>

    <!-- Baris hak cipta -->
    <div class="border-t border-white/10">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-white/55">
        <p>
          &copy; {{ year }} <strong class="text-white/85 font-semibold">{{ brandName }}</strong>{{ brandSuffix }}. All Rights Reserved.
        </p>
        <div class="flex items-center gap-5">
          <!-- TODO: arahkan ke halaman Syarat & Ketentuan / Kebijakan Privasi saat sudah ada -->
          <button type="button" class="hover:text-white transition-colors" @click="openContact(theme.contactBrand)">{{ ui.footer.terms }}</button>
          <button type="button" class="hover:text-white transition-colors" @click="openContact(theme.contactBrand)">{{ ui.footer.privacy }}</button>
        </div>
      </div>
    </div>
  </footer>
</template>
