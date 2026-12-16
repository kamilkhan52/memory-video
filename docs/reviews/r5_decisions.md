# Round 5 decisions (binding) — script draft 5, 2026-12-16

Reports: `r5_accuracy.md` (0 blocking, 1 major, 10 minor, 8 nit), `r5_architect.md` (Fable 5.2: 0 / 1 / 9 / 9),
`r5_viewer.md` (0 / 3 / 22 / 9), `r5_narrative.md` (0 / 2 / 12 / 5). Seven majors collapse to five issues; the round
is not clean. The review brief now carries a severity calibration paragraph (added before this round).

**General rule.** As before: apply every major; apply minors/nits unless they break the budget or a decision.
**Majors take priority over the word budget** (draft 4's reviser cut the SOCAMM2 cost line for budget; that must not
recur). Budget for draft 6: 4,040–4,130 words. Where this file gives exact text, use it (light grammatical fitting
allowed); every changed fact keeps or gets its fact-sheet row.

## Majors

**H1. One meaning for "channel" (viewer M1; third round running — exact text, applied everywhere).**
Rule: in narration, a **channel** is a set of chips that share one set of command wires; in DDR5 it is **32 data
wires** (+ 8 check wires on a server module). Servers count **two** of these as one **memory channel** (the socket's
"twelve channels"); the narration says "memory channel" for the 2 × 40-wire pair from 2.1 on, and never uses
"sub-channel" in speech (the screen may show "JEDEC: sub-channel" once in small type). Exact lines:
- 1.3 replace the two lines "In DDR5, four eight-wire chips share one set of commands: a thirty-two-wire channel." /
  "A server module carries two, so DDR5 calls each a sub-channel and the pair a channel." with:
  "Chips that share one set of command wires form a channel." /
  "In DDR5, four eight-wire chips make one: thirty-two data wires."
  and "One burst on a sub-channel returns sixty-four bytes…" → "One burst on those thirty-two wires returns sixty-four
  bytes, a cache line, the block a processor fetches: the atom."
- 1.4 "The exit, the channel, is the bottleneck: its bandwidth is…" → "The exit, the wires out of the chip, is the
  bottleneck: their bandwidth is data wires times bits per second per wire, over eight."
- 2.1 "On a server module, sixty-four data wires plus sixteen for error checking form one channel of two
  sub-channels." / "A rank is the set of chips…: ten chips with four data wires each fill one sub-channel." →
  "A server module carries two of those channels, each with eight more wires for error checking; servers count the
  pair, eighty wires, as one memory channel." /
  "Server modules use narrower chips, four data wires each: ten of them fill one channel, eight for data and two for
  checking. Those ten, answering together, are a rank." (split into two cues if over ~22 words)
  and "…a server channel can take two modules…" → "…a memory channel can take two modules…"; "twelve such channels"
  → "twelve such memory channels".
- 2.5 "So each sub-channel works alone…" → "So the module's two channels work alone, each with its own commands,
  returning one line."; "each sub-channel needs its own" → "each channel needs its own".
- Every later spoken "channel" must fit the rule (LPDDR "one package per channel", HBM "thirty-two narrow channels",
  CXL "a DDR channel" → "a DDR memory channel"). Screen labels follow: "DDR5 channel: 32 + 8 wires";
  "memory channel = 2 channels, 80 wires". Update the Conventions "Channel" entry.

**H2. The 3.4 energy boundary (architect M1, viewer M2).** The 3.2 vs 2.8 pJ term is the core-rail read only; with
the output driver the device read is 6.9 vs 3.2 pJ, and the I/O rail with termination is the largest part of the gap
(S04: 42 %; core standby 20 %; RCD 13 %; regulator 12 %; host PHY 9 %; core read 5 %). Order DDR5 first (narrative
N10). Lines:
- "A DDR5 server module: about twenty-two picojoules per bit." [F88]
- "To compare fairly, give LPDDR5X a module with as much memory per channel: about six and a half." [F88]
- "In the processor's package, with less memory, under five." [F88]
- "Reading bits out of the array costs about the same in both." [F174]
- "Most of the gap is the wire: DDR5's pins drive a higher voltage into termination, and its chips and buffer draw
  power busy or not." [F174]
