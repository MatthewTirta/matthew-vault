---
type: workstream
status: active
updated: 2026-12-01
tags: [client, bri-life, jsm]
---
# BRI Life — SERDE (JSM)

Space "Service Desk JSM", key SERDE (id 14301), brilife.atlassian.net. Live since ~mid Feb 2026. Full config: [[bri-life-instance-map]]. Rules: [[bri-life-automations]].

## Now
- **4 request types, 4 separate workflows**: Akses dan Akun, Aplikasi (Kendala Aplikasi), Jaringan, Perangkat (JQL name "Perangkat (SERDE)").
- **Perangkat + Jaringan** run the Confirmation pattern: In Process → Done transition → **Confirmation** → Closed (Resolution set at Closed), Revisi back to In Process. L1 Service Desk / NOC → L2 Lead → L3 Dept. Head approval.
- SLAs Perangkat + Jaringan (BRI Life Calendar 2026, working time): TTFR 30m · Approval 8h · Completion 24h (pauses in Confirmation) · Confirmation 12h · TTR Perangkat flat 80h, Jaringan priority 12–60h. TTR pauses in Confirmation (all request types).
- Confirmation loop rules: heads-up comment → reporter replies **CLEAR/CONFIRM** (close) or **PROBLEM** (back to In Process) → silence = auto-close after 12 jam kerja. Every close rule comments first, then transitions (Closed/Rejected block comments).
- New-ticket email: Perangkat → service-desk@brilife.co.id, Jaringan → noc@brilife.co.id.
- Aplikasi and Akses dan Akun stay on Done → Closed (Matt's call, 2026-11-30). Akses dan Akun keeps the WfCR ping-pong + 24h auto-reject.
- Reporting: eazyBI dashboard "SLA Perangkat" + Jira "SLA Dashboard" (13618) with filters 17357/17358, see [[dashboard-serde-sla]] and [[bri-life-scripts]].
- **Nothing built 25–30 Nov has been tested on a real ticket yet.**

## Decisions
- Time to confirmation is the customer's clock and the auto-close trigger, never an agent metric (Matt, 2026-11-30).
- Rule names prefixed `[SERDE]`. Extend existing rules with `"Request Type" in (...)` instead of adding new ones.
- Goal JQL on request type / priority only, never status.

## Ideas / not decided
- Round-robin auto-assign Perangkat to the 3 agents; skip new-ticket email for agent-created tickets.
- Notify assignee when the reporter comments in Confirmation without a keyword; Indonesian keyword aliases (SELESAI / MASALAH).
- Confirmation status category Done → In Progress.
- Auto-reject fix: hourly JQL `NOT status CHANGED TO "Waiting for Customer Response" AFTER -24h` (❓ applied), or a working-time version (field `Batas Balasan Customer` + `plusBusinessDays(1)`). Reopen the 42 wrongly rejected tickets?
- Email channel → new request type "Permintaan via Email" (plan from 2026-10-19).
- Move the access-request .docx form into the JSM request form.
- Jira ↔ Teams notification bugs (from Aug 2026 memory, no newer detail).

## Log
- 2026-12-01: rewritten from the BRI Life project export. Was: "4 request types across 2 workflows (SRE/Dev flow + Access Manager flow)" and "digest cron `0 15 8 ? * MON-FRI`" as the main automation. Live read 2026-11-30 shows 4 workflows; the digest is likely rule "Notifikasi Email Status Open > 2 Hari" (cron is UTC, unverified).
- 2026-11-30: Jaringan moved to the Confirmation pattern; TTR pause on Confirmation; NOC email rule; eazyBI SLA Perangkat + Jira SLA filters.
- 2026-11-25: Perangkat TTFR 15m→30m, Confirmation 16h→12h; Confirmation keyword rules; comment-before-close fix; Perangkat new-ticket email.
- 2026-11-23: auto-reject bug found (42/380 wrong rejects).
- 2026-11-03: SERDE-7666 docx preview issue; Akses dan Akun CSV export (~2,080).
- 2026-10-20: Perangkat workflow + SLA redesign (Confirmation status created).
