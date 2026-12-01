---
type: knowledge
status: active
updated: 2026-12-01
source: Project chats (Oct–Nov 2026) + docs; new at vault export 2026-12-01
tags: [client, bri-life, comms]
---
# BRI Life — Stakeholders & client comms

## Tone
- Client-facing (email, ticket comment, report): formal Bahasa Indonesia, product UI terms in English. Short emails.
- Email drafts are signed "Matthew Tirtasaputra, Progrez Consulting" (or just "Matthew" for short replies). Usually 2 variants: Lengkap / Ringkas.
- Portal comments from automation start with "Yth. {{issue.reporter.displayName}}," and end with "Terima kasih."

## Stakeholders (name + role only)
| Name | Role / where they show up |
|---|---|
| muhammad imam | Jira admin; the Chrome session Matt/Claude works from is signed in as him, so changes are attributed to Imam |
| Nadia Zahrina Nur Rahmah | Org admin; raises IT PM / DEV issues (Plans export, PIR auto-close); also a SERDE customer |
| I Made Tri Gunawan | Org admin; manages group membership / licences |
| Kalis Linggo Rahadi, Muhammad Jovi, Syafira Nuruzzahra Hidayat, Tsurayya Ghaisani Nur Shadrina | Org admins |
| Inge Mathilda | SERDE project lead |
| Indra Nurcahyo | SERDE Perangkat agent; owner of the eazyBI "Ticket IT Support" source |
| Achmad Baydhowi, Gilang Romi Wahyudi | SERDE Perangkat agents (Service Desk) |
| Muhamad Novel, Yudi Nawawi | SERDE Jaringan agents (NOC) |
| Taufik Hidayat, Muallief Subhan, Mochamad Ikhsan | SERDE Akses dan Akun agents (Access Manager flow) |
| Zaid Nuur Ahqaaf | Approver on access requests (SERDE-7666) |
| Dept EDA (Enterprise Data & Analytics) | DDLC Adhoc requester side; EDA staff also use the EDA space |
| OPEX team (Operational Excellence) | Customer side of DDLC Adhoc (OPEXDEMO) |
| IT PM team | Requested the Department Projects automation |

Team mailboxes used by automation: service-desk@brilife.co.id (Perangkat), noc@brilife.co.id (Jaringan). Automation sender: jira@brilife.atlassian.net.

## Recurring formats
- New-ticket email: card with label "SERDE · KENDALA <TYPE>", "Ada tiket baru masuk", key + summary, Pelapor, Prioritas, button "Buka Tiket". See [[bri-life-automations]].
- "Open > 2 hari" digest: HTML table "Halo Team … ticket masih Open > 2 hari", one email per request type.

## Template: info perubahan penagihan Atlassian (3 Des 2026)
Subject: Informasi Perubahan Skema Penagihan Atlassian Cloud per 3 Desember 2026

> Yth. Bapak/Ibu,
>
> Kami ingin menginformasikan perubahan skema penagihan Atlassian Cloud yang mulai berlaku pada 3 Desember 2026.
>
> Penggunaan Automation dan Rovo (AI) kini dihitung berdasarkan pemakaian. Setiap langkah dalam sebuah automation (trigger, condition, action) dihitung sebagai satu *step*. Setiap langganan tetap mendapatkan kuota bulanan yang sudah termasuk dalam lisensi, dihitung per user dan digabungkan untuk seluruh organisasi. Selama pemakaian masih di bawah kuota, tidak ada biaya tambahan.
>
> Apabila kuota terlampaui, terdapat dua kemungkinan sesuai pengaturan admin: penggunaan tetap berjalan dengan biaya tambahan (USD 0,50 per 1.000 step), atau seluruh automation berhenti sementara hingga kuota direset pada periode berikutnya.
>
> Sebagai langkah antisipasi, kami merekomendasikan: (1) meninjau pemakaian saat ini di Atlassian Administration, (2) menentukan kebijakan pay-as-you-go beserta batas maksimalnya, dan (3) melakukan audit terhadap automation rule untuk mengoptimalkan rule yang paling banyak mengonsumsi kuota. Kami siap membantu proses peninjauan ini sebelum tanggal berlaku.
>
> Hormat kami,
> Matthew Tirtasaputra
> Progrez Consulting

Background numbers (Atlassian, read 2026-11-23): monthly step allowance per paid user, pooled per org: Jira 400 / 750 / 1,000 (Standard / Premium / Enterprise), JSM 3,000 / 6,500 / 9,500, Confluence 100 / 250 / 500. Overage $0.50 per 1,000 steps; Rovo $0.01 per credit. Free: runs that stop before any action, Log action, Create variable, Lookup table, Re-fetch, Lookup work items. Sandbox counts against the allowance. Admin alerts at 80% and 100%.

## Ideas / not decided
- Reusable "automation audit" checklist for all clients (find costly rules, step-saving patterns, report template). Offered 2026-11-23, not built.
