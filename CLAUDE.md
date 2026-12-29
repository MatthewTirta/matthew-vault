# matthew-vault — rules for Claude

This repo is Matt's Obsidian vault and the **single source of truth** for his projects, clients and research.
Obsidian on his 2 Windows PCs auto-pulls from GitHub. His iPhone does not hold the vault; he captures notes through Claude chat, and Claude writes them here.

## Who
Matthew Tirtasaputra ("Matt" / "Tirta"), West Jakarta, WIB (UTC+7). Atlassian consultant at Progrez Consulting, founder of Outpace Run Club, triathlete, content creator. Full profile: [[me/profile]].

## Folder map
| Folder | What goes there | Claude Project that owns it |
|---|---|---|
| `00-inbox/` | Quick captures from phone, unsorted | any |
| `me/` | Profile, how Matt wants Claude to work | MATTHEW OS |
| `areas/` | Ongoing life areas: training, career, finance, gear | MATTHEW OS |
| `research/` | Research that belongs to no project, `YYYY-MM-DD-<slug>.md`, + `_index.md` | MATTHEW OS |
| `research/ai/` | AI research notes | AI Research |
| `projects/coach-tirta/` | Triathlon coaching system, dashboards, data pipelines | Coach Tirta |
| `projects/selena/` | SELENA offline AI product | SELENA |
| `projects/creative-os/` | Content system, video editing kit, IG/TikTok | CREATIVE OS |
| `projects/outpace/` | Outpace Run Club: brand facts in `_overview.md` | OUTPACE-APPAREL |
| `projects/outpace/apparel/` | Tees, varsity, FURTHR | OUTPACE-APPAREL |
| `projects/outpace/web/` | Website notes. Code is in its own repo | — |
| `projects/cuci-sepatu/` | Shoe-cleaning business | MATTHEW OS |
| `projects/lainnya/` | Small side builds (padel, mirofish) | MATTHEW OS |
| `projects/<project>/research/` | That project's research + `CARA-KERJA.md` + `tugas/` | same as the project |
| `work/progrez/` | Progrez role, Atlassian practice, Salesforce track | PROGREZ |
| `clients/<client>/` | One folder per client, `_overview.md` first | BRI Life, Protelindo, PROGREZ |
| `people/` | People in Matt's life/work, relationship context only | any |
| `archive/` | Finished or dead stuff. Move, don't delete | any |
| `_system/` | Templates, export prompt, migration status | — |

## Session protocol
1. **Start:** `git pull`. Read the `_overview.md` of the folder you're working in before answering.
2. **During:** don't write on every message. Collect what changed.
3. **End:** ask once, in one line: "Save ke vault?" On yes:
   - Update the existing note instead of creating a duplicate. Search first (`grep -ril`).
   - Set `updated:` in frontmatter to today.
   - Add a dated line under `## Log` for decisions/status changes (newest at top).
   - Commit `vault(<folder>): <what changed>` and push. If push is rejected, pull --rebase, then push.

## Writing rules
- Frontmatter on every note: `type`, `status`, `updated`, `tags` (see `_system/templates/`).
- File names kebab-case. One subject per note. Link with `[[note-name]]`.
- Write what's true now at the top; history goes in `## Log`. When a fact changes, rewrite it and log the old value ("was X").
- Language: casual Indo-English for Matt's notes. Client-facing drafts stay formal Bahasa Indonesia. Atlassian Cloud terms: work item, work type, space.
- Facts Matt decided are written plainly. Claude's suggestions he hasn't confirmed go under `## Ideas / not decided`.
- Keep notes short. Detail (scripts, JQL, Groovy) goes in its own note or a code block, not in `_overview.md`.

## Research with Codex, ChatGPT or another AI
When Matt says "suruh Codex riset X" or asks for a ChatGPT prompt, follow `_system/riset-ai.md`: write the brief in the project's `research/tugas/`, run or hand over the prompt, check the result, then save it as a note. Website tasks go in `ai-share/` of the website repo.

## Never commit
This repo is **public** (Matt's choice, 29 Dec 2026). Anyone can read what gets pushed.
- Passwords, API keys, tokens, session cookies, OAuth secrets, `.env` content. Write "stored in <place>" instead.
- Client personal data beyond names + roles (no NIK, phone numbers of individuals, salaries, customer records).
- Raw exports from client Jira sites.

## Dashboards (notes here, dashboards live elsewhere)
- [[projects/coach-tirta/dashboard-daily|Coach Tirta — Daily Dashboard]] (Claude artifact)
- [[projects/creative-os/dashboard-ig-tiktok|Matt — IG & TikTok Dashboard]] (Claude artifact)
- [[clients/bri-life/dashboard-serde-sla|SERDE · SLA dashboards]] (inside BRI Life's Jira: eazyBI "SLA Perangkat" + Jira dashboard 13618; the Claude artifact is empty)
