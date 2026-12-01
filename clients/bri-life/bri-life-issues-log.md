---
type: knowledge
status: active
updated: 2026-12-01
source: Claude Project BRI Life — claude/bri-life-issues-log.md (export 2026-12-01)
tags: [client, bri-life, issues]
---
# BRI Life — Issues Log

Format: date · space · problem · root cause · fix · recurred?

## 2026-10-19 · Enterprise Data & Analytics (EDADEMO) · Epics don't show in the Scrum backlog
- **Problem:** EDM board (Demo) backlog lists 7 work items, but Epics EDADEMO-6, -10 and -13 don't appear (they do show in List view).
- **Root cause:** by design. Company-managed Scrum backlog only lists items that can be put in sprints. Epics live in the Epic panel, not the backlog list. Not a config bug.
- **Fix / options:**
  - See Epics: Backlog → Epic dropdown / View settings → turn on the Epic panel. Drag a child onto an Epic in the panel to set its parent.
  - Epic as a card in Active sprints: add the Sprint field to the Epic's screen and set the Sprint on the Epic. It still won't appear in the backlog list.
  - Epic-level tracking as cards: a separate Kanban board with filter `project = EDADEMO AND type = Epic ORDER BY Rank ASC`. Kanban boards also have a Columns setting to show Epics as cards instead of a panel.
- **Recurred?** First time logged. Expect it again with the IT PM team (Department Development tracks at Epic level).

## 2026-10-19 · Department Projects (RGO + Development, Operation, Planning & Architecture) · Done work items have no Resolution
- **Problem:** RGO-210 is in status Done, but Resolution is empty, so it still shows as Unresolved. ✅ 148 RGO work items matched on 2026-10-19, including Epics (e.g. RGO-180, RGO-177). Matt asked to extend the backfill to the other 3 Department spaces on the same day.
- **Root cause (hypothesis, unverified):** the workflow transition into Done has no "Update work item field → Resolution" rule/post-function. Resolution can't be edited inline on the work item view.
- **Status 2026-10-21 (from Matt):**
  - ✅ Permanent fix: "Set Resolution to Done" added to *several* Department workflows. ❓ which workflows/spaces, whether any are still missing, and whether a "clear Resolution" rule was added on transitions out of Done.
  - ✅ Backfill automation (bulk change Resolution) built. ❓ run done, final count, rule disabled afterwards.
- **Fix, backlog (one-off):** scheduled automation rule "Dept Projects – Backfill Resolution (one-off)", scope Multiple spaces (all 4), run manually once and then disabled.
  - JQL: `project in (RGO, "Department Development Project", "Department Operation Project", "Department Planning & Architecture Project") AND statusCategory = Done AND resolution IS EMPTY`
  - Action: Edit work item fields → Resolution = Done, or Additional fields `{"fields":{"resolution":{"name":"Done"}}}`. Send notifications OFF.
  - Rollback: same rule with JQL `project in (...) AND resolution = Done AND resolved >= "2026-10-19"` and `{"fields":{"resolution":null}}`
  - Gotchas:
    - Resolved date is set to the run date, not the real done date, and it can't be backdated. Historical resolved trends in eazyBI and Created vs Resolved will spike on the run day.
    - The scheduled JQL trigger handles up to roughly 1000 work items per run. Re-run until the JQL returns 0.
    - If resolution is "not on the appropriate screen", add Resolution to the edit screen temporarily.
    - Untick "Only include work items that have changed since last execution".
    - Changing a space rule's scope to multiple spaces needs Jira admin.
    - Edits made by this rule don't trigger the Days, Average Progress or RAG rules unless those rules have "Allow other rule actions to trigger this rule" ticked.
    - Plans are NOT affected. Plans decide "completed" from the Status Category Changed Date, not Resolution. Done items drop out of a plan through Plan settings → Work in your plan → Removed work items → "Remove work marked Done more than X days" (default 30, company-managed only).
- **Fix, permanent:** in the workflow(s), add a rule on every transition INTO Done to set Resolution = Done. Add a rule on every transition OUT of Done to clear Resolution. If the 4 spaces share a workflow scheme, one fix covers all.
- **Impact if unfixed:** `resolution = Unresolved` filters, the Created vs Resolved gadget, resolved-date metrics in eazyBI, and the strikethrough on child and linked work item keys are all wrong.
- **Pattern check:** after the Department spaces, run `statusCategory = Done AND resolution IS EMPTY` across the whole site (SERDE, JSM spaces, EDA).
- **Recurred?** Yes, same gap across the Department spaces (assumed, confirm with the baseline count).

