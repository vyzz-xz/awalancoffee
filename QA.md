# V2 | Verifikasi lokal

`next start` pada 127.0.0.1:3000, bukan deployment. Cuplikan `docs/preview-v2.jpg`.

- Lulus: `pnpm build`, `pnpm lint`, `pnpm typecheck`, `pnpm test` (5/5). Audit dependensi produksi tidak melaporkan advisory. Uji HTML awal: 45 harga, 10 kategori, tautan, header, 404 dan batas jam WIB termasuk pergantian hari.
- Chrome via Playwright Core: `node tests/gesture.cjs` lulus di 390, 1440 serta 320 px (reduced motion). Uji gesture layar sentuh via CDP untuk gelas dan album, perubahan transform saat scroll, posisi navbar, Escape, pencarian kosong/reset, filter kategori, fokus setelah modal, batas bujet, album HD dan footer. Tidak mengirim DM.
- Cek lebar 320, 375, 390, 738, 768, 900, 912, 1024, 1280, 1440, 1920 px: tidak ada overflow horizontal. axe pada halaman 390 dan 1440 px tidak melaporkan pelanggaran. Ini bukan sertifikasi aksesibilitas.
- Tes lokal tiga konteks baru per viewport. Jumlah transfer resource (PerformanceResourceTiming, tidak termasuk dokumen HTML, sebelum scroll, 1,67 detik setelah load) 482 KiB pada 375, 390 dan 1440 px. V1: median 840 KiB di 390 px dan 702 KiB di 1440 px. CLS V2 0–0,009; LCP 420–1000 ms. Pengujian bersamaan, bukan benchmark jaringan seluler atau jaminan kecepatan produksi.
- Sebelum rilis: cek Safari iOS, Android kelas bawah, browser dalam IG/TikTok, izin foto, perubahan hari libur, DM login dan URL publik.
