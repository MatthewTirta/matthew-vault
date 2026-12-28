---
type: project
status: live
updated: 2026-12-28
tags: [project, mcp, training, coach-tirta]
---
# Intervals.icu → Claude connector

- Custom remote MCP so Claude can pull Intervals.icu data on demand, read + write (planned workouts, wellness).
- Code: GitHub `MatthewTirta/intervals_icu`, deployed on his Vercel account.
- Connected in Claude as "Intervals_ICU".
- Units: metres, seconds, m/s. Dates local (Asia/Jakarta).
- `create_event` works for WORKOUT events (Coach Tirta `push:`), syncs to COROS. Athlete settings (FTP, weight) are read-only via the connector; Matt sets them in Intervals.
- `list_activities` needs `full: true` for HR zone times and RPE.
- Wellness lags COROS by hours; today's row can be empty in the morning. Use COROS for last night's sleep/HRV.
- Swim threshold is still 2:00/100 m (28 Dec), so swim durations show too short.

## Workout text that parses into steps
Every step needs its own line starting with `- `. Plain text lines give 0 steps.
```
Warmup
- 300mtr easy intensity=warmup

Drill 4x
- 50mtr drill → swim

Main 3x
- 300mtr RPE 4-5
- 30s intensity=rest

Cooldown
- 100mtr easy intensity=cooldown
```
- Swim steps in multiples of 50 m (50 m pool; COROS only counts on wall touch).
- Ranges like `8-10m` don't parse. `9m rest` synced as a training step; use `intensity=rest`. Whether COROS shows that as rest is not confirmed.
- Strength: only name + notes reach COROS, no exercise list. Build STR templates once in the COROS app.
- Run and gym on the same day = two events.

- Swim ditulis ulang 28 Des: durasi otomatisnya jauh kependekan, jadi set `moving_time` lagi di panggilan terpisah **sesudah** ganti deskripsi. Kalau digabung, ketimpa.

## Credentials
- Not stored in the vault.

## Log
- 2026-12-28: added workout syntax and sync lessons from the Dec chats. Found: all 11 swims in the January block have 0 parsed steps.
- 2026-12-01: added create_event / read-only settings notes from Coach Tirta export.
