---
type: workstream
status: active
updated: 2026-12-01
tags: [client, bri-life]
---
# BRI Life — DDLC Adhoc (Dept EDA)

Work type DDLC Adhoc (14905). Customers request in JSM space **OPEXDEMO** (request type 776); automation mirrors each request into software space **EDA** (relates-to link, Reporter = Automation for Jira). One shared workflow "OPEX: DDLC Adhoc Request workflow". Full config: [[bri-life-instance-map]] · rules: [[bri-life-automations]].

## Now
- Flow: Open → Initiation → Development → In Testing (needs Link File Query + Result) → User Approval (needs Link File Verification Doc) → Done / back to In Testing.
- **User Approval auto-approve**: SLA "Time to user approval" 8h → rule "Auto transition to Done if 8 hour no respond from user" (ENABLED 2026-11-23, approves + customer comment + EDA branch). Old `-40m` test rule disabled.
- Field **Reporter OPEX** (`customfield_14600`) on EDA shows who asked on the OPEX side; backfilled on 7 EDA items.
- Status sync OPEX → EDA via "Update status workflow - OPEX"; field sync via "Update related field - OPEX".

## Open
- Rule edit "Create Task from OPEX to EDA" (Reporter OPEX copy) drafted 17 Nov, ❓ saved by Matt.
- Auto-approve rule scope still OPEXDEMO only; the EDA branch needs Multiple spaces (Global admin).
- Mirror transition fails silently when a validator field hasn't synced yet (EDA-55 vs OPEXDEMO-15).
- Possible double comment at User Approval (two rules comment).
- OPEXDEMO is a [DEMO] space: will it go live as is, or a real OPEX space?
- Attachment label "Attachment (Risk Register)" looks copy-pasted.

## Log
- 2026-12-01: rewritten from the BRI Life project export. Was: "Oct 2026: description link item done, waiting on inputs from Dept EDA" (status waiting). Work resumed in Nov.
- 2026-11-23: SLA-based auto-approve enabled, old rule disabled.
- 2026-11-17: Reporter OPEX field + backfill.
- 2026-11-16: SLA "Time to user approval" saved; live config read.
- 2026-10-19: EDADEMO EDM (Scrum) / EDG (Kanban) boards split by reporter filter; Epics-not-in-backlog explained (by design).
- 2026-10-07: description link item done, waiting on Dept EDA.
