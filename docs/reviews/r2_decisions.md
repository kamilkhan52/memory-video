# Round 2 decisions (binding) — script draft 2, 2026-12-15

Reports: `r2_accuracy.md` (1 blocking, 4 major, 25 minor, 18 nit), `r2_architect.md` (Fable 5.2: 0 / 5 / 11 / 6),
`r2_viewer.md` (0 / 10 / 21 / 3), `r2_narrative.md` (0 / 6 / 14 / 0).

**General rule.** As in round 1: apply every blocking and major finding unless declined here, applying it the way the
decisions below say; apply minor findings unless they conflict with the length budget (stay at 4,000–4,150 words) or
a decision; nits at discretion. Conflicts: decisions win; then accuracy > narrative; architect > viewer on mechanism
wording; viewer > architect on what needs explaining.

## Decisions
**E1. The two times (accuracy B1, narrative N2-01, viewer).** Keep two distinct quantities and never merge them:
(a) *time to read the model once* (70 GB ÷ bandwidth) = the floor under every token (0.2, the stick);
(b) *time to read the whole memory once* (capacity ÷ bandwidth) = the map's diagonal (6.2). In 6.2 say: "if a model
fills the memory, that time is also the floor under every token". Use seconds throughout (no "times a second").
Fix the Conventions line too.

**E2. Why HBM, and its energy (accuracy M, architect M1, viewer).** Remove "HBM is not chosen for energy" and the
closing line's "paid for in energy". State the reason once, plainly, in 4.4 or 4.6: HBM is the only way to put
terabytes per second *and* hundreds of gigabytes beside one processor (8 TB/s with 288 GB vs a GDDR7 ring's ~1.8 TB/s
with at most 96 GB), because 8–16 dies sit behind each set of wires and a thousand wires fit in a few millimetres of
edge. Energy: about a third of a DDR5 module's per bit on the same scope, close to LPDDR5X on a module, above LPDDR5X
on the package; most of it is spent inside the stack.

**E3. MRDIMM (accuracy M, viewer).** The fast link is the host channel between the processor and the module's data
buffers; the buffers are the only load on that channel (the private-wire idea of Act 3 in miniature), which is why it
can run at twice the DRAM's rate; the DRAM chips behind the buffers run at a rate they meet easily.

**E4. History order (accuracy M).** Wide I/O for phones (JEDEC 2011) first, then HBM (2013), then Wide I/O 2 (2014).
Mention the 2011 product only if a source in the notes supports it; otherwise "it saw little use".

**E5. Interposer (accuracy M).** "Silicon under both": a full silicon interposer, or silicon bridges embedded in the
package under the wires (the example accelerators use bridges). Define once.

**E6. GDDR7 physical layer (architect M2).** Use only what S-GD-01 supports: four independent channels per chip,
PAM3 with three bits in two symbols. Say "a 512-bit bus" (not "512 wires"); no symbol-rate number on screen or in
speech; say PAM3 carries fewer bits per symbol than PAM4, so at the same data rate it switches somewhat faster than
PAM4 but far slower than two-level signalling. Atom row: "GDDR7: four channels; 32 B per access" without a per-channel
pin count unless sourced.

**E7. "About the same speed" (architect M3).** Narrow to rows: "rows open at about the same speed"; the column path
is faster in graphics memory (about 1 ns vs 2.5 ns, from the script's own label). Do not claim it as the cause of the
1.7× wafer ratio.

**E8. H200 power and the split (architect M4).** "the memory power the chip reports, during a read-heavy test: about
250 W"; "our model, calibrated to that measurement, puts most of the energy inside the stack" (keep 81 % on screen as
`[model]`, labelled calibrated). Do not say "our model agrees".

**E9. The hook (architect M5).** Say up front that the HBM package holds about a dozen dies; keep "about two hundred
times" per package and add in 4.3 that even per die answering at a time it is about fifty times (wires 256 vs 8)
`[model]`.

**E10. Viewer clarity.** Define die, row, bank, channel and module before first use (a short orientation in 0.1/1.1
is fine); spell out the 1.3 pacing sentence (pins doubled → burst doubled → array pace unchanged); narrate the HBM2
energy model when first cited; smooth the 0.2→1.1 transition; the yardstick stays the 12-channel DDR5 socket (~9
tokens/s) but name the 16-channel MRDIMM socket's ~23 tokens/s once in 2.7 or 2.8 so the comparison is fair; 6.1:
"several rungs at once" and say what the LPDDR tier holds (only what the source supports); cut on-screen labels so no
more than about 20 words are readable at one time, and at most two spoken numbers per sentence.

**E11. Structure (narrative).** Move the wafer lines from 4.5 into 6.2 ("same cell, same wafers") and add a one-breath
recap there of what each family bought and what it paid; DDR6 preview becomes an on-screen label only. Clear 4.3 (cut
the on-die ECC line; the "two hundred times" payoff gets its own beat). Fold the CKD scene (2.4) into the end of 2.3
(CUDIMM/CSODIMM on screen). In 2.6 keep one spoken ECC ratio (25 % vs 12.5 %) and put "about a third with on-die ECC"
on screen. Fix the end of 4.6 ("off the processor's board, to the far end of a serial link"). Introduce the wire card
in 2.8 where it is first filled; one spoken card line each for GDDR, LPDDR and HBM.

**E12. Accuracy minors to apply** (besides the general rule): llama.cpp tag `[measured, community benchmark]` (no
"paper"); 8,192 tokens × 320 KiB = 2.7 GB (state 8,192) or 8,000 → 2.6 GB; (TV) on the flash line (F133); remove
the snippet-only GDDR6 7.5 pJ/bit from the screen; remove the LPDDR ECC mechanism ("no spare chip"); wire card row
"I/O voltage" with each value labelled as the rail it is; CXL: x8 PCIe 5 = 32 GB/s each way, and pair capacity and
bandwidth from the same product; HBF "first inference-product samples planned for 2027"; no single maker's 16 W vs
44 W marketing comparison on screen (state the mechanism with our S04 numbers instead, or drop).

**E13. Pronunciation (narrative N2-20).** Keep the narration text readable; before TTS (Phase 5), extend the
pronunciation table in `video/tts.py` for every acronym and speed grade in the script. Not a script change.

## Declined
- Narrative's request to cut more words: not needed; timing is on target (31.4–32.1 min).
- Architect m5 (row hammer): out of scope for the thread; no change.
