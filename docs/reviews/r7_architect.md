# Round 7: memory-architect adversary (script draft 7)

Reviewer: fresh memory-architect adversary (Fable 5.2), 2026-12-16. Brief: `ops/prompts/script_review.md` §2 with the
round-5 calibration paragraph. No other file in `docs/reviews/` was read.

## Inputs
- `docs/script.md` (draft 7, 4,203 words, 255 cues), read in full.
- `docs/fact_sheet.md`: rows F21, F26, F60, F84, F86, F96, F104, F111, F113, F118, F123, F163, F166, F174, F181, F182.
- `docs/studies/s04_energy.md` and `results/s04_energy/results.md` (shares by load, validation table, source quotes
  S-ST04-06); `docs/sources/crosscut.md` (S-XC-04, E12), `hbm.md`, `lpddr.md`, `gddr.md`, `ddr.md` by search.

## Overall
The device and module mechanisms are right at the level the audience needs. I found no wrong statement about prefetch,
bank groups, ODT, POD against ground termination, RCD, data buffers, MRDIMM multiplexing, on-die against module ECC,
PAM3, clamshell, 3DS, pseudo-channels, the base die, SPHBM4 or the CXL controller. The three framings the brief warns
about are handled: "same cell" is qualified (same kind of cell, rows no faster, dies designed around their exit),
"closer is better" is explicitly refuted in 4.4, and HBM is never called low latency.

No blocking finding. Two majors, both in the energy chain (3.4 and 4.4), both in lines changed in draft 7, both fixable
with a clause and a screen label. In 3.4 the accounting is right by rail but the spoken mechanism names the smaller
half of it. In 4.4 "counted the way we counted DDR5 and LPDDR" and "no lower than LPDDR5X" claim more comparability
than the measurement supports. The other draft-7 lines I was asked to check (3.6, 4.3, 4.5, 6.2) hold, with minors.

## Blocking
None.

## Major

### M1. 3.4: the mechanism given for "the wire" is not the largest part of the gap
> "The largest part of the gap is the wire: DDR5's pins drive a higher voltage into termination."
> "Much of the rest is the power its chips and the RCD draw, busy or not."

**What is wrong.** The 54 % is correct as an accounting by rail (I/O rail and termination 6.9 + host PHY 1.4 of the
15.4 pJ/bit gap). But a large piece of that I/O-rail figure is not bits driven into termination: it is the I/O rail's
standing current, paid busy or not. That is the same kind of power the second sentence assigns to "its chips and the
RCD". Split by mechanism instead of by rail, the order of the two sentences reverses.

**Why.** From the S04 shares at 100 % and 10 % load (`results/s04_energy/results.md`, stream; my arithmetic, to be
confirmed from `energy_results.json`): DDR5 x8 I/O is 7.4 pJ/bit at full load and 32 at a tenth, so about 2.7 is
standing and 4.7 per bit. That agrees with a direct count: 20 chips × 72 mA × 1.1 V × 0.75 ÷ 409.6 Gb/s = 2.9. For
the spoken module pair the gap then splits roughly as:

| Part of the 15.4 pJ/bit gap | pJ/bit | Share |
|---|---|---|
| Standing power: I/O rail 2.7 + core standby 1.5 + RCD 2.2 | 6.4 | 42 % |
| Driving bits: I/O rail and termination 4.2 + host PHY 1.4 | 5.6 | 36 % |
| Regulator loss | 1.9 | 12 % |
| Core, per bit | 1.4 | 9 % |

So "pins drive a higher voltage into termination" explains about a third of the gap, and standing power is the
largest single mechanism. An expert who knows that a DDR5 output driver costs 2 to 4 pJ/bit will not accept it as the
majority of a 15 pJ/bit gap. The script's own earlier line ("a DDR5 chip keeps its I/O powered while idle") is the
missing half, and the viewer has already been given it.

**Fix (keeps the accounting, +8 words).** Replace the first line with:
> "The largest part of the gap is the wire: DDR5's pins drive a higher voltage into termination, and their circuits
> stay powered between bursts."

Keep the second line. On screen, split the shaded "wire" segment of the DDR5 bar in two: "driving bits" and "I/O rail,
standing", with values recomputed from S04. If no words are available, the alternative is to swap the emphasis:
"Most of the gap is power DDR5 draws busy or not, in its I/O circuits, its chips and the RCD. Most of the rest is
driving a higher voltage into termination."

