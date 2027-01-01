<script setup>
import { computed, ref } from 'vue'
import CaraKerjaIllustration from '@/components/sections/CaraKerjaIllustration.vue'
import CaraKerjaModal from '@/components/sections/CaraKerjaModal.vue'
import { caraKerja as caraKerjaRaw, skema as skemaRaw } from '@/data/kolekin'
import { WA_MESSAGES, whatsappLink } from '@/data/site'
import { useCopy, useLocalized } from '@/i18n'

const c = useLocalized(caraKerjaRaw)
const skema = useLocalized(skemaRaw)
const waMessages = useLocalized(WA_MESSAGES)
const ui = useCopy()

const labels = computed(() => c.value.steps.map((s) => s.label))

const active = ref(null) // langkah yang disorot (hover kartu / gambar)
const selected = ref(null) // langkah yang dibuka di pop-up

const openStep = (i) => (selected.value = i)
const closeStep = () => (selected.value = null)
</script>

<template>
  <section id="carakerja" data-bagian="Cara Kerja">
    <!-- Moto -->
    <div class="relative overflow-hidden bg-brand-sky text-brand-navy">
      <div aria-hidden="true" class="pointer-events-none absolute inset-0 motif motif-don-sungenge moto-motif text-brand-navy opacity-[0.12]"></div>
      <div class="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-24">
        <span class="text-sm sm:text-xs font-bold uppercase tracking-[0.2em] text-brand-navy/75">{{ c.motto.eyebrow }}</span>
        <!-- HP: tiap baris selebar layar seperti poster. Tablet ke atas: dua baris biasa -->
        <p class="moto mt-4 sm:text-5xl lg:text-6xl uppercase sm:leading-[1.1] tracking-tight">
          <span class="font-light text-brand-navy/75 sm:text-brand-navy/65"><template v-for="(w, i) in c.motto.lead.split(' ')" :key="w">{{ i ? ' ' : '' }}<span class="baris" :class="`baris-${i + 1}`">{{ w }}</span></template></span>{{ ' ' }}<br class="hidden sm:inline" />
          <span class="baris baris-4 font-black">{{ c.motto.strong }}</span>
        </p>
      </div>
    </div>

    <!-- Alur kerja -->
    <div class="bg-white py-16 sm:py-24">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 class="text-3xl sm:text-4xl font-black text-brand-espresso tracking-tight">{{ c.title }}</h2>
        <p class="mt-2 text-base text-slate-600">{{ c.subtitle }}</p>

        <!-- Ilustrasi beranimasi -->
        <div class="mt-10 max-w-5xl mx-auto rounded-3xl overflow-hidden border border-brand-wheat/50 shadow-sm">
          <CaraKerjaIllustration :labels="labels" :active="active" @select="openStep" @hover="active = $event" />
        </div>
        <p class="mt-3 text-center text-sm text-slate-500">{{ ui.caraKerja.hint }}</p>

        <!-- Kartu langkah: nomor, deskripsi singkat, Klik Detail -->
        <ol class="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-5">
          <li
            v-for="(step, i) in c.steps"
            :key="step.title"
            class="flex flex-col rounded-2xl border bg-white p-6 shadow-sm transition-all"
            :class="active === i ? 'border-brand-gold ring-2 ring-brand-gold/60 shadow-md -translate-y-0.5' : 'border-brand-wheat/50'"
            @mouseenter="active = i"
            @mouseleave="active = null"
          >
            <span class="w-12 h-12 rounded-full bg-brand-gold text-brand-espresso text-2xl font-black flex items-center justify-center" aria-hidden="true">{{ i + 1 }}</span>
            <h3 class="mt-4 text-xl font-extrabold text-brand-espresso leading-snug">{{ step.title }}</h3>
            <p class="mt-2 text-base text-slate-600 leading-relaxed flex-1">{{ step.short }}</p>
            <button
              type="button"
              class="mt-5 self-start text-sm font-bold text-brand-blueMid hover:text-brand-navy underline underline-offset-4 decoration-2 decoration-brand-gold focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-blueMid rounded"
              :aria-label="`${ui.caraKerja.detail}: ${step.title}`"
              :data-lacak="`Buka langkah: ${labels[i]}`"
              @click="openStep(i)"
              @focus="active = i"
              @blur="active = null"
            >
              {{ ui.caraKerja.detail }}
            </button>
          </li>
        </ol>
      </div>
    </div>

    <CaraKerjaModal
      :step="selected === null ? null : c.steps[selected]"
      :index="selected ?? 0"
      :total="c.steps.length"
      :schemes="skema.items"
      :wa-href="whatsappLink(waMessages.kolekin)"
      @close="closeStep"
      @go="selected = $event"
    />
  </section>
</template>

<style scoped>
@media (max-width: 639px) {
  .moto-motif {
    --motif-size: 210px;
  }
  .moto {
    container-type: inline-size;
  }
  /* ukuran huruf per baris dihitung dari lebar katanya supaya tepi kiri dan kanan rata */
  .baris {
    display: block;
    white-space: nowrap;
    line-height: 0.98;
  }
  .baris-1 {
    font-size: 23cqw;
  }
  .baris-2 {
    font-size: 12cqw;
  }
  .baris-3 {
    font-size: 18.6cqw;
  }
  .baris-4 {
    margin-top: 0.12em;
    font-size: 10.5cqw;
  }
}
</style>
