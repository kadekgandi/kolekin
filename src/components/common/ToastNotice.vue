<script setup>
import { useToast } from '@/composables/useToast'

const { state } = useToast()
</script>

<template>
  <Transition name="fade">
    <div
      v-if="state.visible"
      role="status"
      aria-live="polite"
      class="fixed bottom-5 right-5 z-50 max-w-sm bg-slate-900 text-white text-sm font-medium px-4 py-3 rounded-xl shadow-lg border border-white/10"
    >
      {{ state.message }}
    </div>
  </Transition>
</template>
