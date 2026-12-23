---
type: guide
status: active
updated: 2026-12-23
tags: [creative-os, editing, transitions]
---
# Transisi

Default = **hard cut di beat**. Transisi lain dipakai kalau style-nya minta atau gerakan kameranya emang mendukung. Maksimal 2 jenis per video.

| Transisi | Bayangannya | Cara (60 fps) | Syarat footage |
|---|---|---|---|
| Hard cut | langsung ganti | 0 frame | gak ada |
| Match cut | bentuk/gerakan nyambung: roda sepeda ke jam, kaki napak ke kaki napak | samain posisi, ukuran, arah objek di 2 frame yang ketemu | 2 shot mirip |
| Match-cut zoom | satu dorongan kamera nembus 2 tempat | potong di **tengah** zoom, speed dan arah sama | subjek di tengah |
| Whip pan | kamera kebanting geser, tau-tau pindah tempat | potong pas blur paling parah, arah sama, 8-16 frame tiap sisi | shot diawali/diakhiri kamera geser |
| Tutup lensa | tangan/baju/badan nutup kamera, kebuka di tempat lain | potong pas frame ketutup penuh, 1 frame sebelum beat | direkam sengaja |
| Flash putih | kedip putih di pukulan | putih ~0,1 s (6 frame), jangan lewat 0,15 s | cuma di drop / hit |
| Glitch | gambar robek digital lalu ganti | total < 0,25 s, RGB geser 4-8 px, garis scan | reveal |
| Speed ramp | dunia ngebut lalu ngerem di tempat baru | akhir klip A ngebut, awal klip B ngebut, potong di titik tercepat | gerakan satu arah |
| J-cut / L-cut | suara nyambung, gambar pindah | audio duluan / telat 3-30 frame | suara asli bersih |
| Black hit | layar mati sekejap sebelum drop | hitam 3-6 frame, **jangan di frame pertama video** | sebelum drop |

**Di cutvideo:** `audio_lead`/`audio_tail` buat J/L-cut, `whip`, `flash`, `glitch` ada bawaannya. Whip bawaan itu cuma geser halus: kalau footage gak ada gerakan kamera asli, mending hard cut.

**Hindari:** transisi beda di tiap cut, wipe dan slide bawaan, crossfade di video cepat.

## Koreksi Matt
