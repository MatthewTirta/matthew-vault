---
type: project
status: active
updated: 2026-12-28
claude_project: Coach Tirta
tags: [project, training, triathlon]
---
# Coach Tirta

## What it is
Matt's AI triathlon coach in the claude.ai Project "Coach Tirta". Evidence-based, built for a time-crunched age-grouper. Priority: [[guardrails]] (G1–G12) > [[coach-tirta-bible]] > research M1–M15. Instructions: [[project-instructions]].

## Current status
- **Races:** Bintan Olympic, ~Oct 2027 = main goal. Belitung Olympic, ~Apr 2027 = first one, target <3:20. Not registered yet.
- **Docs:** bible v1.5 (28 Dec, M10–M15 in, front page "Baca ini aja") · guardrails v1.4 · profile v1.2 · research M1–M15.
- **Now:** [[plans/2026-12-22-block-january]], 22 Dec – 31 Jan, 45 events in Intervals. 100 km ride Sat 9 Jan, CSS Thu 14 Jan, run TT Tue 19 Jan.
- **Data (28 Dec):** CTL ~22 (flat since mid-Nov); weeks 23 Nov → 27 Dec = 3.2 / 4.8 / 6.6 / 3.3 / ~2.0 h (deload week, 3.7 h planned). No strength recorded since 15 Dec, no swim since 16 Dec. Main sleep 21–28 Dec avg ~7.7 h.
- **Rework:** feedback, conflicts and open questions are in [[notes-for-rework]].
- **Recap:** scheduled task "Coach Tirta rekap bulanan", 1st of each month 06:35 WIB. Weekly check = `review:`.

## Decisions
- Triathlon-based, but not only triathlon (21 Dec); for Matt first. Start conservative; add volume only when Matt says he can and the data agrees.
- Plans are monthly (block of 3 loading weeks + 1 deload), pushed at once; missed sessions stay missed; monthly recap on the 1st (21 Dec). Weeks still Mon–Sun, Monday always rest. Sunday = Outpace long run (or organiser day).
- Load rises month to month: +10–15% loading-week hours if the monthly gate passes (bible R-VOL-08). Was: weekly band 4.5–5.5 h.
- G5 = red flags only: illness/chest/fever → no training; sleep <5 h or 2 nights <6 h → hard becomes easy. RHR/HRV read monthly, not daily (21 Dec). Was: RHR ≥53 / HRV below normal / sleep <6 h changed the day.
- Weekly quality from Build 1 goes to whichever leg the data says is weakest.
- Strength: rotate STR-A/B/C + MOB-10 for variety; one weekly flex slot for basketball/bouldering/padel (counts as load).
- Uphill treadmill (SWAP idea) for easy runs and later threshold.
- Swim: pool daily possible; open water rare (jet skis), so OW practice is planned, not routine.
- Knee: physio cleared. Matt chose the pain-monitoring model (see [[guardrails]] G2 / bible R-INJ). No routine knee score after sessions (2 Dec): score only when the knee gives a signal, no report = green.
- Swim CSS 2:22/100 m (test 2 Dec, provisional ±3–4 s). Retest week of 11 Jan with full 8–10 min rest and an even-paced 400.
- No power meter and no plan to buy one. Bike: Camp SR3D.
- Trainer: Matt has one (28 Dec). Type not recorded.
- 100 km easy ride on 9 Jan 2027. No B-race in Feb.
- 2027 running: plans to join Maybank Marathon once registration opens, maybe JRF. Not checked against the Belitung dates.
- Chat replies: explain rule codes in plain language, not bare G/R codes (2 Dec).

