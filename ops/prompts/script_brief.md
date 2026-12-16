# Script brief (Phase 4): write `docs/script.md` and fill `docs/fact_sheet.md`

You are writing the narration of a ~30-minute animated explainer video on the system-level trade-offs of memory
types. The story is chosen and binding: **"Same cell, different wires"** — read `~/memory-video/docs/story.md`
completely (§3 the choice, §4 the outline with 33 scenes, minutes, one claim per scene, types, mechanisms, numbers
and visuals; §6 risks and "to verify" items). Rules: `~/memory-video/AGENTS.md` ("The goal", "Evidence standards",
"Story rules", "Video production" on speech vs screen numbers).

## Inputs
- Studies (their verdicts decide which numbers may appear and how they are worded): `docs/studies/s0*.md`.
  S01 array timings, S02 efficiency (Ramulator), S03 channel model, S04 energy, S05 measuring stick, S06 map.
  Where a study says SOFTEN or DROP, follow it; where it adds a finding (e.g. S06 "seconds to read all of it once"),
  use it if it serves the scene's claim.
- Facts: `docs/sources/<family>.md` (numbered sources S-XXX-nn), `data/memory_types.yaml`, and the Conflicts section
  of `docs/fact_sheet.md`.

## Deliverables
1. `docs/script.md`:
   - Header: title, target length, word count, the one-sentence thesis.
   - For each act and scene (ids 0.1 … 6.3 as in the outline): a heading with scene id, target time and the claim;
     then the **narration** as plain spoken sentences, **one sentence per line** (each line becomes an audio cue and an
     animation beat); after each factual sentence a footnote marker `[F12]` pointing to the fact-sheet row(s); then a
     short **On screen** note (what the viewer sees, exact numbers with their tags, as the outline's visual column,
     refined).
   - Total narration ≈ 4,300 words (± 5 %), spoken at ~145 words per minute; keep each scene near its target time.
2. `docs/fact_sheet.md`: fill the table at the top (keep the Conflicts section below it): one row per fact used,
   numbered F1, F2, …: the claim as spoken, the exact value shown on screen, tag, source id(s), scope/note. A row may
   serve several sentences. Every number in the narration and on screen must have a row.

## Writing rules
- Spoken English for a capable engineer who is not a memory specialist; a memory architect must find nothing wrong.
  Short sentences, concrete nouns, active voice. No hype, no filler, no rhetorical questions in a row, no
  "in this video we will". Never say "simply" or "just".
- One claim per scene; every term defined once, at the moment it is needed (story §4 "Where each term is defined").
- Explain mechanisms: say *why* (why a bus is wide or narrow, why a buffer is added, why stacking costs what it
  costs). Each memory type enters as an answer to a problem and leaves with its cost named.
- Speech rounds numbers ("about sixteen nanoseconds"); the screen shows the exact value with its tag. Units always
  (GB/s, pJ/bit, GB, ns, mm, W). Comparisons name both sides.
- Dates for anything announced, sampling or planned ("announced in 2026"). Prices only where a study allows.
- Products appear only as public examples, from more than one maker where possible; no vendor praise; credit sources
  as text on screen ("Source: …") in the On screen notes.
- Mark any fact still "to verify" in story §6 with `(TV)` after its footnote, so the verification pass can find it;
  prefer wording that survives if the fact changes, as story §6 prescribes.
- Guard against the "closer is better" misreading (story §6 risk 1) and the "same cell" overreach (risk 2): use the
  S01 verdict's wording.
- No project codes on screen (no "S02", no "F12" in what the viewer sees).

Do not edit any file except `docs/script.md` and `docs/fact_sheet.md`. Final reply: word count per act and total,
the list of (TV) items, any place where you departed from the outline and why, and anything in the studies that
you could not use.
