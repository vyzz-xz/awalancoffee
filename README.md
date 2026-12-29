# Awalan Coffee

Website kedai kopi di Loji, Karawang. Pengunjung bisa membandingkan harga, mengecek jam buka dalam WIB, dan membuka rute ke kedai langsung dari ponsel.

![Beranda Awalan Coffee dengan Matcha Berry di desktop dan pilihan minuman beserta harga di ponsel](docs/preview.jpg)

🔗 **Live Demo:** [https://awalancoffee.vercel.app/](https://awalancoffee.vercel.app/)

## Fitur

- **Menu interaktif.** Cari 45 pilihan makanan dan minuman dalam 10 kategori. Di ponsel, menu lengkap langsung menampilkan daftar harga. Pengunjung juga bisa memperbesar foto menu asli.
- **Produk pilihan.** Lima minuman bergantian muncul di beranda. Pilih salah satunya di bagian menu untuk melihat catatan rasa dan menyiapkan pertanyaan lewat Instagram DM.
- **Kedai dan layanan.** Jelajahi album foto, lihat layanan Roastery dan Coffee Booth, atau buka lokasi di Google Maps. Status buka mengikuti jadwal reguler kedai.
- **Aksesibilitas.** Situs mendukung navigasi keyboard dan `prefers-reduced-motion`. Tautan ke gambar menu tetap tersedia saat JavaScript dinonaktifkan.

## Tech Stack

| Komponen | Teknologi |
| --- | --- |
| Framework | Next.js 16 (App Router) dan React 19 |
| Bahasa | TypeScript |
| Styling | Tailwind CSS 4 dan CSS |
| Animasi | GSAP ScrollTrigger dan Motion for React |
| Tipografi | Instrument Serif, Manrope, dan Caveat melalui `next/font/local` |

## Menjalankan proyek secara lokal

Siapkan **Node.js 24.x** dan **pnpm 12.14.0**. Data menu dan gambar sudah tersedia di repositori, jadi kamu bisa menjalankan situs tanpa database atau berkas `.env`.

1. **Klon repositori.**

   ```sh
   git clone https://github.com/vyzz-xz/awalancoffee.git
   ```

2. **Masuk ke direktori proyek.**

   ```sh
   cd awalancoffee
   ```

3. **Instal dependensi sesuai lockfile.**

   ```sh
   pnpm install --frozen-lockfile
   ```

4. **Jalankan server pengembangan.**

   ```sh
   pnpm dev
   ```

5. **Buka situs di browser** melalui `http://localhost:3000`. Jika port tersebut sudah digunakan, ikuti alamat yang muncul di terminal.

---

## Author

Designed and developed by **Muhamad Hafiz**.

Logo, foto, dan merek dagang tetap menjadi milik pemegang hak masing-masing.

© 2026 Awalan Coffee. All rights reserved.