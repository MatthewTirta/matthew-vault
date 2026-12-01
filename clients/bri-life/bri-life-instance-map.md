---
type: knowledge
status: active
updated: 2026-12-01
source: Claude Project BRI Life — claude/bri-life-instance-map.md (export 2026-12-01)
tags: [client, bri-life, jira, jsm, instance-map]
---
# BRI Life — Instance Map

Source of truth for BRI Life's Jira Cloud setup. Each entry says how it was verified and when.
Legend: ✅ observed in the instance (screenshot or live read) · ⚠️ from baseline/Matt, not yet verified · ❓ unknown

## Site
- ✅ URL: brilife.atlassian.net (Jira Cloud). cloudId `ab32b16b-488d-4255-8e93-016c7402f41c`. Rovo / Agents enabled on work items (2026-10-19, screenshot)
- ⚠️ Plan: Jira Premium (from Matt, Department Projects automation work, 2026-09)
- ✅ ~600+ spaces on the site (REST project search, 2026-11-16).
- ✅ All work (issue navigator) bulk selection caps at 1000 ("Select first 1000"). This is the bulk-change cap, not the export cap. Async CSV export supports up to 10,000 work items (Atlassian KB, 2026).
- ✅ 2026-11-16: Matt's Chrome (Claude in Chrome) is signed in as **muhammad imam** (Jira admin, ADMINISTER). Anything changed from that browser is attributed to Imam. ✅ Same on 2026-11-25 (avatar "MI", extension "Browser 1", Windows; ❓ it was not confirmed to be Brave) and 2026-11-30.
- ✅ Custom field global contexts can no longer be deleted via REST ("The global context cannot be deleted", CHANGE-3019). Add a project-specific context instead.
- ⚠️ Tooling gotcha (2026-11-30): the browser JS tool's output filter blocks `?`, `&`, `=` characters, which are shown as `~` (or the text gets cut with [TRUNCATED]). A `~` in a pasted result is NOT proof of a `~` operator; check with `charCodeAt` or `.includes('=')`. (The automation rules' JQL operator is `=`, an earlier note here said `~`: wrong.)
- REST that works from the signed-in browser (`fetch` via the JS tool): `/rest/api/3/search/jql` (POST, `nextPageToken`), `/rest/api/3/issue/{key}/changelog`, `/rest/servicedeskapi/request/{key}/comment` and `/sla`, `/rest/api/3/workflows/search?...&expand=values.transitions`, cloudId from `/_edge/tenant_info`. Large outputs: aggregate in-page or stash in `window.__var` and read back.

## Apps (Marketplace) — ✅ 2026-11-30
- ✅ **eazyBI** is installed as a **Forge app**, so it does NOT show in UPM (`/rest/plugins/1.0/`). Found under Apps in the Jira sidebar. URL: `https://brilife.atlassian.net/jira/apps/4789603d-5cd0-4c7a-9bd4-dff70b99ca5f/f62f61a4-359d-49c1-ae3d-e8261f19f629`. Renders in an iframe (*.cdn.prod.atlassian-dev.net), needs ~10 s to load.
- ✅ Other installed apps (UPM, 2026-11-30): Deep Clone, Katalon, ProSolvr, Risk Management, WBS Gantt-Chart, Easy Clone, Figma, JIRA Toolkit, Primetric, Statuspage, Sum Up Reports (Bloompeak).

