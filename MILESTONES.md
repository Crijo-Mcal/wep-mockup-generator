# Milestones

Status progres proyek. Diperbarui oleh Claude Code di akhir tiap milestone.
Detail tiap milestone ada di `CLAUDE.md` bagian 10 dan `docs/rencana.md`.

**Milestone sekarang: 7 — Pemolesan** (dimulai 2026-12-26). Milestone 6 selesai (2026-12-26).

Legenda: `[x]` selesai · `[ ]` belum · **(Claude)** dikerjakan Claude Code · **(saya)** saya tulis sendiri

---

## 1. Desain

- [x] Desain dibuat dengan Claude Design (`design-handoff/`)
- [x] Dokumen proyek dirapikan: `CLAUDE.md`, `README.md`, `docs/rencana.md`, `MILESTONES.md` **(Claude)**
- [x] Baca desain **(Claude)**. Ringkasan dan pertanyaan dibawa ke Milestone 2 atas keputusan saya.
- [x] Menilai desain dan meminta perubahan **(saya)**
- [x] Desain disetujui untuk lanjut ke Milestone 2 **(saya)**

## Versi 0.9.0

Milestone 2 sampai 7. Berjalan di PC saya, belum online. Nomor 1.0.0 dipakai saat aplikasi sudah di-deploy (keputusan saya, 2026-12-30).

### 2. Fondasi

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

### 3. Validasi

- [x] Varian Home dengan pesan link tidak valid, rute `/preview/home-invalid` **(Claude)**. Prop `invalid` di `LinkField` dan `HomeScreen`.
- [x] Server Action, validasi format dan protokol, tolak alamat internal (SSRF) **(saya)**. `isValidUrl` di `app/action.ts`: `new URL()`, protokol `http:`/`https:`, daftar awalan IP privat dan host persis. Lolos 17/17 kasus uji. Ditambah 2026-12-16: hostname di-resolve dengan `dns.lookup(..., { all: true })` dan semua IP dicek terhadap daftar privat IPv4 dan IPv6. Sisa risiko untuk Milestone 4: DNS rebinding dan redirect saat Playwright membuka halaman.
- [x] Input dipertahankan setelah submit (`defaultValue={state.link}`), tombol dan input `disabled` saat `pending` **(saya)**
- [x] Sambungan form ke Server Action **(saya)**. `useActionState` di `LinkField`, action `linkValidation` di `app/action.ts`.

### 4. Screenshot

- [x] Layout layar Loading, rute `/preview/loading` **(Claude)**. `LoadingScreen` (prop `url`, `currentStep`), `ProgressBar`, `LoadingSteps`, `SkeletonCard`. Urutan judul lalu link mengikuti artboard, bukan teks README (link lalu judul).
- [x] Layout layar Error, rute `/preview/error` **(Claude)**. `ErrorScreen` (prop `url`) dan `UrlChip`. Dicek di desktop dan lebar 375.
- [x] Playwright: satu screenshot, lalu tiga ukuran layar **(saya)**. `takeScreenshots(link, devices)` di `lib/playwright.ts`: `goto` sekali, lalu untuk tiap device `setViewportSize` dari tabel `deviceSizes` (desktop 1920×1080, tablet 768×1024, mobile 375×667), tunggu 4 detik, screenshot sebagai base64. `action.ts` sementara selalu meminta ketiga device.
- [x] Batas waktu, error umum, format respons **(saya)**. `page.setDefaultTimeout(15000)` per langkah. `browser.close()` di `finally`. Format respons `ActionResult` di `app/action.ts`: status `invalid` (`"initial" | "success" | "invalid_url" | "capture_failed"`), `devices`, dan `images` (array `{ imageBase64, device }`). Validasi link dipindah ke `lib/linkValidation.ts`.
- [x] Menampilkan status loading dan error **(saya)**. `page.tsx` memilih layar dengan `if`/`return`: `pending` → Loading, `capture_failed` → Error, sisanya Home. Error: "Try again" mengirim ulang link lewat form tersembunyi, "Use another link" berupa `<a href="/">` bergaya tombol secondary. Rute `/preview/loading` dan `/preview/error` dihapus lebih awal.

