---
type: dashboard
status: draft
updated: 2026-12-01
artifact_url: https://claude.ai/artifact/SsCfsGYBL15UgUxt6kKxkf
claude_project: Protelindo
aliases: [Protelindo KB, Knowledge Base Jira PT Protelindo, Confluence KB]
tags: [client, protelindo, confluence, kb]
---
# Protelindo — Confluence KB draft ("Knowledge Base Jira PT Protelindo")

**Open:** https://claude.ai/artifact/SsCfsGYBL15UgUxt6kKxkf (Claude Doc, editable, exports to Word/PDF/Markdown)

## What it is
Client-facing KB in formal Bahasa Indonesia (UI terms English), meant to be pasted into Confluence as 1 parent page + 4 child pages. Gaps marked **[TAMBAHKAN: ...]** (Ctrl+F). Full text lives in the Claude Doc, not copied here: it's the Indonesian version of the reference notes below.

| Tab | Confluence page title | Built from |
|---|---|---|
| Panduan | (Matt's guide: page tree, paste steps, pre-publish checklist) | — |
| 01 PBE Contract Reminder | 01. PBE Automation: Pengingat Kontrak dan Sinkronisasi PB Database | [[pbe-pbd]] (as of 9 Nov) |
| 02 License Management | 02. License Management: Pengingat Perpanjangan Lisensi | [[license-renewal-reminder]] |
| 03 Gift Acceptance | 03. Gift Acceptance dan Approver Head of Division | [[gift-acceptance]] |
| 04 Catatan Teknis | 04. Catatan Teknis Jira Protelindo | [[protelindo-gotchas]] |

Parent page: "Jira PT Protelindo - Knowledge Base", `/children` macro, labels `protelindo`, `jira`, `knowledge-base`.

## Still to add before publish
- 01: attach PDF Panduan_Automation_PBE_v1.1, screenshot rule list + emails H-30/H-15, 2 HR decisions, Jira filter macro with the 2 monitoring JQLs. **Not yet updated with the 16 Nov ICP-286 fix** (Create Database PBD conditions).
- 02: process owner, Renewal PIC ID, screenshots (workflow, screen), ScriptRunner job details (name, schedule, recipients, script), HTML email + screenshots.
- 03: info panel (owner, service space, portal link), conditions for Hubungan/Jenis Event, whistleblower text, form screenshot, names + IDs of both Alasan fields and the approver field, status of email automation + bulk load.
- 04: this month's automation step usage.
- Checklist: verify field IDs on the instance, LM test filter removed, ScriptRunner job live, duplicate guard if PBE H-30 JQL changes to a range, restrict page 04 to admins if the space is open to all staff.
- Not covered: IT PM/DEV automations, BPI approval + WhatsApp integration (no config on file → possible page 05).

## Data sources
- Claude Project Protelindo docs + chats (16 Oct PBE/LM chats, 6–9 Nov rework notes). Manual edits only.

## Log
- 2026-12-01: note created during the vault export.
- 2026-11-09: drafted (4 pages + Panduan); page 01 rewritten for the 6 Nov 3-rule setup.
