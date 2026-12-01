---
type: project
status: active
updated: 2026-12-01
claude_project: PROGREZ
artifact_url: https://claude.ai/artifact/1TPbxAhDVPy7vqy7HzZH2E
tags: [work, progrez, jira, internal]
---
# Project Tracker (Jira Space) — spec

Internal Jira space buat track semua project Progrez (BI, Protelindo, BRI Life, dll). Diminta boss Matt, Nov 2026. Spec ini dibikin buat di-paste ke Confluence.

**Doc artifact (Claude Docs, editable, bisa export ke Word/PDF/Markdown):** https://claude.ai/artifact/1TPbxAhDVPy7vqy7HzZH2E
**Sumber requirement:** obrolan Matt sama boss (Nov 2026): project category, Start/End date, status To Do / In Progress / Hold / Complete, popup alasan Hold, connect ke Confluence.

## Status
- Spec selesai (12 Nov 2026). Belum di-build. Nunggu 3 keputusan terbuka di bawah.
- Asumsi yang perlu dicek Matt: space key `PT` dan Confluence space "Project Docs".

---

*Isi lengkap doc (rev 11), disalin apa adanya:*

## Ringkasan

Project Tracker adalah satu Jira space untuk memantau seluruh project Progrez (client maupun internal) dalam satu tempat. Satu work item mewakili satu project.

| Item | Keterangan |
| --- | --- |
| Tujuan | Melihat status, jadwal, dan dokumen semua project tanpa membuka banyak space |
| Konsep | 1 work item = 1 project/engagement |
| Pengguna | PM/PIC mengisi dan memperbarui, manajemen membaca |
| Dokumen panjang | Disimpan di Confluence, ditautkan dari work item |
| Automation | Tidak ada. Semua aturan ada di workflow |

## Konfigurasi space

Space dibuat sebagai Jira space company-managed, bukan JSM, karena tracking ini internal dan tidak membutuhkan portal, queue, atau SLA.

| Setting | Nilai | Alasan |
| --- | --- | --- |
| App | Jira | JSM menambah lisensi agent tanpa manfaat untuk kebutuhan ini |
| Tipe space | Company-managed | Screen pada transition Hold tidak tersedia di team-managed |
| Nama space | Project Tracker | |
| Key | PT (alternatif: PMO) | |
| Work type | Project (satu saja) | Workflow dan field sama untuk semua jenis project |
| Jenis project | Field `Project Type`, bukan work type terpisah | Lebih sedikit scheme yang perlu dirawat |

## Fields

Delapan field, lima di antaranya field bawaan Jira.

| Field | Tipe | Wajib | Catatan |
| --- | --- | --- | --- |
| Summary | System | Ya | Nama project. Format: `Client - Nama Project` |
| Client | Single select (custom) | Ya | BI, Protelindo, BRI Life, Internal, dst. Dipisah dari nama karena satu client bisa punya banyak project |
| Project Type | Single select (custom) | Ya | Managed Service / Implementasi / Internal Project / RnD |
| Start date | System | Ya | Tanggal mulai project |
| Due date | System | Ya | Dipakai sebagai End Date supaya Timeline dan Calendar langsung jalan |
| Assignee | System | Ya | PIC / PM project |
| Hold Reason | Paragraph (custom) | Saat Hold | Diisi lewat popup ketika project dipindah ke Hold |
| Project Docs | URL (custom) | Tidak | Link ke Confluence page project |

| Screen | Field yang tampil |
| --- | --- |
| Create | Summary, Client, Project Type, Start date, Due date, Assignee, Project Docs |
| Edit / View | Semua field di atas + Hold Reason |
| Hold (transition) | Hold Reason saja |

## Workflow

Empat status: To Do, In Progress, Hold, Complete. Hold hanya bisa dimasuki dari In Progress dan wajib disertai alasan.

| Status | Kategori | Arti |
| --- | --- | --- |
| To Do | To do | Project sudah terdaftar, belum berjalan |
| In Progress | In progress | Project sedang dikerjakan |
| Hold | In progress | Project berhenti sementara, alasan tercatat di Hold Reason |
| Complete | Done | Project selesai |

| Transition | Dari | Ke | Screen | Rule |
| --- | --- | --- | --- | --- |
| Start | To Do | In Progress | Tidak ada | |
| Put on Hold | In Progress | Hold | Hold screen (Hold Reason) | Validate details: field `Hold Reason` required |
| Resume | Hold | In Progress | Tidak ada | |
| Complete | In Progress | Complete | Tidak ada | |
| Reopen | Complete | In Progress | Tidak ada | |

