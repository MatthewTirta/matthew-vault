---
type: knowledge
status: active
updated: 2026-12-01
source: Claude Project BRI Life — claude/bri-life-automations.md (export 2026-12-01)
tags: [client, bri-life, automation, jsm]
---
# BRI Life — Automation Rules

Every automation rule: trigger, condition, action, owner, last verified date.
Legend: ✅ seen in the instance · ⚠️ from Matt/baseline, not verified

Read via REST: `/gateway/api/automation/public/jira/{cloudId}/rest/v1/rule/summary` (works from a signed-in admin browser session, cursor-paginated: `links.next` is a query string to append to the summary URL; summary rows have `uuid`, `name`, `state`, `ruleScopeARIs`). Single rule: `.../rest/v1/rule/{uuid}`. Rule JSON has `canOtherRuleTrigger`. Site had 117 rules on 2026-11-16, 118 on 2026-11-23/25, 125 after 2026-11-25 (incl. the 4 new SERDE rules; ~127 seen briefly during REST tests, test rules deleted), +1 on 2026-11-30 (new Jaringan NOC email rule; the other Jaringan changes were edits, so the count did not grow otherwise).

✅ **Write via REST (verified 2026-11-25, re-used 2026-11-30, from the signed-in browser):** create = `POST .../rest/v1/rule` with body `{"rule": {...}}` (returns 201 + `ruleUuid`; a body without the `rule` wrapper gives 400). **Cloning gotcha:** take the GET'd rule, change `name`/`state`/`trigger`/`components`, delete **only `uuid`**, and KEEP `authorAccountId`, `created`, `updated`, `ruleScopeARIs`, `writeAccessType`, `collaborators`, otherwise POST returns the vague 400 "The request body could not be parsed". Edit = `PUT .../rest/v1/rule/{uuid}` with `{"rule": {...}}` (200 + `ruleUuid`; fails with "The selected actor does not have access to this product" if the rule's actor account lost access; a GET→edit→PUT round trip of the returned rule object works, e.g. reordering `components` or changing the JQL string of a `jira.jql.condition` at `components[i].value`). Enable/disable = `PUT .../rest/v1/rule/{uuid}/state` with `{"value":"ENABLED"}`. **Delete = `DELETE .../rest/v1/rule/{uuid}` and it needs header `Content-Type: application/json` (otherwise 415).** Build new rules by cloning component objects from an existing rule (fresh `id` per component, `parentId`/`conditionParentId` null). Email action component = `action.send-templated-email` (value: `to`/`cc`/`bcc` as `[{"type":"FREE","value":"addr"}]`, `templateContextData` {emailName, subject, body, bodyType "HTML", fromEmailAddress `jira@brilife.atlassian.net`}); in existing rules it sits inside `children` of a condition container block, so search `children` recursively. Created trigger = `jira.issue.event.trigger:created`, value `{"eventKey":"jira:issue_created","issueEvent":"issue_created","eventFilters":["ari:cloud:jira:{cloudId}:project/{id}"]}`. Advanced compare operators seen on the site: EQUALS, GREATER_THAN, LESS_THAN, **REGEX_MATCHES** (full-string match, so a "starts with" check needs `.*` at the end; `(?is)` flags work in the pattern). Create new rules as DISABLED, read back, then enable (the 2026-11-30 NOC rule was created already ENABLED by cloning an enabled rule and was read back right after).

⚠️ **Tooling gotcha (2026-11-30):** the browser JS tool's output filter replaces `?`, `&`, `=` characters (shown as `~` after a `.replace`, or the text gets cut). A `~` in a pasted result is NOT proof of a `~` operator: check with `charCodeAt(i)` / `.includes('=')`. The JQL operator in the SERDE rules below is **`=`**; two earlier notes here said `~` and were wrong.

UI note (2026): automation is now called "Flows". SLA trigger shows as "SLA threshold breached" (not "Service limit breached", which is the automation-limit trigger). Flow scope can only be changed in Global administration → automation. A newly saved SLA only appears in the flow builder's SLA dropdown after a full page reload (and discarding any cached unsaved flow).