Catatan untuk nanti:

- Tombol back browser di layar Error keluar dari situs, karena Loading/Error/Home adalah state di satu halaman, bukan rute. Bisa dipertimbangkan rute atau parameter URL saat layar Results dibuat (Milestone 5).
- `waitUntil: "networkidle"` dianjurkan untuk tidak dipakai oleh dokumentasi Playwright (situs dengan polling bisa kena timeout). Tunggu tetap 4 detik × jumlah device.
- Risiko SSRF yang tersisa tetap: DNS rebinding dan redirect saat Playwright membuka halaman.
- Gambar sudah sampai ke browser (`state.images`), tapi belum ditampilkan: itu Milestone 5.

Keputusan 2026-12-19: tahap loading disimulasikan di browser. Satu request ke Server Action; selama menunggu, timer menaikkan `currentStep`. Tahap terakhir ditahan sampai jawaban server datang. Bisa diganti ke streaming (SSE) nanti tanpa mengubah `LoadingScreen`.

### 5. Mockup pertama

- [x] Satu bingkai perangkat, stage, kartu hasil **(Claude)**. `BrowserFrame` (slot `children`), `Stage` (prop `transparent`), `ResultCard`. Layar tiruan: class `screen-placeholder` di `globals.css`.
- [x] Kerangka layar Results **(Claude)**. Halaman sendiri di `app/results/page.tsx` (`/results`), bukan komponen layar seperti Loading dan Error. Baru berisi Template 3; Template 1, 2, 4, toggle, dan toolbar mobile menyusul di Milestone 6.
- [x] Pindah dari Home ke `/results` setelah screenshot berhasil, dan membawa link serta gambarnya **(saya)**. Hasil disimpan di React Context (`components/result.tsx`, di memori browser, hilang saat refresh); `captureAndSave` di `app/page.tsx` mengisinya lalu `router.push("/results")`. Kalau kosong, `/results` memakai `return null` dan `useEffect` + `router.replace("/")`. Bukan `redirect()` saat render: di server Context selalu kosong, jadi muncul error "Could not validate `instant`".
- [x] Menempelkan screenshot ke bingkai **(saya)**. Gambar desktop sebagai data URL base64 di `<img>` dalam `BrowserFrame`.
- [x] Tombol "Use a new link" kembali ke Home **(saya)**. `Link` dari `next/link`; kolom link dikosongkan setelah berhasil lewat `defaultValue` di `LinkField`.
- [x] Unduhan PNG **(saya)**. Library `html-to-image` (`toPng`) di `components/result-card.tsx`: `useRef` menunjuk pembungkus `Stage`, `pixelRatio` memperbesar hasil, lalu diunduh lewat `<a download>`.

Catatan untuk Milestone 6:

- Nama file selalu `mockup.png`; dengan empat template perlu nama berbeda.
- Bentuk PNG mengikuti `Stage` di layar: 16:10 di desktop, 4:3 di layar kecil. Putuskan apakah hasil unduhan harus selalu sama.
- Sudut PNG membulat dan transparan, karena `Stage` memakai `rounded`.

### 6. Empat template dan opsi transparan

- [x] Bingkai perangkat lainnya **(Claude)**
  - [x] HP: `MobileFrame`, layar tiruan `screen-placeholder-mobile`, kartu "Phone only" di `/results`
  - [x] Tablet: `TabletFrame`, dan susunan Template 1 (desktop + tablet + HP) di `/results`, sudah berisi screenshot
  - [x] Laptop: `LaptopFrame` (prop `url`), di kartu "Desktop only" dan Template 1. Menggantikan Monitor dari desain.
