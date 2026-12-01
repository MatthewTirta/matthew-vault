---
type: area
status: active
updated: 2026-12-01
claude_project: PROGREZ
tags: [work, progrez, atlassian]
---
# Progrez Consulting

## Role
- Atlassian consultant at Progrez Consulting (Atlassian Solution Partner). Project lead on some engagements, not all.
- Stack: JSM, Jira Software, Jira automation, ScriptRunner (Groovy), eazyBI, Advanced Roadmaps, Atlassian Guard. Jira Cloud + Data Center.
- Client comms in formal Bahasa Indonesia. Uses Claude for problem-solving, deliverables, and Atlassian support tickets.
- Claude skills: `atlassian-consultant` (Matt minta skill ini dipakai buat kerjaan JSM/Atlassian), `salesforce-consultant`.
- Claude Project PROGREZ: no project instructions set; 1 knowledge doc (→ [[jsm-customer-portal-login]]).

## Now (Dec 2026)
| Workstream | Status | Note |
|---|---|---|
| HR System (REC + PRES) packaging | Config import ke progrezst ✅ kecuali automation. Automation via Export/Import UI, belum jalan (per 5 Nov) | [[hr-system-rec-pres]] |
| Project Tracker space (internal, dari boss) | Spec selesai 12 Nov, belum build, 3 keputusan terbuka | [[project-tracker-space]] |
| JSM portal login pelamar (PRES) | Solusi terbukti: sign-up OFF + reset password sebagai "Aktivasi Akun" | [[jsm-customer-portal-login]] |
| Approval reason (client, Cloud?) | Pattern status perantara diusulkan, nunggu konfirmasi Cloud/DC | [[jsm-approval-reason-pattern]] |
| Salesforce track | Ramp-up + Platform Admin cert; booth ProgrezCon Oct 2026 | [[areas/salesforce-admin-cert]] |

## Decisions
- HR system: API-based config-only copy via Python script sekarang, Forge app kalau 3+ client. Revyz bukan jalur utama.
- HR system automation: Export/Import UI, bukan Automation API (create rule API ditolak terus).
- Pelamar dicabut aksesnya dengan **remove customer dari PRES** (Opsi A), bukan delete user (delete = lockout 14 hari).
- Project Tracker: company-managed **Jira** space (bukan JSM), 1 work type "Project", Project Type sebagai field.

## Open items
- [ ] HR: export ~25 rule automation dari progrezdev → remap → import ke progrezst, lalu test end-to-end.
- [ ] HR: fix urutan cleanup template di importer; tulis SOP checklist manual (queues, SLA, portal, customer permission).
- [ ] HR: akses JSM agent di progrez-demo.
- [ ] Project Tracker: jawab 3 pertanyaan ke boss (child task?, End Date Managed Service, siapa yang update).
- [ ] KB migrasi: koreksi klaim "cuma Revyz yang bawa automation" (Backup & Restore / Sandbox sekarang bawa automation).
- [ ] Approval reason: konfirmasi site client Cloud/DC.

## Notes in this folder
- [[hr-system-rec-pres]] · [[jsm-customer-portal-login]] · [[project-tracker-space]] · [[kb-migrasi-space-cloud]] · [[jsm-approval-reason-pattern]] · [[jira-automation-initiator-vs-comment-author]] · [[selena-vision-doc-review]]

## Artifacts (Claude)
| Artifact | Fungsi | Sumber data |
|---|---|---|
| [Project Tracker (Jira Space)](https://claude.ai/artifact/1TPbxAhDVPy7vqy7HzZH2E) | Spec space tracker, Confluence-ready | Requirement dari boss (Nov 2026) |
| [KB Migrasi Space Jira ke Site Lain](https://claude.ai/artifact/RqdXjc8BGGJ39xdqsJvBxL) | Knowledge base Cloud → Cloud: Data transfer vs CMJ Cloud vs Revyz | Docs resmi Atlassian/Appfire/Revyz per 10 Nov 2026 |
No dashboards in this project.

## Sites
- progrezdev.atlassian.net (golden HR), progrez-demo.atlassian.net, progrezst.atlassian.net (test targets).

## People
- Boss (Progrez): owner of Project Tracker requirement.
- Vincent Lam: colleague, built the original REC → PRES automation.

## Salesforce track
- Progrez is expanding into Salesforce. Matt ramps alongside Atlassian work: config, solution design, Platform Administrator cert ([[areas/salesforce-admin-cert]]), Jira ↔ Salesforce as a bridge offering.
- ProgrezCon (Progrez's own office event, mid-Oct 2026): Matt jaga booth Progrez, prep jawab pertanyaan Salesforce dari visitor (partner angle, Jira/JSM integration sebagai differentiator).

## Clients
| Client | Folder | Claude Project |
|---|---|---|
| BRI Life | [[clients/bri-life/_overview]] | BRI Life |
| PT Protelindo | [[clients/protelindo/_overview]] | Protelindo |
| IFG Life | [[clients/ifg-life/_overview]] | — |
| Bank Saqu | [[clients/bank-saqu/_overview]] | — |

## Log
- 2026-12-01: full export from Claude Project PROGREZ (knowledge doc, 2 Docs artifacts, project memory, 8 chats). Added workstream table, decisions, open items, 7 notes. Draft facts from memory still hold, nothing contradicted.
- 2026-12-01: seeded from memory.
