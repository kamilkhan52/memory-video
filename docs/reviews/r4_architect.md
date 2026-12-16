# Round 4: memory-architect adversary (script draft 4)

Reviewer: fresh, independent (no earlier review files read). Inputs: `docs/script.md` (draft 4), `docs/fact_sheet.md`,
`docs/sources/*.md`, `docs/studies/*.md` (S04 read in full; fact rows spot-checked). No web lookups were needed.

## Overall judgement

The mechanisms are right at the level the audience needs, and the traps the brief names are mostly handled:

- **"Closer is better"** is defused explicitly in 4.4 ("closeness saves the wire, not the work inside the memory").
- **"HBM is low latency"** is not claimed; 1.2 and 4.4 say the HBM row opens no sooner.
- **"Same cell"** is stated as "same kind of cell, rows that open at about the same speed", which an expert accepts.
- **Energy scope** is stated on screen and in speech ("count energy the same way", "including the processor's end").
- POD vs ground termination, RCD vs data buffer vs MRDIMM multiplexing, clamshell, pseudo-channels, ranks in a stack,
  PAM3 arithmetic and CXL's controller placement are all correct.

No blocking finding. One major (the per-die HBM ratio in 4.3). The rest are minor wording or scope points.

## Findings

### MAJOR

**A1. Scene 4.3: the "die for die" ratio is wrong for the basis it names.**
> "Counted die for die, the stack still delivers forty to fifty times as much."

- What is wrong: 40–50× is 256 wires per *answering* die against 8. Only four of the 8, 12 or 16 dies answer at a time.
  "Die for die" reads as bandwidth divided by the dies in the stack, and that gives a different number: 1.0–1.25 TB/s
  ÷ 12 dies ≈ 83–104 GB/s per die, about 13–16× a DDR5 chip (8-high: 20–24×).
- Why it matters: the line exists to answer the objection "you compared a dozen dies with one". It answers with a
  figure that excludes two thirds of the dies. An architect will redo the division and find a factor of three.
  The preceding lines of the same scene say that height adds capacity, not bandwidth, which makes the gap obvious.
- Fix (keeps the point that the ratio is wire count): replace with
  "Even shared among all twelve dies, that is about fifteen times a DDR5 chip each; the four that answer at once
  deliver forty to fifty times."
  On screen item 9: "per answering die: 256 wires against 8 ≈ 40–49×; per die of a 12-high stack ≈ 13–16× [model]".
  Shorter alternative: "Each die that answers still delivers forty to fifty times a DDR5 chip."

### MINOR

**A2. Scene 3.4: "reading the cells" names the wrong energy term.**
> "Reading the cells costs about the same in both; much of the rest is power the chips draw while they wait."

- The 3.2 against 2.8 pJ/bit inset is IDD4R − IDD3N (S04, "column read (core)"): the path from the sense amplifiers to
  the pins. Sensing the cells is the activate term, which this streaming case amortises over a whole row.
- Fix: "Moving a bit from the array to the pins costs about the same in both; much of the rest is power the chips draw
  while they wait." Inset label: "array to pins, per bit (core rail)".

**A3. Scenes 3.4 and 4.4: the bars share a scope but not a basis.**
> "Our model, calibrated to that, also puts most of it inside the stack: about seven picojoules per bit, counted like
> the bars before." / "That is a third of a DDR5 server module, and in LPDDR5X's range, not below it."

