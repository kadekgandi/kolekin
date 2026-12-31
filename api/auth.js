// Langkah 1 login admin: arahkan ke GitHub. POST = memperbarui sesi yang kedaluwarsa.
import { COOKIE, allowedOrigin, credentials, json, popup, randomToken, tokenRequest } from './_lib.js'

export async function GET(request) {
  const origin = allowedOrigin(request)
  if (!origin) return json({ error: 'Domain ini tidak diizinkan untuk login admin.' }, 403)
  const app = credentials()
  if (!app) return popup(origin, { error: 'Login admin belum diaktifkan. Lihat docs/PANDUAN-ADMIN-BLOG.md.', errorCode: 'MISCONFIGURED_CLIENT' }, 500)

  const state = randomToken()
  const verifier = randomToken()
  const digest = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(verifier))
  const url = new URL('https://github.com/login/oauth/authorize')
  url.search = new URLSearchParams({
    client_id: app.client_id,
    redirect_uri: `${origin}/api/callback`,
    state,
    code_challenge: Buffer.from(digest).toString('base64url'),
    code_challenge_method: 'S256',
  })
  return new Response(null, {
    status: 302,
    headers: {
      Location: url.href,
      'Cache-Control': 'no-store',
      'Set-Cookie': `${COOKIE}=${state}.${verifier}; Path=/; Max-Age=600; HttpOnly; Secure; SameSite=Lax`,
    },
  })
}

export async function POST(request) {
  const origin = allowedOrigin(request)
  if (!origin || request.headers.get('origin') !== origin) return json({ error: 'forbidden' }, 403)
  const app = credentials()
  if (!app) return json({ error: 'server_error' }, 500)
  let body
  try {
    body = await request.json()
  } catch {
    return json({ error: 'invalid_request' }, 400)
  }
  if (body?.grant_type !== 'refresh_token' || typeof body.refresh_token !== 'string') return json({ error: 'invalid_request' }, 400)
  try {
    const { access_token, refresh_token, error } = await tokenRequest({ ...app, grant_type: 'refresh_token', refresh_token: body.refresh_token })
    return access_token ? json({ access_token, refresh_token }) : json({ error: error || 'invalid_grant' }, 400)
  } catch {
    return json({ error: 'server_error' }, 502)
  }
}
