---
type: workstream
status: active
updated: 2026-12-01
tags: [client, protelindo, jsm]
---
# Protelindo — Gift Acceptance

JSM request type "Gift Acceptance" with an email automation in the workflow.

## Plan
1. Inventory the form fields. 2. Design/build the email automation, added to the work item view.

## Form (3 sections)
- **Employee Information:** Label, Directorate & Division
- **Gift Information:** Tanggal Diterima, Nama Pemberi, Perusahaan/Institusi Pemberi, Hubungan dengan Perusahaan, Hubungan
- **Gift Classification:** Kategori Hadiah, Jenis Event, Nama Acara, Tanggal Acara
- Conditional/hidden sections: Hubungan, Jenis Event. Includes the company whistleblower reporting note for when the giver is unknown.

## Decisions
- JSM Forms limitation: "Alasan Pemberian Hadiah" appears twice (Event / Non-Event branches) and can't link both to one Jira field → **2 separate Jira fields** workaround.
- Approver: Jira group `head-of-division-approvers` (testing with Matt + Abeng first, per his boss). User Picker (single) field context restricted to that group.
- ~387 unique "atasan" names from an xlsx (single "Nama" column, no email/account ID) to bulk-add to the group → **Python script via the org Admin API** (centralized user management).