⚠️ **Scheduled-trigger CRON expressions run in UTC** (UI: "CRON expressions are scheduled in UTC"), even if the rule's rRule shows TZID Asia/Jakarta. WIB = UTC+7, so 13:00 WIB = `0 0 6 ? * ...`.

⚠️ **JQL gotcha `status CHANGED TO X BEFORE -Nh`** matches ANY past entry into X, not the latest one. For "has sat in X for N hours" use `status = X AND NOT status CHANGED TO X AFTER -Nh`. Bit SERDE auto-reject (2026-11-23) and DEV PIR auto-close.

⚠️ **Comment-after-transition gotcha (✅ 2026-11-25, SERDE):** in the Perangkat workflow, status **Closed (id 6)** and status id 10303 carry the status property `jira.permission.comment.denied = true`. Nobody can comment on a work item in Closed, **including Automation for Jira** (audit log: "Error adding comment to issue — You do not have the permission to comment on this issue", rule status "Some errors"). So any rule that closes a ticket must **comment first, then transition**. Comment-then-transition is the rule for every SERDE rule that ends in Closed/Rejected. (Permission scheme itself is fine: the app user sits in role `atlassian-addons-project-access` (10500), which has Add Comments.) Same properties exist on Closed and Rejected in the Jaringan and Akses dan Akun workflows.

