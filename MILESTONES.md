# Milestones

Status progres proyek. Diperbarui oleh Claude Code di akhir tiap milestone.
Detail tiap milestone ada di `CLAUDE.md` bagian 10 dan `docs/rencana.md`.

**Milestone sekarang: 3 — Validasi**

Legenda: `[x]` selesai · `[ ]` belum · **(Claude)** dikerjakan Claude Code · **(saya)** saya tulis sendiri

---

## 1. Desain

- [x] Desain dibuat dengan Claude Design (`design-handoff/`)
- [x] Dokumen proyek dirapikan: `CLAUDE.md`, `README.md`, `docs/rencana.md`, `MILESTONES.md` **(Claude)**
- [x] Baca desain **(Claude)**. Ringkasan dan pertanyaan dibawa ke Milestone 2 atas keputusan saya.
- [x] Menilai desain dan meminta perubahan **(saya)**
- [x] Desain disetujui untuk lanjut ke Milestone 2 **(saya)**

## 2. Fondasi

- [x] Setup proyek dengan `create-next-app` (TypeScript, Tailwind, App Router), dev server berjalan **(Claude)**. Next.js 16.5.1, Tailwind 4.3.3, `cacheComponents` aktif (bawaan template).
- [x] Token warna sebagai variabel CSS dan tema Tailwind **(Claude)**
- [x] Font lewat `next/font`: Bricolage Grotesque, Geist, Geist Mono **(Claude)**
- [x] Gaya global, animasi progress bar dan skeleton, `prefers-reduced-motion` **(Claude)**
- [x] Delapan ikon sebagai komponen **(Claude)**
- [x] Komponen dasar: header, tombol primary, secondary, dan ghost **(Claude)**
- [x] Layout Home dengan field link **(Claude)**. Stage "Example results" masih kosong, bingkai perangkat menyusul di Milestone 5–6.
- [x] Membaca, memahami, menjawab pertanyaan pemeriksaan **(saya)**. `button.tsx` dibedah; `children` di `Button` dibuat eksplisit. Pertanyaan cek yang dilewati, bisa dijawab kapan saja:
  - a. Apa yang terjadi pada `<p className="text-sm">`, dan kenapa?
  - b. Apa akibatnya `Header` ada di `layout.tsx` saat menambah `/preview/loading`?
  - c. Tanpa `'use client'`, di mana komponen dijalankan dan apa yang dikirim ke browser?

## 3. Validasi

- [ ] Varian Home dengan pesan link tidak valid, rute `/preview/home-invalid` **(Claude)**
- [ ] Server Action, validasi format dan protokol, tolak alamat internal (SSRF) **(saya)**
- [ ] Sambungan form ke Server Action **(saya)**

## 4. Screenshot

- [ ] Layout layar Loading, rute `/preview/loading` **(Claude)**
- [ ] Layout layar Error, rute `/preview/error` **(Claude)**
- [ ] Playwright: satu screenshot, lalu tiga ukuran layar **(saya)**
- [ ] Batas waktu, error umum, format respons **(saya)**
- [ ] Menampilkan status loading dan error **(saya)**

## 5. Mockup pertama

- [ ] Satu bingkai perangkat, stage, kartu hasil **(Claude)**
- [ ] Kerangka layar Results, rute `/preview/results` **(Claude)**
- [ ] Menempelkan screenshot ke bingkai **(saya)**
- [ ] Unduhan PNG **(saya)**

## 6. Empat template dan opsi transparan

- [ ] Bingkai perangkat lainnya (browser, tablet, HP, monitor) **(Claude)**
- [ ] Empat tata letak template sesuai README desain bagian 7 **(Claude)**
- [ ] Tampilan toggle "Transparent background" **(Claude)**
- [ ] Layar Results lengkap (desktop dan mobile), rute `/preview/results-transparent` **(Claude)**
- [ ] Merender keempat template **(saya)**
- [ ] Logika transparan **(saya)**
- [ ] Unduhan tiap gambar **(saya)**

## 7. Pemolesan

- [ ] Periksa tampilan di lebar 390, 640, dan 1280 **(Claude)**
- [ ] Periksa aksesibilitas (README desain bagian 10) **(Claude)**
- [ ] Rapikan tampilan sesuai perbaikan desain **(Claude)**
- [ ] Sambungkan status loading dan error ke layar **(saya)**
- [ ] Hapus rute pratinjau sementara **(saya)**

---

## Catatan perubahan desain

Perubahan tampilan yang saya minta mengalahkan isi `design-handoff/`. Catat di sini: tanggal, apa yang berubah, alasannya.

| Tanggal | Perubahan | Alasan |
|---|---|---|
| — | Belum ada | — |

## Ketidaksesuaian yang belum diputuskan

| Temuan | Status |
|---|---|
| Langkah loading berbunyi "Capturing desktop and phone screenshots", padahal kita mengambil tiga screenshot (desktop, tablet, HP). | Pakai teks desain dulu. Keputusan di tangan saya. |
| Focus ring field link: README bilang 4px `accent/20`, artboard 3px `accent` 22%. | Dipakai nilai artboard (`ring-3 ring-accent/22`), sesuai aturan "artboard yang asli". |
| Tombol "Create mockup" di artboard `type="submit"`, CLAUDE.md minta `type="button"`. | Dipakai `type="button"` dengan `TODO(saya)`. Diganti saat form disambungkan. |
| Tampilan Home di layar kecil tidak digambar di artboard, hanya "recommended" di README (tombol di bawah field, lebar penuh, tinggi 48; headline 44/46). | Diterapkan sesuai rekomendasi README. Jarak lain di mobile memakai nilai desktop; dicek ulang di Milestone 7. |
