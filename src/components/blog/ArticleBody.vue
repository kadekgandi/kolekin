<script setup>
// Isi artikel (Markdown dari panel admin) -> HTML. Aman dipakai dengan v-html karena `html: false`:
// tag HTML yang ditempel penulis ditampilkan sebagai teks biasa, dan tautan javascript: ditolak.
import { computed } from 'vue'
import MarkdownIt from 'markdown-it'

const props = defineProps({ text: { type: String, required: true } })

const md = new MarkdownIt({ html: false, linkify: true, typographer: false })
md.renderer.rules.link_open = (tokens, i, options, env, self) => {
  if (/^https?:/.test(tokens[i].attrGet('href'))) {
    tokens[i].attrSet('target', '_blank')
    tokens[i].attrSet('rel', 'noopener noreferrer')
  }
  return self.renderToken(tokens, i, options)
}
const html = computed(() => md.render(props.text))
</script>

<template>
  <!-- eslint-disable-next-line vue/no-v-html -->
  <div class="article text-[17px] sm:text-lg leading-8 text-slate-800" v-html="html"></div>
</template>

<style scoped>
.article :deep(p),
.article :deep(ul),
.article :deep(ol),
.article :deep(blockquote) {
  @apply mt-5;
}
.article :deep(h1),
.article :deep(h2) {
  @apply mt-10 text-2xl font-extrabold leading-snug text-brand-espresso;
}
.article :deep(h3) {
  @apply mt-8 text-xl font-extrabold leading-snug text-brand-espresso;
}
.article :deep(strong) {
  @apply font-bold text-brand-espresso;
}
.article :deep(ul) {
  @apply list-disc space-y-2 pl-6 marker:text-brand-gold;
}
.article :deep(ol) {
  @apply list-decimal space-y-2 pl-6 marker:font-bold marker:text-brand-gold;
}
.article :deep(li > p) {
  @apply mt-0;
}
.article :deep(a) {
  @apply font-semibold text-brand-blueMid underline underline-offset-2 break-words;
}
.article :deep(blockquote) {
  @apply rounded-lg bg-brand-cream px-5 py-4 text-brand-espresso;
}
.article :deep(blockquote p) {
  @apply mt-0;
}
.article :deep(img) {
  @apply w-full rounded-lg;
}
</style>
