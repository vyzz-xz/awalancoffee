# Awalan: poster kedai

ENERGY 3 / RHYTHM 3 / MOTION 3. Pertahankan tema identitas tetap agar tautan dari Instagram langsung terasa seperti kelanjutan unggahan kedai.

- Tinta `#58000D` dan kertas `#FFF1DB` (krem menu) dan putih `#FEFEFE` dari brief menjadi latar dan teks bergantian. Sorot marun lebih terang memisahkan bayangan gelas dari poster. Tekstur cetak halus dan tepi petak meminjam ritme papan menu dalam referensi, bukan menyalin layout.
- Instrument Serif memberi ruang untuk tagline dua baris. Italic menekankan nama Awalan; Manrope untuk alamat, menu dan CTA yang dibaca cepat. Caveat hanya untuk catatan rasa/nama dan foto. Semua Google Fonts dilayani lokal lewat next/font dan Fontsource.
- Bilah navigasi: ikon Awalan tetap punya target 44px. Biarkan bilah transparan selama hero. Saat poster bergeser, redupkan tepi atas foto. Latar marun tua muncul saat Menu aktif. Sisakan ruang 12px di atas dan bawah Kontak di desktop. Kontak krem solid mengikuti tombol utama. Gunakan satu panel saat membuka navigasi di HP supaya pengguna tidak perlu menebak batas kedua menu.
- Interaksi: gunakan sapuan warna dan pergerakan ikon di pointer presisi, tekanan singkat di layar sentuh dan outline untuk keyboard. Tampilkan jadwal di samping alamat pada layar lebar dan di bawahnya di HP. Foto teras cukup muncul di album.
- Hero simetris: judul tetap, lima foto bergantian menempati posisi utama, dua tombol pintas. Lihat Menu untuk membandingkan harga; Intip Kedai membawa pengunjung yang penasaran dengan suasana langsung ke album. Nama mengikuti gelas tengah. Harga tetap di bagian menu.
- Menu pilihan memakai warna latar yang mengambil nada dari minuman. Papan menu asli baru dimuat saat dibuka. Daftar teks tetap tersedia dalam dialog untuk membaca dan memfilter tanpa memperbesar gambar.
- GSAP ScrollTrigger mengatur urutan gelas, lapisan latar bertahap, pergeseran album, bingkai Lime Bloom, foto booth, jadwal dan lettering footer. Motion mengatur dialog gambar dan kategori. Tidak ada intersepsi wheel. Reduced motion mematikan efek dan menyisakan galeri horizontal manual. Tinggi dan lebar foto dibatasi agar sticky tidak menyembunyikan album di laptop pendek.
- Roastery dan layanan acara berbagi latar sampai petak bergerak. Alamat dan jam buka berdampingan tanpa foto teras. Cap cangkir menjembatani bagian Lokasi dan footer krem. Dua kelompok navigasi mengapit nama kedai di desktop dan berjajar di bawahnya pada HP. Instagram dan TikTok berada di baris sendiri.

## Asal aset
Berkas [logo asli](logo.webp) tersimpan di direktori ini. `mark.webp` dan `icon.png` turunannya. `grain.webp` adalah noise buatan lokal. `share.jpg` adalah komposisi hero dari aset tersebut. SVG digambar di komponen. Foto merupakan salinan olahan unggahan publik [@awalan.coffee](https://www.instagram.com/awalan.coffee/), bukan hotlink. Konfirmasi hak publikasi sebelum rilis.

| WebP | Post | Pengolahan |
|---|---|---|
| butter | https://www.instagram.com/awalan.coffee/p/Dfyi5OcyjtX/ | potong gelas, bersihkan titik penunjuk |
| aren, berry, bericano | https://www.instagram.com/awalan.coffee/p/Df1DWZ4SvSe/ | pisahkan gelas dari nampan, alpha mask |
| fruty | https://www.instagram.com/awalan.coffee/p/Dg1gGKgSViN/ | alpha mask |
| booth | https://www.instagram.com/awalan.coffee/p/DgmuCw0kjfu/ | resize |
| lime | https://www.instagram.com/awalan.coffee/p/Df1FNJeSGPC/ | resize |

Foto tiga racikan di nampan beresolusi efektif sekitar 229×310 per gelas. Minta foto individual beresolusi lebih tinggi untuk layar besar. Tidak ada stok pihak ketiga.

## Album
`public/album` memuat WebP lokal. Awalan `t` adalah thumbnail hingga 728 px, versi besar diminta saat lightbox dibuka; foto teras hanya muncul di album. Tidak menyertakan audio atau pemutar eksternal.
- 0, 1, 2 dan 5: [Reel malam mingguan](https://www.instagram.com/awalan.coffee/reel/Dfwn9jfSDFv/), frame 3, 19, 15 dan 5 detik, 1276×718.
- 3 dan 4: [album booth](https://www.instagram.com/awalan.coffee/p/DgmuCw0kjfu/), 1800×1200.

## V7 | Tatakan dan buku sketsa

Motif mengikuti minuman, bukan urutan kartu. Gunakan kotak dan remah untuk Creamy Butter, daun dan beri untuk Matcha Berry, gelombang untuk Creamy Aren, irisan buah untuk Creamy Fruty dan biji kopi untuk Bericano. Pertahankan label harga di bidang kosong.

Ranting kopi membingkai album. Garis uap menghubungkan cangkir dan gitar saat foto bergerak. Biji kopi menandai ujung progres, tanpa mengubah jarak scroll. Di akhir halaman, naikkan bidang krem, lalu putar cap ke posisi akhir. Semua ilustrasi bersifat dekoratif. Saat gerak dibatasi, pertahankan hasil cetak dalam posisi akhir.



## V8 | Duplikat cetakan, satu gelas

ENERGY 3 / RHYTHM 3 / MOTION 3. Pamerkan minuman lewat gerak dari poster ke tatakan, bukan pin tambahan. Gulir balik mengembalikan posisi. Pindahkan hanya gelas yang punya tujuan di baris pertama, agar tidak melewati harga. Biarkan judul Menu terbaca setelah gelas lewat. Di detail, bentangkan motif dan warna tatakan. Pertahankan kertas krem untuk teks dan harga. Pisahkan foto dan isi secara vertikal di ponsel.

Enam gambar kecil mengikuti urutan pembuatan kopi. Tulisan tangan meneruskan gaya album. Amplop mengaitkan foto booth dengan undangan pernikahan, cap cangkir mengulang motif footer. Pin berbentuk biji kopi dan garis Loji adalah ilustrasi, bukan petunjuk arah. Alamat, jam dan tombol Maps tetap berupa teks. Tidak ada kursor kustom.

## V9 | Dari nama gelas ke daftar harga

ENERGY 3 / RHYTHM 3 / MOTION 3. Tinta marun dan kertas krem tetap menjadi dasar. Nama tulisan tangan memakai Caveat yang sudah dipakai di album; panah menunjuk gelas tengah, bukan tombol. Di HP, anotasi berada di sela tombol dan tutup gelas. Setelah judul Menu, tempatkan akses katalog sebelum pilihan agar harga mudah dicapai. Angka tabular menjaga kolom rupiah sejajar. Motif tiap rasa tampak lebih awal dan ikut muncul di kartu detail untuk menghubungkan foto dengan pilihan. Foto album bergerak mendekati posisi tegak saat terangkat; panah di penampil besar memungkinkan pindah foto tanpa swipe. Gerak drum, engkol, tetesan, dan uap memperjelas tahap Roastery tanpa menambah pin.
