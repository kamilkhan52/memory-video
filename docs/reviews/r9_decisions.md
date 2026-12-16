# Round 9 decisions (binding) — script draft 9, 2026-12-16

Reports: `r9_accuracy.md` (0 blocking / 0 major / 5 minor / 3 nit), `r9_architect.md` (Fable 5.2: 0 / 0 / 8 / 5),
`r9_viewer.md` (0 / 0 / 15 / 9), `r9_narrative.md` (0 / 0 / 5 / 5). **Round 9 is clean** (no blocking or major finding
from any reviewer): the first of the two consecutive clean rounds the loop needs. Round 10 is the cap.

**Policy.** To keep round 10 comparable, draft 10 applies only word-neutral or shorter fixes that correct a record or
remove an unsourced word, applied by hand by the triage owner (no reviser agent). Everything else is declined or goes
to the storyboard.

## Applied (draft 10)
- 1.3 (accuracy m, architect m1, narrative m1): "In both, the chip hands over one batch about every two and a half
  nanoseconds: DDR5 doubled the batch, not the pace." ("the array" clashed with 1.2's "a bank is one array"). Detail:
  GDDR's 1 ns is Micron's array cycle at 16 Gb/s; its relation to GDDR6 bank groups is not in the notes (architect m1).
- 3.3 (architect m2): "…two chips, front and back, share command wires and split the data wires." (true for GDDR6 and
  GDDR7 clamshell).
- 3.4 (viewer): "In the processor's package, with a quarter of the memory behind each wire, under five." and "LPDDR's
  price is reach and capacity…".
- 3.6 (narrative m2): "…and those carry only so many wires." Screen: the protection strip drops the 768 → 720 GB pair
  (accuracy: it is a different system, 30 of 32 channels, not check bits) and is drawn as a schematic.
- 4.3 (viewer): "On our job, the successor's eight terabytes per second allow at most about a hundred and thirteen tokens
  per second, against the server socket's nine."
- 4.5 (architect m3): "though on a different process" removed (unsourced).
- 6.2 (narrative m3): the two band lines become one, "From hundredths of a second for HBM, through seconds for a server
  socket, to over ten for a CXL card." (removes the by-ear clash with 6.1's "about a second" for LPDDR; the LPDDR band
  stays on screen). Socket band label names the module size (accuracy).
- Records: F22, F25 (5 ns is screen-only), F80, F88, F102, F119, F124, F137 (the 640 pJ is an off-chip LPDDR2 read in
  the source), F154, F168 carry "Draft 10" notes.
Result: **4,238 words, 260 cues, ≈ 32.1 min.**

## To the storyboard (no script change)
- Viewer top fix (1.3): show only the 2.5 ns figure while the pace line plays; introduce bank groups (item 4) before the
  5 ns same-group label.
- Narrative m4: 3.4 visual reset / two HTML files (already in the storyboard notes).

## Declined (with reason)
- Viewer 2.1 rank line (+6 words), 4.6 SPHBM4 bandwidth, 5.1 "pins first" and CXL latency mechanism, 6.2 wafer step,
  narrative optional items (SPHBM4 spoken cost rests on an estimate; "For capacity," in 2.7): new spoken content in the
  last round; under the calibration these are minor.
- Architect: atom fixed only within a family; DDR5 split gains in Detail; protection off the DIMM screen-only; cost in
  wafers only: scope choices recorded in earlier rounds.
- Accuracy nits: 0.2 mixes a bandwidth and a tokens fraction (both are fractions of the ceiling; screen strip names
  each); 16-high sampling date (no dated source in the notes; label kept as "16-high sampled" in small type);
  SOCAMM2 JEDEC draft date (on screen in 3.6 item 4 already as "nearing completion, October 2025" in F95).
