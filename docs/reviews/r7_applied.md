# Round 7: how the decisions and findings were applied (script draft 8, 2026-12-16)

Draft 8: **4,243 narration words, 258 cues, about 32.1 min at 132 wpm** (calibrated from TTS on 2026-12-16: 610 words →
277 s; the counter's last line now prints 132 wpm). Budget 4,100–4,220 (`r7_decisions.md`): **23 words over** after
the decisions' full drop order (viewer m7, architect m3, viewer m11, viewer m3). Draft 7 had 4,203 words and 255 cues.
Counter: `python3 tools/split_narration.py --check` (run with `--check` only; no `video/` file touched). Scene targets
reset from the draft-8 counts at 132 wpm (rounded to 5 s); they sum to 32:00. Longest cue 27 words (4.4, J4's exact
text); five new sentences over 26 words were split into two cues at a natural break (no word changed). No new fact row;
31 rows carry a "**Draft 8:**" note (F7, F9, F16, F21, F22, F34, F40, F41, F45, F51, F52, F66, F83, F86, F88, F102, F103,
F111, F113, F118, F122, F123, F136, F137, F154, F166, F168, F174, F177, F181, F182), plus the header and a new
"Round 7" block in Conflicts. Files edited: `docs/script.md`, `docs/fact_sheet.md`, this file.

## Majors (`r7_decisions.md`)

| Id | How it was applied (final text) |
|---|---|
| J1 | 3.6, exact text, split into two cues at the semicolon (30 words as one): "So a processor with eight SOCAMM2 modules tops out around one and a half to two terabytes." [F182] / "A DDR5 socket holds three, or six with two modules per memory channel." [F182]. Screen item 4: "8 SOCAMM2 (2026): up to 1.5–2 TB [vendor spec; press]" against "DDR5 socket, 12 memory channels: 3 TB with 1 module each, 6 TB with 2 [vendor spec; model]"; **both** large configurations marked below full rate: SOCAMM2 bar "at 1–1.5 TB: up to 1 TB/s, not 1.2 [vendor spec]" (S-LP-20), DDR5 6 TB tick "two modules per memory channel run slower (2.2) [press]". No source gives the EPYC 9005 two-module rate (ddr platform table: "lower; not in datasheet"), so the decision's fallback wording from 2.2 is used (accuracy A-m6). F182: claim, value, tag and sources rewritten; adds S-LP-17 and the one-module figure 12 × 256 GB = 3 TB [model on vendor spec] (6 TB ÷ 24 slots, S-DDR-23; 256 GB RDIMMs S-DDR-35 [press] and S-DDR-21 "With 16×256GB DIMMs, AMD EPYC Server CPUs can support up to 4TB of local memory capacity per socket" [vendor spec]). **Quote check:** S-LP-17's "up to 2 TB" is not a quoted string in `docs/sources/lpddr.md`: the source table records "up to 2 TB on an 8-channel CPU" (notes column, unquoted) and the facts list "Micron 256 GB sampling Mar 2026 (32 Gb monolithic LPDDR5X die; 8 modules = 2 TB per CPU) [press, S-LP-17]". F182 and the 3.6 Detail cite that wording and say it is the notes' paraphrase. Claim line, wire-card convention and Detail updated; accuracy A-n3 "(2026)" added to the label. |
| J2 | 2.3, exact text: "Command wires suffer first: every chip on a channel listens to them, up to twenty loads on each wire." [F40] [F41] (the decision names F41; F40, the count row, is kept and corrected so the marker stays true). F40 now reads per channel: 5 (1Rx8 with check chip) to 20 (2Rx4) per command wire; draft 7's 10–40 was per module. Screen item 1 "One channel's command wires fanning out to its 20 chips (2 ranks of x4)"; item 2 "each command wire: 5–20 chip inputs per channel → 1 load per module, the RCD [vendor spec; count = model]". |
| J3 | 3.4, exact text: "The largest part of the gap is the wire: DDR5's pins drive a higher voltage into termination, and their circuits stay powered between bursts." [F174] [F86]; "Much of the rest is the power its chips and the RCD draw, busy or not." kept. Screen item 4: the wire segment (10.0 of 21.9) split into "driving bits 7.2" and "I/O rail, standing 2.8" [model]. **Arithmetic from S04** (`results/s04_energy/energy_table.csv`, DDR5 RDIMM x8, stream, full load, nominal = 0.75 × datasheet maxima): standing = io_bg 2.81 = (10 accessed-rank chips × 60.4 mW + 10 idle-rank chips × 54.9 mW, VDDQ background) ÷ 409.6 Gb/s = 1,153 mW ÷ 409.6 Gb/s; driving = DRAM I/O while bursting 3.51 + termination 1.21 + host PHY 2.50 = 7.22; sum 10.03. Agrees with the architect's 2.7–2.9 (direct check 20 × 72 mA × 1.1 V × 0.75 ÷ 409.6 = 2.9). Module-pair gap (15.40) by mechanism, unrounded (accuracy A-n2): I/O standing 2.79 (18 %), driving 5.70 (37 %), so wire 8.49 (55 %); core standby 1.94, RCD 2.20, core read 0.93, regulator 1.85; "much of the rest" 5.07 of 6.92 (73 %). Written into the 3.4 Detail and F174. Architect m5: idle strip tag "[model on datasheet maximum]". Claim line updated. |
| J4 | 4.4, exact text: "Scaled to that measurement…" deleted (screen item 4 keeps "inside the stack: ≈ 81 %"); "Measured on a whole, faster stack, and counted with the processor's end as we did for DDR5 and LPDDR, it comes to about seven picojoules per bit." [F113]; "That is roughly a third of our DDR5 figure, and about the same as LPDDR5X." [F113] [F88]; the "twentieth" line deleted. The GB-per-GB/s labels are removed (without the spoken line they would invite the misleading reading; values moved to the Detail). Chart footnote adds "HBM3E test opens a row every 128 B; the DDR5 and LPDDR5X bars read from open rows". **Idle + refresh label added**: the ≈ 38–39 W figure is recorded for S-ST04-06 in `docs/studies/s04_energy.md` ("Fig. 22 (right): H200 measured idle + refresh HBM3E power ≈ 38–39 W, error bar ≈ 35–45 W (read from the figure, no number in the text)"), so it is shown as "idle + refresh ≈ 38 W of 248 W (read from the paper's figure) [paper]" under the HBM bar. Claim line, F113 (claim cell "about the same as LPDDR5X") and F88 notes updated; F113's note gives the common-basis numbers (stream ≈ 5.3–6.2, random 11.1 against 9.9 / 6.4). Conflicts "Round 7" records the ordering. |

## Minors and nits accepted (final text)

| Scene | Finding | Final text / change |
|---|---|---|
| 0.2 | viewer m13 + accuracy A-m4 | "Measured machines reach about sixty to eighty percent of it." [F7] (strip unchanged). |
| 1.1 | architect m8 | "Every DRAM family pays some of this tax." Now marked [F9]. |
| 1.2 | viewer n2 | "A bank is one array, a grid of these rows, with its own sense amplifiers, and a chip has many." [F16]. The report's text ("one grid of these rows") would drop the word "array", which 1.3 and 3.4 use; fitted to define it instead (+1 word over the report's text). Terms list adds "array (1.2)". |
| 1.3 | viewer m6 | "Either way, the array hands over one batch about every two and a half nanoseconds: DDR5 doubled the batch, not the pace." [F22] / "Graphics memory pays for a faster pace, one batch about every nanosecond, with extra silicon on the path out of the array." [F21] / "Its rows open no faster." [F21] (the second sentence split at its semicolon: 27 words as one). |
| 2.1 | viewer m8 (screen) | Item 6: "12 memory channels (64 data wires each) × DDR5-6400: 614 GB/s (rated)…". |
| 2.2 | viewer m12 | "A pulse on one data wire passes every slot, and in each slot it reaches one chip of every rank." [F34] |
| 2.4 | viewer n4 | "…it ran at twenty-four hundred million transfers per second instead of twenty-one hundred, paying in delay, power and price." [F45] [F44] ("million transfers per second", matching 2.2's spoken definition). |
| 2.5 | viewer m5 | "And the split doubles the check chips." [F52] / "To survive a whole chip failing, each channel needs its own two check chips, a quarter more chips instead of an eighth." [F51] [F52] (split at the colon: 29 words as one). |
| 2.7 | viewer m8 (screen) | Card row "2 channels × 32 data wires (+ 8 check) × 6.4 Gb/s". |
| 3.4 | accuracy minor (swing) | "The price is reach and capacity: a low-voltage swing leaves little margin for echoes, so one package per channel, on a short, clean path." [F168] [F93] |
| 3.4 | accuracy minor (inset) | Inset "per delivered bit": "array (core rail): DDR5 3.0 / LPDDR5X 2.1 pJ" (small: "per chip bit 2.4 / 2.1; DDR5's check chips read too") and "output driver (I/O rail): 3.5 / 0.4 pJ". The spoken "costs about the same" rests on the per-chip-bit values; the Detail and F174 say that DDR5's 3.0 is 2.4 × 40/32 and that the 0.9 above LPDDR5X sits in "the rest". |
| 3.4 | narrative m3 | "At a tenth of full load, closer to a phone's day, the gap widens, because that idle power is paid every second." [F88] [F177] |
| 3.4 | architect m6 (screen) | Under the idle strip: "DDR5: clock circuits stay locked to answer at once; LPDDR: data clock stops between bursts [estimate]". |
| 3.6 | narrative n2 | "LPDDR was specified for a short, clean path to a soldered package, with no connector." [F168] |
| 4.2 | architect m7 | "A thousand wires per stack cannot cross a circuit board." [F102] / "So processor and stack sit side by side on wiring as fine as a chip's, usually silicon." [F103] (split: 27 words as one). Screen item 1 adds "or fine-line organic wiring [press]" (hbm notes, CoWoS-R; S-HBM-35). |
| 4.3 | architect m1 | "In one maker's stacks, four dies work side by side as one rank, each serving four of the sixteen channels through its own banks." [F111] [F166] [F181]; screen item 4 and the Claim line follow. |
| 4.3 | viewer m10 | "Even shared over all twelve dies, that is about fifteen times a DDR5 chip per die: the gain is the wider exit, not just more dies." [F166] |
| 4.5 | viewer n7 | "…a twelve-high stack would yield only eighty-nine percent." [F118] |
| 4.5 | architect m3 (Detail) | Detail: "with mass reflow all layers are joined in one step, so 'per bonding step' means per joined layer [estimate]". (Spoken text dropped; see below.) |
| 4.6 | viewer m4 | "That needs no silicon under the wires and reaches farther, so stacks need not all crowd the processor's edge, and more could fit around it." [F123] |
| 5.2 | viewer m2 | "On-chip SRAM holds a bit in six transistors and no capacitor." [F136] / "No refresh, and a read that costs about a hundredth of the energy of an off-chip one." [F136] [F137] (split: 28 words as one). F137 checked: 5 pJ (32 KB SRAM) against 640 pJ (off-chip DRAM), 32-bit read, 45 nm = 1/128, so "about a hundredth"; per access only (SRAM leaks). Screen item 2 adds "≈ 1/128 [model]". |
| 6.2 | narrative n1 | "Seconds for a server socket, over ten for a CXL card." [F154] |
| 6.2 | accuracy minor (screen) | Socket band "DDR5 / MRDIMM socket: 2.5–5 s with 1 module per memory channel; ≈ 12 s with 2 [model]" (6 TB ÷ 499 GB/s = 12.0 s). |
| all | narrative m1 | Every scene target, every act minute, the header and the Word count section reset from the draft-8 count; the stale 4,277 table is replaced. |
| — | accuracy nits | A-n1 (idle strip "datasheet maximum": with architect m5); A-n2 (unrounded module-pair split: 3.4 Detail, F174); A-n3 ("(2026)" on the SOCAMM2 bar); A-n4 (HBM3E card "dies per wire: 2–3 (8- to 12-high; ranks take turns); 16-high sampled"); A-n5 (header and Word count: done with narrative m1). A-n4b is optional and its line is replaced by J4. |
| — | viewer nits | n6 (screen): the HBM3E card shows "signal swing only 0.4 V" in large type, "I/O supply (VDDQ) 1.1 V" in small type. n8: no change needed. |

## Not applied, and why

- **Drop order applied in full (decisions' budget rule), still over:** viewer m7 (2.1, −4; the screen's 32-wire band
  carries the referent), architect m3's spoken text (4.5, −4; its correction is on screen, item 4: "stacks are tested
  before mounting; a stack that fails after mounting can take the processor with it [estimate]", and the reflow note is
  in the Detail), viewer m11 (3.4, −1; item 2's current arrows show where the resistors connect), viewer m3 (4.6, −6;
  "the kind processors are made on" moved to the screen label).
