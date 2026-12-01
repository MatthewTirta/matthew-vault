---
type: client
status: active
updated: 2026-12-01
claude_project: Protelindo
platform: Jira Cloud + JSM + ScriptRunner
tags: [client, protelindo]
---
# PT Protelindo — overview

> Seeded from memory. Full configs, scripts and docs come with the Protelindo export.

## Workstreams
| Workstream | Space | Status | Note |
|---|---|---|---|
| Gift Acceptance form + email automation | JSM | Build | [[gift-acceptance]] |
| License renewal reminders | Asset Tracking | Build | [[license-renewal-reminder]] |
| PBE → PBD automation | ICP + PBD | Build | [[pbe-pbd]] |
| BPI multi-stage approvals, WhatsApp service integration | — | Done earlier (ScriptRunner Groovy) | export to detail |

## Org notes
- Atlassian org uses centralized user management → group membership needs the org-level Admin API (api.atlassian.com, Organization Admin API key), not the classic Jira REST API.
