# Undangan Digital HUT ke-77 Kabupaten Merangin
Frontend statis untuk Cloudflare Pages + Cloudflare Pages Function sebagai proxy RSVP + Google Apps Script + Google Sheets.

## Isi proyek
- `index.html`, `styles.css`, `script.js`, `config.js`: website statis.
- `assets/`: foto WebP dan logo resmi PNG (logo disimpan tanpa perubahan).
- `functions/api/rsvp.js`: endpoint `/api/rsvp` di Cloudflare Pages.
- `google-apps-script/Code.gs`: backend yang menyimpan RSVP ke Google Sheets.

## A. Upload ke GitHub
1. Buka repository GitHub yang sudah dibuat.
2. Klik **Add file > Upload files**.
3. Ekstrak ZIP ini di komputer.
4. Unggah seluruh isi folder proyek (bukan folder pembungkus ZIP) ke halaman upload GitHub.
5. Klik **Commit changes**.

## B. Siapkan Google Sheets + Apps Script
1. Buka https://script.google.com dan buat **New project**.
2. Ganti isi `Code.gs` dengan isi file `google-apps-script/Code.gs` dari proyek ini.
3. Simpan, lalu pilih fungsi `setupRsvpSheet` dan klik **Run**. Berikan izin yang diminta.
4. Buka **Deploy > New deployment**.
5. Pilih jenis **Web app**.
6. **Execute as:** Me (akun pengelola).
7. **Who has access:** Anyone (atau opsi akses publik yang disetujui kebijakan instansi).
8. Klik Deploy dan salin URL Web App yang berakhiran `/exec`.
9. Simpan URL tersebut. Jangan masukkan ke file frontend atau repository publik.

## C. Terbitkan melalui Cloudflare Pages
1. Login ke https://dash.cloudflare.com.
2. Pilih **Workers & Pages > Create > Pages > Connect to Git**.
3. Hubungkan akun GitHub dan pilih repository `Undangan-HUT-77-Merangin`.
4. Framework preset: **None**.
5. Build command: kosongkan.
6. Build output directory: `/` (root).
7. Deploy.

## D. Tambahkan URL Apps Script sebagai environment variable
1. Buka proyek Pages yang dibuat di Cloudflare.
2. Masuk **Settings > Variables and Secrets**.
3. Tambahkan variable untuk environment **Production**:
   - Variable name: `APPS_SCRIPT_URL`
   - Value: URL Web App Apps Script yang berakhiran `/exec`.
4. Simpan lalu lakukan **Redeploy** proyek Pages.

## E. Tes
1. Buka alamat Pages yang diberikan Cloudflare.
2. Coba buka undangan, isi RSVP percobaan, lalu kirim.
3. Periksa Google Sheet tab **Konfirmasi Kehadiran**.
4. Hapus data percobaan sebelum link dibagikan secara luas.
5. Pastikan akses Google Sheet hanya diberikan kepada panitia berwenang.

## Catatan penting
- Website statis tidak memanggil `google.script.run`. Browser mengirim ke endpoint `/api/rsvp` pada domain Pages; Pages Function meneruskan data ke Apps Script. Ini menghindari kebutuhan CORS di browser.
- Apps Script Web App harus di-deploy dan dapat menerima permintaan dari Cloudflare.
- Jangan pernah memasukkan URL Apps Script atau kredensial ke kode publik; URL backend disimpan sebagai Cloudflare environment variable.
- File `functions/api/rsvp.js` harus tetap di root proyek dalam folder `functions/api/`.
- Susunan acara ditranskripsikan dari materi undangan yang sebelumnya digunakan. Cocokkan kembali dengan PDF final resmi sebelum publikasi.
- Logo HUT disalin sebagai PNG asli, tidak diubah bentuk atau warnanya.
