---
type: workstream
status: active
updated: 2026-12-01
aliases: [PBE Contract Reminder Ladder, PB Database, PBE, PBD, Create Database PBD]
tags: [client, protelindo, automation, jsm]
---
# Protelindo — PBE / PBD automation (reference)

PBE = outsourced employees. ICP (PBE Request) work items create/update employee records in the PBD (PB Database) space. Source: Claude Project doc `pbe-pbd-automation.md` (updated 16 Nov 2026), full content below.

Spaces: **ICP** (Internal Communication & Publication, JSM, id 10049) → **PBD** (PB Database, business, id 10722).
Work type ICP: `PBE Request` (11411), request type `PBE Request` (1187, service desk 14). PBD work type: `Task` (10054).
PBD statuses: ACTIVE, Need Renewal, INACTIVE. ICP renewal path usually ends **Coordinate With Vendor → Done**; new headcount ends **Agreement Signing → Done**.
ICP approval statuses: Need Confirmation → Approval User 1/2/3 → Verify/Approve PBE Proposal → Approval HR.
Link ICP ↔ PBD: `Relates` (outward:10003). Some older ones use custom type "Amandemen".
Process owner (HR): Rizka Yulianti. CC: OD & HR Compliance team mailbox.

## Active rules (Global automation, all ENABLED)

| Rule | UUID | Trigger |
|---|---|---|
| PBE Contract Reminder Ladder | 01a1af0c-456e-7db7-bc0c-2e22de72ad4d | Scheduled daily 10:00 |
| PBE - Sync Comment ICP ke PBD | 01a1aeb9-2bbb-7551-951c-b546b63c82ad | Work item commented (ICP) |
| Create Database PBD | 01a1af0a-0d0b-799a-b5b3-b4c4c49562f2 | ICP transitioned (any) → Done |
| Notifikasi Approval PBE Request | 019fffac-d9b4-75a1-8ad7-86735f8426e9 | (pre-existing) |
| Resend Notifikasi Approval PBE | 01a12eff-7b89-77aa-9d07-80ad61dbc2e7 | (pre-existing) |

Disabled leftovers (safe to delete): old PBE Contract Reminder Ladder (01a11f91-…), Reminder End Contract PBE H-30 (01a19a22-…).

Rule URL pattern: `https://pti-group.atlassian.net/jira/settings/automation#/rule/<UUID>` (append `/audit-log` for the log).

### 1. PBE Contract Reminder Ladder
JQL: `(project = PBD AND status = ACTIVE AND cf[10146] in H-30 window) OR (ICP PBE Request in Open/Need Confirmation/approval statuses AND End Date ladder 30/25/20/15/overdue)`.
- IF project = PBD → create ICP PBE Request (reporter Jira Admin, Category Request = Renewal Contract, **Contract Duration = "0 (Rotation & Termination Only)"**, data copied from PBD) → link PBD relates ICP → set request type PBE Request → add label `pbe-renewal-pending` to PBD → PBD → Need Renewal → email.
- ELSE IF H-30 / H-25 / H-20 (URGENT) / H-15 (FINAL) → email (ICP context).
- ELSE IF overdue → ICP → CANCEL, linked PBD → INACTIVE.
- Emails: To Rizka (HR), CC OD & HR Compliance mailbox, From `jira.notification@iforte.co.id`. One HTML per action. Button → `https://pti-group.atlassian.net/servicedesk/customer/portal/14/{{issue.key}}` (`{{createdIssue.key}}` in the PBD block). Each has: example comment in CAPS, blue "Important" box (comment via portal, replies not recorded, CAPS), yellow auto-terminate note.
- Design rules: timing anchored to End Date `cf[10146]`, never `updatedDate`. Never auto-INACTIVE a PBD by date alone without the ICP gating step.

### 2. PBE - Sync Comment ICP ke PBD
Top conditions: ICP + PBE Request, comment regex `[=:]`.
- Renewal Contract only: `CONTRACT DURATION` → ICP field (normalised to "N Month"); `JUSTIFICATION(DETAILS)` → ICP customfield_14945; line starting `CONFIRM` + status Open → transition to **Need Confirmation**.
- Branch all linked work items in PBD: per-field IF blocks writing to PBD: EMPLOYEE NAME, EMPLOYEE ID, EMPLOYEE EMAIL (allows apostrophe), JOB POSITION, LOCATION, CONTRACT DURATION, JOIN DATE, END DATE, RENEWAL DATE, RENEWAL COUNT, RESIGN/TERMINATION DATE, ROTATION DATE. Dates DD/MM/YYYY.
- Comment format (email + manual):
```
CONFIRM,
CONTRACT DURATION: 1 Month
JUSTIFICATION: still need man power to handle issue and keep SLA on target
```
Works for internal note and reply to customer. Email replies do NOT reach Jira (ICP email channel is icp@pti-group.atlassian.net only).

### 3. Create Database PBD (trigger: any status → Done)
Rule starts with **Re-fetch work item data**, then a CONDITION (ICP / PBE Request), then:

