---
type: guide
status: active
updated: 2026-12-28
tags: [creative-os, claude-code, render]
---
# CREATIVE OS: render brief for Claude Code

Matt's own short-form "agency": vertical videos and photo posts for IG @matthewtirta_ and TikTok @metiutirta. One export goes to both, Matt uploads natively.

**Split of work.** The claude.ai chats (STRATEGY, Editor Prompter, etc.) are for ideas, strategy, captions and the Brand Bible. **This session renders.** Do the edit, the render, the stills check and the handover. Do not redo strategy and do not decide taste.

Precedence when things disagree: Matt's current brief > `brand-bible.md` (vault) > this file > older docs. The vault wins over the old Claude Project docs.

## 1. Start of every job
1. `git pull` in the vault first (Matt works on 2 PCs).
2. Read the brief Matt pasted. Format is at the bottom (section 12). He only writes what differs from the defaults here, so everything else = these defaults.
3. **Read `design-philosophy.md` first, every job.** It is Matt's taste, and its default recipe applies when he only says "design video". Then read only what the job needs: `brand-bible.md` section 14A for a TRI-OUT episode, sections 3 to 8 for a one-off. `qa-checklist.md` at the end. `export-specs.md` only if something below is unclear.
   **If the brief says `Style: <name>`** (or describes a vibe such as "aura", "JJ", "crazy"), read `styles/00-index.md` and that one style file before planning.
4. If the Brand Bible is empty or DRAFT on a point the edit depends on: propose 2 options and ask. Never decide taste alone.
5. Check the weekday of every date with a script (`python -c "import datetime;print(datetime.date(2026,12,8).strftime('%A'))"`). Never guess it. TRI-OUT: 1 to 6 Dec 2026 = Week 0, Week 1 started Tue 8 Dec 2026.

## 2. Paths
- Paths differ per PC. Read `CLAUDE.local.md` in this folder first (gitignored, one per PC): it holds the footage root and the local work folder. If it is missing, ask Matt for both once and create it.
- Footage root on pc-mt: `G:\My Drive\CREATIVE-OS`. Older videos are still in `C:\Users\matth\Desktop\Matt OS\CREATIVE-OS`. Every footage root has `RAW/`, `INSPO&SOUNDEFFECT/`, `FINISH_PRODUCT/`. Start Claude Code with `--add-dir` on it.
- `RAW/YYYY-MM-DD_slug/` = originals. **Never edit, move or delete anything in RAW.**
- **Local work folder:** copy the clips to `<work folder>/<slug>/` before rendering. Work files, transcripts, drafts and renders stay there, never in Drive or the vault. Copy only the final files to `FINISH_PRODUCT/`.
- `INSPO&SOUNDEFFECT/` = SFX, royalty-free music, LUTs, fonts, brand PNGs. Inspo videos there are study only, never used in an edit.
- Final output: `FINISH_PRODUCT/YYYY-MM-DD_slug/`.
- Vault (this folder) = notes and rules. Do not put footage here.

## 3. Edit flow
Brief, then check the Brand Bible and flag gaps, then **stills + contact sheet** (you cannot watch video: extract about 1 still per second or at scene changes before choosing cuts or a grade), then **plan** (structure, length, audio route, grade), then **wait for "ok"** unless the brief says RENDER NOW. Pick the tool from section 13. No speech: cut to beats and scene changes. After the render check stills at **every cut** and across the **first 3 seconds** (`-ss` before `-i`, a few stills, encode once). Then QA, deliver, log.

## 4. Hard rules
- **Video:** 1080x1920, 60 fps fixed, H.264 High yuv420p, BT.709 tags, CRF 18 preset slow, AAC 48 kHz 192k stereo, .mp4 faststart.
  `-c:v libx264 -profile:v high -pix_fmt yuv420p -crf 18 -preset slow -color_primaries bt709 -color_trc bt709 -colorspace bt709 -c:a aac -ar 48000 -b:a 192k -ac 2 -movflags +faststart`
  **Frame rate:** 60 fps when the main clips are 60. If the main clips are 30, deliver the whole video at 30 (drop frames from 60 fps clips). One rate per video, no blending, no made-up in-between frames. A 30 fps clip inside a 60 fps video will look less smooth: say so in the plan. Check every clip with ffprobe first.
  **Bitrate:** let CRF 18 decide. A tool's own bitrate cap must not go below 60 Mbps (section 13).
  If a clip is HDR (HLG / bt2020, check with ffprobe), tone-map to BT.709 before grading.
