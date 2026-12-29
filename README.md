# matthew-vault

Matt's Obsidian vault. Synced with Git (free), private repo, edited by Matt in Obsidian and by Claude.

- Rules for Claude: [CLAUDE.md](CLAUDE.md)
- Riset pakai Codex/ChatGPT: [_system/riset-ai.md](_system/riset-ai.md)
- Migration progress: [_system/migration-status.md](_system/migration-status.md)
- Export prompt for other Claude Projects: [_system/export-prompt.md](_system/export-prompt.md)

## Setup on a new Windows PC
1. Install Git for Windows and Obsidian.
2. `git clone https://github.com/MatthewTirta/matthew-vault.git` into e.g. `Documents\matthew-vault`.
3. Obsidian → Open folder as vault → pick that folder.
4. Settings → Community plugins → Turn on → Browse → install **Git** (by Vinzent) → Enable. After the first PC commits `.obsidian/`, the second PC gets the plugin from the repo and only needs "Turn on community plugins".
5. Git plugin settings: Auto commit-and-sync interval **10** min, Auto pull interval **10** min, Pull on startup **ON**.
