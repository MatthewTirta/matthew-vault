---
type: client
status: active
updated: 2026-12-01
claude_project: BRI Life
platform: Jira Cloud (Premium) + JSM, brilife.atlassian.net
tags: [client, bri-life]
---
# BRI Life — overview

## Engagement
- Scope: Jira Cloud / JSM admin + automation on brilife.atlassian.net (SERDE service desk, DDLC Adhoc OPEX↔EDA, Department Projects for IT PM, org admin & licensing, eazyBI).
- Matt's role: consultant (Progrez). Works from a Chrome session signed in as Jira admin **muhammad imam**, so changes show as Imam / Automation for Jira.
- Contacts (name + role): [[bri-life-client-comms]].

## Workstreams
| Workstream | Space | Status | Note |
|---|---|---|---|
| SERDE service desk | SERDE | Active. Perangkat + Jaringan on Confirmation loop, **untested on a real ticket** | [[serde]] |
| DDLC Adhoc (Dept EDA / OPEX) | OPEXDEMO ↔ EDA | Active. 8h auto-approve live, rule edit ❓ saved | [[ddlc-adhoc]] |
| Department Projects (IT PM) | DEV, RGO + 2 | Active. Parent-copy rule disabled, PIR rule reworked | [[department-projects]] |
| Org admin & licensing | admin.atlassian.com | Approved-domain leak found, fix ❓ applied | [[bri-life-issues-log]] |

## Key decisions
- Time to confirmation = customer clock + auto-close trigger, never in agent SLA % (2026-11-30).
- Jaringan copies Perangkat; Aplikasi and Akses dan Akun untouched for now (2026-11-30).
- Rules that close/reject must comment first (Closed/Rejected deny comments).
- Extend rules with `"Request Type" in (...)` instead of new rules; prefix `[SERDE]`.

## Open items (top)
- [ ] Test the Confirmation loop + new-ticket emails on a real Perangkat and Jaringan ticket (warn service desk / NOC first).
- [ ] Step billing starts **3 Dec 2026**: check plan, pay-as-you-go, usage; send the client email ([[bri-life-client-comms]]).
- [ ] Auto-reject JQL fix applied? Reopen the 42 wrong rejects?
- [ ] Approved domain brilife.co.id → JSM role Customer + admin approval.
- [ ] Jaringan TTR: priority goals or flat 80h? Revisit Jaringan targets after a month.
- [ ] Personal-account actor on "reopen on customer comment" rule → Automation for Jira.
- Full list: [[bri-life-open-questions]]

## Knowledge docs
- [[bri-life-instance-map]] — source of truth for the site config
- [[bri-life-automations]] — every rule, REST recipes, rollback
- [[bri-life-scripts]] — JQL / filters
- [[bri-life-issues-log]] — incidents, root cause, patterns
- [[bri-life-open-questions]]
- [[bri-life-work-log]] — what Matt did per day
- [[bri-life-client-comms]] — stakeholders, tone, email templates
- [[bri-life-project-instructions]] — Claude Project instructions (verbatim)

## Dashboards
- [[dashboard-serde-sla]] — eazyBI "SLA Perangkat" + Jira "SLA Dashboard" 13618 (the Claude artifact is an empty shell)

## Reusable patterns (export to other clients)
- "Stuck in X for N": `status = X AND NOT status CHANGED TO X AFTER -N`.
- Inherit-from-parent rules must be fill-if-empty.
- Confirmation loop package (workflow + 4 rules + SLA set).
- Admin audit: approved domains + user invites per app; offboarding checklist (dashboards, filters, rule actors).

## Log
- 2026-12-01: full export from Claude Project BRI Life (instructions, 6 docs, memory, 12 project chats). Was: memory seed with 3 workstreams; DDLC status "waiting on Dept EDA" and SERDE "2 workflows" are outdated.