💰 **Billing (Atlassian docs, read 2026-11-23):** usage-based billing by **steps** starts **3 Dec 2026**. Trigger = 1 step each run; each condition/action that runs = 1 step (per item inside loops/branches). Runs ending `NO_ACTIONS_PERFORMED` use no steps (from 5 Nov 2026), so a scheduled JQL sweep that finds nothing should be free (docs don't state the zero-result case explicitly; check Usage/audit log). Monthly allowance pooled per org: Jira Premium 750/user, JSM Premium 6,500/agent (Standard 400 / 3,000). Overage with pay-as-you-go: $0.50 per 1,000 steps; without it, flows stop at 100% until reset. ❓ BRI Life plan per product, pay-as-you-go setting, current usage.

## DDLC Adhoc (OPEXDEMO id 15106 ↔ EDA id 15107) — ✅ REST read 2026-11-16/17
Actor on all: 557058:f58131cb-… (default Automation for Jira).

### SLA "Time to user approval" (OPEXDEMO) — ✅ saved by Matt 2026-11-16
- Start: Entered Status: User Approval · Finish: Entered Status: In Testing (Reject), Entered Status: Done (Approve)
- Goal (draft as built by Claude): `issuetype = "DDLC Adhoc"` 8h on "Sample 9-5 Calendar"; catch-all no target. Matt saved it with 1 goal ❓ final goal/calendar.
- OPEXDEMO calendars available: "Sample 9-5 Calendar", "24/7 Calendar (Default)" only. "BRI Life Calendar 2026" (SERDE) does not exist in OPEXDEMO. ❓ timezone/holidays of Sample 9-5.

### Auto transition to Done if 8 hour no respond from user (uuid 01a1e314-…) — ✅ ENABLED (seen 2026-11-23), scope OPEXDEMO
- Trigger: SLA threshold breached → Time to user approval (`customfield_14599`) → breached
- Condition: JQL `issuetype = "DDLC Adhoc" AND status = "User Approval"`
- Action: Transition to Done (= "Approve": sets Resolution, clears Approver)
- Action: Comment, Share with customer, prevent duplicates OFF:
  > Yth, {{issue.reporter.displayName}}, Tiket ini telah disetujui (Approve) secara otomatis oleh sistem karena tidak terdapat respons dalam waktu 1x8 jam kerja sejak permintaan User Approval disampaikan. Apabila terdapat ketidaksesuaian pada data yang diberikan, silakan mengajukan permintaan baru melalui portal. Terima kasih.
- Branch: Linked work items (relates to) → JQL condition `project = EDA AND issuetype = "DDLC Adhoc" AND status = "User Approval"` → Transition to Done
- Why the branch: "Update status workflow - OPEX" has canOtherRuleTrigger = false, so an automation transition on OPEX does NOT sync to EDA.
- ⚠️ Scope shows only OPEXDEMO (15106) on 2026-11-23. The EDA branch needs Multiple spaces (OPEXDEMO + EDA) via Global admin, otherwise it can't touch EDA items. ❓ not changed yet.
- Est. 5 steps per run + 2 per branch item. Fires only on breach.
- Rollback: disable this rule, re-enable old one.

### Create Task from OPEX to EDA Project (uuid 01a0a910-…) — ENABLED, scope OPEXDEMO
- Trigger: Work item created (OPEXDEMO). Condition: work type = DDLC Adhoc (14905)
- If/else by Divisi → set Team Leader (one branch per Divisi group)
- Refresh, create variable `parent` = `{{issue.Deskripsi Kebutuhan.match("([A-Z0-9]+-[0-9]+)")}}`, log "Parent: {{parent}}"
- Create work item in EDA, type DDLC Adhoc: Summary COPY, Linked Issues "relates to" Trigger work item, Team Leader COPY, Deskripsi Kebutuhan COPY, Divisi COPY, Priority Tiket COPY
- **2026-11-17 edit (draft by Claude, NOT saved yet — Matt to click Save):** added **Reporter OPEX = COPY Reporter from Work item (the OPEX trigger)**. Creating cross-space from a single-space rule already works for the create action.
- Rollback: remove the Reporter OPEX line from the create action.

### Reporter OPEX backfill — ✅ done by Claude via REST 2026-11-17 (no rule)
- Set `customfield_14600` on EDA-1, -2, -5, -17, -18, -48, -55 from the reporter of the linked OPEXDEMO item (notifyUsers=false). Customer accounts accepted.

### Update related field - OPEX (uuid 01a0c4a9-…) — ENABLED, scope EDA + OPEXDEMO
- Trigger: Field value changed: Deskripsi Kebutuhan, Priority Tiket, Divisi, Team Leader, User Testing, Link File Result, Link File Query, Link File Verification Doc
- Condition: work type = DDLC Adhoc. Branch linked (relates to) → Edit: COPY all 8 fields from trigger
- Note: Reporter changes on OPEX are NOT synced to Reporter OPEX (only set at creation). Rare; re-run backfill if needed.

### Update status workflow - OPEX (uuid 01a0c4c4-…) — ENABLED, scope EDA + OPEXDEMO, canOtherRuleTrigger = false
- Trigger: Work item transitioned (any → any). Condition: work type = DDLC Adhoc
- Branch linked (relates to): Transition = COPY from trigger → Refresh → If status = User Approval: add comment (same template as below) + Edit Approver (COPY)
- ⚠️ Double comment risk: "User Approval - Comment" has canOtherRuleTrigger = true, so when this rule moves OPEX to User Approval, both rules comment on OPEX. Not tested.
- ⚠️ Mirror transition fails silently if it hits a validator (Ready to test / Testing Pass need Link File fields) and the field copy (separate rule) hasn't landed yet. Evidence: EDA-55 In Testing vs OPEXDEMO-15 stuck in Development (6 Nov 2026).

### User Approval - Comment (uuid 01a1bfb3-…) — ENABLED, scope OPEXDEMO, canOtherRuleTrigger = true
- Trigger: Field value changed: status. Condition: status = User Approval
- Action: Comment, public, notify. "Yth, {{issue.reporter.displayName}}," + Link File Verification Doc `{{issue.customfield_14598}}` + Link File Result `{{issue.customfield_14596}}` + 1x8 jam kerja auto-approve notice.

### Auto transition to Done when 8h no updated in status User Approval (uuid 01a1c969-…) — ✅ DISABLED (2026-11-23), replaced by 01a1e314
- Scheduled JQL `project = "OPEXDEMO" AND status = "User Approval" AND updated < "-40m"` → Transition to Done
- Issues: `-40m` test value; calendar time; `updated` resets on any edit/comment.

### OPEXDEMO JSM defaults — ENABLED
- When a comment is added → update the status (01a0a846-026d-…)
- When a customer comments on a closed request → then reopen the request (01a0a846-069c-…) ✅ ENABLED 2026-11-23

## Service Desk JSM (SERDE)
SERDE-scoped rules (project 14301): ENABLED = Agent reply → WfCR, Auto close ticket, Auto-reject → No customer response 24h, Customer reply → In Review By Access Manager, Link Service Desk and Task Ticketing Spaces, Notifikasi Email Status In Process > 2 Hari, Notifikasi Email Status Open > 2 Hari, **SERDE – Auto-close Confirmation (Perangkat + Jaringan)**, When a customer comments on a closed request → then reopen the request, the 3 **[SERDE] Confirmation** rules (now Perangkat + Jaringan), **[SERDE] Notif tiket baru (Perangkat)** and, since 2026-11-30, **[SERDE] Notif tiket baru (Jaringan) → noc**. Site-wide (not SERDE) rules also exist (Department Projects).

### [SERDE] Notif tiket baru (Perangkat) → service-desk (uuid 01a211e7-fc05-7b23-b2e0-4326263b3fb8) — ✅ BUILT + ENABLED 2026-11-25 ~16:10 WIB by Claude via REST (session signed in as muhammad imam), scope SERDE (14301), actor Automation for Jira (557058:f58131cb-…), canOtherRuleTrigger = false. ⚠️ NOT yet tested on a real ticket (a test ticket will email the real group address).
- Request (Matt 2026-11-25): on every new ticket, short HTML email with a button/direct link to the group address **service-desk@brilife.co.id**.
- Trigger: Work item created, project SERDE. Condition: JQL `"Request Type" = "Perangkat (SERDE)"` (✅ operator `=` confirmed by char code 2026-11-30; the earlier note "`~`" came from the output filter, see tooling gotcha at the top). No assignee condition: assignee is empty at creation for all tickets (see below), so it wouldn't filter anything.
- Action: Send email (HTML), From `jira@brilife.atlassian.net`, To service-desk@brilife.co.id (no cc/bcc). Subject: `[SERDE] Tiket baru {{issue.key}}: {{issue.summary}}`. Body: small card, label "SERDE · KENDALA PERANGKAT", headline "Ada tiket baru masuk", key + summary, Pelapor `{{issue.reporter.displayName}}`, Prioritas `{{issue.priority.name}}`, blue button "Buka Tiket" → `{{issue.url}}`, footer "Notifikasi otomatis Jira BRI Life · mohon segera di-review oleh tim Service Desk." Inline styles + table button (works in Outlook).
- Cost: ~3 steps per new Perangkat ticket (trigger + condition + email) once step billing starts 3 Dec 2026. Tickets that fail the JQL stop after 2 steps.
- Known side effect: agent-created tickets also send the email (33 of the last 40 Perangkat tickets were created by the agents themselves and self-assigned within 0–5 minutes). Optional filter if the noise is unwanted: add condition "initiator is not in role Service Desk Team".
- Background findings (live read 2026-11-25, 40 latest Perangkat tickets): project default assignee = Unassigned; project lead Inge Mathilda; Default Notification Scheme sends "Issue Created" and "Issue Assigned" to CurrentAssignee + Reporter + AllWatchers, so a new unassigned ticket emails nobody on the agent side. 39/40 got their first assignee as a self-assign by Achmad Baydhowi (11), Gilang Romi Wahyudi (12) or Indra Nurcahyo (16). 6 customer-created tickets waited 49 min – ±17 h for the first assignment. SERDE-8518 (14:17) was still unassigned at 15:45.
- Possible follow-up (❓ Matt's call): round-robin auto-assign to those 3 agents so the native "Issue Assigned" email goes to a named owner.
- Rollback: disable the rule (`PUT .../rule/01a211e7-fc05-7b23-b2e0-4326263b3fb8/state` `{"value":"DISABLED"}` or UI toggle); delete with `DELETE` + header `Content-Type: application/json`.
- Build note: first POST attempts returned 400 until `authorAccountId`/`created`/`updated` were kept (see cloning gotcha at the top); 3 DISABLED test rules named `zz-test-delete-me` were created by accident while debugging and are deleted (verified).

### [SERDE] Notif tiket baru (Jaringan) → noc (uuid 01a22abf-da42-7803-aa9f-8d35a649e0be) — ✅ BUILT + ENABLED 2026-11-30 by Claude via REST (clone of the Perangkat rule above; session signed in as muhammad imam), scope SERDE (14301), actor Automation for Jira, ✅ read back after POST (201). ⚠️ NOT yet tested on a real ticket (a test ticket will email the real NOC address).
- Request (Matt 2026-11-30, "samakan dengan perangkat", team email **noc@brilife.co.id**): same email as Perangkat, for Jaringan tickets.
- Differences vs the Perangkat rule: name `[SERDE] Notif tiket baru (Jaringan) → noc`; JQL `"Request Type" = "Jaringan (SERDE)"`; To noc@brilife.co.id; label "SERDE · KENDALA JARINGAN"; footer says "tim Jaringan" (swap of `KENDALA PERANGKAT`→`KENDALA JARINGAN`, `Perangkat`→`Jaringan` in body/subject/emailName). Everything else identical (trigger, From, button, steps).
- Cost: ~3 steps per new Jaringan ticket (6–17 tickets per month, so about 20–50 steps/month).
- Rollback: `PUT .../rule/01a22abf-da42-7803-aa9f-8d35a649e0be/state` `{"value":"DISABLED"}`, or `DELETE` with header `Content-Type: application/json`. Site rule count goes back by 1.

### [SERDE] Confirmation keyword loop (Perangkat + Jaringan) — ✅ BUILT 2026-11-25 (Perangkat), EXTENDED 2026-11-30 to Jaringan, by Claude via REST (session signed in as muhammad imam), scope SERDE (14301), actor Automation for Jira (557058:f58131cb-…), canOtherRuleTrigger = false. ⚠️ NOT yet tested on a real ticket.
Design (Matt, 2026-11-25; extended 2026-11-30 "edit supaya jumlah rule tidak bertambah"): on entering Confirmation the customer gets a heads-up comment. Reply starting with **CLEAR** or **CONFIRM** → ticket closes. Reply starting with **PROBLEM** → ticket goes back to In Process. No reply within the Time to confirmation SLA (12h) → existing auto-close (silence = clear). Keywords must be the first word of the comment (regex `^\s*word\b`, case-insensitive), so "no problem, CONFIRM" and quoted email text don't misfire. A reporter comment without keyword changes nothing (❓ no notify to the assignee was built; see open questions).

**2026-11-30 edit (Jaringan added by editing the 3 rules + the auto-close rule, no new rule):** the `jira.jql.condition` string on each changed from `"Request Type" = "Perangkat (SERDE)"` to **`"Request Type" in ("Perangkat (SERDE)", Jaringan)`** and the rule names now end with "(Perangkat + Jaringan)" instead of "(Perangkat)" (read the exact names in the rule list). Rollback per rule: restore the old name and JQL `"Request Type" = "Perangkat (SERDE)"` (PUT `{"rule":{...}}`).

1. **[SERDE] Confirmation – Heads up keyword (masuk Confirmation)** (uuid 01a21183-d272-7391-979f-20a7a08c3431)
   - Trigger: Work item transitioned (any → any), project SERDE. Conditions: status = Confirmation; JQL `"Request Type" in ("Perangkat (SERDE)", Jaringan)` (✅ operator `=` before the edit, confirmed by char code 2026-11-30; earlier note "operator is `~`" was wrong).
   - Action: Comment, public, notify (formal ID): Yth. {{issue.reporter.displayName}} + penanganan selesai, menunggu konfirmasi + balas *CLEAR* atau *CONFIRM* (tutup otomatis) + balas diawali *PROBLEM* disertai penjelasan (diproses kembali) + tanpa balasan dalam 12 (dua belas) jam kerja dianggap selesai (clear) dan ditutup otomatis.
2. **[SERDE] Confirmation – CLEAR/CONFIRM → Closed** (uuid 01a21184-3a3d-7129-b47f-b857b5fc753d)
   - Trigger: Work item commented, project SERDE. Conditions: status = Confirmation; JQL Request Type in (Perangkat (SERDE), Jaringan); initiator is the reporter (`{{issue.reporter}}`); `{{comment.internal}}` EQUALS false; `{{comment.body}}` REGEX_MATCHES `(?is)^\s*(clear|confirm)\b.*`.
   - Actions, **in this order (fixed 2026-11-25 15:40 WIB)**: 1) public comment "terima kasih atas konfirmasinya … telah dinyatakan selesai dan ditutup" (posted while still in Confirmation), 2) Transition to Closed (workflow transition "Closed" on Perangkat, "Close Ticket" on Jaringan: no conditions, sets Resolution 10133). Originally transition-first → the comment was denied (Closed blocks comments, see gotcha at top). The transition is picked by target status, so the same rule works for both workflows ❓ confirm on a Jaringan test ticket.