- **Viewer nits over 3 words (rule: ≤ 3 words with exact text):** n1 (0.1 base die, +6), n3 (1.2 why tRC is longer,
  +9), n9 (6.2 wafer pointer, +12).
- **Viewer n5** (3.1 "on each bit of its bus … per DDR5 wire", +1): "acceptable as is, if room" (and architect n4: keep);
  no room.
- **Declined in `r7_decisions.md`:** narrative m6 (the 4.6 Detail now says HBM4 inherits 4.5's costs), narrative m8,
  narrative m2/m7/n3/n4 (storyboard notes; `video/storyboard.md` not edited here), architect m2 and n1–n5.

**Candidates for the last 23 words (not applied; a triage decision is needed).** Each keeps its content on screen;
none is a cost line:

| Scene | Line | Δ words |
|---|---|---|
| 6.1 | "Two tanks of nearly equal size, with very different pipes." (item 2 shows it) | −10 |
| 4.3 | viewer m10's clause ": the gain is the wider exit, not just more dies" (revert; item 7 carries both per-die bases) | −10 |
| 5.1 | "Recall: a DDR memory channel needs over a hundred and sixty pins." (item 3) | −12 |
| 4.2 | "Either a whole slab under both, an interposer, or small silicon bridges under the wires." (item 1) | −15 |
| 4.6 | viewer m4 back to draft 7 ("so more stacks could fit around a processor") | −7 |
| 2.4 | viewer n4's unit back to screen only (the dial shows MT/s) | −4 |

## Fact sheet

- **No new rows; none retired.** F40's claim and value now count loads per channel (5–20), F113's claim says "about
  the same as LPDDR5X", F137's claim says "about a hundredth", F174's value is the draft-8 inset and wire split, F88's
  value adds the split, F182's claim, value, tag and sources are rewritten for J1.
- **Draft 8 notes (31 rows):** listed in the header of this file.
- **Conflicts, Round 7:** SOCAMM2 1.5 vs 2 TB per processor (used as a range); HBM3E against LPDDR5X ordering (not
  claimed; access patterns differ); the yardstick socket's two-module rate (continued; 2.2's measured wording used).

