<script setup>
import { computed, nextTick, onBeforeUnmount, ref, watch } from 'vue'
import IconClose from '@/components/icons/IconClose.vue'
import { useFocusTrap } from '@/composables/useFocusTrap'
import { fmt, useCopy } from '@/i18n'
import { track } from '@/analytics'

const props = defineProps({
  /** Langkah yang dibuka (null = tertutup) */
  step: { type: Object, default: null },
  index: { type: Number, default: 0 },
  total: { type: Number, default: 0 },
  /** Daftar skema (dipakai langkah "Pilih Skema") */
  schemes: { type: Array, default: () => [] },
  waHref: { type: String, default: '#' },
})
const emit = defineEmits(['close', 'go'])

const ui = useCopy()
const open = computed(() => !!props.step)
const closeBtn = ref(null)
const panel = ref(null)
useFocusTrap(panel)
let lastFocus = null

const hasPrev = computed(() => props.index > 0)
const hasNext = computed(() => props.index < props.total - 1)

const draft = ref('')

// Kirim: buka WhatsApp dengan teks yang diketik (kosong = pesan bawaan)
function send() {
  const text = draft.value.trim()
  const url = text ? `${props.waHref.split('?')[0]}?text=${encodeURIComponent(text)}` : props.waHref
  track('WhatsApp: Chat cara kerja', { bagian: 'Detail langkah', langkah: props.index + 1 }) // tanpa isi pesan
  window.open(url, '_blank', 'noopener,noreferrer')
  draft.value = ''
}

function onKeydown(e) {
  if (e.key === 'Escape') emit('close')
  else if (e.target?.tagName === 'INPUT') return
  else if (e.key === 'ArrowRight' && hasNext.value) emit('go', props.index + 1)
  else if (e.key === 'ArrowLeft' && hasPrev.value) emit('go', props.index - 1)
}

watch(open, async (isOpen) => {
  if (isOpen) {
    lastFocus = document.activeElement
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKeydown)
    await nextTick()
    closeBtn.value?.focus()
  } else {
    document.body.style.overflow = ''
    window.removeEventListener('keydown', onKeydown)
    lastFocus?.focus?.()
  }
})

onBeforeUnmount(() => {
  document.body.style.overflow = ''
  window.removeEventListener('keydown', onKeydown)
})
</script>

<template>
  <Teleport to="body">
    <Transition name="fade">
      <div
        v-if="step"
        class="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 modal-backdrop p-4"
        @click.self="emit('close')"
      >
        <div
          ref="panel"
          class="bg-white rounded-3xl shadow-2xl w-full max-w-md h-[min(640px,90vh)] flex flex-col overflow-hidden"
          role="dialog"
          data-bagian="Detail langkah"
          aria-modal="true"
          aria-labelledby="ck-modal-title"
        >
          <!-- Kepala chat -->
          <div class="shrink-0 px-5 py-4 flex items-center gap-3 border-b border-slate-100">
            <img src="/favicon-192.png" alt="" class="w-11 h-11 rounded-full ring-2 ring-brand-gold/50" />
            <div class="min-w-0 flex-1">
              <h3 id="ck-modal-title" class="font-extrabold text-brand-espresso leading-tight">{{ step.title }}</h3>
              <p class="text-xs text-slate-500 mt-0.5">{{ ui.caraKerja.online }} · {{ fmt(ui.caraKerja.stepOf, { n: index + 1, total }) }}</p>
            </div>
            <button
              ref="closeBtn"
              type="button"
              class="shrink-0 p-2 rounded-full text-slate-400 hover:bg-slate-100 hover:text-brand-espresso transition-colors"
              :aria-label="ui.caraKerja.close"
              @click="emit('close')"
            >
              <IconClose class="w-5 h-5" />
            </button>
          </div>

          <!-- Percakapan (di-remount per langkah agar kembali ke atas) -->
          <div :key="index" class="flex-1 overflow-y-auto bg-brand-cream/50 px-4 py-5 space-y-3 text-sm leading-relaxed">
            <p class="ml-auto w-fit max-w-[82%] rounded-2xl rounded-br-md bg-brand-gold text-brand-espresso font-medium px-4 py-3 shadow-sm">
              {{ step.ask }}
            </p>

            <div class="flex items-end gap-2">
              <img src="/favicon-192.png" alt="" class="w-8 h-8 rounded-full shrink-0" />
              <p class="max-w-[82%] rounded-2xl rounded-bl-md bg-white text-slate-700 px-4 py-3 shadow-sm">{{ step.intro }}</p>
            </div>

            <ul v-if="step.points.length" class="space-y-2 pl-10">
              <li v-for="(pt, i) in step.points" :key="i" class="w-fit max-w-[92%] rounded-2xl rounded-tl-md bg-white text-slate-700 px-4 py-2.5 shadow-sm">
                {{ pt }}
              </li>
            </ul>

            <!-- Langkah 2: daftar skema -->
            <div v-if="step.schemes" class="pl-10">
              <h4 class="sr-only">{{ ui.caraKerja.schemesTitle }}</h4>
              <ol class="space-y-2">
                <li v-for="(sc, i) in schemes" :key="sc.title" class="rounded-2xl rounded-tl-md bg-white px-4 py-3 shadow-sm">
                  <p class="font-bold text-brand-espresso">{{ i + 1 }}. {{ sc.title }}</p>
                  <p class="mt-0.5 text-slate-600">{{ sc.text }}</p>
                </li>
              </ol>
            </div>
          </div>

          <!-- Navigasi langkah + kolom pesan -->
          <div class="shrink-0 border-t border-slate-100 px-4 pt-2 pb-4">
            <div class="flex items-center justify-center gap-1 text-brand-espresso">
              <button type="button" class="nav-btn" :aria-label="ui.caraKerja.prev" :title="ui.caraKerja.prev" :disabled="!hasPrev" @click="emit('go', index - 1)">
                <svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7" /></svg>
              </button>
              <span class="flex gap-1.5 px-2" aria-hidden="true">
                <span v-for="n in total" :key="n" class="h-1.5 rounded-full transition-all" :class="n - 1 === index ? 'w-5 bg-brand-gold' : 'w-1.5 bg-brand-wheat'"></span>
              </span>
              <button type="button" class="nav-btn" :aria-label="ui.caraKerja.next" :title="ui.caraKerja.next" :disabled="!hasNext" @click="emit('go', index + 1)">
                <svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7" /></svg>
              </button>
            </div>
            <form class="mt-1 flex items-center gap-2 rounded-full border border-slate-200 bg-white p-1.5 pl-4 shadow-sm focus-within:border-brand-gold" @submit.prevent="send">
              <input v-model="draft" type="text" :placeholder="ui.caraKerja.inputPh" :aria-label="ui.caraKerja.inputPh" class="min-w-0 flex-1 bg-transparent text-base sm:text-sm focus:outline-none" />
              <button type="submit" class="shrink-0 rounded-full bg-brand-gold hover:bg-brand-amber text-brand-espresso text-sm font-bold px-5 py-2 transition-colors" :aria-label="ui.caraKerja.whatsapp">
                {{ ui.caraKerja.send }}
              </button>
            </form>
          </div>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<style scoped>
.nav-btn {
  @apply inline-flex h-11 w-11 items-center justify-center rounded-full transition-colors hover:bg-brand-cream disabled:opacity-30 disabled:hover:bg-transparent;
}
</style>
