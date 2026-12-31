Round: 1

# Resolve Studio 21.2.2 Windows • TRI-OUT EP.03

**Jawaban singkat** — [DUGAAN] Untuk satu selfie dan satu judul, pilih **Color**. Duplikat gambar, sisipkan judul, lalu keluarkan alpha orang. Fusion lebih banyak sambungan kalau mulai dari nol. [TERBUKTI] Studio punya deteksi beat yang bisa di-snap. Untuk tanda permanen di timeline pakai M. Lihat sumber §1–2.

**Batas verifikasi** — Semua link dan catatan lokal dicek **31 Desember 2026**. [TERBUKTI] [Blackmagic mencantumkan Studio 21.2.2](https://www.blackmagicdesign.com/support/partial/llm-release-notes-summary). Menu di bawah bersumber dari panduan resmi 19–21 dan salinan bab manual 21 di iMaster. [DUGAAN] Urutan kerja, contoh angka, susunan node dan shortcut Windows hasil pemetaan Command ke Ctrl mengasumsikan preset DaVinci Resolve dan UI Inggris. Belum diuji langsung di build Matt. Kalau shortcut beda, pakai menu yang disebut.

## 1. Teks di belakang orang

[TERBUKTI] [Blackmagic 20 • Magic Mask v2](https://documents.blackmagicdesign.com/SupportNotes/DaVinci_Resolve_20_New_Features_Guide.pdf), [Ch. 147 Channel Splitting and Image Compositing](https://www.imaster.org/docs/davinci-resolve-21-manual/part-10-color/ch.-147-channel-splitting-and-image-compositing), [Ch. 109 Matte Nodes](https://docs.imaster.org/davinci-resolve-21-manual/part-9-fusion-page-effects/ch.-109-matte-nodes). [DUGAAN] Dua cara menyusun layer berikut untuk shot yang sama.

1. **Color** — Edit → taruh selfie di V1. Sisakan V2 untuk teks. Alt-drag bagian video ke V3 tepat sejajar V1. Pastikan audio tetap satu.
2. Effects → Titles → Text+ ke V2. Pilih judul → Inspector → isi teks dan atur posisi sampai sebagian huruf melintasi bahu.
3. Pilih gambar V3 → Color → pastikan thumbnail aktif milik V3 → pilih node koreksi → Magic Mask 2. Di frame yang jelas, klik positif di badan dan negatif di bagian latar yang ikut.
4. Klik **Track Forward and Reverse**. Klik kanan ruang kosong Node Editor → **Add Alpha Output**. Tarik kotak biru keluaran node mask ke titik biru baru di kanan.
5. Kembali ke Edit. Matikan lalu nyalakan V3 untuk cek bahwa hanya bagian huruf di balik badan yang hilang.
6. **Fusion, alternatif dari klip tunggal** — Buka klip V1 di Fusion. Klik ruang kosong → Shift+Space → cari nama tool → Add. Ulangi untuk Text+, Magic Mask dan dua Merge. Lepas kabel langsung MediaIn1 ke MediaOut1.
7. MediaIn1 → input kuning Merge1. Text1 → hijau Merge1. Merge1 → kuning Merge2. Cabangkan MediaIn1 ke hijau Merge2 dan ke input gambar MagicMask1.
8. Pilih MagicMask1 → tekan 1 untuk viewer kiri → Inspector → Tracking → **Add Point** di badan, **Subtract Point** di latar → **Track Forward Then Reverse**.
9. MagicMask1 → input mask biru Merge2. Merge2 → MediaOut1. Pilih MediaOut1 → tekan 2 dan scrub.

**Jebakan** — [DUGAAN] Mask di Merge1 bisa bikin teks hanya masuk ke badan. Di Color, kalau teks hilang total, cek kabel alpha dan pastikan V3 menampilkan hasil isolasi. Cek tepi jari, rambut dan tali helm saat bergerak.

## 2. Beat dan marker

[TERBUKTI] [Blackmagic Studio 20 • AI Beat Detector](https://documents.blackmagicdesign.com/SupportNotes/DaVinci_Resolve_20_New_Features_Guide.pdf#page=20), [Ch. 52 Working with Audio in the Edit Page](https://www.imaster.org/docs/davinci-resolve-21-manual/part-6-edit/ch.-52-working-with-audio-in-the-edit-page). [TERBUKTI • tutorial saja] [DaVinci Resolve Beat Markers: Detect Beats & Cut to Music](https://www.onsetengine.com/guides/davinci-resolve-beat-markers/) untuk Show Music Beats dan marker manual.

1. Edit → klik kanan klip musik di **timeline** → **Detect Music Beats**. Kalau label itu gak ada, cari **Show Music Beats**.
2. Tunggu garis vertikal di waveform. Aktifkan ikon magnet Snapping jika mati (N). Seret tepi gambar sampai menempel ke garis yang dipilih.
3. Untuk marker timeline, klik area kosong agar semua klip lepas seleksi. Posisikan playhead di garis → M. Ulang hanya di beat yang jadi acuan cut.

**Jebakan** — [TERBUKTI] Garis analisis melekat pada klip. M dengan klip terpilih membuat clip marker. [DUGAAN] Kalau lagu baru ditambah di app sesuai [overview](../../../_overview.md), gak ada waveform lagu di Resolve untuk dianalisis. Pakai suara asli sebagai patokan sementara.

## 3. Angka naik tanpa script

[TERBUKTI] [Ch. 103 Generator Nodes](https://www.imaster.org/docs/davinci-resolve-21-manual/part-9-fusion-page-effects/ch.-103-generator-nodes) mendokumentasikan Animate pada teks. [DUGAAN] Contoh berikut bikin hitungan bertahap singkat dengan keyframe manual.

1. Edit → Effects → Titles → Text+ ke track atas → pilih title → Fusion → pilih node Text+ → Inspector → Text.
2. Di frame pertama, ketik 0. Klik kanan di kotak **Styled Text** → **Animate**.
3. Maju 4 frame dengan panah kanan di area timeline → ganti isi ke 1. Ulangi di frame relatif 8 dan 12 untuk 2 dan 3.
4. Scrub mundur untuk cek 0 → 1 → 2 → 3. Sisakan waktu baca setelah angka terakhir. Ganti contoh dengan angka yang sesuai catatan latihan.

**Jebakan** — [DUGAAN] Ini mengganti tulisan per keyframe. Angka di antaranya harus diisi sendiri. Untuk rentang panjang pilih beberapa milestone yang benar.

## 4. Freeze dan speed ramp

[TERBUKTI] [Ch. 58 Speed Effects](https://docs.imaster.org/davinci-resolve-21-manual/part-7-editing-effects-and-transitions/ch.-58-speed-effects), [Ch. 60 Keyframing Effects](https://www.imaster.org/docs/davinci-resolve-21-manual/part-7-editing-effects-and-transitions/ch.-60-keyframing-effects), [Blackmagic 21 • Enhanced Retime Keyframing Controls](https://documents.blackmagicdesign.com/SupportNotes/DaVinci_Resolve_21_New_Features_Guide.pdf).

1. **Freeze** — Edit → pilih bagian video yang mau dibekukan. Kalau cuma ekor shot, potong di awal hold dengan Ctrl+B dan pilih potongan kanan. Jaga VO di track terpisah.
2. Taruh playhead di frame pilihan dalam potongan → **Clip → Freeze Frame** (Shift+R). Atur panjang hold lewat §5.
3. **Ramp**, di klip bergerak → Clip → **Retime Controls** (Ctrl+R). Taruh playhead di awal perubahan → panah di samping 100% → **Add Speed Point**. Ulang di batas akhir.
4. Panah segmen tengah → **Change Speed** → pilih kecepatan. [DUGAAN] Tes 200% di tengah dengan kedua sisi 100%.
5. Buka Keyframe Editor di Edit → ikon Curve kiri atas → Parameters → **Retime Speed**. Seleksi titik transisi → **Ease In and Out** → geser handle Bézier untuk mengatur panjang transisi.
6. Putar dari sebelum ramp sampai setelahnya. Cek kurva dan posisi cut berikutnya.

**Jebakan** — [TERBUKTI] Shift+R membekukan seluruh potongan. Perubahan speed bisa menimpa atau menggeser tetangga tergantung mode trim. [DUGAAN] Untuk slow motion tanpa frame buatan, 60 fps ke timeline 30 fps bisa turun ke 50% dengan satu frame sumber per frame timeline.

## 5. PNG transparan dan durasi per frame

[TERBUKTI] [Ch. 34 Importing and Organizing Media in the Cut Page](https://www.imaster.org/docs/davinci-resolve-21-manual/part-5-cut/ch.-34-importing-and-organizing-media-in-the-cut-page), [Ch. 21 Modifying Clips and Clip Attributes](https://docs.imaster.org/davinci-resolve-21-manual/part-3-ingest-and-organize-media/ch.-21-modifying-clips-and-clip-attributes), [Ch. 45 Modifying Clips in the Timeline](https://www.imaster.org/docs/davinci-resolve-21-manual/part-6-edit/ch.-45-modifying-clips-in-the-timeline), [brand bible §4 dan §14A](../../../brand-bible.md).

1. Klik kanan Media Pool → **Import Media** (Ctrl+I) → pilih PNG → Open. Drag ke track di atas gambar.
2. Cek gambar bawah terlihat. Kalau alpha salah, klik kanan file di Media Pool → **Clip Attributes → Video → Alpha Mode**. [DUGAAN] Coba Straight untuk PNG dengan alpha terpisah atau Premultiplied bila RGB sudah dikalikan alpha. Bandingkan tepi di atas latar terang dan gelap.
3. Di Edit pilih Selection Mode (A) dan sediakan ruang kosong. Pilih PNG → **Clip → Change Clip Duration** (Ctrl+D) → isi Timecode HH:MM:SS:FF → **Change**.
4. Susun TRI / -OUT / WITH / MATT rapat setelah hook. Di **60 fps** isi tiga pertama masing-masing `00:00:00:28`, terakhir `00:00:00:46`. Di **30 fps** pakai `00:00:00:14` dan `00:00:00:23`.
5. [DUGAAN] Cek total dari awal TRI sampai batas keluar MATT, 130 frame (`00:00:02:10`) atau 65 frame (`00:00:02:05`).

**Jebakan** — [TERBUKTI] Selection bisa menimpa klip sebelah dan Trim bisa menggeser timeline. [DUGAAN] FF adalah frame dalam detik berjalan. Jangan masukkan 46 di FF timeline 30 fps.

## 6. Voice Isolation dan Dialogue Leveler

[TERBUKTI] [Ch. 44 Using the Inspector in the Edit Page](https://www.imaster.org/docs/davinci-resolve-21-manual/part-6-edit/ch.-44-using-the-inspector-in-the-edit-page).

1. Edit → pilih klip omongan → **Inspector → Audio** → aktifkan **Voice Isolation**. Geser **Amount** sambil loop bagian dengan angin dan suara Matt.
2. Aktifkan **Dialogue Leveler** → menu preset → **Optimized for most sources**.
3. Pakai **Reduce Loud Dialogue** untuk kata yang melonjak dan **Lift Soft Dialogue** untuk kata pelan. Cek opsi **Background Reduction** secara terpisah.
4. [DUGAAN] Matikan lalu nyalakan masing-masing efek untuk membandingkan konsonan, napas dan ambience. Kurangi Amount kalau ujung kata terpotong.

**Jebakan** — [DUGAAN] Jangan proses seluruh track kalau juga berisi suara kayuhan atau cipratan yang mau dipertahankan.

## 7. Normalisasi saat export

[TERBUKTI] [Blackmagic 19 • Audio Normalization](https://documents.blackmagicdesign.com/SupportNotes/DaVinci_Resolve_19_New_Features_Guide.pdf#page=9), [Ch. 187 Rendering Media](https://www.imaster.org/docs/davinci-resolve-21-manual/part-14-deliver/ch.-187-rendering-media).

1. Deliver → Render Settings → **Custom Export** → **Single clip** → Audio → centang **Export Audio**. Pastikan Output Track 1 menunjuk bus stereo yang berisi mix final.
2. Buka **Audio Normalization** → centang **Normalize Audio**.
3. Pilih **Normalize to standard** untuk menaikkan atau menurunkan gain sampai batas loudness atau peak pertama tercapai. Pilih **Optimize to standard** bila loudness perlu masuk rentang sambil mempertahankan batas peak.
4. Pilih **Standard** sesuai spesifikasi tujuan. Cek target yang muncul → **Add to Render Queue** → **Render All** kalau antrean hanya berisi job yang dimaksud.
5. [DUGAAN] Dengarkan file hasil di bagian VO paling pelan dan SFX terkeras sebelum menambahkan lagu di app.

**Jebakan** — [TERBUKTI] Sample Peak Program memakai dBFS. [DUGAAN] Angka peak gak bisa dipakai sebagai target LUFS. Lagu yang ditambahkan belakangan gak ikut dinormalisasi.

## 8. Film Look Creator yang halus

[TERBUKTI] [Blackmagic 19 • Film Look Creator](https://documents.blackmagicdesign.com/SupportNotes/DaVinci_Resolve_19_New_Features_Guide.pdf#page=65), [Ch. 157 Resolve FX Film Emulation](https://www.imaster.org/docs/davinci-resolve-21-manual/part-12-resolve-fx-overview/ch.-157-resolve-fx-film-emulation), [brand bible §14A](../../../brand-bible.md). TRI-OUT memakai grade punchy, warna lain ditahan, malam tetap berwarna.

1. [DUGAAN] Untuk proyek Resolve Color Managed dengan input HP sudah benar, pilih Color → Clip. Node 01 untuk exposure dan white balance → Alt+S untuk node serial 02 kontras dan saturasi → Alt+S untuk 03 Film Look Creator.
2. Buka **Effects → Library** → cari **Film Look Creator** → drag ke node 03 → Settings → **Presets → Default No Effects**.
3. [DUGAAN] Bandingkan dua opsi awal. **A** Color Blend 10% dari rentang slider, Effects Blend 0%. **B** Color Blend 20%, Effects Blend 0%. Kalau skala 0–1, gunakan 0,10 atau 0,20. Biarkan efek tambahan mati.
4. [DUGAAN] Pilih node 03 → Ctrl+D untuk bypass dan aktifkan lagi. Bandingkan kulit, detail baju hitam dan lampu jalan di frame yang sama. Pilihan akhir tetap di Matt.

**Jebakan** — [TERBUKTI] Default No Effects masih menerapkan film look dasar. **Clean Slate** mematikannya. [DUGAAN] Kalau proyek memakai CST manual, cek Color Space Overrides terhadap ruang warna di node 03 sebelum menerapkan resep ini.

## Yang gak ketemu atau belum bisa dicek

- Manual lengkap khusus 21.2.2 gak ketemu saat cek daftar rilis dan [manual resmi 21.1](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21.1_Reference_Manual.pdf). Salinan bab iMaster dipakai untuk detail yang gak terbaca di PDF resmi lewat web.
- Perintah bawaan untuk mengubah semua garis beat menjadi timeline marker sekaligus gak ketemu di bab 52 dan panduan fitur 20. Title counter otomatis tanpa expression juga gak ketemu di penelusuran Titles dan Generator Nodes. Ini batas pencarian, bukan bukti fiturnya gak ada.
- Build lokal, keyboard mapping, konfigurasi warna, footage dan audio EP.03 belum dicek. Video tutorial belum dilihat. Rujukan tutorial di §2 berupa artikel teks. Target loudness spesifik akun gak tercantum di brief.