- [x] Empat tata letak template **(Claude)**. Tidak lagi persis README desain bagian 7; lihat catatan perubahan desain.
- [x] Tampilan pilihan latar **(Claude)**: `BackgroundPicker` (prop `selected`) di bawah link di `/results`, menggantikan toggle "Transparent background"
- [x] Layar Results lengkap (desktop dan mobile) **(Claude)**. Tanpa rute `/preview/results-transparent`: pilihan latar langsung ada di `/results`. Toolbar mobile dipindah ke Milestone 7.
- [x] Merender keempat template **(saya)**: gabungan, desktop, tablet, HP. Ukuran screenshot di `lib/playwright.ts` harus sama bentuknya dengan layar bingkainya, supaya tidak terpotong `object-cover`: desktop 1495×718, HP 430×777.
- [x] Logika transparan **(saya)**: `useState` di `/results`, dan `toPng` tanpa latar saat "transparent"
- [x] Unduhan tiap gambar **(saya)**. Nama file dari prop `title`: `Template 1.png` sampai `Template 4.png`.

### 7. Pemolesan

- [x] Periksa tampilan di lebar 390, 640, dan 1280. Dicek saya sendiri, 2026-12-28 **(saya)**
- [x] Periksa aksesibilitas (README desain bagian 10) **(Claude)**. Home, Loading, Error, Results, dan 404 diperiksa dengan axe di lebar 390 dan 1280 (2026-12-28): tidak ada pelanggaran
- [x] Rapikan tampilan sesuai perbaikan desain **(Claude)**. Disetujui saya, 2026-12-28
- [x] Sambungkan status loading dan error ke layar **(saya)**. Sudah di `app/page.tsx` sejak Milestone 4.
- [x] Hapus rute pratinjau sementara **(saya)**. Sudah terhapus, `app/preview` tidak ada lagi.

Sisa dari Milestone 6 (keputusan saya, 2026-12-26):

- [x] Gambar contoh di Home (`public/examples/`, `components/example-results.tsx`) sekarang hasil asli aplikasi dari crijolise.com, latar gelap **(Claude)**
- [x] Toolbar yang menempel di layar HP: tidak dibuat (keputusan saya, 2026-12-28), karena pilihan latar sudah ada di bawah link

Sisa dari Milestone 4:

- [x] Tombol "Cancel" di layar Loading: kembali ke Home dengan memuat ulang halaman. Proses di server dibiarkan selesai sendiri **(saya)**
- [x] ESLint `no-html-link-for-pages`: "Use another link" di `components/error-screen.tsx` jadi `Button` yang memuat ulang halaman. Bukan `<Link>`, karena layar error sudah berada di `/` **(saya)**
- [x] Bedakan "link salah" dari "gangguan di server" **(saya)**, tampilannya **(Claude)**. `catch` di `isValidUrl` membaca `error.code`: `ERR_INVALID_URL` dan `ENOTFOUND` jadi `invalid_url`, selain itu `server_error`. Hanya `success` yang lanjut ke Playwright. Catatan: internet server yang mati total juga bisa memberi `ENOTFOUND`; dibiarkan, karena saat itu pengguna juga tidak bisa membuka aplikasi.
- [x] Keamanan: tangkal redirect ke alamat internal dan DNS rebinding saat Playwright membuka halaman **(saya)**, 2026-12-30. Dua lapis di `lib/playwright.ts`: `page.route` memblokir permintaan ke alamat internal, dan `page.on("response")` membatalkan hasil kalau IP yang tersambung internal. Redirect ke `127.0.0.1` dan `[::1]` sudah dites; DNS rebinding belum dites langsung.

Penanganan error (keputusan saya, 2026-12-26):

- [x] `ErrorScreen` punya tiga isi lewat prop `type` (`invalid_url`, `capture_failed`, `server_error`) dan prop `errorMessage` **(Claude)**
- [x] Sambungkan `ErrorScreen` untuk `invalid_url` dan `capture_failed` di `app/page.tsx`: kirim `type` dan `errorMessage` dari `state` **(saya)**
- [x] Input kosong: tetap di Home dengan pesan di bawah kolom link (status `initial` dengan `errorMessage`), bukan layar error. Pengecekan **(saya)**, tampilan pesan **(Claude)**
- [x] `app/not-found.tsx`: halaman 404 dengan gaya aplikasi. Teksnya dibuat Claude karena tidak ada di desain **(Claude)**
- [x] `app/error.tsx`: jaring pengaman untuk crash tak terduga (seperti halaman 500). Tampilan **(Claude)**; `"use client"` dan `retry` **(saya)**

