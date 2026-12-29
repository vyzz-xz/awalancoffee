# Rilis Awalan Coffee

Ikuti [konfigurasi Vercel](../README.md#deploy-ke-vercel) untuk mengimpor repositori GitHub. Gunakan preset Next.js, bukan static export. Simpan variabel lingkungan di Vercel, bukan di repositori.

## Domain produksi

Isi `SITE_URL` dengan alamat utama yang tercantum di **Settings > Domains**. Gunakan format `https://nama-proyek.vercel.app` dan ganti nama proyek dengan domain sebenarnya. Jangan tambahkan path, parameter, atau tanda kutip. Setiap perubahan nilai memerlukan build baru.

Sebelum menerbitkan situs, konfirmasikan harga, jam WIB, titik Maps, akun Instagram dan hak publikasi foto dengan pemilik kedai.

## Server Node atau cek lokal

Gunakan Node 24 dan pnpm 12.14.0. Di Git Bash, dari root project:

```sh
pnpm install --frozen-lockfile
pnpm lint
pnpm build
pnpm typecheck
pnpm start -H 127.0.0.1 -p 3000
```

Untuk server sendiri, tetapkan `SITE_URL` sebelum build dan saat runtime. Tempatkan HTTPS reverse proxy di depan proses Node. Jangan jalankan build di direktori yang masih melayani traffic. Gunakan direktori release terpisah.

Di terminal lain, dengan Chrome lokal tersedia:

```sh
export TEST_URL=http://127.0.0.1:3000
pnpm test
for t in gesture motion prints polish journey final scenes; do node "tests/$t.cjs" || exit 1; done
```

## Cek sesudah deploy

- `/`, `/icon.png?v=2`, `/share.jpg`, `/robots.txt` dan `/sitemap.xml` harus berhasil. Periksa canonical, `og:image` dan sitemap mengarah ke domain utama. Cek URL yang tidak ada menghasilkan 404.
- Coba Lihat Menu > Menu lengkap, cari Dimsum, cek foto Makanan dan zoom, lalu kembali ke daftar. Cek fokus setelah Escape, buka/tutup album dan coba Maps dan DM tanpa mengirim pesan tes.
- Uji Safari iOS dan Chrome Android. Minta calon pengunjung mencari harga non-kopi, makanan, jam buka, rute dan kontak untuk pernikahan tanpa arahan.
- Jika ada regresi, promosikan deployment terakhir yang diketahui baik atau arahkan proxy ke release sebelumnya. Kembalikan `SITE_URL` bila domain berubah, lalu cek ulang daftar di atas.
