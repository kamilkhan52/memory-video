# Round 5: how the decisions and findings were applied (script draft 6, 2026-12-16)

Draft 6: **4,127 narration words, 257 cues, about 32.2 min at 128 wpm** (budget 4,040–4,130; draft 5 had 4,093 words,
254 cues). Counter: `python3 tools/split_narration.py --check` (last line). Scene targets reset from the word counts;
they sum to 32:15. Longest cue 26 words (1.4, 3.4, 4.4). One new fact row, F181; 65 existing rows carry a
"**Draft 6:**" note; no row retired. The fact sheet's Conflicts section has a new "Round 5" block. Files edited:
`docs/script.md`, `docs/fact_sheet.md`, this file. No source file needed a new entry (every new fact is quoted in the
existing notes or is [model] / [estimate] with the arithmetic or reasoning in its row).

## Majors (`r5_decisions.md`)

| Id | How it was applied |
|---|---|
| H1 | Exact text used. 1.3: "Chips that share one set of command wires form a channel." / "In DDR5, four eight-wire chips make one: thirty-two data wires." / "One burst on those thirty-two wires returns sixty-four bytes, a cache line, the block a processor fetches: the atom." The "A server module carries two, so DDR5 calls each a sub-channel…" line is gone. 1.4: "The exit, the wires out of the chip, is the bottleneck: their bandwidth is…". 2.1: "A server module carries two of those channels, each with eight more wires for error checking." / "Servers count the pair, eighty wires, as one memory channel." (split, 25 words as one) / "Server modules use narrower chips, four data wires each: ten fill one channel, eight for data and two for checking." ("of them" dropped, light fitting) / "Those ten, answering together, are a rank." / "a memory channel can take two modules" / "twelve such memory channels". 2.5: "So the module's two channels work alone, each with its own commands, returning one line."; "each channel needs its own". Screen labels: "DDR5 channel: 32 + 8 wires"; "memory channel = 2 channels, 80 wires"; "JEDEC: sub-channel" once, small, in 2.1; every "DDR channel" label is now "memory channel"; the 2.7 card reads "2 channels × (32 + 8) wires". HBM3 (not a fit as draft 5 said it: its 32 pseudo-channels share command wires in pairs) is now "sixteen channels, each run as two thirty-two-wire halves". Conventions "Channel" entry rewritten; "sub-channel" removed from the defined-terms list, "memory channel" added (2.1). Spoken-channel list below. |
| H2 | 3.4 lines in the decision's order, DDR5 first: "A DDR5 server module: about twenty-two picojoules per bit." / "To compare fairly, give LPDDR5X a module with as much memory per channel: about six and a half." / "In the processor's package, with less memory, under five." / "Reading bits out of the array costs about the same in both." / "Most of the gap is the wire: DDR5's pins drive a higher voltage into termination, and its chips and the RCD draw power busy or not." ("buffer" fitted to "the RCD": an RDIMM has no data buffer, and the RCD is the module chip named in 2.3; S04 counts it.) "At a tenth of full load…" and the phone line kept; "about half of it on its wires…" dropped. Inset: "array, per bit (core rail): DDR5 3.2 / LPDDR5X 2.8 pJ" and "output driver (I/O rail): 3.7 / 0.4 pJ [model on datasheet values]". F174 rewritten in a Draft 6 note with both S04 splits: on-package pair (wire 51 %: I/O and termination 42 + host PHY 9; busy-or-not 33 %: core standby 20 + RCD 13) and, computed from the S04 results shares, the spoken module pair (wire 54 %; core 18 %, RCD 14 %, regulator 12 %). "In picojoules per bit" moved from the counting line to the DDR5 line. DDR6 line moved after the phone line (narrative N10). |
| H3 | 3.6, after the verdict: "What it keeps from LPDDR is the limit: one package on each channel, close to the processor, so no second module can share the wire." [F93] [F168]. "Close to the processor" is supported by the lpddr notes (CAMM2's connector "sits next to the processor"; LPCAMM2 brief, full text: "shorter traces (millimeters) from DRAM to the memory controller") and tagged [estimate on vendor spec] in F168. Paid for by cutting "That is about a hundred and fifty gigabytes per second." (153.6 on screen; the verdict now says "three times a server module's bandwidth"). |
| H4 | 6.1, after "Two tanks…": "Our job timed one read of the model; now time one read of a whole tank." [F146]. 6.2: "The diagonals mark the time to read a whole memory once, as for the two tanks." The two recital lines are one cue (N11): "Hundredths of a second for HBM and GDDR, a second or so for LPDDR, seconds for a server socket, over ten for a CXL card." LPDDR band now **0.2–1.5 s** (Vera 1,536 GB at NVIDIA's "up to 1 TB/s" for that size = 1.54 s; Grace 480 GB at 384 GB/s = 1.25 s) [model on vendor spec], F154 and Conflicts. The S06 study table still shows 0.2–1.3 s: flagged for its owner (I may not edit `docs/studies/`). Screen 6.1: the job's clock turns into the two tank clocks. Conventions "Seconds to read…" rewritten as the job's last form. |
| H5 | 4.6 screen: "SPHBM4 (Standard Package HBM4), JESD330-4, July 2026: 512 data signals, 4:1 serialization, organic substrate [JEDEC via reprint]". Speech unchanged; "serialized in the base die" marked [estimate] in F123 and the detail line. |

### Every spoken "channel" in draft 6 (H1 check)

| Scene | Line | Meaning |
|---|---|---|
| 1.3 | "Chips that share one set of command wires form a channel." | definition |
| 1.3 | "The atom stays fixed, so longer bursts need narrower channels: watch for that rule." | channel (generic) |
| 2.1 | "A server module carries two of those channels, each with eight more wires for error checking." | DDR5 channel, 32 + 8 |
| 2.1 | "Servers count the pair, eighty wires, as one memory channel." | memory channel (definition) |
| 2.1 | "…ten fill one channel, eight for data and two for checking." | DDR5 channel |
| 2.1 | "…a memory channel can take two modules, all on the same data wires." | memory channel |
| 2.1 | "A common server socket drives twelve such memory channels…" | memory channel |
| 2.2 | "…with one module per memory channel." (DDR4 margin line) | memory channel (DDR4's 72-wire channel is also one command set) |
| 2.2 | "…with one module per memory channel." (6,400 MT/s line) | memory channel |
| 2.4 | "With three DDR4 modules per memory channel it ran at…" | memory channel |
| 2.5 | "So the module's two channels work alone, each with its own commands, returning one line." | DDR5 channel |
| 2.5 | "…each channel needs its own, a quarter more chips instead of an eighth." | DDR5 channel |
| 2.6 | "The first answer was more memory channels: sixteen per socket…" | memory channel |
| 2.6 | "On our job, sixteen memory channels of them would allow…" | memory channel |
| 2.6 | "…one module per memory channel, and the full gain only with both ranks busy." | memory channel |
| 2.7 | "…in pins, over a hundred and sixty per memory channel…" | memory channel (S-BX-17's DDR5-4800 64-bit channel) |
| 3.3 | "…two chips, front and back, share a channel's commands and split its data wires." | GDDR channel (one command set) |
| 3.4 | "…where an idle LPDDR channel nearly switches off." | LPDDR x16 channel |
| 3.4 | "…as much memory per channel: about six and a half." | DDR5 32-bit and LPDDR x16 channels (16 GB each; H1 makes the unit consistent) |
| 3.4 | "…one package per channel, on a short, clean path." | LPDDR channel |
| 3.5 | "With enough private channels around a processor…" | LPDDR channels |
| 3.5 | "…every channel needs pins along the processor's edge." | LPDDR channel |
| 3.6 | "…one package on each channel, close to the processor…" | LPDDR channel |
| 4.3 | "…sixteen channels, each run as two thirty-two-wire halves…" | HBM3 channel (pseudo-channels = halves) |
| 5.1 | "Recall: a DDR memory channel needs over a hundred and sixty pins." | memory channel |

No spoken "sub-channel" remains. Screen labels and detail lines were changed to match (1.1 "one DDR5 channel's time (32
wires)"; 1.3, 2.1–2.7, 3.6 "16-wire channels", 4.3, 4.4, 5.1, 6.2).

## Minor findings and nits

Applied:
- **Accuracy:**
  - A2: "nine tokens per second become about seven, or fewer"; counter label "at the 2-module rate of the processor above (5,200 MT/s)"; detail and F176 note the snippet-level 4,000–4,400 MT/s and the open item (AMD population guide).
  - A3: "several terabytes per second".
  - A4: "DDR5 servers mostly dropped it: bigger and stacked dies supplied the capacity instead." (F46: the third-slot reason withdrawn).
  - A5: LPDDR band 0.2–1.5 s (H4).
  - A6: chart tag "[model on datasheet values + estimates]" in 3.4 and 4.4. "Values", not "maxima", per architect n4 (the LPDDR5X I/O current is typical); "+ estimates" per the decision.
  - A7: on-die ECC badge on the core dies; detail says why.
  - A8: "16-high HBM3E sampled; 16-high HBM4 in qualification, August 2026"; F111 corrected.
  - A9: "(announced July 2026)" on the 8,000 MT/s line.
  - A10: "(peak)" on both 1.4 figures (screen only).
  - A11 (vendor balance): 5.1 source line adds the SK hynix CMM-DDR5 release (36 GB/s, S-BX-10, full text); 4.3 adds the Samsung ISSCC HBM3E paper via press (VDDQ, banks); 1.1 already credits SK hynix and Advantech. No other source line has a second maker's matching value in the notes.
  - Nits: N1 (4.6 tag "[JEDEC; paper via press]"); N2 ("one load per module instead of one per chip"); N3 (detail and F88 say the spoken module is the x8, capacity-matched one; speech unchanged for the budget); N4 ("about forty-five to sixty"); N5 ("server socket 614 GB/s [model]"); N6 ("half the dies gave up half their memory"); N7 (F114 note: 6.25 Gb/s operating point, 6.4 is the rating; Conflicts).
- **Architect:**
  - m1: "That is roughly a third of our DDR5 figure and no lower than LPDDR5X, with about a twentieth of the memory behind each gigabyte per second." paid for by cutting "counted like the bars before"; screen "GB per GB/s: DDR5 RDIMM 0.63; LPDDR5X module 0.83; HBM3E 0.03 [model]" (141 ÷ 4,800 = 0.029; ÷ 0.63 ≈ 1/21).
  - m2: sourced (hbm notes: 4 channels per die = 256 lines, S-HBM-19/S-HBM-15; banks per pseudo-channel, S-HBM-14): "Each die works them as eight of those halves, each with its own banks." New F181.
  - m3: on screen only (1.4 ladder: "each rung: the same cell, in a die designed around its exit [estimate]"), for the budget.
  - m4: "One bank is slow, but a chip has many; if each had its own way out, together they could deliver far more than its pins carry." (+4 words; F26 note with the SemiAnalysis "1/16th of the underlying potential of the banks" quote).
  - m5: "about level with the newest MRDIMM sockets" cut from 3.3; ticks labelled "all ticks: rated bandwidth".
  - m6: the 3.6 protection strip is drawn in every cut (no longer optional); still silent.
  - m8: "…about half the bits per area of a standard die of a different generation."
  - m9: "a few tens of thousands of electrons"; screen "≈ 20,000–40,000 electrons (6–7 fF cell) [analyst estimate; model]" (F8 note with the half-reference arithmetic).
  - Nits: n4 (tag "datasheet values"), n6 ("stops today at").
- **Viewer:**
  - Wafer figures: the 3.3 strip shows only "GDDR7 ≈ 1.7× … no breakdown given" and "HBM: see Act 4"; 4.5 keeps "≈ 3× wafer per GB (one report: 4×) [press]"; speech "about three times".
  - HBM card VDDQ: checked against the notes (HBM3E VDDQ 1.1 V, S-HBM-14; HBM3 0.4 V swing, S-HBM-02); row now "I/O supply (VDDQ) 1.1 V; signal swing only 0.4 V".
  - JEDEC introduced at first spoken use (3.2): "GDDR7, standardised in 2024 by JEDEC, the industry's standards body, chose three levels…"; small screen gloss.
  - 160 pins vs 80 wires: 2.7 label "> 160 processor pins per memory channel, for its 80 data and check wires and the signals that serve them [paper]"; detail says the source does not itemise them and the rest is our reading [estimate] (as far as the notes support).
  - m6 resolved by cutting the 2.6 measured line (no "twice" vs 1.6× by ear; bars on screen); m12 (N6); m13 partly (A3 "several"; the 420-channel label stays silent); m14 ("a logic process, like a processor's"); m15 ("That steps past the other end of the ladder, beyond the long shared wires."); m17 (N6 accuracy; no status word: F142 has none sourced); m18 ("each conversation's working memory"); n4, n5; n8 (with "the remaining loss" kept, accuracy r2 n12); n9 (screen: "faster/slower grade" for speed bin; "chips with 4 or 8 data wires" for x4/x8; "16-wire channels" for x16; "(an older generation)" / "(a recent one)" for 1z/1b; pseudo-channels explained in the 4.3 label).
- **Narrative:** N4 (2.5 opens "Here is that rule at work: DDR5 rebuilt the module around the atom."; on-die ECC moved before the cost; ends "And the split doubles the check chips: …"); N5 (4.3 order mechanism → capacity → payoff → per-die → wire card → job; ends "…a hundred and thirteen tokens per second, thirteen times the server socket"; both per-die bases kept, one short cue each, since round-4 G1 requires both); N6 ("For whole stacks running faster, it comes to about seven picojoules per bit."); N7 ("With the edge full, each stack must carry more: the current standard, HBM4, doubles its wires…"); N8 (wafer line before the wire card, hedge to screen); N9 ("Speed like that strains the signal itself." / "With the symbol rate down, a board's noise and reflections mattered more than the remaining loss, so the taller eye won."); N10, N11 (H2, H4); N12 ("KV cache" dropped from 0.2 speech; screen keeps it); N14 ("Desktop and laptop modules have no RCD; from about sixty-four hundred, only their clock, the fastest wire, gets a driver: the CKD."); N15 ("the biggest machines combine them"); N16 ("all of these DRAMs"); N17 (map step 1 wording). The flash line from the N ledger: "Flash answers hundreds of times slower than DRAM and wears with every write: it holds what is written once and read later."

Not applied, with reason:
- Architect m7 (why DDR5 idles expensively: DLL and receivers vs LPDDR's stopped WCK): the decision says "only if sourced". The ddr notes have no DLL statement, and the lpddr notes describe WCK only as a separate fast data clock, not one that stops when idle. Left out.
- Architect n1, n2, n5 (bank = block of arrays; loads slow the edge; "puts the hop at about a fifth"): word budget (+2, +3, +8).
- Architect n7 (height "level with the processor under one cooler"): F117 note records an earlier accuracy finding against "stay level". n8 (spare TSVs repair some): no source in the notes. n3, n9: no change asked.
- Accuracy N8 (EPYC 9005 reference 6,000 MT/s in the description): from a search result, not in the notes.
- Viewer m1 (why a bank waits 45–60 ns), m2 ("at a cost in silicon" in 1.3), m3 (why others use 32 B), m5 (two check chips per request), n1, n2, n3, n6, n7: word budget; m2 and m3 also lack a source for the causal wording.
- Viewer m10 (why half a volt costs reach): no causal source (F168; accuracy r3 m9). m16 (turnaround on screen): kept by round-4 G9. m19 ($/GB): declined in the decisions. m20 (HBM makes other DRAM "scarcer and dearer"): prices are out of scope (Decisions 2026-12-16), the wafer-share line stays. m21, m22 (GDDR/HBM load latency, GDDR energy): no public figure in the notes.
- Narrative N13 (job line in 1.4, optional): word budget. N18 (4.6 ending): optional; viewer m15's 5.1 fix covers the jump. N19: declined in the decisions.

## Cuts that paid for the majors (narration only; everything stays on screen)

- 2.6 "Measured on one server: about nineteen hundred … with its fastest standard modules." (−19; narrative N3's first optional cut).
- 3.1 "And each burst can carry a checksum, so a bit that still arrives wrong is sent again." (−17; round-4 fallback list).
- 3.6 "That is about a hundred and fifty gigabytes per second." (−10).
- 4.4 opening question shortened to "Is HBM, with its short wires, also frugal?" (−2); method clause (N6, −9).
- 6.2 recital merged (−8); 4.3 per-die pair shortened (−11); 2.6 "in one maker's table" (−4); 3.4 "in picojoules per bit" moved (−4); 4.3 "on the same wires" (−5); 6.1 "One public rack" (−4); 3.3 MRDIMM comparison (−7).

## Fact sheet

- **New row:** F181 (each HBM die works its 256 wires as eight 32-wire halves, each with its own banks; [press]; [paper via press]; 8 per die [model]).
- **Draft 6 notes (65 rows):** F8, F19, F23, F26, F27, F30, F31, F32, F34, F37, F38, F40, F41, F46, F47, F50, F52, F53, F56, F57, F58, F60, F61, F62, F65, F66, F76, F78, F82, F84, F88, F93, F96, F97, F104, F110, F111, F112, F113, F114, F116, F119, F121, F122, F123, F124, F125, F130, F133, F134, F142, F145, F146, F149, F154, F159, F162, F166, F167, F168, F169, F172, F174, F176, F177 (plus the header).
- **Changed values:** F8 screen 20,000–40,000 electrons [analyst estimate; model]; F154 LPDDR band 0.2–1.5 s [model on vendor spec]; F174 inset adds the output-driver pair 3.7 / 0.4 pJ [model on datasheet values]; F113 adds GB per GB/s 0.03 / 0.63 / 0.83 [model]; F124 adds 13× [model]; F123 name corrected; F111 16-high attribution corrected; F114 pin-rate harmonised.
- **Conflicts, Round 5:** SPHBM4's name; LPDDR band (S06 pairing); the yardstick socket's two-module rate (continued); 16-high HBM3E vs HBM4; 6.25 vs 6.4 Gb/s.
- **Open for other owners:** `docs/studies/s06_map.md` systems table (Vera 1,536 GB at 1,000 GB/s = 1.54 s; Grace 480 GB at 384 GB/s = 1.25 s; band 0.2–1.5 s). AMD EPYC 9005 two-module rate before the render (F176).

## Word count

Draft 6 has **4,127 words in 257 cues, about 32.2 min at 128 wpm** (budget 4,040–4,130). Per-scene and per-act tables
are at the end of `docs/script.md`. By act: Act 0, 277 words; Act 1, 556; Act 2, 876; Act 3, 796; Act 4, 896; Act 5,
402; Act 6, 324. Net change from draft 5: +34 words. The draft sits at the top of the band because the majors took
priority (H1 alone added about 25 words in 1.3–2.1; H3 25; H4 15). If the first audio pass runs over 32:30, the next
cuts are: 4.4 "Nor does an HBM2 row open any sooner" (−8); 4.6 "like a processor's" (−3); 0.2 validation line reworded
to "Real machines reach about eighty percent of it" (−4).
