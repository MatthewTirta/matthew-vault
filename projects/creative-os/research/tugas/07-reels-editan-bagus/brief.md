Status: done
Dicek: 11 link dibuka ulang, tanya-jawab #1 dan #2 dicocokin ke frame dan jam kata, hitungan pola diulang. Frame dipindah ke `C:\Users\matth\Videos\creative-os-work\2026-12-31_trio-riset\kerja\07`. Ringkasan: `../../2026-12-31-riset-potongan-reels.md`.
Round: 1

# Reels yang editannya bagus, dibedah per detik
**Pertanyaan:** Gimana reels lari, triathlon, dan vlog harian yang editannya bagus nyusun potongannya supaya enak dinikmatin?
**Konteks:** series "TRI-OUT with Matt", reel vertikal 28 sampai 40 detik, pekerja kantoran 9-5 di Jakarta yang latihan triathlon (jangan sebut "Ironman" di usulan). Footage HP, banyak selfie dan omongan bareng temen. Diedit di DaVinci Resolve, 30 fps. EP.03 v1 udah jadi. Keluhan Matt: ada potongan yang ngegantung, contohnya dia nanya temennya "gimana bos" lalu dipotong sebelum temennya jawab. Template: hook dulu, lockup 4 kata TRI / -OUT / WITH / MATT di atas klip hidup (0,47 / 0,47 / 0,47 / 0,77 dtk, total 2,17), isi, tutup "outpace yourself." kecil di atas gambar beku, blur, gelap.
**Dipakai buat:** susunan EP.03 v2.
**Udah diketahui:** `../../2026-12-28-bedah-referensi-video.md`, `../../2026-12-29-riset-referensi.md`, `../../2026-12-30-referensi-tiktok-ig.md`. Video di situ jangan diulang. Kreator yang sama boleh maksimal 1 video baru.
**Yang dicari:** minimal 10 reel Instagram atau TikTok (bukan YouTube), 15 sampai 90 detik, yang ada orang ngomong atau ceritanya. Campuran: lari, triathlon, vlog harian. Minimal 3 dari Indonesia, minimal 3 Instagram, minimal 4 yang ada lebih dari satu orang di gambar. Saring dari kandidat yang lebih banyak. Per reel catat:
1. Link, kreator, durasi, struktur per detik (hook, isi, puncak, tutup).
2. Jumlah shot, panjang shot median, terpanjang, terpendek, dan shot mana yang ditahan lama.
3. Cara ngenalin orang (nama, teks, omongan) dan acara atau tempat, di detik berapa.
4. Cut di omongan: kalimatnya selesai dulu, atau gambar ganti sementara omongan jalan terus.
5. Cara nutup: kata, gambar, dan berapa detik sesudah kata terakhir.
6. Satu hal yang bisa Matt tiru pakai HP, dan satu kelemahannya.
**Alat ukur (pakai ini, jangan nebak detik):** di PowerShell
```
$env:HF_HUB_OFFLINE=1; $env:PYTHONIOENCODING="utf-8"
& C:\Users\matth\video-tools\venv\Scripts\python.exe C:\Users\matth\Videos\creative-os-work\2026-12-31_trio-riset\bedah.py "<url>" .\kerja 2 id
```
Keluar: `kerja\<id>.jpg` (frame tiap 0,5 dtk, angka fps bisa dinaikin) dan `kerja\<id>.txt` (perkiraan cut, omongan per kata, jarak cut ke kata). ±20 dtk per video. Argumen bahasa `id` atau `en`, kosongin kalau gak tau. Lihat jpg-nya beneran. Deteksi cut bisa salah di gerakan cepat atau kilat, dan jam kata whisper bisa meleset ±0,2 dtk, jadi cocokin sama sheet. Folder `kerja` boleh dibuat (pengecualian dari aturan "jangan bikin file lain"), Claude yang mindahin. Video sendiri jangan disimpan. Kalau alatnya gagal, tulis error-nya di result dan pakai cara lain.
**Jangan dipakai lagi:** link di `C:\Users\matth\Videos\creative-os-work\2026-12-31_trio-riset\sudah-dipakai.txt`, termasuk yang ada di `../02-ep03-hook/result.md`.
**Gak perlu:** views, likes, followers, tutorial, video yang cuma lagu tanpa cerita. Halaman minta login = lewatin, catat.
**Bentuk hasil:** tabel ringkas dulu (1 baris per reel, angka dari alat), lalu 3 sampai 5 baris per reel, lalu pola yang muncul di 4 reel atau lebih dengan nomor reel-nya. Maksimal 150 baris. Sebut nama file sheet tiap reel.
**Dianggap bagus kalau:** tiap angka bisa dicocokin ke `kerja/<id>.txt` atau `.jpg`, dan pola cuma ditulis kalau hitungannya bener. Kalau yang layak cuma 8, setor 8 dan bilang.
