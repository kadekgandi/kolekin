<script setup>
import { computed, nextTick, onBeforeUnmount, reactive, ref, watch } from 'vue'
import IconClose from '@/components/icons/IconClose.vue'
import IconWhatsApp from '@/components/icons/IconWhatsApp.vue'
import { useContactModal } from '@/composables/useContactModal'
import { useToast } from '@/composables/useToast'
import { useFocusTrap } from '@/composables/useFocusTrap'
import { BRANDS, EMAIL, MODAL_COPY, WHATSAPP_DISPLAY, whatsappLink } from '@/data/site'
import { fmt, useCopy, useLocalized } from '@/i18n'
import { track } from '@/analytics'

const { state, closeContact } = useContactModal()
const { showToast } = useToast()
const ui = useCopy()
const modalCopy = useLocalized(MODAL_COPY)

const form = reactive({ name: '', location: '', message: '' })
const tried = ref(false) // pesan galat baru muncul setelah tombol kirim ditekan
const panel = ref(null)
const nameInput = ref(null)
let lastFocus = null
useFocusTrap(panel)

const missing = (key) => tried.value && !form[key].trim()

const isBhuana = computed(() => state.brand === BRANDS.bhuana)
const subtitle = computed(() => modalCopy.value[state.brand] ?? modalCopy.value[BRANDS.kolekin])

const headerClass = computed(() => (isBhuana.value ? 'bg-brand-navy' : 'bg-brand-espresso'))
const submitClass = computed(() =>
  isBhuana.value
    ? 'bg-brand-sky text-brand-navy hover:bg-brand-mist'
    : 'bg-brand-gold text-brand-espresso hover:bg-brand-amber',
)

// Pesan dirangkai lalu dibuka di WhatsApp; tidak ada data yang disimpan di website.
function submit() {
  tried.value = true
  const empty = ['name', 'location', 'message'].find((k) => !form[k].trim())
  if (empty) {
    document.getElementById(`contact-${empty}`)?.focus()
    track('Formulir belum lengkap', { bagian: 'Formulir kontak' })
    return
  }
  const greeting = fmt(ui.value.modal.waGreeting, { brand: state.brand, name: form.name.trim(), location: form.location.trim() })
  const url = whatsappLink(`${greeting}\n\n${form.message.trim()}`)
  track('WhatsApp: Formulir kontak', { bagian: 'Formulir kontak', merek: state.brand }) // tanpa isi formulir
  const tab = window.open(url, '_blank')
  if (tab) tab.opener = null
  else window.location.href = url // pop-up diblokir: buka di tab yang sama
  Object.assign(form, { name: '', location: '', message: '' })
  closeContact()
  showToast(ui.value.modal.success, 6000)
}

function onKeydown(e) {
  if (e.key === 'Escape') closeContact()
}

// Saat modal terbuka: kunci scroll halaman, dengarkan Esc, fokus ke kolom pertama
watch(
  () => state.open,
  async (open) => {
    document.body.style.overflow = open ? 'hidden' : ''
    if (open) {
      lastFocus = document.activeElement
      tried.value = false
      window.addEventListener('keydown', onKeydown)
      await nextTick()
      nameInput.value?.focus()
    } else {
      window.removeEventListener('keydown', onKeydown)
      lastFocus?.focus?.()
    }
  },
)

onBeforeUnmount(() => {
  document.body.style.overflow = ''
  window.removeEventListener('keydown', onKeydown)
})

const inputClass =
  'w-full px-3.5 py-2.5 text-base sm:text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-sky aria-[invalid=true]:border-red-600'
</script>

<template>
  <Transition name="fade">
    <div
      v-if="state.open"
      data-bagian="Formulir kontak"
      class="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 modal-backdrop p-4"
      @click.self="closeContact"
    >
      <div
        ref="panel"
        class="bg-white rounded-2xl shadow-2xl max-w-md w-full overflow-hidden"
        role="dialog"
        aria-modal="true"
        aria-labelledby="contact-modal-title"
      >
        <div class="px-6 py-4 text-white flex items-center justify-between" :class="headerClass">
          <div>
            <h3 id="contact-modal-title" class="font-bold text-lg">{{ fmt(ui.modal.title, { brand: state.brand }) }}</h3>
            <p class="text-xs text-white/80">{{ subtitle }}</p>
          </div>
          <button
            type="button"
            class="p-1.5 rounded-full hover:bg-white/15 transition-colors"
            :aria-label="ui.modal.close"
            @click="closeContact"
          >
            <IconClose class="w-5 h-5" />
          </button>
        </div>

        <form novalidate class="p-6 space-y-4" @submit.prevent="submit">
          <div class="bg-slate-50 border border-slate-200 rounded-lg p-3 text-xs text-slate-600">
            {{ ui.modal.official }} <strong>WhatsApp {{ WHATSAPP_DISPLAY }}</strong><template v-if="EMAIL"> &bull; <strong>{{ EMAIL }}</strong></template>
          </div>

          <div>
            <label for="contact-name" class="block text-xs font-semibold text-slate-700 mb-1">{{ ui.modal.nameLabel }}</label>
            <input
              id="contact-name"
              ref="nameInput"
              v-model="form.name"
              type="text"
              required
              :aria-invalid="missing('name')"
              aria-describedby="err-name"
              autocomplete="name"
              :placeholder="ui.modal.namePh"
              :class="inputClass"
            />
            <p v-if="missing('name')" id="err-name" class="mt-1 text-xs text-red-700">{{ ui.modal.required }}</p>
          </div>
          <div>
            <label for="contact-location" class="block text-xs font-semibold text-slate-700 mb-1">{{ ui.modal.locationLabel }}</label>
            <input
              id="contact-location"
              v-model="form.location"
              type="text"
              required
              :aria-invalid="missing('location')"
              aria-describedby="err-location"
              :placeholder="ui.modal.locationPh"
              :class="inputClass"
            />
            <p v-if="missing('location')" id="err-location" class="mt-1 text-xs text-red-700">{{ ui.modal.required }}</p>
          </div>
          <div>
            <label for="contact-message" class="block text-xs font-semibold text-slate-700 mb-1">{{ ui.modal.messageLabel }}</label>
            <textarea
              id="contact-message"
              v-model="form.message"
              rows="3"
              required
              :aria-invalid="missing('message')"
              aria-describedby="err-message"
              :placeholder="ui.modal.messagePh"
              :class="inputClass"
            ></textarea>
            <p v-if="missing('message')" id="err-message" class="mt-1 text-xs text-red-700">{{ ui.modal.required }}</p>
          </div>

          <div class="flex justify-end gap-2 pt-2">
            <button
              type="button"
              class="px-4 py-2 text-sm font-medium text-slate-600 hover:bg-slate-100 rounded-lg transition-colors"
              @click="closeContact"
            >
              {{ ui.modal.cancel }}
            </button>
            <button
              type="submit"
              class="inline-flex items-center gap-2 px-5 py-2 text-sm font-bold rounded-lg transition-colors"
              :class="submitClass"
            >
              <IconWhatsApp class="w-4 h-4" /> {{ ui.modal.send }}
            </button>
          </div>
        </form>
      </div>
    </div>
  </Transition>
</template>