## 2026-10-20 · SERDE · Time to first response goal keyed on `status = Open`
- **Problem:** TTFR goal JQL is `status = Open` (priority sub-goals 2h/4h/8h/16h/32h), with "All remaining work items" = 8h. The goal isn't scoped to any request type.
- **Root cause:** status used in goal JQL. Goal JQL is re-matched against the work item's current values while the cycle runs, so once the work item leaves Open it stops matching and likely falls to the 8h catch-all (verify on a test work item). Status belongs in Start/Pause/Stop conditions, not goals.
- **Fix:** goal JQL on stable fields only, e.g. `"Request Type" = "Kendala Perangkat"` (or `issuetype = "Kendala Perangkat"` if 1:1). Matt's target: flat 15m, so no priority sub-rows. TTFR Stop: Entered Status: In Review by Service Desk + Comment: For Customers.
- **Pattern:** reusable rule for every JSM client: goal JQL = request type / work type / priority / customer fields; never status.
- **Recurred?** First time logged. ❓ check the TTR goal JQL in SERDE for the same pattern. ✅ 2026-11-30: TTR/TTFR/Approval goals read, request type + priority only, no `status`.

## 2026-10-21 · ❓ space · Dashboard went to Trash after its owner's account was deleted
- **Problem:** a dashboard disappeared for its users after the owner's account was deleted. ❓ which dashboard, whose account, which space it serves.
- **Root cause:** dashboard owned by a personal account that got offboarded.
- **Fix:** Matt restored it from Trash (2026-10-21). ❓ new owner assigned.
- **Pattern / prevention:** offboarding checklist before deleting any BRI Life account: transfer ownership of dashboards, saved filters (board filters too), and change automation rule actors. Same risk sits on the SERDE digest rule actor (open question 2026-10-19). Candidate reusable asset: offboarding checklist template for all clients.
- **Background (Atlassian behavior, 2026-10-19 chat):** deactivating (suspending) an account is safe; deleting it removes the filters it owns (even shared ones) and sends its dashboards to a 60-day Trash; automation rules with that actor stop working. Dashboard restore is admin-only, one by one, then reassign the owner.
- **Recurred?** First time logged.

## 2026-11-03 · SERDE · Access-request .docx form previews without the handwritten parts
- **Problem:** ✅ SERDE-7666 (corporate email access request, status Approval, approver Zaid Nuur Ahqaaf). Attachment "Formulir Permintaan Pengelolaan Hak Akses BRI Life - Pegawai (2).docx" (119 KB). Jira preview shows the form template but Nama pemohon, ID Pegawai, Jabatan, Telepon/HP and the ticks on Pendaftaran / Email & Office 365 are missing. Opened in Word after download, everything is there (handwritten). The Jira "Suggestions" panel quotes the approver saying the form appeared empty, so this blocks approvals.
- **Root cause (✅ from screenshots, mechanism inferred):**
  1. The filled-in parts are handwriting/ticks drawn on the document (Word Draw / ink, or pen on tablet), not typed text. Atlassian's preview converter renders text and tables but drops the ink layer.
  2. Checkbox ticks typed with the Wingdings symbol font: preview shows "R Perubahaan" where Word shows ☑ Perubahaan ("R" in Wingdings 2 = checked box). The converter lacks the font and prints the raw letter.
  3. Minor font substitution: header "Klausul ISO 27001:2022" wraps differently in preview.
  - NOT encryption: the "Internal" sensitivity label is a visual marking only; the preview rendered the body fine. The 2026-11-03 first guess (Purview encryption) was wrong.
- **Fix / workaround:**
  - Short term: requester exports to PDF (Word → File → Save as / Export → PDF) before attaching; ink and Wingdings are flattened into the PDF and preview correctly. Approvers download the .docx before deciding until then.
  - Form hygiene: fill by typing; use real checkbox content controls (Developer tab) instead of Wingdings letters or drawn ticks.
  - Long term (reusable asset, backlog): move the form into the JSM request form (fields: Nama, ID Pegawai, Jabatan, Jenis Permintaan, Business Application checkboxes). Key details already holds Direktorat, Divisi, Departement, Fungsi, Jabatan, Lokasi Kerja, Nama Kantor Cabang, so most of the docx duplicates fields that exist. Removes the attachment dependency and makes approvals reportable.
- **Recurred?** First time logged. Likely on every access request that uses this docx form.

