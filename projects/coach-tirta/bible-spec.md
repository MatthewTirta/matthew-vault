---
type: reference
status: active
updated: 2026-12-01
version: v1.0
source: Claude Project "Coach Tirta" → 04-bible-spec.md (exported 2026-12-01, full text)
tags: [coach-tirta, triathlon, spec, prompt]
---
# Bible Spec — how `coach-tirta-bible.md` is built
Version: v1.0 (2026-11-26)
The STRATEGY chat follows this spec exactly every time it builds or updates the bible.

## Priority when things conflict
Guardrails (`02-guardrails.md`) > Bible > research modules > general knowledge.
The bible may make a guardrail stricter, never looser.

## Rule format
Every rule in the bible uses this format:

```
[R-AREA-NN] Rule (if/then, written for Matt)
- Why: one line
- Grade: strong / moderate / weak / practitioner
- Evidence: finding IDs (e.g. M1-F03, M2-F07) or "none, practitioner default"
- Status: ACTIVE | DEFAULT | PENDING
- Fit to Matt: does his data support it? (one line, cite the data)
```

Status meanings:
- **ACTIVE**: backed by a research module.
- **DEFAULT**: area not researched yet. A conservative practitioner default so Matt can keep training. Must be replaced once the module is done.
- **PENDING**: no rule yet. The coach must not improvise beyond a conservative default.

Area codes: INT (intensity), VOL (volume & progression), PER (periodization), TAP (taper), SWM (swim), BIK (bike), RUN (run), BRK (bricks & transitions), STR (strength), NUT (nutrition), HYD (hydration & heat), INJ (injury & knee), REC (recovery & sleep), MON (monitoring), MEN (mental), EVT (event weeks & real life), RACE (race execution).

## Bible structure (sections, in this order)
0. **Version & changelog**: version (v0.1 first build, +0.1 per research module integrated), date, what changed and why.
1. **Athlete snapshot**: from profile + latest live data. Hour band right now.
2. **Season map**: today → goal races. Phases with dates, purpose, hour band per phase, key test dates.
3. **Zones & tests**: current zones per sport, which test sets them (CSS, FTP, run threshold), retest schedule. Flag zones that are estimates.
4. **Weekly framework**: template week for the current hour band (with the Sunday Outpace long run anchored and the G1 hard cap), plus the next band up (what gets added first when Matt says go).
5. **Rules by area**: all R-* rules, grouped by area code.
6. **Session library**: named sessions per sport (swim, bike, run, brick, strength) in the workout format from the instructions, each tagged with the rules it serves. Must be pushable to COROS.
7. **Adaptation playbook**: Outpace event week, race week, other events, missed session, sick, travel, low recovery flags (G5), knee flare (G2), very hot day.
8. **Fuelling & heat protocol**: training and race, per distance.
9. **Monitoring**: which metrics, thresholds, review cadence (daily check, weekly `review:`, 4-weekly block review).
10. **Progression gates**: what must be true before raising the hour band, and before starting a 70.3 build.
11. **Open questions**: contested areas from research and what would change the rule.
12. **Evidence index**: rule → finding IDs → source titles.

## Build rules
- Never invent a study, number or source. A rule without evidence is DEFAULT or PENDING, never ACTIVE.
- Copy every guardrail into section 5 under its area as a locked rule (`[G1]` etc.).
- Keep it usable on a phone: short lines, tables where they help.
- Output the full file every time (not a diff), in one markdown code block, ready to upload as `coach-tirta-bible.md`.
