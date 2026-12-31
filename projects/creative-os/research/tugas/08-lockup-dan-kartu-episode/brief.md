Status: done
Dicek: 3 series dicocokin ke frame, kutipan TikTok dibaca di halamannya. Frame dipindah ke `C:\Users\matth\Videos\creative-os-work\2026-12-31_trio-riset\kerja\08`. Ringkasan: `../../2026-12-31-riset-potongan-reels.md`.
Round: 1

# Lockup series, nomor episode, dan kartu penutup
**Pertanyaan:** Gimana series video pendek nampilin nama series, nomor episode, dan kartu penutup tanpa bikin orang skip?
**Konteks:** series "TRI-OUT with Matt", reel vertikal 28 sampai 40 detik, pekerja kantoran 9-5 di Jakarta yang latihan triathlon (jangan sebut "Ironman" di usulan). Footage HP, banyak selfie dan omongan bareng temen. Diedit di DaVinci Resolve, 30 fps. EP.03 v1 udah jadi. Keluhan Matt: ada potongan yang ngegantung, contohnya dia nanya temennya "gimana bos" lalu dipotong sebelum temennya jawab. Template: hook dulu, lockup 4 kata TRI / -OUT / WITH / MATT di atas klip hidup (0,47 / 0,47 / 0,47 / 0,77 dtk, total 2,17), isi, tutup "outpace yourself." kecil di atas gambar beku, blur, gelap.
Lockup 4 kata, urutan hook lalu lockup, dan "outpace yourself." udah diputusin Matt. Jangan usul ganti. Yang masih terbuka: di mana nomor episode muncul, apa yang jalan di bawah lockup (gambar dan suara), dan berapa lama kartu penutup.
**Dipakai buat:** lockup dan penutup EP.03 v2.
**Yang dicari:**
1. Minimal 8 series bernomor atau bernama di Instagram Reels atau TikTok (YouTube Shorts maksimal 2), olahraga atau diary diutamain, minimal 1 Indonesia. Per series: detik mulai dan lama nama series tampil, bentuk (kartu penuh / di atas klip jalan / teks kecil yang nempel terus), letak nomor episode (gambar, cover, caption), omongan jalan terus atau berhenti di bawahnya.
2. Kartu penutup: lama, isi, dan apakah aksi atau suara jalan sampai akhir. Loop atau enggak.
3. Panduan resmi TikTok, Instagram/Meta, atau YouTube soal pembuka, branding, dan penutup video pendek. Kutip pendek, kasih link. Kalau gak ada data soal skip karena lockup, bilang gak ada.
4. Dua opsi buat nomor episode EP.03 dan dua opsi penutup, lengkap angka detik dan frame di 30 fps, plus risikonya.
**Alat ukur (pakai ini, jangan nebak detik):** di PowerShell
```
$env:HF_HUB_OFFLINE=1; $env:PYTHONIOENCODING="utf-8"
& C:\Users\matth\video-tools\venv\Scripts\python.exe C:\Users\matth\Videos\creative-os-work\2026-12-31_trio-riset\bedah.py "<url>" .\kerja 2 id
```
Keluar: `kerja\<id>.jpg` (frame tiap 0,5 dtk, angka fps bisa dinaikin) dan `kerja\<id>.txt` (perkiraan cut, omongan per kata, jarak cut ke kata). ±20 dtk per video. Argumen bahasa `id` atau `en`, kosongin kalau gak tau. Lihat jpg-nya beneran. Deteksi cut bisa salah di gerakan cepat atau kilat, dan jam kata whisper bisa meleset ±0,2 dtk, jadi cocokin sama sheet. Folder `kerja` boleh dibuat (pengecualian dari aturan "jangan bikin file lain"), Claude yang mindahin. Video sendiri jangan disimpan. Kalau alatnya gagal, tulis error-nya di result dan pakai cara lain.
**Jangan dipakai lagi:** link di `C:\Users\matth\Videos\creative-os-work\2026-12-31_trio-riset\sudah-dipakai.txt`, termasuk yang ada di `../02-ep03-hook/result.md`.
**Gak perlu:** desain font, logo baru, views atau followers.
**Bentuk hasil:** tabel, maksimal 100 baris.
**Dianggap bagus kalau:** tiap durasi diukur dari frame (naikin fps sheet ke 5 atau lebih di bagian lockup kalau perlu) dan keputusan Matt yang udah ada gak dilanggar.
