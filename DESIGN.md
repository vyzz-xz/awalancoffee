# Awalan: poster kedai

ENERGY 3 / RHYTHM 3 / MOTION 3. Pertahankan tema identitas tetap agar tautan dari Instagram langsung terasa seperti kelanjutan unggahan kedai.

- Tinta `#58000D` dan kertas `#FFF1DB` (krem menu) dan putih `#FEFEFE` dari brief menjadi latar dan teks bergantian. Sorot marun lebih terang memisahkan bayangan gelas dari poster. Tekstur cetak halus dan tepi petak meminjam ritme papan menu dalam referensi, bukan menyalin layout.
- Instrument Serif memberi ruang untuk tagline dua baris. Italic menekankan nama Awalan; Manrope untuk alamat, menu dan CTA yang dibaca cepat. Caveat hanya untuk catatan rasa/nama dan foto. Semua Google Fonts dilayani lokal lewat next/font dan Fontsource.
- Foto gelas asli jadi aksen warna. Biji, goresan, dan panah gambar tangan menghubungkan label dengan gelas. Panah diagonal menandai pindah layanan, panah lurus menunjukkan arah navigasi. Tombol utama solid; link sekunder ringan; foto dicetak bersudut kecil, bukan deretan kartu. Bayangan hanya untuk benda di atas kertas dan panel.
- Gutter desktop 6,7vw, tablet 5vw, HP 6vw. Jeda besar memisahkan poster, daftar racikan, foto pertemuan dan ruang sangrai; daftar rapat memudahkan perbandingan. Di HP papan menu satu kolom, dengan harga sejajar kanan.
- Motion membaca gesture dan menukar gelas. Stempel dan gelas punya kedalaman berbeda. Nota miring untuk anggaran dan jadwal, cetakan foto membuka seperti kipas dan huruf footer muncul berurutan. Navbar merapat agar tidak menutupi isi. GSAP mengikuti scroll gelas, biji dan foto tanpa mengunci layar. Garis tanda tangan ditarik saat masuk. Tanpa autoplay. Reduced motion melepas parallax dan transisi.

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

## Album v2
`public/album` memuat WebP lokal. Awalan `t` adalah thumbnail hingga 728 px, yang lain baru diminta saat lightbox dibuka. Tidak menyertakan audio atau pemutar eksternal.
- 0, 1, 2 dan 5: [Reel malam mingguan](https://www.instagram.com/awalan.coffee/reel/Dfwn9jfSDFv/), frame 3, 19, 15 dan 5 detik, 1276×718.
- 3 dan 4: [album booth](https://www.instagram.com/awalan.coffee/p/DgmuCw0kjfu/), 1800×1200.
