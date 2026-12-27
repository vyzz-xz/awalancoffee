# Awalan Coffee

Landing page lokal untuk kedai di Loji, Karawang. Next.js App Router, React, Tailwind CSS, GSAP ScrollTrigger dan Motion. PRD.md berisi ruang lingkup dan kriteria rilis, DESIGN.md memuat sumber foto, QA.md mencatat pengujian.

## Menjalankan

Gunakan pnpm sesuai `packageManager` di package.json. Jalankan `pnpm install --frozen-lockfile` lalu `pnpm dev`. Untuk preview produksi, hentikan server dev, jalankan `pnpm build` lalu `pnpm start -H 127.0.0.1 -p 3000`. Jangan membangun ulang saat server masih memakai `.next`.

## Konten

- `app/data.ts`: lima minuman pilihan dan tujuan kontak. `app/hours.ts`: jadwal reguler WIB.
- `public/menu-minuman.png` dan `public/menu-makanan.png` adalah dua gambar sumber. Saat harga berubah, perbarui juga `app/menu.json` untuk pencarian, akses pembaca layar dan detail.
- `app/scroll.tsx` menghubungkan progres gulir dengan gelas, album dan ilustrasi. `app/motion.css` mengatur durasi sticky dan fallback. Cek tinggi viewport saat mengubah breakpoint di kedua file.

## Pengujian

Jalankan `pnpm lint` dan `pnpm typecheck`. Dengan server lokal aktif: `TEST_URL=http://127.0.0.1:3000 pnpm test` (Git Bash), `node tests/gesture.cjs`, `node tests/motion.cjs`, lalu `node tests/polish.cjs` untuk ukuran, hover dan fokus navbar. Tiga yang terakhir memakai Playwright Core dan Chrome lokal. Untuk melihat perubahan, gulir pelan dari atas atau langsung pilih Intip Kedai. Reduced motion memakai tampilan statis dengan album geser manual.