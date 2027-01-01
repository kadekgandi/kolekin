# Panduan panel admin blog

Panel ada di `/admin` pada domain yang sama dengan website. Artikel dan foto disimpan sebagai file di repo GitHub ini, jadi tidak ada database atau server tambahan. Setelah artikel terbit, Vercel membangun ulang website dan artikel muncul dalam beberapa menit.

## Memasang login (sekali saja, oleh pemilik repo)

1. Pastikan kode panel ini sudah ada di branch `main`.
2. Buka tautan berikut saat login GitHub sebagai `kadekgandi`. Formulirnya sudah terisi.

   https://github.com/settings/apps/new?name=Kolekin+Admin+Blog&url=https://kolekin.vercel.app&callback_urls[]=https://kolekin.vercel.app/api/callback&callback_urls[]=https://kolekin.id/api/callback&callback_urls[]=https://www.kolekin.id/api/callback&public=true&webhook_active=false&contents=write&pull_requests=write

   Cek sebelum menekan **Create GitHub App**: izin hanya *Contents: Read and write* dan *Pull requests: Read and write* (Metadata ikut otomatis), Webhook tidak aktif, dan *Where can this GitHub App be installed* = *Any account*. Pilihan terakhir diperlukan supaya penulis lain bisa login; orang di luar repo tetap tidak bisa menulis.
3. Di halaman aplikasi yang baru dibuat, catat **Client ID**, lalu tekan **Generate a new client secret**.
4. Menu **Install App** > pasang ke akun `kadekgandi` > *Only select repositories* > pilih `kolekin` saja.
5. Di Vercel, buka proyek `kolekin` > **Environment Variables** (di tampilan lama: di dalam **Settings**), tambahkan untuk *Production*:

   | Nama | Isi |
   | --- | --- |
   | `GITHUB_CLIENT_ID` | Client ID dari langkah 3 |
   | `GITHUB_CLIENT_SECRET` | Client secret dari langkah 3, pilih jenis *Secret* (tampilan lama: *Sensitive*) |

6. **Deployments** > deployment teratas > **Redeploy**. Buka `/admin`, tekan **Sign In with GitHub**.

Client secret itu kunci. Jangan dikirim lewat chat atau disimpan di repo. Kalau bocor, hapus di halaman GitHub App dan buat yang baru.

Domain yang boleh memakai login tercantum di `api/_lib.js`. Untuk domain lain, isi variabel `CMS_ALLOWED_HOSTS` (dipisah koma) dan tambahkan alamat `/api/callback`-nya di GitHub App.

## Menambah atau mencabut penulis

- Tambah: repo `kolekin` > **Settings** > **Collaborators** > **Add people**. Penulis memakai akun GitHub gratis dan wajib mengaktifkan verifikasi dua langkah (2FA).
- Cabut: hapus namanya di halaman yang sama. Aksesnya langsung hilang.

Collaborator secara teknis juga bisa mengubah kode website. Sebelum mengundang penulis, aktifkan perlindungan `main`: **Settings** > **Rules** > **Rulesets** > *New branch ruleset*, target `main`, aktifkan *Require a pull request before merging* dengan 0 persetujuan, *Require review from Code Owners*, *Block force pushes*, dan *Restrict deletions*; masukkan *Repository admin* ke daftar bypass. Dengan `.github/CODEOWNERS`, artikel bisa diterbitkan penulis, sedangkan perubahan kode harus disetujui pemilik.

## Menulis artikel

1. Buka `/admin`, login, tekan **New**.
2. Isi judul, kategori, tanggal, foto utama, keterangan foto, ringkasan, dan isi. Foto besar dikecilkan otomatis. Batasnya 10 MB, format JPG, PNG, atau WebP.
3. Versi Inggris opsional. Kalau kosong, pengunjung berbahasa Inggris melihat versi Indonesia.
4. Tekan **Save**. Artikel menjadi draf dan belum tampil di website.
5. Setelah dicek, ubah statusnya menjadi *Ready*, lalu **Publish**.

Mengubah artikel yang sudah terbit: buka artikelnya, ubah, **Save**, lalu terbitkan seperti di atas. Versi lama tetap tampil sampai perubahan diterbitkan.

Menghapus: buka artikelnya > menu titik tiga > **Delete Entry**. Artikel berstatus *Pending Deletion* dan masih tampil di website sampai tombol **Delete** pada kartunya di halaman *Editorial Workflow* ditekan. **Cancel** membatalkan penghapusan.

Tombol panel berbahasa Inggris karena aplikasinya belum menyediakan bahasa Indonesia; nama kolom dan petunjuknya sudah berbahasa Indonesia.

Repo ini publik: draf yang belum terbit pun bisa dilihat orang yang membuka GitHub. Jangan menulis hal rahasia di draf.

## Yang menjaga keamanannya

- Login lewat GitHub; website tidak menyimpan kata sandi siapa pun.
- Hanya akun dengan akses tulis ke repo yang bisa masuk (dicek di `api/callback.js` dan oleh GitHub).
- Izin aplikasi hanya untuk repo ini.
- Kode HTML atau skrip yang ditempel di artikel tampil sebagai teks biasa.
- `vercel.json` membatasi skrip hanya dari domain sendiri dan melarang website dibingkai situs lain.
- Setiap perubahan tercatat di riwayat GitHub dan bisa dikembalikan.
- Versi panel dikunci. Perbarui berkala: `npm install --save-exact @sveltia/cms@latest`, lalu coba di staging.
