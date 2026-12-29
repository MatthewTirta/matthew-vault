---
type: plan
status: done
updated: 2026-12-29
tags: [creative-os, references, research, codex]
---
# Riset referensi: yang "gue banget" buat Matt

File kerja bareng. **Codex (GPT Astra 6.3) riset, Claude meriksa dan minta revisi, Matt nerima hasil.**

## Status
| Putaran | Siapa | Kerjaan | Status |
|---|---|---|---|
| 1 | Codex, 3 jalur barengan | cari dan bedah kandidat | selesai, 18 referensi |
| 1 | Claude | periksa bukti, tulis revisi di bagian "Catatan Claude" | selesai |
| 2 | Codex (di aplikasi) | revisi, gabungin ke bagian "Hasil" | selesai |
| 2 | Claude | cek akhir, kasih ke Matt | selesai |

## Brief buat Codex

### Tujuan
Cari video vertikal pendek yang **belum ada** di daftar Matt, tapi bikin dia mikir "ini gue banget, gw mau bikin kayak gini". Hasilnya dipakai buat nentuin video berikutnya, jadi tiap referensi harus bisa dia rekam sendiri.

### Baca dulu
Folder `C:\Users\matth\Documents\matthew-vault\`:
1. `projects/creative-os/design-philosophy.md` (selera dia, paling penting)
2. `projects/creative-os/juri-selera.md` (apa yang langsung gagal, koreksi nilai)
3. `projects/creative-os/research/2026-12-28-bedah-referensi-video.md` (yang udah dibedah)
4. `projects/creative-os/reference-library.md` (yang udah ada)

### Siapa Matt
Pekerja kantoran 9-5 di Jakarta, latihan triathlon, ngerekam sendiri pakai HP. Series: "TRI-OUT with Matt". Dua video yang paling dia banggain itu meme renang.

### Selera dia, ringkas
- Keren karena momennya, bukan karena editannya teriak. Dibenci: "sok keren", editan lebay.
- Paling suka Matt Li: sudut kamera gak biasa, editan simple, tetap menghibur walau panjang.
- Suka juga iklan Nike yang kontras (gambar susah, lagu manis), kata raksasa yang **nyatu** sama gambar, ending beku-blur-gelap, flash cut yang tiba-tiba berhenti, dokumenter ultra-wide.
- Gak suka: hitam putih kasar, poster teks yang cuma nempel, video yang tujuannya gak jelas.

### Jalur
| Jalur | Yang dicari |
|---|---|
| A. Cerita latihan | lari, renang, sepeda, triathlon, gym, hidup 9-5. Omongan atau cerita yang kuat, sudut kamera kreatif. Minimal 2 dari Indonesia atau Asia Tenggara |
| B. Meme | humor olahraga atau kantor yang gak dijelasin, muka datar, salah arah, relate. Minimal 3 dari Indonesia |
| C. Iklan dan craft | iklan, film pendek, kreator non-olahraga. Kontras, huruf nyatu sama gambar, satu kejutan. Harus ada versi murahnya pakai HP |

### Cara kerja
1. Kumpulin sekitar 12 kandidat per jalur, lalu setor **6 terbaik**. Boleh kurang kalau yang bagus memang kurang.
2. **Lihat videonya beneran.** Ambil frame lewat URL stream (`yt-dlp -g` lalu `ffmpeg`) atau storyboard, bikin satu contact sheet per video, terus dilihat. Jangan simpan file video utuh. Judul, caption, atau artikel doang gak cukup.
3. Simpan contact sheet ke `frames/<jalur>-<nomor>.jpg` di folder kerja, maksimal lebar 1600 px.
4. Gak bisa dilihat = tulis "belum dilihat" dan jangan masuk 6 besar.
5. Kalau Instagram minta login, jangan dilawan. Cari di TikTok, YouTube Shorts, atau tulis link-nya di bagian "Titip Claude", nanti Claude yang buka.

### Format per referensi
```
### A1. Judul singkat
- Link: URL langsung ke videonya (bukan profil)
- Kreator, platform, durasi
- Bukti: frames/A-1.jpg
- Yang kejadian: 2 kalimat, cuma yang kelihatan di frame
- Kenapa Matt banget: sebut prinsip di design-philosophy yang kena
- Curi ini: satu hal konkret
- Versi Matt: 3 sampai 5 shot yang bisa dia rekam pakai HP di kantor, kolam, jalan, atau gym Jakarta
- Tebakan nilai Matt: x/10, plus satu alasan nilainya bisa jatuh
- Belum dicek: misalnya suara atau lagu
```

### Aturan jujur
- Jangan ngarang link, durasi, atau isi video. Bedain yang dilihat dan yang ditebak.
- Jangan tulis jumlah views, likes, atau followers. Repo ini publik.
- Nilai jangan dimanisin. Kalau semuanya 9, berarti gak nyaring.

### Batas akses
Matt kasih akses penuh ke PC. Yang tetap gak boleh:
- ngubah, mindahin, atau hapus apa pun di folder `RAW`, Google Drive, atau file vault lain
- login, posting, follow, komentar, kirim pesan, atau pakai uang
- pakai cookie, password, atau token
- pasang software, `git commit`, `git push`

Tulis cuma di folder kerja `C:\Users\matth\Videos\creative-os-work\2026-12-29_riset-referensi\`, dan di file ini kalau disuruh.

## Catatan Claude
Bahan: `kandidat-A.md`, `kandidat-B.md`, `kandidat-C.md` di folder kerja. Contact sheet A1, A2, A3, A6, B3, B5, B6, C1 sampai C4 udah gw lihat dan cocok sama tulisannya. Kerjaannya rapi. Yang kurang:

1. **Semua 18 dari YouTube.** Referensi Matt hidupnya di TikTok dan Instagram. Cari pengganti dari TikTok (`yt-dlp` ke halaman profil atau URL video, plus web search `site:tiktok.com`).
2. **Buang:** A2 dan A5 (day in the life biasa), A6 (tur tempat mandi), B6 (tulisannya udah ngejelasin), C5 (rawan sok keren). Boleh buang lagi kalau kalah sama yang baru.
3. **Belum ada sama sekali, padahal ini nilai 9 dan 10 di tes Matt:** huruf raksasa nyatu sama gambar, flash cut yang tiba-tiba berhenti, dokumenter ultra-wide, angka jadi bintang. Cari minimal satu buat tiap gaya.
4. **Kontras gambar susah dan lagu manis** belum ada, karena suara gak dicek. Cari dari nama lagu di metadata TikTok, tulis judulnya, jangan nebak rasanya.
5. Versi Matt jangan pakai kata "Ironman". Pakai "triathlon".

### Tugas putaran 2
- Cari sekitar 15 kandidat baru, ambil 5 sampai 7 terbaik. Aturan bukti sama: dilihat dulu, contact sheet ke `frames/D-<nomor>.jpg`.
- Gabungin semuanya jadi **12 terbaik, urut dari paling Matt**, tulis di bagian "Hasil" pakai format yang sama, nomor 1 sampai 12. Paling banyak 4 yang nilainya 9 ke atas.
- Di atas daftar, taruh tabel ringkas (nomor, judul, link, curi ini, nilai) dan **3 yang direkam duluan** plus alasannya.
- Ubah status putaran 2 Codex jadi "selesai". Bagian lain file ini jangan diubah.

## Hasil
| No. | Judul | Link | Curi ini | Nilai /10 |
|---:|---|---|---|---:|
| 1 | Kacamata pindah ke mulut | [Shorts](https://www.youtube.com/shorts/5-sWdihmpS8) | Tahan tatapan sebelum dibetulin | 9 |
| 2 | Bukti latihan bisa diperas | [Shorts](https://www.youtube.com/shorts/_yvrQqDfi3c) | Kaus kering masuk, air keluar | 9 |
| 3 | Dia emang pulang | [Shorts](https://www.youtube.com/shorts/G2O2GVhwCoE) | Ganti arti satu kata lewat cut | 9 |
| 4 | Jam jadi bab, muka jadi cerita | [TikTok](https://www.tiktok.com/@5eri9ala/video/7469031372137549111) | Selang-seling jam dan muka | 9 |
| 5 | Seberapa lama satu detik? | [Shorts](https://www.youtube.com/shorts/E6E36eNt7Ok) | Timer merah bergantian dengan muka | 8,5 |
| 6 | Sepatu lumpur yang ketinggalan | [Shorts](https://www.youtube.com/shorts/GMXUPRhTgMI) | Tahan 4 detik di akibatnya | 8,5 |
| 7 | Dari ombak ke sadel | [Shorts](https://www.youtube.com/shorts/280FcjfPwOE) | Hitung waktu transisi | 8,5 |
| 8 | Huruf di belakang kepala | [Shorts](https://www.youtube.com/shorts/zvJi9i_O4D4) | Lewati kata raksasa | 8,5 |
| 9 | Turun sepeda, kaki masih ngowes | [Shorts](https://www.youtube.com/shorts/oVpZoTDZ6xg) | Bingkai muka lewat setang | 8,5 |
| 10 | Ngebut, lalu diam di satu sudut | [Shorts](https://www.youtube.com/shorts/cehKajB1bzc) | Flash cut lalu tahan komposisi | 8 |
| 11 | Nyari teman sampai ke bak sampah | [Shorts](https://www.youtube.com/shorts/BNwIMY-cm3A) | Cari di tempat makin kecil | 8 |
| 12 | Jam 16.59 udah pakai helm | [Shorts](https://www.youtube.com/shorts/ibJnptmYc6w) | Tinggalkan barang di frame kosong | 8 |

### Tiga yang direkam duluan

1. **#1 · Kacamata.** Cukup tiga shot di satu ujung kolam. Tes dulu di layar HP tanpa suara. Kalau posisi lensa langsung kebaca, putus sebelum tangan naik.
2. **#3 · Rebahan.** Rekam kalimatnya di pantry sebelum berangkat renang. Ambil satu lintasan gaya punggung di sesi yang sama dengan #1. Satu kata menghubungkan dua lokasi tanpa perlu teks penjelas.
3. **#2 · Kaus.** Simpan buat sesi renang lanjut lari. Ambil kaus kering dari tas sebelum lari supaya tetesan terakhir punya arti. Kalau kaus gak bisa diperas, jangan basahi buat kamera.

Empat teratas paling layak dicoba utuh. Sisanya pilih satu teknik sesuai sesi. Untuk TRI-OUT, taruh judul seri sesudah hook dan tutup kecil dengan “Outpace yourself”. Meme selesai di punchline.

**Cara baca bukti.** Semua path dari folder kerja putaran 1. Baca kiri ke kanan lalu turun. A dan B dari putaran 1, D dari putaran 2. Nilai untuk video sumber. Dialog dan shot versi Matt adalah usulan. Sampel bisa melewatkan cut pendek.

**Perubahan Claude di cek akhir.** Buang "Tanjakan dari belakang sepatu" (orangnya hampir selalu membelakangi kamera) dan "Mulai lari dari stasiun" (vlog perjalanan). Masuk: video TikTok Davin yang gak bisa dibuka Codex, dan sepatu lumpur Nike dari putaran 1. Titipan Alex McCann dicek dan ditolak, isinya fit check Natal. Gaya ultra-wide jadi belum punya referensi kuat.

**Keterbatasan.** 17 kandidat TikTok lain gak bisa dibuka Codex (HTTP 403), dan Instagram belum disentuh. Suara semua video belum didengar.

### 1. Kacamata pindah ke mulut
- Link: https://www.youtube.com/shorts/5-sWdihmpS8
- Kreator, platform, durasi: Lara (@holara08) · YouTube Shorts · 10 detik
- Bukti: frames/B-3.jpg, lihat baris terakhir dari 7,7 dtk.
- Yang kejadian: Perenang bertopi putih melompat masuk, meluncur di bawah air, lalu berenang beberapa kayuhan. Waktu dia berhenti dan noleh ke kamera, kacamatanya melintang di depan mulut sebelum dia angkat lagi ke mata.
- Kenapa Matt banget: Prinsip 2 dan 3. Awalnya kelihatan kayak dokumentasi latihan beneran. Satu benda salah posisi cukup buat ngerusak semua keseriusannya.
- Curi ini: Tahan tatapan ke lensa sebentar sebelum tangan betulin kacamata. Di situ penonton kebagian waktu buat ngeh sendiri.
- Versi Matt: ① HP di bangku menghadap samping, Matt tekan dua lensa sampai rapat. ② Dari pinggir kolam, ambil satu lintasan pendek mendekat. ③ Rekam terpisah sambil berdiri di ujung dangkal, Matt muncul dengan satu lensa di alis, satu di pipi. Lihat kamera, cut.
- Tebakan nilai Matt: 9/10. Bisa jatuh kalau posisi kamera kejauhan sampai kacamata yang melorot gak kebaca di HP.
- Belum dicek: Audio dan persis kapan kacamatanya geser.

### 2. Bukti latihan bisa diperas
- Link: https://www.youtube.com/shorts/_yvrQqDfi3c
- Kreator, platform, durasi: Nicholas Poniman · YouTube Shorts · 32 detik · Indonesia
- Bukti: frames/A-3.jpg (1–4, 7–15, 20–33)
- Yang kejadian: Nicholas membungkuk di depan mobil, lalu gambar pindah ke kasur, kolam dari permukaan air, dan wajahnya di samping lalu lintas. Di depan mobil lagi, dia melepas kaus hitam, memerasnya dengan dua tangan, lalu tersenyum.
- Kenapa Matt banget: Prinsip 2 dan 3. Sekali peras, langsung kebayang panasnya lari habis renang. Ini penutup yang bisa dimengerti tanpa perlu baca pace.
- Curi ini: Biar satu benda di akhir yang nunjukin seberat apa sesinya. Di versi Matt, simpan adegan peras cuma buat akhir supaya gak ngulang klip.
- Versi Matt: ① HP di bangku kolam, tuang air dari lensa kacamata. ② Dari dalam tas, ambil kaus kering. ③ HP rendah di sisi lintasan, lari lewat. ④ Seusai lari, peras ujung kaus di atas saluran air. ⑤ Lirik kamera sambil nyengir. Pakai kalau kausnya beneran basah.
- Tebakan nilai Matt: 9/10. Bisa turun karena label di bagian lari beberapa kali pas di muka. Geser ke ruang kosong di versi Matt.
- Belum dicek: Musik, suara asli, dan lokasi persis latihannya.

### 3. Dia emang pulang
- Link: https://www.youtube.com/shorts/G2O2GVhwCoE
- Kreator, platform, durasi: Bagus WS · YouTube Shorts · 14 detik · Indonesia
- Bukti: frames/B-1.jpg, terutama 7,9 → 8,5 dtk.
- Yang kejadian: Cowok berkacamata nyeruput minuman sambil lirik kanan-kiri, dengan tulisan “diajak ngopi saya gass / diajak lari saya pulang”. Gambar pindah ke pelari berkaus merah pakai nomor dada di jalan, tulisannya jadi “Pulang Ganti Baju”.
- Kenapa Matt banget: Prinsip 3 dan 6. Delapan detik muka biasa aja bikin kita telanjur percaya sama arti kata “pulang”. Begitu lihat nomor dada, kalimat awalnya masih bener.
- Curi ini: Potong pas penonton udah yakin salah satu kata cuma punya satu arti. Di versi Matt, biarin gambar kedua yang ngasih arti satunya.
- Versi Matt: ① HP sejajar gelas di pantry, Matt bilang “Gue kalau pulang kerja langsung rebahan.” ② Tahan waktu dia nyeruput sampai tinggal es. ③ Cut ke HP di pinggir kolam, Matt telentang meluncur gaya punggung melintasi frame. Putus di kayuhan pertama.
- Tebakan nilai Matt: 9/10. Bisa turun kalau “ganti baju” terasa ngejelasin gambar yang udah lucu sendiri.
- Belum dicek: Audio dan timing pergantian musik.

### 4. Jam yang jadi bab, muka yang jadi cerita
- Link: https://www.tiktok.com/@5eri9ala/video/7469031372137549111
- Kreator, platform, durasi: Davin Silalahi · TikTok · 72 detik · Indonesia
- Bukti: dilihat Claude langsung di browser, 24 sampel frame. Gak disimpan ke `frames/`.
- Yang kejadian: Dibuka di garis finis dengan jarak 109,99 km di layar. Lalu mundur ke malam: jam tangan nunjukin 20, 50, 60, 70, 80, 90 km, diselingi selfie headlamp yang mukanya makin habis, sampai pagi dan pita finis.
- Kenapa Matt banget: Prinsip 2 dan 6. Angkanya asli dan difoto dari jam, bukan ditempel. Mukanya yang cerita seberapa berat.
- Curi ini: Selang-seling jam dan muka dari jarak yang sama. Penonton ngebandingin sendiri.
- Versi Matt: ① Buka di hasil akhir, muka habis latihan. ② Tiap lap atau tiap 2 km, foto jam lalu selfie, jarak HP sama terus. ③ Jangan dandan atau senyum buat kamera. ④ Balik ke tempat pembuka, tahan 2 detik.
- Tebakan nilai Matt: 9/10. Bisa turun kalau jaraknya pendek dan mukanya gak berubah, jadi simpan buat sesi panjang.
- Belum dicek: Suara. Metadata lagunya *I Try*, Macy Gray.

### 5. Seberapa lama satu detik?
- Link: https://www.youtube.com/shorts/E6E36eNt7Ok
- Kreator, platform, durasi: Nike · YouTube Shorts · 34 detik
- Bukti: frames/D-47.jpg
- Yang kejadian: Wajah pelari memenuhi layar, lalu angka merah berganti di atas bidang hitam, diselingi kaki dan pelari di jalan. Terlihat orang berbaju merah terbaring di aspal, pelari melewati pita, lalu wajah tersenyum dan tulisan TIMELESS.
- Kenapa Matt banget: Prinsip 2 dan 3. Jam bikin kita menunggu hasil. Saat wajahnya berubah, kita dapat jawaban sebelum sempat menghitung selisihnya.
- Curi ini: Beri angka satu layar penuh di tengah aksi lalu kembalikan layar ke muka.
- Versi Matt: ① Dari tepi lintasan, buka dengan muka sebelum repetisi terakhir. ② Ambil langkah dari lantai dekat garis. ③ Rekam ibu jari menghentikan jam. ④ Pakai waktu lap asli sebesar layar satu detik, lalu tahan reaksi pertama Matt saat membaca hasilnya.
- Tebakan nilai Matt: 8,5/10. Kalau penonton gak tahu waktu mana yang dikejar, angka merah cuma jadi dekorasi.
- Belum dicek: Audio dan urutan kronologis cuplikan lomba.

### 6. Yang ketinggalan itu sepatu lumpurnya
- Link: https://www.youtube.com/shorts/GMXUPRhTgMI
- Kreator, platform, durasi: Nike · YouTube Shorts · 46 detik · *Diagonale des Fous*
- Bukti: frames/C-1.jpg
- Yang kejadian: Potongan pelari, muka meringis dan hutan. Di tiga sampel terakhir (±41–45 dtk) gambarnya diam di kaki telanjang, kaus kaki dan sepatu penuh lumpur.
- Kenapa Matt banget: Prinsip 2. Buktinya kelihatan tanpa tulisan motivasi.
- Curi ini: Habis potongan padat, kasih satu gambar diam sekitar 4 detik yang nunjukin akibatnya.
- Versi Matt: ① HP di bangku kering, ambil muka pas baru naik dari kolam. ② Copot kacamata dari samping. ③ Peras topi renang dari atas. ④ Tahan di bekas kacamata di sekitar mata, lalu beku, blur, gelap.
- Tebakan nilai Matt: 8,5/10. Bisa turun kalau kebanyakan pemandangan sampai mukanya tenggelam.
- Belum dicek: Suara, lagu dan titik cut persis.

### 7. Dari ombak ke sadel
- Link: https://www.youtube.com/shorts/280FcjfPwOE
- Kreator, platform, durasi: Luca Vance · YouTube Shorts · 10 detik
- Bukti: frames/D-26.jpg
- Yang kejadian: Seorang pria keluar dari air dan melepas pakaian luarnya di pasir. Angka putih berganti saat dia memasang helm, mendorong sepeda lalu naik ke sadel.
- Kenapa Matt banget: Prinsip 2 dan 5. Tiap detik punya harga karena kita lihat tangan masih sibuk saat waktu terus jalan.
- Curi ini: Pasang penghitung di satu posisi selama transisi. Ambil waktu dari rekaman utuh.
- Versi Matt: ① HP di bangku kering, mulai dari tangan menyentuh tepi kolam. ② Dalam satu rekaman lebar, lepas kacamata, lap kaki dan pakai sepatu. ③ Stop hitungan saat kaki melewati garis ubin. ④ Rekam terpisah detail simpul yang paling makan waktu, setelah angka akhir.
- Tebakan nilai Matt: 8,5/10. Angkanya gampang disalahartikan karena waktu di layar lebih panjang dari durasi video.
- Belum dicek: Audio dan cara waktu aslinya diukur. Jangan pakai angka sumber sebagai target.

### 8. Huruf di belakang kepala
- Link: https://www.youtube.com/shorts/zvJi9i_O4D4
- Kreator, platform, durasi: Harry Allsop · YouTube Shorts · 31 detik
- Bukti: frames/D-40.jpg
- Yang kejadian: Pria bertopi bergerak ke tengah dan menutupi sebagian huruf putih besar di belakang kepalanya. Di tampilan HP, tulisan “scroll stop” muncul di lorong lalu sebagian hurufnya tertutup badan.
- Kenapa Matt banget: Prinsip 4. Bidang huruf terasa punya jarak dari badan karena sebagian hilang saat orang lewat.
- Curi ini: Pilih satu kata yang sempat terbaca utuh sebelum bahu menutup satu huruf.
- Versi Matt: ① HP diam sejajar bangku gym, Matt duduk habis satu set. ② Waktu dia berdiri, munculkan LAGI di dinding belakang selama satu detik. Di CapCut, taruh salinan klip dengan latar dihapus di atas lapisan teks. ③ Dari samping, tangan ambil beban lagi. ④ Tahan satu repetisi utuh.
- Tebakan nilai Matt: 8,5/10. Tekniknya pas, tapi bagian tutorial panjang dan kata di pembuka sempat susah dibaca.
- Belum dicek: Audio dan kualitas tepi potongan di tiap frame.

### 9. Turun sepeda, kaki masih ngowes
- Link: https://www.youtube.com/shorts/oVpZoTDZ6xg
- Kreator, platform, durasi: Nick Vinnik · YouTube Shorts · 33 detik
- Bukti: frames/A-1.jpg (lihat 9–23, lalu 25–31)
- Yang kejadian: Di sepeda statis, Nick nunduk sampai kepalanya dekat setang, lalu mukanya kelihatan di sela dua sisi pegangan. Setelah ringkasan sepeda muncul, kita lihat kaki dari atas, badannya dari bawah di treadmill, lalu ringkasan lari.
- Kenapa Matt banget: Prinsip 2 dan 6. Muka di sela setang udah kelihatan capek saat bagian larinya bahkan belum mulai. Itu konflik kecil yang pas buat TRI-OUT.
- Curi ini: Pakai lubang di tengah setang buat membingkai muka pas mulai goyah. Tahan sebentar sebelum pindah ke kaki.
- Versi Matt: ① Buka dari bawah setang sepeda statis, “Gue masih harus lari abis ini.” ② HP di lantai samping sepeda, pedal melambat. ③ Dari bangku, rekam langkah pertama turun. ④ HP di sisi luar treadmill, ambil langkah pas udah stabil. ⑤ Duduk, rekam jawaban spontan soal mana yang lebih berat.
- Tebakan nilai Matt: 8,5/10. Bisa turun kalau dua layar statistiknya bikin kita kehilangan ekspresi pas pindah alat.
- Belum dicek: Suara, lagu, dan seberapa cepat subtitle aslinya berganti.

### 10. Ngebut, lalu diam di satu sudut
- Link: https://www.youtube.com/shorts/cehKajB1bzc
- Kreator, platform, durasi: Gaku Lange · YouTube Shorts · 15 detik
- Bukti: frames/D-50.jpg (12 sampel/detik, 5,8 detik awal) dan frames/D-29.jpg (video lengkap dalam sampel)
- Yang kejadian: Dua orang berlari di bawah jalan layang, disusul potongan dekat baju biru, punggung berkaus hitam dan kilatan terang. Setelah itu dua orang yang sama-sama menghadap kamera bertahan di depan langit biru sebelum tampilan beralih ke timeline.
- Kenapa Matt banget: Prinsip 1 dan 3. Begitu mata mulai mengejar potongan pendek, satu komposisi yang ditahan terasa seperti rem.
- Curi ini: Lihat D-50 baris 3–5. Hentikan rentetan cut di satu sudut rendah dan biarkan orangnya tetap bergerak.
- Versi Matt: ① HP di bangku, Matt tarik tali kacamata pelan. ② Potong rapat ke tutup botol menutup. ③ Lanjut ke sandal lepas. ④ Lanjut ke tangan menarik topi renang. ⑤ Tahan tiga detik dari lantai kering, Matt masih duduk berusaha merapikan topi yang menggulung.
- Tebakan nilai Matt: 8/10. Kilatan warna kedua gampang terasa lebay kalau dipakai juga di versi kolam.
- Belum dicek: Audio dan sinkronisasi cut dengan bunyi. Yang berhenti adalah pergantian sudut, bukan gerakan orang.

### 11. Nyari teman sampai ke bak sampah
- Link: https://www.youtube.com/shorts/BNwIMY-cm3A
- Kreator, platform, durasi: Farezafeb · YouTube Shorts · 26 detik · Indonesia
- Bukti: frames/B-2.jpg, terutama 6,0 → 8,1 dan 15,7 → 18,9 dtk.
- Yang kejadian: Di bawah tulisan soal janjian leg day bareng gymbro, cowok berbaju abu-abu berdiri sambil melipat tangan lalu membungkuk di sela alat gym. Dia lanjut melongok ke sela mobil, mengangkat tutup bak sampah, lalu membungkuk di dekat pohon kecil.
- Kenapa Matt banget: Prinsip 1 dan 6. Gerakan nyarinya tetap serius walau tempat yang dicek makin gak masuk akal. Yang pernah ditinggal latihan sendirian langsung paham.
- Curi ini: Ulangi gestur melongok di tempat yang ukurannya makin mustahil buat manusia.
- Versi Matt: ① HP di bangku kolam, teks kecil “janjian renang jam 6”. Matt nengok ke pintu. ② Dari ujung jalur, Matt angkat kacamata, cek sepanjang kolam. ③ HP di dalam tas renang menghadap atas, ritsleting dibuka. ④ Matt melongok serius, tutup lagi sampai gelap.
- Tebakan nilai Matt: 8/10. Bak sampah udah jadi puncak, lanjut ke pohon malah bikin ketawanya lewat.
- Belum dicek: Suara, dialog, dan efek di tiap perpindahan tempat.

### 12. Jam 16.59 udah pakai helm
- Link: https://www.youtube.com/shorts/ibJnptmYc6w
- Kreator, platform, durasi: Happy Aruna · YouTube Shorts · 13 detik · Indonesia
- Bukti: frames/B-4.jpg, bandingin 6,2 → 6,8 → 9,5 dtk.
- Yang kejadian: Perempuan berhelm merah muda jongkok sambil melakban paket di depan rak, dengan angka 16:59 di layar. Angka berubah jadi 17:00, dia ambil tas dan keluar dari gambar, sementara paketnya masih di lantai.
- Kenapa Matt banget: Prinsip 1 dan 5. Helmnya bikin kita tahu dia siap cabut, tapi kita masih nungguin apa yang bakal ditinggal begitu jam ganti. Kamera tetap di tempat.
- Curi ini: Tinggalin satu barang di frame kosong buat nunjukin seberapa buru-buru orangnya.
- Versi Matt: ① HP di ujung meja, Matt masih ngetik pakai helm sepeda, tas di punggung. ② Close-up jam laptop pas beneran ganti ke jam pulang, dokumen kerja di luar frame. ③ Balik ke sudut awal, Matt tutup laptop dan langsung keluar. ④ Cut ke bawah kursi, sepatu gowes masih rapi. Tangan masuk lagi ngambil.
- Tebakan nilai Matt: 8/10. Helm dari awal bikin arah lelucon gampang ditebak. Simpan sepatu di luar gambar sampai shot terakhir.
- Belum dicek: Suara dan ada enggaknya penanda bunyi saat jam berubah.
