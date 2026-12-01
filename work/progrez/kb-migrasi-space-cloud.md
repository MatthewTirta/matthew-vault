---
type: knowledge
status: live
updated: 2026-12-01
claude_project: PROGREZ
artifact_url: https://claude.ai/artifact/RqdXjc8BGGJ39xdqsJvBxL
tags: [work, progrez, jira, migration, knowledge-base]
---
# KB: Pindah Space Jira Cloud ke Site Lain (Data transfer vs CMJ Cloud vs Revyz)

**Open:** https://claude.ai/artifact/RqdXjc8BGGJ39xdqsJvBxL (Claude Docs, ~28 KB, Bahasa Indonesia, buat di-share ke Confluence)

## What it is
Knowledge base Cloud → Cloud migration. Awalnya JCMA vs Appfire CMJ (DC → Cloud), lalu di-scope ulang ke Cloud → Cloud aja dengan 3 opsi: Atlassian **Data transfer** (native, gratis), **Appfire CMJ Cloud**, **Revyz**. Ada section khusus "mengemas space jadi template untuk site klien" (use case [[hr-system-rec-pres]]).

## Data sources
Dokumentasi resmi vendor per 10 Nov 2026: Atlassian Support (copy Jira data, what data is copied, soft limits, 500 MB work item limit), Appfire CMJ Cloud docs, Revyz support docs + Marketplace listings. Link lengkap ada di section Referensi di doc.

## Kesimpulan utama (biar nggak perlu buka doc)
- **Kalau harus pilih satu: Data transfer**, lalu pindahkan automation manual. Data paling lengkap (history, watcher, vote, JSM queue/SLA, Assets, dashboard, Plans), gratis.
- Data transfer: butuh **org admin di kedua site** (bisa lintas org kalau satu akun org admin di dua-duanya), semua plan termasuk Standard, plan tujuan sebaiknya setara sumber. Tidak bisa config-only, tidak ada merge, automation tidak ikut, soft limit 200 space/plan, copy plan disimpan 14 hari.
- **CMJ Cloud**: config change management (impact analysis, merge, transform). Cloud → Cloud **tidak bawa work item**, automation tidak tercantum. Perlu lisensi di 2 site.
- **Revyz** (bagian Spin.AI sejak Apr 2026): config + work item + automation (Configuration Manager), rollback dari backup. Belum: watcher, vote, JSM queue, customer/organization JSM.
- JCMA nggak relevan (DC/Server → Cloud only).
- Jira Cloud mulai Nov 2026: batas total **500 MB per work item** (di luar attachment).

## Known issues / pending correction
- Di chat terakhir ketemu fitur Atlassian baru: automation sekarang ikut di **Backup & Restore** dan **Sandbox promotion**. Klaim di doc bahwa "Revyz satu-satunya yang bawa automation" perlu dikoreksi. Claude nanya mau update doc, belum dijawab.

## Log
- 2026-12-01: note created (link + summary). Full content tetap di artifact.
- 2026-11-10: doc dibuat dan direvisi di chat "JCMA cloud migration knowledge base"; section "pilih satu" dipindah ke atas.
