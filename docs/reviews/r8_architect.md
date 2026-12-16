# Round 8: memory-architect adversary (script draft 8)

Reviewer: fresh memory-architect adversary (Fable 5.2), 2026-12-16. No earlier review file was read.

## Inputs

- `docs/script.md` (draft 8, 4,233 words, 258 cues), read in full, narration, On screen and Detail.
- `docs/fact_sheet.md`: rows F21, F22, F46, F62, F84, F86, F104, F111, F118, F125, F130, F137, F166, F168, F181, F182
  read; other rows relied on through the script's Detail lines.
- `docs/studies/s04_energy.md` (method, validation rows, datasheet quotes), `results/s04_energy/results.md` and
  `energy_table.csv` (all configurations, component columns); `docs/studies/s01_array.md` and `docs/sources/ddr.md`
  for the tCCD_S / tCCD_L values.
- Not re-derived: press-sourced 2026 product figures (taken as recorded in the fact sheet).

## Overall

Draft 8 holds up under an expert read. The mechanisms that usually go wrong in this kind of video are right here:
POD against ground-terminated signalling and which level costs current; RCD against data buffer against MRDIMM
multiplexing; clamshell doubling capacity and not bandwidth; HBM ranks side by side with height adding capacity only;
"closeness saves the wire, not the work inside the memory"; on-die ECC against module ECC and why DDR5's split doubles
the check chips. The draft-8 changes in 1.1, 2.3, 2.5, 3.6, 4.2, 4.3 and 4.4 are improvements, and 4.4 no longer
claims an ordering the model cannot support.

No blocking finding. One major: 5.2's new spoken "about a hundredth" drops the qualifier "small" that the source needs
and is then applied, by position, to gigabytes of SRAM. The rest are minor: one better mechanism for the array pace
(1.3), one wording that does not match the full-load bar it describes (3.4), and a few costs or labels an expert would
expect.

## Findings

### Blocking

None.

### Major

**M1. 5.2: SRAM read energy is stated for all on-chip SRAM, but the source is a 32 KB block**

> "No refresh, and a read that costs about a hundredth of the energy of an off-chip one."

- What is wrong: F137 is a 32-bit read from a 32 KB (first-level-cache-sized) SRAM, 5 pJ, against a 45 nm-era
  off-chip DRAM access, 640 pJ. SRAM read energy grows with the size of the block (longer bitlines and wordlines, and
  the wires to reach it). Draft 5 said "a read from a small on-chip SRAM"; draft 8 lost "small" and gained a number.
- Why it matters: the next four lines are about SRAM at the scale of megabits per mm² and of a rack holding 128 GB.
  A viewer will carry "a hundredth" to those chips. For megabyte-class blocks the same family of 45 nm numbers gives
  several times more energy per read (reviewer's recollection of the Horowitz table that the EIE paper quotes: about
  100 pJ per 64-bit read at 1 MB against 10–20 pJ at 8–32 KB; not in the project notes, check before use). Also, the
  640 pJ DRAM side is 20 pJ/bit, which matches the video's DDR5 figure (22) but is four times its in-package LPDDR5X
  figure (4.6); against the video's own best DRAM the ratio is nearer a thirtieth. An expert would call the
  unqualified hundredth materially overstated.
- Fix (replacement, +3 words): "No refresh, and a read from a small block costs about a hundredth of the energy of an
  off-chip one."
  Screen item 2: keep "32 KB SRAM … 45 nm", add small: "larger blocks cost more per read [estimate]".
  If the budget cannot take three words, revert to draft 5's sense without the number: "No refresh, and a read from
  a small block costs far less energy than an off-chip one." (+1 word).

### Minor

**m1. 1.3: the array pace is anchored on one pair of speed grades; the invariant is the same-group column cycle**

> "Either way, the array hands over one batch about every two and a half nanoseconds: DDR5 doubled the batch, not the pace."
> "Graphics memory pays for a faster pace, one batch about every nanosecond, with extra silicon on the path out of the array."

