---
type: project
status: active
updated: 2026-12-01
claude_project: AI Research
tags: [research, ai, claude]
---
# AI Research — overview

## What it is
Lab buat "maximise my Claude": (1) bikin Claude lebih tajam + murah buat setup Matt (2 PC, Claude Code + Cowork + claude.ai), (2) pakai Claude itu sebagai operator berbasis riset buat Atlassian consulting, personal brand, dan sains triathlon. Full instruksi: [[project-instructions]].

## Current status (1 Dec 2026)
| Topic | Status | Note |
|---|---|---|
| Scraping stack (crw + Crawl4AI + Firecrawl) | Kit siap, **belum di-deploy**: project `matt-crw` belum ada di Vercel per 1 Dec. Skill `web-scrape-router` udah ke-save | [[2026-11-26-scraper-evaluation]] · [[matt-crw-setup-kit]] · [[skill-web-scrape-router]] |
| Graft (codebase context layer) | Verdict: install free tier di 2 PC, skip `--deep` + brain. Repo wiring (step 4) masih parked | [[2026-09-15-graft-evaluation]] · [[2026-09-15-graft-on-windows]] |
| Atlassian 2025–26 changes | Research log 24 Sep, buat refresh skill `atlassian-consultant`. Re-check bulanan | [[2026-09-24-atlassian-2026-changes]] |
| Salesforce 2025–26 changes | Research log 24 Sep, buat skill `salesforce-consultant` | [[2026-09-24-salesforce-2026-changes]] |
| AIOS Map (audit setup Claude) | Artifact live, last audited 20 Nov 2026. Refresh via skill `aios-map` | [[aios-map]] |
| matt-blog (personal site + CV) | Prototype artifact ada, repo lokal belum diisi | [[matt-blog]] |

## Decisions
- Tool/workflow baru dievaluasi dengan **install + run beneran**, bukan baca README. Akhir eval selalu verdict: adopt / skip / revisit.
- Scraping fallback order: WebSearch/WebFetch → crw (Vercel) → Crawl4AI (local Docker) → Firecrawl. ScrapeGraphAI skip. SearXNG ditunda. No captcha/bot/login bypass.
- crw cuma dipakai dari Claude Code (Bearer header only); claude.ai/HP tetap WebFetch + Firecrawl.
- Graft: free tier only; graph nggak di-sync antar PC (rebuild 3 detik), wiring di-commit ke repo.
- Setup apapun nggak boleh bergantung ke satu PC.
- BRI Life: nggak boleh connect Atlassian MCP/API ke site Jira client tanpa izin mereka; config BRI Life cuma dari yang Matt share manual.
- Atlassian step-by-step pakai istilah Cloud terbaru (work item, work type, space).

## Open items
- [ ] Jalankan `setup-scraping.ps1` di PC 1, lalu `-SkipDeploy -Key <key>` di PC 2. Bilang "done" ke Claude biar dicek via Vercel + default scraping di-update.
- [ ] Putusin Vercel Hobby vs Pro ($20/mo) buat `matt-crw` (Hobby = non-commercial, riset klien condong commercial).
- [ ] Setelah crw live: tes SearXNG di Vercel (kemungkinan kena captcha).
- [ ] Graft step 4: pilih repo, `graft init --agents claude --no-global`.
- [ ] AIOS Map: 2 connector need reconnect (Strava, Intervals.icu), 2 to install (voice mod, weekly review) per audit 20 Nov.
- [ ] Re-run Atlassian changes check (terakhir 24 Sep; usage-based billing mulai 3 Dec 2026).
- [ ] Project instructions masih tulis Outpace "600+ members"; memory + matt-blog bilang 850+ di Strava. Update instruksi.

