---
type: research
status: done
updated: 2026-12-01
date_checked: 2026-11-26
claude_project: AI Research
tags: [research, ai, scraping, tooling]
---
# Scraper evaluation: ScrapeGraphAI vs Crawl4AI vs crw (vs Firecrawl) — 26 Nov 2026

**Question:** Free, open-source scraping for Claude with layered fallback; crw hosted on Vercel?

## Verdict
crw = ADOPT (main scraper, Vercel), Crawl4AI = ADOPT (local backup for heavy SPAs), ScrapeGraphAI = SKIP. Firecrawl stays for search/Alexandria/papers (free 1k credits/mo). Deploy kit: [[matt-crw-setup-kit]]. Routing: [[skill-web-scrape-router]].

Status 1 Dec 2026: `matt-crw` project not found on Vercel yet → kit not run.

---
_Full project doc `claude/scraper-evaluation.md`, verbatim:_

Goal: free, open-source scraping for Claude with layered fallback; crw hosted on Vercel.

## Final stack (installing via `setup-scraping.ps1`)
1. Built-in WebSearch/WebFetch: search + quick reads, everywhere.
2. **crw on Vercel** (`matt-crw`, MCP `crw`): main scraper/crawler, Claude Code on both PCs.
3. **Crawl4AI local Docker** (MCP `crawl4ai`): backup for heavy SPAs, Claude Code only.
4. **Firecrawl** connector: search backup, Alexandria, papers, gov. Free plan 1k credits/mo.
- Routing rules: skill `web-scrape-router`.
- Deferred: SearXNG on Vercel for self-hosted search (likely captcha'd from datacenter IPs; test after crw is live).

## crw / fastCRW 0.49.1 — ADOPT as main scraper (tested)
Ran the official image binary (`ghcr.io/fastcrw/crw:0.49.1`, AGPL-3.0) in the cloud workspace:
- Idle RAM 21 MB. Bearer auth works (no key → 401, wrong key → 401).
- MCP `/mcp` OK, 9 tools: crw_scrape, crw_crawl, crw_check_crawl_status, crw_map, crw_extract (+status/cancel), crw_parse_file, crw_enrich. No search tool without SearXNG.
- The docs' tag 0.16.0 doesn't exist in the registry; use 0.49.x.

| Page | HTTP only | + Chrome (`CRW_RENDERER__MODE=chrome`) |
|---|---|---|
| docs.crawl4ai.com | 0.5s, 8.6k | 0.3s, 8.6k (http) |
| sport.detik.com | 1.8s, 20k | 1.5s, 20k (http) |
| GitHub repo | 403 fail | 5.8s, 27k |
| Jira pricing | 321 chars (thin) | 2.6s, 12.8k |
| Reddit r/triathlon | fail | 5.2s, 26k (Crawl4AI failed here) |
| Strava club | — | 3.8s, 25.7k but mostly cookie banner |
| Tokopedia search | fail | fail: CDP connection closed (Crawl4AI succeeded) |
| map docs site | 0.7s, 50 links | — |
- Config: `mode=chrome` still tries http first, then Chrome only when needed. `CRW_RENDERER__LIGHTPANDA__WS_URL=""` does not disable LightPanda; `mode=chrome` does.
- Vercel deploy: container = crw image + Debian `chromium`; the CMD starts Chrome on 9223, then crw. Key goes in the `CRW_AUTH__API_KEYS` sensitive env.
- The Vercel MCP connector returns 403 on project create/deploy, so deploy runs via Vercel CLI on Matt's PC.
- claude.ai custom connector: self-hosted crw only accepts a Bearer header (no OAuth, no key-in-path). Assume Claude Code only until a header-capable connector path is confirmed.

## Crawl4AI 0.9.6 — ADOPT as backup (tested)
| Page | Result |
|---|---|
| example.com / docs / GitHub | 0.7–2.8s OK |
| Jira pricing | 3.5s, 32k (best table capture) |
| Tokopedia SPA | with 4s wait + scroll: 42.6k |
| Reddit / G2 / Instagram | blocked / captcha / fail |
| Deep crawl 10 pages | 9.7s |
- 721 MB venv + Chromium. Local Docker `unclecode/crawl4ai`, MCP SSE `localhost:11235/mcp/sse` (from docs).

## ScrapeGraphAI 2.3.1 — SKIP
- Needs its own LLM (`KeyError: 'llm'`) and Playwright. Its MCP uses the paid API with a tiny one-time free tier. Redundant, since Claude is the LLM.

## Hosting / cost notes
- Vercel container runtime is beta on all plans. Hobby: 300s max, 2 GB memory. Hobby is non-commercial only, and consulting use leans commercial (Pro $20/mo).
- Brave Search dropped its free tier (Feb 2026). Firecrawl free = 1k credits/mo.
- Firecrawl self-host needs API + workers + Postgres + Redis, so it's not a Vercel fit.

## Extra context from the chat (not in the doc)
- Vercel scope: `matthewtirtas-projects`. Vercel MCP `create_project` / `create_deployment` → 403, so deploy only via Vercel CLI.
- Pull ghcr images via the ghcr token API; the cloud workspace has no Docker/PowerShell; curl to localhost Chrome needs `--noproxy '*'`.
- crw also has a Firecrawl-v2-compatible surface (`/firecrawl/v2/*`) for overlapping features only — not a full drop-in (no deep research).
- Other free search APIs (2026): Tavily 1k/mo, Serper 2.5k one-time, Brave $5/mo credit with card.
