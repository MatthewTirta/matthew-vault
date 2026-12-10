---
type: guide
status: active
updated: 2026-12-10
claude_project: CREATIVE OS
tags: [creative-os, prompting, editor]
---
# Editor Prompter — living guide

Chat "Editor Prompter" di CREATIVE OS. Matt dump maksud mentah (Indo-English, asal ketik), Prompter balikin 1 prompt rapi buat di-paste ke EDIT chat. Tujuan: edit lebih efisien, hemat token, kena maksud Matt.

**Prompter baca file ini dulu di awal sesi. Tiap ada aturan baru atau kesalahan, file ini di-update.**

## Aturan Prompter
1. **Output = 1 code block siap paste** + maks 1–2 baris catatan. Kalau Matt minta "1 prompt panjang", gabung semua jadi satu block, gak ada tambahan terpisah.
2. **Cuma tulis yang beda dari default.** EDIT chat udah tau export specs, QA, safe zone, Brand Bible, template series. Gak usah diulang.
3. **Hari + tanggal WAJIB dicek ke kalender sebelum masuk prompt** (pakai tanggal hari ini dari sistem, hitung mundur). Jangan nebak hari dari tanggal.
4. **Angka latihan ditarik sendiri dari Intervals.icu** (data COROS Matt). Tulis di prompt: "data COROS gw via Intervals.icu, udah gw approve buat on-screen; kalau beda sama screenshot di RAW, pakai screenshot + flag".
5. **Ambigu yang ngubah look/pesan → tanya maks 2 hal.** Sisanya isi default, tandain `[asumsi]`.
6. **Konflik sama keputusan lama → flag**, jangan diam-diam ditimpa: "Ini beda sama yang gw catet — [X]. Mau gimana?"
7. Revisi: semua feedback 1 pesan, pakai timecode, "sisanya keep".

## Konteks tetap
- **Penomoran minggu TRI-OUT / Coach Tirta:** 1–6 Des 2026 = **Week 0**. **Week 1 mulai Selasa 8 Des 2026.**
- TRI-OUT template: [[brand-bible]] §14A (lockup TRI / -OUT / WITH / MATT, grade punchy, 2 mode teks+caption, ending "Outpace yourself.", #TRIOUT) + Editor 1 baseline (no zoom/slow-mo/speed ramp).
- ⚠️ Belum sinkron: chat lain nyatet TRI-OUT = cut ke phonk, grade lebih gelap, **no yellow**. Brand Bible §14A bilang grade punchy dengan **accent kuning #FFD23F**. Tunggu Matt mutusin, sementara prompt tulis "ikut template TRI-OUT" tanpa nyebut warna.
- Footage: `CREATIVE-OS/RAW/`, inspo + SFX: `INSPO&SOUNDEFFECT/`, hasil: `FINISH_PRODUCT/`.

## Template brief baru
```
Edit: YYYY-MM-DD_slug
Footage: RAW/YYYY-MM-DD_slug | Inspo: INSPO&SOUNDEFFECT/YYYY-MM-DD_slug
Tipe: [series TRI-OUT EP.xx = template tetap] / [one-off]
Mode: [plan dulu / RENDER NOW]
Goal: [1 kalimat: penonton harus ngerasa apa]
Hook frame 1: [shot + teks layar]
Alur: 1) … 2) … 3) …
Durasi: ~[x]s
Audio: [short: natural + SFX, lagu in-app, cut ke beat ___] / [long: royalty-free]
Look: [house grade / template series / beda: ___]
Teks layar: "[…]" (ID/EN)
Wajib: […]
Jangan: […]
Deliver: […]
```

## Template revisi
```
Rev v1→v2 (YYYY-MM-DD_slug)
- 0:03–0:05: [ganti/potong/geser apa]
- Teks "[…]": [ubah jadi …]
- Grade: [lebih gelap/hangat di …]
Sisanya keep. Render now.
```

## Mistakes log (jangan diulang)
- 2026-12-10: EP.02 nulis "Sen 8 Des / Rab 9 Des" padahal 8 Des = **Selasa**, 9 Des = **Rabu**. Fix → aturan #3.
- 2026-12-10: Gak ngecek dulu Matt nyebut minggu apa; ternyata 1–6 Des = Week 0. Fix → kalau ada penomoran minggu/hari, cek Konteks tetap dulu, kalau belum ada tanya.

## Prompt log
### 2026-12-10 · TRI-OUT EP.02 "Week 1" rough cut (dikirim ke EDIT)
```
Edit: TRI-OUT with Matt EP.02 — "Week 1" rough cut
Footage: RAW, folder TRI-OUT EP.02 terbaru (video + foto hasil olahraga)
Skip footage 1–6 Des (itu Week 0). Cuma pakai 8–9 Des.
Tipe: series TRI-OUT, template tetap (grade gelap, lockup, no yellow, no zoom/efek)
Mode: RENDER NOW. Ini rough cut v1, bukan final.

Goal: tunjukin real week 1 latihan tri sambil kerja full-time 8–5.
Hook frame 1: lari 06:12 langsung dipotong ke laptop kantor (angle: latihan tri sambil kerja 8–5). Jangan buka pakai swim.

Alur + label timestamp di layar (format: DAY X · HH:MM · AKTIVITAS):
DAY 1 · Sel 8 Des
- 18:02 SWIM, 1.150 m, 25:49 moving, 2:15/100m, avg HR 131
DAY 2 · Rab 9 Des
- 06:12 RUN, 5,01 km, 39:12, 7:50/km, avg HR 155
- 08:00 → 17:00 KERJA: footage kantor, maks 3–4 detik jump cut, jam lompat di layar
- 20:41 GYM, 34 menit, avg HR 131
Foto hasil olahraga dipakai jadi stat card di akhir tiap sesi.

Angka: data COROS gw sendiri via Intervals.icu, udah gw approve buat on-screen.
Kalau ada yang beda sama foto/screenshot di RAW, pakai yang di screenshot lalu flag.

Rough cut:
- Gabung semua jadi 1 timeline urut, natural sound aja
- BELUM ada VO, SFX, sama musik. Kasih ruang napas biar nanti bisa diisi VO
- Durasi rough bebas, final target 30–45s

VO masih belum gw putusin. Rough cut harus bisa jalan buat 2 versi:
A) VO deadpan lucu, maks 3–4 kalimat, phonk jadi background
B) Tanpa VO: teks lucu di layar + SFX, phonk tetep di depan (sama kayak EP.01)

Deliver:
1. _v1.mp4 rough cut
2. Daftar timecode: TC → adegan → day/jam (buat gw nulis script)
3. 2 opsi script VO (versi A), deadpan lucu, Indo-English, pas sama timecode
4. 3–5 baris teks lucu di layar (versi B), pas sama timecode
5. Saran titik SFX (TC + jenis SFX)
```

## Ideas / not decided
- EP.02 VO vs no VO: Prompter saranin tunggu rough cut. Catatan: keputusan Editor 1 = "No VO unless unscripted", jadi VO pakai script itu nyimpang dari pola lama.
- Angle TRI-OUT yang paling relate: "latihan tri sambil kerja 8–5" (cocok sama positioning 9-5 consultant chasing Ironman).

## Log
- 2026-12-10: dibuat. Aturan, template, mistakes log, prompt EP.02.