## Artifacts (Claude)
| Artifact | Fungsi | Sumber data |
|---|---|---|
| [Matt AIOS Map](https://claude.ai/artifact/CJhWCtHmrccFgVY42zRZQ1) | Checklist 7 layer setup Claude (connectors, skills, memory, scheduled tasks, mods) dengan status pill | Audit manual via skill `aios-map` (ListConnectors, ListSkills, list_triggers, memory_list) |
| [Graft on Windows](https://claude.ai/artifact/8DYQxjRwFBttXx2UF6SJXG) | Runbook install Graft di PC Windows | Tes graft 0.18.0 di sandbox → [[2026-09-15-graft-on-windows]] |
| [Four Ways to Build matt-blog](https://claude.ai/artifact/8AoDCt5EPxxis4adjDLz5n) | 4 arah visual site + intro loader | Brief Matt |
| [Matthew Tirtasaputra (site prototype)](https://claude.ai/artifact/WqfoZtaFFZscjWic9LSXhM) | Prototype site: Editorial palette, light/dark, terminal boot loader, 4 section | CV + Outpace + data race |
No live dashboards in this project.

## Related
- Teaching (Claude Project terpisah, self-taught math): tutor + content. Positioning "self-taught learner sharing the process", bukan guru. Belum ada folder vault.
- Coaching harian ada di [[projects/coach-tirta/_overview|Coach Tirta]]; project ini cuma kasih mandat sains (lihat [[project-instructions]] §4).
- Salesforce track: [[work/progrez/_overview]] · [[areas/salesforce-admin-cert]].

## Chats in this project
- [Pengganti Firecrawl gratis](https://claude.ai/chat/8c139278-50fd-41b7-9e2b-a9f5722fbca0) (26 Nov) — scraper eval + setup kit
- [AI-guided self-improvement…](https://claude.ai/chat/3c717e2b-49e4-4a38-86e7-37c038eb4e69) (16 Sep) — project instructions, dossier site, fix PATH Claude Code di Windows
- Unreadable from export (open manually kalau perlu): [Graft integration](https://claude.ai/chat/02d43a6c-d20c-8204-b6d2-3fcdc366d751) · [Self-teaching math instructions](https://claude.ai/chat/76d80e6c-3f0e-8de5-b3cf-e7f15c0eb402) · [BRI Life project instructions](https://claude.ai/chat/00d283f0-1c13-8798-8206-17eb76578d60) · [Protelindo AI project instruction](https://claude.ai/chat/478a6e85-25f7-8292-8333-66994c5bd230) · [Personality profile update](https://claude.ai/chat/d61e1e43-3d11-8853-a635-166768423fcd) · [ProgrezCon Salesforce demo](https://claude.ai/chat/12922dbf-5bd7-8bc8-8f3c-e48809e70426)

## Ideas / not decided
- crw sebagai claude.ai custom connector (perlu jalur header auth yang belum dikonfirmasi).
- Graft `--deep` kalau ada repo > ~300 file.

## Log
- 2026-12-01: full export dari Claude Project AI Research (instruksi, 4 knowledge docs, memory, 2 chat yang kebaca, 4 artifact). Vercel dicek: `matt-crw` belum ada.
- 2026-12-01: ProgrezCon — memory project ini bilang Matt "demo bagian Salesforce"; [[work/progrez/_overview]] (lebih baru) bilang jaga booth. Pakai versi Progrez, nggak ditulis ulang di sini.
- 2026-11-26: scraper eval selesai, crw ADOPT (main), Crawl4AI ADOPT (backup), ScrapeGraphAI SKIP. Vercel connector 403 → deploy via CLI.
- 2026-11-20: AIOS Map audited.
- 2026-09-24: research log Atlassian + Salesforce 2025–26 dibuat.
- 2026-09-16: project instructions ditulis ulang (4 domain). Fix PATH Claude Code Windows: `C:\Users\matthew.tirtasaputra\.local\bin` via `[Environment]::SetEnvironmentVariable`, buka terminal baru.
- 2026-09-15: Graft dievaluasi (verdict: free tier di 2 PC). matt-blog arah visual dipilih.