| Aturan Hold | Keterangan |
| --- | --- |
| Popup | Muncul otomatis saat klik Put on Hold |
| Wajib isi | Transition gagal kalau Hold Reason kosong |
| Saat Resume | Hold Reason tidak dihapus, alasan terakhir tetap terbaca |
| Riwayat | Semua perubahan Hold Reason ada di tab History work item |

## Integrasi Confluence

Setiap project punya satu Confluence page yang dibuat dari template, dan link-nya disimpan di field `Project Docs`.

| Item | Keterangan |
| --- | --- |
| Confluence space | Project Docs |
| Struktur | Satu parent page per client, satu child page per project |
| Judul page | Sama dengan Summary work item |
| Penghubung | Field `Project Docs` (URL) di work item |
| Kenapa URL field | Bisa jadi kolom di List view dan dashboard, cukup satu klik dari tabel |

| Bagian template page | Isi |
| --- | --- |
| Info project | Client, Project Type, PIC, link ke work item Jira |
| Scope | Ruang lingkup pekerjaan dan batasannya |
| Timeline | Milestone utama dan tanggalnya |
| Stakeholder | Kontak client dan tim internal |
| Dokumen | Proposal, kontrak, BAST, MoM |
| Barang / lisensi | Daftar barang, lisensi, atau akses yang terkait |
| Catatan | Keputusan penting dan hal yang perlu diingat |

## Views dan JQL

Tiga view bawaan space sudah cukup untuk pemantauan harian. JQL di bawah memakai key `PT`, sesuaikan kalau key berbeda.

| View | Setting | Dipakai untuk |
| --- | --- | --- |
| List | Group by Project Type atau Client | Tabel utama untuk manajemen |
| Timeline | Otomatis dari Start date dan Due date | Melihat jadwal semua project |
| Board | Empat kolom sesuai status | Update status harian |

| Kebutuhan | JQL |
| --- | --- |
| Semua project aktif | `project = PT AND statusCategory != Done ORDER BY duedate ASC` |
| Project yang Hold | `project = PT AND status = Hold ORDER BY updated DESC` |
| Lewat End Date | `project = PT AND statusCategory != Done AND duedate < now()` |
| Berakhir dalam 30 hari | `project = PT AND statusCategory != Done AND duedate <= 30d AND duedate >= now()` |
| Per client | `project = PT AND Client = "Protelindo"` |
| Per jenis | `project = PT AND "Project Type" = "Managed Service"` |
| Project saya | `project = PT AND assignee = currentUser() AND statusCategory != Done` |

## Cara pakai

PIC bertanggung jawab atas work item project-nya dari dibuat sampai Complete.

| Kapan | Yang dilakukan PIC |
| --- | --- |
| Project baru masuk | Create work item, isi Client, Project Type, Start date, Due date, Assignee |
| Setelah create | Buat Confluence page dari template, tempel link ke `Project Docs` |
| Project mulai | Transition Start |
| Project tertahan | Transition Put on Hold, isi Hold Reason dengan penyebab dan siapa yang ditunggu |
| Project lanjut | Transition Resume |
| Jadwal berubah | Update Start date atau Due date di work item |
| Project selesai | Transition Complete, pastikan dokumen akhir sudah ada di Confluence |

| Contoh Hold Reason | Nilai |
| --- | --- |
| Baik | Menunggu approval UAT dari tim IT client, target jawaban 20 Nov |
| Kurang | Pending client |

## Keputusan yang masih terbuka

Tiga hal perlu diputuskan sebelum space di-build.

| Pertanyaan | Dampak ke konfigurasi |
| --- | --- |
| Cukup level project, atau perlu child task (milestone, deliverable)? | Kalau perlu, work type Project dinaikkan ke level Epic supaya bisa punya child |
| End Date untuk Managed Service diisi apa? | Usulan: tanggal kontrak berakhir, sekaligus jadi pengingat renewal |
| Siapa yang mengisi dan memperbarui? | Menentukan permission: semua PM bisa edit, atau satu admin saja |

---

## Log
- 2026-12-01: exported full doc content from Claude Docs artifact (rev 11) to vault.
- 2026-11-12: spec + Confluence-ready doc created in chat "Jira space project tracking". Decision: company-managed Jira space (not JSM), 1 work type "Project", Project Type as a field.
- 2026-11: boss assigned Matt to build the tracker.