- **IF** Category Request = Renewal Contract AND smart value `{{issue.issuelinks.outwardIssue.key}}{{issue.issuelinks.inwardIssue.key}}` contains regex `PBD-[0-9]` → branch linked work items (all link types) → if project = PBD → Edit fields (advanced: copy End Date, Renewal Date, Contract Duration from ICP if not empty, Renewal Count +1, remove `pbe-renewal-pending`) → transition PBD → ACTIVE. **No new PBD.**
- **ELSE IF (all match)** Category Request in (New Headcount, Replacement) AND JQL condition `status CHANGED FROM "Agreement Signing" TO "Done"` AND Related work items condition (Linked work items, relates to, **None match** `project = PBD`) → Create Task in PBD (without Renewal Date, Renewal Count, Resign/Termination Date, Rotation Date) → Link work item to most recently created.
- **ELSE IF (all match)** JQL condition `status CHANGED FROM "Agreement Signing" TO "Done"` AND same "no linked PBD" guard → Create Task in PBD with all fields → Link.

Changed 16 Nov 2026 (see incident below): the two ELSE IFs used `{{fromStatus.name}} equals Agreement Signing`, which always resolved empty.

Note: the guard only checks link type **relates to**. Older ICPs using "Amandemen" are renewal cases, caught by the top IF, so New Headcount is safe.

## Key field IDs
Employee Name 14961 · Employee ID 10587 · Employee Email 10592 · Job Position 14933 · Location 14935 · Contract Duration 14939 (select) · Join Date 15066 · End Date 10146 · Renewal Date 15064 · Renewal Count 15065 · Resign/Termination Date 15067 · Rotation Date 15068 · Category Request 14936 · Justification 14945 (ICP only) · Report 1 14942.

## Incidents

### 16 Nov 2026: New Headcount ICP not creating PBD (ICP-286)
- Symptom: ICP-286 (New Headcount) moved Agreement Signing → Done, no PBD created, no link. Rizka moved it back to Agreement Signing.
- Audit log: run = **Success**, 5 steps, all If/Else-if blocks evaluated, no actions. Else-if detail: "Condition not passed for: equals Agreement Signing" with an **empty left side**.
- Root cause: `{{fromStatus.name}}` resolves empty after the **Re-fetch work item data** step, so "(empty) equals Agreement Signing" is always false. Likely affected every New Headcount/Replacement since the rule was rebuilt on 6 Nov.
- Fix: replaced both fromStatus conditions with JQL `status CHANGED FROM "Agreement Signing" TO "Done"` + "no linked PBD" guard (no time window, guard prevents duplicates on re-Done). Re-fetch kept so freshly edited dates get copied.
- Follow-up: retest ICP-286 → Done (expect Create + Link, ~7 steps; check the new PBD has Employee ID, Join Date, End Date copied and link to ICP-286). Then find other New Headcount/Replacement ICPs Done since 6 Nov with no PBD link and backfill:
```
project = ICP AND "Category Request" in ("New Headcount", "Replacement") AND status = Done AND resolved >= "2026-11-06"
```
  Check each for a linked PBD; for those without, transition back to Agreement Signing → Done (rule now creates the PBD).

### 6 Nov 2026: Create Database PBD deleted
Editing the rule via the public automation API with a bad payload deleted it. Rebuilt the same day.

## Gotchas learned
- `{{fromStatus}}` is empty after Re-fetch work item data. Use JQL `CHANGED FROM … TO …` instead.
- Editing a rule via the public automation API with a bad payload once **deleted** the rule. Safe pattern: POST a DISABLED copy to validate, DELETE it, then PUT.
- `jira.issue.edit` COPY ops with `sourceIssue: "trigger"` fail validation; use advanced JSON with `{{triggerIssue.…}}`.
- Renewal ICP must have new End Date + Renewal Date before Done, otherwise PBD keeps the old dates.
- Linked work items in a branch only expose basic fields (key, summary, status) via smart values; copy data onto the ICP at creation time instead.

## Monitoring JQL
```
project = PBD AND status = ACTIVE AND cf[10146] < startOfDay()
```
```
project = PBD AND labels = pbe-renewal-pending
```

## Open decisions (waiting on HR / Bu Rizka)
1. Recipients per reminder (Report 1? Need Approval By? HR only?).
2. Termination: when a renewal ICP is switched to Termination and reaches Done, should PBD go INACTIVE? (Currently: from non-Agreement-Signing → nothing happens.)
3. Should auto-terminate fire for ICPs still mid-approval?
4. Backlog: 46 PBD items ACTIVE with End Date already passed (imported 12 Oct), waiting on HR manual review.

## Deliverables
- User manual: Panduan_Automation_PBE_v1.1 (docx + pdf), Bahasa Indonesia. Emailed to Bu Rizka 6 Nov ("PDF User Guide"). File not in the vault.
- Confluence KB page "01. PBE Automation" — see [[confluence-kb]].

## Log
- 2026-12-01: replaced the memory draft with the full project doc. Was: 3 bullets only.
- 2026-11-16: ICP-286 fix (JQL CHANGED FROM + no-linked-PBD guard). Retest + backfill pending.
- 2026-11-06: rework into 3 rules. Reminder Ladder now also creates the ICP from PBD (replaced the separate H-30 rule). Email recipient now Rizka + CC OD&HR — **was** "Need Approval By" field (Oct), before that "Report 1".
- 2026-10-16: first version: H-25/20/15 emails + auto-terminate (ICP → CANCEL, PBD → INACTIVE), separate H-30 creation rule.
