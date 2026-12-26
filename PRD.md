# Awalan Coffee | Product requirements v2

## Masalah dan tujuan
Orang yang lihat Awalan di TikTok atau Instagram perlu menggulir banyak unggahan sebelum tahu mau pesan apa dan harus ke mana. Satu halaman berbahasa Indonesia di bio memberi mereka pilihan rasa, suasana kedai, jalur untuk tanya pesanan, dan rute ke Jl. Raya Pangkalan, Loji, Karawang.

Keberhasilan bisnis setelah rilis: bandingkan jumlah DM yang menyebut menu web, permintaan booth dan transaksi yang menyebut website setiap minggu terhadap catatan sebelum rilis. Gunakan hitungan agregat oleh staf. Jika kelak disetujui, ukur rasio klik Maps dan DM per kunjungan dengan analitik tanpa identitas. Klik bukan bukti penjualan. V2 tidak memasang pelacak.

## Alur dan prioritas
1. P0. Pengunjung dari bio langsung melihat logo, tagline asli, lokasi dan minuman asli. Ganti produk lewat geser atau tombol tanpa pindah halaman. Tidak ada intro penghalang.
2. P0. Lihat menu lengkap beserta harga, baca profil rasa dan salin teks pertanyaan untuk produk yang dipilih. Pengunjung sendiri membuka DM dan mengirim pesan. Tidak ada transaksi otomatis. Jika clipboard ditolak, teks tetap bisa disalin manual.
3. P0. Buka tautan Maps resmi dari bagian atas dan alamat kedai tanpa izin lokasi. Tautan alternatif ke profil Instagram jika DM minta login.
4. P1. Cerita pertemuan di Loji, coffee booth untuk acara, dan katalog biji Awalan Roastery dengan tautan masing-masing. Foto harus dari kanal yang disediakan, bukan stok kedai lain.

## V2: dari poster ke meja
- Menu: 45 produk dalam 10 kategori dari dua gambar menu. Cari nama/varian, pilih kategori, pulihkan pencarian kosong, buka detail dan salin pertanyaan. Harga di `app/menu.json` dalam rupiah.
- Racik berdua: pilih batas Rp30.000, Rp40.000 atau Rp50.000. Tampilkan satu minuman dan satu makanan, total tidak melebihi batas. Ganti kombinasi, lalu tanya kedua produk melalui Instagram. Tidak ada harga paket atau diskon.
- Navigasi tetap terlihat, merapat setelah scroll dan menandai bagian aktif. Status dihitung menurut jadwal reguler WIB dari screenshot: Senin sampai Jumat 06.30–23.00, Sabtu 06.30–00.00, Minggu 10.00–00.00. Bukan data langsung dari kasir. Hari libur bisa berbeda.
- Cerita Kami: enam foto kedai dan acara, geser atau gunakan tombol, buka resolusi besar sesuai permintaan. Footer menampilkan nota jam buka, Maps, Instagram dan TikTok @awalan.coffee. Scrollbar disembunyikan, gulir tetap native.

## Acceptance dan pengujian
- Satu h1. Isi utama, menu dan tautan keluar tersedia di HTML awal. Halaman tetap bisa dibaca tanpa animasi. Uji klik, swipe, keyboard, Escape, kembali fokus dan reduced motion di Chromium lokal. Cek 320, 375, 390, tablet, laptop pendek dan desktop: tidak ada overflow horizontal, target sentuh minimal 44px, kontras teks normal minimal 4.5:1.
- Foto WebP lokal punya dimensi. Target setelah rilis p75 LCP ≤2,5 dtk, CLS ≤0,1 dan INP ≤200 ms; butuh data lapangan. Periksa console, header, respons 404 dan HTML pada production server lokal.
- TypeScript strict, lint, build dan tes smoke lulus. Tinjau audit dependensi. Tidak ada form, embed pihak ketiga, penyimpanan data pelanggan atau URL tujuan dari input pengguna. Larang framing, sniffing dan akses sensor yang tidak perlu.

## Pelaksanaan
Next.js 16 App Router, React 19, Tailwind 4, Google Fonts lokal, Motion untuk interaksi, GSAP ScrollTrigger untuk kedalaman saat menggulir. Di `app/` simpan halaman, metadata, data kurasi dan komponen. Simpan aset turunan di `public/`, tes di `tests/`. Gunakan komponen PascalCase, data statis readonly dan nama aksi eksplisit, misalnya `const maps = "https://maps.app.goo.gl/SZQGbaHgNe3AUsZq5" as const;`. Lockfile pnpm. Jalankan `pnpm install --frozen-lockfile`, `pnpm dev`, `pnpm lint`, `pnpm typecheck`, `pnpm build`, `pnpm start`, lalu `pnpm test` di terminal kedua.

## Batas rilis
Selalu pertahankan logo sumber. Verifikasi izin foto termasuk orang di dalamnya, ketersediaan produk, ejaan, layanan booth, tautan DM dan domain HTTPS bersama pemilik sebelum publikasi. Harga, jam buka dan TikTok sesuai materi dari pengguna. WhatsApp belum tersedia. Jangan mengarang review, promo, nomor atau klaim penjualan. Di luar v2: checkout, CMS, akun, pengiriman, pembayaran, deploy dan integrasi analitik. Minta persetujuan sebelum menambah layanan atau mengumpulkan data.
