<script setup>
import { computed, nextTick, onBeforeUnmount, reactive, ref, watch } from 'vue'
import IconClose from '@/components/icons/IconClose.vue'
import { useContactModal } from '@/composables/useContactModal'
import { useToast } from '@/composables/useToast'
import { sendContactMessage } from '@/services/contact'
import { BRANDS, EMAIL_PLACEHOLDER, MODAL_COPY, PHONE_PLACEHOLDER } from '@/data/site'

const { state, closeContact } = useContactModal()
const { showToast } = useToast()

const form = reactive({ name: '', contact: '', message: '' })
const submitting = ref(false)
const nameInput = ref(null)

const isBhuana = computed(() => state.brand === BRANDS.bhuana)
const subtitle = computed(() => MODAL_COPY[state.brand] ?? MODAL_COPY[BRANDS.kolekin])

const headerClass = computed(() => (isBhuana.value ? 'bg-brand-navy' : 'bg-brand-espresso'))
const submitClass = computed(() =>
  isBhuana.value
    ? 'bg-brand-sky text-brand-navy hover:bg-brand-mist'
    : 'bg-brand-gold text-brand-espresso hover:bg-brand-amber',
)

async function submit() {
  if (submitting.value) return
  submitting.value = true
  try {
    const name = form.name.trim()
    await sendContactMessage({ brand: state.brand, name, contact: form.contact.trim(), message: form.message.trim() })
    const brand = state.brand
    Object.assign(form, { name: '', contact: '', message: '' })
    closeContact()
    showToast(`Terima kasih, ${name}! Permintaan ke ${brand} sudah tersimpan secara lokal (mode pratinjau).`)
  } catch {
    showToast('Pesan belum terkirim. Periksa koneksi Anda, lalu coba lagi.')
  } finally {
    submitting.value = false
  }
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
      window.addEventListener('keydown', onKeydown)
      await nextTick()
      nameInput.value?.focus()
    } else {
      window.removeEventListener('keydown', onKeydown)
    }
  },
)

onBeforeUnmount(() => {
  document.body.style.overflow = ''
  window.removeEventListener('keydown', onKeydown)
})

const inputClass =
  'w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-sky'
</script>

<template>
  <Transition name="fade">
    <div
      v-if="state.open"
      class="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 modal-backdrop p-4"
      @click.self="closeContact"
    >
      <div
        class="bg-white rounded-2xl shadow-2xl max-w-md w-full overflow-hidden"
        role="dialog"
        aria-modal="true"
        aria-labelledby="contact-modal-title"
      >
        <div class="px-6 py-4 text-white flex items-center justify-between" :class="headerClass">
          <div>
            <h3 id="contact-modal-title" class="font-bold text-lg">Hubungi {{ state.brand }}</h3>
            <p class="text-xs text-white/80">{{ subtitle }}</p>
          </div>
          <button
            type="button"
            class="p-1.5 rounded-full hover:bg-white/15 transition-colors"
            aria-label="Tutup"
            @click="closeContact"
          >
            <IconClose class="w-5 h-5" />
          </button>
        </div>

        <form class="p-6 space-y-4" @submit.prevent="submit">
          <div class="bg-slate-50 border border-slate-200 rounded-lg p-3 text-xs text-slate-600">
            Kontak resmi: <strong>{{ PHONE_PLACEHOLDER }}</strong> &bull; <strong>{{ EMAIL_PLACEHOLDER }}</strong>
          </div>

          <div>
            <label for="contact-name" class="block text-xs font-semibold text-slate-700 mb-1">Nama / Nama Usaha</label>
            <input
              id="contact-name"
              ref="nameInput"
              v-model="form.name"
              type="text"
              required
              autocomplete="name"
              placeholder="Contoh: Villa Indah Lovina"
              :class="inputClass"
            />
          </div>
          <div>
            <label for="contact-phone" class="block text-xs font-semibold text-slate-700 mb-1">Nomor WhatsApp / Email</label>
            <input
              id="contact-phone"
              v-model="form.contact"
              type="text"
              required
              placeholder="08xx-xxxx-xxxx atau email@usaha.com"
              :class="inputClass"
            />
          </div>
          <div>
            <label for="contact-message" class="block text-xs font-semibold text-slate-700 mb-1">Pesan / Kebutuhan</label>
            <textarea
              id="contact-message"
              v-model="form.message"
              rows="3"
              required
              placeholder="Tuliskan estimasi volume minyak jelantah, sisa makanan, atau konsultasi yang dibutuhkan..."
              :class="inputClass"
            ></textarea>
          </div>

          <div class="flex justify-end gap-2 pt-2">
            <button
              type="button"
              class="px-4 py-2 text-sm font-medium text-slate-600 hover:bg-slate-100 rounded-lg transition-colors"
              @click="closeContact"
            >
              Batal
            </button>
            <button
              type="submit"
              :disabled="submitting"
              class="px-5 py-2 text-sm font-bold rounded-lg transition-colors disabled:opacity-60 disabled:cursor-not-allowed"
              :class="submitClass"
            >
              {{ submitting ? 'Mengirim…' : 'Kirim Pesan' }}
            </button>
          </div>
        </form>
      </div>
    </div>
  </Transition>
</template>
