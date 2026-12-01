---
type: research
status: done
updated: 2026-12-01
date_checked: 2026-12-01
tags: [research, tools, obsidian]
---
# Notes system: Notion vs Obsidian, free multi-PC sync, Claude Code vs chat

**Question:** Semua project jadi catatan di Notion atau Obsidian? Obsidian harus free dan jalan di beberapa laptop. Lebih efisien di Claude Code atau Claude chat?

## Verdict
Obsidian + private GitHub repo (this vault) = single source of truth. 2 Windows PCs sync via the Git plugin. iPhone doesn't hold the vault, Matt captures through Claude chat and Claude writes to the repo. Notion Life OS gets archived.

## Findings
- ✅ Obsidian app is free incl. work use. Official Sync is $4/mo (annual) or $5/mo.
- ✅ Notion Free, solo: up to 5,000 blocks, then no new content. 5 MB per upload. (Some blogs say unlimited for solo; Notion's own help page says 5,000.)
- ✅ Obsidian Git plugin on mobile is "highly unstable" per its own README → don't sync the vault to iPhone.
- ⚠️ Syncthing needs both devices online at once → bad fit since Matt can't always reach both PCs.
- ✅ Claude Projects' GitHub knowledge sync is on-demand ("Sync now"), no auto-sync → so Claude writes to the repo directly instead of copying from project knowledge.
- Claude Code: best for building and bulk-maintaining the vault. Claude chat: daily thinking, research, phone capture. Both work on the same repo.

## What would change this verdict
- Wanting to browse/edit notes in the Obsidian app on iPhone → Obsidian Sync ($4/mo).
- Claude Projects getting auto-sync from GitHub → could use project knowledge as a read mirror.

## Sources
- [Obsidian Pricing](https://obsidian.md/pricing)
- [Notion – Understanding block usage](https://www.notion.com/help/understanding-block-usage)
- [Vinzent03/obsidian-git README](https://github.com/Vinzent03/obsidian-git)
- [Use the GitHub integration – Claude Help Center](https://support.claude.com/en/articles/10167454-use-the-github-integration)
- [Auto-sync Projects GitHub connector via webhook #180](https://github.com/anthropics/claude-ai-mcp/issues/180)
