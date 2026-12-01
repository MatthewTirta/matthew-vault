---
type: dashboard
status: live
updated: 2026-12-01
artifact_url: https://claude.ai/artifact/CJhWCtHmrccFgVY42zRZQ1
claude_project: AI Research
tags: [dashboard, ai, claude]
---
# Matt AIOS Map

**Open:** https://claude.ai/artifact/CJhWCtHmrccFgVY42zRZQ1 (slug `5b8d216a-fe6a-49c4-b9f8-1332641665e6`)

## What it shows
- Everything Claude runs on for Matt, in 7 layers (framework: Albert Olgaard, "Turn Claude Code Into Your AI Operating System (7 Layers)").
- Summary tiles + one row per item with status pill: live / paused / suspended / to install / review / update / old.
- It's a checklist, not a dashboard: no live widgets, no agent feeds. Black & white + one red accent.

## Snapshot (audit 20 Nov 2026)
- 17 connectors live · 2 need reconnect (Strava, Intervals.icu)
- 7 custom skills + 8 plugins
- 0 / 4 scheduled tasks running
- 2 to install: voice mod, weekly review

## Data sources
- Manual audit via skill `aios-map`: ListConnectors, ListSkills + ListPlugins, list_triggers, memory_list. PC integrations only asked if something changed.

## How it's updated
- Manual: say "update my AIOS map" / "audit my setup" → skill runs, edits only changed rows + "Audited" date.

## Skill `aios-map` (verbatim)
```markdown
---
name: aios-map
description: Audit Matt's Claude setup (connectors, integrations, memory, skills, rules, scheduled tasks, mods) and refresh his AIOS Map artifact. Use for "update my AIOS map", "audit my setup", "AIOS".
---

# AIOS Map refresh

Matt's AIOS Map is an artifact: https://claude.ai/artifact/CJhWCtHmrccFgVY42zRZQ1 (slug 5b8d216a-fe6a-49c4-b9f8-1332641665e6). It is a checklist, not a dashboard. Keep it that way: no live widgets, no agent feeds.

## Audit (read-only, quick)
1. Connectors: ListConnectors. Count connected. Flag anything `needs_reconnect` or `not_connected` that his skills or scheduled tasks depend on (Intervals.icu, COROS, Strava, Google Calendar, Gmail).
2. Skills and plugins: ListSkills + ListPlugins. Flag overlaps and anything he hasn't mentioned using in a month. Never delete; mark "review".
3. Scheduled tasks: list_triggers. Report each as running / paused by choice / suspended / old. Respect his rule: no daily auto runs (token budget on Pro). Weekly is fine.
4. Memory: memory_list. Flag stale facts (numbers, handles, roles that changed) and duplicate files between account level and project level. Don't rewrite files outside the current project subtree; tell him what to fix.
5. Integrations: ask only if something changed on his PCs (pc-mt and the second PC). Otherwise carry over the last map's list.

## Update the map
- read_artifact, change only the rows that changed, update the summary tiles and the "Audited" date, republish with edit_version (small change) or publish_version (many changes).
- Status pills: live / paused / suspended / to install / review / update / old.
- Palette stays black & white + one red accent.

## Reply to Matt
Casual Indo-English, mobile-first. Max 6 lines: what changed since last audit, top 1-3 fixes with the exact click path, verdict per new item (adopt / skip / revisit). No recap.
```

## Known issues
- Not confirmed which Claude Project created this artifact; filed here because it's the "maximise Claude" audit.
- Audit is 11 days old; scraping stack (crw/Crawl4AI) not on it yet.

## Log
- 2026-12-01: note created from export.
- 2026-11-20: last audit.
