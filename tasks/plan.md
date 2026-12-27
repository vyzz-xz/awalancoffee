# Rencana
Satu alur dari bio ke kedai. Siapkan aset dan bukti sumber, tes alur, bangun HTML statis dahulu, lalu tambahkan interaksi, animasi dan metadata. Validasi di server produksi lokal. Risiko: tautan CDN kedaluwarsa (pakai salinan WebP), resolusi produk (mask manual dan cek visual), DM perlu login (sediakan profil), animasi berat (transform saja dan reduced motion).

## V4: Dari gelas ke kedai (Persuade)
Logo tunggal dan kontak Instagram. Hero simetris dengan tiga gelas bergantian dari lima foto, tanpa nama atau harga. Lihat Menu dan Intip Kedai melewati panggung. Dua adegan sticky berjarak terbatas: rotasi gelas dan perjalanan album. Hindari intersepsi wheel. Fallback ke poster dan album manual bila layar pendek atau reduced motion. Pertahankan informasi harga dan pemesanan dalam dialog agar halaman utama singkat. Gabungkan roastery dan acara. Penutup seperti kartu pos Loji dengan navigasi rapat. Uji anchor, posisi gerak, zoom, navigasi keyboard, foto asli, dan overflow di build produksi.

## V5: Satu bilah, satu panel
Pertahankan identitas marun dan navigasi native. Satukan kontrol dalam bilah dengan sudut lembut; buka daftar mobile di dalam bingkai yang sama. Gunakan garis tinta untuk bagian aktif, sapuan warna pada CTA dan gerak foto yang tidak menggeser target. Lokasi ditata seperti jam kedai tercetak. Tidak ada foto kedua, library tambahan atau pengambilalihan scroll.

## V6: Dari poster ke menu
Gunakan bagian aktif sebagai batas warna navbar, bukan jarak dari puncak. Uji hero saat diam, tengah, akhir, masuk Menu dan kembali. Kontak tetap satu tautan, berada di panel yang dapat digulir setelah Lokasi di HP. Footer kertas krem bertepi melengkung dan cap cangkir mengapit identitas kedai dengan dua kolom setara. Pisahkan tujuan Roastery dan Coffee Booth. Cek di Chrome produksi dan reduced motion.

## V7: Dari tatakan gelas ke buku sketsa Loji
Landing untuk pengunjung kedai, gaya cetak dua tinta, ENERGY 3 / RHYTHM 3 / MOTION 3. Buat lima motif vektor yang berbeda di tepi tatakan (catalog, CSS); putar saat hover dan fokus. Ikuti album dengan garis uap cangkir dan motif ranting kopi (gallery, scroll). Tutup dengan kertas footer naik dari bawah, cap mendarat dan tautan tetap terjangkau. Gunakan timeline lama, tanpa pin atau paket tambahan. Uji Chrome maju, balik, ponsel, desktop, gerak terbatas dan tanpa JS.

## V8: Gelas dari poster ke meja
Fokus: pindahkan gelas ke tatakan Menu (scroll.tsx, stage, CSS). Ukur posisi akhir saat layout berubah. Jangan menambah pin. Detail lima produk mengikuti motif tatakan (catalog, coaster); produk lain tetap memakai teks. Uji klik, keyboard dan harga.

Gambarkan proses kopi dengan sketsa berurutan, foto booth keluar dari amplop dan denah ilustratif dengan pin (page, CSS dan scroll). Tautan layanan, Maps dan jam harus selalu terbaca. Gunakan SVG, WebP lokal dan GSAP yang ada. Tanpa kursor kustom atau SDK peta. Batasi gerak di layar pendek dan reduced motion. Bandingkan resource produksi dengan V7. Uji desktop, tablet, HP dan landscape dengan Playwright, termasuk lint, tsc dan tes proyek.