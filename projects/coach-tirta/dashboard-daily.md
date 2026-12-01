---
type: dashboard
status: live
updated: 2026-12-01
artifact_url: https://claude.ai/artifact/3XAC5NBX5Qg4b5tXPtxt7c
claude_project: Coach Tirta
tags: [dashboard, training, coach-tirta]
---
# Coach Tirta — Daily Dashboard

**Open:** https://claude.ai/artifact/3XAC5NBX5Qg4b5tXPtxt7c (Claude artifact, Data type, pinned). Read mode: **public** (anyone with the link).

## What it shows
- Today's readiness (sleep, HRV, RHR, load) and today's planned workout.
- Recent activities (9 weeks), next 7 days of planned events, wellness trend (CTL/ATL).
- Manual log: knee 0–10, soreness, energy, RPE.
- Rules applied: readiness check + R-INT-04 (first sync). Knee rule still the old one (>3/10 = no run).

## Data sources
- **activities:** Intervals.icu `list_activities`, 9 weeks, limit 300 (no `full:true` yet).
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
- Sync v2 (vs bible v1.0 / guardrails v1.2) found 10 diffs: knee bands, test exclusions, hard-session names, illness rules. Waiting for Matt's "ya".
- `full:true` for activities: Matt approved it; first try was blocked by a permission check. Goes in with sync v2.
- Public read mode: decide if it should go private.

## Log
- 2026-12-01: export filled data sources and sync status (was "to fill from export").
- 2026-11-26: first sync: readiness + R-INT-04 applied.
