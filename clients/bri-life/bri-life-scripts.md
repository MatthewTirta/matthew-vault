---
type: knowledge
status: active
updated: 2026-12-01
source: Claude Project BRI Life — claude/bri-life-scripts.md (export 2026-12-01)
tags: [client, bri-life, jql, scripts]
---
# BRI Life — Scripts, JQL & Filters

Shipped or tested JQL / scripts, what they do, and known gotchas.

## SERDE Perangkat — SLA monitoring filters (2026-11-30)
Used on Jira dashboard **"SLA Dashboard"** (id 13618, owner muhammad imam, shared to logged-in users). Gadget order: SLA breached → SLA hampir habis → eazyBI "SLA MET PER ASSIGNEE - PERANGKAT". Both Filter Results gadgets: 50 rows, columns Key / Summary / Priority / Status / Assignee / Time to first response / Time to approval / Time to completion / Time to resolution, auto refresh 15 min.

Agent SLAs only: TTFR, Approval, Completion, TTR. **Time to confirmation is excluded on purpose** (Matt, 2026-11-30): it is the customer's clock and the auto-close trigger, not an agent metric.

### Filter 17357 — "SERDE Perangkat - SLA hampir habis (≤4 jam)"
```
project = SERDE AND "Request Type" = "Perangkat (SERDE)" AND statusCategory != Done AND (
  ("Time to first response" = running() AND "Time to first response" > remaining("0m") AND "Time to first response" < remaining("4h")) OR
  ("Time to approval" = running() AND "Time to approval" > remaining("0m") AND "Time to approval" < remaining("4h")) OR
  ("Time to completion" = running() AND "Time to completion" > remaining("0m") AND "Time to completion" < remaining("4h")) OR
  ("Time to resolution" = running() AND "Time to resolution" > remaining("0m") AND "Time to resolution" < remaining("4h"))
) ORDER BY "Time to first response" ASC, "Time to completion" ASC, created ASC
```

### Filter 17358 — "SERDE Perangkat - SLA breached (masih open)"
```
project = SERDE AND "Request Type" = "Perangkat (SERDE)" AND statusCategory != Done AND (
  "Time to first response" < remaining("0m") OR "Time to approval" < remaining("0m") OR
  "Time to completion" < remaining("0m") OR "Time to resolution" < remaining("0m")
) ORDER BY created ASC
```

### Gotchas
- `remaining()` only matches the **ongoing** cycle; `< remaining("0m")` = ongoing and already overdue. Completed breached cycles are not listed (use `everBreached()` for history).
- `= running()` excludes paused clocks (e.g. Completion paused in Confirmation), so paused SLAs never show as "about to expire".
- `statusCategory != Done` also drops **Confirmation** (category Done), Closed and Rejected. If Confirmation is ever moved to In Progress category, Completion (paused) still won't show in the near-expire list, but a breached-and-paused Completion would show in the breached list.
- Remaining time is in **working time** of BRI Life Calendar 2026, not wall clock.
- TTFR goal is 30m, so every brand-new Perangkat ticket appears in the ≤4h list until first response. Expected.
- REST filter share type must be lowercase `authenticated` (uppercase and `loggedin` returned 400 on 2026-11-30).
- Tested 2026-11-30 on all SERDE open tickets (Perangkat had 0 open): breached TTFR = 30 (e.g. SERDE-8579 −48m), ≤4h TTFR = 2 (SERDE-8582 3m left).
- Rollback: delete gadgets from dashboard 13618, delete filters 17357 / 17358.

## SERDE — SLA met JQL pattern (verified 2026-11-30)
- Met: `"<SLA>" = completed() AND "<SLA>" != everBreached()`
- Breached (ever): `"<SLA>" = everBreached()`

## Reusable JQL patterns (from issues log + memory)
- "Stuck in status X for N": `status = X AND NOT status CHANGED TO X AFTER -N`. Never `status CHANGED TO X BEFORE -N` (matches ANY past entry) and never `updated <= -N`.
- Field-type disambiguation when several fields share a name (e.g. 8 fields named "End Date"): `"Field Name[Type]"` with NO dot before the bracket. `"Field Name.[Type]"` gives "Field does not exist" and a scheduled rule then silently matches 0 work items (audit log shows "No actions performed", no error). Safer: `cf[12837]`. (Confirmed on DEV "Auto Close Work Item [PIR → Close]".)
- Done without Resolution check (site-wide): `statusCategory = Done AND resolution IS EMPTY`
- DEV Epic completeness: `project = DEV AND type = Epic AND ("KPI 2026" IS EMPTY OR "Initiative Type" IS EMPTY OR cf[12850] IS EMPTY)`
- Work items touched by me on a day: `issuekey IN updatedBy(currentUser(), "2026-10-12", "2026-10-13") ORDER BY updated DESC` (config changes only show in the Jira admin Audit log + Automation audit log).
