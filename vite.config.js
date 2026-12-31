import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import { fileURLToPath, URL } from 'node:url'
import { linkPreview } from './scripts/link-preview.js'

const alias = { '@': fileURLToPath(new URL('./src', import.meta.url)) }

export default defineConfig({
  // Dua halaman: website dan panel admin. Skrip admin tidak ikut dimuat pengunjung biasa.
  build: { rollupOptions: { input: { main: 'index.html', admin: 'admin/index.html' } } },
  plugins: [vue(), linkPreview({ alias })],
  resolve: { alias },
})
