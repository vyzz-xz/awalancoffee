# Awalan Coffee

Website kedai kopi di Loji, Karawang. Pengunjung bisa membandingkan harga, mengecek jam buka dalam WIB, dan membuka rute ke kedai langsung dari ponsel.

[Deploy ke Vercel](#deploy-ke-vercel) · [Jalankan secara lokal](#jalankan-secara-lokal) · [Perbarui konten](#perbarui-konten) · [Pengujian](#pengujian)

![Beranda Awalan Coffee dengan Matcha Berry di desktop dan pilihan minuman beserta harga di ponsel](docs/preview.jpg)

## Fitur

- **Menu interaktif.** Cari 45 pilihan makanan dan minuman dalam 10 kategori. Di ponsel, menu lengkap langsung menampilkan daftar harga. Pengunjung juga bisa memperbesar foto menu asli.
- **Produk pilihan.** Lima minuman bergantian muncul di beranda. Pilih salah satunya di bagian menu untuk melihat catatan rasa dan menyiapkan pertanyaan lewat Instagram DM.
- **Kedai dan layanan.** Jelajahi album foto, lihat layanan Roastery dan Coffee Booth, atau buka lokasi di Google Maps. Status buka mengikuti jadwal reguler kedai.
- **Aksesibilitas.** Situs mendukung navigasi keyboard dan `prefers-reduced-motion`. Tautan ke gambar menu tetap tersedia saat JavaScript dinonaktifkan.

Proyek ini menggunakan Next.js 16 (App Router), React 19, TypeScript, dan Tailwind CSS 4. GSAP ScrollTrigger mengatur animasi saat halaman digulir, sedangkan Motion menangani interaksi di katalog.

## Deploy ke Vercel

1. Buka [Vercel New Project](https://vercel.com/new), hubungkan GitHub, lalu impor `vyzz-xz/awalancoffee`.
2. Pastikan branch `main` memuat perubahan yang ingin diterbitkan. Gunakan pengaturan berikut:

   | Pengaturan | Nilai |
   | --- | --- |
   | Framework Preset | Next.js |
   | Root Directory | `./` |
   | Node.js | `24.x` |
   | Install Command | `pnpm install --frozen-lockfile` |
   | Build Command | `pnpm build` |
   | Output Directory | Bawaan Next.js |

3. Di **Environment Variables**, atur `ENABLE_EXPERIMENTAL_COREPACK=1` untuk Production dan Preview agar [Vercel menggunakan versi pnpm proyek](https://vercel.com/docs/package-managers). Untuk Production, isi `SITE_URL` dengan alamat HTTPS utama situs, tanpa path atau parameter.
4. Pilih **Deploy**. Jika domain baru diketahui setelah deploy pertama, simpan `SITE_URL` di pengaturan proyek, lalu pilih **Redeploy**.

> Aplikasi membaca `SITE_URL` saat build. Tanpanya, situs tetap berjalan, tetapi sitemap tidak memuat URL halaman dan metadata tidak menyertakan tautan canonical atau gambar Open Graph.

Lihat [panduan rilis](docs/DEPLOY.md) untuk pemeriksaan domain, pengujian di ponsel, dan rollback.

## Jalankan secara lokal

Gunakan Node.js 24.x dan pnpm 12.14.0 sesuai [package.json](package.json). Data menu dan gambar tersimpan di repositori, jadi pengembangan lokal tidak memerlukan database atau berkas `.env`.

```sh
git clone https://github.com/vyzz-xz/awalancoffee.git
cd awalancoffee
pnpm install --frozen-lockfile
pnpm dev
```

Buka [localhost:3000](http://localhost:3000). Untuk menguji metadata, isi `SITE_URL` di `.env.local` sebelum menjalankan build.

## Perbarui konten

| Konten | Berkas |
| --- | --- |
| Kategori, nama, harga, dan varian | [app/menu.json](app/menu.json) |
| Papan menu asli | [Minuman](public/menu-minuman.png) dan [makanan](public/menu-makanan.png) |
| Minuman pilihan, media sosial, dan Google Maps | [app/data.ts](app/data.ts) |
| Jadwal WIB dan jam buka di data terstruktur | [app/hours.ts](app/hours.ts) dan [app/page.tsx](app/page.tsx) |
| Foto dan keterangan album | [public/album](public/album) dan [app/gallery.tsx](app/gallery.tsx) |

Saat harga berubah, perbarui katalog dan gambar menu yang terkait. Sesuaikan juga jumlah item dan total harga yang diharapkan [tes katalog](tests/v2.test.mjs) jika datanya berubah.

## Pengujian

Hentikan `pnpm dev` sebelum membuat build produksi. Jalankan dari direktori utama proyek:

```sh
pnpm lint
pnpm build
pnpm typecheck
pnpm start -H 127.0.0.1 -p 3000
```

Biarkan server berjalan. Di terminal kedua, jalankan `pnpm test` untuk memeriksa HTML, aset, harga, dan jadwal. Untuk menguji alur menu dengan Chrome lokal, jalankan `node tests/final.cjs`.

[Catatan pengujian](docs/QA.md) · [Desain dan sumber aset](docs/DESIGN.md) · [Lingkup produk](docs/PRD.md)