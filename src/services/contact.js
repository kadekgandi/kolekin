// Lapisan pengiriman form kontak.
// Saat ini hanya simulasi (mode pratinjau). Saat backend siap, ganti isi fungsi ini
// dengan fetch/axios ke endpoint API — komponen form tidak perlu diubah.

/**
 * @param {{ brand: string, name: string, contact: string, message: string }} payload
 * @returns {Promise<{ ok: boolean }>}
 */
export async function sendContactMessage(payload) {
  // TODO: const res = await fetch('/api/contact', { method: 'POST', body: JSON.stringify(payload), headers: { 'Content-Type': 'application/json' } })
  await new Promise((resolve) => setTimeout(resolve, 400))
  console.info('[contact:preview]', payload)
  return { ok: true }
}
