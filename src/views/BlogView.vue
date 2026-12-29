<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import SiteHeader from '@/components/layout/SiteHeader.vue'
import SiteFooter from '@/components/layout/SiteFooter.vue'
import logo from '@/assets/images/logo-kolekin.png'
import { footer, navLinks } from '@/data/kolekin'
import { blogText, posts } from '@/data/blog'
import { BRANDS, WA_MESSAGES } from '@/data/site'
import { useCopy, useLocalized } from '@/i18n'

const c = useLocalized({ footer, navLinks, blogText, posts })
const waMessages = useLocalized(WA_MESSAGES)
const ui = useCopy()
const route = useRoute()
// Tanpa slug (atau slug tak dikenal) = daftar berita
const post = computed(() => c.value.posts.find((p) => p.slug === route.params.slug))
</script>

<template>
  <div>
    <SiteHeader variant="kolekin" route-name="kolekin" :links="c.navLinks">
      <template #brand>
        <img :src="logo" alt="Kolekin" class="h-8 sm:h-9 w-auto" />
      </template>
    </SiteHeader>

    <main class="bg-white min-h-[70vh]">
      <article v-if="post" class="max-w-2xl mx-auto px-4 sm:px-6 py-12 sm:py-16">
        <RouterLink :to="{ name: 'blog' }" class="text-sm font-semibold text-brand-espresso underline">{{ c.blogText.back }}</RouterLink>
        <h1 class="mt-6 text-3xl sm:text-4xl font-black tracking-tight text-brand-espresso">{{ post.title }}</h1>
        <div class="mt-6 h-1 w-16 bg-brand-gold"></div>
        <p v-for="(text, i) in post.paragraphs" :key="i" class="mt-5 text-base sm:text-lg leading-8 text-slate-700">{{ text }}</p>
        <a :href="post.source.url" target="_blank" rel="noopener noreferrer" class="mt-8 inline-block text-sm text-slate-600 underline">{{ post.source.label }}</a>
      </article>

      <section v-else class="max-w-4xl mx-auto px-4 sm:px-6 py-12 sm:py-16">
        <h1 class="text-3xl sm:text-4xl font-black tracking-tight text-brand-espresso">{{ c.blogText.heading }}</h1>
        <p class="mt-3 text-slate-700">{{ c.blogText.intro }}</p>
        <RouterLink
          v-for="p in c.posts"
          :key="p.slug"
          :to="{ name: 'blog', params: { slug: p.slug } }"
          class="mt-8 block border-l-4 border-brand-gold bg-brand-cream p-6 rounded-r-lg hover:bg-brand-wheat/40 transition-colors"
        >
          <h2 class="text-xl sm:text-2xl font-extrabold text-brand-espresso">{{ p.title }}</h2>
          <p class="mt-2 text-slate-700">{{ p.summary }}</p>
          <span class="mt-4 inline-block text-sm font-bold text-brand-espresso underline">{{ c.blogText.read }}</span>
        </RouterLink>
      </section>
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
