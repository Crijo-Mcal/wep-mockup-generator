# Milestones

Progres Web Mockup Generator: apa yang sudah selesai dan apa yang dikerjakan berikutnya.

**Sekarang:** versi 0.9.0 selesai (2026-12-30). Berikutnya versi 1.0.0.

## Versi 0.9.0: berjalan di komputer sendiri ✅

| Milestone | Hasil |
|---|---|
| 1. Desain | Desain semua layar |
| 2. Fondasi | Proyek Next.js dan halaman Home dengan kolom link |
| 3. Validasi | Link yang salah dan alamat internal ditolak |
| 4. Screenshot | Situs difoto dalam ukuran desktop, tablet, dan HP |
| 5. Mockup pertama | Screenshot masuk ke bingkai perangkat dan bisa diunduh sebagai PNG |
| 6. Empat template | Empat template dan pilihan latar: transparan, gelap, terang |
| 7. Pemolesan | Halaman error dan 404, animasi, aksesibilitas, dan perlindungan dari redirect ke alamat internal |

Catatan lengkapnya ada di [riwayat versi 0.9.0](docs/riwayat-0.9.0.md).

## Versi 1.0.0: online

Hosting: **Vercel** paket Hobby (gratis), tanpa container. Antrean `p-queue` tidak jadi dipakai, karena di Vercel permintaan bisa berjalan di server yang berbeda dan tidak berbagi antrean.

- [x] **Tes otomatis.** Vitest mengetes `isInternalip` dan `linkValidation` di `tests/linkValidation.test.ts`. Jalankan dengan `npm run test`. Tes domain butuh internet.
- [ ] **Rate limit.** Batasi permintaan per pengunjung, misalnya 3 kali per menit, dengan Redis (`@upstash/ratelimit`). Wajib sebelum online.
- [ ] **Browser untuk Vercel.** Pakai `playwright-core` dengan `@sparticuz/chromium`. Versi ini hanya berjalan di Linux, jadi di komputer sendiri tetap memakai Chromium biasa.
- [ ] **Ukuran hasil.** Jawaban server di Vercel maksimal 4,5 MB, padahal tiga screenshot dikirim sekaligus sebagai base64. Ukur dulu, lalu kecilkan kalau perlu.
- [ ] **Deploy ke Vercel.** Cek dulu aturan pemakaian Vercel: "scrapers" termasuk yang dilarang.

## Catatan perubahan desain

Perubahan setelah versi 0.9.0 dicatat di sini. Yang lama ada di [riwayat versi 0.9.0](docs/riwayat-0.9.0.md#catatan-perubahan-desain).

Belum diputuskan: teks loading berbunyi "Capturing desktop and phone screenshots", padahal tablet juga difoto.
