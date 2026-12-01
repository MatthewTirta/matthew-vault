---
type: log
status: active
updated: 2026-12-01
source: Claude Project BRI Life — claude/bri-life-work-log.md (export 2026-12-01) + project chats 25–30 Nov
tags: [client, bri-life, worklog]
---
# BRI Life — Work Log (hari kerja Matt)

Dasar: list tulisan Matt (25 Nov 2026) + jejak di project docs (issues log, automations, instance map). Gmail, Calendar, dan Notion dicek 25 Nov 2026: tidak ada jejak kerjaan BRIL di situ (Gmail cuma notifikasi personal/job alert, Calendar kosong, Notion tidak ada log).
Legend: [M] = dari list Matt · [D] = ditemukan di project docs · ❓ = perlu konfirmasi Matt

## Sebelum 19 Okt (dari memory, tanggal = terakhir diupdate, bukan tanggal kerja pasti)
- Agu 2026: SERDE (JSM) automation, Jira–Teams notification bug, digest scheduled email (Open > 2 hari) [D]
- Sep 2026: automation 4 Department project (Days, Average Progress, RAG) [D]
- 7 Okt 2026: DDLC Adhoc (Dept EDA) — selesai item description link, menunggu input Dept EDA [D]
- ❓ Tanggal mulai Matt di BRIL

## Senin, 19 Okt 2026
- [M] Restore dashboard dari trash karena akun owner dihapus ❓ (issues log mencatat restore 21 Okt, bukan 19)
- [M] Tambah "Set Resolution to Done" ke beberapa workflow space Departemen ❓ (log mencatat statusnya 21 Okt)
- [M] Bikin automation bulk change Resolution ❓ (sama, status dicatat 21 Okt)
- [M] Meeting dengan tim OPEX
- [D] Investigasi Done work item tanpa Resolution di RGO (148 item, RGO-210 dst); backfill diperluas ke 3 space Department lain
- [D] EDADEMO: Epic tidak muncul di backlog Scrum (by design); set board filter EDG/EDM berbasis reporter
- [D] Email-to-ticket SERDE: rencana request type baru "Permintaan via Email" (Summary/Description saja) lewat JSM email channel. Belum dieksekusi.

## Selasa, 20 Okt 2026
- [D] SERDE: TTFR goal JQL pakai `status = Open` → diganti ke stable field (request type), target flat 15m
- [D] SERDE: redesign workflow "Kendala Perangkat" + desain SLA (TTFR 15m, approval 8h, completion 24h, confirmation 16h, calendar BRI Life Calendar 2026)
- [D] SERDE: rule Auto-close Confirmation (Perangkat) diverifikasi

## Rabu, 21 Okt 2026
- [D] Status dari Matt: dashboard restored, "Set Resolution to Done" di beberapa workflow, backfill automation sudah dibuat

## Selasa, 27 Okt 2026
- [M] Update dengan tim SERDE soal SLA mereka
- [M] Fix workflow space "TEKNOLOGI INFORMASI JSM" untuk work type "STANDART" (tambah status Rejected)

## Selasa, 3 Nov 2026
- [M] Follow up SLA
- [M] Waiting on OPEX call
- [M] Bug docx tidak tampil di attachment preview tapi tampil di download (FIX) — [D] SERDE-7666, akar masalah: tulisan tangan/ink + font Wingdings tidak dirender preview; workaround export PDF
- [M] Download CSV bulk 1000+ work item — [D] export Akses dan Akun ±2.080 work item; bulk select cap 1000, async CSV export sampai 10.000

## Senin, 16 Nov 2026
- [M] Tambah pilihan "Cleansing" di field "Jenis Kendala Perangkat"
- [M] Tambah status "On Hold" di Epic workflow (ITPM JIRA)
- [D] OPEXDEMO: SLA "Time to user approval" disimpan; baca config DDLC Adhoc (workflow, field, rule) via REST

## Selasa, 17 Nov 2026
- [M] Update automation OPEX: copy reporter name dari OPEX ke EDA
- [D] Field baru "Reporter OPEX" (customfield_14600) + backfill 7 item EDA; draft edit rule "Create Task from OPEX to EDA" ❓ sudah di-Save
- [D] Audit grup admin org (org-admins, Jira Administration)

## Senin, 23 Nov 2026
- [D] DEV: Epic kehilangan KPI 2026 / Initiative Type setelah create → akar masalah rule "Copy ... from Parent"; rule di-disable; 89 Epic (158 nilai) direstore via REST
- [D] SERDE: auto-reject "no response 1x24 jam" salah tembak (42 dari 380 ticket, mis. SERDE-8287); fix JQL + schedule hourly
- [D] DEV/IT PM: rule Auto Close [PIR → Close] diubah hitungan 30 hari dari masuk PIR
- [D] OPEXDEMO: auto-approve rule 8 jam di User Approval (SLA breach) enabled, rule lama disable
- [D] Export Plans: Category Project tidak ter-export, dll.
- [D] Riset billing automation per step (mulai 3 Des 2026) + draft email client

## Selasa, 24 Nov 2026
- [D] Licensing: user yang di-remove dari grup JSM agent masuk lagi lewat approved domain brilife.co.id; fix: ubah role approved domain + admin approval

## Rabu, 25 Nov 2026
- [D] SERDE Perangkat: TTFR 15m→30m, Time to confirmation 16h→12h, 3 rule Confirmation loop (heads-up / CLEAR / PROBLEM), wording auto-close, fix urutan comment → transition, rule notif tiket baru → service-desk@brilife.co.id (lihat [[bri-life-automations]])

## Senin, 30 Nov 2026
- [D] SERDE: analisa SLA Kendala Aplikasi per assignee (REST/JQL), lalu scope diganti ke **Perangkat**: % SLA met per assignee
- [D] eazyBI (akun Ticket IT Support): enable import SLA TTFR / Approval / Completion / TTR + reimport; calculated member Status "Exclude Rejected"; report "SLA Met % per Assignee - Perangkat"; dashboard baru "SLA Perangkat". Time to confirmation sengaja tidak dimasukkan (nunggu customer, 94% breach)
- [D] Jira "SLA Dashboard" (13618): filter 17357 (SLA ≤4 jam) + 17358 (breached, masih open) + 2 gadget (lihat [[bri-life-scripts]])
- [D] Jaringan rollout: workflow Kendala Jaringan pakai pola Confirmation, SLA goal diperlebar ke Jaringan, TTR pause di Confirmation, 3 rule Confirmation + auto-close diperluas, rule baru notif tiket baru Jaringan → noc@brilife.co.id

## Hari tanpa jejak (belum ketahuan)
22–26 Okt, 28 Okt–2 Nov, 4–15 Nov, 18–22 Nov. Kemungkinan ada kerjaan tapi tidak tercatat di docs. Sumber lengkap: Jira admin Audit log (filter author) + Automation audit log.
