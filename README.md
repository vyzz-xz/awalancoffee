# Awalan Coffee

Jalankan di Node 24 dan pnpm 12.14.0. Dari `C:\awalancoffee`:

```sh
pnpm install --frozen-lockfile
pnpm dev
```

Buka http://localhost:3000. Untuk verifikasi produksi, hentikan dev, lalu:

```sh
pnpm lint
pnpm typecheck
pnpm audit
pnpm build
pnpm start
```

Jalankan `pnpm test` dari terminal kedua. Untuk simulasi swipe, keyboard, pencarian dan rekomendasi pada Chrome yang terpasang lokal, jalankan `node tests/gesture.cjs`. Jika server memakai port lain, set `TEST_URL` ke origin lokal tersebut. Tes membaca aset dan menguji HTML, link internal, header dan 404 dari server asli.

## Mengubah konten

- `app/menu.json`: daftar harga dalam rupiah. Samakan nama yang diubah dengan kurasi `app/data.ts` dan pasangan di `app/catalog.tsx`, kemudian sesuaikan uji harga. Katalog dan total rekomendasi membaca harga yang sama.
- `app/hours.ts`: menit WIB sejak tengah malam, 1440 untuk tutup di akhir hari. Sinkronkan jam di JSON-LD `app/page.tsx` dan tes batas hari di `tests/v2.test.mjs`. `app/visit.tsx` menampilkan jadwal dan status. Jadwal tidak mendeteksi hari libur atau perubahan mendadak.
- `app/gallery.tsx`: keterangan foto. Lihat asal aset di `DESIGN.md`. Pastikan `public/album` menyertakan kedua ukuran.

- `app/data.ts`: nama, tipe dan deskripsi minuman serta profil, DM, roastery dan Maps. Foto gelas transparan ada di `public/{id}.webp`. ID harus unik dan daftar tidak boleh kosong. Perbarui tes aset kalau kurasi berubah.
- `app/page.tsx`: tagline, cerita, lokasi dan JSON-LD. `app/catalog.tsx`: highlight menu, dialog dan template pesan. `app/stage.tsx`: carousel. `app/scroll.tsx`: GSAP yang dimuat setelah hidrasi. `app/globals.css`: layout, warna, keyframes dan reduced motion.
- `PRD.md` memuat acceptance criteria dan batas peluncuran. `DESIGN.md` memuat sumber visual. `QA.md` mencatat hasil uji.

## Sebelum online

Minta pemilik cek izin penggunaan foto, nama, kategori dan deskripsi rasa, menu aktif dan kanal pemesanan. Hindari memakai deskripsi ini sebagai daftar bahan/alergen. Uji Instagram di HP yang login, termasuk link `ig.me`, sorotan dan DM. Situs tidak mengirim pesan sendiri. Tidak ada analytics atau backend transaksi.

Set `SITE_URL` ke origin HTTPS final tanpa path **sebelum build** untuk canonical, metadata sosial, sitemap dan robots. Tanpa domain tidak ada canonical dan sitemap kosong. `public/share.jpg` adalah gambar statis untuk share; perbarui saat mengganti hero. Gunakan Next.js server di belakang TLS. CSP membatasi framing, objek, aksi form, handler atribut, sumber gambar dan font; belum membatasi semua inline script Next. Uji ulang header di host final. Tidak ada secret yang dibutuhkan.
