---
type: reference
status: active
updated: 2026-12-22
source: Claude Project "CREATIVE OS" → knowledge/export-specs.md (exported 2026-12-01, full text)
tags: [creative-os, export, video]
---
# Export Specs

> Vault note: verbatim from the project. In practice the Editor 1 renders used loudnorm with peaks at or below -2 dB (stricter than the -1 dB below). Folder later moved from OneDrive to `C:\Users\matth\Desktop\Matt OS\CREATIVE-OS`.

Source of truth #2. Technical and taste-free. From creative-os-system.md sections 7 and 8. Taste-dependent numbers (text size, fixed frame rate, tighter safe zones) are set in the Brand Bible.

## Video
| Setting | Value |
| --- | --- |
| Frame | 1080x1920, 9:16 |
| Codec | H.264 High profile, yuv420p |
| Color tags | BT.709 (primaries, transfer, matrix) |
| Frame rate | 60 fps fixed (Brand Bible §4). If the main clips are 30 fps, deliver at 30. Never mix rates in one video, no made-up frames |
| Quality | CRF 18, preset slow. If a tool caps the bitrate, set the cap to 60 Mbps |
| Container | .mp4 with faststart |
| Audio | AAC, 48 kHz, 192 kbps, stereo |
| Ambient-only videos | Keep natural sound; 0.2 s fade in, 0.8 s fade out |
| Voice | Clearly above music; music ducked under speech |
| Peak level | Below -1 dB, no clipping |

Reference FFmpeg output flags:
```
-c:v libx264 -profile:v high -pix_fmt yuv420p -crf 18 -preset slow \
-color_primaries bt709 -color_trc bt709 -colorspace bt709 \
-c:a aac -ar 48000 -b:a 192k -ac 2 -movflags +faststart
```

## First frame
Movement or a face in frame 1. No black, no logo, no slow fade-in. On-screen text is already visible in frame 1.

## Safe zones (conservative house rule)
Keep text and faces out of the bottom ~20%, the right ~12% and the top ~10%. The Brand Bible may tighten this.

## Photos
| Use | Size |
| --- | --- |
| Feed and carousel | 1080x1350 (4:5) |
| Story and TikTok photo | 1080x1920 (9:16) |

- JPEG quality 92, sRGB, metadata stripped (no GPS).
- One grade across every slide of a carousel.
- Profile grid check: the centre 1080x1440 of a 4:5 image.

## Covers
Exported JPEG 1080x1920. Keep anything important in the centre; the profile grid crops toward it.

## Folders (client's computer: OneDrive → Desktop\Matt OS\CREATIVE-OS)
| Folder | What goes in |
| --- | --- |
| `RAW/` | Raw, unedited footage and photos, one subfolder per video: `RAW/YYYY-MM-DD_slug/` |
| `INSPO&SOUNDEFFECT/` | Downloaded inspiration, sound effects, royalty-free music, LUTs, fonts. Inspo for one video goes in `INSPO&SOUNDEFFECT/YYYY-MM-DD_slug/`; shared assets sit at the top level |
| `FINISH_PRODUCT/` | Finished exports, grade stills, captions, one subfolder per video: `FINISH_PRODUCT/YYYY-MM-DD_slug/` |

## File naming
| Item | Pattern |
| --- | --- |
| Raw clips | `RAW/YYYY-MM-DD_slug/YYYY-MM-DD_slug_clip01.ext` |
| Raw photos | `RAW/YYYY-MM-DD_slug/YYYY-MM-DD_slug_photo01.ext` |
| Video output | `FINISH_PRODUCT/YYYY-MM-DD_slug/YYYY-MM-DD_slug_v1.mp4`, then `_v2`, `_v3` |
| Photo output | `FINISH_PRODUCT/YYYY-MM-DD_slug/YYYY-MM-DD_slug_01.jpg`, `_02.jpg` in slide order |
| Grade stills | `FINISH_PRODUCT/YYYY-MM-DD_slug/YYYY-MM-DD_slug_v1_grade-before.jpg` / `_grade-after.jpg` |
| Caption | `FINISH_PRODUCT/YYYY-MM-DD_slug/YYYY-MM-DD_slug_caption.txt` (IG + TikTok) |

Never edit originals in RAW. Work on copies; working files stay in Claude's workspace, not in CREATIVE-OS.

## Punch-cut technique (optional)
One long source clip cut into many short segments, varying the crop per segment (e.g. 100%, 115%, 130%), with optional speed changes, joined on the beat. Needs 4K source to survive the crop at 1080x1920. Crops enlarging 1080p footage more than ~1.5x get a light unsharp and fine grain.

## Audio rules
Two routes:
1. **Short reels:** natural sound and light sound design (SFX from `INSPO&SOUNDEFFECT/`). The client adds the trending song in each app at upload. Cuts may follow the beat of the planned song.
2. **Vlogs, cinematic and long pieces:** royalty-free music mixed into the file from `INSPO&SOUNDEFFECT/`.

- Never bake copyrighted music into the file.
- Never type or burn song lyrics into videos; use the app's own lyrics feature with the licensed song.
- Only royalty-free or licensed audio goes in `INSPO&SOUNDEFFECT/` for mixing. Downloaded inspo videos are for study only, never reused in an edit.

## Change log
| Date | Change | Approved by |
| --- | --- | --- |
| 2026-11-13 | File created from creative-os-system.md sections 7 + 8 | Matt (setup request) |
| 2026-11-14 | Folder structure changed to RAW / INSPO&SOUNDEFFECT / FINISH_PRODUCT; naming and audio paths updated; fixed 30 fps noted | Matt |
| 2026-12-22 | Frame rate 60 fps, 30 when the main clips are 30 (was fixed 30); bitrate cap 60 Mbps for tools that set one | Matt |
