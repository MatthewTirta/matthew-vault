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

## What it shows
- Tidur, HRV, resting HR, readiness, fitness, dan sesi hari ini (dari chat 13 Des). Isi halamannya nggak kebaca waktu export, jadi belum dicek ulang.

## How it's updated
- Dibangun di Claude Code. Deploy pertama 11 Des, terakhir 13 Des 2026 ~20:50 WIB. Nggak ada metadata Git di deploy-nya.

## Known issues
- 13 Des: tidur "semalam" nampilin 7j19 / HRV 51, itu data 12 Des. Aslinya 6j05 / HRV 40. Penyebab menurut coach: Intervals belum sync, terus app diam-diam mundur ke hari terakhir yang ada datanya.
- Prompt fix buat Claude Code dikasih hari itu: tidur/HRV/RHR dari snapshot COROS, tiap angka ada tanggalnya, "menunggu sync" kalau kosong. Deploy malamnya kemungkinan fix ini, **belum dikonfirmasi**.
- Prompt itu masih pakai aturan readiness lama (RHR ≥53, HRV, tidur <6 jam). Guardrails v1.3 (21 Des) udah cuma red flag, jadi app ini kemungkinan beda sama artifact.

## Log
- 2026-12-28: note dibuat (sebelumnya nggak ada di vault).