3. **[SERDE] Confirmation – PROBLEM → In Process** (uuid 01a21184-3eeb-720f-94d5-6e3f36142b2a)
   - Same trigger/conditions as 2 with regex `(?is)^\s*problem\b.*`. Actions: Transition to In Process (workflow transition "Revisi" on both workflows: no conditions, no post functions), then public comment "kendala telah kami terima dan permintaan ini kami proses kembali". In Process has no comment restriction, so this order is fine.
- Why the rules don't fight: 2 and 3 are mutually exclusive (start-of-comment keyword). Heads-up comment and rule comments are posted by the automation actor, and all rules have canOtherRuleTrigger = false, so they don't trigger each other. Auto-close only runs while status = Confirmation, so it doesn't touch a ticket that went back to In Process or was closed by keyword (Time to confirmation SLA finishes on Closed / In Process).
- Rollback: disable the three rules (`PUT .../rule/{uuid}/state` `{"value":"DISABLED"}` or the UI toggle); delete after disabling if not needed. Auto-close keeps working on its own. Order rollback (not recommended): move the comment component after the transition.

### SERDE – Auto-close Confirmation (Perangkat + Jaringan) (uuid 01a15840-0711-70f9-a149-b6b1d4341dc0) — ✅ ENABLED, actor Automation for Jira; renamed + extended 2026-11-30 (was "(Perangkat)")
- Trigger: SLA threshold breached → "Time to confirmation" (`customfield_14562`) → breached · Condition: Status = Confirmation. No request-type condition, so it follows the SLA goal rows (now Perangkat + Jaringan, see instance map). 2026-11-30: only the name changed (no JQL there); it already fired for any ticket with a breached Time to confirmation.
- Actions, **in this order (fixed 2026-11-25 15:40 WIB via REST PUT, verified by read-back)**: 1) Add comment, public, notify, prevent duplicates ON; 2) Transition to Closed. Wording changed 2026-11-25 by Claude (REST PUT) to match the 12h SLA:
  > Permintaan ini telah ditutup secara otomatis karena tidak ada balasan konfirmasi dalam waktu 12 (dua belas) jam kerja, sehingga permintaan dianggap telah selesai. Apabila kendala masih terjadi, silakan mengajukan permintaan baru melalui portal.
  - Old wording (rollback): "…telah melewati batas waktu konfirmasi selama 2 (dua) hari kerja. Apabila kendala masih terjadi, silakan mengajukan permintaan baru melalui portal."
