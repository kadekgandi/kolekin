<script setup>
// Blog bergaya portal berita. /blog = halaman depan (berita utama, terbaru, daftar, kategori),
// /blog/<slug> = halaman artikel. Kategori dipilih lewat ?kategori=... supaya bisa dibagikan.
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import ArticleBody from '@/components/blog/ArticleBody.vue'
import StoryRow from '@/components/blog/StoryRow.vue'
import IconFacebook from '@/components/icons/IconFacebook.vue'
import IconWhatsApp from '@/components/icons/IconWhatsApp.vue'
import SiteFooter from '@/components/layout/SiteFooter.vue'
import SiteHeader from '@/components/layout/SiteHeader.vue'
import logo from '@/assets/images/logo-kolekin.png'
import { useToast } from '@/composables/useToast'
import { blogText, categories, posts } from '@/data/blog'
import { footer, navLinks } from '@/data/kolekin'
import { BRANDS, WA_MESSAGES, whatsappLink } from '@/data/site'
import { fmt, locale, useCopy, useLocalized } from '@/i18n'

const c = useLocalized({ footer, navLinks, blogText, categories, posts })
const waMessages = useLocalized(WA_MESSAGES)
const ui = useCopy()
const route = useRoute()
const { showToast } = useToast()

const t = computed(() => c.value.blogText)
const post = computed(() => c.value.posts.find((p) => p.slug === route.params.slug))
const category = computed(() => (route.query.kategori in c.value.categories ? route.query.kategori : null))
const activeTab = computed(() => post.value?.category ?? category.value)

const list = computed(() => c.value.posts.filter((p) => !category.value || p.category === category.value))
const headline = computed(() => list.value[0])
const rest = computed(() => list.value.slice(1))
const latest = computed(() => c.value.posts.filter((p) => p.slug !== (post.value ?? headline.value)?.slug).slice(0, 5))
// Artikel sekategori lebih dulu, lalu yang lain
const related = computed(() =>
  c.value.posts
    .filter((p) => p.slug !== post.value?.slug)
    .sort((a, b) => (b.category === post.value?.category) - (a.category === post.value?.category))
    .slice(0, 3),
)

const dateOf = (p) =>
  new Date(`${p.date}T00:00:00`).toLocaleDateString(locale.value === 'en' ? 'en-GB' : 'id-ID', { day: 'numeric', month: 'long', year: 'numeric' })
const minutes = computed(() => fmt(t.value.minutes, { n: Math.max(1, Math.round((post.value?.body.split(/\s+/).length ?? 0) / 200)) }))

const pageUrl = () => window.location.origin + route.path
const shareWa = computed(() => post.value && `https://wa.me/?text=${encodeURIComponent(`${post.value.title}\n${pageUrl()}`)}`)
const shareFb = computed(() => post.value && `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(pageUrl())}`)
async function copyLink() {
  try {
    await navigator.clipboard.writeText(pageUrl())
    showToast(t.value.copied)
  } catch {
    window.prompt(t.value.copy, pageUrl())
  }
}
</script>

