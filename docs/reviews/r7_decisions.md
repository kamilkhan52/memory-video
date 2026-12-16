# Round 7 decisions (binding) — script draft 7, 2026-12-16

Reports: `r7_accuracy.md` (0 blocking / 2 major / 6 minor / 6 nit), `r7_architect.md` (Fable 5.2: 0 / 2 / 9 / 5),
`r7_viewer.md` (0 / 0 / 14 / 9), `r7_narrative.md` (0 / 0 / 8 / 4). Four majors, all on lines new or changed in draft 7
(the SOCAMM2 capacity line, the command-wire load count, the 3.4 wire mechanism, the 4.4 HBM comparison). The viewer
and narrative reviewers found no major for the first time. The round is **not clean**.

**General rule.** Apply every major with the exact text given (light grammatical fitting allowed); apply the accepted
minors and nits; every changed or new fact keeps or gets its fact-sheet row with a "**Draft 8:** <id>" note.
**Majors take priority over the word budget.** Budget for draft 8: **4,100–4,220** words (`python3
tools/split_narration.py --check`, 132 wpm). If over, drop accepted minors in this order until inside: viewer m7, arch
m3 (keep the screen fix), viewer m11, viewer m3. Never cut a cost line.

## Majors

**J1. 3.6: SOCAMM2's capacity ceiling is one product's configuration, and the DDR5 gap is partly one-module (accuracy
M1; architect m4; viewer m9).** Replace "So one processor's SOCAMM2 stops at about one and a half terabytes, where a
DDR5 socket with two modules per memory channel holds six." with:
"So a processor with eight SOCAMM2 modules tops out around one and a half to two terabytes; a DDR5 socket holds three,
or six with two modules per memory channel." [F182]
F182 gains the second source (S-LP-17, "up to 2 TB" with 256 GB modules on an eight-channel CPU; verify the quote in
`docs/sources/lpddr.md`) and the one-module DDR5 figure (12 × 256 GB = 3 TB [model on vendor spec]; cite the 256 GB
RDIMM source already in the ddr notes). Screen item 4: "8 SOCAMM2: up to 1.5–2 TB [vendor spec]" against "DDR5 socket,
12 memory channels: 3 TB with 1 module each, 6 TB with 2 [vendor spec; model]"; mark **both** large configurations as
running below full rate (Vera: "up to 1 TB/s at 1–1.5 TB" [vendor spec]; DDR5 two-module rate from 2.2), or neither
(architect m4a). If no source supports "at a lower rate" for the EPYC platform (accuracy minor), use the 2.2 measured
example's wording instead ("two modules per memory channel run slower, 2.2").

**J2. 2.3: loads per command wire (accuracy M2; architect m9).** "Command wires suffer first: every chip on the module
listens to them, ten to forty loads on each wire." → "Command wires suffer first: every chip on a channel listens to
them, up to twenty loads on each wire." [F41] (F41's note: 5–20 per DDR5 channel without a register.)

**J3. 3.4: name the standing I/O power as part of the wire (architect M1).** "The largest part of the gap is the wire:
DDR5's pins drive a higher voltage into termination." → "The largest part of the gap is the wire: DDR5's pins drive a
higher voltage into termination, and their circuits stay powered between bursts." [F174] [F86]. Keep "Much of the rest
is the power its chips and the RCD draw, busy or not." On screen, split the DDR5 bar's wire segment in two, "driving
bits" and "I/O rail, standing", with values recomputed from S04 (`results/s04_energy/`; the architect's estimate:
standing ≈ 2.7–2.9 of the I/O rail's 7.5 pJ/bit at full load; derive and write the arithmetic in the Detail and F174).
Also architect m5: label the idle strip "[model on datasheet maximum]".

**J4. 4.4: stop claiming an ordering and a same-scope count against LPDDR5X; drop the "twentieth" line (architect M2;
viewer m1, m14; narrative m4, m5).** Exact text:
- Delete "Scaled to that measurement, the same split still puts most of it inside the stack." (screen item 4 keeps
  "inside the stack: ≈ 81 % [model, calibrated to the measurement]").
- "Counted the way we counted DDR5 and LPDDR, for a whole faster stack and the processor's end, it comes to about seven
  picojoules per bit." → "Measured on a whole, faster stack, and counted with the processor's end as we did for DDR5
  and LPDDR, it comes to about seven picojoules per bit." [F113]
- "That is roughly a third of our DDR5 figure, and no lower than LPDDR5X." → "That is roughly a third of our DDR5
  figure, and about the same as LPDDR5X." [F113] [F88]
- Delete "And that is with only a twentieth as much memory waiting behind each gigabyte per second." (A stack is not
  cheap to keep ready: the H200 paper's idle-plus-refresh share is not small, so the line's implied direction misleads.)
  Keep the "GB per GB/s" labels under the bars only if they still serve the chart; otherwise remove them.
- Chart footnote adds: "HBM3E test opens a row every 128 B; the DDR5 and LPDDR5X bars read from open rows". If the
  idle-plus-refresh figure (≈ 38 W of 248 W) is quoted in `docs/sources/` or S04 for S-ST04-06, add under the HBM bar
  "idle + refresh ≈ 38 W of 248 W [paper]"; if it is only read off a figure and not recorded, do not add it.
- Update the scene Claim and F113/F88 notes: the ordering against LPDDR5X is not claimed ("about the same").

## Minors and nits accepted (apply)