- ✅ **Bug found + fixed 2026-11-25:** audit log (run 14:57:20, plus earlier runs at 13:03–13:11 and 14:04 "Config change") showed trigger OK, condition OK, **Transition OK, Comment failed**: "You do not have the permission to comment on this issue." Cause: Closed (status id 6) has `jira.permission.comment.denied = true`. Tickets closed by this rule before the fix were closed with **no customer comment** (❓ how many, see open questions).
- Gotchas: Closed transition has no conditions (✅ workflow read 2026-11-25), so the rule actor can run it. Resolution set by the Closed transition (post function, Resolution 10133).
- Rollback: disable rule (or restore the old name). Owner: Matt (Progrez).
- ❓ Separate rule "Auto close ticket" (019cb7e1-…) — read 2026-11-25, see below: no overlap with Confirmation.

### Other SERDE rules read 2026-11-25 (collision check for the Confirmation loop)
- **Auto close ticket** (019cb7e1-7c83-…, ENABLED): scheduled, cron `0 0 1-11/2 ? * MON-FRI` (UTC), JQL `status = Done AND updated < -2d` → Transition to Closed, notify. The Perangkat workflow has no Done status any more (Confirmation replaced it), and since 2026-11-30 neither does Jaringan, so no overlap for those two. Still serves Aplikasi and Akses dan Akun (both keep Done). ✅ Unchanged on 2026-11-30.
- **When a customer comments on a closed request → then reopen the request** (019bd98c-…, ENABLED, JSM template): Trigger Work item commented (SERDE), conditions: initiator = reporter OR not in role "Service Desk Team", AND JQL `statusCategory = done`; Action: Transition to status id 4 (**Reopened**). canOtherRuleTrigger = false.
  - ⚠️ **Confirmation is status category DONE** (status id 15518), so this rule's conditions also match a customer comment in Confirmation. It does no harm for Perangkat or Jaringan because both workflows (Perangkat: Open, In Review by Service Desk, In Review by Service Desk Lead, Waiting for Dept. Head Approval, In Process, Confirmation, Closed, Rejected; Jaringan: same with NOC names) have **no path to Reopened**, so the action fails (error noise in the rule audit log, nothing moves). Not changed by Claude. If either ever gets a Reopened status, add `AND status != Confirmation` to its JQL.
  - ⚠️ **Actor = a personal account (account id not stored in the vault), and a REST edit of the rule is rejected with "The selected actor does not have access to this product."** Offboarding/licence risk: the rule may be failing already. ❓ who is that account, is the rule actually firing for other SERDE workflows. Candidate fix: switch actor to Automation for Jira.
