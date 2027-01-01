<script setup>
import { watchPage } from '@/analytics'
import ContactModal from '@/components/layout/ContactModal.vue'
import ToastNotice from '@/components/common/ToastNotice.vue'
</script>

<template>
  <RouterView v-slot="{ Component }">
    <Transition name="page" mode="out-in" @after-enter="watchPage">
      <component :is="Component" />
    </Transition>
  </RouterView>

  <!-- Dipasang sekali di sini, dibuka dari mana saja lewat useContactModal() -->
  <ContactModal />
  <ToastNotice />
</template>