- DDR5 uses worst-case datasheet maxima; LPDDR5X uses maxima with a *typical* I/O read current (IDD4RQ, "reference
  only"); HBM3E is anchored to a measurement whose scope is unpublished. The on-screen tags say this, the speech does
  not, and "a third" is spoken as a plain fact.
- The conclusion survives (S04: the 128 GB RDIMM check passes; bottom-up HBM gives 5.4–6.1). The wording should carry
  the basis once.
- Fix: "That is roughly a third of our DDR5 figure, and in LPDDR5X's range, not below it." Chart footnote: "DDR5 and
  LPDDR5X: datasheet worst case; HBM3E: measured".

**A4. Scene 2.5: the 25 % check-chip cost is not universal.**
> "But the split doubled the cost: each sub-channel needs its own, a quarter more chips instead of an eighth."

- DDR5 RDIMMs with 9 x4 chips per sub-channel (4 check bits, 12.5 %) are a standard, widely sold option
  (`docs/sources/ddr.md`, "10x4 and 9x4"; fact sheet F52 notes it). They give up the chip-rebuild strength.
  Stated flatly, the line says DDR5 must pay a quarter.
- Fix: "But to keep that, each sub-channel needs its own: a quarter more chips instead of an eighth." Optional screen
  label: "cheaper modules: 9 chips per sub-channel, 12.5 %, weaker correction".

**A5. Scene 4.5: the yield line reads as die yield.**
> "Yield: one bad layer can scrap the stack..." / "If each layer were ninety-nine percent good, a twelve-high stack
> would yield only eighty-nine."

- Dies are tested before stacking and stacks carry spare TSVs and repair (4.3 says the base die holds repair logic).
  What compounds is the bonding step, not the die.
- Fix: "Yield: dies are tested first, but one bad bond can scrap the stack..." and "If each bonding step were
  ninety-nine percent good, ...". Screen: "if each bond were 99 % good".

**A6. Scene 2.6: "twice a standard module" uses the 6400 module as the standard.**
> "The buffers weave their data together at twelve thousand eight hundred: about a hundred gigabytes per second, twice
> a standard module."

- The same scene measures against DDR5-8000 RDIMMs (1,901 against 1,201 GB/s, 1.58×). Against the contemporary
  standard module the rated gain is 1.6×, not 2×.
- Fix: "...about a hundred gigabytes per second, twice a sixty-four-hundred module."

**A7. Scene 5.1: the energy sentence implies the link is the cause.**
> "Energy rises too: about thirty watts per module, around a hundred picojoules per bit at its rated bandwidth."

- S04 shows the figure is mostly a capacity effect: DRAM able to deliver about 90 GB/s sits behind a 36 GB/s link,
  so standby power is spread over few bits, plus a controller. The link's own energy is 5–6 pJ/bit.
- Fix: "Energy per bit rises too, around a hundred picojoules: a controller, and a lot of DRAM waiting behind a narrow
  link."

**A8. Scene 5.2: the SRAM energy comparison is a small cache against main memory.**
> "A read costs a small fraction of a DRAM read's energy."

- The source figure is a 32 KB SRAM against off-chip DRAM at 45 nm. A large SRAM costs far more per access than a
  32 KB one; the ratio is size as much as cell type.
- Fix: "A read from a small on-chip SRAM costs a small fraction of a DRAM read's energy."

**A9. Scene 0.2 against 2.6: the 80 % validation comes from laptops; the script's own server data shows about 59 %.**
> "Measured machines with smaller models reach about eighty percent of that ceiling."

- 2.6 reports 1,201 GB/s measured on a rated 2,048 GB/s (2 × 16 × 64) and 1,901 on 3,277: both about 59 %. A viewer
  who checks will see the server yardstick (8.7 tokens/s at the rated 614 GB/s) is looser than 80 %.
- Fix: "Measured laptops with smaller models reach about eighty percent of that ceiling; servers usually reach less
  of their rated bandwidth." (Or add "rated" to the on-screen validation strip and leave speech alone.)

**A10. Omissions an expert will notice (no change required; one clause each if words allow).**
- Clocking and training: nothing says that these rates depend on forwarded clocks or strobes and per-bit training,
  or that LPDDR stops its data clock when idle, which is part of why its idle I/O "nearly switches off" (3.4).
- Row disturbance (RowHammer, DDR5 refresh management and per-row counting): the one place where "same cell, smaller"
  costs every family bandwidth beyond refresh. 1.1 could carry it as a screen label.
- LPDDR capacity mechanism: "one package per channel" hides that the package stacks up to two ranks per channel;
  a wire-card label "up to 2 ranks in the package" would be exact.

### NIT

**A11. Scene 1.2:** "about eight thousand cells on one control wire". A logical row is driven as many sub-wordline
segments, and holds on-die-ECC check cells too. Fix: "about eight thousand cells opened together".

**A12. Scene 1.3:** "it fetches sixteen bits per pin instead of eight". Safe if tied to the command: "each read
fetches sixteen bits per pin instead of eight" (internal prefetch depth is an implementation choice).

**A13. Scene 4.2:** "needs no termination and no heavy equalisation, so HBM3 can signal at only four tenths of a
volt". The low swing is a power choice that the short unterminated wire permits. Fix: "...so HBM3 can afford to
signal at only four tenths of a volt."

**A14. Scene 3.6:** "Both still cross a circuit board". 3.5 just showed memory inside the processor package.
Fix: "Both still run across a board or a package substrate, and those can carry only so many wires."

**A15. Scene 6.2:** "A quiet wire bought energy". "Quiet" was never used for LPDDR. Fix: "A low-voltage wire bought
energy and paid in reach."

**A16. Scene 1.4:** "together they could deliver far more than its pins carry". True as a burst peak; sustained
all-bank operation is power-limited (the sources note the activate window and throttling). The screen says "peak";
the speech could say "in bursts".

## What an expert would learn

- The atom rule (wires × beats = fixed request size) as the reason for DDR5 sub-channels and HBM pseudo-channels. Few
  treatments connect these.
- The data buffer's two lives: capacity (LRDIMM) and bandwidth (MRDIMM).
- A like-for-like energy split showing HBM's energy is inside the stack and HBM is not below LPDDR per bit.
- Height adds ranks, not bandwidth, in an HBM stack; and the 200× decomposed into 128× wires and 1.5× rate.
- The seconds-to-read-everything map as a single figure of merit across families.

## Where it is weakest

- The per-die HBM ratio (A1): the one place the arithmetic does not match its own words.
- Energy (3.4, 4.4): correct in direction, but three different evidence bases share one chart and the speech states
  the ratios flatly (A2, A3).
- RAS is thin outside 2.5: chip-rebuild on DDR5 is explained, but what LPDDR and HBM give up in protection appears
  only as an inferred sixteenth (3.6) and a badge (4.3).
- Act 5 moves fast: CXL energy (A7) and SRAM energy (A8) are each one number with a scope the speech does not give.

## Counts

| Severity | Count |
|---|---|
| Blocking | 0 |
| Major | 1 (A1) |
| Minor | 9 (A2–A10) |
| Nit | 6 (A11–A16) |

## The three most important fixes

1. **A1 (4.3):** state the per-die ratio on a named basis: about 15× per die of a 12-high stack, 40–50× per answering
   die.
2. **A2 + A3 (3.4, 4.4):** call the 3.2 / 2.8 pJ term "array to pins", not "reading the cells", and say "roughly a
   third of our DDR5 figure" with the basis in the chart footnote.
3. **A4 (2.5):** make the 25 % check-chip cost conditional on keeping chip-rebuild protection, since 9-chip
   sub-channel modules at 12.5 % exist.