- **First frame:** movement or a face, on-screen text already visible. No black, no logo card, no slow fade-in.
- **Safe zones:** no text or faces in the bottom 20%, right 12%, top 10%. Text never covers a face (mouth and chin included).
- **Audio:** short reels = natural sound + light SFX, Matt adds the trending song in-app. Long pieces = royalty-free music mixed in. Never bake copyrighted music, never burn lyrics. Voice above music. Peak at or below -2 dB (loudnorm, stricter than the -1 dB in export-specs).
- **Numbers on screen** only from Matt's own data or screenshots (COROS via Intervals.icu, Strava). Never estimate. If a number differs from the screenshot in RAW, use the screenshot and flag it.
- **No reposts:** ideas and structures travel, other people's footage never does.
- Photos: 4:5 1080x1350 or 9:16 1080x1920, JPEG q92, sRGB, metadata stripped (no GPS), one grade per carousel.
- Say plainly when something cannot be done (file too big, no speech, footage missing).

## 5. Style defaults (Editor 1 corrections + taste test 2026-12-28)
- **The style rules in this file win over any skill's defaults** (zooms, punch-ins, caption looks, transitions, grades, loudness). Turn those off or set them to the values here.
- Text: TikTok Sans Medium, small, lowercase, white, centred, tight shadow only. No blur, no dark band behind text.
- Base = real-time cuts, no slow-mo, speed ramps or timelapse. Zoom is fine in memes; in serious videos only when Matt asks.
- **One surprise per video** is allowed without asking (one effect, giant word, freeze...). It must fit the mood of the footage; name it in the plan. A style pack named in the brief may use everything in its own file (`styles/`).
- **Giant type** only when it merges with the footage (image inside or through the letters). Otherwise text stays small.
- **Push back.** Say in the plan what you disagree with and which shots are missing. Never reuse or speed up a clip to fill a gap: ask Matt to film it and describe the shot.
- His real voice leads the mix and may run over other footage. No stiff scripted read.
- SFX with restraint. Serious videos end on OUTPACE YOURSELF (frozen, blurred, dark, small text, one line). Memes end on the punchline.
- Palette mono: Base #0B0B0B, Ink #FFFFFF, Highlight #E63B2E, Neutral #9A9A9A. No fixed accent; yellow is an option, not the default. Grade: outdoor = calm "muted film", hard training / aura = darker. Colour by default, B&W only when Matt asks.

## 6. Series: TRI-OUT with Matt (template locked in `brand-bible.md` 14A)
- Concept: a 9-5 worker's triathlon journey, nearest race = Olympic distance. **Never write "Ironman"** in episodes or captions.
- **Order:** hook first, then the intro lockup (DECIDED 2026-12-28).
- **Default style:** `styles/style-training-diary.md` when the episode has talking (untested on his footage yet, so name it in the plan). The template below wins where they differ.
- **Intro:** four words enter one by one: TRI, -OUT, WITH, MATT (DECIDED). Hard cuts of about 0.47 s per word (28 frames at 60 fps, 14 at 30) with MATT held about 0.77 s (46 frames at 60, 23 at 30) (DECIDED 2026-12-23). Always placed over a live clip, never a black card (DECIDED 2026-12-23).
  - Use the four white transparent PNGs in `INSPO&SOUNDEFFECT/brand/`, in order 1 to 4. **Never rebuild a word from a font.**
    1. `TRI-OUT_1_TRI_Rammetto_One.png`
    2. `TRI-OUT_2_OUT_Outpace_logo.png` (hyphen already in the image)
    3. `TRI-OUT_3_WITH_Permanent_Marker.png` (tilt already in the image)
    4. `TRI-OUT_4_MATT_DM_Serif_Display_Italic.png`
  - If a PNG is missing, stop and ask Matt to re-save it.
  - Size per episode from the opening footage: compact (about 475 to 615 px wide) for tight or close-up framing, large (about 710 to 810 px) when there is open space. Case stays as the assets (all UPPER).
  - Episode name under the lockup is only a **proposal** (not approved). Offer it in the plan, do not add it silently.
