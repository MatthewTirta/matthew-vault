---
type: reference
status: active
updated: 2026-12-01
version: v1.0
source: Claude Project "Coach Tirta" → 03-research-brief.md (exported 2026-12-01, full text)
tags: [coach-tirta, triathlon, research, prompt]
---
# Research Brief — Coach Tirta v2
Version: v1.0 (2026-11-26)
How every research module is run. To run one, start a new chat in this project and type: `research M1` (or M2 … M8).

## Goal
Build the evidence base for coaching ONE athlete (Matt, see `01-athlete-profile.md`) in triathlon. Each module produces a cited report that the STRATEGY chat turns into bible rules. Do not assume any existing guideline.

## Athlete context (use it to judge transfer, not to prescribe)
- Male amateur triathlete, full-time job, Jakarta: hot, humid, flat. Races usually non-wetsuit.
- Current ~3.8 h/week, starting band ~4–6 h/week, may grow to ~8–10 h/week for a 70.3 later.
- Distances: Olympic (main, 2027), 70.3 (next), Sprint (tune-up races), Ironman (future, brief only).
- Weakest sport: swim (almost no swim volume). Low fitness base (CTL ~24). Right-knee history. Fixed Sunday group long run. Plays other sports (soccer, padel, badminton).
- For every topic, answer two questions: what works at ~4–6 h/week, and what changes at ~8–10 h/week.

## Roles (name the role(s) on every section)
- Distance coaches: Sprint, Olympic, 70.3, Ironman
- Discipline coaches: swim (technique, open water), cycling (power and HR, indoor vs outdoor), run (incl. running off the bike)
- Specialists: sports scientist, strength & conditioning coach, physio, sports dietitian, mental performance coach, bike fitter, running-form coach
- Whole-system: head coach (multisport periodization, cross-sport load, taper, season planning), online coach (remote monitoring, data, delivery)

Organize by topic, not by role × distance. A role only speaks where it owns the topic.

## Source rules
Tiers, in order of trust:
1. Systematic reviews, meta-analyses, position stands, consensus statements
2. Randomised and controlled trials
3. Observational, cohort and case studies
4. Practitioner: coaching books, federation and coach-education material, expert articles (always labelled)
5. Social media (Instagram, TikTok, YouTube): record account, follower count, post date and link. Evidence of what people do or post only, never of what works.

- Prefer 2016–2026. Say when a key finding is older.
- Open and read every source you cite. A search snippet is not a source. List sources you could not open separately and do not rely on them.
- Grade every finding: **strong** (several good studies agree) · **moderate** · **weak** (single or small study) · **practitioner** (no study).
- For each study record: population, n, sex, level, age, sport. Flag findings from cyclists or runners only (not triathletes), elites, young men, or lab-only settings.
- Where sources disagree: show both sides and which has better evidence. Do not blend into one number.
- Never invent a study, number, quote or account. If evidence is missing, say "no evidence found".
- No medical advice. Route injury, illness, low energy availability and iron issues to a professional.
- Plain language. Numbers with units (W, W/kg, min/km, s/100 m, g carbs/h, mg sodium/L, °C).

## Module output format (every module, exactly this)
Save as `research-M<n>-<slug>.md`:
1. Header: module, version, date checked, roles covered
2. Summary: the 5–10 findings most worth acting on, each graded
3. Findings table: `ID (M1-F01…) | finding | grade | population, n | transfer flag | source`
4. Sections per question in the module scope
5. Evidence vs habit: what coaches/athletes commonly do that the evidence does not support (or has not tested)
6. Candidate rules table: `rule ID suggestion | if/then rule for Matt | grade | finding IDs`
7. Contested & open questions table
8. Sources in four parts: opened and read · found but not opened · practitioner · social media sample

Deliver the full module as one markdown file in a single code block (or as a downloadable file) so Matt can upload it to the project.

## Modules (run in this order)

