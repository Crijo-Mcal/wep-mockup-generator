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

- [ ] **Pilih hosting.** Aplikasi harus membuka browser di server, sekitar 25 detik per permintaan.
  - Container dengan Docker (Railway, Render, VPS): lebih cocok, kode hampir tidak berubah.
  - Serverless (Vercel): bisa, tapi butuh versi browser khusus dan perubahan kode.
- [ ] **Rate limit.** Batasi permintaan per pengunjung, misalnya 3 kali per menit, dengan Redis (`@upstash/ratelimit`). Wajib sebelum online.
- [ ] **Firewall.** Server tidak boleh bisa membuka alamat internal. Wajib sebelum online.
- [ ] **Tes otomatis.** Mulai dari satu tes kecil untuk `isInternalip`, dijalankan dengan `npm run test`. Vitest atau Jest belum dipilih.

## Catatan perubahan desain

Perubahan setelah versi 0.9.0 dicatat di sini. Yang lama ada di [riwayat versi 0.9.0](docs/riwayat-0.9.0.md#catatan-perubahan-desain).

Belum diputuskan: teks loading berbunyi "Capturing desktop and phone screenshots", padahal tablet juga difoto.
