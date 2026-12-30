Status: done
Dicek: 10 pilihan dicocokin ke frame, cocok. Urutan diubah di `../../2026-12-30-referensi-tiktok-ig.md`.
Round: 1

# Referensi video dari TikTok dan Instagram
**Pertanyaan:** Dari 76 video TikTok dan Instagram ini, mana 10 yang paling "gue banget" buat Matt?
**Dipakai buat:** nentuin video yang direkam berikutnya.
**Udah diketahui:** `../../2026-12-29-riset-referensi.md` (12 referensi, 11 dari YouTube) dan `../../2026-12-28-bedah-referensi-video.md`. Jangan masukin video yang sama lagi.

## Bahan
Folder `C:\Users\matth\Videos\creative-os-work\2026-12-30_referensi-tiktok-ig\`:
- `daftar.txt`: id dan nama akun. Id angka = TikTok (`https://www.tiktok.com/@<akun>/video/<id>`), id huruf = Instagram (`https://www.instagram.com/reel/<id>/`).
- `frames/<id>.jpg`: 24 potongan frame per video, ada detiknya.
- `meta/<id>.txt`: kreator, durasi, lagu, caption.

Mau lihat lebih rapat? Ambil frame sendiri dengan nyambungin `yt-dlp -o - <url>` ke `ffmpeg`. Cara `yt-dlp -g` kena 403. Contohnya di `sheet.py`. Jangan simpan file videonya.

## Yang dicari
1. Lihat semua 76 sheet. Coret yang lemah, bedah sisanya.
2. Pilih 10 terbaik, urut dari paling Matt. Minimal 4 Instagram, 4 TikTok, dan 2 dari Indonesia kalau memang ada yang layak.
3. Cek khusus empat gaya yang referensinya masih tipis: **ultra-wide**, huruf raksasa nyatu sama gambar, gambar susah dengan lagu manis (dari judul lagu di `meta/`), dan satu kejutan di akhir.
4. Dari 10 itu, 3 yang direkam duluan. Bandingin juga sama 3 usulan kemarin: mana yang lebih kuat?

**Gak perlu:** cari video baru, analisa angka, tutorial aplikasi edit, day in the life biasa, orang yang membelakangi kamera terus.

## Bentuk hasil
Tabel ringkas 10 baris (nomor, judul, link, curi ini, nilai), 3 yang direkam duluan, lalu per referensi:
- Link, kreator, durasi, file bukti
- Yang kejadian: cuma yang kelihatan di frame, sebut detiknya
- Kenapa Matt banget: prinsip di `design-philosophy.md`
- Curi ini: satu hal konkret
- Versi Matt: 3 sampai 5 shot, bisa direkam sendirian pakai HP. Jangan pakai kata "Ironman"
- Tebakan nilai Matt dan satu alasan bisa jatuh
- Belum dicek

Tutup dengan satu baris alasan buat tiap video yang dicoret.

**Dianggap bagus kalau:** tiap klaim bisa dicocokin ke frame, maksimal 4 nilai 9 ke atas, dan gak ada views, likes, atau followers. Kalau yang layak cuma 6, setor 6.