## Open items
- [ ] Calendar follow-ups from bible v1.5, each needs Matt's ok: heavier first lift after 4 logged gym sessions and 9 Jan.
- [ ] Pick a place for ≥5 supervised sea swims from March (decide by end of February).
- [ ] Note the current tyre model.
- [ ] Register Belitung A1.
- [ ] Pick a B-race (sprint/aquathlon 4–8 weeks before A1).
- [ ] Record the trainer type.
- [ ] Replace bible and guardrails in the Claude Project "Coach Tirta" with bible v1.5 and guardrails v1.4 (old copies still there).
- [ ] February calendar after the 1 Feb recap.
- [ ] Set Intervals swim threshold pace to 2:22/100 m (0.704 m/s); it is still 2:00/100 m.
- [ ] G1 number still TODO in guardrails.
- [ ] Profile TODOs: bedtime, double-session days.
- [ ] Check whether Outpace runs are missing from Intervals (20 Dec recorded 0.4 km, 27 Dec nothing).
- [ ] Artifact dashboard still says 4.5–5.5 h band and "loop mingguan".
- [ ] Pick one dashboard (artifact, Vercel app, Pace Lab).
- [ ] RUN-VT1: session was run 9 Dec, but the "comfortable" stage HR was never reported.
- [ ] Optional: add `month:` trigger to the project instructions.
- [ ] BIK-FIT: saddle height check (R-INJ-05).
- [ ] Belitung athlete guide: wetsuit rule, water temp.

## Docs (full text)
- [[project-instructions]] · [[guardrails]] · [[athlete-profile]] · [[coach-tirta-bible]] · [[research-brief]] · [[bible-spec]]
- Research: [[research/research-m1-multisport-fundamentals|M1]] · [[research/research-m2-strength|M2]] · [[research/research-m3-swim|M3]] · [[research/research-m4-bike|M4]] · [[research/research-m5-run|M5]] · [[research/research-m6-fuel-hydration-heat|M6]] · [[research/research-m7-injury-knee-recovery|M7]] · [[research/research-m8-per-distance-synthesis|M8]] · [[research/research-m9-swap-monthly-progression|M9]] · [[research/research-m10-strength-moves|M10]] · [[research/research-m11-swim-sessions|M11]] · [[research/research-m12-run-sessions|M12]] · [[research/research-m13-bike-sessions|M13]] · [[research/research-m14-efficient-week|M14]] · [[research/research-m15-swarm-audit|M15]]

## Pieces
- Nyuruh AI riset: [[projects/coach-tirta/research/CARA-KERJA|cara kerja]]
- Prompts for the next steps: [[projects/coach-tirta/prompts/01-riset|1 research]] · [[projects/coach-tirta/prompts/02-update-bible|2 bible update]] · [[projects/coach-tirta/prompts/03-session-harian|3 daily session]] · [[projects/coach-tirta/prompts/04-duet-channel|4 Duet channel]]
- [[dashboard-coach]]: new dashboard (trial), design in [[dashboard-philosophy]]
- [[dashboard-daily]]: daily dashboard artifact
- [[dashboard-vercel]]: coach-tirta.vercel.app
- [[pace-lab]]: COROS → Supabase archive + Pace Lab
- [[intervals-icu-connector]]: custom Intervals.icu MCP
- Training facts and gear: [[areas/training]]

