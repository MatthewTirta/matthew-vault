---
type: project
status: active
updated: 2026-12-01
claude_project: PROGREZ
tags: [work, progrez, jira, jsm, hr-system, internal]
---
# Progrez HR System (REC + PRES) — packaging & cross-site install

## What it is
HR recruitment system yang dibangun tim Matt di Jira Cloud, mau di-package dan dijual ke client. Isinya 2 company-managed space di golden site **progrezdev**:
- **REC** — HR Recruitment (Jira business space). Work types Candidate, Application.
- **PRES** — Recruitment Services Project (JSM). Request type **Application**, pelamar jadi portal customer.
Alur: Application di REC pindah ke **Screening** → automation bikin request di PRES + add pelamar sebagai customer + kirim email. Detail login portal: [[jsm-customer-portal-login]].

Goal: buyer install dengan config persis sama, idealnya 1 klik, tanpa rebuild.

## Current status (per 5 Nov 2026, chat terakhir)
| Bagian | Status di progrezst |
|---|---|
| 11 field HR, 9 status, resolution Accepted, work types | ✅ |
| Workflow, screens, semua scheme REC + PRES (permission scheme PRES 153 grants) | ✅ |
| Space REC + PRES, request type Application | ✅ |
| 3 forms (Recruitment, Formulir Daftar Diri, Formulir Data Karyawan Baru) | ✅ |
| **Automation (~25 rule HR)** | ❌ belum. Nunggu export JSON dari progrezdev Global automation |
| Request type fields, portal group, 3 queues | ⏳ manual |
| Calendar Progrez + SLA Project HR | ⏳ manual |
| Customer permissions + customer notifications | ⏳ manual |
| Sisa template JSM (request types "Invalid work type", portal groups, queues/SLA bawaan) | ⏳ hapus manual via UI |
| Test end-to-end (Candidate → Screening → request PRES + customer + email) | [ ] |

Belum ada update setelah 5 Nov di project ini, jadi status sekarang bisa sudah maju. Cek ke Matt.

## Decisions
- **Revyz dicek, tidak dipakai sebagai jalur utama.** Tidak ada tool (Revyz, native template, Salto, Appfire CMJ, Forge) yang kasih true 1-click + 100% identical config. Revyz butuh install di dua site dan miss automation/queues/dashboards (Nov 2026).
- **Jalur dipilih: API-based config-only copy pakai Python script**, short term. Bikin **Forge app** nanti kalau client sudah 3+.
- Import bikin **space baru** (contoh same-site test: RECT/PRST), tidak modify REC/PRES yang ada.
- **Automation lewat Export/Import UI**, bukan API. `POST /rest/v1/rule` (Automation Rule Management API) nolak semua variasi body (full export, strip id, minimal spec-compliant, dua base URL). Dianggap hard limit, stop nebak. Importer pakai `--skip-automation`.
- Rule **"Auto remove user when ACCEPTED/REJECTED"** jangan ikut di-import / biarkan disabled (dia hapus akun pelamar dari site). Ganti dengan Opsi A di [[jsm-customer-portal-login]] (remove customer dari PRES saja).
- Custom field "Due Date" tetap dibuat walau ada system "Due date", karena progrezdev juga begitu (paling mirip aslinya). Hati-hati pilih field di UI.
- Matt minta: investigasi root cause dulu sebelum ubah script lagi, jangan langsung lompat ke fix.

