---
type: workstream
status: active
updated: 2026-12-01
aliases: [Renewal Reminder H-30, LM Renewal Reminder, License Management, LM Workflow]
tags: [client, protelindo, automation, scriptrunner]
---
# Protelindo — License Management (Asset Tracking) reference

Source: Claude Project doc `claude/license-management.md` (updated 16 Nov 2026), full content below.

## Setup
- Space: **Asset Tracking**. It is a **Software space, not JSM**, so no Request participants / Customer notifications. Recipients come from a custom **Renewal PIC** field.
- Work type: `License Management`.
- Workflow: **LM Workflow** (new, not the shared one). Open → In Use → Need Renewal → Renewal In Progress → back to In Use (transition "Renewed"). **Cancel** reachable from any status (global "Any" transition; check it does not show on CANCEL itself, else switch to multi-from). Cancel sets resolution Won't Do.
- Screen: **LM Create/Edit** + screen scheme, associated to the work type.
- 30-day reminder is fixed per vendor/client request, no per-license override.

## Field IDs
| Field | ID |
|---|---|
| Renewal Date | customfield_15064 |
| Reminder Date (info only) | customfield_15147 |
| Current PO (IDR) | customfield_15148 |
| Qty License | customfield_15149 |
| Company | customfield_11008 |
| Renewal PIC | TBD (get from ViewCustomFields.jspa) |

Note: Renewal Date 15064 is the same field ID used as Renewal Date in PBD.

## Automation
### [LM] Daily Renewal Reminder H-30 (Jira Automation)
- Trigger: Scheduled, cron `0 0 8 ? * *` (08:00 WIB daily, incl. weekends).
- JQL:
```
project = "Asset Tracking" AND issuetype = "License Management" AND status = "In Use" AND "Renewal Date" <= startOfDay(30d)
```
- Actions: transition → Need Renewal → Re-fetch work item data → Condition status = Need Renewal → send HTML email to Reporter + Renewal PIC (same layout as PBE email: blue header, detail table, status badge, button). Re-fetch + condition is the safety net: if the transition fails (e.g. permission), no daily repeat email.
- `<=` not `=`, so overdue licenses are caught too.
- Subject:
```
Perpanjangan Lisensi: {{issue.summary}} ({{issue.customfield_15064.format("dd/MM/yyyy")}})
```
- Send email: "Convert line breaks to HTML line breaks" **off**.

### Daily reminders after H-30 (ScriptRunner Scheduled Job)
- Added end of Oct 2026. Sends daily reminder while status = Need Renewal; stops when moved to Renewal In Progress, In Use, or Cancel.
- Lives in ScriptRunner so it does not consume Jira automation steps.
- Job name, schedule, recipients, script: TBD (Apps → ScriptRunner → Scheduled Jobs, usually `https://pti-group.atlassian.net/plugins/servlet/ac/com.onresolve.jira.groovy.groovyrunner/scheduled-jobs`; path may change with ScriptRunner's Forge move).

### Proposed (check if built): validator on "Renewed"
ScriptRunner Script Validator (Jira expression):
```
issue.customfield_15064 != null &&
issue.customfield_15064 > new CalendarDate().plusDays(30)
```
Error: `Renewal Date baru harus lebih dari 30 hari dari hari ini.`

## User guidance
- New license: create License Management item, fill Renewal Date + Renewal PIC (empty PIC → only Reporter gets email).
- After renewal: update Renewal Date **first**, then move to In Use. Otherwise the 08:00 rule fires again next day.
- Not renewed: Cancel.
- Email missing: check Renewal PIC, spam, rule audit log.

## Gotchas
- Field names with parentheses (e.g. "Current PO (IDR)") break smart values; use `{{issue.customfield_15148}}`.
- Number fields render "5.0"; use `.format("#,##0")`.
- In this Software space the Work type option was missing from Work item fields condition; use a JQL condition instead.
- Testing scheduled rules: temporarily add `AND key = XXX-123`, remove before go-live.

## Open items
- [ ] Renewal PIC field ID.
- [ ] Confirm the test filter (`AND key = XXX-123`) was removed before go-live.
- [ ] "License" vs "License Management" work types both exist; possible duplicate, never resolved.
- [ ] Confirm the ScriptRunner job is actually live (KB only records the decision).

## Links
- Items: https://pti-group.atlassian.net/issues/?jql=project%20%3D%20%22Asset%20Tracking%22%20AND%20issuetype%20%3D%20%22License%20Management%22
- Workflows: https://pti-group.atlassian.net/secure/admin/workflows/ListWorkflows.jspa
- Screens: https://pti-group.atlassian.net/secure/admin/ViewFieldScreens.jspa
- Confluence KB page "02. License Management" — [[confluence-kb]].

## Log
- 2026-12-01: replaced the memory draft with the full project doc. Was: 3 bullets only.
- 2026-10 (end): ScriptRunner daily reminder after H-30 added; H-30 stays in Jira Automation.
- 2026-10-16: work type, LM Workflow, LM Create/Edit screen, Renewal PIC, H-30 rule built. Statuses named Need Renewal / Renewal In Progress (early plan said "Need Renew / Renew In Progress"). Reminder was planned for request participants, changed to Renewal PIC once Asset Tracking turned out to be a Software space.
