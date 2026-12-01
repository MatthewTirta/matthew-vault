---
type: reference
status: active
updated: 2026-12-01
claude_project: AI Research
artifact_url: https://claude.ai/artifact/8DYQxjRwFBttXx2UF6SJXG
tags: [ai, claude-code, tooling, runbook, windows]
---
# Graft on Windows — runbook

Markdown copy of the artifact [Graft on Windows](https://claude.ai/artifact/8DYQxjRwFBttXx2UF6SJXG) (15 Sep 2026). Why: [[2026-09-15-graft-evaluation]].

Installing the `graft` CLI on a Windows work machine, global install only — no repo wiring yet. Four steps, about fifteen minutes, most of it waiting on the Node installer.

- **Target:** pzl-2026-57r · **OS:** Windows x64 · **Package:** @nanonets/graft 0.18.0 · **Admin:** yes (Node installer only)

## 1. Install Node.js LTS — with native module tools
Graft needs Node 20 or newer. Download the **Windows Installer (.msi), 64-bit** from nodejs.org and run it.

During setup you'll hit a screen called **Tools for Native Modules**. **Tick that checkbox.** Click through the rest with defaults, then **close and reopen PowerShell** so the new PATH is picked up. Check:
```powershell
node -v
npm -v
```
Expect: v22.x.x or v24.x.x, then 10.x or 11.x. Anything below v20 means an old Node is still first on your PATH.

> **Why the checkbox matters:** Graft pulls in tree-sitter parsers for 23 languages. Every one ships a prebuilt Windows x64 binary *except* `tree-sitter-kotlin`, which compiles from source on install. Without a C++ toolchain that compile fails and takes the whole install down with `gyp ERR!` or `MSB…: Could not find Visual Studio`. The checkbox installs Python and the VS Build Tools that fix it.

## 2. Install Graft globally
Plain PowerShell is fine — **no need to Run as Administrator.** npm's global packages land in `%AppData%\npm`.
```powershell
npm install -g @nanonets/graft
graft --version
```
Expect: ~25 seconds, some yellow peer-dependency warnings (harmless), then **0.18.0**.

If it fails:
- **gyp ERR / "Could not find Visual Studio"** — Step 1 checkbox was missed. `npm install -g windows-build-tools` is deprecated; install *Visual Studio Build Tools* from Microsoft with the *Desktop development with C++* workload, then rerun.
- **ETIMEDOUT / ECONNREFUSED / 407** — corporate proxy. Ask IT for the proxy URL, then `npm config set proxy http://host:port` and the same for `https-proxy`.
- **"graft is not recognized"** — PowerShell was open before npm existed. Close, reopen, retry.

## 3. Smoke test on any repo
```powershell
cd C:\path\to\any-repo
graft build
graft ask "where does the app start"
```
Expect: a wiring line like `✓ wiring: 714 nodes, 1,222 edges` in a few seconds, then ranked results with exact file:line hits.

`graft build` costs nothing and needs no API key — pure tree-sitter parsing. It writes a `graft/` folder and adds it to `.gitignore`. Delete the folder to undo.

## 4. Later — wire it into a repo (parked)
Run inside the chosen repo:
```powershell
cd C:\path\to\your-repo
graft init --agents claude --no-global
git add .claude .mcp.json
git commit -m "chore: graft wiring"
```
**Then restart Claude Code** — the graft MCP server only loads in a fresh session.

`--no-global` keeps changes inside that repo. Without it graft also rewrites `~/.claude/settings.json` and `~/.claude.json` (hooks for every repo). Start scoped; widen later.

Committing `.claude` and `.mcp.json` makes PC 2 cheap: `npm install -g @nanonets/graft`, `git pull`, `graft build`. The graph is never synced — it rebuilds in seconds.

## Commands worth keeping
All free, no API key, sub-second, from inside a built repo.

| Command | What it gives you |
|---|---|
| `graft ask "…"` | Ranked answers with exact file:line. `--source` inlines the code. |
| `graft grep "…"` | Every occurrence, grouped by enclosing symbol. Use when `ask` would miss some. |
| `graft map` | Architecture overview — directories, hubs, hotspots. |
| `graft callers <fn>` | Who calls it. `--direction out` for callees, `-d 3` for blast radius. |
| `graft blast` | What your uncommitted changes could break. |
| `graft check` | Is the graph stale? Useful after a big `git pull`. |
| `graft viz` | Interactive graph in the browser. |
| `graft uninstall` | Removes all wiring and the cache from a repo. |

Skip `graft build --deep` for now — needs your own OpenAI/Anthropic API key, billed separately from the Claude subscription. Not worth it until a repo passes ~300 files.

Verified against @nanonets/graft 0.18.0 · https://github.com/trailhq/Graft