### M1 — Multisport fundamentals
Roles: head coach, sports scientist, online coach, distance coaches.
- Intensity distribution (polarized, pyramidal, threshold) for amateur endurance and triathletes; what holds at low weekly hours
- How swim, bike and run load add up; how much fitness transfers between sports; how to count load across sports (TSS/HRSS, session RPE, time in zone) and what the limits are
- Periodization for amateurs (block, traditional, reverse), session frequency per sport, weekly structure with a fixed weekend long run
- Volume progression: evidence on increase rates (incl. the "10% rule"), deload weeks, ACWR / load ratio
- Tapering for Olympic and 70.3
- Minimum effective dose per sport for a time-crunched athlete; how other sports (soccer, padel) fit in
- Monitoring: HRV, RHR, sleep, session RPE, wearable accuracy (wrist vs arm HR, watch VO2max estimates)

### M2 — Strength for triathlon (deep dive)
Roles: S&C coach, sports scientist, physio.
- Effects of heavy, explosive and plyometric training on economy, performance and injury: in triathletes, and separately in runners, cyclists and swimmers. Flag transfer.
- Interference effect at amateur volumes: real or not? Session order, spacing from key sessions, frequency, minimum effective dose, in-season maintenance, taper
- What a 4–6 h/week triathlete should do per week in each phase; exercise selection with knee history in mind (no diagnosis)
- Gap analysis: how often strength appears in triathlete content on Instagram, TikTok and YouTube vs runners and cyclists, and what form it takes (sample of ~20–30 accounts/posts, recorded). Give reasons for the gap only if a source supports them; label anything else as speculation.

### M3 — Swim
Roles: swim coach, sports scientist, distance coaches.
- Technique vs fitness for adult-onset swimmers: what improves 1500 m time fastest
- CSS / threshold testing, pace zones, session types, frequency (2 vs 3 per week)
- Pool-to-open-water transfer, sighting, drafting, mass starts, non-wetsuit swims, warm water
- Swim volume needed for Olympic and 70.3 at low total hours

### M4 — Bike
Roles: cycling coach, bike fitter, sports scientist.
- FTP testing (ramp, 20 min, 2×8, eFTP) and HR-only training when there is no power meter
- Indoor trainer vs outdoor for time-crunched athletes; session types (sweet spot, threshold, VO2, endurance)
- Bike fit basics and when to get a professional fit; aero position for Olympic/70.3
- Bike volume needed for Olympic and 70.3; long-ride design; riding safely in Jakarta traffic (practitioner)

### M5 — Run (incl. off the bike)
Roles: run coach, running-form coach, physio.
- Run frequency and volume for triathletes vs pure runners; long-run design with a group run
- Brick sessions: evidence on frequency, length, and the "heavy legs" effect
- Run economy, cadence and form changes: what the evidence supports, risk for the knee
- Pacing the run leg of Olympic and 70.3

### M6 — Fuel, hydration & heat
Roles: sports dietitian, sports scientist.
- Daily energy and carbohydrate needs at 4–6 and 8–10 h/week; protein; fuelling around early-morning sessions
- In-race carbs/h for Olympic and 70.3, gut training, caffeine
- Sweat rate testing, sodium, hydration in hot-humid conditions
- Heat acclimatization for someone who already lives in the tropics; cooling strategies
- Low energy availability (RED-S) in male athletes: signs and when to refer

### M7 — Injury, knee & return to training
Roles: physio, S&C coach, sports scientist.
- Injury rates and risk factors in amateur triathletes; which sport causes most injuries
- Knee load across swim (breaststroke kick), bike (fit, saddle height) and run; load management principles (no diagnosis)
- Pain-monitoring models for training with niggles; return-to-run progressions
- Sleep and recovery evidence; illness and training

### M8 — Per-distance synthesis
Roles: distance coaches, head coach, mental performance coach.
- Sprint, Olympic, 70.3, Ironman: what each demands (time split per sport, intensity), key sessions, race-specific prep, pacing, transitions (T1/T2), race-week routine
- Mental skills with evidence (pacing self-talk, pre-race routine, anxiety)
- What a realistic progression from Olympic (2027) to 70.3 looks like in hours and years

## Changelog
- v1.0 (2026-11-26): locked brief for Coach Tirta v2 (self-coaching, triathlon only, realistic hour band, M1 first).
