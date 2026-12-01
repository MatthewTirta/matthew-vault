---
type: project
status: active
updated: 2026-12-01
repo: https://github.com/MatthewTirta/reel-kit
tags: [project, content, video]
---
# reel-kit — Claude as video editor

Source of truth for the kit itself is the repo `MatthewTirta/reel-kit` (private, created 18 Oct 2026). This note is the summary.

> **Superseded in part (13 Nov 2026):** the CREATIVE OS [[brand-bible]] now wins on look. Palette is "Mono + yellow" (accent #FFD23F, not red #FF2D2D), recording is 4K60 delivered at 30 fps (not 4K30), Enhanced Stabilization off, and text is TikTok Sans Medium lowercase in recent edits (not Archivo / Plus Jakarta Sans). The no-text-on-face rule still holds.

## Setup decisions (18 Oct 2026)
- Hybrid: style guide, skills, templates in the repo; render in the cloud or either PC. Rp0 budget, open-source only.
- Also edits locally with Claude Code on Windows: `Desktop\Non Work\AI Editor` (Raw / References / Done, .venv) with FFmpeg, faster-whisper, yt-dlp, Remotion, HyperFrames (Nov 2026).
- Upstream skills used as-is: Jakeschincariol/master-skills (`edit`, `virality`) and Jakeschincariol/instagram-agent-skill (13 ig-* skills). Matt's own layer stays thin.
- Footage: iPhone 15 Pro. Few clips → attach in chat. Many/big → Drive inbox https://drive.google.com/drive/folders/1WFg0OK-dehq1bXjnBQwCaJfK5SBMHlbC (set back to Restricted after each pull).
- Shooting spec: 4K30 HEVC, HDR off, Auto FPS off, Enhanced Stabilization on (Action Mode for running), vertical, start talking a beat after record, selfie at arm's length.

## Style system v1
- One palette for personal + Outpace: Aspal #0A0A0A, Arang #1E1E1E, Beton #8E8E8E, Kapur #F2F0EB, Putih #FFFFFF, accent Merah #FF2D2D (numbers + 1 keyword). Electric Lime was never an Outpace color.
- Type: Archivo condensed 900 (hooks, numbers), Plus Jakarta Sans 800 (subtitles), JetBrains Mono (series pill).
- Subtitles: lowercase, 3 (max 4) words per line, white with soft halo, numbers in red. ID / EN / mixed per video.
- **Hard rule: text never covers Matt's face (mouth and chin included).** Enforced via YuNet face detection + qc.py on final frames.
- Vibes per video: DATA (clean, data-forward), TEMPO (fast cut), RAW (vlog).
- Series title (working): "9–5 → IRONMAN". Sign-off "Outpace Yourself." Location tags city-level only, strip iPhone metadata.
- Editing refs: IG @mattli._, YouTube @noahanderson14, IG @francltn.
- Exact numbers live in reel-kit `style/tokens.json`.

## Status
- Test edit 01: "DAMN THATS GOOD". Only issue (mouth covered) became the hard rule.
- Not built yet (as of Oct 2026): COROS data card, B-roll, music bed. Bootstrap not yet run on Windows.
- EP 01 = JRF race week (19–25 Oct 2026).

## Log
- 2026-12-01: marked palette, type and shooting spec as superseded by the CREATIVE OS Brand Bible (was: red accent #FF2D2D, Archivo/Plus Jakarta Sans, 4K30 with stabilization on).
- 2026-10-18: kit set up.
