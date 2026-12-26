# Awalan: poster kedai

ENERGY 3 / RHYTHM 3 / MOTION 3. Pertahankan tema identitas tetap agar tautan dari Instagram langsung terasa seperti kelanjutan unggahan kedai.

- Tinta `#58000D` dan kertas `#FFF1DB` (krem menu) dan putih `#FEFEFE` dari brief menjadi latar dan teks bergantian. Sorot marun lebih terang memisahkan bayangan gelas dari poster. Tekstur cetak halus dan tepi petak meminjam ritme papan menu dalam referensi, bukan menyalin layout.
- Instrument Serif memberi ruang untuk tagline dua baris. Italic menekankan nama Awalan; Manrope untuk alamat, menu dan CTA yang dibaca cepat. Caveat hanya untuk catatan rasa/nama dan foto. Semua Google Fonts dilayani lokal lewat next/font dan Fontsource.
- Hero simetris: judul tetap, lima foto bergantian menempati posisi utama, dua tombol pintas. Lihat Menu untuk membandingkan harga; Intip Kedai membawa pengunjung yang penasaran dengan suasana langsung ke album. Nama dan harga tidak ikut bergeser di hero.
- Menu pilihan memakai warna latar yang mengambil nada dari minuman. Papan menu asli baru dimuat saat dibuka. Daftar teks tetap tersedia dalam dialog untuk membaca dan memfilter tanpa memperbesar gambar.
- GSAP ScrollTrigger mengatur urutan gelas, lapisan latar bertahap, pergeseran album, bingkai Lime Bloom dan cap lokasi. Motion mengatur dialog gambar dan kategori. Tidak ada intersepsi wheel. Reduced motion mematikan efek dan menyisakan galeri horizontal manual. Tinggi dan lebar foto dibatasi agar sticky tidak menyembunyikan album di laptop pendek.
- Roastery dan layanan acara berbagi latar sampai petak bergerak. Foto teras berbentuk kartu pos menghubungkan alamat dan jam buka. Footer merapatkan huruf dan mengulangi navigasi.

## Asal aset
Logo milik pengguna `logo.webp` tetap utuh. `mark.webp` dan `icon.png` turunannya. `grain.webp` adalah noise buatan lokal. `share.jpg` adalah komposisi hero dari aset tersebut. SVG digambar di komponen. Foto merupakan salinan olahan unggahan publik [@awalan.coffee](https://www.instagram.com/awalan.coffee/), bukan hotlink. Konfirmasi hak publikasi sebelum rilis.

| WebP | Post | Pengolahan |
|---|---|---|
| butter | https://www.instagram.com/awalan.coffee/p/Dfyi5OcyjtX/ | potong gelas, bersihkan titik penunjuk |
| aren, berry, bericano | https://www.instagram.com/awalan.coffee/p/Df1DWZ4SvSe/ | pisahkan gelas dari nampan, alpha mask |
| fruty | https://www.instagram.com/awalan.coffee/p/Dg1gGKgSViN/ | alpha mask |
| booth | https://www.instagram.com/awalan.coffee/p/DgmuCw0kjfu/ | resize |
| loji | https://www.instagram.com/awalan.coffee/reel/Dgmkr41S2yk/ | cover publik, tanpa audio |
| lime | https://www.instagram.com/awalan.coffee/p/Df1FNJeSGPC/ | resize |

Foto tiga racikan di nampan beresolusi efektif sekitar 229×310 per gelas. Minta foto individual beresolusi lebih tinggi untuk layar besar. Tidak ada stok pihak ketiga.

## Album
`public/album` memuat WebP lokal. Awalan `t` adalah thumbnail hingga 728 px, versi besar diminta saat lightbox dibuka; foto teras juga dipakai di Lokasi. Tidak menyertakan audio atau pemutar eksternal.
- 0, 1, 2 dan 5: [Reel malam mingguan](https://www.instagram.com/awalan.coffee/reel/Dfwn9jfSDFv/), frame 3, 19, 15 dan 5 detik, 1276×718.
- 3 dan 4: [album booth](https://www.instagram.com/awalan.coffee/p/DgmuCw0kjfu/), 1800×1200.
