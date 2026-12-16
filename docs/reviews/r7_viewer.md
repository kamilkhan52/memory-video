# Round 7: no-context viewer report

Reviewer: fresh no-context viewer (a capable engineer outside memory). Inputs: `ops/prompts/script_review.md` (brief,
section 3 and the calibration paragraph) and `docs/reviews/r7_viewer_copy.md` (narration and On-screen notes of draft
7; Detail lines and header conventions skimmed, not judged). Nothing else read.

## Overall

I followed the video from start to finish without losing the thread. The thesis lands in the first minute and is
repeated at the right places: same kind of cell, rows that open at about the same speed, and different wires out. The
ladder (shared wire, private wire, thousands of short wires, then past both ends) gives every family a reason to
appear. The job counter (tokens per second as a ceiling) and the wire card make the comparisons concrete, and the
closing "seconds to read the whole memory once" works as a final form of the job. The idle-power principle ("every
chip also draws power just to stay ready") set up in 3.4 pays off twice, in 4.4 (HBM) and 5.1 (CXL). That is the
best thread in the energy story.

I found no place where I could not follow the next step and no place where I came away with a wrong conclusion, so I
report nothing as blocking or major. The weakest stretches are explanations, not structure:
- 4.4: the step from "a little under four picojoules" (design study) to "about seven" (measured HBM3E) is the one place
  I had to take a number on trust without knowing why it moved.
- 5.2: SRAM is introduced with its costs only. The narration never says what it buys.
- 4.6: "logic process" is used before 5.3 explains why DRAM-process logic is weak, and "reaches farther, so more stacks
  could fit" skips a step.

The densest scenes are 2.1 (eight new ideas in ten cues), 3.4 (sixteen cues, many numbers) and 4.3. They can be
followed with the screen's help, but they are where I would rewind.

## Findings

### Blocking
None.

### Major
None.

### Minor

**m1. 4.4, the HBM energy derivation.**
Quoted: "Scaled to that measurement, the same split still puts most of it inside the stack." / "Counted the way we
counted DDR5 and LPDDR, for a whole faster stack and the processor's end, it comes to about seven picojoules per bit."
Problem: I heard a design study say under 4 pJ/bit, then a measured 250 W, then "scaled … same split", then 7. "Scaled
to that measurement" sounds like a second, independent result. "A whole faster stack" does not tell me why the number
nearly doubled. I accepted the 7 but could not say where it came from.
Fix: "If that measured power splits the way the design study does, most of it is still spent inside the stack." and
"Measured on a real, faster part and counted like DDR5 and LPDDR, including the processor's end, it comes to about
seven picojoules per bit, not four."

**m2. 5.2, SRAM's gain is never spoken.**
Quoted: "On-chip SRAM holds a bit in six transistors and no capacitor: no refresh, and a read that does not destroy the
bit."
Problem: in the narration, everything after this line is a cost (ten times less dense; a whole rack holds less than
one accelerator). I came away wondering why anyone builds a rack of SRAM-only chips. The 5 pJ against 640 pJ is on
screen only. Every other family enters with what it buys, but SRAM does not, and the 6.2 recap leaves it out too.
Fix (about word-neutral): "On-chip SRAM holds a bit in six transistors and no capacitor: no refresh, and a read that
costs about a hundredth of the energy of an off-chip one."

**m3. 4.6, "logic process" before it is explained.**
Quoted: "At most makers its base die moves to a logic process, with lower-voltage transistors and room to route that
many wires."
Problem: until 5.3 ("DRAM-process logic is weak") I did not know that DRAM and processors are made on different kinds
of process. In 4.6 "logic process" sounds like jargon, and the reason for the move does not land.
Fix: "At most makers its base die moves to a logic process, the kind processors are made on, with lower-voltage
transistors and room to route that many wires."

**m4. 4.6, why longer reach means more stacks.**
Quoted: "That needs no silicon under the wires and reaches farther, so more stacks could fit around a processor."
Problem: the link between reach and stack count is missing. In 4.5 I learned that the edge is full, but the narration
does not say that longer wires let stacks sit away from the edge.
Fix: "That needs no silicon under the wires and reaches farther, so stacks need not all crowd the processor's edge, and
more could fit around it."

**m5. 2.5, "whole-chip protection" is undefined, so its cost is a jump.**
Quoted: "And the split doubles the check chips: to keep whole-chip protection, each channel needs its own, a quarter
more chips instead of an eighth."
Problem: "whole-chip protection" is never defined. "Each channel needs its own" what? I had to work out "two check
chips" from 2.1. The screen shows a chip going dark, which helps, but the sentence carries three steps.
Fix: "And the split doubles the check chips: to survive a whole chip failing, each channel needs its own two check
chips, a quarter more chips instead of an eighth."

**m6. 1.3, the array's pace looks like a law of physics and then is broken.**
Quoted: "Either way, the array hands over one batch about every two and a half nanoseconds; the pins doubled, its pace
did not." then "Graphics memory hands one over about every nanosecond, with rows no faster: its die spends extra silicon
on a faster path out of the array."
Problem: first I took 2.5 ns to be a limit of the array, then graphics memory beats it by 2.5×. I could follow, but
it reads as a contradiction until I see that the pace is a cost choice and not a limit.
Fix: "Either way, the array hands over one batch about every two and a half nanoseconds: DDR5 doubled the batch, not
the pace." then "Graphics memory pays for a faster pace, one batch about every nanosecond, with extra silicon on the
path out of the array; its rows open no faster."

**m7. 2.1, "two of those channels" refers back more than a minute.**
Quoted: "A server module carries two of those channels, each with eight more wires for error checking."
Problem: 1.4 lies between this line and where the channel was defined, and 2.1 then stacks memory channel, x4 chips,
rank, two ranks, two modules, load, socket and yardstick into ten cues. "Those channels" made me stop to look for the
referent.
Fix: "A server module carries two of the thirty-two-wire channels we just built, each with eight more wires for error
checking."

**m8. 2.7 (screen), the wire card formula does not match the 1.4 formula.**
Quoted (screen): "2 channels × (32 + 8) wires × 6.4 Gb/s" → "51.2 GB/s".
Problem: 1.4 taught me "data wires × Gb/s ÷ 8". Applied to the card row, it gives 2 × 40 × 6.4 ÷ 8 = 64, not 51.2. A
viewer who checks will think the card is wrong. The same question arises for "twelve memory channels" of 80 wires at
about 600 GB/s in 2.1.
Fix (screen): "2 channels × 32 data wires (+ 8 check) × 6.4 Gb/s"; in 2.1 item 6 add "64 data wires each".

**m9. 3.6, why SOCAMM2 stops at 1.5 TB.**
Quoted: "So one processor's SOCAMM2 stops at about one and a half terabytes, where a DDR5 socket with two modules per
memory channel holds six."
Problem: I learned that each channel holds one package and no second module, but not how many modules a processor
takes. Without that, I could not tell whether the limit was module size or module count.
Fix: "So one processor, with eight SOCAMM2 modules, stops at about one and a half terabytes, where a DDR5 socket with
two modules on each of its twelve memory channels holds six."

**m10. 4.3, the per-die ratio has no "so what".**
Quoted: "Even shared over all twelve dies, that is about fifteen times a DDR5 chip per die."
Problem: I heard the number but not what it rebuts. I worked out that it answers "it's only because there are twelve
dies", but the narration does not say so.
Fix: "Even shared over all twelve dies, that is about fifteen times a DDR5 chip per die: the gain is the wider exit, not
just more dies."

**m11. 3.4, "terminated to ground / to the supply".**
Quoted: "Its lines are terminated to ground, so a zero draws no current; DDR5 terminates to the supply, where the zero
is the costly level."
Problem: in 2.2, termination was "resistors … absorb the pulse". It never said where the other end of the resistor
goes, so a software engineer will not see why the zero costs nothing.
Fix: "Its termination resistors connect to ground, so a zero draws no current; DDR5's connect to the supply, so there
the zero is the costly level."

**m12. 2.2, "in each slot one chip per rank".**
Quoted: "A pulse travelling down the bus passes every slot, and in each slot one chip per rank."
Problem: I could not parse whether this meant one chip, or one per rank in every slot. It matters because the next
line counts loads.
Fix: "A pulse on one data wire passes every slot, and in each slot it reaches one chip of every rank."

**m13. 0.2, "about eighty percent" against the 60 % shown for servers.**
Quoted: "Real machines reach about eighty percent of it."
Problem: the screen shows that the measured server reached about 60 % of rated bandwidth. When I hear 80 % I apply it
to every later counter, including the server sockets, where it overstates.
Fix: "Measured machines reach about sixty to eighty percent of it."

**m14. 4.4, the "twentieth" line does not say why it matters.**
Quoted: "And that is with only a twentieth as much memory waiting behind each gigabyte per second."
Problem: 3.4's principle (memory waiting behind a wire costs every delivered bit) is about two minutes back. Without a
pointer I did not see that this should have favoured HBM.
Fix: "And that is with only a twentieth as much memory idling behind each gigabyte per second, which should have
favoured it."

### Nit

**n1. 0.1** "One stack of high bandwidth memory, a dozen dies on a base die, …": "base die" is unexplained until 4.3.
Fix: "…a dozen memory dies on a base die that talks to the processor, …".

**n2. 1.2** "A bank is one such array with its own sense amplifiers": "array" appears here for the first time. Fix: "A
bank is one grid of these rows with its own sense amplifiers, and a chip has many."

**n3. 1.2** "a bank waits about forty-five to sixty nanoseconds before its next row": after "fourteen to sixteen" I
wondered why the gap is three times longer. Fix: "…before its next row, because the old row must be restored and
closed first."

**n4. 2.4** "it ran at twenty-four hundred instead of twenty-one hundred": no unit is spoken (the dial shows it). Fix:
"…at twenty-four hundred million transfers per second instead of twenty-one hundred."

**n5. 3.1** "twenty-eight gigabits per second for every bit of bus width": an odd unit, and I wondered why it is not
"per wire". Acceptable as is. If room: "…on each bit of its bus, against six point four per DDR5 wire."

**n6. 4.2 / 4.3 (screen)**: the narration says HBM3 signals at 0.4 V, and the HBM card shows "I/O supply 1.1 V" next to
LPDDR's 0.5 V. For a moment I thought HBM's wire was "higher voltage than LPDDR". The card does say "signal swing only
0.4 V". Fine; make the swing the larger label.

**n7. 4.5** "a twelve-high stack would yield only eighty-nine.": "percent" is missing in speech, so it sounds like 89
stacks. Fix: "…would yield only eighty-nine percent."

**n8. 4.6 → 5.1 → 5.2**: the order runs near end (HBM), then far end (CXL), then near end again (SRAM). The signposts
("far end", "near end") rescue it. No change needed.

**n9. 6.2** "HBM was forecast to take about a fifth of all DRAM wafers…": the supply argument is new in the final
minute. It lands because of the wafer ratios in 3.3 and 4.5. A pointer would make it land faster: "Recall that a
gigabyte of HBM takes about three times the wafer: HBM was forecast…".

## Terms used before they are explained
- "base die" (0.1): explained in 4.3. The grey base die on screen in 0.1 helps.
- "array" (1.2): never defined. Inferred from "row" and "bank".
- "pins" vs "wires": used interchangeably throughout. Harmless for an engineer.
- "whole-chip protection" (2.5): never defined in speech (see m5).
- "terminated to ground / to the supply" (3.4): termination was defined only as "resistors that absorb the pulse"
  (see m11).
- "I/O" (3.4): not defined. Fine for engineers.
- "logic process" (4.6): explained only by contrast in 5.3 (see m3).
- "serialized" (4.6): fine for an EE, vague for a software engineer.
- "memory controller" (5.1): defined there, but "controller" appears earlier on screen in 3.4 ("processor's end").
  Harmless.
- "a read that does not destroy the bit" (5.2): DRAM's destructive read was implied in 1.2 ("writes it back") but never
  named. Most viewers will connect it.
- Everything else that matters (die, refresh, row, bitline, sense amplifier, bank, prefetch, burst, channel, cache line,
  atom, DIMM, rank, load, stub, on-die termination, eye diagram, RCD, LRDIMM, MRDIMM, ECC, TSV, 3DS, clamshell, NRZ,
  PAM3/PAM4, interposer, Wide I/O, CAMM2, CXL, PIM) is defined at or before first use.

## Jumps in logic
1. **1.3:** the array's 2.5 ns pace is presented as fixed, then graphics memory beats it. The "silicon" explanation comes
   in the same line, but the cost only lands in 3.3 (m6).
2. **2.5:** "to keep whole-chip protection, each channel needs its own" leaves out why per-channel protection needs two
   check chips (m5).
3. **3.6:** "one package per channel, no second module" → "stops at 1.5 TB" leaves out the module count per processor
   (m9).
4. **4.4:** 4 pJ/bit (design study) → 7 pJ/bit (measured), with "scaled … same split" in between (m1).
5. **4.6:** "reaches farther" → "more stacks could fit" (m4).
6. **5.2:** SRAM enters without a gain, so the rack of SRAM chips has no motive (m2).
7. **6.2:** the wafer-supply conclusion is a new kind of argument (economics across machines) in the last minute (n9).

## What felt like a list
- **4.5** "Width… Height… Heat… Yield… Density…": an explicit list. It is well signposted ("bounded on every side") and
  each item has a mechanism, so it works. Height is the weakest item: it has no reason (see "What I wanted to know").
- **6.2** the five "bought … paid in …" lines: list-like by design. As a recap it works and is the right length.
- **3.4** reads as a parade: half a volt, ground termination, idle I/O, standby, three pJ/bit numbers, the array, the
  wire, the rest, tenth load, DDR6, the price. Each line is justified, but sixteen cues in one scene is the longest
  stretch without a change of picture or idea.
- **2.1** is a run of definitions (two channels, check wires, memory channel, x4 chips, rank, two ranks, two modules,
  load, socket, yardstick).
- **3.6** is a parade of names (CAMM2, LPCAMM2, SOCAMM2, with standard years).

## What was boring
Very little; the counters and the "what it gives up" endings keep it moving.
- **2.3–2.4** (RCD, LRDIMM) is the lowest-energy stretch: historical DDR4 numbers (2,400 vs 2,133) for a buffer that
  "DDR5 servers mostly dropped". It is saved by "Remember this buffer; it comes back", which pays off well in 2.6.
- The middle of **3.4** (from "A DDR5 server module: about twenty-two" to "Much of the rest…") is number-dense. I would
  rely on the bars here.
- **4.3**'s middle (channels, halves, ranks, dies per stack, two capacity numbers) is heavy before the payoff ("Now the
  opening adds up"), which is the best moment in the video.

## What I wanted to know
- Why SRAM-based inference chips exist at all, given the narration lists only their costs (m2).
- Why HBM's work inside the stack costs more per bit than DDR5's array read (3.4 says reading the array costs about 2
  pJ in both; 4.4 says most of HBM's 4 to 7 is inside the stack). Is it the long trip through the die and down the
  TSVs?
- Why HBM's package height is fixed at 775 µm. A sourced one-clause reason would help, if there is one.
- Latency across families: only DDR5 (115 ns) and CXL (> 200 ns) get load latencies; HBM gets "rows open no sooner".
  Is a GPU's memory latency higher or lower than a CPU's?
- Price per gigabyte in dollars: the hook promises "what a server costs", and wafer ratios are given (1.7×, 3×), but
  no $/GB comparison across DDR5, LPDDR, GDDR and HBM.
- Why servers do not simply use in-package LPDDR like the laptop in 3.5. The answer is implied (capacity fixed, pins at
  the edge, then SOCAMM2), but never said in one sentence.
- What happens to tokens per second with many users. 0.2 says one read serves them all; a single "with N users, the
  same read makes N tokens" would show why capacity buys throughput.

## The 5 takeaways I would tell a colleague
1. All DRAM (DDR, LPDDR, GDDR, HBM) stores bits in the same one-transistor, one-capacitor cell, and rows open in about
   15 ns everywhere. The 200× bandwidth gap between a DDR5 chip and an HBM stack comes from the wires out of the die:
   how many there are, how fast they run, and how many chips share each one.
2. Shared wires (DDR on DIMMs) buy capacity you can add and replace, but every chip on the wire is a load that reflects
   the signal, so speed falls as you add modules. Buffers (RCD, LRDIMM, MRDIMM) trade extra chips, power and price for
   speed or capacity, and the most recent buffered module (MRDIMM) doubles bandwidth only at one module per memory
   channel.
3. Private wires: GDDR puts one chip on each wire and runs it about four times faster (PAM3 signalling at the top end),
   but bus width caps capacity at about 96 GB. LPDDR spends its short wire on energy (a low voltage, a free zero, I/O
   that switches off when idle) at about a third of DDR5's energy per bit, but allows one package per channel, so
   capacity is fixed or, with SOCAMM2 modules, tops out around 1.5 TB per processor.
4. HBM gets terabytes per second from thousands of short wires on silicon. It is not much more frugal than LPDDR (about
   7 pJ/bit) and not lower latency. It wins because it alone puts TB/s and hundreds of GB beside one processor. Its
   price is stacking (processor edge, height, heat, yield, about 3× the wafer per GB), and that takes bits away from
   everyone else's memory.
5. For LLM decoding, tokens per second for one user is at most bandwidth ÷ model size, and capacity sets how many users
   fit. Big machines combine tiers (HBM, then LPDDR, then flash; CXL for idle bytes, at the cost of latency and
   energy), and "time to read the whole memory once" tells you what each tier is for.

## Counts

| Severity | Count |
|---|---|
| Blocking | 0 |
| Major | 0 |
| Minor | 14 |
| Nit | 9 |

## The 3 most important fixes
1. **4.4 (m1):** say plainly that the 7 pJ/bit is a measured, faster part counted like DDR5 and LPDDR, and that the
   inside-the-stack split is the design study's split laid over the measurement: "If that measured power splits the
   way the design study does, most of it is still spent inside the stack." / "Measured on a real, faster part and
   counted like DDR5 and LPDDR, including the processor's end, it comes to about seven picojoules per bit, not four."
2. **5.2 (m2):** speak SRAM's gain so it enters like every other family: "…no refresh, and a read that costs about a
   hundredth of the energy of an off-chip one."
3. **4.6 (m3, m4):** define "logic process" where it is first used ("the kind processors are made on") and close the
   reach-to-stacks step ("so stacks need not all crowd the processor's edge, and more could fit around it").
