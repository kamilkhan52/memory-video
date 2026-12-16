# Round 10 decisions (binding, final) — script draft 10, 2026-12-16

Reports: `r10_accuracy.md` (0 blocking / 1 major / 5 minor / 4 nit), `r10_architect.md` (Fable 5.2: 0 / 0 / 7 / 6),
`r10_viewer.md` (0 / 0 / 10 / 7), `r10_narrative.md` (0 / 0 / 4 / 5). Round 10 is the cap (AGENTS.md, Kamil
2026-12-16). Its one major is a **silent screen label** in 3.6 (a "one sixteenth set aside for check bits" strip that no
source supports), not blocking. Under the cap rule extra rounds are only for blocking findings, so the fixes below are
applied once, checked by the triage owner against the sources, and the **script loop is closed**. Record: round 9
clean, round 10 one major (fixed); the loop did not reach two consecutive clean rounds before the cap.

## Applied (final)
- **Accuracy major (3.6 screen):** the strip now reads "LPDDR5X: no spare check wires in a 16-wire channel; how a server
  protects it is not published [estimate]"; the DDR5 comparison label ends "SOCAMM2: scheme not published". Checked:
  the 768 → 720 GB pair is S-LP-20's Vera Rubin (30 of 32 channels); F97 updated.
- Accuracy minors: 5.1 "where memory can be half a server's cost"; 4.3 card "16-high: HBM4, sampling 2026 [press]";
  4.5 density label "(one maker; DDR4 on D1z, HBM3 node not published)"; 6.1 "DRAM load ≈ 114 ns" so 75 µs ÷ 114 ns ≈
  660×; 3.6 "JESD328, nearing completion, October 2025 [JEDEC via press]"; fact-sheet header names draft 10.
- Architect m1 (3.4): "LPDDR's price is reach and capacity: its standard has no buffer chips to hide extra loads behind,
  so one package per channel, on a short, clean path." (F168's own note: stated as how the interface is specified).
- Architect m2 (3.3): "GDDR also costs silicon: …" (F150: the 1.7× is not attributed to speed).
- Architect m3 (3.6 screen): the 6.5 pJ label names its model config (16 GB per channel).
- Viewer m6 (6.2): "…to about fifteen for a CXL expansion card." (matches the 15 s band; the two-module DDR5 socket's
  10–12 s band no longer undercuts the voice).
- Viewer m5 (5.1): "On our job, one module on eight lanes would allow about one token every two seconds…".
- Narrative m1 (end of Act 3): new transition cue "How do you put several times that beside one processor?" (no fact).
- Narrative m4 (6.2 screen): the 4.5 wafer strip returns before the wafer-supply bar.
Result: **4,256 words, 261 cues, ≈ 32.2 min** (6 over the 4,250 working ceiling; accepted).

## Production items (storyboard / scene notes)
- Viewer m1 + r9 (1.3): the 2.5 ns label alone on the pace cue; the 5 ns same-group label on the banks cue (s1_3 notes).
- Narrative nits: 1.3 and 3.4 production beats.

## Declined (open points for `docs/final_notes.md`)
- Narrative m3 / architect: SPHBM4's spoken cost (rests on an estimate; on screen as [estimate]).
- Narrative m2 (2.5 reorder), viewer list/curiosity items (cross-family latency, $/GB, why not many CXL lanes, why
  eight SOCAMM2 modules, SOCAMM2 reliability, DDR6 beyond termination), architect m5–m7 (SRAM leakage caveat on
  screen, SOCAMM2 protection spoken, height-limit reason): scope or wording under the calibration.
- Narrative optional cuts toward 30:00 (≈ 44 words in 4.1, 4.2, 0.2): the video runs ≈ 32.4 min with act cards; Kamil's
  target is "about 30 minutes"; recorded as an open point.
