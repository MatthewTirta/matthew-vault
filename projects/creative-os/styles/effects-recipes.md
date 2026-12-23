---
type: guide
status: active
updated: 2026-12-23
tags: [creative-os, editing, effects]
---
# Resep efek "crazy"

Cara bikin efek ala CapCut di Claude Code. Semua nilai = titik awal, cek di stills lalu tanya Matt.

## Speed ramp / velocity
- cutvideo cuma punya **speed tetap per klip** (0,25-4x). Ramp dibikin dari beberapa potongan klip berurutan (mis. 2,5x, 1,5x, 0,8x, 0,4x, 0,25x) atau kurva `setpts` di FFmpeg.
- Ngerem 0,2-0,3 s. Lebih lama = kerasa ngambang, bukan mukul.
- **Frame asli:** output 60 fps di 0,25x butuh rekaman 240 fps. Klip 60 fps di 0,5x tinggal 30 gambar/detik (masih oke), di 0,25x tinggal 15 (patah). Interpolasi dilarang di CLAUDE.md, jadi batas klip 60 fps = 0,5x, kecuali Matt ok.
- Audio asli di bagian ramp dimatiin, ganti whoosh + sub drop.

## Freeze + aura glow
1. Pilih frame: badan utuh, muka jelas, background agak gelap.
2. Pisahin orangnya (`rembg`), cek tepi rambut dan tangan di stills.
3. Susun: background digelapin 40-60% dan diburemin, glow satu warna dari mask yang dilebarin + blur besar (sekitar 40-80 px), orangnya di atas tetap tajam.
4. Glow muncul 3-6 frame, bareng impact. Tahan 0,5-1 s. Balik ke gerakan pakai hard cut.
- Kalau mask-nya jelek, jangan dipaksa: pakai freeze + gelapin background aja.
- Glow cuma cahaya di belakang. Muka dan badan gak diubah.

## Shake
Geser 4-10 px bolak-balik tiap 1-2 frame, total 4-8 frame, mengecil. Cuma di hit. Crop 103% biar pinggir hitam gak kelihatan.

## Zoom punch
105-115% instan di hit, balik dalam 6-10 frame, atau tahan sampai cut berikutnya.

## Chromatic / RGB split
Merah dan biru geser 4-8 px berlawanan, 3-8 frame di bass drop. Jangan nyala terus.

## Flash
Putih penuh 2-6 frame. Video dengan banyak flash: **maksimal 3 kedip per detik**, aman buat penonton yang sensitif cahaya.

## Teks di belakang orang
`text_behind` di cutvideo (butuh `rembg`, ~0,7 s per frame). Cuma buat shot diam atau pelan.

## Foto 3D / parallax
Pisah orang dan background, background digedein pelan 100-106%, orangnya 100-103%. Isi lubang di belakang orang pakai background yang diburemin.

## Ghost trail
`echo` di cutvideo, 0,3-0,6 s di gerakan cepat.

## Belum bisa setara CapCut
Template JJ siap pakai, body effect AI, dan filter bawaan CapCut. Kalau Matt mau persis itu: selesain cut di sini, efeknya ditambah di CapCut.