### M2. 4.4: "counted the way we counted" and "no lower than LPDDR5X" overstate the comparison
> "Counted the way we counted DDR5 and LPDDR, for a whole faster stack and the processor's end, it comes to about seven
> picojoules per bit."
> "That is roughly a third of our DDR5 figure, and no lower than LPDDR5X."
> "And that is with only a twentieth as much memory waiting behind each gigabyte per second."

**What is wrong.** Three scope differences sit behind "counted the way we counted", and two of them push the HBM
number up.
1. Workload. The DDR5 and LPDDR5X bars are streaming reads from open rows (S04 "Stream 100 %"; activation is
   negligible there). The H200 anchor comes from a trace that "activates a random row, issues four reads to
   consecutive columns in that row, and precharges" (S-ST04-06): one row opened per 128 bytes. S04's own bottom-up
   entry puts activation at 0.9 to 1.8 nJ per row, about 0.9 to 1.8 pJ/bit. On the same streaming basis HBM3E would be
   near 5.3 to 6.2 pJ/bit: below the LPDDR5X module's 6.5 and above the in-package 4.6. On S04's random pattern the
   three are 11.1, 9.9 and 6.4. Either way the honest statement is "the same range", which is what the Detail line
   already says ("the ordering against LPDDR5X on package is not claimed"). The spoken "no lower than" claims an
   ordering.
2. Source of the number. The other bars are datasheet currents scaled to typical; this one is `nvidia-smi` "GPU memory
   power" of unpublished scope. The screen footnote says so, which is enough, but the spoken "counted the way we
   counted" contradicts the footnote.
3. The "twentieth" line uses GB per GB/s as a proxy for idle burden across families. It is not one for HBM: the same
   paper's figure gives about 38 to 39 W idle plus refresh for 141 GB (S-ST04-06), roughly 15 % of the 248 W, or about
   1 pJ/bit at full load. That is as much standing energy per bit as the LPDDR5X module carries with twenty-five times
   the memory per GB/s. A stack is expensive to keep ready (hot, refreshed often, clocking and I/O always on). The line
   invites the viewer to conclude that HBM's idle share is negligible and that all 7 pJ is work per bit.

**Why it matters.** This is the scene that refutes "closer is better", and the brief's named risk is energy
comparisons of different scope. The conclusion (most of HBM's energy is inside the stack; proximity saves the wire
only) survives all three points. The ordering claim and the "same way" claim do not need to be made to reach it.

**Fix.**
- Line 1: "Counted with the processor's end, as we did for DDR5 and LPDDR, a whole faster stack comes to about seven
  picojoules per bit."
- Line 2: "That is roughly a third of our DDR5 figure, and about the same as LPDDR5X."
- Line 3: keep, and add one screen label under the HBM bar: "idle + refresh ≈ 38 W of 248 W (read from the paper's
  figure) [paper]". Or change the line to: "And that is with only a twentieth as much memory behind each gigabyte per
  second, though a hot stack is costly to keep ready."
- Chart footnote, add: "HBM3E test opens a row every 128 B; DDR5 and LPDDR5X bars read from open rows".

## Minor

### m1. 4.3: "rank" is used against its own definition
> "In one maker's stacks, four dies answer together as a rank, each driving a quarter of the wires through its own
> banks."

2.1 defined a rank as "the chips that answer one command together". HBM's sixteen channels each have their own command
wires (the previous sentence says so), and each die serves four of them. The four dies do not answer one command; each
command reaches exactly one die. They share a stack ID, which is what "rank" means in the HBM3 notes. A viewer who
kept the 2.1 definition will picture one command read by four dies across all 1,024 wires. Fix, same length:
> "In one maker's stacks, four dies work side by side as one rank, each serving four of the sixteen channels through
> its own banks."

"A quarter of the wires through its own banks" is otherwise correct for the cited maker, and the hedge "one maker's"
is right.

### m2. 4.3: "about fifteen times a DDR5 chip per die" holds
> "Even shared over all twelve dies, that is about fifteen times a DDR5 chip per die."