## 2026-11-23 · Department spaces (DEV + 5 others) · KPI 2026 / Initiative Type wiped on Epic create → empty in Plans export
- **Problem:** export `plans_development_plan_17112026.xlsx` (Initiative → Epic, plan "Development Plan") had KPI 2026 32/101, Initiative Type 10/101. Nadia: "when we create an Epic and fill those 3 fields, some disappear after Create". Repro DEV-1116 (created by Nadia 2026-11-23 10:19:12).
- **Root cause ✅ (changelog + rule JSON):** rule **"Copy PMO, IT PM, Initiative Type, KPI & Project Sponsor from Parent when Issue Created"** (uuid 019b4418-602b-…, scope 13931–13936, edited 2025-12-22). Trigger Work item created, condition work type ≠ Initiative (10417). Action Edit: PMO COPY from parent (ADD), IT PM / Initiative Type / Project Sponsor / KPI 2026 COPY from parent (overwrite). For Epics the parent is Initiative DEV-94 "PACE DEV 2026", whose KPI and Initiative Type are empty, so the copy overwrites the user's values with empty 3 seconds after create. Category Project isn't in the rule, so it survives. "Sometimes" = depends on whether the parent has a value.
- **Blast radius ✅:** 364 Epics created since 2025-12-22 in the 6 spaces; 95 hit.
- **Fix (rule) ✅ 2026-11-23:** Matt DISABLED the rule (verified via REST). Side effect: child work items (Story, Design, Testing, Deployment) no longer inherit PMO / IT PM / Initiative Type / KPI / Project Sponsor from their Epic. If inheritance is needed: rebuild as fill-if-empty (per field If block: field is empty → Edit COPY from parent) or condition work type NOT one of Initiative, Epic. ❓ client decision.
- **Fix (data) ✅ 2026-11-23 10:30:** Claude restored via REST from Matt's Chrome (signed in as muhammad imam), `PUT /rest/api/3/issue/{key}?notifyUsers=false`, values = option ids from the automation's clearing edit (`from`), only where the field was still empty. 89 Epics, 158 values (Initiative Type, KPI 2026, Project Sponsor ×2 on DEV-734/DEV-88), 0 failures, re-read 158/158 match. Closed items accepted edits. Rollback list: `restore_wiped_fields_2026-11-23.csv` (sent to Matt, not in the vault). After: DEV Epics with Initiative Type 120/181, KPI 2026 164/181. DEV-1004 back to ANAGATA / SI.
- **Other findings in the same export (still valid):**
  - "Category" = **Category Project** `customfield_12850` (SI/BAU), not a column in the plan → never exported. Matt confirmed 2026-11-23. Fix: View settings → Fields → add it. Site has 6 other fields named "Category".
  - Plan uses **PM** `12839` / **Team Leader** `12841`; teams fill **IT PM** `13672` / **Involved Leader** `13142`. Team Leader, Methodology `12847`, Atlassian Project `14289` = 0/101 in Jira too.
  - Closed Epics (DEV-478/619/888) dropped by Plan setting "Remove work marked Done more than X days".
  - Export bug: **Application/System** `13145` cut at the first `;`. Commas survive.
  - Children of the 99 Epics (356 items) hold no KPI/Initiative values missing on the Epic, so the Initiative→Epic scope loses nothing.
  - End Date (stored field) vs End Date roll-up (computed by Plans) explained to the client in Indonesian.
- **Completeness JQL:** `project = DEV AND type = Epic AND ("KPI 2026" IS EMPTY OR "Initiative Type" IS EMPTY OR cf[12850] IS EMPTY)`
- **Pattern / reusable:** "COPY from parent" in automation overwrites with empty when the parent is empty. Every inherit-from-parent rule should be fill-if-empty. Before blaming an export, diff it against REST and read the changelog for Automation for Jira edits.
- **Recurred?** Ongoing 2025-12-22 → 2026-11-23 on every Epic create; stopped by disabling the rule.

