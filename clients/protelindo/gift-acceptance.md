---
type: workstream
status: active
updated: 2026-12-01
aliases: [Gift Acceptance, gratifikasi, Head of Division approver, head-of-division-approvers]
tags: [client, protelindo, jsm]
---
# Protelindo — Gift Acceptance + Head of Division approver (reference)

Source: Claude Project doc `claude/gift-acceptance-hod-approver.md` (updated 16 Nov 2026), full content below.

## Gift Acceptance (JSM request type)
Employees report received gifts via the JSM portal (gratification control).

### Form structure
| Section | Fields | Notes |
|---|---|---|
| Employee Information | Label, Directorate & Division | |
| Gift Information | Tanggal Diterima, Nama Pemberi, Perusahaan/Institusi Pemberi, Hubungan dengan Perusahaan, Hubungan | "Hubungan" section is conditional |
| Gift Classification | Kategori Hadiah, Jenis Event, Nama Acara, Tanggal Acara | "Jenis Event" section is conditional |
| Event / Non-Event branches | Alasan Pemberian Hadiah | In both branches → stored in **two separate Jira fields** |

Whistleblower note on the form (when gift recipient is unknown): company WhatsApp line + email `whistleblower.protelindogroup@protelindo.co.id` (numbers are on the form, not stored here).

### Decision: two "Alasan Pemberian Hadiah" fields
JSM Forms cannot link two form fields to the same Jira field. Chosen: two Jira fields (Event / Non-Event), form not restructured. Don't re-litigate.
- Filters must read both:
```
"Alasan Pemberian Hadiah (Event)" is not EMPTY OR "Alasan Pemberian Hadiah (Non-Event)" is not EMPTY
```
- Email: put both smart values side by side, only one is filled:
```
{{issue.customfield_AAAAA}}{{issue.customfield_BBBBB}}
```
(Exact field names + IDs: TBD.)

### Open
- [ ] Email automation attached to the workflow and surfaced in the work item view: not built yet.
- [ ] Service space name, portal link, process owner: TBD.
- [ ] Conditions that show Hubungan / Jenis Event sections: TBD (needed for KB page 03).

## Head of Division / Direksi approver
| Component | Setting |
|---|---|
| Jira group | `head-of-division-approvers` |
| Approver field | User Picker (single user), field context restricted to the group |
| Dropdown shows | only group members |

Why a group: changing officials = change group membership only; field, form, automation untouched.

### Rollout
1. Pilot with Matt + Abeng (per Matt's boss).
2. Bulk-load ~387 unique "atasan" from an xlsx (single "Nama" column, no email/account ID).

### How to add members (centralized user management)
Protelindo's org uses centralized user management. Group membership goes through the **org Admin API** (`api.atlassian.com`, Organization Admin API key — stored outside the vault) or admin.atlassian.com. `/rest/api/3/group/user` fails on this site. Decided: Python script via Admin API.
Bulk procedure:
1. Map each name → account ID. Names with 0 or >1 matches go to a manual-check list.
2. Dry-run, show output before touching prod.
3. Batch with rate-limit backoff.
4. Log failures to a file.
5. Reconciliation: source count, success, failed.

### Status
| Item | Status |
|---|---|
| Form field inventory | Done |
| Email automation | Not started |
| Pilot (2 accounts) | TBD |
| Bulk load ~387 atasan | TBD |

## Log
- 2026-12-01: replaced the memory draft with the full project doc (form table, JQL/smart-value pattern, bulk procedure, status).
- 2026-09: bulk-add route decided = **Python script via org Admin API**. Was: browser DevTools console (fetch + session cookie) — dropped because centralized UM blocks the Jira REST group endpoint.
- 2026-09: form inventory done; 2-field workaround for Alasan Pemberian Hadiah; group `head-of-division-approvers` created for pilot.
