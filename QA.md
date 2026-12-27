# V8 | Gelas dari poster ke meja

- PASS produksi lokal, Chrome: build Next, ESLint tanpa warning, tsc, 5 tes Node, gesture, motion, polish, prints dan journey. Bukan uji perangkat fisik.
- PASS tampilan: 320×568, 375×812, 390×844, 667×320, 738×740, 768×1024, 820×655, 1024×768, 1440×900, 1536×740, 1920×925. Tidak ada overflow halaman atau error console pada pemeriksaan. Kontras marun/krem 13,27:1.
- PASS interaksi: navbar dan hamburger, Menu, lima detail (gambar, nama dan harga sesuai pilihan), fokus Buka DM, Escape kembali ke produk, pencarian dan filter kategori, pembesaran papan menu, album dan footer. Tautan Maps diuji tujuan href dan hit-test tanpa menelusuri rute eksternal. Tidak mengirim DM.
- PASS transisi: cek bolak-balik dan overlap judul/label pada 390 dan 1440. Resize 390, 541, 540, 820, 1440, 320, 390. Preferensi gerak berubah saat halaman aktif. Decode foto album, Roastery, Booth dan akses Maps dengan dan tanpa JS di 390.
- Transfer awal lokal, termasuk HTML, 3 cold starts per lebar: V7 599 KiB, V8 549 KiB. Median LCP Chrome 390×844 (CPU 4×, latency 80 ms, 500000 B/s): 1300 ke 1128 ms. Desktop 1440×900: 916 ke 920 ms. CLS V8 0 pada enam pengukuran. Data simulasi, bukan metrik lapangan.
- Pada 3G sintetis (380 ms, 110000 B/s), Chrome awalnya mengambil thumbnail t0 dan t1 dari hero 390. Setelah pembatasan media, 390 dan 667 mentransfer 549 KiB, 320 reduced motion 504 KiB sebelum scroll. Foto asli muncul saat mendekati album. Anggaran tes 585 KiB, tidak termasuk aset yang baru diminta sesudah scroll.

# V7 | Tatakan, album dan kertas footer

- Chrome lokal, build produksi Next, ESLint, tsc, lima tes Node, gesture, motion, polish dan prints lulus. Belum diuji di HP fisik.
- Cek tampilan album pada 320×568, 375×812, 390×844, 667×320, 738×740, 768×1024, 820×655, 1024×768, 1440×900, 1536×740 dan 1920×925. Tidak ada overflow horizontal dokumen pada sampel itu.
- `node.exe tests/prints.cjs` memeriksa motif unik, fraksi uap SVG, penanda progres, gerak maju dan balik, tinggi halaman dan hit-test. Offset kertas saat 25%, 55% dan 100%: desktop 122/44/0 px, mobile 114/41/0 px, reduced motion tetap 0.
- Cek tambahan: lima detail minuman, hover desktop, tap mobile, fokus delapan tautan footer, ganti ke reduced motion saat halaman terbuka. Periksa motif dan footer statis tanpa JS di 390×844.

# V6 | Transisi navbar dan footer

- Build produksi lokal di 127.0.0.1:3000. Lint, TypeScript, lima tes Node, gesture, motion dan polish lulus di Chrome. Belum diuji di HP fisik.
- Navbar: uji 320×568, 375×320, 390×844, 667×320, 760×740, 761×740, 1024×768, 1536×740, 1920×1080. Transparan saat hero dan poster keluar, terisi saat Menu aktif dan transparan lagi ketika kembali. Periksa fokus Kontak setelah Lokasi dalam panel, Escape, resize, forced colors, dan jarak CTA desktop.
- Footer: enam tujuan internal dibagi menjadi dua kolom yang sejajar. Uji 320, 390 dan 1440px termasuk reduced motion pada 320px. Tidak ada overflow horizontal di sampel tersebut.

# V5 | Navbar, Lokasi dan interaksi

Build lokal Next.js di 127.0.0.1:3000. Lint, typecheck, build, 5 tes awal, gesture, motion dan polish lulus di Chrome. Belum diuji di perangkat fisik.