- Viewer m13 + accuracy (0.2): "Measured machines reach about sixty to eighty percent of it." (screen strip unchanged).
- Viewer m6 (1.3): "Either way, the array hands over one batch about every two and a half nanoseconds: DDR5 doubled the
  batch, not the pace." / "Graphics memory pays for a faster pace, one batch about every nanosecond, with extra silicon
  on the path out of the array; its rows open no faster." [F22] [F21]
- Architect m8 (1.1): "Every DRAM family pays some of this tax."
- Viewer n2 (1.2): define "array" where the bank line uses it, per the report's fix.
- Viewer m7 (2.1): "A server module carries two of the thirty-two-wire channels we just built, each with eight more
  wires for error checking."
- Viewer m12 (2.2): "A pulse on one data wire passes every slot, and in each slot it reaches one chip of every rank."
- Viewer n4 (2.4): speak the unit once ("twenty-four hundred megatransfers per second" or "million transfers per
  second", matching 2.2's definition).
- Viewer m5 (2.5): "And the split doubles the check chips: to survive a whole chip failing, each channel needs its own
  two check chips, a quarter more chips instead of an eighth."
- Viewer m8 (screen, 2.7 and 2.1): "2 channels × 32 data wires (+ 8 check) × 6.4 Gb/s"; 2.1's socket item adds "64 data
  wires each".
- Accuracy minor (3.4): "a half-volt swing" → "a low-voltage swing" (the swing is ≈ 0.27 V on a 0.5 V rail, F83).
- Accuracy minor (3.4 inset): per delivered bit (check chips read too): use the per-delivered-bit values (accuracy: 3.0
  for DDR5's array figure) and say "per delivered bit" on the inset, consistent with the bars.
- Viewer m11 (3.4): "Its termination resistors connect to ground, so a zero draws no current; DDR5's connect to the
  supply, so there the zero is the costly level."
- Narrative m3 (3.4): "At a tenth of full load, closer to a phone's day, the gap widens, because that idle power is paid
  every second." [F88] [F177]
- Architect m6 (3.4, screen only): "DDR5: clock circuits stay locked to answer at once; LPDDR: data clock stops between
  bursts [estimate]".
- Narrative n2 (3.6): "LPDDR was specified for a short, clean path…".
- Architect m1 (4.3): "In one maker's stacks, four dies work side by side as one rank, each serving four of the sixteen
  channels through its own banks." [F111] [F166] [F181]
- Viewer m10 (4.3): "Even shared over all twelve dies, that is about fifteen times a DDR5 chip per die: the gain is the
  wider exit, not just more dies." [F166]
- Architect m7 (4.2): "…so processor and stack sit side by side on wiring as fine as a chip's, usually silicon." [F103]
- Architect m3 (4.5): "But one bad bonding step can still scrap the stack, and a stack that fails after mounting can
  take the processor with it." [F118] Detail: with mass reflow, "per bonding step" means per joined layer.
- Viewer n7 (4.5): "…would yield only eighty-nine percent."
- Viewer m3 (4.6): "…moves to a logic process, the kind processors are made on, with lower-voltage transistors…"
- Viewer m4 (4.6): "That needs no silicon under the wires and reaches farther, so stacks need not all crowd the
  processor's edge, and more could fit around it." [F123]
- Viewer m2 (5.2): "On-chip SRAM holds a bit in six transistors and no capacitor: no refresh, and a read that costs about
  a hundredth of the energy of an off-chip one." [F137] (5 against 640 pJ on screen; check F137's numbers and scope.)
- Narrative n1 (6.2): cut "built for bytes that wait" (the CXL band label on screen keeps "room for bytes that sit
  idle").
- Accuracy minor (6.2 screen): DDR5 socket band label "2.5–5 s with 1 module per memory channel; ≈ 12 s with 2 [model]".
- Narrative m1: reset every scene target, act minutes and the per-scene word table from the final draft-8 count.
- Remaining accuracy nits and viewer nits n1, n3, n5, n6, n8, n9: apply where the report gives exact text and it costs
  ≤ 3 words; otherwise skip.

## Declined (with reason)
- Narrative m6 (HBM4/SPHBM4 spoken cost): no sourced cost statement (as in rounds 3 and 6); a Detail line says HBM4
  inherits 4.5's costs.
- Narrative m8 (move 2.5 after 2.1): round 6 narrative n4 argued the opposite (the 2.5 interlude spaces the buffer
  set-up and payoff); keep the order.
- Narrative m2, m7, n3, n4: storyboard notes (3.4 visual reset; held beats for silent items; 6.2 crowding; 2.1 term
  load) → `video/storyboard.md`.
- Architect m2, n1–n5: "no change needed" findings.

## Addendum (triage owner, after the reviser, 2026-12-16)
The reviser landed at 4,243 words (23 over 4,220) after the allowed drops. Two light trims applied: 4.6 viewer m4 in a
shorter form that keeps the link ("That needs no silicon under the wires and reaches farther, so stacks can sit back from
the processor's edge.", −7) and 2.4's spoken unit back to the dial (−4, viewer n4 declined for budget). Result **4,233
words, 258 cues, ≈ 32.1 min**. The other candidates (6.1 tanks line, 4.3 viewer m10 clause, 5.1 pin-count recall, 4.2
interposer line) carry the story's devices or a defined term and are kept; the ceiling for draft 9 is **4,240**.
