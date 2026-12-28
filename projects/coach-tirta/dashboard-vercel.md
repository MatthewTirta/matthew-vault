---
type: dashboard
status: live
updated: 2026-12-28
artifact_url: https://coach-tirta.vercel.app
claude_project: Coach Tirta
tags: [dashboard, training, coach-tirta, vercel]
---
# Coach Tirta: app Vercel

**Open:** https://coach-tirta.vercel.app (Vercel project `coach-tirta`). Terpisah dari [[dashboard-daily]] (Claude artifact) dan [[pace-lab]].

**Ini app yang mau Matt ganti dan bikin lebih bagus** (28 Des).

## What it shows
Dibaca dari kode deploy 13 Des, bukan dari layar aslinya.
- **Today (11 kartu):** strip 14 hari, season road, sesi kemarin/hari ini/besok, readiness, 7 hari ke depan, "What the data says", fitness vs fatigue, jam per minggu, rekor, "Everything else", log harian.
- **Ride / Swim / Run:** metrik utama, efisiensi per detak jantung, zona, jam per minggu dan per bulan, rekor, sebaran jarak, detail tiap sesi (HR dan pace).
- **Body:** recovery, tidur 30 malam, load ratio, langkah, resting HR + HRV 90 hari, berat.
- **Data:** Intervals.icu lewat API di server, COROS dari snapshot Supabase (jadi bukan live).

## How it's updated
- Dibangun di Claude Code. Deploy pertama 11 Des, terakhir 13 Des 2026 ~20:50 WIB. Nggak ada metadata Git di deploy-nya.

## Known issues
- 13 Des: tidur "semalam" nampilin 7j19 / HRV 51, itu data 12 Des. Aslinya 6j05 / HRV 40. Penyebab menurut coach: Intervals belum sync, terus app diam-diam mundur ke hari terakhir yang ada datanya.
- Prompt fix buat Claude Code dikasih hari itu: tidur/HRV/RHR dari snapshot COROS, tiap angka ada tanggalnya, "menunggu sync" kalau kosong. Deploy malamnya kemungkinan fix ini, **belum dikonfirmasi**.
- Prompt itu masih pakai aturan readiness lama (RHR ≥53, HRV, tidur <6 jam). Guardrails v1.3 (21 Des) udah cuma red flag, jadi app ini kemungkinan beda sama artifact. Dicek 28 Des di kodenya: memang masih aturan lama, termasuk rata-rata tidur 7 jam (sekarang 6,5) dan band 4,5–5,5 jam.

## Log
- 2026-12-28: snapshot COROS dimatiin, jadi kartu kesiapan di app ini bakal nunjukin "menunggu sync" terus.
- 2026-12-28: jadi patokan rework. Kode dibaca, isi halaman ditulis ulang di atas.
- 2026-12-28: note dibuat (sebelumnya nggak ada di vault).
