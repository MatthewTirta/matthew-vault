# Export prompt — paste this in each Claude Project

Use once per Claude Project to move its latest notes into the vault.
Replace `<FOLDER>` using the table, then paste the whole block as a new chat **inside that project**.

| Claude Project | `<FOLDER>` |
|---|---|
| Coach Tirta | `projects/coach-tirta/` |
| SELENA | `projects/selena/` |
| CREATIVE OS | `projects/creative-os/` |
| OUTPACE-APPAREL | `projects/outpace/apparel/` |
| AI Research | `research/ai/` |
| PROGREZ | `work/progrez/` (client material → `clients/<client>/`) |
| BRI Life | `clients/bri-life/` |
| Protelindo | `clients/protelindo/` |
| MATTHEW OS | done already (migrated 2026-12-01) |

---

```
Export project ini ke Obsidian vault aku.

Vault: GitHub repo MatthewTirta/matthew-vault (private). Target folder: <FOLDER>

1. Attach repo itu (push access), clone, baca CLAUDE.md di root dan ikutin aturannya.
2. Baca isi target folder yang udah ada. Itu draft dari memory, bisa kurang lengkap atau stale.
3. Kumpulin SEMUA yang terbaru dari project ini: project instructions, semua knowledge docs, memory project ini, dan keputusan/status penting dari chat-chat di project ini (pakai search chat kalau perlu). Termasuk artifact/dashboard yang dibikin di project ini (link + fungsinya + sumber datanya).
4. Tulis ke target folder:
   - `_overview.md` = status sekarang, keputusan, open items, links (pendek).
   - Knowledge docs yang panjang (bible, spec, script, JQL, Groovy, prompt) → 1 file per doc, isi lengkap, jangan diringkas.
   - Update file yang udah ada, jangan bikin duplikat. Kalau info baru beda sama draft, yang baru menang dan catat di `## Log`.
5. JANGAN commit password, API key, token, cookie, atau data pribadi client selain nama + role.
6. Commit "export(<FOLDER>): from Claude Project <nama project>" lalu push. Update `_system/migration-status.md` (centang project ini).
7. Kasih aku list file yang dibuat/diupdate + apa aja yang kamu skip.

Kalau kamu ga bisa attach repo di sesi ini, output semua file sebagai code block markdown dengan path di atasnya, nanti aku bawa ke MATTHEW OS.
```

---

## After export: paste this into the project's instructions
So every future chat in that project reads from and saves to the vault.

```
## Vault
Notes for this project live in GitHub repo MatthewTirta/matthew-vault, folder <FOLDER>. Follow CLAUDE.md in that repo.
- Start of a session that needs context: attach the repo, pull, read <FOLDER>_overview.md.
- End of a session with new decisions/status: ask once "Save ke vault?" and on yes update the notes, commit and push.
- Old knowledge docs in this project are frozen; the vault wins if they differ.
```
