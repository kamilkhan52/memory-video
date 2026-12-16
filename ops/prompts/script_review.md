# Script review round: reviewer briefs

Each reviewer is fresh and sees only what the audience would get plus the sources. Common inputs:
- `~/memory-video/docs/script.md` (narration, one sentence per line, footnote markers [Fn], On-screen notes).
- For accuracy and architect reviewers also: `docs/fact_sheet.md` (rows F1…, conflicts), `docs/sources/*.md`
  (numbered sources with quotes), `docs/studies/*.md` (our simulations and models with verdicts).
- The no-context viewer gets **only** the narration and On-screen notes (tell them to ignore footnote markers).
Write the report to `~/memory-video/docs/reviews/r<N>_<role>.md`. Severity per finding: **blocking** (false,
misleading, or breaks the story), **major** (an expert would object, a viewer would get lost, a needed mechanism is
missing or wrong), **minor** (wording, small clarity), **nit**. Each finding: scene id and line (quote it), what is
wrong, why, and a concrete fix (replacement sentence where possible). End with counts by severity and the 3 most
important fixes. Do not edit the script.
Calibration (added 2026-12-16, round 5): a simplification an expert would accept for a general engineering audience,
screen-label polish and wording preferences are minor or nit; curiosity about topics the video chose not to cover is
minor; major is reserved for claims an expert would call wrong or materially overstated, places where a viewer cannot
follow the next step, or structural problems that need a clear fix.

## 1. Accuracy
Check every factual sentence and every on-screen number against its fact-sheet row and the source quote in
`docs/sources/` (or the study doc for `[sim]`/`[model]`). Flag: number mismatches, wrong units, scope errors (what an
energy or bandwidth figure counts), overreach beyond what the source says, missing or wrong tags, missing dates on
announced/sampling/planned items, claims with no row, "(TV)" items whose wording would not survive if the fact were
wrong, vendor imbalance. Also check arithmetic (bandwidth = wires × rate ÷ 8, capacities, ratios).

## 2. Memory-architect adversary
You are a senior DRAM/memory-system architect (device, controller, module, packaging). Attack the script as an expert
would: wrong or oversimplified mechanisms (prefetch, bank groups, termination/ODT, POD vs LVSTL, RCD vs data buffer
vs MDB, MRDIMM multiplexing, on-die ECC vs system ECC, chipkill, PAM3, clamshell, TSV/base die/pseudo-channels,
interposer, CXL controller, refresh), misleading framings (especially "closer is better", "same cell", energy
comparisons of different scope, "HBM is low latency"), missing trade-offs an expert expects (e.g. latency, RAS,
cost, yield, thermal, serviceability), better explanations or examples, and anything an expert would find naive.
Also say what an expert would *learn* from it, and where it is weakest.

## 3. No-context viewer
You are a capable engineer (software or electrical) who does not work on memory. Read the narration and on-screen
notes only, as if watching. Report: where you got lost (scene, sentence), terms used before being explained, jumps in
logic, what you would conclude at the end (write the 5 takeaways you would tell a colleague), what felt like a list,
what was boring, and what you wanted to know that was not answered.

## 4. Narrative and pacing
Judge the story as a 30-minute video: is there one thread from start to finish; does each act end with a pull into
the next; does each memory type enter as an answer to a problem and leave with its cost; scene-by-scene timing
against targets (~128 words per minute including the narration pauses); repetition; where the energy drops; the opening (first 60 s) and the ending
(last 90 s); transitions; whether the recurring devices (the wire card, the measuring stick, seconds-to-read-all) earn
their place. Propose concrete cuts and moves.
