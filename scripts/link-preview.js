// Plugin build: membuat satu file HTML per halaman (dist/pt-bhuana.html, dist/blog.html, ...)
// dengan judul, deskripsi, dan tag Open Graph sendiri, plus sitemap.xml dan robots.txt.
// Perlu karena WhatsApp/Facebook membaca HTML mentah tanpa menjalankan JavaScript.
//
// Alamat website diambil dari SITE_URL, atau otomatis dari Netlify / Vercel / Cloudflare Pages:
//   SITE_URL=https://domainanda.com npm run build
import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { dirname, join } from 'node:path'
import { createServer } from 'vite'

function siteUrl(env) {
  const vercel = env.VERCEL_PROJECT_PRODUCTION_URL && `https://${env.VERCEL_PROJECT_PRODUCTION_URL}`
  return (env.SITE_URL || env.URL || vercel || env.CF_PAGES_URL || '').replace(/\/+$/, '')
}

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')

export function linkPreview({ alias }) {
  let outDir
  return {
    name: 'kolekin-link-preview',
    apply: 'build',
    configResolved(config) {
      outDir = config.build.outDir
    },
    async closeBundle() {
      const base = siteUrl(process.env)
      if (!base) {
        this.warn('SITE_URL belum diisi: gambar pratinjau tautan tidak akan muncul di WhatsApp dan sitemap.xml dilewati.')
      }

      // Baca teks halaman langsung dari src/data (satu sumber dengan router)
      const server = await createServer({ configFile: false, logLevel: 'error', resolve: { alias }, server: { middlewareMode: true, ws: false }, optimizeDeps: { noDiscovery: true } })
      const { SEO } = await server.ssrLoadModule('/src/data/seo.js')
      const { posts } = await server.ssrLoadModule('/src/data/blog.js')
      await server.close()

      const id = (v) => v?.id ?? v
      const pages = [
        ...Object.values(SEO).filter((p) => p.path),
        ...posts.map((p) => ({ ...SEO.blog, path: `/blog/${p.slug}`, title: p.title, description: p.summary, type: 'article', image: p.image, date: p.date })),
      ]
      const template = await readFile(join(outDir, 'index.html'), 'utf8')

      for (const p of pages) {
        const title = esc(id(p.title))
        const description = esc(id(p.description))
        const tags = [
          `<meta property="og:type" content="${p.type || 'website'}" />`,
          `<meta property="og:site_name" content="${esc(p.siteName)}" />`,
          `<meta property="og:locale" content="id_ID" />`,
          `<meta property="og:title" content="${title}" />`,
          `<meta property="og:description" content="${description}" />`,
          `<meta property="og:image" content="${base}${esc(p.image)}" />`,
          ...(p.date
            ? [`<meta property="article:published_time" content="${esc(p.date)}" />`]
            : [`<meta property="og:image:width" content="1200" />`, `<meta property="og:image:height" content="630" />`]),
          `<meta name="twitter:card" content="summary_large_image" />`,
          ...(base ? [`<meta property="og:url" content="${base}${p.path}" />`, `<link rel="canonical" href="${base}${p.path}" />`] : []),
        ]
        const html = template
          .replace(/<title>[^<]*<\/title>/, () => `<title>${title}</title>`)
          .replace(/<meta\s+name="description"\s+content="[^"]*"\s*\/>/, () => `<meta name="description" content="${description}" />`)
          .replace('</head>', () => `  ${tags.join('\n    ')}\n  </head>`)
        const file = join(outDir, p.path === '/' ? 'index.html' : `${p.path.slice(1)}.html`)
        await mkdir(dirname(file), { recursive: true })
        await writeFile(file, html)
      }

      await writeFile(join(outDir, 'robots.txt'), `User-agent: *\nAllow: /\nDisallow: /admin\nDisallow: /api/\n${base ? `\nSitemap: ${base}/sitemap.xml\n` : ''}`)
      if (base) {
        const urls = pages.map((p) => `  <url><loc>${base}${p.path}</loc></url>`).join('\n')
        await writeFile(
          join(outDir, 'sitemap.xml'),
          `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
        )
      }
    },
  }
}
