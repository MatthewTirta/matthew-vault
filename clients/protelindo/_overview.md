---
type: client
status: active
updated: 2026-12-18
claude_project: Protelindo
platform: Jira Cloud + JSM + ScriptRunner, pti-group.atlassian.net
tags: [client, protelindo]
---
# PT Protelindo — overview

## Engagement
- Scope: Jira Cloud + JSM admin/automation on `pti-group.atlassian.net` (PBE ↔ PBD, License Management, Gift Acceptance, HoD approver group, IT PM/DEV rules, ScriptRunner).
- Matt's role: consultant (Progrez). Since 16 Nov 2026 Matt's Progrez account shows **inactive** on the site → work goes via AnyDesk on a client machine. Reactivation needs a Protelindo admin.
- Contacts (name + role):
  - **Rizka Yulianti** (Bu Rizka) — HR, owner of the PBE process, receives PBE reminders.
  - **OD & HR Compliance** — team mailbox, CC on PBE emails.
  - **Abeng** — pilot member for the Head of Division approver group.
- Notification sender: `jira.notification@iforte.co.id`. Client-facing text = formal Bahasa Indonesia, UI terms English.

## Workstreams
| Workstream | Space | Status (1 Dec 2026) | Note |
|---|---|---|---|
| PBE Contract Reminder Ladder | ICP + PBD | Live | [[pbe-pbd]] |
| PBE Sync Comment ICP → PBD | ICP + PBD | Live | [[pbe-pbd]] |
| Create Database PBD | ICP → PBD | Fixed 16 Nov (fromStatus bug). **Retest ICP-286 + backfill not confirmed.** Termination/rotation guards live 18 Dec (Block A label guard, Block C no Rotation, Block E) | [[pbe-pbd]] |
| PBE approval levels (Report 0) + termination flow | ICP + PBD | Live 18 Dec (workflow v97 with T32 condition, handler v7, Rule B enabled, Create Database PBD guards). Real-ticket tests pending | [[pbe-pbd]] |
| License Management H-30 + daily reminder | Asset Tracking | Live. Renewal PIC ID + test-filter check open | [[license-renewal-reminder]] |
| Gift Acceptance email automation | JSM (space TBD) | Not started | [[gift-acceptance]] |
| Head of Division approver group | org Admin API | Pilot / bulk load status unknown | [[gift-acceptance]] |
| IT PM/DEV automations (incl. Auto Close [PIR → Close]) | IT PM / IT DEV | Live, not documented | [[protelindo-gotchas]] |
| BPI multi-stage approval + WhatsApp (ScriptRunner) | — | Live, not documented | — |
| Confluence KB | Claude Doc | Draft, 4 pages + Panduan | [[confluence-kb]] |

## Key decisions
- Centralized user management → users/groups via **org Admin API** (`api.atlassian.com`), never `/rest/api/3/group/user`.
- Gift Acceptance: "Alasan Pemberian Hadiah" = **2 separate Jira fields** (Event / Non-Event). Don't re-litigate.
- Approvers scoped by field context → Jira group `head-of-division-approvers`, not hardcoded users. Bulk load = Python via Admin API.
- PBE timing anchored to End Date `cf[10146]`, never `updatedDate`. Never auto-INACTIVE a PBD by date alone without the ICP step.
- ICP ↔ PBD tied by work item link **Relates**, not labels.
- Create Database PBD (16 Nov): `{{fromStatus}}` replaced by JQL `status CHANGED FROM "Agreement Signing" TO "Done"` + "no linked PBD" guard.
- LM: H-30 in Jira Automation, daily reminders after H-30 in ScriptRunner (no automation steps).

## Open items
- [ ] Retest ICP-286 → Done (expect Create + Link, ~7 steps).
- [ ] Backfill New Headcount/Replacement ICPs Done since 6 Nov with no PBD link (JQL in [[pbe-pbd]]).
- [ ] Automation step billing starts **3 Dec 2026** (USD 0.50 / 1,000 steps). Check usage.
- [ ] Waiting on HR (Bu Rizka): reminder recipients per stage; Termination → PBD INACTIVE?; auto-terminate mid-approval?; review 46 ACTIVE PBD with past End Date.
- [ ] LM: Renewal PIC field ID; confirm `AND key = XXX-123` removed; "License" vs "License Management" duplicate work type.
- [ ] Gift Acceptance email automation; HoD pilot + bulk load ~387 atasan.
- [ ] Ask a Protelindo admin to reactivate Matt's Progrez account.
- [ ] Delete disabled leftover rules (old Reminder Ladder 01a11f91-…, Reminder End Contract PBE H-30 01a19a22-…).
- [ ] Project instructions' "Active workstreams" is stale (no PBE / LM). Replace with the table above.

- [ ] 18 Dec: run the 4 tests in [[pbe-pbd]] (ICP-594 renewal, renewal + termination comment, portal Termination ICP, portal Rotation ICP).
- [ ] Do portal Termination/Rotation ICPs link to a PBD (link or Employee ID)? Blocks Block E.

## Knowledge docs
- [[pbe-pbd]] — PBE/PBD automation reference (rules, UUIDs, field IDs, incidents)
- [[license-renewal-reminder]] — License Management reference
- [[gift-acceptance]] — Gift Acceptance + HoD approver reference
- [[protelindo-gotchas]] — silent-failure gotchas, rule-editing safety, billing, access
- [[protelindo-project-instructions]] — Claude Project instructions (copy)
- [[confluence-kb]] — client-facing KB draft (Claude Doc)

## Links
- Global automation: https://pti-group.atlassian.net/jira/settings/automation
- Custom fields: https://pti-group.atlassian.net/secure/admin/ViewCustomFields.jspa
- Workflows: https://pti-group.atlassian.net/secure/admin/workflows/ListWorkflows.jspa
- Screens: https://pti-group.atlassian.net/secure/admin/ViewFieldScreens.jspa
- PBE portal: https://pti-group.atlassian.net/servicedesk/customer/portal/14

## Older chats outside the Claude Project (not exported)
"Auto create database search PBE", "Scriptrunner reminder automation Protelindo", "Form submission conditional routing", "ICP JSM ke PB Database koneksi", "Dongs kelarin". Open them on claude.ai if a detail is missing.

## Log
- 2026-12-18: approval levels with Report 0 live, termination flow (Rule B enabled, T32 Cancel → CWV added), Create Database PBD gating documented, guards planned. Details in [[pbe-pbd]].
- 2026-12-01: full export from Claude Project Protelindo (replaces the memory-seeded draft). Workstream statuses updated, contacts + links + open items added.
- 2026-11-25: searched Gmail/Calendar for Protelindo tasks/meetings, nothing found (only "PDF User Guide" email to Bu Rizka, 6 Nov). Tasks come via client Jira / WA.
- 2026-11-16: ICP-286 root cause (`{{fromStatus}}` empty after Re-fetch), Create Database PBD fixed. Matt's account found inactive on the site. Project docs rewritten.
- 2026-11-09: Confluence KB drafted; PBE reference doc.
- 2026-11-06: PBE rework (3 rules); Create Database PBD deleted by API edit, rebuilt.
- 2026-10 (end): LM ScriptRunner daily reminder.
- 2026-10-16: PBE reminder ladder (H-25/20/15 + auto-terminate), License Management build.
- 2026-09: Gift Acceptance form inventory, HoD approver group design, Admin API decision.
- 2026-12-18 (evening): handler v7, workflow v97 (T32 condition) and Create Database PBD guards applied. Tests pending.
