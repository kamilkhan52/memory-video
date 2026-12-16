# Round 6 decisions (binding) — script draft 6, 2026-12-16

Reports: `r6_accuracy.md` (see section A below), `r6_architect.md` (Fable 5.2: 0 blocking / 1 major / 11 minor / 4 nit),
`r6_viewer.md` (0 / 2 / 20 / 8), `r6_narrative.md` (0 / 3 / 13 / 4). The architect's M1 and the viewer's V2 are one
issue (SOCAMM2's verdict and cost), so the majors are five issues (I1–I5) plus any accuracy majors (section A). The
round is **not clean**.

**General rule.** Apply every major with the exact text given here (light grammatical fitting allowed); apply the
accepted minors and nits; every changed or new fact keeps or gets its fact-sheet row (add a "**Draft 7:**" note to the
row naming the decision). **Majors take priority over the word budget.** Word budget for draft 7: **4,060–4,150**
(`python3 tools/split_narration.py --check`). If over, cut in this order: narrative m6 (4.4 capacity clause moves to
its own short cue or to screen), the 4.6 "like a processor's" clause, the 2.6 clause "and the full gain only with both
ranks busy" (to screen), the 2.3 CKD sentence (to screen, viewer n8). Never cut a cost line.

## Majors

**I1. SOCAMM2: say the wire count and give the cost in the video's units (architect M1, viewer V2).**
3.6, replace the verdict and the cost line with:
- "On the wire card: three times a server module's bandwidth, on twice the data wires, and replaceable again." [F96]
  (drops "with module-sized capacity", which undercut the cost — viewer V2)
- "What it keeps from LPDDR is the limit: one package on each channel and no second module, so one processor's
  SOCAMM2 stops at about one and a half terabytes, where a DDR5 socket with two modules per memory channel holds six."
  [F93] [F168] [new F182]
New fact row **F182**: "One processor with eight SOCAMM2 modules: up to 1.5 TB (NVIDIA Vera, S-LP-20: 'Up to 1.5 TB
SOCAMM') [vendor spec]; a DDR5 socket with two modules per memory channel: up to 6 TB (AMD EPYC 9005, S-DDR-23:
'MAX MEM (2DPC) 12/6TB') [vendor spec]; at two modules per channel the DDR5 rate is lower (2.2)". On screen, item 4
gains: "one processor, 8 SOCAMM2: up to 1.5 TB [vendor spec]" against "DDR5 socket, 12 memory channels × 2 modules:
up to 6 TB, at a lower rate [vendor spec]"; item 3 gains a small line: "per data wire: SOCAMM2 1.2, RDIMM 0.8, MRDIMM
1.6 GB/s [model]" (arithmetic in Detail: 153.6/128, 51.2/64, 102.4/64).
Declined: architect m9 screen label "no whole-chip correction at this overhead [estimate]" (the maker does not
describe the scheme; an estimate about protection is too easy to misread as a fact).

**I2. State the idle-power principle before the energy numbers; split "most of the gap" (viewer V1, architect m1,
viewer m11).** 3.4:
- Replace "Count energy the same way for both, including the processor's end of the wire." with two cues:
  "Every chip also draws power just to stay ready, so the more memory sits behind a wire, the more each delivered bit
  pays." / "So count both the same way, with the same memory per channel, including the processor's end of the wire."
  [F88] [F86]
- "To compare fairly, give LPDDR5X a module with as much memory per channel: about six and a half." →
  "LPDDR5X on a module with as much memory per channel: about six and a half." [F88]
- "In the processor's package, with less memory, under five." → "In the processor's package, with less memory behind
  each wire, under five." [F88]
- "Most of the gap is the wire: DDR5's pins drive a higher voltage into termination, and its chips and the RCD draw
  power busy or not." → two cues: "The largest part of the gap is the wire: DDR5's pins drive a higher voltage into
  termination." / "Much of the rest is the power its chips and the RCD draw, busy or not." [F174]
