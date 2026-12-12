Rencana Proyek Web Mockup (Next.js)
Tujuan proyek
Proyek latihan untuk memperdalam Next.js, terutama sisi server (Server Actions, validasi, Playwright, aliran data). Fokus belajar ada di backend, integrasi, dan logika sisi browser yang memproses data dan gambar. Desain dibuat dengan Claude Design. Setup proyek dan layout tampilan statis dikerjakan Claude Code, yang juga menjadi mentor selama proyek. Semua kode yang dihasilkan harus bisa dijelaskan ulang dengan kata sendiri.
Masalah yang diselesaikan
Developer yang punya banyak proyek harus mengedit gambar portofolio satu per satu di Photoshop atau membeli template jadi. Dengan aplikasi ini, developer cukup menempel link situs yang sudah di-deploy, dan gambar mockup dibuat otomatis lalu bisa diunduh.
Ruang lingkup MVP
• Tanpa akun dan tanpa login.
• Satu link per permintaan (bukan banyak link sekaligus).
• Satu link menghasilkan empat template bawaan, tanpa pengaturan dari pengguna.
• Template 1: kombinasi desktop, tablet, dan HP dalam satu gambar.
• Template 2, 3, 4: masing-masing satu perangkat (HP, desktop, monitor).
• Opsi latar belakang transparan atau tidak.
• Unduhan per gambar, format PNG saja.
• Berjalan lokal di laptop, belum di-deploy.
• Tanpa penyimpanan jangka panjang: server tidak menyimpan file.
Penanganan error
• Satu pesan error umum, misalnya "Tidak bisa membuka situs ini, periksa kembali linknya".
• Batas waktu tunggu sekitar 30 detik.
• Validasi format link dilakukan di awal, sebelum browser dijalankan.
Keputusan arsitektur
• Stack: Next.js, TypeScript, Tailwind, Playwright (Chromium penuh, karena jalan lokal).
• Tiga screenshot terpisah dengan viewport berbeda (sekitar 1440 untuk desktop, 768 untuk tablet, 390 untuk HP), karena situs responsif punya layout berbeda per ukuran layar. Bisa dijalankan paralel.
• Komunikasi tampilan ke server memakai Server Action (dipanggil dari form).
• Server hanya menerima URL, memvalidasi, mengambil screenshot, lalu mengirimkannya langsung dalam respons (misalnya JSON berisi tiga gambar base64). Tidak disimpan.
• Perenderan mockup dilakukan di browser pengguna: screenshot ditempel ke bingkai perangkat (bingkai di desain dibuat dengan CSS), lalu diekspor sebagai PNG. Cara ekspornya (canvas atau cara lain) belum diputuskan dan dibahas di milestone 5.
• Opsi transparan hanya ada di browser, jadi bisa diganti tanpa screenshot ulang.
• Kode screenshot dipisah dalam satu modul sendiri, supaya mudah diganti kalau suatu hari di-deploy (misalnya ke Vercel dengan puppeteer-core dan sparticuz chromium, atau ke VPS dengan Docker).
Alur data

1.  Pengguna menempel URL dan menekan tombol buat.
2.  Server Action memvalidasi URL. Kalau gagal, kirim error umum.
3.  Kalau valid, Playwright mengambil tiga screenshot.
4.  Screenshot dikirim ke browser dalam satu respons.
5.  Browser merender empat template, dengan opsi transparan yang bisa diubah kapan saja.
6.  Pengguna mengunduh PNG.
    Keamanan: validasi URL dua lapis
    • Lapis 1: cek format dan protokol, hanya http dan https yang diizinkan.
    • Lapis 2: tolak alamat internal (localhost, 127.0.0.1, jaringan lokal seperti 192.168.x.x) untuk mencegah SSRF.
    Milestone
7.  Desain: selesai dengan Claude Design, tapi belum sempurna. Disempurnakan sedikit demi sedikit.
    ◦ Claude Code: baca desain, ringkas pemahamannya, dan terapkan perbaikan desain di milestone yang sedang berjalan.
    ◦ Ditulis sendiri: menilai desain dan meminta perubahan.
8.  Fondasi: proyek Next.js dengan TypeScript dan Tailwind, halaman utama berisi form satu kolom link dan tombol.
    ◦ Claude Code: seluruh setup (proyek, variabel warna, variabel font, gaya global, ikon, komponen dasar) dan layout Home dengan field link, disertai penjelasan.
    ◦ Ditulis sendiri: membaca, memahami, dan menjawab pertanyaan pemeriksaan.
9.  Validasi: Server Action yang memeriksa format, protokol, dan menolak alamat internal.
    ◦ Claude Code: varian tampilan Home dengan pesan link tidak valid.
    ◦ Ditulis sendiri: Server Action, validasi, dan sambungan form.
10. Screenshot: Playwright mengambil satu screenshot dulu, lalu tiga ukuran layar, dengan batas waktu dan error umum.
    ◦ Claude Code: layout layar Loading dan layar Error.
    ◦ Ditulis sendiri: Playwright, batas waktu, error, format respons, serta menampilkan status loading dan error.
11. Mockup pertama: satu bingkai perangkat, screenshot ditempel ke dalamnya, tombol unduh PNG.
    ◦ Claude Code: satu bingkai perangkat, stage, kartu hasil, dan kerangka layar Results.
    ◦ Ditulis sendiri: menempelkan screenshot ke bingkai dan membuat unduhan PNG.
12. Empat template lengkap, plus opsi transparan.
    ◦ Claude Code: bingkai perangkat lainnya, empat tata letak template, tampilan toggle, dan layar Results lengkap (desktop dan mobile).
    ◦ Ditulis sendiri: merender keempat template, logika transparan, dan unduhan tiap gambar.
13. Pemolesan: status memuat, tampilan error yang rapi, desain akhir.
    ◦ Claude Code: cek tampilan di lebar 390, 640, dan 1280, cek aksesibilitas, dan rapikan tampilan sesuai perbaikan desain.
    ◦ Ditulis sendiri: menyambungkan status loading dan error ke layar, serta menghapus rute pratinjau sementara.
    Pembagian kerja
    • Claude Code: setup proyek, lalu layout tampilan statis sesuai desain, dan menjadi mentor selama seluruh proyek. Tidak menulis logika apa pun.
    • Ditulis sendiri (fokus belajar): Server Action, validasi dan perlindungan SSRF, integrasi Playwright, batas waktu dan error, aliran data, logika form dan state, serta semua yang memproses data dan gambar di browser (menempel screenshot ke bingkai, opsi transparan, ekspor PNG).
    • Rincian per milestone ada di daftar Milestone di atas.
    Langkah berikutnya
    Milestone 1 (desain) sudah selesai. Berikutnya milestone 2 (fondasi proyek): Claude Code menyiapkan proyek dan layout Home, lalu saya membaca dan memahaminya sebelum melanjutkan bagian saya.
