---
type: research
status: done
updated: 2026-12-01
date_checked: 2026-09-24
claude_project: AI Research
tags: [research, atlassian, jira, jsm]
---
# Atlassian 2025–2026 changes — research log

**Question:** What changed in Atlassian Cloud/DC that the `atlassian-consultant` skill must know?

## Verdict
Use Cloud terms (work item, work type, space). DC EOL 28 Mar 2029. Usage-based billing for automation steps + Rovo credits starts 3 Dec 2026. Re-run this check monthly (last: 24 Sep 2026 → overdue).

---
_Full project doc `claude/atlassian-2026-changes.md`, verbatim:_

Verified 24 Sep 2026 for the `atlassian-consultant` skill refresh. Re-run this check monthly.

## Terminology (Cloud UI)
- Issue → Work item (from Mar 2025); Issue type → Work type
- Jira Project → Space (rollout Sep–Dec 2025); service project → service space
- Workflow Conditions / Validators / Post functions → Restrict transition / Validate details / Perform actions
- Unchanged: JQL `issue`/`issuetype`/`project` (+ new `space` alias), REST endpoints, smart values `{{issue}}`/`{{project}}`, project keys
- DC UIs keep the classic terms

## Data Center end of life
- 30 Mar 2026: no new DC customer licenses · 30 Mar 2028: last expansions/renewals purchase · 28 Mar 2029: EOL
- Isolated Cloud (single-tenant) announced as coming soon

## Usage-based pricing (announced 1 Sep 2026, billed from 3 Dec 2026)
- Automation steps: Jira 150 (Free/sub) / 400 / 750 / 1,000 per user; JSM 1,250 / 3,000 / 6,500 / 9,500; overage $0.50 per 1,000 steps; failed and no-match runs count; post functions not metered
- Rovo credits: Jira/Confluence 25 / 70 / 150; collections 250 / 700 / 1,500; overage $0.01/credit
- CSM AI resolutions: $1 each
- Seat list-price increase 13 Oct 2026, ~3–10% (per-plan split varies by source)

## Platform/API
- Data residency: Singapore is the nearest region; no Indonesia region
- Connect end of support Q4 2026 (descriptors frozen Mar 2026)
- `/rest/api/3/search` → `/search/jql` (nextPageToken, no total, fields opt-in)
- ScriptRunner Cloud: Behaviours built in (Aug 2026), terminology updated (Mar 2026)

## Sources
- https://community.atlassian.com/forums/Jira-articles/More-on-the-move-from-Jira-Projects-to-Spaces/ba-p/3085938
- https://www.getint.io/blog/atlassian-terminology-logos
- https://support.atlassian.com/jira-software-cloud/docs/what-are-the-different-workflow-rule-types/
- https://support.atlassian.com/jira-service-management-cloud/docs/what-are-issues-and-requests/
- https://www.scriptrunnerhq.com/latest/product-updates/terminology-update-scriptrunner-jira-cloud
- https://www.releaseteam.com/dc-end-of-life/
- https://www.atlassian.com/blog/company-news/expanded-usage-based-pricing
- https://community.atlassian.com/forums/Jira-Cloud-Admins-articles/Automation-steps-start-billing-on-3-December-Your-allowance-what/ba-p/3285795
- https://support.atlassian.com/rovo/docs/rovo-usage-limits/
- https://www.atlassian.com/software/data-residency
- https://us.seibert.group/blog/atlassian-cloud-price-increase-2026
- https://www.atlassian.com/blog/development/announcing-connect-end-of-support-timeline-and-next-steps
- https://docs.adaptavist.com/sr4jc/latest/release-notes/breaking-changes
- https://community.atlassian.com/forums/JSM-News-Discussions-discussions/Team-26-Service-Collection-Announcements-Roundup/td-p/3233380