- **Agent reply → Waiting for Customer Response** (019e3e39-…): Trigger commented; conditions status = In Review by Access Manager, initiator not customer, comment not internal. Access Manager flow only.
- **Customer reply → In Review By Access Manager** (019e3e3c-…): Trigger commented; condition status = Waiting for Customer Response, initiator is customer. Access Manager flow only. Neither ping-pong rule matches Confirmation.
- ❓ Not read: Notifikasi Email Status In Process > 2 Hari (01a01e26-…), Link Service Desk and Task Ticketing Spaces (019cb14d-…). ✅ Notifikasi Email Status Open > 2 Hari (01a01d12-87bb-790e-8caf-ddc241aa6731) partly read 2026-11-25: scheduled JQL, 4 × (lookup issues → condition → HTML email table "Halo Team … ticket masih Open > 2 hari"), e.g. "Team Akses dan Akun" with its own to/cc/bcc. Used as the template for the new email rules.
- ⚠️ Auto-reject → No customer response 24h (below) comments first, then transitions to Rejected (✅ read 2026-11-23), so it's safe against the Closed/status-10303 comment block. ❓ confirm the name of status 10303.

### Akses dan Akun ping-pong rules (Access Manager flow) — ✅ seen in rule list 2026-11-23
- **Agent reply → Waiting for Customer Response** (uuid 019e3e39-c260-…, ENABLED) — evidence: SERDE-8287 moves In Review by Access Manager → Waiting for Customer Response by Automation for Jira ~2s after each agent public comment. Config read 2026-11-25 (above).
- **Customer reply → In Review By Access Manager** (uuid 019e3e3c-c9ea-…, ENABLED) — reverse direction on customer comment. Config read 2026-11-25 (above).