<template>
  <div>
    <SiteHeader variant="kolekin" route-name="kolekin" :links="c.navLinks">
      <template #brand>
        <img :src="logo" alt="Kolekin" class="h-8 sm:h-9 w-auto" />
      </template>
    </SiteHeader>

    <main class="bg-white min-h-[70vh]">
      <!-- Kepala portal + kategori -->
      <div class="border-b border-slate-200">
        <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 sm:pt-8">
          <component :is="post ? 'p' : 'h1'" class="text-3xl sm:text-4xl font-black tracking-tight text-brand-espresso">
            <RouterLink data-lacak="Judul blog: Ke halaman depan" :to="{ name: 'blog', params: { slug: '' } }">{{ t.heading }}</RouterLink>
          </component>
          <p v-if="!post" class="mt-1.5 text-[15px] text-slate-600">{{ t.intro }}</p>
          <nav data-bagian="Kategori blog" class="mt-4 flex gap-6 overflow-x-auto" :aria-label="t.categoriesLabel">
            <RouterLink
              v-for="tab in [{ id: null, label: t.all }, ...Object.entries(c.categories).map(([id, label]) => ({ id, label }))]"
              :key="tab.label"
              :to="{ name: 'blog', params: { slug: '' }, query: tab.id ? { kategori: tab.id } : {} }"
              class="shrink-0 border-b-[3px] pb-3 pt-1 text-[15px] font-bold transition-colors"
              :class="activeTab === tab.id ? 'border-brand-gold text-brand-espresso' : 'border-transparent text-slate-500 hover:text-brand-espresso'"
              :aria-current="activeTab === tab.id ? 'page' : undefined"
            >
              {{ tab.label }}
            </RouterLink>
          </nav>
        </div>
      </div>

      <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 grid grid-cols-1 lg:grid-cols-12 gap-10">
        <!-- ========== Artikel ========== -->
        <article v-if="post" data-bagian="Isi artikel" class="lg:col-span-8">
          <p class="text-sm font-bold text-[#8a6100]">{{ c.categories[post.category] }}</p>
          <h1 class="mt-2 text-3xl sm:text-[2.6rem] font-black leading-[1.15] tracking-tight text-brand-espresso [text-wrap:balance]">{{ post.title }}</h1>
          <p class="mt-4 text-lg sm:text-xl leading-relaxed text-slate-600">{{ post.summary }}</p>

          <div class="mt-6 flex flex-wrap items-center justify-between gap-4 border-y border-slate-200 py-3">
            <p class="text-sm text-slate-600">
              <strong class="text-brand-espresso">{{ t.author }}</strong><br />
              <time :datetime="post.date">{{ dateOf(post) }}</time>, {{ minutes }}
            </p>
            <div class="flex items-center gap-2">
              <a :href="shareWa" target="_blank" rel="noopener noreferrer" class="share" :aria-label="`${t.share}: WhatsApp`"><IconWhatsApp class="w-5 h-5" /></a>
              <a :href="shareFb" target="_blank" rel="noopener noreferrer" class="share" :aria-label="`${t.share}: Facebook`"><IconFacebook class="w-5 h-5" /></a>
              <button type="button" class="share" data-lacak="Bagikan: Salin tautan" :aria-label="t.copy" :title="t.copy" @click="copyLink">
                <svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" viewBox="0 0 24 24" aria-hidden="true"><path d="M10 13a5 5 0 0 0 7.5.5l3-3a5 5 0 0 0-7-7l-1.7 1.7M14 11a5 5 0 0 0-7.500-.5l-3 3a5 5 0 0 0 7 7l1.700-1.700" /></svg>
              </button>
            </div>
          </div>

          <figure class="mt-6">
            <img :src="post.image" :alt="post.imageAlt" width="1200" height="675" fetchpriority="high" class="w-full aspect-video rounded-lg object-cover" />
            <figcaption class="mt-2 text-sm text-slate-500">{{ post.imageAlt }}</figcaption>
          </figure>

          <ArticleBody :data-artikel="post.slug" :text="post.body" class="mt-2" />

          <p v-if="post.source" class="mt-8 text-sm text-slate-600">
            {{ t.source }}: <a :data-lacak="`Sumber: ${post.source.label}`" :href="post.source.url" target="_blank" rel="noopener noreferrer" class="font-semibold underline underline-offset-2 hover:text-brand-espresso">{{ post.source.label }}</a>
          </p>

          <section data-bagian="Baca juga" class="mt-12 border-t-4 border-brand-gold pt-5">
            <h2 class="text-xl font-black text-brand-espresso">{{ t.readAlso }}</h2>
            <div class="mt-5 space-y-6">
              <StoryRow v-for="p in related" :key="p.slug" :post="p" :category="c.categories[p.category]" :date="dateOf(p)" />
            </div>
          </section>
        </article>

        <!-- ========== Halaman depan ========== -->
        <div v-else class="lg:col-span-8">
          <RouterLink v-if="headline" data-bagian="Berita utama" :to="{ name: 'blog', params: { slug: headline.slug } }" class="group block">
            <img :src="headline.image" alt="" width="1200" height="675" fetchpriority="high" class="w-full aspect-video rounded-lg object-cover" />
            <p class="mt-4 text-sm font-bold text-[#8a6100]">{{ c.categories[headline.category] }}</p>
            <h2 class="mt-1 text-2xl sm:text-4xl font-black leading-tight tracking-tight text-brand-espresso group-hover:underline decoration-brand-gold decoration-[3px] underline-offset-4 [text-wrap:balance]">{{ headline.title }}</h2>
            <p class="mt-3 text-base sm:text-lg leading-relaxed text-slate-600">{{ headline.summary }}</p>
            <p class="mt-2 text-sm text-slate-500">{{ dateOf(headline) }}</p>
          </RouterLink>
          <p v-else class="text-slate-600">{{ t.empty }}</p>

          <section v-if="rest.length" data-bagian="Daftar berita" class="mt-10 border-t-4 border-brand-gold pt-5">
            <h2 class="text-xl font-black text-brand-espresso">{{ t.more }}</h2>
            <div class="mt-5 divide-y divide-slate-200">
              <StoryRow v-for="p in rest" :key="p.slug" class="py-5 first:pt-0" :post="p" :category="c.categories[p.category]" :date="dateOf(p)" summary />
            </div>
          </section>
        </div>

        <!-- ========== Kolom samping ========== -->
        <aside class="lg:col-span-4">
          <div class="lg:sticky lg:top-24 space-y-8">
            <!-- di halaman depan versi HP daftar ini sudah tampil di atas -->
            <section data-bagian="Berita terbaru" :class="{ 'hidden lg:block': !post }">
              <h2 class="border-t-4 border-brand-espresso pt-4 text-xl font-black text-brand-espresso">{{ t.latest }}</h2>
              <ul class="mt-3 divide-y divide-slate-200">
                <li v-for="p in latest" :key="p.slug" class="py-4">
                  <RouterLink :to="{ name: 'blog', params: { slug: p.slug } }" class="group block">
                    <h3 class="text-base font-bold leading-snug text-brand-espresso group-hover:underline decoration-brand-gold decoration-2 underline-offset-4">{{ p.title }}</h3>
                    <p class="mt-1 text-xs text-slate-500">{{ c.categories[p.category] }}, {{ dateOf(p) }}</p>
                  </RouterLink>
                </li>
              </ul>
            </section>

            <section data-bagian="Ajakan di blog" class="rounded-lg bg-brand-espresso p-6 text-white">
              <h2 class="text-xl font-extrabold">{{ t.ctaTitle }}</h2>
              <p class="mt-2 text-[15px] leading-relaxed text-white/85">{{ t.ctaText }}</p>
              <a :href="whatsappLink(waMessages.kolekin)" target="_blank" rel="noopener noreferrer" class="mt-5 inline-flex min-h-[44px] items-center gap-2 rounded bg-brand-gold px-5 text-sm font-bold text-brand-espresso transition-colors hover:bg-brand-amber">
                <IconWhatsApp class="w-4 h-4" />
                {{ ui.skema.consultGeneral }}
              </a>
            </section>
          </div>
        </aside>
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

<style scoped>
.share {
  @apply inline-flex h-11 w-11 items-center justify-center rounded-full bg-brand-cream text-brand-espresso transition-colors hover:bg-brand-gold;
}
</style>
