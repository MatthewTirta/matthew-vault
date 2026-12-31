Status: done
Round: 1

# Penutup dua kata yang muncul satu-satu, dan sisipan timelapse
**Pertanyaan:** Berapa timing yang enak buat (a) penutup dua kata besar atas-bawah yang muncul satu per satu, dan (b) sisipan timelapse rakit barang di video vertikal pendek?
**Konteks:** TRI-OUT with Matt EP.03, 9:16, 60 fps, diedit di DaVinci Resolve. Matt udah mutusin: tulisan OUTPACE di atas, YOURSELF di bawah, besar, di tengah layar, muncul satu-satu, di atas foto beku yang blur dan gelap. Dan sisipan timelapse waktu dia ngerakit trainer sepeda di rumah. Jangan usul ganti dua keputusan itu. Lockup pembukanya potongan keras 28 frame per kata.
**Dipakai buat:** timeline v3 EP.03.
**Yang dicari:**
1. Minimal 6 video vertikal (Reels/TikTok, Shorts maksimal 2) yang katanya muncul satu-satu di judul atau penutup. Ukur jeda antar kata, lama tahan sesudah kata terakhir, dan cara masuk (potong keras, geser, memudar). Link per baris.
2. Minimal 5 video vertikal dengan sisipan timelapse atau percepatan (rakit, masak, beres-beres). Ukur lama sisipan dan perkiraan kecepatannya, serta suaranya diapain.
3. Rekomendasi angka frame di 60 fps: satu pilihan utama dan satu cadangan buat masing-masing.
**Alat ukur:** di PowerShell
```
$env:HF_HUB_OFFLINE=1; $env:PYTHONIOENCODING="utf-8"
& C:\Users\matth\video-tools\venv\Scripts\python.exe C:\Users\matth\Videos\creative-os-work\2026-12-31_trio-riset\bedah.py "<url>" .\kerja 5 id
```
Keluar jpg frame dan txt di `kerja` (folder itu boleh dibuat). Lihat jpg-nya beneran. Video sendiri jangan disimpan.
**Gak perlu:** font, warna, views.
**Bentuk hasil:** rekomendasi di atas, lalu dua tabel. Maksimal 60 baris. Tandain [TERBUKTI] atau [DUGAAN].
