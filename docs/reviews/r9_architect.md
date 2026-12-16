# Round 9: memory-architect adversary (script draft 9)

Fresh reviewer, 2026-12-16. Role: senior DRAM / memory-system architect (device, controller, module, packaging).

## Inputs

- `docs/script.md`, draft 9 (4,245 words, 261 cues): narration, On-screen notes and Detail lines, all scenes.
- `docs/fact_sheet.md`: rows read in full for F14, F21, F26, F35, F50, F58, F63, F64, F80, F84, F86, F93, F104, F109,
  F111, F116, F118, F119, F122, F123, F136, F150, F163, F168, F174, F175, F182.
- `docs/sources/gddr.md` (clamshell, GDDR6/GDDR7 organisation, array cycle), `docs/sources/hbm.md` (S-HBM-18, density,
  bonding, Mechanisms 8), `docs/sources/lpddr.md` (LVSTL / POD), `docs/studies/s04_energy.md` (IDDQ rows).
- Not read: anything else in `docs/reviews/`. Nothing was re-simulated; the checks below are against the notes and
  against what the standards and datasheets say as I know them. Where I rely on my own recollection and the notes do
  not settle it, the finding says so.

## Overall

No blocking and no major finding. The mechanisms an expert would attack first are stated correctly: prefetch and burst
are separated from the row open; termination is described with the right polarity for POD and for ground-terminated
LVSTL; the RCD, the data buffer and the MRDIMM's multiplexing buffers each do what the script says they do; on-die ECC
is kept apart from module ECC; PAM3 is given its real trade (eye height against symbol rate); the HBM stack is
described per die and per set of four, not as "twelve dies in parallel"; and "closer is better" is explicitly
refused in 4.4 (the energy is inside the stack, the rows open no sooner). The energy comparisons name their scope.

What is left is wording that is loose in one place by a factor of two (1.3, "the array"), two spoken clauses that the
project's own notes do not support (3.3 clamshell as applied to GDDR7; 4.5 "on a different process"), and trade-offs
that live only on screen. All fixes below are word-neutral or shorter, so the 4,250-word cap holds.

## Findings

### Blocking

None.

### Major

None.

### Minor

**m1. Scene 1.3: "the array" hands over a batch every 2.5 ns**

> "Either way, the array hands over one batch about every two and a half nanoseconds: DDR5 doubled the batch, not the pace."

- What is wrong: 1.2 has just defined the word aloud: "A bank is one array". On that definition the sentence says one
  bank delivers a batch every 2.5 ns. It does not: within one bank group the spacing is 5 ns (tCCD_L, in DDR4 and
  DDR5 alike, as item 2 on screen says). 2.5 ns is what the chip's pins see when reads alternate between bank
  groups.
- Why it matters: the next line compares this with graphics memory's "one batch about every nanosecond" (F21).
  The source for that figure calls it "an internal array cycle time of 1ns" (S-GD-06). The Detail line asserts the
  GDDR figure is "on the alternating-group basis", but nothing in `docs/sources/gddr.md` says GDDR6 has bank groups
  or a long/short column spacing (no hit for "bank group" or "tCCD" in the notes). My recollection is that GDDR6 has
  a single tCCD of 2 clocks; I could not confirm that from the notes, so treat it as unverified. If it is right, the
  like-for-like pair is 5 ns against 1 ns, and the spoken 2.5 ns understates the very difference the scene is making.
- Fix (word-neutral, true on either reading): replace "the array" with "the chip":
  "Either way, the chip hands over one batch about every two and a half nanoseconds: DDR5 doubled the batch, not the
  pace." Screen item 2 already carries the same-group 5 ns. Delete the Detail claim that the GDDR figure is on the
  alternating-group basis unless a source is added; on screen item 3 could then read "GDDR6: array cycle 1 ns
  [vendor spec]" beside "DDR5: 5 ns from one bank group".

**m2. Scene 3.3: clamshell wording describes GDDR6, the scene is GDDR7**

> "Clamshell mode stretches the cap: two chips, front and back, share a channel's commands and split its data wires."

- What is wrong: this is GDDR6's x8 mode (each 16-bit channel gives one byte to each chip). The scene's numbers are
  GDDR7 (96 GB = 16 × 2 × 3 GB), and the notes describe GDDR7's version differently: "2-channel mode: each device
  uses 2 of its channels" (gddr notes, GDDR7 section). In GDDR7 the two chips divide the chip's four channels
  between them; no channel's data wires are split.
