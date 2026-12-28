---
type: project
status: live
updated: 2026-12-28
tags: [project, data, coros, supabase, coach-tirta]
---
# Pace Lab + COROS snapshot pipeline

## Pipeline
- Two cloud scheduled tasks, 06:00 and 08:00 WIB daily; the second overwrites the same day so late-synced sleep still lands. Both work with laptop off. Never touch local disk, don't deploy.
- Pulls COROS data via the COROS connector → one JSON snapshot per day in Supabase.
- Supabase project `ycwdhccwqcfakrxowmny`, table `public.coros_snapshots` (`snapshot_date`, `snapshot_taken_at`, `payload jsonb`), upsert on `snapshot_date`.
- Each run pulls the widest window the API allows (28-day HRV via 4×7-day calls, 28d training load, 30d daily health, 30d sleep overview, 30d resting HR, 90d sport records) so missed runs self-heal.

## Dashboard
- Vercel project `pace-lab` → pace-lab-plum.vercel.app. Deployed from local via CLI, no GitHub repo connected.
- Reads Supabase client-side at page load and parses the raw COROS text itself (snapshots stored verbatim). New snapshots show on refresh, no redeploy.
- `data.json` removed → fails visibly if Supabase is unreachable instead of showing stale data.
- Gotcha: strip the "Sleep HRV Time Series" section from sleepHrv or the parser silently truncates.
- HR zones copied verbatim from the COROS app (6 zones, Recovery → Anaerobic Power), not computed from LTHR. Bounds in one `ZONES` array in `index.html`.

## Log
- 2026-12-28: ketiga task snapshot (06:00, 06:30, 08:00) dimatiin atas permintaan Matt, nggak dihapus. Arsip berhenti di 28 Des. Pace Lab dan app coach-tirta nggak dapat data COROS baru lagi, penggantinya [[dashboard-coach]].
- 2026-12-28: dicek ulang. Ada tiga task snapshot yang nyala, bukan dua: 06:00, 06:30, dan 08:00. Kartu "Readiness hari ini" di Pace Lab gagal muat, dan sarannya masih ikut rencana Runna. Tabelnya numpang di project Supabase `outpace-web`, jadi project itu nggak boleh dihapus buat beresin Pace Lab.
- 2026-12-28: pipeline now runs 06:00 + 08:00 (was 06:00 only) and stores `sleepOverview` and `restingHeartRate`. An extra 05:00 task is switched off. Both runs on 28 Dec succeeded. The Coach Tirta app is a separate dashboard: [[dashboard-vercel]].
- 2026-12-01: checked in Coach Tirta export, no changes. Dashboard reads Intervals.icu + COROS directly; Pace Lab stays the long-term archive.