## Checks run

- `python3 tools/split_narration.py --check`: 30 scenes, 258 cues, 4,243 words, 32.1 min at 132 wpm.
- Every narration line without a marker is a transition or restatement (36 lines, all present in draft 7); every
  factual draft-8 line carries a marker; every cited F-number exists in the fact sheet (scripted scan).
- Spoken numbers against screen and rows: sixty to eighty percent = strip ≈ 60 % / ≈ 80 % (0.2, F7); up to twenty =
  "5–20 chip inputs per channel" (2.3, F40); twenty-four hundred million transfers per second = 2,400 MT/s (2.4, F45);
  driving bits / standing = 7.2 + 2.8 = 10.0 (3.4 screen, F88, F174); one and a half to two terabytes / three / six =
  1.5–2 TB, 3 TB, 6 TB (3.6, F182); four of the sixteen channels = 16 channels, 4 per die (4.3, F111, F181); about
  fifteen times = 13–16× (4.3, F166); about seven, a third, about the same as LPDDR5X = 7.1 against 21.9, 6.5, 4.6
  (4.4, F113, F88); eighty-nine percent = 89 % (4.5, F118); about a hundredth = 5 / 640 = 1/128 (5.2, F137).
- Longest cue 27 words (4.4, J4's exact text); every other cue ≤ 26.
