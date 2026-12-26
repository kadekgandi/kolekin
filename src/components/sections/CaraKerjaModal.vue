<script setup>
import { computed, nextTick, onBeforeUnmount, ref, watch } from 'vue'
import IconClose from '@/components/icons/IconClose.vue'
import IconWhatsApp from '@/components/icons/IconWhatsApp.vue'
import { fmt, useCopy } from '@/i18n'

const props = defineProps({
  /** Langkah yang dibuka (null = tertutup) */
  step: { type: Object, default: null },
  index: { type: Number, default: 0 },
  total: { type: Number, default: 0 },
  /** Daftar 6 skema (dipakai langkah "Kesepakatan Skema") */
  schemes: { type: Array, default: () => [] },
  waHref: { type: String, default: '#' },
})
const emit = defineEmits(['close', 'go'])

const ui = useCopy()
const open = computed(() => !!props.step)
const closeBtn = ref(null)
let lastFocus = null

const hasPrev = computed(() => props.index > 0)
const hasNext = computed(() => props.index < props.total - 1)

function onKeydown(e) {
  if (e.key === 'Escape') emit('close')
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
          class="bg-white rounded-2xl shadow-2xl w-full max-w-2xl max-h-[90vh] flex flex-col overflow-hidden"
          role="dialog"
          aria-modal="true"
          aria-labelledby="ck-modal-title"
        >
          <!-- Kepala -->
          <div class="shrink-0 bg-brand-espresso text-white px-5 sm:px-6 py-4 flex items-center gap-4">
            <span class="shrink-0 w-12 h-12 rounded-full bg-brand-gold text-brand-espresso text-2xl font-black flex items-center justify-center" aria-hidden="true">{{ index + 1 }}</span>
            <div class="min-w-0 flex-1">
              <h3 id="ck-modal-title" class="text-xl sm:text-2xl font-extrabold leading-tight">{{ step.title }}</h3>
              <p class="text-xs text-white/70 mt-0.5">{{ fmt(ui.caraKerja.stepOf, { n: index + 1, total }) }}</p>
            </div>
            <button
              ref="closeBtn"
              type="button"
              class="shrink-0 p-2 rounded-full hover:bg-white/15 transition-colors"
              :aria-label="ui.caraKerja.close"
              @click="emit('close')"
            >
              <IconClose class="w-5 h-5" />
            </button>
          </div>

          <!-- Isi (scroll bila panjang; di-remount per langkah agar kembali ke atas) -->
          <div :key="index" class="flex-1 overflow-y-auto px-5 sm:px-6 py-6">
            <p class="text-base sm:text-lg text-slate-700 leading-relaxed">{{ step.intro }}</p>

            <ul v-if="step.points.length" class="mt-5 space-y-3">
              <li v-for="(pt, i) in step.points" :key="i" class="flex items-start gap-3 text-base text-slate-700 leading-relaxed">
                <span class="mt-1 shrink-0 w-5 h-5 rounded-full bg-brand-gold/30 text-brand-espresso flex items-center justify-center" aria-hidden="true">
                  <svg class="w-3 h-3" fill="none" stroke="currentColor" stroke-width="3.5" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M5 13l4 4L19 7" /></svg>
                </span>
                <span>{{ pt }}</span>
              </li>
            </ul>

            <!-- Langkah 4: enam skema -->
            <div v-if="step.schemes" class="mt-5">
              <h4 class="sr-only">{{ ui.caraKerja.schemesTitle }}</h4>
              <ol class="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <li v-for="(sc, i) in schemes" :key="sc.title" class="flex gap-3 rounded-xl border border-brand-wheat/50 bg-brand-cream/60 p-4">
                  <span class="shrink-0 w-9 h-9 rounded-full bg-brand-gold/30 text-brand-espresso flex items-center justify-center">
                    <svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="2.2" viewBox="0 0 24 24" aria-hidden="true">
                      <path v-for="d in sc.paths" :key="d" stroke-linecap="round" stroke-linejoin="round" :d="d" />
                      <circle v-if="sc.circle" v-bind="sc.circle" />
                    </svg>
                  </span>
                  <div>
                    <p class="font-bold text-brand-espresso leading-snug">{{ i + 1 }}. {{ sc.title }}</p>
                    <p class="mt-1 text-sm text-slate-600 leading-relaxed">{{ sc.text }}</p>
                  </div>
                </li>
              </ol>
            </div>

            <a
              v-if="step.cta"
              :href="waHref"
              target="_blank"
              rel="noopener noreferrer"
              class="mt-6 inline-flex items-center gap-2 bg-brand-gold hover:bg-brand-amber text-brand-espresso font-bold text-sm px-5 py-2.5 rounded transition-colors"
            >
              <IconWhatsApp class="w-4 h-4" />
              <span>{{ ui.caraKerja.whatsapp }}</span>
            </a>
          </div>

          <!-- Navigasi antar langkah -->
          <div class="shrink-0 border-t border-slate-200 px-5 sm:px-6 py-3 flex items-center justify-between gap-3">
            <button
              type="button"
              class="px-4 py-2 text-sm font-semibold rounded-lg text-slate-700 hover:bg-slate-100 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
              :disabled="!hasPrev"
              @click="emit('go', index - 1)"
            >
              ← {{ ui.caraKerja.prev }}
            </button>
            <button
              v-if="hasNext"
              type="button"
              class="px-4 py-2 text-sm font-bold rounded-lg bg-brand-espresso text-white hover:bg-brand-espressoDark transition-colors"
              @click="emit('go', index + 1)"
            >
              {{ ui.caraKerja.next }} →
            </button>
            <button
              v-else
              type="button"
              class="px-4 py-2 text-sm font-bold rounded-lg bg-brand-espresso text-white hover:bg-brand-espressoDark transition-colors"
              @click="emit('close')"
            >
              {{ ui.caraKerja.close }}
            </button>
          </div>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>