- What is wrong: 2.5 ns is tCCD_S (8 clocks in DDR5, 4 in DDR4), which is defined in clocks, so it follows the speed
  grade: 3.3 ns at DDR5-4800, 1.8 ns at DDR5-8800 (the screen says so). DDR5-8800 therefore runs a pace 28 % faster
  than DDR4-3200 without being "graphics memory", and DDR5-4800 a slower one. What did not move, in nanoseconds, is
  the same-bank-group cycle: tCCD_L = max(5 clocks, 5 ns) in DDR4 and max(8 clocks, 5 ns) in DDR5
  (`docs/studies/s01_array.md`, ddr notes S-DDR-02). One column path delivers a batch about every 5 ns in both; the
  2.5 ns comes from alternating between bank groups. That is also the only place the video could say what a bank
  group is for (the screen shows "32 banks in 8 groups" with no reason).
- Why minor: the spoken pair (3200 against 6400) is true and the range is on screen; this is a better mechanism, not
  an error.
- Fix (replaces the first quoted line, same length): "From one group of banks, a new batch can leave only about every
  five nanoseconds, in DDR4 and DDR5 alike: DDR5 doubled the batch, not the pace."
  Then screen item 2 adds: "same bank group: one batch per 5 ns (DDR4 and DDR5); alternating groups: 2.5 ns at
  DDR4-3200 and DDR5-6400 [vendor spec]", and item 4's label becomes "32 banks in 8 groups: reads alternate groups to
  keep the pins busy". The graphics line then compares like with like if its screen label adds GDDR6's same-group
  figure, if the gddr notes have it; otherwise leave it as is.

**m2. 3.4: "between bursts" does not describe the full-load bar it is spoken over**

> "The largest part of the gap is the wire: DDR5's pins drive a higher voltage into termination, and their circuits stay powered between bursts."

- What is wrong: the bars are streaming at 100 % load, where there is no time between bursts. The 2.8 pJ/bit
  "standing" segment is the I/O-rail background of all 20 chips, half of them in the rank that is not being read
  (10 × 60.4 mW + 10 × 54.9 mW). The mechanism is "powered whether or not that chip is sending", and at full load it
  is mostly the other rank.
- Why minor: the number and the split are right (wire 8.49 of 15.40 pJ/bit, 55 %; without the estimated host-PHY
  difference still 49 %, the largest part).
- Fix (same length): "…DDR5's pins drive a higher voltage into termination, and their circuits stay powered whether
  or not they are sending." Screen label for the 2.8 segment: "I/O rail, standing (all 20 chips, both ranks)".

**m3. 3.6: the capacity gap is attributed to the LPDDR limit, but per module the two are equal**

> "What it keeps from LPDDR is the limit: one package on each channel, and no second module."
> "So a processor with eight SOCAMM2 modules tops out around one and a half to two terabytes."
> "A DDR5 socket holds three, or six with two modules per memory channel."

- What is wrong: with 256 GB parts on both sides, a SOCAMM2 module and an RDIMM hold the same. The 2 TB against 3 TB
  comparison at one module per channel is eight modules against twelve, a platform choice, as the Detail admits. The
  limit that "So" points to shows up per wire: eight SOCAMM2 modules use 1,024 data wires for 1.5–2 TB (1.5–2 GB per
  wire); the DDR5 socket uses 768 for 3 TB (4 GB per wire) or 6 TB (8 GB per wire).
- Why minor: the direction and the numbers are right; only the causal "So" is loose.
- Fix (screen only, no words): under the two capacity bars add "GB per data wire: SOCAMM2 1.5–2; DDR5 4 with 1 module
  per memory channel, 8 with 2 [model]". This matches the "per data wire" bandwidth line already in item 3 and makes
  the trade explicit: 1.5× the bandwidth per wire, a half to a quarter of the capacity per wire.

**m4. 4.5: the yield sentence still reads as a bad bond scrapping the package**

> "But one bad bonding step can still scrap the stack, and once mounted, the whole package with it."

- What is wrong: grammatically the subject of both halves is the bad bonding step. Stacks are tested before mounting,
  so a bad die-to-die bond scraps a stack; what takes the package is a stack that fails after mounting. The screen
  says this correctly; the speech does not.
