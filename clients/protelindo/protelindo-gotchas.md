---
type: knowledge
status: active
updated: 2026-12-01
aliases: [Protelindo gotchas, gotchas and patterns]
tags: [client, protelindo, jira, automation, gotcha]
---
# Protelindo Jira — gotchas & reusable patterns

Source: Claude Project doc `claude/gotchas-and-patterns.md` (updated 16 Nov 2026), full content. Read before debugging. Most of these fail **silently**: rule shows Success / No actions performed, no error.

## Automation conditions & smart values
- **`{{fromStatus}}` is empty after "Re-fetch work item data".** Audit log shows "Condition not passed for: equals X" with nothing before "equals". Fix: JQL condition `status CHANGED FROM "X" TO "Y"`. If the rule can re-run on the same item, add a guard (e.g. Related work items condition "None match") instead of a time window. (ICP-286, 16 Nov 2026)
- **Blank left side in audit log** ("Condition not passed for: equals X") = the smart value resolved empty. Check the smart value, not the right side.
- **JQL field-type syntax:** `"Field Name[Type]"`, no dot. `"Field Name.[Type]"` → 0 matches, "No actions performed", no error. (IT PM/DEV Auto Close Work Item [PIR → Close])
- `{{createdIssue}}` only refers to a work item created by a Create action earlier in the same rule. For the trigger/looped item in emails use `{{issue.key}}`.
- Linked work items in a branch only expose basic fields (key, summary, status). Copy needed data onto the source item at creation time.
- Select-list fields render as raw objects; use `.value`.
- Field names with parentheses break smart values; use `{{issue.customfield_XXXXX}}`.
- Number fields render "5.0"; use `.format("#,##0")`.
- Send email action: turn **off** "Convert line breaks to HTML line breaks" for HTML templates.
- Software spaces: Work type may be missing from Work item fields condition; use a JQL condition.
- Scheduled multi-space rules auto-prefix JQL with `(project in (ID,ID)) AND`. Expected, don't remove.
- Branches inside If/Else blocks: the Oct 2026 editor didn't allow it; the current editor does (Create Database PBD has one). Verify in the editor before designing around it.
- After a transition, Re-fetch + status condition before Send email, so a failed transition doesn't resend every day.
- Scheduled JQL: use ranges / `<=`, not an exact `= startOfDay("+30d")`, so missed days and imported data still get caught (with a duplicate guard).

## Editing rules
- Public automation API: a bad payload on PUT **deleted** a live rule (6 Nov). Safe pattern: POST a DISABLED copy to validate → DELETE it → PUT.
- `jira.issue.edit` COPY ops with `sourceIssue: "trigger"` fail validation; use advanced JSON with `{{triggerIssue.…}}`.
- Scheduled rule testing: temporarily add `AND key = XXX-123` to the JQL, remove before go-live.

## Users & groups
- Centralized user management: group/user ops via **org Admin API** (`api.atlassian.com`), not `/rest/api/3/group/user`.
- Approver User Pickers are scoped by restricting the field context to a Jira group, not by hardcoding users.
- Bulk ops (hundreds of records): dry-run first, batch + rate-limit handling, failure log file, reconciliation count. Never run on prod without showing the dry-run.

## JSM
- JSM Forms: one Jira field can't be linked to two form fields (e.g. same question in two conditional branches). Use two Jira fields.
- ICP email channel is icp@pti-group.atlassian.net only; replies to notification emails do not reach Jira. Users must comment via portal.

## Billing (checked 9 Nov 2026, re-check before quoting)
- Automation steps overage billed from 3 Dec 2026, USD 0.50 per 1,000 steps. Every trigger, condition, action and branch that runs counts; loop contents per item.
- Since 5 Nov 2026, runs ending NO_ACTIONS_PERFORMED don't consume steps.
- Keep scheduled JQL narrow, put the most selective condition first. Daily reminders in ScriptRunner don't use automation steps.
- Usage: Atlassian Administration → Usage → Meters → Automation steps, or Jira Settings → System → Global automation → Usage.
- Sources: [How is your automation usage calculated](https://support.atlassian.com/jira-core-cloud/docs/how-is-my-usage-calculated/), [Usage-based pricing](https://www.atlassian.com/licensing/usage-based-pricing)

## Access
- 16 Nov 2026: Matt's Progrez account (progrezconsulting.com) shows as **inactive** on pti-group.atlassian.net, so browser tools on Matt's Chrome can't open the site. Work is done via AnyDesk on a client machine. Reactivation needs a Protelindo admin.

## Log
- 2026-12-01: created from the Claude Project doc.