- Why: an expert who knows GDDR7 hears the GDDR6 mechanism attached to a GDDR7 capacity. The conclusion (capacity
  doubles, bandwidth does not, each data wire still has one chip) is right for both.
- Fix (two words shorter): "Clamshell mode stretches the cap: two chips, front and back, share command wires and
  split the data wires."

**m3. Scene 4.5: "though on a different process" is not in the notes, and the notes say the opposite elsewhere**

> "One maker's HBM3 die held about half the bits per area of its standard DDR4 die, though on a different process."

- What is wrong: F119 records that S-HBM-18 names only the DDR4 die's node (D1z) and not the HBM3 die's. So the
  spoken clause is a factual statement with no source. `docs/sources/hbm.md` Mechanisms 8 says "Die density is lower
  than DDR at the same node". My recollection is that this maker's HBM3 was also a 1z-class die, which would make
  the spoken caveat false; I have no source in the notes for that either.
- Why: the caveat is there to be careful, but it asserts something unverified and weakens a point that is probably
  stronger than stated.
- Fix (five words shorter): "One maker's HBM3 die held about half the bits per area of its standard DDR4 die."
  Screen item 5: "(one maker; DDR4 on D1z; HBM3 node not given in the source) [analyst estimate]".

**m4. Scene 4.5: the height bound is named without its cost**

> "Height: a fixed package height, at most seven hundred and seventy-five micrometres, for up to sixteen dies."

- What is wrong: every other bound in the scene says what it costs (edge: only two sides; heat: more refresh; yield:
  scrapped stacks; density: area). Height only states the limit. The cost an expert expects is die thinning: the
  Detail line already has "≈ 45 µm per layer [model]".
- Fix (uses the words freed by m3): "Height: at most seven hundred and seventy-five micrometres for up to sixteen
  dies, so each die is thinned to a few tens of micrometres." Tag [model] as in the Detail.

**m5. Scene 2.5: the channel split is presented as bookkeeping only**

> "So the module's two forty-wire channels work alone, each with its own commands, returning one line."

- What is wrong: nothing false. But as spoken, DDR5 split the module only to keep the burst at one cache line, and
  then the scene lists only costs (double the check chips). The split's two real gains are in the Detail line and
  nowhere a viewer can get them: each set of command wires reaches half the chips, and two requests can be in flight
  on one module. An expert would also say the causality runs both ways (the narrower channel is what made the
  16-transfer burst the right size).
- Fix (screen only, no words): in item 1, as the channel splits, add two short labels: "half the chips on each set of
  command wires" and "two requests in flight per module [estimate]".

**m6. Scenes 3.3, 3.6, 4.3: what leaving the DIMM costs in error protection is never spoken**

> 3.3: "…a few gigabytes, soldered for good."  4.3: "…tens of gigabytes, bonded for good."

- What is wrong: 2.5 sets up chip-failure correction as something the server module pays a quarter more chips for.
  When the story leaves the DIMM, the matching loss is shown only as a silent strip (3.6 item 5) and a badge (4.3
  item 2). An architect choosing between an RDIMM and SOCAMM2 or HBM weighs exactly this: no published
  survive-a-chip scheme, and a failed part means replacing a board or a package.
- Why minor: the screen has it and the video chose not to make RAS a thread.
- Fix (word-neutral option in 3.6): change "What it keeps from LPDDR is the limit: one package on each channel, and no
  second module." to "What it keeps from LPDDR is the limit: one package per channel, no second module, lighter error
  protection." (same word count). If the triage owner prefers no speech change, keep item 5 on screen for the full
  length of that cue.

**m7. Scene 1.3: the rule is stated as fixed, the screen shows it is a range**

> "Other memories mostly use thirty-two bytes; bigger atoms would move bytes nobody asked for."
> "The atom stays fixed, so longer bursts need narrower channels: watch for that rule."

- What is wrong: the stated reason explains why the atom is not larger than a cache line; it does not explain 32
  bytes, and the processors behind LPDDR and GDDR also use 64-byte lines (LPDDR5 offers a 32-transfer burst for that
  reason). "Fixed" is true within a family, not across them.
- Fix (word-neutral): "The atom stays small, so longer bursts need narrower channels: watch for that rule." The
  screen equation can keep "(fixed)" per family.

