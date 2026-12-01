---
type: workstream
status: active
updated: 2026-12-01
tags: [client, bri-life, jsm]
---
# BRI Life — SERDE (JSM)

- Jira Cloud. JSM automation workflows. Also troubleshooting Jira → Teams notification bugs.
- 4 request types across 2 workflows:
  - 3 on SRE/Dev review flow: Open → In Review by SRE → Dept. Head Approval / In Review by Dev → In Process → Done → Closed
  - 1 on Access Manager flow: Open → In Review by Access Manager → Approval → In Process, plus Waiting for Customer Response and a "No Response" transition rule
- Work types include "Akses dan Akun" and "Kendala Aplikasi".

## Scheduled digest automation
- Cron `0 15 8 ? * MON-FRI`.
- Per request type: Lookup work items stuck in Open > 2 days → one summary email per request type, each to a different address.