- Periksa navbar di 320, 390, 667, 760, 761, 1024, 1536 dan 1920px. Uji ukuran logo dan target, jarak ke judul, isi tombol, posisi teks HP, Escape, rotasi, hover dan reduced motion. Uji tap di luar panel dan akses ke Lokasi pada 390×844 dan 667×320. Foto teras hanya muncul di album.
- Aturan kontrol umum sempat menimpa ukuran dan posisi teks mobile. Gaya tautan kini di navigation.css. Di 390×844, teks berukuran 29,25px dan tinggi baris sekitar 63px. Tes polish memeriksa posisi label serta kontras piksel ikon saat menu tertutup dan terbuka dengan forced colors. Kedua ikon semula hilang dan kini terlihat dengan warna sistem ButtonText.
- Uji ulang filter: dalam reproduksi 320px setelah memilih Dessert, membuka dengan ArrowDown lalu Home dan Enter, pointerenter saat daftar bergeser pernah mengembalikan pilihan lama (6 gagal dari 10). Setelah beralih ke pointermove: 0 gagal dari 10. Tes gesture menunggu dua frame setelah Home dan menguji pilihan serta 45 hasil.
- Pada pengukuran tampilan V5, probe 10 viewport 320–1920px tidak menemukan lebar dokumen berlebih. Scrub 320, 375, 390, 768 dan 1440px: puncak overflow 0px. Axe tidak melaporkan temuan di awal dan pada filter di 320, 390 dan 1440px. Cek visual dan keyboard tetap diperlukan.
- Benchmark tampilan sebelum perbaikan terakhir filter: resource awal 582 KiB (V4) dan 583 KiB (V5), 22 request dan CLS 0 pada 375, 390 dan 1440px. Pengukuran laboratorium lokal, bukan jaminan FPS atau Core Web Vitals di lapangan.

# V4 | Verifikasi lokal di Chrome

Build produksi lokal di `127.0.0.1:3000`. `pnpm build`, `pnpm lint`, `pnpm typecheck` dan `TEST_URL=http://127.0.0.1:3000 pnpm test` lulus, termasuk 5 tes harga, aset, jam dan HTML. Bukan deployment.

- `node tests/gesture.cjs` lulus di 390, 1440 dan 320 px. Logo tanpa teks, href Kontak menuju Instagram. Menu ponsel dan Escape, detail pilihan, Menu lengkap, dua papan asli, zoom, cari Dimsum, hasil kosong, kategori Dessert, keyboard, tutup dan pulihkan fokus. Buka foto besar, pindah dengan tombol keyboard, tutup, navigasi footer kembali ke Menu. Tidak mengirim DM atau memverifikasi login pihak ketiga.
- `node tests/motion.cjs` lulus. Posisi panggung dan isinya diuji pada 0%, 25%, 50%, 75%, 100%, kembali ke 0%. Urutan tengah berry, aren, fruty, bericano, butter, berry. Album bergerak ke kiri lalu kembali ke awal, misalnya 0 → 383 → 768 → 1151 → 1535 → 0 px pada layar 390 × 812. Pada reduced motion panggung tidak sticky dan album tidak bergulir sendiri.
- Pemeriksaan tambahan: kedua CTA hero menuju target yang benar. Tujuh bilah latar masuk dari tengah; strip petak tetap bergerak saat diam. Pada perubahan preferensi perangkat, posisi poster berubah dari sticky ke relative dan kembali. Papan tidak diunduh sebelum dialog dibuka, dua tautan papan tersedia tanpa JS.
- Cek geometri di 320, 375, 390, 738, 768, 844, 1024, 1440, 1536 dan 1920 px. Kontak setinggi 44 px. Overflow horizontal maksimum 0 px saat scroll penuh di 320, 375, 390, 768 dan 1440 px. axe tidak mencatat pelanggaran di halaman awal dan filter pada lebar 320, 390 dan 1440 px. Bukan sertifikasi aksesibilitas atau bukti kinerja pada perangkat fisik.
- Perbaikan regresi: batas lapisan bilah menahan overlap 1 px, Escape diteruskan ke dialog saat kategori tertutup, tinggi album menyesuaikan laptop pendek dan selector sticky diprioritaskan di atas posisi relatif dari CSS dasar. Cek fisik Safari iOS, Android kelas bawah dan browser dalam aplikasi sebelum rilis.

