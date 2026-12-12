# Deployment Cloudflare Workers + GitHub

Paket ini adalah versi Cloudflare Workers (bukan Cloudflare Pages). Worker menyajikan frontend statis dari `public/` dan menangani endpoint `/api/rsvp` pada `src/index.js`.

## Isi yang perlu ditambahkan ke repository GitHub
Unggah isi paket ini ke root repository yang sudah ada. File/folder penting:
- `wrangler.jsonc`
- `src/index.js`
- `public/index.html`, `public/styles.css`, `public/script.js`, `public/config.js`
- `public/assets/` (logo dan foto)
- `Code.gs` (salinan backend Google Apps Script)

File lama di root repository boleh tetap ada untuk sementara; Worker hanya menyajikan folder `public/`.

## Pengaturan Cloudflare Workers Builds
Pilih repository GitHub yang sama. Pengaturan:
- Project/Worker name: `undangan-hut-77-merangin` (harus sama dengan `name` di wrangler.jsonc)
- Root directory: `/` (repository root)
- Build command: kosong
- Deploy command: `npx wrangler deploy`
- Branch: `main`

## Backend RSVP
1. Buka https://script.google.com dan buat project.
2. Tempel isi `Code.gs` ke editor Apps Script.
3. Jalankan `setupRsvpSheet()` sekali dan izinkan akses.
4. Deploy > New deployment > Web app.
5. Execute as: Me.
6. Who has access: Anyone (jika kebijakan akun/instansi mengizinkan).
7. Deploy dan salin URL `/exec`.

Di Cloudflare Worker, buka Settings > Variables and Secrets. Tambahkan:
- Name: `APPS_SCRIPT_URL`
- Value: URL Web App Apps Script berakhiran `/exec`
- Type: Secret (disarankan)

Simpan dan lakukan deployment ulang.

## Uji
- Buka URL `workers.dev`.
- Buka undangan dan kirim RSVP percobaan.
- Pastikan baris masuk ke Google Sheets tab `Konfirmasi Kehadiran`.
- Hapus baris uji sebelum link dibagikan.

## Catatan
- Jangan menaruh URL Apps Script `/exec` sebagai teks di repository publik.
- Jangan deploy dengan konfigurasi Pages lama `functions/api/rsvp.js`; Worker menggunakan `src/index.js`.
- File `Code.gs` adalah backend, jangan taruh di folder `public/`.