## Scripts (tool kit)
Lokasi: folder lokal Matt `Desktop\Work\Internal Project\hr-system-import` (PC kerja). Isi script **tidak** ada di vault (lihat skip list di [[_overview]]).
| Script | Fungsi |
|---|---|
| `export_config.py` | Read-only exporter: fields, workflows, screens, schemes, JSM request types, forms, automation rules (redacted) |
| `build_blueprint.py` | Convert export → name-referenced blueprint (`hr-blueprint.json`) |
| `import_config.py` | Idempotent importer, dry-run default, `--apply`, `--map 'REC=REC:HR Recruitment'`, `--skip-automation`, `--keep-template-request-types`. Output report + `_ids.json` (ID site target, dipakai buat remap automation export) |
| `preflight.py` | Cek site target sebelum apply: login/admin, akses JSM agent, key kosong, lookup field, permission yang tidak dikenal, test create rule (`--rules-only`) |
| `cleanup_request_types.py` | Hapus request type sisa template (ternyata API nggak lihat yang work type-nya sudah hilang) |

Contoh run (email + API token diketik saat run, token tidak disimpan):
```powershell
python import_config.py --site https://progrezst.atlassian.net --email <email> --map 'REC=REC:HR Recruitment' --map 'PRES=PRES:Recruitment Services' --skip-automation
# kalau Error 0 → ulang dengan --apply
```

## Gotchas yang ketemu (Jira Cloud REST)
- `POST /rest/api/3/workflows/create`: `statusReference` harus UUID, bukan numeric status ID dari GET. Status existing di-link via `id` + UUID reference.
- Nama system field JSM beda antar site: "Request Type" vs "Customer Request Type". Fallback match by `schema.custom`.
- Request type bawaan template jadi invisible ke `servicedeskapi/servicedesk/{id}/requesttype` begitu work type-nya dicabut dari scheme → harus hapus manual (PRES → Request types → ⋯ → Delete yang "Invalid work type").
- Template JSM bikin request type bawaan **beberapa saat setelah** space dibuat (async), jadi cleanup di importer kelewat.
- Butuh lisensi JSM agent di site target buat create request type (progrez-demo gagal karena ini).
- 11 grant permission di-skip karena app tidak terinstall di target (Profields, Deep Clone, Timetracker, Forge). Aman.

## Sites
| Site | Peran |
|---|---|
| progrezdev.atlassian.net | Golden source (REC, PRES) |
| progrez-demo.atlassian.net | Target test cross-site. Butuh akses JSM agent dulu |
| progrezst.atlassian.net | Target test yang dipakai (akses lengkap). Config sudah masuk kecuali automation |

## Open items
- [ ] Export ~25 rule HR dari progrezdev (Settings → System → Global automation → ⋯ → Export rules) → taruh di `hr-system-import` → script remap ID pakai `_ids.json` → Import rules di target.
- [ ] Fix importer: tunggu setup template selesai → hapus request type bawaan selagi valid → baru ganti work type scheme.
- [ ] Checklist manual (queues, SLA, calendar, portal group, customer permission/notification), ~20–30 menit, jadi bagian SOP install ke client.
- [ ] Test end-to-end di progrezst.
- [ ] Minta akses JSM agent di progrez-demo.

## Related
- [[kb-migrasi-space-cloud]] — riset Data transfer vs CMJ Cloud vs Revyz untuk use case ini.
- [[jsm-customer-portal-login]] — portal login + revoke akses pelamar.
- [[jira-automation-initiator-vs-comment-author]] — smart values buat rule PRES.
- Colleague: Vincent Lam, bikin automation REC → PRES original (Oct 2026).

## Ideas / not decided
- Form phone validation: regex `^\+[1-9]\d{6,14}$` (wajib "+" dan kode negara). Diusulkan di chat Oct 2026; belum jelas sudah dipasang.

## Log
- 2026-12-01: note created from PROGREZ project export (chats "Revyze untuk copy space Jira", "JCMA cloud migration knowledge base", memory).
- 2026-11-05: config import ke progrezst sukses kecuali automation. Automation dipindah ke Export/Import UI.
- 2026-11-04: Revyz dipertimbangkan; diputuskan API-based config-only copy. Next test target progrez-demo (lalu pindah ke progrezst karena akses).
- 2026-10-29: Matt testing/fixing REC → PRES flow bareng Vincent Lam di progrezdev.
