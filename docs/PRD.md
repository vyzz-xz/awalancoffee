# Awalan Coffee | Lingkup produk

Lihat [ringkasan produk](PRODUCT.md) dan [kriteria rilis terbaru](#kriteria-rilis-v9). Bagian versi sebelumnya mencatat perkembangan desain.

## Masalah dan tujuan
Orang yang lihat Awalan di TikTok atau Instagram perlu menggulir banyak unggahan sebelum tahu mau pesan apa dan harus ke mana. Satu halaman berbahasa Indonesia di bio memberi mereka pilihan rasa, suasana kedai, jalur untuk tanya pesanan, dan rute ke Jl. Raya Pangkalan, Loji, Karawang.

Keberhasilan bisnis setelah rilis: bandingkan jumlah DM yang menyebut menu web, permintaan booth dan transaksi yang menyebut website setiap minggu terhadap catatan sebelum rilis. Gunakan hitungan agregat oleh staf. Jika kelak disetujui, ukur rasio klik Maps dan DM per kunjungan dengan analitik tanpa identitas. Klik bukan bukti penjualan. V5 tidak memasang pelacak.

## Alur dan prioritas
1. P0. Pengunjung dari bio langsung melihat logo, tagline asli, lokasi dan minuman asli. Gulir untuk mengganti gelas pada poster. Tombol Lihat Menu dan Intip Kedai melewati urutan tersebut. Navbar menggunakan logo tunggal dan Kontak ke Instagram. Tidak ada intro penghalang.
2. P0. Lihat menu lengkap beserta harga, baca profil rasa dan salin teks pertanyaan untuk produk yang dipilih. Pengunjung sendiri membuka DM dan mengirim pesan. Tidak ada transaksi otomatis. Jika clipboard ditolak, teks tetap bisa disalin manual.
3. P0. Buka tautan Maps resmi dari bagian Lokasi di dekat alamat kedai tanpa izin lokasi. Tautan alternatif ke profil Instagram jika DM minta login.
4. P1. Cerita pertemuan di Loji, coffee booth untuk acara, dan katalog biji Awalan Roastery dengan tautan masing-masing. Foto harus dari kanal yang disediakan, bukan stok kedai lain.

## V5: dari poster ke meja
- Menu: lima foto minuman di halaman utama. Buka Menu lengkap untuk memperbesar dua papan harga asli atau mencari di daftar teks: 45 produk dalam 10 kategori dari dua gambar menu. Cari nama/varian, pilih kategori, pulihkan pencarian kosong, buka detail dan salin pertanyaan. Harga di `app/menu.json` dalam rupiah.
- Filter kategori: panel dua kolom dengan jumlah produk, centang kategori aktif dan panah berputar. Bisa digunakan lewat sentuhan, mouse, tombol panah, Home/End, Enter dan Escape. Pesan ditujukan untuk satu produk. Bagian Racik dan tautan navigasinya dihapus.
- Gerak mengikuti scroll dua arah dari hero, menu, galeri hingga roastery dan footer. Ikuti preferensi reduced motion perangkat tanpa tombol tambahan. Untuk layar pendek gunakan alur biasa.
- Navbar tetap terlihat dan transparan selama hero. Latar marun muncul saat Menu aktif atau panel dibuka. Logo 36px di desktop dan 30px di HP merapat saat scroll, dengan target minimal 44px. Kontak berwarna krem solid, menuju Instagram. Di ponsel, Kontak ditempatkan setelah Lokasi di dalam panel. Daftar bagian terbuka dalam satu panel yang bisa ditutup dengan Escape atau ketuk di luar. Bagian aktif ditandai, termasuk Layanan. Status dihitung menurut jadwal reguler WIB dari screenshot: Senin sampai Jumat 06.30–23.00, Sabtu 06.30–00.00, Minggu 10.00–00.00. Bukan data langsung dari kasir. Hari libur bisa berbeda.
- Cerita Kami: enam foto kedai dan acara, bergerak ke kiri saat gulir turun, tanpa tombol panah atau tautan sosial. Foto dapat diperbesar. Roastery dan booth memakai latar krem yang sama hingga pembatas petak. Lokasi menampilkan alamat, jam buka dan Maps tanpa foto. Footer menampilkan dua kolom berisi tiga tautan per kolom (Roastery dan Coffee Booth terpisah), Instagram dan TikTok @awalan.coffee. Scrollbar disembunyikan, gulir tetap native.

## Acceptance dan pengujian
- Satu h1. Isi utama, menu dan tautan keluar tersedia di HTML awal. Halaman tetap bisa dibaca tanpa animasi. Uji hover pada pointer presisi, feedback sentuh tanpa ketergantungan pada hover, klik, swipe, keyboard, Escape, kembali fokus dan reduced motion di Chromium lokal. Cek 320, 375, 390, tablet, laptop pendek dan desktop: tidak ada overflow horizontal, target sentuh minimal 44px, kontras teks normal minimal 4.5:1.
- Foto WebP lokal punya dimensi. Target setelah rilis p75 LCP ≤2,5 dtk, CLS ≤0,1 dan INP ≤200 ms; butuh data lapangan. Periksa console, header, respons 404 dan HTML pada production server lokal.
- TypeScript strict, lint, build dan tes smoke lulus. Tinjau audit dependensi. Tidak ada form, embed pihak ketiga, penyimpanan data pelanggan atau URL tujuan dari input pengguna. Larang framing, sniffing dan akses sensor yang tidak perlu.

## Pelaksanaan
Next.js 16 App Router, React 19, Tailwind 4, Google Fonts lokal, Motion untuk interaksi, GSAP ScrollTrigger untuk kedalaman saat menggulir. Di `app/` simpan halaman, metadata, data kurasi dan komponen. Simpan aset turunan di `public/`, tes di `tests/`. Gunakan komponen PascalCase, data statis readonly dan nama aksi eksplisit, misalnya `const maps = "https://maps.app.goo.gl/SZQGbaHgNe3AUsZq5" as const;`. Lockfile pnpm. Jalankan `pnpm install --frozen-lockfile`, `pnpm dev`, `pnpm lint`, `pnpm typecheck`, `pnpm build`, `pnpm start`, lalu `pnpm test` di terminal kedua.

## Batas rilis
Selalu pertahankan logo sumber. Verifikasi izin foto termasuk orang di dalamnya, ketersediaan produk, ejaan, layanan booth, tautan DM dan domain HTTPS bersama pemilik sebelum publikasi. Harga, jam buka dan TikTok sesuai materi dari pengguna. WhatsApp belum tersedia. Jangan mengarang review, promo, nomor atau klaim penjualan. Di luar v6: checkout, CMS, akun, pengiriman, pembayaran, deploy dan integrasi analitik. Minta persetujuan sebelum menambah layanan atau mengumpulkan data.

## Detail visual V7

Lima minuman punya motif masing-masing. Ilustrasi album dan footer mengikuti scroll dua arah tanpa menutupi teks, menangkap klik atau memerlukan pin tambahan. Tampilkan motif statis saat gerak dibatasi.



## V8 | Dari poster ke meja

- Transisi mengikuti ruang gulir poster yang ada. Batasi ke baris pertama Menu dan gunakan posisi akhir bila gerak dikurangi atau layar pendek.
- Lima detail pilihan memakai foto serta motif masing-masing. Harga, deskripsi, salin pesan dan DM tetap tersedia; produk lain menggunakan detail teks.
- Roastery menampilkan enam tahap, Booth memakai foto undangan, Lokasi memuat ilustrasi tanpa mengarang patokan. Gunakan tautan Maps resmi.
- Pertahankan kursor native, WebP lokal, data katalog dan akses keyboard. Target transfer produksi saat dibuka di viewport uji: kurang dari 585 KiB termasuk HTML. Tunda media jauh tanpa menghilangkan akses tanpa JavaScript.

## Kriteria rilis V9

- Setelah Lihat Menu, tombol Menu lengkap dapat diketuk tanpa menggulir lagi di HP. Daftar harga langsung terbuka di lebar hingga 760 px, sedangkan gambar menu tersedia di tab Minuman dan Makanan.
- Nama pada poster mengikuti produk tengah. Motif tatakan terlihat tanpa hover. Detail mengangkat produk yang dipilih, bisa ditutup dengan Escape dan mengembalikan fokus.
- Album memiliki kontrol dua arah dan nomor foto. Ikon Roastery mengikuti tahap. Tidak ada dependensi baru atau pin tambahan. Pertahankan batas transfer dan fallback V8.
