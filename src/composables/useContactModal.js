import { reactive, readonly } from 'vue'
import { BRANDS } from '@/data/site'

// State dipakai bersama (singleton) — modal dipasang sekali di App.vue,
// tombol "Hubungi Kami" di mana pun cukup memanggil openContact().
const state = reactive({
  open: false,
  brand: BRANDS.kolekin,
})

export function useContactModal() {
  return {
    state: readonly(state),
    openContact(brand = BRANDS.kolekin) {
      state.brand = brand
      state.open = true
    },
    closeContact() {
      state.open = false
    },
  }
}