## Arsip V3 | Verifikasi lokal

`pnpm build` dan `pnpm start -H 127.0.0.1 -p 3000`, Chrome lokal. Bukan deployment.

- `pnpm lint`, `pnpm typecheck`, `TEST_URL=http://127.0.0.1:3000 pnpm test` lulus (5/5 tes awal). HTML awal memuat seluruh 45 harga dari 10 kategori.
- `node tests/gesture.cjs` lulus di 390, 1440 dan 320 px. Meliputi swipe gelas dan foto, navbar, pencarian, modal, pilihan kategori, keyboard, pengembalian fokus, gambar HD, gerak kotak footer dan tombol animasi. Racik serta tautannya sudah tidak ada. Tidak mengirim pesan keluar.
- `node tests/motion.cjs` lulus. Setelah memilih Dessert, uji tujuh posisi maju dan mundur di 320, 390, 1440 px. Sudut foto masuk −11°, tengah 0°, keluar +10°, kembali −11°. Saat reduced motion di 320 px sudut tetap 0°. Teks roastery tetap pada opacity 1. Overflow maksimum sebelumnya 11 px di 320 dan 14 px di 390, kini 0 px.
- Cek filter terbuka di 320, 370, 390, 412, 738, 768, 912, 1024, 1440, 1536 dan 1920 px: panah tepat di tengah secara vertikal, panel masuk layar. axe tidak melaporkan pelanggaran di 390 dan 1440 px saat panel terbuka. Ini bukan sertifikasi aksesibilitas.
- Sampel scroll penuh di 320, 375, 390, 768 dan 1440 px: tidak ada overflow horizontal. Transfer awal selain HTML 485 KiB di 375, 390 dan 1440 px, tiga konteks per ukuran, 1,67 detik setelah load. CLS 0–0,007. Pengujian lokal paralel bukan jaminan performa di perangkat nyata.
- Sebelum rilis: uji Safari iOS, Android kelas bawah, browser dalam IG/TikTok, izin foto, jadwal libur, DM login dan domain publik.

## Arsip V2 | Verifikasi lokal

`next start` pada 127.0.0.1:3000, bukan deployment. Cuplikan `docs/preview-v2.jpg`.

- Lulus: `pnpm build`, `pnpm lint`, `pnpm typecheck`, `pnpm test` (5/5). Audit dependensi produksi tidak melaporkan advisory. Uji HTML awal: 45 harga, 10 kategori, tautan, header, 404 dan batas jam WIB termasuk pergantian hari.
- Chrome via Playwright Core: `node tests/gesture.cjs` lulus di 390, 1440 serta 320 px (reduced motion). Uji gesture layar sentuh via CDP untuk gelas dan album, perubahan transform saat scroll, posisi navbar, Escape, pencarian kosong/reset, filter kategori, fokus setelah modal, batas bujet, album HD dan footer. Tidak mengirim DM.
- Cek lebar 320, 375, 390, 738, 768, 900, 912, 1024, 1280, 1440, 1920 px: tidak ada overflow horizontal. axe pada halaman 390 dan 1440 px tidak melaporkan pelanggaran. Ini bukan sertifikasi aksesibilitas.
- Tes lokal tiga konteks baru per viewport. Jumlah transfer resource (PerformanceResourceTiming, tidak termasuk dokumen HTML, sebelum scroll, 1,67 detik setelah load) 482 KiB pada 375, 390 dan 1440 px. V1: median 840 KiB di 390 px dan 702 KiB di 1440 px. CLS V2 0–0,009; LCP 420–1000 ms. Pengujian bersamaan, bukan benchmark jaringan seluler atau jaminan kecepatan produksi.
- Sebelum rilis: cek Safari iOS, Android kelas bawah, browser dalam IG/TikTok, izin foto, perubahan hari libur, DM login dan URL publik.
