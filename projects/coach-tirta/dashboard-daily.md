---
type: dashboard
status: live
updated: 2026-12-22
artifact_url: https://claude.ai/artifact/3XAC5NBX5Qg4b5tXPtxt7c
claude_project: Coach Tirta
tags: [dashboard, training, coach-tirta]
---
# Coach Tirta — Daily Dashboard

**Open:** https://claude.ai/artifact/3XAC5NBX5Qg4b5tXPtxt7c (Claude artifact, Data type, pinned). Read mode: **private** (owner only; was public until 13 Dec).

## What it shows
- Today's readiness per G5 v1.3: GO, or EASY when sleep <5 h or <6 h two nights running. RHR/HRV shown as info only. Plus today's planned workout.
- Recent activities (9 weeks), next 7 days of planned events, wellness trend (CTL/ATL).
- Manual log: knee 0–10, soreness, energy, RPE.
- Rules applied: guardrails v1.3 / bible v1.2 — G5 red flags, knee bands G2(a) (4–5 amber, >5 no run), R-INT-04 hard count, 14-night sleep average vs 6.5 h (R-VOL-08), monthly loop card, research progress M1–M9.

## Data sources
- **activities:** Intervals.icu `list_activities`, 9 weeks, limit 300 with `full:true`.
- **events:** Intervals.icu, today + 7 days.
- **wellness:** Intervals.icu (RHR, HRV, sleep, CTL, ATL).
- **hrv:** COROS `querySleepHrv`, 7 days.
- **sleep:** COROS `querySleepOverview`, 14 days.
- **log:** artifact store `data/users/me/coach/log` (manual entries).
- **modules:** artifact store `data/coach/modules`.

## How it's updated
- Data refreshes live on open.
- Rules change only via `sync dashboard:` in the Coach Tirta project.

## Known issues
- Sleep dataset covers 14 nights; the monthly recap does the real monthly average.

## Log
- 2026-12-22: synced to guardrails v1.3 / bible v1.2 (readiness = G5 red flags only; was RHR/HRV/sleep<6 h/soreness flags with REST verdict). Sleep warning 6.5 h (was 7 h). Loop card weekly → monthly. M9 in modules.
- 2026-12-13: sync v2 done: knee bands, `full:true`, CT config block, countdowns; made private.
- 2026-12-01: export filled data sources and sync status (was "to fill from export").
- 2026-11-26: first sync: readiness + R-INT-04 applied.
