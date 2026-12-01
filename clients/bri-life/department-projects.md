---
type: workstream
status: active
updated: 2026-12-01
tags: [client, bri-life, automation]
---
# BRI Life — Department Projects automation

Requested by BRI Life's IT PM team. Jira Cloud Premium, 4 company-managed spaces:
Department Development Project, Department Planning & Architecture Project, Department Operation Project, Department Risk & Governance Project.

## Fields
| Field | ID |
|---|---|
| Start Date | customfield_10529 |
| End date. | customfield_12837 |
| Progress% | customfield_12848 |
| RAG Progress (number) | customfield_14329 |
| RAG status (Green/Amber/Red) | customfield_12232 |
| Average Progress | customfield_14487 |

## Automations
- **Days** (live): inclusive day count from Start Date → End date, Epics only.
- **Average Progress** (live): Epic-only, averages Progress% of all children (Task, Story, Deploy, Design, Bug Fixing, Security, Testing). Missing Progress% counts as 0. Epic with no children copies its own Progress%. Field context in 3 of 4 spaces (not Development, which tracks at Epic level only).
- Hierarchy via the **Parent** field (not Epic Link). No sub-tasks.
- **RAG** (being recalibrated to BRI Life's official formula): weekly, 10 min after Average Progress, all 4 spaces. Not-started Epic (today ≤ Start Date) = 0 → Green. Thresholds: RAG% = 0 or > 90% Green, > 70% Amber, else Red. Development space uses the Epic's own Progress% as numerator. No rounding.
