---
type: project
status: live
updated: 2026-12-01
tags: [project, mcp, training, coach-tirta]
---
# Intervals.icu → Claude connector

- Custom remote MCP so Claude can pull Intervals.icu data on demand, read + write (planned workouts, wellness).
- Code: GitHub `MatthewTirta/intervals_icu`, deployed on his Vercel account.
- Connected in Claude as "Intervals_ICU".
- Units: metres, seconds, m/s. Dates local (Asia/Jakarta).
- `create_event` works for WORKOUT events (Coach Tirta `push:`), syncs to COROS. Athlete settings (FTP, weight) are read-only via the connector; Matt sets them in Intervals.
- Credentials: not stored in the vault.

## Log
- 2026-12-01: added create_event / read-only settings notes from Coach Tirta export.
