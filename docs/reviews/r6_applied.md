# Round 6: how the decisions and findings were applied (script draft 7, 2026-12-16)

Draft 7: **4,277 narration words, 260 cues, about 32.4 min at 132 wpm** (calibrated from TTS on 2026-12-16: 610 words →
277 s). Budget 4,060–4,150 (`r6_decisions.md`): **127 words over** after every cut in the decisions' cut order (see
"Word count" below). Draft 6 had 4,127 words and 257 cues. Counter: `python3 tools/split_narration.py --check` (last
line; it still prints minutes at 128 wpm, 33.4). Scene targets reset from the word counts at 132 wpm; they sum to
32:10. Longest cues 26 words (1.4, and 2.3's RCD line). Two new fact rows, F182 (I1) and F183 (accuracy A-m8); 52 existing
rows carry a "**Draft 7:**" note; no row retired. The fact sheet's Conflicts section has a new "Round 6" block. Files
edited: `docs/script.md`, `docs/fact_sheet.md`, `docs/studies/s06_map.md` (nit n8 only), this file. No source file
needed a new entry: both F182 quotes were checked in the notes ("Up to 1.5 TB SOCAMM", `docs/sources/lpddr.md` S-LP-20;
"MAX MEM (2DPC) 12/6TB", `docs/sources/ddr.md` S-DDR-23).

## Majors (`r6_decisions.md`)

| Id | How it was applied (final text) |
|---|---|
| I1 | 3.6, exact text, the cost line split at "so" into two cues (41 words as one): "On the wire card: three times a server module's bandwidth, on twice the data wires, and replaceable again." [F96] / "What it keeps from LPDDR is the limit: one package on each channel, and no second module." [F93] [F168] / "So one processor's SOCAMM2 stops at about one and a half terabytes, where a DDR5 socket with two modules per memory channel holds six." [F182]. New row F182 with the two quotes the decision names. Screen item 3 gains "per data wire: SOCAMM2 1.2, RDIMM 0.8, MRDIMM 1.6 GB/s [model]" (Detail: 153.6/128, 51.2/64, 102.4/64); item 4 gains the two capacity bars "one processor, 8 SOCAMM2: up to 1.5 TB [vendor spec]" against "DDR5 socket, 12 memory channels × 2 modules: up to 6 TB, at a lower rate [vendor spec]". Claim line and Detail rewritten; the "close to the processor" explanation is gone with the clause. Architect m9's protection label declined, as decided. |
| I2 | 3.4: "Every chip also draws power just to stay ready, so the more memory sits behind a wire, the more each delivered bit pays." [F86] [F88] / "So count both the same way, with the same memory per channel, including the processor's end of the wire." [F88] / "LPDDR5X on a module with as much memory per channel: about six and a half." / "In the processor's package, with less memory behind each wire, under five." / "The largest part of the gap is the wire: DDR5's pins drive a higher voltage into termination." / "Much of the rest is the power its chips and the RCD draw, busy or not." [F174]. 4.4: "That is roughly a third of our DDR5 figure, and no lower than LPDDR5X." [F113] / "And that is with only a twentieth as much memory waiting behind each gigabyte per second." [F113] [F88]. F174's note gives the module-pair split behind "largest part" (wire 54 %) and "much of the rest" (core 18 % + RCD 14 % = 70 % of the remaining 46 %). |
| I3 | 3.4 opens: "A phone's problem is the opposite of a graphics card's: a small battery, and memory that waits most of the time." [F177] / "Its memory, LPDDR, also runs short, soldered wires, but spends them on energy rather than top speed." [F83]. "That is why phones, whose memory waits most of the time, use it." deleted; the phone outline appears on the tenth-load line (item 6; that line now cites [F88] [F177]). Price line: "The price is reach and capacity: a half-volt swing leaves little margin for echoes, so one package per channel, on a short, clean path." [F168] [F93]; the Detail and F168 say the margin clause is [estimate]. |
| I4 | 4.3, exact text: "In one maker's stacks, four dies answer together as a rank, each driving a quarter of the wires through its own banks." [F111] [F166] [F181] / "One accelerator's eight stacks, each eight dies high, held a hundred and ninety-two gigabytes in all; its successor's twelve-high stacks, two hundred and eighty-eight." [F112] / "Even shared over all twelve dies, that is about fifteen times a DDR5 chip per die." [F166] / "On our job, that accelerator allows at most about a hundred and thirteen tokens per second, against the server socket's nine." [F124]. 256 wires and 8 halves per die (item 4), 39–49× per answering die (item 7) and "≈ 13×" (tick label) stay on screen. Claim line, Detail and the "The job" convention updated. |
| I5 | 6.2: "The diagonals mark the time to read a whole memory once: the shorter it is, the more often each byte can be used." [F154]. With A-m9 the band line is two cues (32 words as one): "Hundredths of a second for HBM and GDDR, up to about a second and a half for LPDDR." / "Seconds for a server socket, over ten for a CXL card, built for bytes that wait." [F154]. The "Seconds to read…" convention updated. |

## Accuracy (section A, all accepted)

| Id | Applied |
|---|---|
| A-m1 | 3.4 item 4: "the wire (I/O rail, termination, processor's end): 10.0 of 21.9 [model]"; the RCD (2.2) is its own segment inside "chips and RCD, busy or not". F88's screen value and the 3.4 Detail updated (10.0 = I/O rail and termination 7.5 + host PHY 2.5). |
| A-m2 | 4.4 chart footnote: "DDR5, LPDDR5X: datasheet currents, scaled to typical (estimate); HBM3E: measured, scope not published". The 3.4 tag never said "worst case" ("[model on datasheet values + estimates]"); its Detail now states the 0.75 scaling and the worst-case corner. |
| A-m3 | 3.4 inset on the bars' basis: "array, per bit (core rail): DDR5 2.4 / LPDDR5X 2.1 pJ"; "output driver (I/O rail): 2.8 / 0.3 pJ [model on datasheet values]"; the maxima moved to the Detail; F174's value cell updated. |
| A-m4 | Superseded by I2 (two cues). |
| A-m5 | 2.1: "Many server modules use narrower chips, four data wires each: ten of them fill one channel, eight for data and two for checking." |
| A-m6 | 2.5 screen: "9x4 modules (9 chips per channel, 32 + 4 wires): 12.5 %, weaker correction [vendor spec; model]" (F52). |
| A-m7 | "…only their clock, the wire that reaches every chip, gets a driver: the CKD." The wording is in 2.3's screen item 4: the line itself was moved to screen by the cut order (viewer n8). |
| A-m8 | 2.1: "The memory in most servers and desktop PCs is DDR, on a plug-in module called a DIMM." It now carries a marker, [F183], a new [estimate] row (servers in the notes take RDIMM/3DS/MRDIMM; desktops UDIMM; many laptops solder LPDDR5X). |
| A-m9 | With I5 (above). |
| A-m10 | 6.2 screen: "MI455X (announced, August 2026): 432 GB, 23.3 TB/s [press]", plotted in the HBM band; Detail: 432 ÷ 23,300 = 0.019 s, S-HBM-25 quote; source line adds ServeTheHome on AMD MI400. |
| n1 | 4.2 item 4: "1 TB/s × 8 ÷ 1,024 wires = 7.8 Gb/s". |
| n2 | 4.6 item 1: "shipping parts, 2026: 2.4–3.0 TB/s per stack; rated up to 3.3 [vendor spec; press]"; Detail: 11.7 Gb/s steady = 3.0 TB/s, 13 Gb/s maximum = 3.3. |
| n3 | 4.1 item 2: "up to 68 GB/s per die [JEDEC via press]; no volume product found [estimate]" (F99). |
| n4 | 3.1 item 3: "equalisation at both ends [vendor spec; host side estimate]" (F158). |
| n5 | 2.6 item 2: "Memory channels per socket 12 → 16 (2026) [vendor spec]" (F57). |
| n6 | 1.2: "And in every family we can check, graphics included, a bank waits about forty-five to sixty nanoseconds before its next row." |
| n7 | 5.3: "No single answer wins; the biggest machines combine several." |
| n8 | `docs/studies/s06_map.md`: Grace row now 480 GB at 384 GB/s = 1.25 s, with the date and reason; an open item notes that `results/s06_map/systems.csv` (generated; not edited) still holds the old Grace and Vera pairs. |

## Minors and nits accepted (final text)

| Scene | Finding | Final text / change |
|---|---|---|
| 0.1 | narr m1 | "And each choice of wire buys something by giving something else up: that is why all four still exist." |
| 0.2 | narr m2 | "Real machines reach about eighty percent of it." Strip: "measured, smaller models, processors with memory in the package: about 80 % of this ceiling". |
| 1.3 | arch m2 + m3 | "DDR5's pins run twice as fast as DDR4's, and each read fetches sixteen bits per pin instead of eight." / "Either way, the array hands over one batch about every two and a half nanoseconds; the pins doubled, its pace did not." Screen small: "DDR5-4800: 3.3 ns; DDR5-8800: 1.8 ns [model on vendor spec; JEDEC via press]" (tag fitted: 8,800 is the JEDEC maximum grade via press, S-DDR-05/06). 2.5 Detail: the split also halves the load on each set of command wires and allows two requests in flight [estimate]. |
| 1.3 | viewer m1 | "Graphics memory hands one over about every nanosecond, with rows no faster: its die spends extra silicon on a faster path out of the array." (F21 [estimate]; viewer m10 declined as decided.) |
| 2.1 | viewer m2 | "That is how a server reaches terabytes, but every chip on those wires is a load: one more input the signal has to drive." |
| 2.1 | arch m4 + m5, A-m5 | "Many server modules use narrower chips, four data wires each: ten of them fill one channel, eight for data and two for checking." / "The chips that answer one command together are a rank: here, those ten." |
| 2.2 | viewer n2 | "…nine tokens per second become about seven, and on many sockets fewer." |
| 2.3 | viewer m5 | "Command wires suffer first: every chip on the module listens to them, ten to forty loads on each wire." The "first fix" framing kept in the next line: "The first fix, a registering clock driver, the RCD, re-times and re-drives them, so the processor sees one load per module instead of one per chip." (26 words.) |
| 2.4 | viewer m6 | "DDR5 servers mostly dropped it: bigger dies, and stacks of dies we will meet shortly, supplied the capacity instead." |
| 2.5 | viewer m7 | "DDR5's sixteen-bit prefetch means a burst of sixteen transfers on each wire; on all sixty-four wires that would return two cache lines." |
| 2.5 | viewer m4 | "So the module's two forty-wire channels work alone, each with its own commands, returning one line." |
| 2.6 | viewer m8 | "On our job, sixteen memory channels of them, a third more channels at twice the rate, would allow about twenty-three tokens per second, against nine." ("channels" here means memory channels, right after "sixteen memory channels"; noted in the Channel convention.) |
| 2.7 | viewer m19 | Label "energy: compared in Act 3". Act title cards: storyboard (not edited here). |
| 3.1 | narr m4 | "Next rung: remove the sharing." |
| 3.2 | narr m12 = viewer m9 | "At these rates, a board's noise and reflections hurt more than the extra loss, so the taller eye won." |
| 3.2 | arch n1 | Screen "GDDR7, JESD239, March 2024: PAM3 (NRZ mode kept for low rates), 3 bits per 2 symbols [JEDEC via press]" (gddr notes, S-GD-01/03). |
| 3.6 | viewer m20 | "Shared or private, every wire so far crosses a circuit board or the board inside a chip package, and those carry only so many." Now marked [F102] (a board carries only so many wires, S-HBM-34). |
| 4.1 | narr m4 | "The last rung gets bandwidth a different way: many short wires, wide rather than fast." |
| 4.3 | arch n4 | Ratio label "128× the wires × 1.44–1.53× the rate of a DDR5-6400 pin ≈ 184–196× [model]". |
| 4.4 | arch m8 | "Scaled to that measurement, the same split still puts most of it inside the stack." |
| 4.4 | viewer m15 | "Counted the way we counted DDR5 and LPDDR, for a whole faster stack and the processor's end, it comes to about seven picojoules per bit." |
| 4.4 | narr m5 | "Its rows open no sooner either: closeness saves the wire, not the work inside the memory." [F18] [F105] [F113] (replaces the two lines). |
| 4.4 | narr m7 | "HBM is chosen because it alone puts several terabytes per second and hundreds of gigabytes beside one processor." / "A ring of graphics memory stops today at about one point eight terabytes per second and ninety-six gigabytes." / "HBM gets there because a dozen dies sit behind each thousand wires, and those wires fit along about a centimetre of the processor's edge." 4.5 already opens with the price line and then "Width: … the beachfront"; unchanged. |
| 4.5 | arch m6 | Split into two cues (28 words as one): "Yield: dies are tested first, and repair logic fixes some faults." [F109] / "But one bad bonding step can still scrap the stack, and once mounted, the whole package with it." [F118] [F109]. "Spare vias" not said. |
| 4.5 | viewer m16 / arch n2 | "Density: vias and wide datapaths take area." / "One maker's HBM3 die held about half the bits per area of its standard DDR4 die, though on a different process." Split (28 words as one). **"older process" changed to "different process"**: the notes name the DDR4's node (D1z, S-HBM-18) but not the HBM3 die's, so "older" is not sourced; "different" matches the on-screen label and arch n2's wording (Conflicts, Round 6). Height line unchanged, as decided. |
| 5.1 | narr m9 + viewer m18 | "That steps off the ladder's far end, past even the long shared wires." |
| 5.1 | viewer m18 | The decision's shorter form, for the budget: "Idle bytes need room, not a fast path, and a processor runs out of memory pins first." |
| 5.1 | narr m10 + viewer m3 | "In that same cloud, where memory is half a server's cost, the typical virtual machine never touched half the memory it rented." [F131] [F33] |
| 5.1 | viewer n6 | Silent turnaround item cut from the screen (items renumbered 1–7); its number goes to the description (Detail). |
| 5.2 | narr m9 + viewer m18 | "At the near end, past HBM's short wires, there is no off-chip wire at all: memory on the processor itself." |
| 5.3 | narr m11 | "That suits our job with one user, where each byte read is used once, and helps less when many users share each read." |
| 6.2 | arch m10 | "And all of these DRAMs share one kind of cell and the same factories." (claim line too). |

## Not applied, and why

- **Viewer n7 (optional DDR expansion, "DDR, double data rate: two transfers per clock tick.")**: the draft is over
  budget even after every listed cut.
- **Narrative m6 as a cut (the 4.4 capacity clause to screen)**: I2 gives that clause as its own spoken cue, which is
  what m6's first option asks; moving it to screen would remove a major's text, and majors take priority over the
  budget. It is the first candidate below if the triage owner wants it.
- **Decision wording "though on an older process" (4.5)**: replaced by "different process" (not sourced; see above).
- Declined items in `r6_decisions.md` were not applied (viewer m10, m17, n1, n3–n5, n8 as wording; narrative n1–n4,
  m3, m8, m13; architect m7, m9, m11).

## Cuts applied (the decisions' order)

1. Narrative m6: already met by I2 (own short cue); not moved to screen (above). ±0.
2. 4.6 "like a processor's" (−3).
3. 2.6 "and the full gain only with both ranks busy" → screen, item 3 "full gain only with both ranks busy [estimate]"
   (−8; speech "In exchange: ten more chips, more power and price, and one module per memory channel.").
4. 2.3 CKD sentence → screen (viewer n8; −26): item 4, silent, "desktop and laptop modules: no RCD; from 6,400 MT/s a
   clock driver (CKD) on the clock, the wire that reaches every chip [vendor spec; estimate]".
5. 5.1 viewer m18 in the decision's shorter form (−11).

Every cost line is kept.

## Word count

Draft 7 has **4,277 words in 260 cues, about 32.4 min at 132 wpm** (budget 4,060–4,150). Net change from draft 6:
+150 words (majors +73; accepted minors and nits +125; cuts −48), +3 cues. By act: Act 0, 280 words; Act 1, 566;
Act 2, 892; Act 3, 869; Act 4, 909; Act 5, 419; Act 6, 342. Per-scene and per-act tables are at the end of
`docs/script.md`.

**Candidates for the next 127 words (not applied; a triage decision is needed).** Each keeps its content on screen;
none is a cost line:

| Scene | Line | Δ words |
|---|---|---|
| 4.4 | "And that is with only a twentieth as much memory waiting behind each gigabyte per second." (narrative m6 to screen; conflicts with I2's text) | −16 |
| 3.5 | "A server processor with LPDDR soldered beside it reaches about five hundred, in about sixteen watts for the memory." (item 3) | −19 |
| 4.2 | "Either a whole slab under both, an interposer, or, in today's largest accelerators, small silicon bridges under the wires." (item 1) | −19 |
| 4.6 | "Take fewer, faster, longer wires all the way, and memory moves off the processor's board, to the far end of a serial link." (5.1's opening now bridges) | −23 |
| 5.2 | "A read from a small on-chip SRAM costs a small fraction of a DRAM read's energy." (item 2) | −16 |
| 2.2 | "And DDR5 receivers subtract what is left of the bits just before: equalisation." (item 2) | −13 |
| 2.5 | Revert viewer m7 to draft 6's "A sixteen-beat burst on all sixty-four wires would return two cache lines." | −10 |
| 6.1 | "One public rack: seventy-two graphics processors and thirty-six CPUs." (item 2 and Detail) | −9 |
| 2.2 | "With three, under sixty." (item 3) | −4 |
| | **Total** | **−129** |

## Fact sheet

- **New rows:** F182 (SOCAMM2 up to 1.5 TB per processor, S-LP-20; DDR5 socket at two modules per memory channel up to
  6 TB, S-DDR-23; [vendor spec]); F183 (DDR on DIMMs in most servers and desktop PCs, [estimate], ddr and lpddr notes).
- **Draft 7 notes (52 rows):** F7, F18, F19, F21, F22, F31, F33, F34, F40, F41, F46, F47, F52, F53, F54, F57, F62, F65,
  F76, F78, F83, F86, F88, F93, F96, F99, F102, F105, F106, F109, F111, F112, F113, F118, F119, F121, F124, F125, F131,
  F149, F154, F158, F164, F166, F167, F168, F169, F170, F174, F176, F177, F181 (plus the header).
- **Changed values:** F88 screen "the wire … 10.0 of 21.9" with the RCD 2.2 separate; F174 inset 2.4 / 2.1 and 2.8 /
  0.3 pJ (nominal); F121 "2.4–3.0 TB/s; rated up to 3.3"; F154 adds MI455X 0.019 s.
- **Conflicts, Round 6:** shipping HBM4 3.0 vs 3.3 TB/s; HBM3 vs DDR4 process age (not sourced); the yardstick
  socket's two-module rate (continued, now also behind F182's "at a lower rate").
- **Open for other owners:** `results/s06_map/systems.csv` (generated) still has Grace 480 GB at 512 GB/s and Vera
  1,536 GB at 1,229 GB/s; rerun `sims/s06_map/map.py` with the corrected pairs before the chart uses the CSV.
  Storyboard: act title cards (viewer m19); the 3.4 opening line has no new visual specified (the phone outline now
  appears on the tenth-load line).

## Checks run

- Every narration line with a factual claim carries a marker; the unmarked lines are transitions (38, listed by a
  scan; all present in draft 6 or new transitions: 0.1 "that is why all four still exist", 3.1, 4.1, 5.1, 5.2 openings).
- Every cited F-number exists in the fact sheet (F182 and F183 added).
- Spoken numbers against screen and rows: 1.5 TB / 6 TB (3.6, F182); 10.0 of 21.9 (3.4, F88); a quarter of the wires
  = 256 of 1,024, about fifteen times = 13–16×, nine = the 8.7 tick (4.3); a twentieth = 0.03 against 0.63 (4.4);
  up to a second and a half = 0.2–1.5 s band (6.2); a third more channels at twice the rate = 12 → 16, 102.4 against
  51.2 (2.6); about every two and a half nanoseconds = 2.5 ns (1.3).
- No cue is longer than 26 words.