### Auto-reject → No customer response 24h (uuid 019e3e41-bafa-7dec-8a67-83b831bfa626) — ✅ REST read 2026-11-23, ENABLED
- **As found:** Scheduled JQL, rRule every 12h from 2026-05-19 10:17:37 (TZID Asia/Bangkok = WIB) → runs ~10:17 and ~22:17 WIB. "Only updated work items" OFF.
- JQL: `status = "Waiting for Customer Response" AND status changed to "Waiting for Customer Response" before -24h` (no project clause; ❓ scope)
- Action 1: Comment, public, notify, add-once: `*_Tiket ini ditolak secara otomatis karena tidak ada balasan dari customer dalam 1x24 jam._*`
- Action 2: Transition to Rejected (sets Resolution = Resolved), notify.
- **BUG ✅:** `changed to X before -24h` matches the FIRST entry into Waiting for Customer Response, so any ticket that went back and forth gets rejected as soon as it re-enters WfCR. SERDE-8287 rejected 28 min after the latest WfCR. 42 of 380 auto-rejects (since 2026-05-19) were < 24h after the latest WfCR. See issues log 2026-11-23.
- **Fix (proposed, ❓ applied):** JQL `project = SERDE AND status = "Waiting for Customer Response" AND NOT status CHANGED TO "Waiting for Customer Response" AFTER -24h`; schedule **Custom → every 1 Hours** so the real wait is 24–25h instead of 24–36h. Matt was editing the schedule in the UI 2026-11-23 16:30.
- **Cost:** step cost scales with tickets rejected, not with run frequency (zero-match runs = NO_ACTIONS_PERFORMED). ~380 rejects in 6 months ≈ 65/month × ~3 steps (trigger + comment + transition) ≈ 200 steps/month. Hourly vs 12h changes almost nothing.
- Rollback: paste the old JQL back, interval 12 hours.
- Alternative discussed in chat 2026-11-23 (not decided): if "1x24 jam" means working time, Matt rejected an SLA-based version; Claude proposed a custom field `Batas Balasan Customer` set to `{{now.plusBusinessDays(1)}}` on entering WfCR + a reject rule on cron `0 0 2-10 ? * MON-FRI` (UTC). Holidays not handled.

