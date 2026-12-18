import { onBeforeUnmount, onMounted, ref } from 'vue'

// Mengembalikan `visible` = true begitu elemen pertama kali terlihat di layar.
export function useInView(threshold = 0.25) {
  const target = ref(null)
  const visible = ref(false)
  let observer = null

  onMounted(() => {
    if (!('IntersectionObserver' in window)) {
      visible.value = true
      return
    }
    observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          visible.value = true
          observer.disconnect()
        }
      },
      { threshold },
    )
    if (target.value) observer.observe(target.value)
  })

  onBeforeUnmount(() => observer?.disconnect())

  return { target, visible }
}
