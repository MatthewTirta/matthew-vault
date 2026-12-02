---
type: project
status: active
updated: 2026-12-02
claude_project: Coach Tirta
tags: [project, training, triathlon]
---
# Coach Tirta

## What it is
Matt's AI triathlon coach in the claude.ai Project "Coach Tirta". Evidence-based, built for a time-crunched age-grouper. Priority: [[guardrails]] (G1–G12) > [[coach-tirta-bible]] > research M1–M8. Instructions: [[project-instructions]].

## Current status
- **A-races:** Belitung Olympic, Apr 2027 (A1) and Oct 2027. Not registered yet.
- **Docs:** bible v1.1 (2 Dec, 95 active rules) · guardrails v1.2 · profile v1.2 · research M1–M8 done (26–27 Nov).
- **This week:** [[plans/2026-11-30-week-bridge]], ~5.0–5.5 h, 1 hard session. CSS test done Wed 2 Dec: 2:22/100 m (provisional).
- **Data:** COROS → Intervals.icu (Wellness + RPE prompts on) → dashboard. FTP 196 W and weight 75 kg set by Matt in Intervals.
- Sun 29 Nov rested after poor sleep.

## Decisions
- Triathlon only, for Matt first. Start conservative; add volume only when Matt says he can and the data agrees.
- Week = Mon–Sun, Monday off. Sunday = Outpace long run (or organiser day).
- Swim: pool daily possible; open water rare (jet skis), so OW practice is planned, not routine.
- Knee: physio cleared. Matt chose the pain-monitoring model (see [[guardrails]] G2 / bible R-INJ). No routine knee score after sessions (2 Dec): score only when the knee gives a signal, no report = green.
- Swim CSS 2:22/100 m (test 2 Dec, provisional ±3–4 s). Retest week of 11 Jan with full 8–10 min rest and an even-paced 400.
- No power meter and no plan to buy one. Bike: Camp SR3D.
- Trainer: leaning Strummer BT-10 over Magene T100/T110. Budget not there yet.
- 100 km easy ride on 9 Jan 2027. No B-race in Feb.

## Open items
- [ ] Register Belitung A1.
- [ ] Pick a B-race (sprint/aquathlon 4–8 weeks before A1).
- [ ] Buy trainer (when budget allows).
- [ ] Set Intervals swim threshold pace to 2:22/100 m (0.704 m/s); it is still 2:00/100 m.
- [ ] Dashboard sync v2 waiting for Matt's "ya" (10 diffs vs bible v1.0 / guardrails v1.2; bible is v1.1 now).
- [ ] G1 number still TODO in guardrails.
- [ ] Profile TODOs: bedtime, double-session days.
- [ ] BIK-FIT: saddle height check (R-INJ-05).
- [ ] Belitung athlete guide: wetsuit rule, water temp.
- [ ] Add the vault block to the project instructions.
- [ ] Decide if the dashboard artifact should stop being public.

## Docs (full text)
- [[project-instructions]] · [[guardrails]] · [[athlete-profile]] · [[coach-tirta-bible]] · [[research-brief]] · [[bible-spec]]
- Research: [[research/research-m1-multisport-fundamentals|M1]] · [[research/research-m2-strength|M2]] · [[research/research-m3-swim|M3]] · [[research/research-m4-bike|M4]] · [[research/research-m5-run|M5]] · [[research/research-m6-fuel-hydration-heat|M6]] · [[research/research-m7-injury-knee-recovery|M7]] · [[research/research-m8-per-distance-synthesis|M8]]

## Pieces
- [[dashboard-daily]]: daily dashboard artifact
- [[pace-lab]]: COROS → Supabase archive + Pace Lab
- [[intervals-icu-connector]]: custom Intervals.icu MCP
- Training facts and gear: [[areas/training]]

## Log
- 2026-12-02: CSS test done: T400 8:40, T200 3:56, CSS 2:22/100 m (was TBD). Bible v1.1: swim paces from CSS; knee score only when the knee gives a signal (was `knee X / Y / Z` after every session). Removed the knee line from STR-A, STR-B and BIK-L in Intervals. Lesson: a timed rest written as a plain step counts as training on COROS; SWM-B Fri 4 Dec uses `intensity=rest` as a test.
- 2026-12-01: full export from Claude Project. Replaced memory draft. Changes vs draft: open question on strength is answered by M2 + bible (was "why tri athletes post little strength work"); research order done, all 8 modules finished (was "fundamentals first, strength after"); added race targets, current docs, week plan, open items.
- 2026-11-30: bridge week pushed to Intervals (9 events).
- 2026-11-27: bible v1.0 written from M1–M8. Strategy chat dd2c7a3a-0fbc-44ca-a1cb-dd2d98db5003, bible chat c0e26338-b2c3-42a3-88a7-7ed0efa2425c.
- 2026-11-26: research M1–M7 run. First dashboard sync (chat 0a3faf91-6957-4e29-8a7c-de8d8c00277b). Trainer chat 24b0fb39-6f1f-46aa-b4d5-7f38a80841e5.
- 2026-11-26: old project deleted and rebuilt. Realistic volume, triathlon only.
