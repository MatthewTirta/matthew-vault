---
type: workstream
status: active
updated: 2026-12-01
tags: [client, bri-life, automation]
---
# BRI Life — Department Projects automation

Requested by BRI Life's IT PM team. Jira Cloud Premium, company-managed spaces:
Department Development Project (DEV, 13936), Department Planning & Architecture Project, Department Operation Project, Department Risk & Governance Project (RGO). Some site rules also cover Department Data Management (DMG, 13931) and spaces 13932–13935.

## Fields
| Field | ID |
|---|---|
| Start Date | customfield_10529 |
| End date. | customfield_12837 |
| Progress% | customfield_12848 |
| RAG Progress (number) | customfield_14329 |
| RAG status (Green/Amber/Red) | customfield_12232 |
| Average Progress | customfield_14487 |
| Category Project (SI/BAU) | customfield_12850 |
| IT PM / PM / Team Leader / Involved Leader | 13672 / 12839 / 12841 / 13142 |

## Automations
- **Days** (live): inclusive day count from Start Date → End date, Epics only.
- **Average Progress** (live): Epic-only, averages Progress% of all children (Task, Story, Deploy, Design, Bug Fixing, Security, Testing). Missing Progress% counts as 0. Epic with no children copies its own Progress%. Field context in 3 of 4 spaces (not Development, which tracks at Epic level only).
- Hierarchy via the **Parent** field (not Epic Link). No sub-tasks.
- **RAG** (being recalibrated to BRI Life's official formula): weekly, 10 min after Average Progress, all 4 spaces. Not-started Epic (today ≤ Start Date) = 0 → Green. Thresholds: RAG% = 0 or > 90% Green, > 70% Amber, else Red. Development space uses the Epic's own Progress% as numerator. No rounding.
- **Auto Close Work Item [PIR → Close]** (spaces 13932–13936): being changed to `status = PIR AND NOT status CHANGED TO PIR AFTER -30d`, daily 13:00 WIB (`0 0 6 ? * MON-FRI` UTC). ❓ saved.
- **Copy PMO, IT PM, Initiative Type, KPI & Project Sponsor from Parent** — DISABLED 2026-11-23 (it wiped Epic fields). Children no longer inherit those fields.
- **Resolution**: "Set Resolution to Done" added to several workflows + one-off backfill rule (Oct 2026). ❓ which workflows, backfill run count.

Details + JQL: [[bri-life-automations]], [[bri-life-issues-log]], [[bri-life-scripts]].

## Open
- RAG recalibration to the official formula: no newer info since Sep 2026.
- Rebuild the parent-copy rule as fill-if-empty? Client decision.
- ~100 DEV Epics never had KPI/Initiative Type filled: needs PM input.
- Add Category Project as a column in the "Development Plan" plan.
- Do the 4 spaces share one workflow scheme? Space keys for Operation / Planning & Architecture.
- Project instructions call Department Projects out of scope even though they live on the BRI Life site.

## Log
- 2026-12-01: updated from the BRI Life project export (added PIR rule, parent-copy rule, Resolution fix, extra fields). Draft content kept.
- 2026-11-23: parent-copy rule disabled; 158 values on 89 Epics restored via REST; PIR rule rework; "On Hold" status on the Epic workflow (ITPM, 16 Nov).
- 2026-10-21: "Set Resolution to Done" in several workflows + backfill rule; dashboard restored from Trash after owner account deletion.
- 2026-10-19: 148 RGO Done items without Resolution found.
- 2026-09-16: PIR rule fixed: `"End Date[Type]"` without dot.
- 2026-09: Days + Average Progress live; RAG being recalibrated.
