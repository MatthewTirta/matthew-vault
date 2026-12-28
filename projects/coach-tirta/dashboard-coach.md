---
type: dashboard
status: trial
updated: 2026-12-28
artifact_url: https://claude.ai/artifact/5jPjFcFtUXcuA8pUbudNz4
tags: [dashboard, training, coach-tirta]
---
# Coach Tirta (dashboard baru)

**Open:** https://claude.ai/artifact/5jPjFcFtUXcuA8pUbudNz4 (artifact Claude, privat). Calon pengganti [[dashboard-vercel]], [[dashboard-daily]] dan [[pace-lab]]. Yang lama tetap jalan sampai yang ini kebukti.

## What it shows
- **Hari ini:** sesi kemarin/hari ini/besok, kondisi badan, tiga omongan paling penting, strip 14 hari, isi tas buat sesi panjang.
- **Minggu:** 7 hari ke depan, jam per minggu, rencana lawan kebiasaan, kalender + rekap bulanan.
- **Belitung:** hitung mundur, jarak terjauh lawan jarak lomba, asal target 3:15, milestone, kebugaran lawan capek.
- **Olahraga:** HR tiap sesi lawan batas santai, rekor, detail sesi.
- **Badan:** tidur 30 malam, HRV, resting HR.

## Data
- Langsung dari connector tiap dibuka. Data terakhir tampil dulu, yang baru nyusul (COROS bisa ~20 detik).
- COROS: tidur. Intervals: rencana, aktivitas, HRV, resting HR, kebugaran.
- `alasan` (kenapa bolong) disimpen di database artifact.
- Gak pakai Supabase. Connector Intervals tetap jalan di Vercel (`intervals-icu-mcp`), jangan dihapus.
- Jebakan: connector Intervals motong jawaban di 200.000 karakter. Aktivitas ditarik lewat `api_get` + `fields=`, jangan `list_activities full:true` buat rentang panjang.

## Source
`dashboard/` di folder ini. Angka aturan dan tanggal lomba cuma di `dashboard/config.js`. Ganti di situ, lalu pasang ulang ke artifact yang sama.

## Known issues
- Tanggal Belitung dan Bintan 2027 masih patokan dari 2026.
- Belum dicoba di HP Matt.

## Log
- 2026-12-28: dirapihin (Matt). Menu gym langsung kebaca, tombol tarik ulang jadi ikon, daftar 7 hari dua baris, sisa rencana minggu ini jadi batang transparan, tulisan grafik lebih gede di HP, ada total waktu Belitung, nama sesi baru dari bible v1.4 dikenali. Dites pakai salinan data asli di 320, 390, dan 1280 px.
- 2026-12-28: jatah waktu Belitung ikut bible v1.4: renang 39-41, sepeda 86-89, lari 62-65, transisi 5-8 menit (was 34-39 / 80-86 / 60-63 / 4-8).
- 2026-12-28: batas lari santai jadi 155 (was 150).
- 2026-12-28: dibuat dari [[dashboard-philosophy]]. Hitungan dicek ke data asli, layar dites ukuran HP dan laptop pakai data asli yang disalin.
