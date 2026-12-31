import { onBeforeUnmount, onMounted } from 'vue'

const FOCUSABLE = 'a[href], button:not([disabled]), input:not([disabled]), textarea:not([disabled])'

// Menjaga tombol Tab tetap berputar di dalam `panel` (ref elemen dialog) selama dialog terbuka.
export function useFocusTrap(panel) {
  function onKeydown(e) {
    if (e.key !== 'Tab' || !panel.value) return
    const items = [...panel.value.querySelectorAll(FOCUSABLE)]
    if (!items.length) return
    const first = items[0]
    const last = items[items.length - 1]
    const inside = panel.value.contains(document.activeElement)
    if (e.shiftKey && (!inside || document.activeElement === first)) {
      e.preventDefault()
      last.focus()
    } else if (!e.shiftKey && (!inside || document.activeElement === last)) {
      e.preventDefault()
      first.focus()
    }
  }
  onMounted(() => window.addEventListener('keydown', onKeydown))
  onBeforeUnmount(() => window.removeEventListener('keydown', onKeydown))
}