### Notifikasi Email Status Open > 2 Hari (uuid 01a01d12-87bb-790e-8caf-ddc241aa6731) — ✅ ENABLED (seen in list 2026-11-23). Likely the "weekday digest" from the baseline. Partly read 2026-11-25 (see above); ❓ JQLs, schedule, recipients per request type not recorded.

### SERDE weekday digest — ⚠️ baseline, not verified
- Scheduled, cron `0 15 8 ? * MON-FRI` (⚠️ UTC = 15:15 WIB, unless the baseline was already converted); per request type, Lookup items in Open > 2 days, one email per request type. ❓ actor, recipients, JQL.

## Department Projects
- ⚠️ from Matt 2026-09: Days calc (Epics) · Average Progress rollup (weekly, 3 spaces excl. Development) · RAG (weekly, 10 min after Average Progress, all 4 spaces)

### Auto Close Work Item [PIR -> Close] (IT PM) (uuid 019ed9a8-8f57-…) — ✅ REST read 2026-11-23, ENABLED
- Scope: spaces 13932, 13933, 13934, 13935, 13936 (13936 = DEV). Created 2026-06-18, last edited ~2026-09-16. Actor: Automation for Jira. canOtherRuleTrigger = false. Notify on error: first error.
- **As found 2026-11-23:** Scheduled, cron `0 0 1-11/2 ? * MON-FRI` (UTC → 08:00–18:00 WIB every 2h, weekdays), JQL `status = PIR AND "End Date" <= -30d`, "only changed work items" OFF.
- Action: Transition to status Closed (DEV transition "Closing → Closed"), notifications ON.
- ✅ Worked: 34 work items closed from PIR by this rule's actor (e.g. DEV-1007, DEV-888, DEV-922).
- Problem raised by Nadia 2026-11-23: items not closing "30 days after PIR". Cause: rule counted 30 days from **End Date**, not from entering PIR. DEV-962 (PIR since 21 Sep), DEV-966 (14 Oct), DEV-1010 (13 Oct) were still in PIR.
- ⚠️ "End Date" is ambiguous: 8 fields share the name. DEV uses `customfield_12837` (`cf[12837]`).
- **Change in progress 2026-11-23 (Matt editing in UI, ❓ saved):** JQL `status = PIR AND NOT status CHANGED TO PIR AFTER -30d`, cron `0 0 6 ? * MON-FRI` (= 13:00 WIB weekdays). First run closes DEV-962/966/1010 (DEV-1010 End Date 30 Nov not reached yet — ❓ Nadia OK?).
- Edge case: a work item in PIR with no "changed to PIR" history (import/migration) matches immediately.
- Earlier fix (Sep 2026, memory): the JQL had `"End Date.[Type]"`; field-type disambiguation needs `"End Date[Type]"` with no dot, otherwise "Field does not exist" and the rule silently matched 0 items.
- Rollback: JQL `status = PIR AND "End Date" <= -30d`, cron `0 0 1-11/2 ? * MON-FRI`

### Other DEV-related rules seen 2026-11-23 (not read yet)
- ITCR → DEV | Sync Done (01a0ec10-…, scope 13933, 13936, 13563)
- ITCR → Update End Date on Closed (019e877a-…, scope 13933, 13936)
