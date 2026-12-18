<script setup>
import ContactModal from '@/components/layout/ContactModal.vue'
import ToastNotice from '@/components/common/ToastNotice.vue'
</script>

<template>
  <RouterView v-slot="{ Component }">
    <Transition name="page" mode="out-in">
      <component :is="Component" />
    </Transition>
  </RouterView>

  <!-- Dipasang sekali di sini, dibuka dari mana saja lewat useContactModal() -->
  <ContactModal />
  <ToastNotice />
</template>