**m8. Whole script: cost is spoken only in wafers**

- Scenes 3.3, 4.5, 6.2 give wafer per gigabyte (1.7×, 3×) and wafer share. No price per gigabyte is spoken or shown
  for any family, although the project contract lists $/GB among the real units. An expert would accept wafer ratios
  as the more honest public number, so this is curiosity, not an error.
- Fix (optional, screen only): none needed; if a sourced public price pair exists in the notes, one small label in
  6.2 beside the wafer bar.

### Nit

**n1. Scene 1.2:** "a long wire with far more capacitance than the cell" and screen "bitline capacitance ≫ cell
capacitance [estimate]". Designers keep bitlines short on purpose; the ratio is several times, not orders of
magnitude, and no source in the notes gives it. Suggest "a wire with several times the cell's capacitance" (same
length) and "bitline capacitance: several × the cell's [estimate]".

**n2. Scene 2.5:** "Inside each die, DDR5 added a second level" is correct. The Detail could record the known cost for
the description: single-bit correction can turn a two-bit fault into a three-bit one, which is one reason the module
code had to stay strong.

**n3. Scene 5.1:** "A serial lane needs four" counts signal pins only (two differential pairs); the 160 for DDR is also
signals only per the Detail, so the comparison is consistent. A screen footnote "signal pins" on item 3 would close it.

**n4. Scene 5.2:** "No refresh" is true, but SRAM pays standby leakage per bit all the time; the Detail says so. Screen
item 2 could carry "saving is per access; SRAM leaks while idle [estimate]" in place of the second small label.

**n5. Scene 3.1:** "With no slots, stubs or second rank" is true of the data wires. In clamshell (3.3) the command
wires do get a second load; nothing to change in speech, but the 3.3 animation should show the command wire forking
so the two scenes agree.

## What an expert would learn

- The pace argument of 1.3: pin rate doubled from DDR4-3200 to DDR5-6400 while the column cadence in nanoseconds did
  not, and graphics memory is the family that paid for a faster column path. Few public explanations separate these.
- The 3.4 decomposition of the DDR5 to LPDDR5X energy gap: array read nearly equal per chip bit, the wire about half
  the gap, and a standing I/O-rail term (2.8 pJ/bit at full load) that most people leave out.
- "The buffer returns" (2.4 to 2.6): the data buffer introduced for capacity reused for bandwidth, with the DRAM kept
  at its comfortable rate.
- HBM per die: four dies side by side on a quarter of the wires each, sets of four taking turns, so height buys
  capacity and not bandwidth; and the per-die figure (13–16× a DDR5 chip) beside the per-stack 200×.
- 4.4: most of HBM's energy is spent inside the stack, the hop to the processor is the small part, and the rows open
  no sooner. This is the right answer to "HBM is fast because it is close".
- The read-the-whole-memory-once diagonal in 6.2 as a single axis that orders every family.

## Where it is weakest

1. **3.4 and 4.4, the energy numbers.** They rest on our model: datasheet maxima scaled by 0.75, estimated host PHY,
   RCD and regulator terms, and for HBM a measured total whose scope is unpublished and whose access pattern differs
   from the DDR5 and LPDDR bars. The script says all of this on screen and claims only "a third" and "the same
   range", which is what the model supports; an expert will still press here first.
2. **1.3, the pace basis** (m1): the one spoken line that is wrong on its literal reading, with a one-word fix.
3. **Protection off the DIMM** (m6): the trade is real and only on screen.
4. **4.5 yield and density**: the yield line is an illustration (clearly worded as "if"), and the density pair is an
   analyst's comparison with an unverified node caveat (m3).
5. **Cost**: wafer ratios only (m8).

## Counts

| Severity | Count |
|---|---|
| Blocking | 0 |
| Major | 0 |
| Minor | 8 |
| Nit | 5 |

## The 3 most important fixes

1. **1.3 (m1):** say "the chip hands over one batch about every two and a half nanoseconds", not "the array"; drop the
   unsourced Detail claim that the GDDR 1 ns figure is on the alternating-group basis, or source it.
2. **4.5 (m3, with m4):** delete "though on a different process" (unsourced, contradicted by the hbm notes) and spend
   the freed words on what the height limit costs: dies thinned to a few tens of micrometres.
3. **3.3 (m2):** "share command wires and split the data wires", so the clamshell line is true for GDDR7 as well as
   GDDR6.