## Log
- 2026-12-28: bible v1.5 after Matt's "Ok semua" on the 15 M15 changes: never miss twice, written backups Thu–Sun, Sunday 3-sign check, monthly 20-min test at HR 155, long run = number one, heavier first lift after a gate, race by feel (was ~87–94% HRmax), swim 2 × 1.3–1.6 km (was 2.0–2.5). Guardrails and calendar untouched.
- 2026-12-28: research M15 (5-agent audit of M1–M14 + Matt's December pattern + Bintan 2026 results). Skeleton of the bible holds; consistency is the limiter; the run separates finishers at Bintan. Bible not changed yet.
- 2026-12-28: 9 January-block gym sessions in Intervals rewritten to the v1.4 menus (Matt's ok). Same days and count. 29 Dec = 20-min STR-B, 6 Jan STR-C → STR-D, 26 Jan STR-C → STR-A (block 1 = A + B). Dashboard tidied.
- 2026-12-28: bible v1.4 written after Matt's "Ok semua" on 15 changes: four week sizes, 12 km hold to Belitung, 35-min hard runs, 45-min bike sets, calves in every leg session, 50 m swim drills, Belitung budget 3:12–3:23 (was 3:00–3:15), draft rule per race. Guardrails and calendar untouched. February proposal: Sunday slot 70–95 min (was 45).
- 2026-12-28: bible v1.3 (Matt): all knee rules removed, easy run cap 155 (was 150). January events and the new dashboard use 155. Guardrails v1.4: right-knee part of G2 removed too; monthly recap prompt no longer checks it. The copies in the Claude Project are still the old versions.
- 2026-12-28: new dashboard built on live connectors, on trial: [[dashboard-coach]]. Matt: Bintan Triathlon is the A goal, Belitung target sub 3:20/3:15, G1 hard cap 2/week, has an indoor trainer. February proposal: [[plans/2027-02-proposal]]. 3 Jan long run lowered to 5.6 km (was 6.8); later that day Matt set it to 7 km, see [[plans/2026-12-22-block-january]].
- 2026-12-28: rework started. Taste test sent: [Tes selera Coach Tirta](https://claude.ai/artifact/CWxcyhyn4wmfY2QQ8jBPa6), waiting for answers. Baseline to replace: [[dashboard-vercel]] (Matt, 28 Dec).
- 2026-12-28: re-export from the Claude Project. New: [[notes-for-rework]], [[dashboard-vercel]]. Week 22–27 Dec logged (~2.0 of 3.7 h; Wed swim, both strength sessions and Outpace not done or not recorded; unplanned hard run 24 Dec, avg HR 182). Fixed: RUN-VT1 was "not done", but it ran 9 Dec with no result reported. "Triathlon only" → "triathlon-based". Closed: dashboard sync v2 (done 13 Dec), vault block in instructions, public dashboard (private since 13 Dec). Bible, guardrails and M9 match the project; no numbers changed.
- 2026-12-22: dashboard synced to guardrails v1.3 / bible v1.2: readiness now G5 red flags only (sleep <5 h or 2 nights <6 h → EASY; was RHR ≥53 / HRV low / sleep <6 h / soreness flags with GO-EASY-REST), sleep-average warning at 6.5 h (R-VOL-08, was 7 h), "Loop bulanan" card, M9 added to research progress. Week 1 sessions moved (see block note).
- 2026-12-21: switched to monthly planning (Matt). Guardrails v1.3 (G4 monthly progression, G5 red flags only), bible v1.2 (R-VOL-08/09, R-INT-09/10/11, R-RUN-10, R-STR-10/11; deload moved to 21–27 Dec holiday week), research M9 (SWAP free posts + 10%-rule evidence + Couzens ramp rates). Block 22 Dec–31 Jan pushed (45 events). Monthly recap scheduled task created.
- 2026-12-02: CSS test done: T400 8:40, T200 3:56, CSS 2:22/100 m (was TBD). Bible v1.1: swim paces from CSS; knee score only when the knee gives a signal (was `knee X / Y / Z` after every session). Removed the knee line from STR-A, STR-B and BIK-L in Intervals. Lesson: a timed rest written as a plain step counts as training on COROS; SWM-B Fri 4 Dec uses `intensity=rest` as a test.
- 2026-12-01: full export from Claude Project. Replaced memory draft. Changes vs draft: open question on strength is answered by M2 + bible (was "why tri athletes post little strength work"); research order done, all 8 modules finished (was "fundamentals first, strength after"); added race targets, current docs, week plan, open items.
- 2026-11-30: bridge week pushed to Intervals (9 events).
- 2026-11-27: bible v1.0 written from M1–M8. Strategy chat dd2c7a3a-0fbc-44ca-a1cb-dd2d98db5003, bible chat c0e26338-b2c3-42a3-88a7-7ed0efa2425c.
- 2026-11-26: research M1–M7 run. First dashboard sync (chat 0a3faf91-6957-4e29-8a7c-de8d8c00277b). Trainer chat 24b0fb39-6f1f-46aa-b4d5-7f38a80841e5.
- 2026-11-26: old project deleted and rebuilt. Realistic volume, triathlon only.
