---
type: reference
status: active
updated: 2026-12-01
claude_project: AI Research
tags: [ai, skill, scraping]
---
# Skill: web-scrape-router (verbatim)

Saved Claude skill (`anthropic-skills:web-scrape-router`), proposed in the scraper chat on 26 Nov 2026. Edit the skill in Claude, then re-sync this copy. Context: [[2026-11-26-scraper-evaluation]] · [[matt-crw-setup-kit]].

> Layers 2–3 (crw, Crawl4AI) don't exist until `setup-scraping.ps1` is run. Until then the skill effectively routes WebSearch/WebFetch → Firecrawl.

```markdown
---
name: web-scrape-router
description: Pick the right web tool for search, scrape or crawl and fall back in order (WebSearch, crw, Crawl4AI, Firecrawl). Use for any web lookup, URL read, or site crawl.
---

# Web scrape router (Matt's layered stack)

Matt's tools, cheapest/most available first. Use a tool only if it is loaded in this session. On failure (error, empty markdown, <500 chars of real content, captcha/login wall), drop to the next layer, and say in one line which layer gave the result.

## 1. Search (no URL yet)
1. Built-in WebSearch (free, everywhere)
2. Firecrawl `firecrawl_search` (free plan 1,000 credits/mo — spend carefully)
3. Domain data: Firecrawl Alexandria, `firecrawl_research_*` for papers, `firecrawl_gov_search` for law

## 2. Read one known URL
1. Quick answer from a page → built-in WebFetch
2. Need full clean markdown / tables → `crw_scrape` (MCP `crw`, Vercel). Tested: http tier ~0.3–2s, Chrome tier ~3–6s; handles GitHub, Jira pricing, detik, Reddit.
3. crw fails (e.g. `CDP connection closed`, heavy SPA like Tokopedia) → `crawl4ai` MCP (local Docker, Claude Code only). Add wait/scroll for SPAs.
4. Still failing → Firecrawl `firecrawl_scrape`.

## 3. Many pages / whole site
1. `crw_map` to list URLs, then `crw_crawl` + `crw_check_crawl_status`
2. Fallback: Crawl4AI deep crawl (BFS)
3. Last: Firecrawl crawl

## 4. Never
- Never bypass captchas, bot protection or logins (G2/DataDome, Instagram, Strava members pages). Use a connector (Strava, Metricool, etc.) or the built-in browser with Matt's own sign-in instead.
- Don't stack an extra LLM extraction layer (e.g. ScrapeGraphAI) — Claude does the extraction.

## Where each layer exists
- claude.ai web/mobile: WebSearch, WebFetch, Firecrawl (crw only if added as a custom connector)
- Claude Code on either PC: all four layers after `setup-scraping.ps1`

Eval notes live in project doc `claude/scraper-evaluation.md`.
```
