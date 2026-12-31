// Dipakai bersama oleh api/auth.js dan api/callback.js (nama berawalan "_" tidak menjadi alamat publik).
export const REPO = 'kadekgandi/kolekin'
export const COOKIE = '__Host-kolekin-cms'

const DEFAULT_HOSTS = 'kolekin.id,www.kolekin.id,kolekin.vercel.app,kolekin-git-perbaikan-website-reqgandi-gmailcoms-projects.vercel.app'

/** Origin yang boleh memakai login admin; null kalau domainnya tidak terdaftar. */
export function allowedOrigin(request) {
  const { host } = new URL(request.url, `https://${request.headers.get('host')}`)
  const hosts = (process.env.CMS_ALLOWED_HOSTS || DEFAULT_HOSTS).split(',').map((h) => h.trim().toLowerCase())
  return hosts.includes(host.toLowerCase()) ? `https://${host}` : null
}

export const credentials = () => {
  const id = process.env.GITHUB_CLIENT_ID
  const secret = process.env.GITHUB_CLIENT_SECRET
  return id && secret ? { client_id: id, client_secret: secret } : null
}

const HEADERS = {
  'Cache-Control': 'no-store',
  'Referrer-Policy': 'no-referrer',
  'X-Content-Type-Options': 'nosniff',
  'X-Frame-Options': 'DENY',
  'X-Robots-Tag': 'noindex',
}

export const json = (data, status = 200) => Response.json(data, { status, headers: HEADERS })

export async function tokenRequest(params) {
  const res = await fetch('https://github.com/login/oauth/access_token', {
    method: 'POST',
    headers: { Accept: 'application/json', 'Content-Type': 'application/json' },
    body: JSON.stringify(params),
  })
  return res.json()
}

const hex = (bytes) => Buffer.from(crypto.getRandomValues(new Uint8Array(bytes))).toString('hex')
export const randomToken = () => hex(32)

/** Halaman popup: menyerahkan hasil login ke /admin pada domain yang sama, lalu menutup diri. */
export function popup(origin, result, status = 200) {
  const nonce = hex(16)
  const kind = result.token ? 'success' : 'error'
  const message = `authorization:github:${kind}:${JSON.stringify({ provider: 'github', ...result })}`
  const js = (v) => JSON.stringify(v).replace(/</g, '\\u003c').replace(/\u2028|\u2029/g, '')
  const text = result.token ? 'Login berhasil. Jendela ini akan tertutup.' : result.error
  const html = `<!doctype html><html lang="id"><meta charset="utf-8"><title>Login Admin Kolekin</title>
<body style="font-family:sans-serif;padding:2rem"><p id="t"></p><script nonce="${nonce}">
(() => {
  const origin = ${js(origin)}, message = ${js(message)}
  document.getElementById('t').textContent = ${js(text)}
  if (!window.opener) return
  addEventListener('message', (e) => {
    if (e.origin === origin && e.source === window.opener && e.data === 'authorizing:github') window.opener.postMessage(message, origin)
  })
  window.opener.postMessage('authorizing:github', origin)
})()
</script></body></html>`
  return new Response(html, {
    status,
    headers: {
      ...HEADERS,
      'Content-Type': 'text/html; charset=utf-8',
      'Content-Security-Policy': `default-src 'none'; script-src 'nonce-${nonce}'; style-src 'unsafe-inline'; base-uri 'none'; frame-ancestors 'none'; form-action 'none'`,
      'Set-Cookie': `${COOKIE}=; Path=/; Max-Age=0; HttpOnly; Secure; SameSite=Lax`,
    },
  })
}
