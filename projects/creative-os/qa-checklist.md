---
type: reference
status: active
updated: 2026-12-22
source: Claude Project "CREATIVE OS" → knowledge/qa-checklist.md (exported 2026-12-01, full text)
tags: [creative-os, qa, checklist]
---
# QA Checklist

Run before every handover. Any fail goes back to the Editor. From creative-os-system.md section 9.

Video: `YYYY-MM-DD_slug_vX.mp4`
Checked by / date:

## Technical
- [ ] 1080x1920, H.264 + AAC, BT.709 tags, faststart (checked with ffprobe)
- [ ] Frame rate fixed at 60 fps, or 30 if the main clips are 30 (Brand Bible §4); no mixed rates
- [ ] Bitrate not squeezed by a tool's cap (cutvideo `maxrate` 60M)
- [ ] Length within target for its format
- [ ] No black frames at start; movement or a face in frame 1
- [ ] No audio pops at cuts; no clipping (peak below -1 dB)
- [ ] No copyrighted music in the file

## Visual
- [ ] Stills checked at every cut and across the first 3 seconds
- [ ] Grade matches the Brand Bible; clips match each other
- [ ] Skin tones natural
- [ ] Footage not visibly soft after cropping (if it is, say so in the handover)
- [ ] Subject stays in frame through the whole crop

## Text
- [ ] Spelling and grammar checked (all languages used)
- [ ] Inside the safe zones
- [ ] Readable on the busiest frame behind it
- [ ] Line count and minimum size as set in the Brand Bible

## Brand
- [ ] Follows the Brand Bible; anything not covered is flagged as a decision for the client
- [ ] Nothing on the Do-not list (including rejected lines in line-bank.md)
- [ ] Run or performance data shown is real (from the client's own screenshots), never estimated
- [ ] No footage from INSPO&SOUNDEFFECT inspo videos used in the edit (study only)

## Handover
- [ ] Final file in FINISH_PRODUCT/YYYY-MM-DD_slug/ with the correct name
- [ ] Before/after grade stills saved next to it
- [ ] One-line change log written
- [ ] Caption and hashtags drafted for IG and TikTok
- [ ] Row added to the Production Log
- [ ] Originals in RAW untouched

## Photo posts (extra)
- [ ] 1080x1350 or 1080x1920, JPEG q92, sRGB
- [ ] Metadata stripped (no GPS)
- [ ] One grade across every slide
- [ ] Grid check on the centre 1080x1440

## Change log
| Date | Change | Approved by |
| --- | --- | --- |
| 2026-11-13 | File created from creative-os-system.md section 9 | Matt (setup request) |
| 2026-11-14 | Folder names updated to RAW / INSPO&SOUNDEFFECT / FINISH_PRODUCT; fixed 30 fps check | Matt |
| 2026-12-22 | Frame rate check 60 fps, 30 when the main clips are 30 (was 30); bitrate cap check added | Matt |