1.18 to 1.25 TB/s ÷ 12 ÷ 6.4 = 15 to 16. Correct at the rated rate. Two things an expert will note, neither needing
speech: the rate is the rated 9.2 to 9.8 Gb/s that 4.2 has just said accelerators do not run (at 7.8 Gb/s it is 13),
and the HBM die is much larger than the DDR5 die (4.5 covers that). The screen's "13–16×" already spans the first.
No change needed; keep the screen range.

### m3. 4.5: the yield line conflates stack loss and package loss
> "But one bad bonding step can still scrap the stack, and once mounted, the whole package with it."

Stacks are tested as finished stacks before they go onto the interposer, so a bad die-to-die bond scraps a stack, not
a package. The package is lost when a stack fails at or after mounting, or the mounting itself fails. As written, the
sentence says a bad bond inside the stack takes the package with it. Fix:
> "But one bad bonding step can still scrap the stack, and a stack that fails after mounting can take the processor
> with it."

The next line ("If each bonding step were ninety-nine percent good…") is acceptable as a stated illustration. One
caveat for the Detail line: with mass reflow all layers are joined in one step, so "per bonding step" is per joint
layer, not per process step.

### m4. 3.6: both capacity figures come at reduced rate, and only one is flagged
> "On the wire card: three times a server module's bandwidth, on twice the data wires, and replaceable again."
> "So one processor's SOCAMM2 stops at about one and a half terabytes, where a DDR5 socket with two modules per memory
> channel holds six."