- Fix (+3 words): "But one bad bond can still scrap the stack, and a stack that fails once mounted takes the whole
  package with it." If the budget cannot take it, cut the second half and leave it to the screen: "But one bad
  bonding step can still scrap the stack." (−7 words).

**m5. 4.6: SPHBM4 leaves without its cost**

> "A sibling goes the other way: SPHBM4 uses five hundred and twelve wires, each four times faster, serialized in the base die."
> "That needs no silicon under the wires and reaches farther, so stacks can sit back from the processor's edge."

- What is wrong: every other variant exits with what it gives up. Four times the rate on organic wiring gives back
  what 4.2 credited to HBM ("no termination and no heavy equalisation"): serializers and stronger transceivers at
  both ends, so more I/O energy per bit and some added delay. An expert expects that sentence, and it follows from
  the video's own 3.1 and 4.2.
- Fix (screen, no words): item 4 adds "faster wires need stronger transceivers: more I/O energy per bit [estimate]".
  Spoken alternative if words are found (+6): "…and reaches farther, at a cost in transceiver power, so stacks can
  sit back from the processor's edge."

**m6. 3.1 / 3.4: GDDR "spends power" but never appears on the energy chart**

> "The transceivers at both ends spend power on that speed…" (3.1); chart note "GDDR7: no public energy figure" (3.4)

- What is wrong: GDDR is the one rung whose stated cost in power is never given a number, although S04 has model rows
  on the same scope (GDDR6 11.4, GDDR7 9.7 pJ/bit at full load, about a third of it host PHY). An expert would ask
  where it sits; the answer (between LPDDR5X and DDR5, about twice LPDDR5X in the package) supports the story.
- Why minor: a choice of scope; the S04 GDDR rows rest on more estimates than the others.
- Fix (optional, screen only): replace the note with a hatched bar "GDDR6 ≈ 11 pJ/bit [model, mostly estimates]", or
  keep the note and say why: "GDDR7: no public energy figure; our rough model puts GDDR6 near 11 [model]".

**m7. 5.1: the cloud motivation is a pooling argument, and pooling is never named**

> "In that same cloud… the typical virtual machine never touched half the memory it rented."
> "Idle bytes need room, not a fast path, and a processor runs out of memory pins first."

- What is wrong: the cited study's remedy for untouched and stranded memory is a pool shared by several servers; a
  private expander in one server only adds slower capacity. The script's reasoning (untouched bytes tolerate a slow
  tier) is valid, but an expert will notice that the main system-level reason for CXL memory in that paper is absent.
- Fix (screen only): item 2 adds "one device can serve several servers (pooling) [paper]".

**m8. 3.6: the server-LPDDR trade omits protection, and the silent strip does not say what is lost**

> Screen item 5: "768 GB raw, 720 GB usable [vendor spec]; likely check bits [estimate]"

- What is wrong: for a server architect the first objection to LPDDR modules is error protection: wide packages on
  16-wire channels, no extra check chips, so no equivalent of 2.5's "survive a whole chip failing" has been shown.
  The strip shows a sixteenth set aside but not what it buys compared with DDR5's quarter.
- Why minor: no source in the notes describes the scheme, so nothing can be claimed aloud.
- Fix (screen only): next to the strip, "DDR5 RDIMM: 25 % check bits, survives a failed chip (2.5); here 1/16, scheme
  not published [vendor spec; estimate]". States the comparison without claiming a mechanism.

### Nit

**n1. 2.5: "DDR5's sixteen-bit prefetch"** contradicts the project's own draft-5 decision (F22: internal prefetch
depth is an implementation choice; 1.3 says "each read fetches sixteen bits per pin"). Fix: "DDR5's sixteen-bit batch
means a burst of sixteen transfers on each wire; …" (same length).

**n2. 2.3: "up to twenty loads on each wire"** describes a module that does not exist (every module with 20 chips per
channel has an RCD). Fix: "…every chip on a channel listens to them: without help, up to twenty loads on each wire."
(+2 words), or leave it; the screen's collapse into the RCD carries it.

