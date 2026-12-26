// Pintu masuk i18n. Impor dari '@/i18n' di mana pun.
import { useLocalized } from './core'
import { copy } from './copy'

export * from './core'

/** Teks antarmuka (tombol, label, form, footer) sesuai bahasa aktif. */
export const useCopy = () => useLocalized(copy)
