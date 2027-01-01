# Panduan statistik pengunjung

Website memakai dua layanan. Keduanya tanpa cookie.

| Layanan | Yang terlihat | Biaya |
| --- | --- | --- |
| **Umami** | Halaman, semua klik tombol dan tautan, bagian yang dilihat, artikel yang dibaca, urutan langkah pengunjung | Paket Hobby gratis: 100.000 kejadian per bulan, data 6 bulan |
| **Vercel Web Analytics** | Kunjungan halaman, asal kunjungan, negara, perangkat | Gratis di Hobby: 50.000 kejadian per bulan. Klik tombol hanya di paket Pro |

## Mengaktifkan

**Vercel:** proyek `kolekin` > **Analytics** > **Enable**, lalu redeploy.

**Umami:** buat akun di https://cloud.umami.is > **Add website** > nama `Kolekin`, domain `kolekin.id` (atau `kolekin.vercel.app`). Salin **Website ID** dan isi ke `UMAMI_WEBSITE_ID` di `src/data/site.js`. Website ID bukan rahasia.

Pindah ke kolekin.id tidak perlu setelan ulang: domainnya sudah terdaftar di `STATS_HOSTS`, dan datanya masuk ke Umami yang sama.

## Arti nama kejadian

| Nama | Artinya |
| --- | --- |
| `WhatsApp: ...` | Menekan tombol WhatsApp; setelah titik dua adalah skema atau bagiannya. Ini ukuran calon pelanggan |
| `WhatsApp: Formulir kontak` | Mengisi formulir lengkap dan membuka WhatsApp |
| `Formulir belum lengkap` | Menekan kirim, tetapi ada kolom kosong |
| `Lihat: ...` | Bagian itu berada di tengah layar minimal 1 detik |
| `Buka langkah: ...` | Membuka detail Cara Kerja |
| `Menu atas: ...`, `Footer: ...` | Menekan menu |
| `Artikel: ...` | Membuka artikel dari daftar |
| `Artikel dibaca setengah`, `Artikel dibaca sampai habis` | Artikelnya ada di properti `artikel` |
| `Bagikan: ...` | Membagikan artikel |
| `Halaman tidak ditemukan` | Membuka alamat yang salah |

Membuka WhatsApp belum tentu mengirim pesan; pengiriman terjadi di aplikasi WhatsApp dan tidak bisa dilihat website.

## Tidak menghitung tim sendiri

Buka `https://kolekin.vercel.app/?statistik=mati` sekali di setiap HP dan laptop tim. `?statistik=nyala` membatalkan. Pilihan berlaku per browser dan per domain, jadi ulangi setelah pindah ke kolekin.id.

## Mengukur promosi

Tambahkan penanda di tautan yang dibagikan, misalnya `https://kolekin.id/?utm_source=instagram&utm_campaign=promo-januari`.

## Untuk pengembang

- Tautan dan tombol baru tercatat otomatis. `data-bagian="Nama"` memberi nama bagian; `data-lacak="Nama"` mengganti nama kejadian.
- Jangan mengirim nama, lokasi, atau isi pesan pengunjung ke `track()`.
- Setelah Vercel memakai paket Pro, ubah `VERCEL_CUSTOM_EVENTS` menjadi `true` supaya klik juga tampil di Vercel.
- Panel `/admin`, staging, dan komputer pengembang tidak dihitung.
- Pengunjung dengan Do Not Track, Global Privacy Control, atau pemblokir iklan tidak tercatat, jadi angkanya sedikit di bawah kenyataan.
