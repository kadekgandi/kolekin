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
│  ├─ css/            main.css (Tailwind + gradien palet), motif.css (tekstur motif ukiran Buleleng)
│  └─ images/         semua foto & logo (sebelumnya base64 di dalam HTML)
├─ components/
│  ├─ layout/         SiteHeader, SiteFooter, ContactModal
│  ├─ sections/       FeatureStrip, AboutSection, MisiAcronymSection, CaraKerjaSection (+ Illustration, Modal), TeamSection, CtaStrip, ...
│  ├─ common/         ToastNotice
│  └─ icons/          ikon SVG (WhatsApp, Instagram, dll.)
├─ composables/       useContactModal, useToast, useInView
├─ data/              SEMUA teks & konten ada di sini (site, kolekin, bhuana, team, misiBhuana)
├─ i18n/              core.js (mesin dua bahasa), copy.js (teks tombol/form/footer)
├─ services/          contact.js  ← tempat menyambung ke backend nanti
├─ router/            index.js
└─ views/             KolekinView, BhuanaView
```

## Mengubah konten

- **Teks, daftar skema, data grafik, tim** → file di `src/data/` (tulis dengan `L(id, en)`, lihat bagian dua bahasa). Tidak perlu menyentuh komponen.
- **Nomor WhatsApp, email, lokasi, pesan WA otomatis** → `src/data/site.js`.
- **Warna merek** → `tailwind.config.js` (`brand.*`).
- **Foto anggota tim** → taruh file di `src/assets/images/`, import di `src/data/team.js`.
  Isi `photo: null` untuk menampilkan placeholder "Foto".

## Peta animasi di hero PT Bhuana

Hero menampilkan peta yang bergerak: **Indonesia → (zoom in) Bali → (zoom in) Kab. Buleleng → (zoom out) Indonesia**, berulang.
Tiga tombol kecil di bawah peta (INDONESIA · BALI · BULELENG) bisa diklik untuk melompat ke level tertentu.
Animasi berhenti otomatis saat peta tidak terlihat / tab tidak aktif, dan dimatikan bagi pengunjung yang memilih "kurangi gerakan".

- Komponen: `src/components/maps/HeroMap.vue` (pengendali animasi) dan `HeroMapSvg.vue` (gambar).
- Data peta: `src/data/maps.generated.js` — **dibuat otomatis**, jangan diedit manual. Untuk membuat ulang:
  `python3 scripts/build-maps.py` (butuh internet; hasil unduhan di-cache di `scripts/.cache`).
- Mengganti pin/label (mis. lokasi lain): `labels` di `scripts/build-maps.py`; geser label kecamatan: `KEC_OFF` di `HeroMap.vue`.
- Warna sorotan biru: `#mp-hl` di `HeroMapSvg.vue` (memakai palet merek).

**Atribusi data (wajib dipertahankan, tampil kecil di bawah peta):**
- Garis pantai: © OpenStreetMap contributors (lisensi ODbL), lewat paket `@geo-maps/countries-land-250m`,
  diekstrak ke `scripts/data/osm-land-bali-250m.json`.
- Batas provinsi/kabupaten/kecamatan: [cahyadsn/wilayah_boundaries](https://github.com/cahyadsn/wilayah_boundaries) (lisensi MIT).
  Datanya sudah disederhanakan oleh sumbernya, sehingga hanya dipakai untuk pembagian warna & garis batas; batas wilayah di peta ini
  bersifat ilustrasi, bukan peta resmi.

## Motif ukiran Buleleng

Lima motif (Bun-bunan, Don Sungenge, Simbar Menjangan, Don Paye, Don Semangka) dipakai sebagai tekstur halus di
band Misi, header Misi, dan blok moto. Pola ada di `src/assets/images/motif/` dan diatur di `src/assets/css/motif.css`.
Warna mengikuti `text-...`, kepekatan lewat `opacity-[...]`:

```html
<div class="motif motif-bun-bunan text-brand-navy opacity-[0.08]"></div>
```

Sketsa asli resolusi penuh (untuk kebutuhan desain: hero, poster, kartu nama, dsb.) ada di
`design-assets/motif-ukiran-buleleng/` — folder ini tidak ikut di-build ke website.

## Dua bahasa (ID default, EN opsional)

- Pengunjung pertama selalu melihat **Bahasa Indonesia**. Bahasa browser tidak dipakai untuk menebak.
- Tombol **ID | EN** ada di header. Pilihan disimpan di perangkat pengunjung (`localStorage`),
  jadi kunjungan berikutnya mengikuti pilihan terakhir. Tautan `https://situsanda/?lang=en` membuka versi Inggris.
- Judul tab dan meta description juga ikut berganti.
- **Akronim BHUANA** (Build, Harmonize, Unlock, Accelerate, Navigate, Amplify) tetap berbahasa Inggris di kedua bahasa.
  Di versi Indonesia padanannya (Bangun, Harmonisasi, ...) tampil kecil di sampingnya.

**Menambah / mengubah teks:** setiap teks ditulis `L('teks Indonesia', 'English text')`:

```js
import { L } from '@/i18n'
export const cta = { title: L('Mulai bersama Kolekin', 'Start with Kolekin') }
```

- Teks konten ada di `src/data/*.js`; teks tombol/form/footer di `src/i18n/copy.js`.
- Di komponen: `const c = useLocalized(dataMentah)` (data) atau `const ui = useCopy()` (teks antarmuka).
- Teks tanpa `L(...)` (nama orang, nama merek, class Tailwind, URL) tidak diterjemahkan.
- Untuk menambah bahasa ketiga, tambahkan kode bahasa di `LOCALES` (`src/i18n/core.js`), isi argumen ketiga pada `L(...)`,
  dan tambahkan tombolnya di `LanguageSwitch.vue`.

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