## 2026-11-23 · SERDE (Akses dan Akun) · Auto-reject "no response 1x24 jam" fires while customer and agent are actively replying
- **Problem:** SERDE-8287 "Permohonan Reaktivasi" (reporter Nadia Zahrina Nur Rahmah, assignee Taufik Hidayat). Public thread: Taufik asked for Dept Head signature (18 Nov 09:28) → Nadia 09:53 → Taufik 13:42 → Nadia 19 Nov 09:05 → Taufik 09:48 ("kirim disini aja formnya"). Rejected by Automation for Jira at 19 Nov 10:17, only **28 minutes** after the last WfCR, with comment "ditolak secara otomatis karena tidak ada balasan dari customer dalam 1x24 jam". Status ping-pong (WfCR ↔ In Review by Access Manager) is done by the two reply rules.
- **Root cause ✅ (rule JSON + changelog):** rule "Auto-reject → No customer response 24h" (uuid 019e3e41-…) uses JQL `status = "Waiting for Customer Response" AND status changed to "Waiting for Customer Response" before -24h`. `CHANGED TO … BEFORE` is true if ANY past entry into WfCR is older than 24h. SERDE-8287 first entered WfCR 18 Nov 09:28, so at the 19 Nov 10:17 run (24h48m later) it matched even though it had re-entered WfCR 28 min earlier. Only tickets with one WfCR round behave as intended.
- **Secondary:** schedule every 12h (~10:17 / ~22:17 WIB), so a correct reject happens 24–36h after the last reply, not 24h. Calendar hours, weekends count. No project clause in the JQL.
- **Blast radius ✅ (REST scan 2026-11-23):** `project = SERDE AND status = Rejected AND comment ~ "ditolak secara otomatis"` = 380 auto-rejects since 2026-05-19. 60 had >1 WfCR round. **42 rejected < 24h after the latest WfCR** (wrongly): SERDE-2518, 2650, 2653, 2659, 2758, 3110, 3397, 3399, 3409, 3440, 3577, 3806, 4107, 4411, 4743, 4764, 4935, 5208, 5448, 6489, 6510, 6524, 6694, 6806, 7008, 7180, 7214, 7252, 7299, 7307, 7314, 7399, 7428, 7438, 7453, 7622, 7739, 7850, 7981, 8100, 8271, 8287.
- **Fix (rule, proposed, ❓ applied):** JQL → `project = SERDE AND status = "Waiting for Customer Response" AND NOT status CHANGED TO "Waiting for Customer Response" AFTER -24h`; schedule hourly. Rollback: old JQL. Optional later: SLA "Time waiting for customer" on BRI Life Calendar + SLA-breached trigger if the client means 1x24 jam kerja.
- **Fix (data):** ❓ client decision whether to reopen the 42 (or only the still-relevant recent ones). Customers saw a wrong public "ditolak" comment on each.
- **Pattern / reusable:** same family as the DEV PIR auto-close bug (same day). Any "stuck in status X for N" rule: `status = X AND NOT status CHANGED TO X AFTER -N`. Never `CHANGED TO X BEFORE -N`, never `updated <= -N`. Audit other scheduled JQL rules on the site for this.
- **Recurred?** Ongoing since 2026-05-19 (rule creation).

## 2026-11-24 · Org / JSM licensing · Removed JSM agent rejoins by himself via approved domain
- **Problem (✅ org audit log, screenshot):** user Fachreza Riyanda (brilife.co.id account).
  - 08:55: added to `jira-servicemanagement-users-brilife` (actor shown as app "Confluence", i.e. system).
  - 10:01: I Made Tri Gunawan removed him from that group (directory); Jira/Confluence sync events follow.
  - 10:58: he logs in → "Joined **Jira Service Management** on brilife.atlassian.net **through an approved domain**" → system adds him back to `jira-servicemanagement-users-brilife` (= Agent, billable).
- **Root cause (✅ mechanism from log; ❓ setting not yet seen):** Approved domain **brilife.co.id** is configured to give JSM a role that lands users in the agent default group, without admin approval. Any @brilife.co.id account that logs in gets a JSM agent seat. Removing them from the group doesn't help; they rejoin on next login.
- **Fix (proposed, ❓ applied):** admin.atlassian.com → Apps → User access settings → **Approved domains** → edit brilife.co.id → JSM role = **Customer** (employees still use the portal for free) or None, and tick **Admin approval: Required** for Jira / JSM / Confluence roles that are billable. Check the **User invites** tab too (Require admin approval). Then remove unneeded agents again.
- **Find who changed it / blast radius (ALQL):** activity with "approved domain" via autocomplete, e.g. `created >= -365d AND search = "brilife.co.id"`; count "Joined Jira Service Management … through an approved domain" events in the last 365 days (org has Guard, 365-day retention). Org audit log = admin.atlassian.com → Insights → Audit log.
- **Pattern / reusable:** add "approved domains + user invites per app" to the admin & license audit for every client. Self-join via approved domain is the #1 silent license leak.
- **Recurred?** Yes for this user (twice on 2026-11-24). ❓ how many others.

