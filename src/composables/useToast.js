import { reactive, readonly } from 'vue'

const state = reactive({ visible: false, message: '' })
let timer = null

export function useToast() {
  return {
    state: readonly(state),
    showToast(message, duration = 3800) {
      state.message = message
      state.visible = true
      clearTimeout(timer)
      timer = setTimeout(() => (state.visible = false), duration)
    },
  }
}
