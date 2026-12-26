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