## 2026-11-25 · SERDE (Perangkat) · Automation can't comment after closing a ticket ("You do not have the permission to comment on this issue")
- **Problem (✅ rule audit log, Matt's screenshot 15:33 WIB):** rule "SERDE – Auto-close Confirmation (Perangkat)" run 14:57:20 = status "Some errors": SLA threshold breached ✓, condition ✓, Transition work item ✓, **Comment on work item ✗** ("Error adding comment to issue — You do not have the permission to comment on this issue."). Earlier runs 13:03–13:11 and the 14:04 config change show the same "Some errors". Customer got a closed ticket with no explanation.
- **Root cause ✅ (live read 2026-11-25):** workflow "SERDE: Workflow Template for Kendala Perangkat" status **Closed (id 6)** and status id 10303 have the status property `jira.permission.comment.denied = true` → nobody can comment in Closed, Automation for Jira included. Not an actor/licence problem: actor 557058:f58131cb-… sits in role `atlassian-addons-project-access` (10500), which holds ADD_COMMENTS in the SERDE permission scheme (id 13355, "Jira Service Management Permission Scheme for Project SERDE 1"). The rule ran transition first, comment second.
- **Fix ✅ 2026-11-25 15:40 WIB (REST PUT, read-back verified, all rules still ENABLED, actor unchanged):** reorder actions to **comment → transition** in "SERDE – Auto-close Confirmation (Perangkat)" (01a15840-…) and "[SERDE] Confirmation – CLEAR/CONFIRM → Closed" (01a21184-3a3d-…). Heads-up (comment in Confirmation) and PROBLEM (comment after transition to In Process) don't need a change. Property on Closed left alone (deliberate setting). Rollback: move the comment component after the transition (not recommended).
- **Data gap:** tickets already closed by the auto-close rule before the fix have no explanation comment. ❓ count/list (Automation audit log, rule 01a15840-…), ❓ whether to post a backfill comment (sends emails).
- **Not yet tested on a real ticket** after the reorder.
- **Pattern / reusable:** any JSM automation that closes/rejects and also comments → comment first. Check status properties (`jira.permission.comment.denied`, `jira.issue.editable`) in the workflow before blaming actor/permission scheme. Check query: `GET /rest/api/3/workflows/search?queryString=<name>&expand=values.transitions` → `statuses[].properties`.
- **Recurred?** First time logged in this form. ❓ the same property on status 10303 (Rejected?) vs the "Auto-reject → No customer response 24h" rule: that rule comments first, so it's fine.

## 2026-11-30 · SERDE (Jaringan) · Rolled the Perangkat Confirmation pattern out to Jaringan (pattern reuse, not an incident)
- **Request (Matt):** apply the 2026-11-25/30 Perangkat updates (Confirmation workflow, SLA numbers, automation) to Jaringan too; "samakan angkanya dengan perangkat", NOC email noc@brilife.co.id, TTR pause, edit existing rules so the rule count doesn't grow, Aplikasi and Akses dan Akun NOT touched.
- **What was done (all read back):** (1) Workflow "Kendala Jaringan": status Done removed, Confirmation (15518) added, transition Done → In Process → Confirmation, new Revisi (Confirmation → In Process), Close Ticket (Confirmation → Closed) now sets Resolution Resolved; Resolution post function moved from Done to Close Ticket. (2) SLAs 30, 48, 49, 50: goal JQL widened to `"Request Type" in ("Perangkat (SERDE)", Jaringan)`; TTFR finish + Approval start got "Entered Status: In Review by NOC" (the Jaringan equivalent of In Review by Service Desk). (3) TTR (29): pause on Confirmation, applies to all request types. (4) Rules: the 3 Confirmation rules + the auto-close rule edited (JQL / name), plus 1 new rule, [SERDE] Notif tiket baru (Jaringan) → noc. Details: [[bri-life-instance-map]] + [[bri-life-automations]].
- **Findings along the way:** (a) Jaringan TTR is priority-based 12–60h (non-Perangkat goal row), Perangkat is a flat 80h, so "same numbers" is not true for TTR; left as is, logged as an open question. (b) Jaringan history makes the new targets hard (TTFR 30m met 10%, TTR 48h 51%). (c) The workflow editor needs the target status added first; the publish dialog defaults a removed status's tickets to Rejected, change it. (d) Notes in the docs saying the JQL operator was `~` were an artifact of the browser tool's output filter; operator is `=`. (e) The Confirmation status category is Done, a shared concern for dashboards (open question).
- **Pattern / reusable:** per-request-type workflows (SERDE has 4) mean one change = 1 workflow + a JQL widen in SLA goals/rules; keep goal and rule conditions on the request type with an `in (...)` list so adding a request type later is a one-line edit. Candidate reusable asset: a "Confirmation loop" package (workflow transitions + 4 rules + SLA set) to drop on other JSM clients, built from this rule set.
- **Not tested on a real ticket yet** (workflow loop, heads-up comment, CLEAR/PROBLEM, auto-close, NOC email, SLA cycles).
- **Recurred?** Pattern applied to a second request type; Aplikasi and Akses dan Akun may follow, client decision.
