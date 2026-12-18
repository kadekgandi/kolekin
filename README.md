# Kolekin Web (Vue 3)

Front end untuk website **Kolekin** dan **PT Bhuana Enviro Solusi**, dikonversi dari draft `WEB - kolekindraft.html`.
Stack: Vue 3 (`<script setup>`) · Vite · Vue Router 4 · Tailwind CSS 3.4.

## Menjalankan

```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # hasil di dist/
npm run preview   # coba hasil build
```

Butuh Node.js 20.19+ atau 22.12+ (syarat Vite 7). Cek dengan `node -v`.

## Halaman

| URL           | View                    | Tema                 |
| ------------- | ----------------------- | -------------------- |
| `/`           | `views/KolekinView.vue` | Emas / espresso      |
| `/pt-bhuana`  | `views/BhuanaView.vue`  | Biru / navy          |

Link anchor seperti `/#skema` dan `/pt-bhuana#unit` ditangani oleh `router/index.js`
(scroll halus, sudah memperhitungkan tinggi header sticky).

## Struktur

```
src/
├─ assets/
│  ├─ css/            main.css (Tailwind + gradien palet), batik.css (motif batik SVG)
│  └─ images/         semua foto & logo (sebelumnya base64 di dalam HTML)
├─ components/
│  ├─ layout/         SiteHeader, SiteFooter, ContactModal
│  ├─ sections/       FeatureStrip, AboutSection, VisiMisiSection, TeamSection, CtaStrip, ...
│  ├─ common/         ToastNotice
│  └─ icons/          ikon SVG (WhatsApp, Instagram, dll.)
├─ composables/       useContactModal, useToast, useInView
├─ data/              SEMUA teks & konten ada di sini (site, kolekin, bhuana, team, visiMisi)
├─ services/          contact.js  ← tempat menyambung ke backend nanti
├─ router/            index.js
└─ views/             KolekinView, BhuanaView
```

## Mengubah konten

- **Teks, daftar skema, data grafik, tim** → file di `src/data/`. Tidak perlu menyentuh komponen.
- **Nomor WhatsApp, email, lokasi, pesan WA otomatis** → `src/data/site.js`.
- **Warna merek** → `tailwind.config.js` (`brand.*`).
- **Foto anggota tim** → taruh file di `src/assets/images/`, import di `src/data/team.js`.
  Isi `photo: null` untuk menampilkan placeholder "Foto".

## Yang masih perlu diisi / diganti

- [ ] **Nomor telepon & email resmi** — masih `[Nomor telepon]` / `[Alamat email]` (`data/site.js`).
- [ ] **Foto "Tentang Kolekin"** — masih hotlink ke situs Astra Agro (`data/kolekin.js`). Ganti dengan foto milik sendiri.
- [ ] **Link media sosial** — tombol Instagram/Facebook/TikTok di footer masih membuka modal kontak (`SiteFooter.vue`).
- [ ] **Halaman Syarat & Ketentuan / Kebijakan Privasi** — tombolnya masih membuka modal kontak.
- [ ] **Form kontak** — saat ini simulasi (hanya toast). Sambungkan ke API di `src/services/contact.js`.

## Deploy

Karena memakai URL bersih (`/pt-bhuana`, bukan `#pt-bhuana`), hosting harus mengarahkan semua path ke `index.html`.
`public/_redirects` sudah disiapkan untuk Netlify / Cloudflare Pages.
Untuk Vercel tambahkan `vercel.json` berisi `{ "rewrites": [{ "source": "/(.*)", "destination": "/" }] }`.
Untuk Nginx: `try_files $uri /index.html;`.