- 4.4: "That is roughly a third of our DDR5 figure and no lower than LPDDR5X, with about a twentieth of the memory
  behind each gigabyte per second." → two cues: "That is roughly a third of our DDR5 figure, and no lower than
  LPDDR5X." / "And that is with only a twentieth as much memory waiting behind each gigabyte per second." [F113] [F88]
  (direction: HBM's small capacity per GB/s should favour it on idle power, yet it is still no lower than LPDDR5X.)

**I3. LPDDR enters on the phone's problem (narrative M1).** 3.4:
- New first line: "A phone's problem is the opposite of a graphics card's: a small battery, and memory that waits
  most of the time." [F177]
- Then: "Its memory, LPDDR, also runs short, soldered wires, but spends them on energy rather than top speed." [F83]
- Delete "That is why phones, whose memory waits most of the time, use it." Screen item 6: the phone outline appears on
  the tenth-load line instead.
- With viewer m12: "The price is reach and capacity: a half-volt swing leaves little margin for echoes, so one package
  per channel, on a short, clean path." [F168] [F93] (the margin clause is [estimate]; say so in the Detail.)

**I4. 4.3: fewer ratios at the climax (narrative M2, viewer m13, m14).**
- "In one maker's stacks, four dies answer together as a rank, each driving two hundred and fifty-six of the wires." +
  "Each die works them as eight of those halves, each with its own banks." → one cue: "In one maker's stacks, four
  dies answer together as a rank, each driving a quarter of the wires through its own banks." [F111] [F166] [F181]
  (256 wires and eight halves per die stay on screen, item 4.)
- "One accelerator's eight-high stacks held …" → "One accelerator's eight stacks, each eight dies high, held a hundred
  and ninety-two gigabytes in all; its successor's twelve-high stacks, two hundred and eighty-eight." [F112]
- "Per die, that is forty to fifty times a DDR5 chip while its rank answers." + "Shared over all twelve dies, still
  about fifteen times." → one cue: "Even shared over all twelve dies, that is about fifteen times a DDR5 chip per
  die." [F166] (39–49× per answering die stays on screen, item 7.)
- Job line: "On our job, that accelerator allows at most about a hundred and thirteen tokens per second, against the
  server socket's nine." [F124] ("≈ 13×" stays on the tick label.)

**I5. 6.2: say what the diagonals mean (narrative M3).**
- "The diagonals mark the time to read a whole memory once, as for the two tanks." → "The diagonals mark the time to
  read a whole memory once: the shorter it is, the more often each byte can be used." [F154]
- Band line ends: "…seconds for a server socket, over ten for a CXL card, built for bytes that wait." [F154]

## Minors and nits accepted (apply)

Act 0
- Narr m1, 0.1: "And each choice of wire buys something by giving something else up: that is why all four still
  exist."
- Narr m2, 0.2: "Real machines reach about eighty percent of it." (the strip keeps "measured, smaller models").

Act 1
- Arch m2 + m3, 1.3: "DDR5's pins run twice as fast as DDR4's, and each read fetches sixteen bits per pin instead of
  eight." / "Either way, the array hands over one batch about every two and a half nanoseconds; the pins doubled, its
  pace did not." Screen small: "DDR5-4800: 3.3 ns; DDR5-8800: 1.8 ns [model on vendor spec]". 2.5 Detail: the split
  also halves command loading and allows two requests in flight.
- Viewer m1, 1.3: "Graphics memory hands one over about every nanosecond, with rows no faster: its die spends extra
  silicon on a faster path out of the array." (F21 already carries "at a cost in silicon" [estimate].)
  Declined: viewer m10 (tying the 1.7× wafer ratio in 3.3 to that path): F21's note forbids presenting it as the
  cause; the cause of the ratio is not sourced.
- Viewer n7: one clause defining DDR where 1.3 first names DDR4/DDR5, if it fits the budget: "DDR, double data rate:
  two transfers per clock tick." Optional.

Act 2
- Viewer m2, 2.1: "…but every chip on those wires is a load: one more input the signal has to drive."
- Arch m4 + m5, 2.1: "Large server modules use narrower chips, four data wires each: ten of them fill one channel,
  eight for data and two for checking." / "The chips that answer one command together are a rank: here, those ten."
- Viewer m4, 2.5: "So the module's two forty-wire channels work alone, each with its own commands, returning one
  line."
- Viewer m5, 2.3: "Command wires suffer first: every chip on the module listens to them, ten to forty loads on each
  wire." (replaces "The first fix is for the command wires: …"; keep the "first fix" framing in the next line if it
  reads better.)
- Viewer m6, 2.4: "…bigger dies, and stacks of dies we will meet shortly, supplied the capacity instead."
- Viewer m7, 2.5: "DDR5's sixteen-bit prefetch means a burst of sixteen transfers on each wire; on all sixty-four wires
  that would return two cache lines."
- Viewer m8, 2.6: "…sixteen memory channels of them, a third more channels at twice the rate, would allow about
  twenty-three tokens per second, against nine."