- keep "At a tenth of full load the gap widens…" and the phone line.
Drop "about half of it on its wires and the chips that serve them" (replaced by the attribution line). Inset: two
pairs "array, per bit (core rail): 3.2 / 2.8 pJ" and "output driver (I/O rail): 3.7 / 0.4 pJ [model on datasheet
maxima]". Update F174 (wording and the S04 split as its support).

**H3. SOCAMM2's cost, spoken (viewer M3, narrative N2).** 3.6, after the wire-card verdict: "What it keeps from LPDDR
is the limit: one package on each channel, close to the processor, so no second module can share the wire."
(F93, F168; "close to the processor" only as far as the notes support — otherwise "on a short path").

**H4. The job becomes the map (narrative N1).** 6.1, after "Two tanks of nearly equal size, with very different
pipes.": "Our job timed one read of the model; now time one read of a whole tank." 6.2: "The diagonals mark the time
to read a whole memory once, as for the two tanks." Merge the 6.2 recital lines into one (narrative N11). Fix the
LPDDR band to the S06 values (accuracy: 0.2–1.5 s if Vera 1.5 TB at ~1 TB/s is on the map).

**H5. SPHBM4's name (accuracy A1).** Screen: "SPHBM4 (Standard Package HBM4), JESD330-4, July 2026: 512 data
signals, 4:1 serialization, organic substrate [JEDEC via reprint]". "Serialized in the base die" in speech is
[estimate] in F123 unless the notes say it.

## Minors and nits accepted (reviser applies; wording from the reports unless noted)
- Accuracy: A2 ("nine tokens per second become about seven, or fewer"); A3 ("several terabytes per second"); 2.4
  third-slot point (fix the causal wording to what the notes support); chart tag shows the estimated PHY/RCD/regulator
  parts ("[model on datasheet maxima + estimates]"); 4.3 on-die ECC badge on the core dies, and the detail line's
  16-high attribution as the source says; 2.2 "announced for August 2026"; 1.4 "(peak)"; vendor-balance in source
  lines where another maker's value is already in the notes.
- Architect: m1 (capacity qualifier in 4.4: "with about a twentieth of the memory behind each gigabyte per second",
  paid for by cutting "counted like the bars before"; screen GB per GB/s values [model]); m2 (why one die can feed 256
  wires: one clause, only if the hbm notes source it); m3/m4 at the reviser's judgment (+7 words each at most); m5
  (drop the GPU ≈ MRDIMM-socket "about level" equivalence or qualify it as rated); m6 protection strip on screen;
  m7 only if sourced; m8 (node caveat on "about half the bits per area"); m9 ("a few tens of thousands of
  electrons"); nits at judgment.
- Viewer: make the wafer-per-GB figures consistent between 3.3 and 4.5 (one place shows the spread "≈ 3×, one report
  4× [press]", the other refers to it; the speech says "about three times"); check the HBM wire-card VDDQ value
  against the notes and label the rail (it must not read as DDR5's 1.1 V if HBM3's I/O swing is 0.4 V); introduce
  JEDEC once at first spoken use ("JEDEC, the industry's standards body"); clarify "160 pins" vs 80 wires on screen
  ("incl. commands, clocks, strobes, grounds" only as far as the notes support); other minors at judgment.
- Narrative: N4 (2.5 opens as the callback to the 1.3 rule), N5 (4.3 ends on its peak: the 113 tokens/s reading or the
  200× payoff), N6 (4.4 methods sentence → one clause), N7 (HBM4 enters as the answer to the full edge of 4.5), N8
  (3.3 ends on the wire card), N9 (bridge line 3.1 → 3.2), N12 (drop "KV cache" from speech in 0.2, keep "its own
  working memory"), N13 optional one-line job reading in 1.4 only if words allow, N14 (shorter CKD line), nits N15–N18.

## Declined
- Narrative N19 (spoken CXL card verdict): the job reading carries it.
- Viewer requests for $/GB: decided 2026-12-16 — no prices; wafer area per GB is the cost unit (Decisions,
  `docs/studies/s06_map.md`).