- **Text after the intro:** the section 5 baseline. Timestamps per cut only when the brief asks for them (e.g. `DAY 2 · 06:12 · RUN`), small, centred, off faces.
- **Ending + cover:** "Outpace yourself." (fixed). Audio is per episode, not part of the template.
- **Grade:** "punchy" per 14A (blacks to #0B0B0B, contrast up, other colours held back). **Exact values are not built yet.** On the first TRI-OUT render, show 2 grade variants as before/after stills and wait for Matt's pick.
- **Caption (2 modes, chosen per episode):** Mode 1 = 1 to 2 lowercase lines, episode tag, one real number, one 9-5 line. Mode 2 = numbered teaser line, 2 to 3 short lines with one real number, one light question. Both end "Outpace yourself." Tags: #TRIOUT (backup #TRIOUTwithMatt) + #TriathlonIndonesia #TriathlonJakarta #JakartaTriathlon #SwimBikeRun. Voice: "gw/lo", running terms in English, max 1 emoji, no "bro/sis", no corporate jargon.

## 6A. Juri selera (every video)
Before Matt sees a draft, a second Claude reviews it with `juri-selera.md` (agent `juri-selera`, or a general agent given that file). Do not tell it what you think. Revise until it passes, 4 rounds at most. A pass replaces "wait for ok" for plan and draft when Matt hands over a job without a detailed brief; posting stays his.

## 7. Deliver (every video)
In `FINISH_PRODUCT/YYYY-MM-DD_slug/`:
- `YYYY-MM-DD_slug_v1.mp4` (then `_v2`, `_v3`)
- `..._v1_grade-before.jpg` and `..._v1_grade-after.jpg`
- `..._caption.txt` with the IG and the TikTok caption + hashtags
- one-line change log in the reply
Then: QA checklist (`qa-checklist.md`), ffprobe the file against section 4, add a row to `production-log.md`, quote any newly approved style line so it can go into the Brand Bible.

## 8. Revisions
Matt sends all feedback in one message, with timecodes, "sisanya keep". Re-render only what changed and keep the earlier version. Check stills at the changed cuts.

## 9. Open conflicts: ask, do not resolve
1. Caption language (the post caption, not on-screen text): Bible says Indo-English mix, recent posts went English. Follow the brief.

Settled 2026-12-28: yellow accent, VO, night footage. See `brand-bible.md` section 15.

## 10. Writing back
- Free to write: `FINISH_PRODUCT/`, the local work folder, a new row in `production-log.md`, and corrections in `styles/`: after every revision on a styled edit, add one line under `## Koreksi Matt` in that style file. Same correction twice = update the recipe itself.
- **Never edit** `brand-bible.md`, `export-specs.md`, `content-pillars.md`, `line-bank.md`, `qa-checklist.md`, `reference-library.md` without Matt's ok. With ok: add a change-log row (date, change, approved by).
- End of a session with new decisions: ask once "Save ke vault?". On yes: update notes, commit, push.

## 11. Talking to Matt
Indo-English, casual, mobile-first. Lead with the deliverable or the question, reasoning after. No filler, no recap. Ask before any decision that changes the look or the message; otherwise propose a plan and wait for "ok". Max 2 questions at a time.

## 12. Brief format Matt pastes
```
Edit: YYYY-MM-DD_slug
Footage: RAW/YYYY-MM-DD_slug | Inspo: INSPO&SOUNDEFFECT/YYYY-MM-DD_slug
Tipe: series TRI-OUT EP.xx (template tetap) / one-off
Style: (kosong = gaya rumah) / aura / velocity / jedag-jedug / clean-cut / ... lihat styles/00-index.md
Mode: plan dulu / RENDER NOW
Goal · Hook frame 1 · Alur · Durasi · Audio · Look · Teks layar · Wajib · Jangan · Deliver
```
Revision: `Rev v1→v2 (slug)` + timecode list + "Sisanya keep. Render now."

## 13. Tools
| Job | Tool (skill) | How |
|---|---|---|
| Little or no talking | cutvideo (`video-edit`) | `--lang id` when there is speech, `--no-transcribe` when there is none |
| A lot of talking | MakeMyClip (`editor`) | Show Matt the transcript and wait for his check before cutting. Leave room to breathe between sentences. No punch-ins |
| Intro, on-screen text, stat cards | HyperFrames (`hyperframes`) | Intro uses the brand PNGs (section 6) |
| Checks and final export | ffmpeg-skill (`ffmpeg-skill`) | Export and check against section 4 |

- cutvideo writes to `edits/` in the current project by default. Point it at the local work folder instead.
- cutvideo defaults to 30 fps and caps the bitrate (about 10 Mbps at 30 fps, 20 at 60), which throws away detail. In every EDL set `"fps": 60` (30 for a 30 fps job), `"crf": 18`, `"preset": "slow"`, `"maxrate": "60M"`.
- HyperFrames: render at the same rate as the video (`--fps 60 --quality delivery`).
- cutvideo's audio can peak above -2 dB (-1.7 in a test). Bring it down in the final export with the video stream copied, not re-encoded.
- MakeMyClip: set `MAKEMYCLIP_WORKSPACE` to the job's folder in the local work folder. Its language flag is `--language`, not `--lang`.
- Whisper mishears these in Matt's Indonesian clips (corrections confirmed by Matt 2026-12-23): "temporan" = tempo run, "break session" = brick session, "auto sendiri" = lo tau sendiri. Fix them before showing a transcript or making captions.
- Tool versions and quirks per PC are in `CLAUDE.local.md`. PC 1 has an earlier setup in `Desktop\Non Work\AI Editor` (.venv, FFmpeg, faster-whisper, yt-dlp, Remotion, HyperFrames).
- Check what is installed before installing anything. Install nothing into the footage folder.

## Links
[[design-philosophy]] · [[00-index|Style packs]] · [[brand-bible]] · [[export-specs]] · [[qa-checklist]] · [[production-log]] · [[editor-prompter]] · [[reference-library]] · [[_overview]]
