// Langkah 2 login admin: GitHub kembali ke sini. Cek state, tukar kode, pastikan orangnya punya akses tulis.
import { timingSafeEqual } from 'node:crypto'
import { COOKIE, REPO, allowedOrigin, credentials, json, popup, tokenRequest } from './_lib.js'

const same = (a, b) => a.length === b.length && timingSafeEqual(Buffer.from(a), Buffer.from(b))

export async function GET(request) {
  const origin = allowedOrigin(request)
  if (!origin) return json({ error: 'Domain ini tidak diizinkan untuk login admin.' }, 403)
  const fail = (error, errorCode, status = 400) => popup(origin, { error, errorCode }, status)

  const app = credentials()
  if (!app) return fail('Login admin belum diaktifkan.', 'MISCONFIGURED_CLIENT', 500)

  const { searchParams } = new URL(request.url, origin)
  const code = searchParams.get('code')
  const state = searchParams.get('state') || ''
  const cookie = (request.headers.get('cookie') || '').split(/;\s*/).find((c) => c.startsWith(`${COOKIE}=`))
  const [, saved, verifier] = cookie?.match(/=([0-9a-f]{64})\.([0-9a-f]{64})$/) || []
  if (!saved || !same(saved, state)) return fail('Sesi login tidak cocok atau sudah kedaluwarsa. Coba login lagi.', 'CSRF_DETECTED')
  if (!code) return fail('Login dibatalkan.', 'AUTH_CODE_REQUEST_FAILED')

  try {
    const { access_token, refresh_token } = await tokenRequest({ ...app, code, redirect_uri: `${origin}/api/callback`, code_verifier: verifier })
    if (!access_token) return fail('GitHub menolak login ini. Coba lagi.', 'TOKEN_REQUEST_FAILED')
    const res = await fetch(`https://api.github.com/repos/${REPO}`, {
      headers: { Authorization: `Bearer ${access_token}`, Accept: 'application/vnd.github+json', 'User-Agent': 'kolekin-cms' },
    })
    const repo = res.ok ? await res.json() : null
    if (!repo?.permissions?.push) return fail('Akun GitHub ini belum diberi akses menulis blog Kolekin.', 'NOT_ALLOWED', 403)
    return popup(origin, { token: access_token, refreshToken: refresh_token })
  } catch {
    return fail('GitHub sedang tidak bisa dihubungi. Coba lagi.', 'TOKEN_REQUEST_FAILED', 502)
  }
}
