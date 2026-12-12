# Web Mockup Generator

Tempel link situs yang sudah di-deploy, lalu dapatkan empat gambar mockup perangkat yang siap diunduh sebagai PNG. Cocok untuk gambar portofolio tanpa perlu membuka Photoshop.

| Template | Isi |
|---|---|
| 1 | Desktop + tablet + HP dalam satu gambar |
| 2 | HP saja |
| 3 | Desktop saja |
| 4 | Monitor saja |

Setiap template bisa diunduh dengan latar solid atau transparan.

> **Status:** proyek belajar yang sedang dikerjakan. Lihat [`MILESTONES.md`](MILESTONES.md) untuk progresnya.

## Stack

- [Next.js](https://nextjs.org/) (App Router) + TypeScript
- Tailwind CSS
- Playwright, untuk mengambil screenshot di server (ditambahkan di Milestone 4)

## Menjalankan secara lokal

> Belum tersedia. Proyek Next.js disiapkan di Milestone 2, dan bagian ini akan dilengkapi setelahnya.

## Struktur repo

```
CLAUDE.md          instruksi untuk Claude Code (aturan main, batas kerja, milestone)
MILESTONES.md      status progres dan catatan perubahan desain
README.md          file ini
docs/
  rencana.md       rencana lengkap: tujuan, MVP, arsitektur, keamanan
design-handoff/    spesifikasi desain: warna, huruf, komponen, layar, bingkai perangkat, ikon
```

## Cara proyek ini dikerjakan

Ini proyek belajar Next.js. Pembagian kerjanya:

- **Claude Code** menyiapkan proyek dan membuat tampilan statis (markup, Tailwind, komponen presentasi), sekaligus menjadi mentor.
- **Saya** menulis semua logika: Server Action, validasi URL dan perlindungan SSRF, Playwright, state, dan ekspor PNG.

Detailnya ada di [`docs/rencana.md`](docs/rencana.md).