### Rilis

- [x] Pindahkan `playwright` dari `devDependencies` ke `dependencies`, karena dipakai saat aplikasi berjalan **(saya)**, 2026-12-30
- [x] Rapikan nama: `invalid` jadi `status`, `controller` jadi `captureSite` **(saya)**, 2026-12-30
- [ ] Tandai rilisnya dengan `npm version 0.9.0` setelah semua perubahan di-commit **(saya)**

## Versi 1.0.0

Versi pertama yang online. Dikerjakan setelah versi 0.9.0.

- [ ] Pilih hosting **(saya)**. Playwright harus membuka browser di server, dan satu permintaan butuh sekitar 25 detik. Dua pilihan:
  - Serverless (contoh: Vercel): bisa, tapi butuh versi browser khusus dan perubahan kode.
  - Server atau container (contoh: Railway, Render, VPS) dengan Docker: lebih cocok, kode hampir tidak berubah. Harga dan batas memori belum dicek.
- [ ] Rate limit per IP di `app/action.ts`, dicek sebelum Playwright dibuka (saran: 3 kali per menit), dengan Redis lewat `@upstash/ratelimit`. Kalau kena batas, tampilkan pesan "tunggu sebentar" di Home dekat kolom link (status baru, misalnya `rate_limited`). Ditunda dari Milestone 7 (keputusan saya, 2026-12-27), karena butuh banyak waktu. **Tetap wajib selesai sebelum aplikasi online** **(saya)**
- [ ] Firewall di server: blokir akses ke alamat internal. Lewat redirect, permintaannya masih sempat sampai ke sana walaupun hasilnya tidak dikirim. **Wajib selesai sebelum aplikasi online** **(saya)**
- [ ] Tes otomatis untuk `lib/linkValidation.ts` **(saya)**. Mulai dari satu tes kecil untuk `isInternalip` (masuk IP, keluar `true` atau `false`), dijalankan dengan `npm run test`. Alat tesnya belum dipilih (Vitest atau Jest).

---

## Catatan perubahan desain

Perubahan tampilan yang saya minta mengalahkan isi `design-handoff/`. Catat di sini: tanggal, apa yang berubah, alasannya.