- Viewer n2, 2.2: "about seven, and on many sockets fewer".
- Viewer m19 (screen): 2.7 label "energy: compared in Act 3" (not "measured"). Act title cards go into the storyboard.

Act 3
- Narr m4, 3.1: "Next rung: remove the sharing."
- Narr m12 (= viewer m9), 3.2: "At these rates, a board's noise and reflections hurt more than the extra loss, so the
  taller eye won."
- Arch n1 (screen), 3.2: "PAM3 (NRZ mode kept for low rates) [JEDEC via press]" (gddr notes line 320, S-GD-01/03).
- Viewer m20, 3.6: "Shared or private, every wire so far crosses a circuit board or the board inside a chip package,
  and those carry only so many."

Act 4
- Narr m4, 4.1: "The last rung gets bandwidth a different way: many short wires, wide rather than fast."
- Arch n4 (screen), 4.3: the ratio label reads "DDR5-6400 pin".
- Arch m8, 4.4: "Scaled to that measurement, the same split still puts most of it inside the stack."
- Viewer m15, 4.4: "Counted the way we counted DDR5 and LPDDR, for a whole faster stack and the processor's end, it
  comes to about seven picojoules per bit."
- Narr m5, 4.4: "Its rows open no sooner either: closeness saves the wire, not the work inside the memory."
- Narr m7, 4.4: reorder the ending: "HBM is chosen because it alone puts several terabytes per second and hundreds of
  gigabytes beside one processor." / "A ring of graphics memory stops today at about one point eight terabytes per
  second and ninety-six gigabytes." / "HBM gets there because a dozen dies sit behind each thousand wires, and those
  wires fit along about a centimetre of the processor's edge." 4.5 then opens on the edge.
- Arch m6, 4.5: "Yield: dies are tested first and repair logic fixes some faults, but one bad bonding step can still
  scrap the stack, and once mounted, the whole package with it." [F118] [F109] (the hbm notes have no spare-TSV source;
  F109's "test and repair logic" is the basis; "spare vias" not said.)
- Viewer m16 / arch n2, 4.5: "…about half the bits per area of its standard DDR4 die, though on an older process."
  (F119: SK hynix HBM3 vs SK hynix D1z DDR4.) Height reason: none in the hbm notes (only the 720 → 775 µm change), so
  the height line is unchanged.
- Declined: narr m8 (a cost clause for HBM4 / SPHBM4): no sourced cost statement (F122 note, draft 3).

Act 5
- Narr m9 + viewer m18, 5.1: "That steps off the ladder's far end, past even the long shared wires."; 5.2: "At the
  near end, past HBM's short wires, there is no off-chip wire at all: memory on the processor itself."
- Viewer m18, 5.1: "Idle bytes need room, not a fast path, and a processor runs out of pins for memory channels long
  before it runs out of uses for capacity." (or shorter if over budget: "…and a processor runs out of memory pins
  first.")
- Narr m10 + viewer m3, 5.1: "In that same cloud, where memory is half a server's cost, the typical virtual machine
  never touched half the memory it rented."
- Arch m7 (screen), 5.1: "per GB held: ≈ 0.12–0.23 W (CXL module) against ≈ 0.09 W (128 GB RDIMM) [model]", only after
  checking the arithmetic against S04 (write it into the Detail); if it does not check, skip.
- Viewer n6 (screen): cut the silent turnaround item from 5.1's screen (a new concept never spoken).
- Narr m11, 5.3: "That suits our job with one user, where each byte read is used once, and helps less when many users
  share each read."

Act 6
- Arch m10, 6.2: "And all of these DRAMs share one kind of cell and the same factories."

## Declined (with reason)
- Viewer m17 (soften "what a server costs" in 0.1): the cost promise is paid by "half a server's cost" (2.1, 5.1) and the
  wafer ratios; $/GB stays out by decision (2026-12-16).
- Viewer n1 (base die defined in 0.1): defined at first use in 4.3; the screen greys it in 0.1.
- Viewer n3, n4, n5, n8; narr n1–n4: wording preferences; n8 kept as a budget cut candidate.
- Arch m11 (LPDDR4X label "slower periphery, lower leakage"): an unsourced cause on screen.
- Arch m9 (see I1).
- Narr m3, m13: production notes (watch the 2.3–2.5 energy dip in the draft render; time 3.4, 3.6, 4.3, 6.1 from audio
  first). Recorded in the storyboard.

## A. Accuracy (r6_accuracy.md)
(filled in after the report)
