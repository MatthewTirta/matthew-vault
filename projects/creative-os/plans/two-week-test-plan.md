---
type: plan
status: active
updated: 2026-12-22
source: Claude Project "CREATIVE OS" → plans/two-week-test-plan.md (exported 2026-12-01, full text)
tags: [creative-os, test, plan]
---
# Two-Week Test Plan (template)

> Vault note: verbatim from the project. Still a template: no start date, formats or results filled in.

From creative-os-system.md section 15.

**Goal:** build the filming habit, test formats, find the two that work best.

| Field | Value |
| --- | --- |
| Start date | — |
| End date | — |
| Fixed posting time (WIB) | — |
| Apps | Instagram Reels + TikTok (same export) |

## 1. Formats under test
| Code | Format | What it is | Based on (reference-library #) | Cost to make (low / med / high) | Type (reel / photo) |
| --- | --- | --- | --- | --- | --- |
| F1 | — | — | — | — | — |
| F2 | — | — | — | — | — |
| F3 | — | — | — | — | — |
| F4 | — | — | — | — | — |

## 2. Calendar (one format per slot, posting time constant)
| Day | Date | Format | What to film / send | Footage in RAW | Posted |
| --- | --- | --- | --- | --- | --- |
| 1 | — | — | — | [ ] | [ ] |
| 2 | — | — | — | [ ] | [ ] |
| 3 | — | — | — | [ ] | [ ] |
| 4 | — | — | — | [ ] | [ ] |
| 5 | — | — | — | [ ] | [ ] |
| 6 | — | — | — | [ ] | [ ] |
| 7 | — | — | — | [ ] | [ ] |
| 8 | — | — | — | [ ] | [ ] |
| 9 | — | — | — | [ ] | [ ] |
| 10 | — | — | — | [ ] | [ ] |
| 11 | — | — | — | [ ] | [ ] |
| 12 | — | — | — | [ ] | [ ] |
| 13 | — | — | — | [ ] | [ ] |
| 14 | — | — | — | [ ] | [ ] |

## 3. Per-run filming routine
- [ ] Start shot
- [ ] Tracking shot
- [ ] Detail shot
- [ ] POV shot
- [ ] After shot
- [ ] Activity summary screenshot
- [ ] Original files only into CREATIVE-OS/RAW/YYYY-MM-DD_slug/
- [ ] Inspo or SFX for this video (if any) into INSPO&SOUNDEFFECT/YYYY-MM-DD_slug/
- [ ] Vertical, 4K where possible, HDR off
- [ ] Long-press to lock exposure + focus; wipe the lens; roll 3–5 s before and after the action

### Recording settings — iPhone 15 Pro
**Setup 1 — daily (training, vlogs, talking): native Camera app**
| Setting (Settings → Camera) | Value |
| --- | --- |
| Formats | High Efficiency (HEVC) |
| Record Video | 4K at 60 fps |
| Record Slo-mo | 1080p at 240 fps |
| HDR Video | Off |
| Auto FPS / Low Light FPS | Off (otherwise night clips drop to 30 fps and rates mix) |
| Lock Camera | On |
| Enhanced Stabilization | Off (Action mode only when running with the phone) |
| Grid + Level | On |

**Setup 2 — race day and hero shots: Blackmagic Camera app (status: revisit after one test clip)**
| Setting | Value |
| --- | --- |
| Codec | H.265 (HEVC) |
| Color | Apple Log |
| Resolution / fps | 4K, 60 fps |
| Shutter | 1/120 |
| White balance | Locked: 5600K outdoor, ~4000K indoor |
| ISO | Lowest workable |

Log clips need Apple's official Apple Log → Rec.709 LUT (.cube) in INSPO&SOUNDEFFECT/ (client downloads it). Native ProRes Log on 15 Pro is capped at 4K 30 internally and needs an external SSD for 4K 60 (Apple Support, About Apple ProRes on iPhone).

Delivery: every video exported at a fixed 60 fps, or 30 if the main clips are 30 (Brand Bible §4) into FINISH_PRODUCT/YYYY-MM-DD_slug/.

## 4. Measurement
Client sends insights screenshots at **2 days** and **7 days** after each post. Analyst logs only what the screenshots show.

### Instagram
| Post (slug) | Format | Posted | Check (2d / 7d) | Views | Shares | Saves | Follows from post | Avg watch time | Shares + saves per 1k views |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| — | — | — | — | — | — | — | — | — | — |

### TikTok
| Post (slug) | Format | Posted | Check (2d / 7d) | Views | Avg watch time | % watched to end |
| --- | --- | --- | --- | --- | --- | --- |
| — | — | — | — | — | — | — |

## 5. Choosing winners
1. Rank formats by shares + saves per 1,000 views.
2. Then by follows gained.
3. Views alone decide nothing. One lucky post is not a pattern.
4. Top two formats become the main lanes; the rest stay as variety.
5. Low-effort volume formats (e.g. photo memes) are judged separately from reels.

| Rank | Format | Posts in sample | Shares + saves / 1k (avg, 7d) | Follows (total, 7d) | Verdict (main lane / variety / drop) |
| --- | --- | --- | --- | --- | --- |
| 1 | — | — | — | — | — |
| 2 | — | — | — | — | — |
| 3 | — | — | — | — | — |
| 4 | — | — | — | — | — |

**Volume rule:** posts should cost almost nothing to make. Posting more beats polishing one post.

## Change log
| Date | Change | Approved by |
| --- | --- | --- |
| 2026-11-13 | Template created from section 15 | Matt (setup request) |
| 2026-11-13 | Added iPhone 15 Pro recording settings (daily + race-day Log setup) to section 3 | Matt |
| 2026-11-14 | Folder paths updated to RAW / INSPO&SOUNDEFFECT / FINISH_PRODUCT | Matt |