| Tanggal    | Perubahan                                                                                                                                                                                                                                                                                                                                                                                                        | Alasan                                                                                                                           |
| ---------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------- |
| 2026-12-28 | Kartu skeleton di layar Loading dihapus, beserta komponen `SkeletonCard` dan CSS-nya.                                                                                                                                                                                                                                                                                                                            | Keputusan saya: layar Loading jadi pendek dan isinya langsung terlihat di HP.                                                    |
| 2026-12-28 | Animasi muncul halus (`components/fade-in.tsx`, library `motion`): isi layar naik 12px sambil muncul, 0,6 detik dengan ease-in, sekali saja. Home dan kartu di Results muncul bergantian. Tidak dipakai di `app/error.tsx`.                                                                                                                                                                                      | Permintaan saya: animasi yang tidak berlebihan, dengan Framer Motion. Pengecualian dari aturan library di CLAUDE.md.             |
| 2026-12-28 | Gambar contoh di Home diganti hasil asli aplikasi dari crijolise.com (`.webp`, latar gelap), urutannya Desktop, Tablet, Phone. Gambar Template 1 berbentuk 16:10, bukan 2,1:1.                                                                                                                                                                                                                                   | Supaya sama dengan hasil di `/results`.                                                                                          |
| 2026-12-28 | Teks input link 16px di layar sentuh, tetap 14px dengan mouse.                                                                                                                                                                                                                                                                                                                                                   | Browser di iPhone memperbesar halaman otomatis kalau teks input di bawah 16px.                                                   |
| 2026-12-28 | Toolbar yang menempel di Results versi HP tidak dibuat.                                                                                                                                                                                                                                                                                                                                                          | Keputusan saya: pilihan latar sudah ada di bawah link.                                                                           |
| 2026-12-26 | Tombol "Cancel" di layar Loading memakai gaya primary (oranye) dan lebih besar (tinggi 48), bukan ghost (teks saja).                                                                                                                                                                                                                                                                                             | Permintaan saya: tombolnya tidak jelas terlihat.                                                                                 |
| 2026-12-27 | Layar Error dipakai untuk link tidak valid dan situs gagal dibuka, dengan fokus ke judul besar dan pesan error berwarna merah (token baru `--danger` #ff5c66). Link di bawahnya berupa teks biasa. Tanpa ikon, kartu, dan label jenis error. "Things to check" berupa tombol dengan panah, tertutup dulu (`<details>`). "Try again" hanya muncul kalau situs gagal dibuka. Menggantikan layar artboard 03.       | Permintaan saya: fokus user tidak boleh terbagi.                                                                                 |
| 2026-12-26 | Halaman crash baru (`app/error.tsx`): "Something went wrong", tombol "Try again" dan "Back to home", mengikuti gaya layar Error.                                                                                                                                                                                                                                                                                 | Keputusan saya: crash tak terduga perlu halaman sendiri, dan desain tidak punya.                                                 |
| 2026-12-26 | Halaman 404 baru (`app/not-found.tsx`): "Page not found" dan tombol "Back to home", mengikuti gaya layar Error.                                                                                                                                                                                                                                                                                                  | Keputusan saya: 404 bawaan Next.js terlalu polos.                                                                                |
| 2026-12-26 | Latar mockup (`Stage`) gelap dengan cahaya oranye di kanan atas dan kiri bawah (daftar `backgrounds` di `components/stage.tsx`), bukan abu-abu terang `#DFE2E5`. Pilihan sementara.                                                                                                                                                                                                                              | Permintaan saya: latar polos kurang menarik.                                                                                     |
| 2026-12-26 | Pilihan latar (Transparent, Dark, Light) di bawah link, satu untuk semua template, menggantikan toggle "Transparent background".                                                                                                                                                                                                                                                                                 | Keputusan saya: pengguna memilih dari beberapa opsi latar. Dark untuk situs gelap, Light (hijau sage lembut) untuk situs terang. |
| 2026-12-26 | Tepi laptop dan tablet hitam dengan satu garis tipis abu-abu gelap yang padat (`#43474e`), sama di ketiga perangkat, menggantikan tepi logam terang. Bayangan ketiga perangkat lebih pendek dan lebih gelap, supaya terasa di bawahnya dan tidak terpotong di PNG.                                                                                                                                               | Permintaan saya: garis putihnya terlalu tebal dan tidak terlihat profesional.                                                    |
| 2026-12-26 | `TabletFrame` mengikuti bentuk iPad 11 inci (layar 768×1098): tepi logam, kamera, bar atas (jam, Wi-Fi, baterai) dan bar Safari dengan domain lewat prop `url`. Area situsnya 768×1024, sama dengan ukuran screenshot tablet.                                                                                                                                                                                    | Permintaan saya: tablet harus punya bagian-bagian seperti tablet asli.                                                           |
| 2026-12-25 | Kartu "Desktop only" dan Template 1 memakai layar laptop (`LaptopFrame`): tepi logam, kamera, dan bar setinggi Chrome, tanpa badan keyboard. Menggantikan `BrowserFrame` (filenya dihapus). Template Monitor dari desain tidak dibuat.                                                                                                                                                                           | Permintaan saya: tampilannya seperti laptop, cukup layarnya saja.                                                                |
| 2026-12-25 | Tambah template "Tablet only" di `/results` dan urutan baru: 1 Desktop + Tablet + Phone, 2 Desktop, 3 Tablet, 4 Phone. Di desain: 2 Phone, 3 Desktop, 4 Monitor. Contoh di Home masih memakai urutan lama.                                                                                                                                                                                                       | Permintaan saya: tablet di Template 1 terlalu kecil, jadi perlu kartu sendiri seperti desktop dan HP.                            |
| 2026-12-25 | Layar `MobileFrame` berbentuk 430×932 (iPhone 14 Pro Max), bukan mengikuti bingkai 9:19.5. Sudut juga mengikuti iPhone 14 Pro Max. Layarnya punya bar atas (jam, Dynamic Island, sinyal, baterai) dan tombol Safari di bawah situs (kembali, domain lewat prop `url`, titik tiga), mengikuti foto iPhone saya. Area situsnya 430×777. Posisi atas kartu "Phone only" di desktop jadi 10% supaya tetap di tengah. | Keputusan saya: HP saya jadi patokan, dan mockup harus terlihat seperti Safari di iPhone.                                        |
| 2026-12-25 | Area situs di bingkai desktop berbentuk 1495×718, bukan mengikuti bingkai 16:10. Screenshot desktop juga 1495×718 (`lib/playwright.ts`).                                                                                                                                                                                                                                                                         | Keputusan saya: viewport laptop saya jadi patokan, dan screenshot tidak boleh terpotong.                                         |
| 2026-12-22 | Results jadi halaman terpisah `/results`, bukan layar yang dipilih lewat state di `app/page.tsx`. Rute `/preview/results` tidak dipakai.                                                                                                                                                                                                                                                                         | Keputusan saya: tombol Back browser harus kembali ke Home, bukan keluar dari aplikasi.                                           |
| 2026-12-21 | Blok "Example results" di Home memakai 4 gambar contoh statis dari Claude Design (`public/examples/template-1…4-*.png`, `next/image` dengan `fill`), bukan bingkai perangkat CSS.                                                                                                                                                                                                                                | Permintaan saya: Home tidak kosong lagi sebelum bingkai perangkat dibuat di Milestone 5–6.                                       |
| 2026-12-21 | "Use another link" di layar Error jadi `<a href="/">` dengan class tombol secondary, bukan komponen `Button`. Rute `/preview/loading` dan `/preview/error` dihapus.                                                                                                                                                                                                                                              | Satu elemen yang bisa diklik (tanpa tombol di dalam link); pratinjau tidak diperlukan karena layar sudah tersambung.             |
| 2026-12-15 | Prop `invalid` dihapus dari `LinkField` dan `HomeScreen`. Tampilan invalid kini dari `state` hasil Server Action. Rute `/preview/home-invalid` dihapus lebih awal (rencana awal: Milestone 7).                                                                                                                                                                                                                   | Keputusan saya: satu sumber kebenaran (action), pratinjau tidak diperlukan lagi.                                                 |

## Ketidaksesuaian yang belum diputuskan

| Temuan                                                                                                                                                  | Status                                                                                                               |
| ------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------- |
| Langkah loading berbunyi "Capturing desktop and phone screenshots", padahal kita mengambil tiga screenshot (desktop, tablet, HP).                       | Pakai teks desain dulu. Keputusan di tangan saya.                                                                    |
| Focus ring field link: README bilang 4px `accent/20`, artboard 3px `accent` 22%.                                                                        | Dipakai nilai artboard (`ring-3 ring-accent/22`), sesuai aturan "artboard yang asli".                                |
| Tombol "Create mockup" di artboard `type="submit"`, CLAUDE.md minta `type="button"`.                                                                    | Dipakai `type="button"` dengan `TODO(saya)`. Diganti saat form disambungkan.                                         |
| Artboard 02 menampilkan teks ketikan `your-site` di dalam input, tapi CLAUDE.md melarang nilai input.                                                   | Pratinjau `/preview/home-invalid` hanya menampilkan placeholder. Teks ketikan muncul sendiri saat form asli dipakai. |
| Artboard 02 hanya setinggi 640 (latar grid 520), tanpa blok "Example results".                                                                          | Dianggap potongan artboard. README: "same layout as Home", jadi blok contoh tetap tampil.                            |
| Tampilan Home di layar kecil tidak digambar di artboard, hanya "recommended" di README (tombol di bawah field, lebar penuh, tinggi 48; headline 44/46). | Diterapkan sesuai rekomendasi README. Jarak lain di mobile memakai nilai desktop; dicek ulang di Milestone 7.        |