**n3. 3.4 screen item 6: "×5 / ×4 / ×2"** is a ratio chart. Draw the tenth-load bars in pJ/bit beside the full-load
ones (106.5, 26.4, 9.6 against 21.9, 6.5, 4.6 [model]); the widening gap is then visible in real units. Note that the
LPDDR5X module's tenth-load value has the widest band in S04 (9–53 pJ/bit; it depends on how deep the idle dies
sleep), so show its band or the label "depends on idle state".

**n4. 4.4 screen item 5:** the HBM3E bar is the only one whose pattern opens a row every 128 B, which is disclosed.
Put the footnote on the bar itself rather than under the chart, since it explains why 7.1 sits above 6.5.

**n5. 4.3: "about one and a half times as fast as a DDR5 pin"** is against DDR5-6400 while 2.6 has just shown
12,800 MT/s on a DDR5 module's host wires. The screen says "DDR5-6400 pin"; that is enough, no spoken change.

**n6. 1.1: "Refresh commands pause the whole die"** is the all-bank case, and the next line and screen item 4 qualify
it. Fine as is; if a word is free: "A refresh command pauses the whole die".

## What an expert would learn

- The capacity-matched energy comparison in 3.4: standby power per chip turned into pJ per delivered bit, and the
  split of the DDR5-to-LPDDR5X gap into driving bits, standing I/O rail, core standby and RCD. Most engineers quote
  the rail voltages and stop; the 80 mW per idle DDR5 chip on the I/O rail is not widely appreciated.
- The "atom" rule (wires × beats fixed) as one explanation for DDR5's two half-width channels, LPDDR's 16-wire
  channels and HBM3's 32-wire halves.
- The data buffer's two lives: LRDIMM for capacity, MRDIMM for bandwidth.
- HBM organisation at die level: four dies per rank, four channels each, eight independent small memories per die, so
  height adds capacity and not bandwidth; and the per-die ratios beside the per-stack headline.
- 4.4's honest scoping: most of HBM's energy is inside the stack, about 0.3 pJ of about 4 crosses to the processor,
  and HBM is not ahead of LPDDR5X per bit. It is chosen for terabytes per second beside one processor.
- Seconds to read the whole memory once as the single axis that orders every tier in 6.2.

## Where it is weakest

1. **Energy (3.4, 4.4).** The central numbers are the project's own model with estimated host PHY, RCD, regulator
   loss and a 0.75 typical factor, and the HBM3E bar rests on one telemetry reading of unpublished scope. The tags and
   footnotes say so and the spoken conclusions are robust to the bands, but this is where an expert will push
   hardest. The wording should stay as careful as it is now; m2 and n3–n4 tighten it.
2. **The array pace (1.3).** The thesis line "rows open at about the same speed" is solid; the column-pace line is
   supported by one chosen pair of grades. m1 puts it on the 5 ns same-group cycle, which is the real invariant.
3. **Act 5.2.** Short, and its one mechanism number is the least representative in the script (M1).
4. **Costs that are only on screen:** protection on LPDDR modules (m8), SPHBM4's transceiver cost (m5), pooling (m7).
   None is wrong; each is the first thing a specialist in that area would ask.

## Counts

| Severity | Count |
|---|---|
| Blocking | 0 |
| Major | 1 |
| Minor | 8 |
| Nit | 6 |

## The 3 most important fixes

1. **M1, 5.2:** restore the qualifier: "No refresh, and a read from a small block costs about a hundredth of the
   energy of an off-chip one." (+3 words), with the screen note "larger blocks cost more per read [estimate]".
2. **m1, 1.3:** state the pace on the same-bank-group cycle: "From one group of banks, a new batch can leave only
   about every five nanoseconds, in DDR4 and DDR5 alike: DDR5 doubled the batch, not the pace." (same length), and
   say on screen what bank groups are for.
3. **m2, 3.4:** "…and their circuits stay powered whether or not they are sending." (same length), with the standing
   segment labelled "all 20 chips, both ranks".
