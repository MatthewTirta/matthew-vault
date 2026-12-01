---
type: dashboard
status: live
updated: 2026-12-01
artifact_url: https://claude.ai/artifact/VAgnJ8Cw4tzvWZax9CpYYQ
claude_project: BRI Life
tags: [dashboard, client, bri-life]
---
# SERDE · SLA dashboards

The live SLA dashboards are **inside BRI Life's Jira**, not in Claude. Matt wanted it in Jira, and the scope moved from Kendala Aplikasi to **Perangkat** on 2026-11-30.

## 1. eazyBI dashboard "SLA Perangkat" (live)
- Where: Jira → Apps → eazyBI, account **Ticket IT Support**, Dashboards tab.
- Shows: report "SLA Met % per Assignee - Perangkat": per assignee, Issues created + Met % for TTFR / Time to approval / Time to completion / TTR. Page filters Request Type = Perangkat, Status = Exclude Rejected.
- Data: eazyBI import of SERDE (source user Indra Nurcahyo), daily 08:00 WIB. SLA import enabled for the 4 agent SLAs on 2026-11-30. Time to confirmation left out on purpose.
- Cross-checked against Jira REST (<0.5 pt difference).

## 2. Jira dashboard "SLA Dashboard" (id 13618, live)
- Owner muhammad imam, shared to logged-in users. Gadgets: SLA breached (filter 17358) → SLA hampir habis ≤4 jam (filter 17357) → eazyBI "SLA MET PER ASSIGNEE - PERANGKAT". 50 rows, refresh 15 min.
- JQL in [[bri-life-scripts]].

## 3. Claude artifact (empty)
- https://claude.ai/artifact/VAgnJ8Cw4tzvWZax9CpYYQ — "SERDE · SLA Kendala Aplikasi per Assignee" (Data type).
- Checked 2026-12-01: no datasets, no page. Created on 2026-11-30 at the start of the chat, then abandoned when Matt asked for the dashboard inside Jira. Nothing to migrate.

## Known issues
- New SLAs (Approval/Completion since Oct) and old ones (TTFR/TTR since Feb) cover different periods: add a monthly Time period filter?
- 15–17 Perangkat tickets without assignee show as 0% TTFR.
- No Jaringan version of the eazyBI report yet.
- Who should see it (eazyBI account users vs Jira gadget)? Does Indra need to know SLA import was enabled?

## Log
- 2026-12-01: rewritten from the BRI Life project export. Was: "SERDE · SLA Kendala Aplikasi per Assignee" Claude artifact as the live dashboard. That artifact is empty; the real dashboards are eazyBI "SLA Perangkat" + Jira "SLA Dashboard" 13618.
- 2026-11-30: eazyBI report + dashboard built; filters 17357/17358 + gadgets added to 13618.