## eazyBI — ✅ 2026-11-30
- Account **Ticket IT Support** ("Data of ticketing IT"). 1 source: Jira, user **Indra Nurcahyo**, project SERDE ("Service Desk JSM") only. Cube "Issues". Regular import daily 08:00 (GMT+7 Jakarta). Issue change history import OFF. Closed statuses: Closed, Done, Rejected.
- Imported custom fields (before 2026-11-30): Group Involved, Severity Level; Service Management: Request Type (dimension) only.
- ✅ **2026-11-30 (Matt approved):** enabled "Import all SLA dimensions and measures" for **Time to first response, Time to approval, Time to completion, Time to resolution**, then reimported (~1 min). Time to confirmation deliberately NOT imported (customer-driven, not an agent metric). Change made from the Imam-signed-in Chrome. Rollback: Source Data → Edit → General → Service Management Custom fields → untick the 4 SLAs → Import.
- SLA measures now available per SLA: `<SLA> Issues`, `Elapsed hours`, `Completed cycles`, `- Met`, `- Breached`, `- Met %`, `- Breached %`, `- Average hours`; dimensions `<SLA> Breached`, `<SLA> State`.
- Request Type members: Akses dan Akun, Aplikasi, Jaringan, Perangkat.
- Status calculated member **Exclude Rejected** = `Aggregate(Except([Status].[Status].Members, {[Status].[Rejected]}))`.
- Report **"SLA Met % per Assignee - Perangkat"** (folder Home): rows Assignee (User level, nonempty), columns Issues created + TTFR / Approval / Completion / TTR `- Met %`, page filters Request Type = Perangkat, Status = Exclude Rejected. Cross-checked against REST (same numbers within <0.5 pt).
- Dashboard **"SLA Perangkat"** (eazyBI Dashboards tab) holds that report. Other dashboards in the account: "JSM - ISSUES", "Resolved Ticket" (untouched). 21+ other reports, incl. "Allocation Request Type", "Resolved - Unresolved".
- ❓ A Jaringan version of the report is NOT built (plan item E, not asked for in Matt's go-ahead 2026-11-30).
- ❓ Other eazyBI accounts on the site and who owns them.

## Jira dashboard "SLA Dashboard" (id 13618) — ✅ 2026-11-30
- Owner muhammad imam, shared to logged-in users. Gadgets: SLA breached (filter 17358) → SLA hampir habis ≤4 jam (filter 17357) → eazyBI "SLA MET PER ASSIGNEE - PERANGKAT". Filters + gotchas in [[bri-life-scripts]].

## Organization / admin & licensing — ✅ screenshots 2026-11-17
- Org uses the new admin model: group **`org-admins`** shows banner "This group no longer grants the organization admin role". Org admin role is now assigned per user (user profile), not via the group.
- `org-admins`: 7 members, all with Organization admin role (I Made Tri Gunawan, Kalis Linggo Rahadi, muhammad imam, Muhammad Jovi, Nadia Zahrina Nur Rahmah, Syafira Nuruzzahra Hidayat, Tsurayya Ghaisani Nur Shadrina). Tabs: Members / Agents (0) / **Apps (11)**.
- ⚠️ `org-admins` grants access to 11 apps. ❓ which roles (User/Agent = billable). ❓ whether these 7 also get access from other groups.
- ✅ **Jira Administration app** (Apps → Jira Administration, brilife.atlassian.net): 4 groups, all role **App admin** (= Jira admin, not billable):
  - `jira-administrators` — 11 members — "Group from Jira Server" (legacy, migrated)
  - `jira-admins-brilife` — **Default** — 10 members
  - `local-admin` — 0 members — "Group from Jira Server" (legacy, empty, cleanup candidate)
  - `org-admins` — 7 members
  - Up to ~28 group memberships hold Jira admin (overlap ❓). Least-privilege / ISO 27001 review candidate.
- ❓ User access admin groups (`*-user-access-admins-brilife`) — not seen yet; that role lives on the app's own page (Jira / JSM), not on Jira Administration.
- Rule (Atlassian, 2026): admin roles themselves aren't billable; only app access (Jira User, JSM Agent) is. Jira admin via the Jira Administration app is not billable for Jira; Confluence admins are billable for Confluence. User access admin: manages access for one app, doesn't get app access itself, assigned only by org admins.
- Org audit log: admin.atlassian.com → Insights → Audit log (ALQL, 365-day retention with Guard). Usage/allowances: admin.atlassian.com → Usage.

## Spaces
| Space name | Key | Type | Notes |
|---|---|---|---|
| Department Risk & Governance (Project) | RGO | company-managed ⚠️ | Boards: "Risk & Governance Task Board", "RISK & GOVERNANCE Securit…" (name truncated) |
| Department Development Project | ✅ DEV (id 13936) | ✅ company-managed software | Tracks progress at the Epic level only |
| Department Data Management Project | ✅ DMG (id 13931) | ✅ company-managed software | seen 2026-11-16 |
| Department Operation Project | ❓ | company-managed ⚠️ | ✅ seen 2026-10-19 |
| Department Planning & Architecture Project | ❓ | company-managed ⚠️ | ✅ seen 2026-10-19 |
| Manage Service Task | ❓ | ❓ | Starred by Matt |
| **Enterprise Data & Analytics** | ✅ **EDA** (id 15107) | ✅ company-managed software | ✅ LIVE space for DDLC Adhoc. Board 2896 = "EDG board (Demo)" Kanban (✅ opened 2026-11-17; was not-found 2026-11-16). Also holds Story/Sub-task/Bug/Epic work by EDA staff (EDA-78…127) |
| Enterprise Data & Analytics (demo) | ✅ EDADEMO | ✅ company-managed software | Earlier demo space (2026-10-19). Same DDLC Adhoc statuses as EDA |
| Operational Excellent Service Management [DEMO] | ✅ OPEXDEMO (id 15106, service desk id 399) | ✅ JSM (company-managed) | ✅ Customer-facing side of DDLC Adhoc; mirrors into EDA. 15 work items, all DDLC Adhoc (2026-11-17) |
| TEKNOLOGI INFORMASI JSM | ❓ | JSM | Work type "STANDART" workflow got a Rejected status (Matt, 27 Okt) |
| Data Center | ✅ DC (id 15003) | ✅ JSM | seen 2026-11-16 |
| **Service Desk JSM** | ✅ SERDE (id 14301, service desk id 201) | JSM | ✅ Same space: `project = "Service Desk JSM"` returns SERDE-* keys (2026-11-03). Workflow + SLA config seen 2026-10-20, SLAs + workflow + rules live-read 2026-11-25 and 2026-11-30, Jaringan changed 2026-11-30 (see SERDE section) |

## DDLC Adhoc (EDA + OPEXDEMO) — ✅ REST read 2026-11-16/17
- Work type **DDLC Adhoc** id `14905`, used in EDA and OPEXDEMO.
- ✅ **One shared workflow**: "OPEX: DDLC Adhoc Request workflow" (id 48ea67d7-…) mapped to 14905 in both schemes ("EDA: Software Simplified Workflow Scheme" and "Jira Service Management IT Support Workflow Scheme generated for Space OPX"). So EDA and OPEX statuses are identical by design.
- Statuses: Open[new], Initiation[new], Waiting for customer, Development, In Testing, User Approval (id 15552), Done[done], Cancelled[done], Reopened[new].
- Transitions:
  - Create → Open (validator: CREATE_ISSUES permission)
  - Initiation: Open → Initiation · Confirm: Waiting for customer → Initiation · Waiting for Customer: Initiation → Waiting for customer
  - Cancel: Open → Cancelled (condition: reporter only)
  - Development: Initiation/Reopened → Development
  - **Ready to test**: Development → In Testing. Screen. ✅ Validator Field required `customfield_14597` (Link File Query) + `customfield_14596` (Link File Result)
  - Testing Failed: In Testing → Development
  - **Testing Pass**: In Testing → User Approval. Screen. ✅ Validator Field required `customfield_14598` (Link File Verification Doc). (Client email calls this "In testing pass".)
  - **Approve**: User Approval → Done. Condition: TRANSITION_ISSUES permission. Post functions: Resolution = 10000 (Done), clear Approver (`customfield_12334`)
  - **Reject**: User Approval → In Testing. Condition: TRANSITION_ISSUES permission. Screen.
  - Reopen: Done → Reopened (clears Resolution) · Rollback: Reopened → Open
- Fields (✅): Link File Result `customfield_14596` (URL), Link File Query `customfield_14597` (URL), Link File Verification Doc `customfield_14598` (URL), Priority Tiket `customfield_14490` (select), Deskripsi Kebutuhan `customfield_14491` (textarea), User Testing `customfield_14492` (user picker), Approver `customfield_12334` (user picker), plus Divisi, Team Leader.
- ✅ **Reporter OPEX** `customfield_14600` (User Picker single, JQL `"Reporter OPEX"` / `cf[14600]`). Created by Claude (as Imam) 2026-11-17, Matt approved. Contexts: 17867 "Reporter OPEX - EDA DDLC Adhoc" (EDA + DDLC Adhoc) + undeletable global default 17866. On screen 17152 "EDA: Kanban Adhoc Issue Screen" (tab 17285). Holds the OPEX reporter of the linked item; JSM **customer** (portal-only) accounts are accepted.
- EDA screens: issue type screen scheme 14839 "EDA: Kanban Issue Type Screen Scheme" → 14905 → screen scheme 16912 "EDA: Kanban Adhoc Screen Scheme" → screen 17152 (default for create/edit/view). OPEXDEMO uses 14838 "OPEX: Jira Service Management Issue Type Screen Scheme".
- Mirrored EDA DDLC items all have Reporter = **Automation for Jira**. JSM customers can't be Reporter in a software space, hence the Reporter OPEX field.
- OPEXDEMO reporters are mixed: JSM customers (e.g. Lintang Aries Hidayat, Rizki Alhamdi, Anshari Akbar Setiadi) and licensed users (Nadia, Admiral, Imam, jeremy.arsent).
- Existing global field "Original Reporter" `customfield_13639` (user picker, global context) is NOT used for this. ❓ where it is used.
- OPEXDEMO request type **DDLC Adhoc** id 776. Portal fields: Judul Kebutuhan*, Divisi*, Priority Tiket, Deskripsi Kebutuhan, Attachment. Attachment field label is **"Attachment (Risk Register)"** with description "Unduh Template Dokumen: <link to data_management SharePoint>" (label looks copy-pasted, not DDLC-specific).
- Other OPEXDEMO request types (JSM template defaults): Emailed request, Get IT help, Onboard new employees, Report a system problem, Report broken hardware, Request a new account, Request admin access.
- ✅ OPEXDEMO SLAs: Time to resolution 36h (calendar hours), Time to first response, Time to close after resolution, **Time to user approval** (added 2026-11-16, see automations doc). Calendars available: Sample 9-5, 24/7 (Default).
- Pairing (relates to), all backfilled with Reporter OPEX 2026-11-17: OPEXDEMO-1↔EDA-1, -2↔EDA-2, -5↔EDA-5, -12↔EDA-17, -13↔EDA-18, -14↔EDA-48, -15↔EDA-55. OPEXDEMO-3,4,6–11 (Imam test items) have no EDA link.

## Enterprise Data & Analytics (EDADEMO) — ✅ screenshots 2026-10-19
- Intended design (from Matt, 2026-10-19): 2 boards on one space.
  - **EDM board (Demo)** = Scrum, for Epics + Tasks/Stories (internal planned work). Matt wants Epics visible on the board AND in the backlog.
  - **EDG board (Demo)** = Kanban, for work items mirrored from OPEXDEMO only.
- ✅ Board filters set by Matt 2026-10-19 (reporter-based): EDG `project = EDADEMO AND reporter = "Automation for Jira"`, EDM `project = EDADEMO AND (reporter != "Automation for Jira" OR reporter IS EMPTY)`. After this, the EDM backlog showed 0 items.
- ✅ Mirror mechanism: mirrored item has Reporter = **Automation for Jira** and a **"relates to"** link to the source. Rule details in [[bri-life-automations]].
- ✅ Work types: Epic, DDLC Adhoc, Story, Task, Bug, Sub-task. Epic/Story/Task/Bug/Sub-task statuses: Backlog, Selected for Development, In Progress, Done.
- ⚠️ EDM board column mapping (inferred 2026-10-19): "In Progress" (and probably "Selected for Development", "Backlog") likely unmapped on EDM.
- Sprint: "EDM Sprint 1", 14–23 Oct 2026, empty as of 2026-10-19
- Epics don't show in the Scrum backlog list (by design). See issues log 2026-10-19

## Department Projects (4 spaces: RGO, Development, Operation, Planning & Architecture)
- ⚠️ Requested by the BRI Life IT PM team. Hierarchy: Epic → children via the Parent field. No sub-tasks.
- ⚠️ Child work types: Task, Story, Deploy, Design, Bug Fixing, Security, Testing
- ⚠️ Custom fields: Start Date `customfield_10529`, End date `customfield_12837`, Progress% `customfield_12848`, RAG Progress (number) `customfield_14329`, RAG status (select G/A/R) `customfield_12232`, Average Progress `customfield_14487`
- ⚠️ Live automations: Days calc (Epics), Average Progress rollup (Epics, weekly, 3 spaces excl. Development), RAG (weekly, 10 min after Average Progress, all 4 spaces).
- ✅ RGO Task view fields: Assignee, Reporter, Due date, Start date, End Date, Team Leader, Progress %, Document URL, RAG Progress, Team (e.g. "PDP Team"), Priority, Parent
- ⚠️ Resolution is not set when work items move to Done (RGO confirmed, other 3 spaces assumed). See issues log 2026-10-19
- ❓ Whether the 4 spaces share one workflow scheme
- DEV fields used by Plans/teams (✅ 2026-11-23): Category Project `customfield_12850` (SI/BAU), PM `12839`, Team Leader `12841`, IT PM `13672`, Involved Leader `13142`, Methodology `12847`, Atlassian Project `14289`, Application/System `13145`. Initiative work type id 10417.

## SERDE (space name "Service Desk JSM")
### ✅ Request types ↔ work types ↔ workflows — REST 2026-11-30 (replaces the old "4 request types / 2 workflows" baseline)
| Request type | Request type id | Work type id | Workflow (scheme "SERDE: Service Desk Workflow Scheme", default = Aplikasi) |
|---|---|---|---|
| Akses dan Akun | 469 | 14106 | SERDE: Workflow Template for Akses dan Akun |
| Aplikasi ("Kendala Aplikasi") | 466 | 14109 | SERDE: Workflow Template for Kendala Aplikasi |
| Jaringan | 467 | 14108 | SERDE: Workflow Template for Kendala Jaringan |
| Perangkat (JQL name "Perangkat (SERDE)") | 468 | 14105 | SERDE: Workflow Template for Kendala Perangkat |
- Request Type field: `customfield_10528`. **4 separate workflows** (✅ read 2026-11-30), so a workflow change on one request type does not touch the others.
- Ticket counts 2026-11-30: Jaringan 158 total (109 excl. Rejected, ~6–17 per month, 0 open, 0 in Done), Aplikasi 4,437 (33 open, 15 in Done), Akses dan Akun 2,293 (36 open, 5 in Done), Perangkat 1,635.
- JQL for Jaringan works as `"Request Type" = Jaringan` and `"Request Type" = "Jaringan (SERDE)"` (both 158). `"Request Type" in ("Perangkat (SERDE)", Jaringan)` = 1,796 on 2026-11-30.

### ✅ Workflow "Kendala Jaringan" — CHANGED 2026-11-30 to the Perangkat Confirmation pattern (Matt approved; published from the Imam-signed-in Chrome, read back via REST `workflows/search`)
- Statuses (8): Open, In Review by NOC, In Review by NOC Lead, Waiting for Dept. Head Approval, In Process, **Confirmation (id 15518)**, Closed, Rejected. The old **Done** status (id 10001) was removed from this workflow (it is still used by Aplikasi and Akses dan Akun). No Reopened. Properties: Closed and Rejected have `jira.permission.comment.denied = true`.
- Transitions: Create → Open; Escalate to NOC (Open → In Review by NOC, restricted); Escalate to NOC Lead; NOC Request for Approval / NOC Lead Request for Approval (→ Waiting for Dept. Head Approval); Reject Ticket (→ Rejected, sets Resolution 10133); Proses Tiket (NOC / NOC Lead → In Process); Send Back to NOC and Process Ticket (from Dept. Head approval, native approval); **Done (id 9): In Process → Confirmation** (still restricted to the group "JSM - Network"; the Resolution post function was DELETED); **Close Ticket (id 10): Confirmation → Closed** (no condition; post functions: 2 × update-field, the second is the NEW **Resolution = Resolved (10133)**); **Revisi (id 13, NEW): Confirmation → In Process** (no condition, no post function).
- Effect: Jaringan now resolves only at Closed (as Perangkat), the customer confirmation loop applies, the "Auto close ticket" rule (status = Done) is no longer relevant for Jaringan.
- Migration dialog on publish defaulted Done → **Rejected**; changed to Confirmation (0 tickets were in Done anyway).
- Rollback: re-add status Done (id 10001), set transition "Done" back to In Process → Done with an update-field Resolution = Resolved, move "Close Ticket" back to Done → Closed, delete "Revisi" and the Resolution rule on Close Ticket, remove Confirmation. Then drop the Jaringan references from the SLA JQLs and rules (see below).

### ✅ Other workflows (read 2026-11-30, partial)
- Akses dan Akun: Open, In Review by Access Manager, Approval, Waiting for Customer Response, In Process, Done, Closed, Rejected. Transitions Done (In Process → Done), Rejected (In Process → Rejected), Close Tiket (Done → Closed), Reject Tiket, Proses Tiket (Approval → In Process), No Response (Waiting for Customer Response → Rejected). Different customer-wait logic (ping-pong + 24h auto-reject), so the Confirmation loop does not map 1:1. Matt chose NOT to change it (2026-11-30).
- Kendala Aplikasi: Open, In Review by SRE, In Review by DEV, Waiting for Dept. Head Approval, Closed (+ Done/Rejected; transition details not captured). ❓ full read. Matt chose NOT to change it yet (2026-11-30).

### ✅ SLA custom fields — REST 2026-11-30
| SLA | Field | SLA id |
|---|---|---|
| Time to first response | customfield_12444 | 30 |
| Time to resolution | customfield_12500 | 29 |
| Time to Close Ticket | customfield_14141 | 42 |
| Time to approval | customfield_14560 | 48 |
| Time to completion | customfield_14561 | 49 |
| Time to confirmation | customfield_14562 | 50 |
| Time to user approval | customfield_14599 | ❓ |
| Time to done | customfield_12443 | ❓ |
| Time to close after resolution | customfield_12501 | ❓ |
- ✅ JSM JQL SLA functions work here: `completed()`, `breached()`, `everBreached()`, `running()`, `remaining("4h")`. Met = `"<SLA>" = completed() AND "<SLA>" != everBreached()`.
- ✅ There is NO REST endpoint for SLA config (`/rest/servicedesk/1/servicedesk/SERDE/sla/metrics` → 404). Read it in the UI: `https://brilife.atlassian.net/jira/servicedesk/projects/SERDE/settings/sla/custom/{slaId}` expands that metric; `get_page_text` returns the goals and conditions. **`.../sla/custom/{slaId}/edit` opens that metric directly in edit mode** (used 2026-11-30). Clicking a row chevron navigates to that URL and collapses the others. Goal durations per request type can also be read from the SLA fields on sample tickets (`ongoingCycle` / `completedCycles[].goalDuration`).

### ✅ Perangkat SLA data — REST 2026-11-30
- 1,635 Perangkat work items (created 2026-02-19 → 2026-11-30): Closed 1,580 · Rejected 37 · Confirmation 18.
- First tickets carrying each SLA: TTFR/TTR 2026-02-19, Completion/Confirmation 2026-10-07, Approval 2026-10-19. Periods differ per SLA.
- Time to confirmation: 18 met vs 276 breached (customers rarely confirm within 12h). Not an agent metric.

### ✅ Jaringan SLA history (before the 2026-11-30 change) — sample of 30 latest tickets + UI
- Before 2026-11-30 Jaringan only had **TTFR (8h catch-all; 2 of 30 older tickets show 32h)** and **TTR (priority goals, see TTR below)**, plus the legacy "Time to Close Ticket" 16h on older tickets (the metric has 0 goals now). No Approval, Completion or Confirmation SLA.
- History (109 Jaringan tickets excl. Rejected, 2026-02-23 → 2026-11-24, elapsed working time): **TTFR within 30m 10%, 1h 18%, 2h 26%, 4h 33%, 8h 50%** (median 6.8h, p80 42.9h, 54 breached against 8h). **TTR within 8h 20%, 24h 31%, 48h 51%, 80h 63%** (median 44.3h, p80 289h, 40 breached against 80h). Assignees: Muhamad Novel 82, Yudi Nawawi 24, 3 unassigned.
- ⚠️ Since 2026-11-30 Jaringan TTFR is 30m by Matt's decision: expect ~90% breach on this history. Review after ~1 month of data.

### ✅ Kendala Aplikasi findings — REST 2026-11-30 (since May, excl. Rejected)
- TTFR met = 1,991 (JQL and REST agree). 1,125 tickets were resolved with no assignee. TTR Feb–Apr is distorted by the 13 May 2026 bulk close. "Time to Close Ticket" 16h is systematically breached at ~18 working hours (looks like auto-close timing).

### ✅ Work type / request type "Akses dan Akun" — seen 2026-11-03
- ✅ `project = "Service Desk JSM" AND issuetype = "Akses dan Akun"` returns ~2,080 work items (from Matt). Request Type column also shows "Akses dan Akun" (1:1 naming).
- ✅ Statuses seen in results: Rejected, Closed (both done category). Many items share Updated = May 13, 2026 10:27 AM (bulk update that day ❓ what).
- ✅ Assignees seen: Muallief Subhan, Mochamad Ikhsan. Priority mostly Medium. Due date empty.
- Oldest keys around SERDE-64 (created Feb 19, 2026), so SERDE went live ~mid Feb 2026 ⚠️.

### ✅ Access request (corporate email) — seen on SERDE-7666, 2026-11-03
- ✅ Status "Approval" with native JSM approval: "Everyone from 'Approvers' must approve" (field name "Approvers"). Approvers can be added manually.
- ✅ Key details fields: Jenis Karyawan, Direktorat, Divisi, Departement, Fungsi (Tim), Jabatan, Lokasi Kerja, Nama Kantor Cabang.
- ✅ SLAs on this item: Time to first response "within 8h" (breached), Time to resolution "within 80h".
- ✅ Requester attaches the "Formulir Permintaan Pengelolaan Hak Akses BRI Life - Pegawai" .docx (ISO 27001:2022 A.5.16, form V3). Handwritten fills don't render in Jira preview, see issues log 2026-11-03.
- ❓ queue.
- ✅ Sidebar queue "…ala Jaringan" (likely "Kendala Jaringan") had 143 items on 2026-11-03.

### ✅ Assignment and notifications (read 2026-11-25) — project level
- Default assignee = **Unassigned**; project lead Inge Mathilda. Notification scheme = **Default Notification Scheme**: "Issue Created" and "Issue Assigned" go to CurrentAssignee + Reporter + AllWatchers, so a new unassigned ticket emails no agent.
- Perangkat (40 latest tickets): 39 got their first assignee as a self-assign by Achmad Baydhowi (11), Gilang Romi Wahyudi (12) or Indra Nurcahyo (16); 33 were created by the agents themselves; 6 customer-created tickets waited 49 min – ±17 h for the first assignment.
- Permission scheme: "Jira Service Management Permission Scheme for Project SERDE 1" (id 13355). Automation for Jira sits in role `atlassian-addons-project-access` (10500), which has Add Comments (so a failed automation comment is a workflow property problem, not a permission scheme problem).
- New-ticket emails since 2026-11-25 (Perangkat → service-desk@brilife.co.id) and 2026-11-30 (Jaringan → noc@brilife.co.id): see [[bri-life-automations]].

### ✅ Request type "Perangkat (SERDE)" (seen 2026-10-20)
- Uses workflow "SERDE: Workflow Template for Kendala Perangkat".
- Support levels (from Matt 2026-10-20): **L1 = Service Desk**, **L2 = Service Desk Lead**, **L3 = Head Dev** (⚠️ assumed = Waiting for Dept. Head Approval).
- Field "Jenis Kendala Perangkat" got option "Cleansing" (Matt, 16 Nov).

### ✅ Workflow "SERDE: Workflow Template for Kendala Perangkat" (redesigned by Matt 2026-10-20; re-read via REST 2026-11-25 and 2026-11-30)
- Statuses (8, ✅ 2026-11-25): Open, In Review by Service Desk, In Review by Service Desk Lead, Waiting for Dept. Head Approval, In Process, Confirmation, Closed, Rejected. **No Reopened status, no Done status.**
- **Status properties (✅ 2026-11-25/30): Closed (id 6) and Rejected (id 10303) have `jira.permission.comment.denied = true`** — nobody (including Automation for Jira) can comment there, so rules must comment before the transition into Closed/Rejected. Same properties on Closed and Rejected in the Jaringan and Akses dan Akun workflows.
- Create → Open
- Escalate to Service Desk: Open → In Review by Service Desk (Open's only exit)
- Ser. Desk Request for Approval: In Review by Service Desk → Waiting for Dept. Head Approval
- Escalate to … Lead: In Review by Service Desk → In Review by Service Desk Lead
- Reject Ticket: In Review by Service Desk → Rejected
- Proses Tiket: In Review by Service Desk / Service Desk Lead → In Process
- Ser. Desk Lead Request for Approval: In Review by Service Desk Lead → Waiting for Dept. Head Approval
- Waiting for Dept. Head Approval: native JSM approval, approve = "Process Ticket" → In Process, decline = "Send Back to Ser. Desk" → In Review by Service Desk. ❓ approver field
- **Done: In Process → Confirmation** (✅ restricted by a group condition, i.e. agents only) · **Revisi: Confirmation → In Process** (✅ no conditions, no post functions) · **Closed: Confirmation → Closed** (✅ no conditions; post function sets Resolution 10133)
- ✅ **Status "Confirmation" = id 15518, category DONE** (green), even though the ticket is not final and Resolution is empty until Closed. Matters for dashboards/filters on `statusCategory = Done` and for JSM template rules keyed on status category (see automations doc, "reopen on customer comment"). Now shared by Perangkat and Jaringan. ❓ change to In Progress? (open question)
- Design note (2026-10-20): a new "Confirmation" status was created instead of renaming Done, because statuses are global and renaming Done would hit other spaces (Department Projects).
- ✅ 2026-11-25: customer-side loop built with rules `[SERDE] Confirmation – …` (heads-up comment on entering Confirmation; reply starting with CLEAR/CONFIRM closes; reply starting with PROBLEM returns to In Process; silence closes after the Time to confirmation SLA). Extended to Jaringan 2026-11-30. Rule details + rollback in [[bri-life-automations]]. Not yet tested on a real ticket.

### ✅ SLAs — Perangkat + Jaringan — live-read 2026-11-25 and 2026-11-30; edited 2026-11-30 (SERDE → Space settings → SLAs, session signed in as muhammad imam)
- Metrics in the space (6): Time to resolution (1 goal), Time to first response (1), **Time to Close Ticket (0 goals, legacy; purpose ❓)**, Time to approval (1), Time to completion (1), Time to confirmation (1). Counter shows "5 of 90 goals" (unchanged after the 2026-11-30 edit, because the existing goal rows were widened, not duplicated).
- Calendar: "BRI Life Calendar 2026" (❓ hours per day, holidays, timezone). Catch-all goals on the request-type-only metrics use "No target".
- **2026-11-30 change (Matt: "samakan angkanya dengan perangkat"):** the goal JQL on TTFR, Time to approval, Time to completion and Time to confirmation was changed from `"Request Type" = "Perangkat (SERDE)"` to **`"Request Type" in ("Perangkat (SERDE)", Jaringan)`**, same targets. Rollback: set the JQL of each goal back to `"Request Type" = "Perangkat (SERDE)"`.
- **Time to first response** ✅ (id 30): Start Issue Created · Pause none · Finish Comment: For Customers, Entered Status: In Review by Service Desk, Resolution: Set, **Entered Status: In Review by NOC (added 2026-11-30)**. Goals: `"Request Type" in ("Perangkat (SERDE)", Jaringan)` / All matching priorities → **30m** (Perangkat changed from 15m on 2026-11-25; rollback 15m), "All remaining work items" → 8h (Aplikasi and Akses dan Akun fall into this). Working-time calendar, so a ticket created 16:50 has its 30m run into the next working morning. Rollback of the NOC condition: remove "Entered Status: In Review by NOC" from Finish.
- **Time to approval** ✅ (id 48): Start Entered Status: In Review by Service Desk, **Entered Status: In Review by NOC (added 2026-11-30)** · Finish Entered Status: In Process, Entered Status: Rejected, Resolution: Set · Goal Perangkat + Jaringan 8h, catch-all No target. Rollback: remove the NOC start condition.
- **Time to completion** ✅ (id 49): Start Entered Status: In Process · **Pause Status: Confirmation** · Finish Entered Status: Closed · Goal Perangkat + Jaringan 24h (BRI Life Calendar 2026), catch-all No target (24/7 calendar on the catch-all row).
- **Time to confirmation** ✅ (id 50, `customfield_14562`): Start Entered Status: Confirmation · Pause none · Finish Entered Status: Closed, Entered Status: In Process · Goal Perangkat + Jaringan **12h** (changed from 16h on 2026-11-25 at Matt's request; rollback 16h), catch-all No target. 12h = 12 jam kerja on this calendar (≈1,5 hari kerja if the day is 8h).
- **Time to resolution** ✅ (id 29, re-read 2026-11-30 after the edit): Start Issue Created, Resolution: Cleared · **Pause Status: Confirmation (ADDED 2026-11-30, Matt: "iya")** · Finish Resolution: Set. Goals in order: `NOT "Request Type" = "Perangkat (SERDE)"` AND priority Critical 12h / Highest 24h / Important 36h / High 48h / all remaining priorities 60h; then "All remaining work items" 80h. So **Perangkat = flat 80h; every other request type including Jaringan = priority goals 12–60h** (not changed 2026-11-30; open question whether Jaringan should get the flat 80h). All on BRI Life Calendar 2026. Rollback of the pause: remove "Status: Confirmation" from Pause. The pause applies to all request types (harmless where Confirmation does not exist).
- ✅ Resolution timing: Perangkat and Jaringan set Resolution only at Close Ticket / Closed, so TTR runs until Closed minus the Confirmation pause. Aplikasi and Akses dan Akun still set Resolution at Done.
- **Cycle behavior (Atlassian docs, 2026-11-25; not yet tested on a real ticket):** a paused SLA resumes with its remaining time; only after an SLA has stopped and a start condition is met again does it reset into a new cycle. So: Confirmation → In Process (PROBLEM / Revisi) = Time to completion **resumes with remaining time**; Time to confirmation stops on In Process and starts a **fresh 12h cycle** at the next Confirmation. If the client wants fresh rework time: a separate "In Revision" status with its own SLA. ❓ client decision.
- SLA design rules learned (2026-10-20): goal JQL is re-matched against current values while a cycle runs, so goals use stable fields (request type, priority), never status; Start/Pause/Stop conditions are shared by all goals of one metric, so different start/stop behavior per request type needs a separate metric.
- Auto-close on silence: rule "SERDE – Auto-close Confirmation (Perangkat + Jaringan)" (see automations doc), fires on Time to confirmation breach with Status = Confirmation. It is not limited to a request type, so it follows the SLA goal rows.
- ✅ 2026-11-25 14:30 WIB: 34 Perangkat tickets were already in Confirmation when the SLA changed (SERDE-8305, 8386, 8450, 8403, 8464, 8461, 8460, 8466, 8408, 8465 had > 12 jam kerja; SERDE-8474 … 8482 at 8–9h; 16 under 8h). None got the heads-up comment.

## Still unknown
- Space keys for Department Operation / Planning & Architecture, Manage Service Task, TI JSM
- SERDE: Kendala Aplikasi workflow transitions; Akses dan Akun details; calendar details; purpose of "Time to Close Ticket" SLA (0 goals); SERDE queues
- eazyBI: other accounts, account owners/users
- OPEXDEMO: whether the "DEMO" space is what goes live or a real OPEX space will be created
- EDA: EDG board filter (is it still reporter-based?), whether EDADEMO is retired
- org-admins: roles on the 11 apps; whether the 7 admins also get access from other groups
- User access admin groups per app (Jira / JSM / Confluence)
- Workflows and screens for all other spaces
