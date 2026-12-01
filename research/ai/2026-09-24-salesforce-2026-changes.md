---
type: research
status: done
updated: 2026-12-01
date_checked: 2026-09-24
claude_project: AI Research
tags: [research, salesforce]
---
# Salesforce 2025–2026 changes — research log

**Question:** Current Salesforce naming, retirements, pricing and Indonesia facts for the `salesforce-consultant` skill.

## Verdict
Use new names (Agentforce Sales = Sales Cloud, Data 360 = Data Cloud), mention old name once for clients. Workflow Rules/Process Builder → Flow. Hyperforce Indonesia is live (Atlassian has no ID region — useful contrast). Related: [[areas/salesforce-admin-cert]] · [[work/progrez/_overview]].

---
_Full project doc `claude/salesforce-2026-changes.md`, verbatim:_

Verified 24 Sep 2026 for the new `salesforce-consultant` skill (and a light refresh of `salesforce-admin-cert`). Context: Progrez is moving into Salesforce alongside Atlassian.

## Renames (Dreamforce '25 onward; object/API names unchanged)
- Sales Cloud → Agentforce Sales · Service Cloud → Agentforce Service · Field Service → Agentforce Field Service · Revenue Cloud → Agentforce Revenue Management
- Data Cloud → Data 360 · Salesforce Platform → Agentforce 360 Platform
- Einstein 1 Editions → Agentforce 1 Editions · Einstein add-ons → Agentforce add-ons (Aug 2025) · Agent Builder → Agentforce Builder
- Headless 360 → Headless Toolkit (under AIforce, Dreamforce '26)

## Retirements and enforcement
- Workflow Rules / Process Builder: end of support 31 Dec 2025 (still run, no fixes) → Migrate to Flow
- New Connected Apps disabled from Spring '26 → External Client Apps
- Winter '27: production waves 3 Oct and 9–10 Oct 2026; SOAP login() needs "Use Any API Auth"; profile filtering; OAuth device flow restriction 30 Nov 2026

## Indonesia
- Hyperforce Indonesia live since Aug 2023 (Sales, Service, Experience, Platform, FSC); Jul 2025 added Agentforce, Data Cloud, Tableau Next/Cloud, Marketing Cloud Next local residency
- Contrast: Atlassian Cloud has no Indonesia region (Singapore is the nearest)

## Pricing
- +6% average on EE/UE Sales/Service/Field Service/Industries from 1 Aug 2025
- Agentforce add-ons from $125/user/mo; Agentforce 1 Editions from $550/user/mo (1M Flex Credits + 2.5M Data Services Credits/yr)
- Flex Credits $500 per 100k (standard action ≈ 20 credits); Conversations ≈ $2 each; one model per org

## Dreamforce '26 (Sep 2026)
- AIforce (interface layer to Claude/Slack/Teams via API/MCP/CLI), Claudeforce (open beta), Agentforce Coworker, Builder Central (beta), Koa (pilot, US only), Security Mesh + MCP Risk Scores (GA), Agentic Identity (Nov)

## Sources
- https://www.salesforceben.com/biggest-dreamforce-25-announcements-everything-in-a-nutshell/
- https://ceptes.com/blogs/salesforce-product-name-changes-announced-at-dreamforce-2025/
- https://salesforcetime.com/2025/09/19/what-workflow-rules-and-process-builder-end-of-support-means/
- https://help.salesforce.com/s/articleView?id=005228017&language=en_US&type=1
- https://www.saaskool.com/blog/salesforce-winter-27-dates-release-updates
- https://www.salesforce.com/ap/blog/indonesia-entity-hyperforce-announcement/
- https://www.salesforce.com/ap/news/press-releases/2025/07/16/salesforce-brings-local-data-residency-for-agentforce-to-indonesia/
- https://www.salesforce.com/news/stories/pricing-update-2025/
- https://aquiva.com/blog/agentforce-pricing-gets-a-long-overdue-fix-flex-credits-are-now-live
- https://help.salesforce.com/s/articleView?id=005134951&language=en_US&type=1
- https://www.salesforce.com/blog/dreamforce-2026-top-it-announcements/
- https://www.salesforceben.com/ultimate-guide-to-aiforce-salesforces-new-agentic-integration-layer/
- https://www.beri.net/article/dreamforce-2026-agent-operations-koa-pilot-claudeforce-open-beta
- https://admin.salesforce.com/blog/2026/what-the-salesforce-certified-platform-administrator-exam-update-means-for-admins
