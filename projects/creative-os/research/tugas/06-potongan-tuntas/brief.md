Status: done
Dicek: riset Cutting & Armstrong dan Levinson & Torreira dibaca di sumbernya. Jam potongan V1 sampai V5 dicocokin ke transkrip, V1 juga ke frame. Frame dipindah ke `C:\Users\matth\Videos\creative-os-work\2026-12-31_trio-riset\kerja\06`. Ringkasan: `../../2026-12-31-riset-potongan-reels.md`.
Round: 1

# Potongan yang tuntas
**Pertanyaan:** Kapan cut masuk dan keluar di omongan dan reaksi, supaya tiap adegan kerasa selesai dan gak ngegantung?
**Konteks:** series "TRI-OUT with Matt", reel vertikal 28 sampai 40 detik, pekerja kantoran 9-5 di Jakarta yang latihan triathlon (jangan sebut "Ironman" di usulan). Footage HP, banyak selfie dan omongan bareng temen. Diedit di DaVinci Resolve, 30 fps. EP.03 v1 udah jadi. Keluhan Matt: ada potongan yang ngegantung, contohnya dia nanya temennya "gimana bos" lalu dipotong sebelum temennya jawab. Template: hook dulu, lockup 4 kata TRI / -OUT / WITH / MATT di atas klip hidup (0,47 / 0,47 / 0,47 / 0,77 dtk, total 2,17), isi, tutup "outpace yourself." kecil di atas gambar beku, blur, gelap.
**Dipakai buat:** revisi potongan EP.03 v2.
**Udah diketahui:** `../../2026-12-28-bedah-referensi-video.md`, `../../../styles/style-training-diary.md`.
**Yang dicari:**
1. Kapan masuk dan keluar di omongan: berapa frame atau detik sebelum kata pertama dan sesudah kata terakhir. Bedain angka yang tertulis di sumber dari angka hasil ukur sendiri.
2. Tanya-jawab: apa yang harus ada supaya pertanyaan kerasa kejawab (jawaban, muka, gerakan). Berapa lama reaksi ditahan. Apa yang dilakuin kalau jawabannya gak kerekam.
3. J-cut dan L-cut: kapan dipakai, berapa panjang overlap-nya di video pendek.
4. Cara nutup satu adegan sebelum pindah, dan bedanya "sengaja digantung" (cliffhanger yang dibayar) sama "kepotong".
5. Ukur minimal 5 video pendek vertikal yang ada momen tanya-jawab, wawancara lari, atau bercanda sama temen (minimal 1 Indonesia). Per video: detik pertanyaan selesai, jawaban mulai, jawaban selesai, cut berikutnya.
**Sumber yang dipercaya:** editor film atau vlog yang namanya jelas (misalnya Walter Murch), buku atau panduan editing, riset persepsi soal jeda giliran ngomong dan soal cut. Blog SEO tanpa nama jangan dipakai buat klaim angka.
**Alat ukur (pakai ini, jangan nebak detik):** di PowerShell
```
$env:HF_HUB_OFFLINE=1; $env:PYTHONIOENCODING="utf-8"
& C:\Users\matth\video-tools\venv\Scripts\python.exe C:\Users\matth\Videos\creative-os-work\2026-12-31_trio-riset\bedah.py "<url>" .\kerja 2 id
```
Keluar: `kerja\<id>.jpg` (frame tiap 0,5 dtk, angka fps bisa dinaikin) dan `kerja\<id>.txt` (perkiraan cut, omongan per kata, jarak cut ke kata). ±20 dtk per video. Argumen bahasa `id` atau `en`, kosongin kalau gak tau. Lihat jpg-nya beneran. Deteksi cut bisa salah di gerakan cepat atau kilat, dan jam kata whisper bisa meleset ±0,2 dtk, jadi cocokin sama sheet. Folder `kerja` boleh dibuat (pengecualian dari aturan "jangan bikin file lain"), Claude yang mindahin. Video sendiri jangan disimpan. Kalau alatnya gagal, tulis error-nya di result dan pakai cara lain.
**Jangan dipakai lagi:** link di `C:\Users\matth\Videos\creative-os-work\2026-12-31_trio-riset\sudah-dipakai.txt`, termasuk yang ada di `../02-ep03-hook/result.md`.
**Gak perlu:** cara klik tombol di Resolve, teori umum, hook.
**Bentuk hasil:** maksimal 110 baris. Mulai dari tabel aturan (aturan, angka detik dan frame di 30 fps, [TERBUKTI]/[DUGAAN], sumber), lalu tabel ukuran 5 video, lalu pohon keputusan pendek buat klip "gimana bos": jawaban ada / jawaban ada tapi jelek / jawaban gak ada.
**Dianggap bagus kalau:** editor bisa langsung makai tiap aturan sebagai cek ya/tidak di timeline, dan tiap angka jelas asalnya.