Both lines are correct and the draft-7 additions are an improvement: "on twice the data wires" removes the impression
of a free threefold gain, and terabytes are the right unit for the cost. Two points. (a) The screen marks the DDR5
6 TB "at a lower rate", but the Detail of 6.2 shows the 1.5 TB SOCAMM2 configuration is also below full rate ("up to
1 TB/s" for that size, against 8 × 153.6 = 1.23 TB/s). Mark both bars, or neither. (b) "One package on each channel,
and no second module" is given as the whole cause. The cap is also dies per package and modules that fit around the
processor. The sentence starting "So" is acceptable as a simplification; no change to speech.

### m5. 3.4: the idle label mixes maxima with scaled bars
On screen: "I/O rail when idle: 80 mW per DDR5 chip; 0.3 mW per LPDDR5X channel [model on vendor spec]". These are
datasheet maxima, while the bars beside them are scaled by 0.75. The DDR5 I/O-rail current is also nearly flat across
states in the quoted table (IDDQ0 71, IDDQ2N 75, IDDQ3N 72 mA), which reads as a specification ceiling, not a
measured standby. The module-level validation passes, so the bars stand. Label the strip "datasheet maximum".

### m6. 3.4: the reason LPDDR can switch off is missing
> "And a DDR5 chip keeps its I/O powered while idle, where an idle LPDDR channel nearly switches off."

An expert expects one clause of why: DDR5 keeps a delay-locked loop and receivers running so it can answer within
nanoseconds, and its power-down saves little (the notes' 47 mA against 49). LPDDR has no such loop and stops its data
clock between bursts. If words allow: "…keeps its I/O and clock circuits running while idle, to answer at once; an
idle LPDDR channel stops its clock and nearly switches off." Otherwise a screen label: "DDR5: clock circuits stay
locked; LPDDR: data clock stops between bursts [estimate]".

### m7. 4.2: "cannot cross a circuit board, so … on silicon" is stronger than 4.6 allows
> "A thousand wires per stack cannot cross a circuit board, so processor and stack sit side by side on silicon."
> "Either a whole slab under both, an interposer, or small silicon bridges under the wires."

Fine-line organic redistribution interposers also carry HBM (the hbm notes cite CoWoS-R as a recommended option), and
4.6 then says SPHBM4 "needs no silicon under the wires". The causality that matters is wire pitch, not the material.
Small fix: "…so processor and stack sit side by side on wiring as fine as a chip's, usually silicon."

### m8. 1.1: "Every DRAM family pays this tax" after "pause the whole die"
> "Refresh commands pause the whole die; under full read load, that cost our simulated DDR5 about eight percent…"
> "Every DRAM family pays this tax."

Every family refreshes, but LPDDR, GDDR and HBM normally refresh per bank while other banks keep working, and DDR5 has
a same-bank mode (the screen shows it). The eight percent is the all-bank worst case. Acceptable simplification;
soften the last line to "Every DRAM family pays some of this tax."

### m9. 2.3: "ten to forty loads on each wire"
In DDR5 each of the module's two channels has its own command wires, reaching half the chips: 5 to 20 per module
without a register (x8 single rank to x4 dual rank). Forty is the DDR4 count, or two DDR5 modules. Say "ten to
twenty", or keep the number and add "per module pair" on screen.

## Nit
- **n1. 6.2** "the shorter it is, the more often each byte can be used": correct and clearer than draft 6. An expert
  would add that it is a ceiling on sweeps and says nothing about random access. No change.
- **n2. 4.2** "needs no termination … so HBM3 can afford to signal at only four tenths of a volt": the low swing is a
  driver choice the unterminated short wire permits; wording already says "can afford". Fine.
- **n3. 2.6** "almost like a private wire": the host-side wire still crosses a connector with a stub; "almost" covers
  it.
- **n4. 3.1** "for every bit of bus width" is awkward to hear; the screen's "per data bit" reads better. Keep if the
  PAM3 pin count stays unpublished.
- **n5. 1.3** "a DDR5 chip has thirty-two banks": true for 4- and 8-wire chips (16-wire chips have sixteen); the
  screen says so.

## What an expert would learn
- Row timing drawn across families (tRCD 14 to 18 ns, tRC 45 to 60 ns for DDR4, DDR5, LPDDR4X, GDDR6, HBM2) beside a
  pin rate that doubled, and the 2.5 ns column cadence that DDR4-3200 and DDR5-6400 share. Most engineers know this
  loosely; few have seen it on one axis.
- The "atom" rule (wires × beats fixed) as the single reason for DDR5's two half-width channels, HBM's
  pseudo-channels and LPDDR's 16-wire channels. This is the script's best original idea.
- The data buffer's history as one arc: introduced for capacity in the LRDIMM, dropped in DDR5, returned for
  bandwidth in the MRDIMM.
- HBM energy: most of it inside the stack, a hop of about a picojoule to the processor, and no better than LPDDR per
  bit. That corrects a belief common even among architects.
- The 114 ns load latency with only 32 to 48 ns of DRAM in it, placed before the CXL figure.
- Seconds to read a whole memory once as the map's diagonal: a fresh, usable way to compare a socket, a stack and a
  CXL card.

## Where it is weakest
1. **The energy chain (3.4 → 4.4 → 5.1).** It mixes datasheet maxima scaled by an estimated 0.75, estimated host PHY
   and RCD power, a measurement of unpublished scope, and different access patterns, and then speaks orderings and
   shares to two digits of confidence. The conclusions are robust; the spoken attributions (M1, M2) are finer than
   the model supports.
2. **4.3.** Twelve cues carry the stack, channels, halves, ranks, two capacity figures, three ratios, the wire card
   and the job. It is correct, but it is the densest minute of the video and the one where "rank" quietly changes
   meaning (m1).
3. **Cross-vendor capacity and bandwidth ceilings (3.6, 4.4, 6.2).** One processor's SOCAMM2 limit against another
   maker's DDR5 socket, each at its own reduced rate, is fair but fragile; the screen must carry the conditions (m4).
4. **RAS.** Chip-level correction is explained for DDR5 only. What LPDDR, GDDR and HBM give up in protection appears
   only as silent screen items. An expert will notice that the server LPDDR story has no spoken reliability cost.

## Counts
| Severity | Count |
|---|---|
| Blocking | 0 |
| Major | 2 |
| Minor | 9 |
| Nit | 5 |

## The 3 most important fixes
1. **3.4 (M1):** add the standing I/O power to the wire sentence ("…into termination, and their circuits stay powered
   between bursts") and split the "wire" segment on the DDR5 bar into driving and standing parts.
2. **4.4 (M2):** say "about the same as LPDDR5X" instead of "no lower than", drop "counted the way we counted" in
   favour of "counted with the processor's end", and put the access-pattern difference and HBM's idle power (about
   38 W of 248 W) on screen.
3. **4.3 (m1) and 4.5 (m3):** "four dies work side by side as one rank, each serving four of the sixteen channels",
   and "a stack that fails after mounting can take the processor with it".
