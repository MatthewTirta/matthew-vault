---
type: research
status: done
updated: 2026-12-01
date_checked: 2026-09-15
claude_project: AI Research
tags: [research, ai, claude-code, tooling]
---
# Graft (trailhq/Graft) — evaluation for Matt's setup

**Question:** Is Graft worth it for Claude Code / Cowork across 2 PCs?

## Verdict
Install the free tier on both PCs, skip `--deep`, skip the brain, re-evaluate if a repo passes ~300 files. Cowork/claude.ai = CLI-only or no Graft. Windows install runbook: [[2026-09-15-graft-on-windows]].

---
_Full project doc `claude/graft-evaluation.md`, verbatim:_

Researched 15 Sep 2026. Verified by actually installing and running it in the Cowork cloud sandbox, not just reading the README.

## What it is

`@nanonets/graft` v0.18.0, MIT, Node CLI. It parses your repo with tree-sitter and writes a **context graph** — a folder of linked markdown + a wiring JSON — into `graft/` at the repo root. Coding agents (Claude Code, Cursor, Codex, Gemini) then query that graph instead of grepping and opening files blind every session.

It is **code-structure memory, not project/decision memory**. It knows what calls what. It does not know why you chose Supabase.

Claimed benchmarks (their numbers, unverified by me): ~4× cheaper, ~3× faster, 46% fewer tool calls, 42% fewer tokens, 66% vs 54% on SWE-bench.

## Verified behaviour (sandbox test)

| Step | Result |
|---|---|
| `npm install -g @nanonets/graft` | 24 s, 44 packages, no errors |
| `graft build` on an 84-file TypeScript repo | **3.0 s**, no API key, $0 |
| Graph produced | 714 nodes, 1222 edges, 3.1 MB on disk |
| `graft ask "how does retry backoff work"` | instant, returned exact `file:line` + signatures for the right symbols |
| `graft init --agents claude --no-global` | wrote skill + hooks + statusline + `.mcp.json` in 1 s |

Two tiers:
- **Tier 1** — `graft build`. Deterministic tree-sitter. No LLM, no key, free, seconds.
- **Tier 2** — `graft build --deep`. LLM summaries + concept nodes. Needs *your own* OpenAI/Anthropic/OpenRouter key. This is **not** covered by a Claude subscription — separate billing.

## Three interfaces — all wrapping the same local CLI

This is the key structural fact: **Graft is always a local binary that needs the repo on disk.** The skill and the MCP server are just two front doors to that same binary.

**1. CLI** — works anywhere there's a shell + the repo checked out. This is the lowest common denominator and the only path available in Cowork.

**2. Skill** — `graft init` writes `.claude/skills/graft/SKILL.md` *into the repo*. Verified content: it's a repo-local instruction file telling the agent to prefer six `graft` CLI commands over grepping. It shells out to the binary; it carries no intelligence of its own. It is **not** an uploadable claude.ai account skill.

**3. MCP** — `graft mcp`. Verified generated `.mcp.json`:
```json
{ "mcpServers": { "graft": { "command": "graft", "args": ["mcp"] } } }
```
`command` + `args`, not a URL → **stdio transport, spawned as a local subprocess**. That means it can only be used by a client running on the same machine as the repo: Claude Code, Cursor, Codex. It **cannot** be added as a claude.ai connector (those require a remote HTTP/SSE endpoint), so claude.ai web, mobile, and Cowork cannot consume it.

Six MCP tools exposed: `graft_find_code`, `graft_file_api`, `graft_trace_calls`, `graft_find_all`, `graft_repo_map`, `graft_check_freshness`.

## Commands worth knowing

```
graft build            # free structural graph
graft build --deep     # LLM summaries (needs own API key)
graft ask "<task>"     # ranked nodes + file:line; --source inlines the code
graft grep "<regex>"   # exhaustive, grouped by symbol (ask is top-N, will miss)
graft map              # architecture overview
graft callers <symbol> # who calls it; --direction out, -d N for blast radius
graft blast            # blast radius of uncommitted changes
graft skeleton <file>  # signatures only, no bodies
graft viz              # interactive graph viewer
graft check            # CI gate: is the graph stale?
```

## What `graft init` writes (verified)

In the repo — **commit these**:
```
.claude/settings.json                  statusline + hook blocks
.claude/helpers/graft-statusline.cjs
.claude/helpers/graft-hooks.cjs
.claude/skills/graft/SKILL.md
.mcp.json                              mcpServers.graft (stdio)
```
On the machine (global, affects all repos) — suppress with `--no-global`:
```
~/.claude/helpers/graft-hooks.cjs
~/.claude/settings.json                SessionStart / UserPromptSubmit / PostToolUse / Stop
~/.claude.json                         mcpServers.graft
```

`graft/` itself is auto-added to `.gitignore`. Regenerable cache, like `node_modules`. Requires a Claude Code restart to load the MCP server.

## The "brain" feature (undocumented in README)

`graft init --brain <brainId>:<token>` links the repo to a hosted **Trail brain** at `agents.nanonets.com` — rules mined from the repo's git history ("what the team decided and why"), cached locally for 6 h and injected into agent files. Only cloud/SaaS piece, optional, and it syncs *rules*, not the graph.

## Where Matt can actually use it

| Surface | Works? | How |
|---|---|---|
| Claude Code (local) | ✅ full | skill + hooks + statusline + MCP, automatic |
| Cursor / Codex / Gemini (local) | ✅ | instruction file + stdio MCP |
| Cowork (this app) | ⚠️ manual CLI only | install + clone + `graft ask` via bash each session; no MCP/hook registration mid-session |
| claude.ai web / mobile | ❌ | stdio MCP can't be a remote connector; no repo on disk |
| Matt's linked PC from Cowork | ❌ | device exposes only file read/write, **no `device_bash`** |

## Two-PC answer

There is **nothing to sync**. The graph is a local cache and rebuilds in seconds. Per machine, once:

```bash
npm install -g @nanonets/graft
cd <repo> && graft init --agents claude
git add .claude .mcp.json && git commit -m "chore: graft wiring"
```

On PC 2: `npm install -g @nanonets/graft`, `git pull`, `graft build`, restart Claude Code. The wiring rides in git; the graph regenerates. Do **not** sync `graft/` over Drive/Dropbox — machine-local, git-ignored, and a stale graph is worse than a 3-second rebuild.

## Honest ROI for Matt's repos

Payoff scales with codebase size. Outpace website, COROS dashboard, portfolio projects are small-to-medium (tens to low hundreds of files) — Claude Code already navigates those well, so expect modest gains. Free tier costs nothing but 3 seconds, so it's worth wiring up; `--deep` is not worth paying for at this scale.

**Verdict: install the free tier on both PCs, skip `--deep`, skip the brain, re-evaluate if a repo passes ~300 files. Treat Cowork/claude.ai as CLI-only or no-Graft surfaces.**

## Sources

- https://github.com/trailhq/Graft
- https://trailhq.com/graft
- Local verification: `@nanonets/graft@0.18.0` installed, built, queried, and `graft init` run in the Cowork sandbox

## Log
- 2026-12-01: exported to vault. Note: the "no `device_bash`" row was true on 15 Sep; the device bridge can now expose `device_bash` when enabled — re-check before relying on that row.
