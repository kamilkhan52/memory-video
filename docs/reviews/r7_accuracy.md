# Round 7 accuracy review: script draft 7 (2026-12-16)

Reviewer: fresh accuracy reviewer (round 7). Brief: `ops/prompts/script_review.md`, section 1, with the round-5
calibration paragraph applied strictly.

## Inputs read

- `docs/script.md` (draft 7, all scenes, On screen and Detail lines).
- `docs/fact_sheet.md` (F1–F183 and Conflicts, rounds 4–6).
- `docs/sources/lpddr.md` (S-LP-12, S-LP-13, S-LP-17, S-LP-20, S-LP-21 and the Vera table and Conflicts 4) and
  `docs/sources/ddr.md` (S-DDR-23, S-DDR-25, the platform table), as needed for the rows checked.
- `docs/studies/s01_array.md` (tRC/tRCD table), `results/s04_energy/results.md` and `energy_table.csv` (nominal
  components per configuration, used to re-derive every 3.4 and 4.4 number).
- Web lookups: none. The notes held what was needed; the main finding below rests on a full-text source already
  in `docs/sources/lpddr.md` (S-LP-17).

## Overall

Draft 7 is accurate in almost every number. All the arithmetic re-derived below holds: bandwidths, token ceilings,
seconds-to-read-all, ratios, the S04 energy splits. Most of the new draft-7 lines check out: the idle-power principle
and the split of the energy gap in 3.4, the 4.3 rewrites, the 4.4 reordering and the 6.2 bands. There are two
majors. (1) 3.6's new capacity line presents NVIDIA Vera's configured 1.5 TB as the place where SOCAMM2 "stops", and
puts the whole 4× gap to a 6 TB DDR5 socket down to "no second module". A full-text source in our own notes says
256 GB SOCAMM2 modules allow up to 2 TB on an eight-channel CPU, and a DDR5 socket already holds 3 TB with one
module per memory channel. (2) 2.3's new opening line says "ten to forty loads on each wire". That count is per
module, not per wire. In DDR5 each channel's command wires reach only that channel's chips, so it is 5 to 20 per
wire, and the screen in the same scene draws 20. The rest are minor or nit: a "half-volt swing" that is really the
rail, a 6 TB socket in 3.6 that would sit in 6.2's CXL band, an unclear referent for "a twentieth", and labels.

## Findings

### Blocking

None.

### Major

**A-M1 (3.6, new in draft 7). "So one processor's SOCAMM2 stops at about one and a half terabytes, where a DDR5
socket with two modules per memory channel holds six." [F182]**
- What is wrong: 1.5 TB is one product's configuration: NVIDIA Vera, 8 × SOCAMM2 at 192 GB (S-LP-20). It is not
  where SOCAMM2 stops. Our notes record 256 GB SOCAMM2 modules: Micron's range is 48–256 GB (F96, in the same
  scene's wire card), sampled in March 2026. S-LP-17 (TrendForce 2026-03-04, full text) gives "up to 2 TB on an
  8-channel CPU". The "So" also puts the whole 4× gap down to "no second module". But a 12-channel DDR5 socket
  already holds 3 TB with one module per memory channel (12 × 256 GB, F154 detail). Half of the 4× therefore comes
  from slot count (12 against 8) and module size (256 against 192 GB), not from the second module.
- Why it matters: the line is the spoken cost of SOCAMM2 (decision I1), and an expert will check it. Both numbers
  are right vendor specs, but the sentence makes a product limit sound like a property of the interface and
  overstates the share caused by the limit just named. Also, the 6 TB socket runs at a lower rate (screen only),
  which the spoken comparison does not say.
- Fix (same length, keeps the TB units of I1): "So a processor with eight SOCAMM2 modules holds about one and a
  half to two terabytes, where a DDR5 socket holds three with one module per memory channel, and six with two."
  Shorter alternative: "So one processor with eight SOCAMM2 modules stops at about two terabytes; a DDR5 socket
  holds six, with two modules per memory channel, at a lower rate." Screen item 4: change the first bar to "one
  processor, 8 SOCAMM2: 1.5 TB (shipping) to 2 TB (256 GB modules) [vendor spec; press]". Add a tick on the DDR5
  bar at "3 TB at 1 module per memory channel [vendor spec; model]". Update F182 (add S-LP-17; note that 1.5 TB is
  Vera's configuration).

**A-M2 (2.3, new in draft 7). "Command wires suffer first: every chip on the module listens to them, ten to forty
loads on each wire." [F40]**
- What is wrong: F40's 10–40 counts the chips on a module (1Rx8 with check chips = 10; 2Rx4 with check chips = 40).
  In DDR5 each channel has its own command wires (1.3, 2.5; the RCD has a separate output for each channel), so
  each wire reaches only that channel's chips: 5 (1Rx8) to 20 (2Rx4). F41's own note says so: "on a 1Rx8 module
  each channel's command wires reach five chips". Item 1 of the same scene draws "Command wires fanning out to 20
  chips". Draft 5's "on a module of ten to forty chips" was correct; moving the count onto "each wire" doubled it.
- Why it matters: a spoken number that is off by a factor of two, and that contradicts the script's own channel
  definition (H1) one act after it is set up.
- Fix: "Command wires suffer first: every chip on the module listens to them, up to twenty loads on each wire."
  Or keep the module count: "Command wires suffer first: on a module of ten to forty chips, every chip listens to
  them." Screen item 2: "host sees 1 command load per channel, not 5–20 chip inputs [vendor spec; count = model]"
  (or keep "10–40 chips per module"). Update F40.

### Minor

**A-m1 (3.4). "The price is reach and capacity: a half-volt swing leaves little margin for echoes, so one package
per channel, on a short, clean path." [F168] [F93]**
- What is wrong: 0.5 V is LPDDR5X's VDDQ rail, not its swing. F83 has stated since draft 2: "'I/O runs on' (the
  supply rail), never 'swings'; … the actual swings are about 0.27 V (LPDDR5X)". The line also follows "Its I/O runs
  on half a volt", so the viewer hears rail and swing as the same thing. The causal clause is [estimate] with no
  source (F168 says so).
- Fix: "The price is reach and capacity: so low a swing leaves little margin for echoes, so one package per channel,
  on a short, clean path."

**A-m2 (3.6 against 6.2). 3.6 compares SOCAMM2 against "a DDR5 socket with two modules per memory channel" (6 TB);
6.2 says "Seconds for a server socket, over ten for a CXL card".**
- What is wrong: the 6 TB two-module socket just named in 3.6 takes about 12–14 s to read once (6 TB ÷ 384–499
  GB/s at 4,000–5,200 MT/s; F176, Conflicts). That puts it in the "over ten" band that 6.2 gives to CXL alone. The
  6.2 screen band is qualified ("1 module per memory channel: 2.5–5 s") and the Detail notes it, but the spoken
  contrast now conflicts with a socket the viewer heard about 13 minutes earlier.
- Fix: either A-M1's version of 3.6, which names the 3 TB one-module socket first, or in 6.2: "Seconds for a server
  socket at full speed, over ten for a CXL card, built for bytes that wait." Also draw the 6 TB socket point on the
  map with its own label ("2 modules per memory channel, lower rate: ≈ 12 s [model]") so the CXL band is not
  presented as unique.

**A-m3 (4.4). "And that is with only a twentieth as much memory waiting behind each gigabyte per second." [F113]
[F88]**
- What is wrong: the referent is unclear. The sentence before ends "no lower than LPDDR5X", so a viewer compares
  with LPDDR5X. Against the on-package LPDDR5X (4 GB per x16 channel at 19.2 GB/s = 0.21 GB per GB/s) HBM's 0.029
  is about a seventh, not a twentieth. "A twentieth" is against the DDR5 module (0.029 ÷ 0.63 = 1/21); against the
  LPDDR5X module (0.83) it is 1/28. The screen lists only DDR5 RDIMM, the LPDDR5X module and HBM3E.
- Fix: "And that is with a twentieth of the DDR5 module's memory waiting behind each gigabyte per second." Or add
  "LPDDR5X in the package 0.21" to the GB per GB/s labels and say "far less memory waiting behind each gigabyte per
  second".

**A-m4 (0.2). "Real machines reach about eighty percent of it." [F7]**
- What is wrong: the 80 % is the median of memory-bound 7B runs on Apple M-series machines (F7). The strip under it
  shows a server reaching about 60 % of its rated bandwidth, so "real machines" in general is broader than the
  evidence, and the screen shows the counter-case. This is a simplification an expert may accept, hence minor.
- Fix: "Measured machines reach about eighty percent of it." (the draft-3 wording), or "Machines with memory in the
  package reach about eighty percent of it."

**A-m5 (3.4, inset item 5). "array, per bit (core rail): DDR5 2.4 / LPDDR5X 2.1 pJ", shown beside bars in "pJ per
delivered bit".**
- What is wrong: 2.4 is per bit read from one DDR5 chip. Per delivered data bit, S04's DDR5 column read on the core
  rail is 3.0 pJ (`energy_table.csv`, nom_core_rdwr 3.007), because the check chips read too (40 bits read per 32
  delivered). LPDDR5X is 2.1 on both bases. "About the same" holds per chip bit; per delivered bit DDR5 is 43 %
  higher, and that extra (0.9 pJ) sits inside "the rest". The narration ("Reading bits out of the array costs about
  the same in both") is fine, but on a chart labelled "per delivered bit" the inset reads as the same unit.
- Fix: label "array, per bit read from a chip (core rail): DDR5 2.4 / LPDDR5X 2.1 pJ"; Detail: "per delivered bit
  3.0 / 2.1: DDR5's check chips read too [model, S04]".

**A-m6 (3.6, screen item 4). "DDR5 socket, 12 memory channels × 2 modules: up to 6 TB, at a lower rate [vendor
spec]".**
- What is wrong: the tag covers 6 TB (S-DDR-23), but "at a lower rate" has no EPYC 9005 source. The two-module rate
  for that platform is still not in the notes (Conflicts rounds 4–6), and the mechanism is sourced through the Xeon
  6700P (press).
- Fix: "… up to 6 TB [vendor spec], at a lower rate (2.2) [press; estimate]".

### Nit

**A-n1 (3.4, screen item 3).** The idle strip "80 mW per DDR5 chip; 0.3 mW per LPDDR5X channel" uses datasheet
maxima (Detail: "Idle: datasheet maxima"; F86), while the bars below it use S04 nominal values (0.75 × maxima). Add
"(datasheet maxima)" to the strip, as F86's screen value already does, or scale it to nominal (about 60 mW).

**A-n2 (3.4, Detail).** The module-pair split is quoted from rounded shares: "host PHY 1.4 (9 %)" and "the wire = 54
%". From `energy_table.csv` (nominal) the gap is 15.40 pJ/bit: I/O rail and termination 7.53 − 0.54 = 6.99, host
PHY 2.5 − 1.0 = 1.50 (10 %), wire 8.49 = 55 %; core 7.00 − 4.13 = 2.87 (19 %, of which standby 1.94 and the
check-chip read 0.93); RCD 2.20 (14 %); regulator loss 1.85 (12 %). The spoken lines hold either way. Update the
Detail and F174 to the unrounded values.

**A-n3 (3.6, screen item 4 / source line).** "one processor, 8 SOCAMM2" has no date or status. Vera has a public
tuning guide and was presented at Hot Chips 2026; add "(2026)" to the label so it meets the "announced / shipping
with date" rule.

**A-n4 (4.3, wire card).** "dies per wire: 2–4 (8- to 16-high …)" for HBM3E: 16-high HBM3E was only sampled (F111,
Conflicts round 5). Either "2–3 (8- to 12-high; 16-high sampled)" or keep the label and add "16-high: sampled" in
small type.

**A-n4b (4.4).** "Counted the way we counted DDR5 and LPDDR" claims the same scope for a figure whose measured scope
is not published. The chart footnote handles this. Optional: "Counted as nearly as we can the way we counted …".
Not a required change.

**A-n5 (header and Word count section).** The header says 4,203 words, 255 cues and a raised budget of 4,210. The
Word count section still says "Budget 4,060–4,150 … 127 words over the ceiling", and its table totals 4,277 / 260
(the reviser's count). This is internal bookkeeping, not on screen, but the table should be re-run on the final
draft-7 text.

## Verified holds (re-derived or checked against row and source)

- 0.1: 8 × 6.4 ÷ 8 = 6.4 GB/s; 1,024 × 9.2–9.8 ÷ 8 = 1.18–1.25 TB/s; 1,200 ÷ 6.4 = 187.5 ("about two hundred").
- 0.2 / F5–F7: 70.6 GB; ceiling formula; 80 % median (F7); KV 320 KiB × 8,192 = 2.68 GB.
- 1.1: 32 ms / 16 ms above 85 °C; 295 ns ÷ 3.9 µs = 7.6 %, 410 ÷ 3.9 = 10.5 %; 8 % / 11 % [sim].
- 1.2: tRCD 13.75 / 14.4 / 16.0 / 18 / 16 ns; tRC 45–60 ns (S01 table: GDDR6 45, HBM2 45, LPDDR4X 60).
- 1.3: 16 ÷ 6.4 = 8 ÷ 3.2 = 2.5 ns; 16 ÷ 4.8 = 3.3, 16 ÷ 8.8 = 1.8 ns; 32 × 16 ÷ 8 = 64 B; LPDDR/GDDR6 16 × 16 ÷ 8 = 32 B;
  HBM3 32 × 8 ÷ 8 = 32 B.
- 1.4: 512 / 32 GB/s, both peaks (S-BX-106).
- 2.1: 12 × 51.2 = 614 GB/s; ÷ 70.6 = 8.7; 10 × x4 = 32 + 8.
- 2.2: 159 / 103 / 56 / 70 mV; 6,400 / 5,200 MT/s (S-DDR-25); 12 × 64 × 5.2 ÷ 8 = 499 GB/s, ÷ 70.6 = 7.1.
- 2.4: 2,400 against 2,133 MT/s; eye 56 → 84 mV.
- 2.5: 64 × 16 ÷ 8 = 128 B; 8/64 = 12.5 %, 8/32 = 25 %, 4/32 = 12.5 %; 136/128 × 80/64 = 1.33.
- 2.6: per-core bars 5.3 / 3.2 / 4.8 / 3.2; 2026: 16 × 64 ÷ 256 = 4.0, 1,638 ÷ 256 = 6.4; 102.4 ÷ 51.2 = 2.0; 16 ÷ 12 =
  1.33; 16 × 102.4 = 1,638 GB/s, ÷ 70.6 = 23.2; STREAM 1,901 ÷ 1,201 = 1.58.
- 2.7: 512 GB 3DS; > 160 pins; 51.2 ÷ 64 = 0.8 GB/s per data pin.
- 3.1: 32 × 28 ÷ 8 = 112; 512 × 28 ÷ 8 = 1,792 GB/s.
- 3.2: eye ½ and ⅓; 3 bits / 2 symbols (9 ≥ 8 states); symbol rates 1, ⅔, ½.
- 3.3: 16 × 2 × 3 GB = 96 GB; 1,792 ÷ 70.6 = 25.4; 112 ÷ 51.2 = 2.2; GDDR7 1.7× wafer (single report, so tagged).
- 3.4 (new lines): every bar and split re-derived from `energy_table.csv`. DDR5 x8 21.85 (wire = I/O 7.53 + host PHY
  2.5 = 10.03 ✓; RCD 2.20 ✓); LPDDR5X module 6.45; on package 4.61 (wire share 0.36 + 1.0 = 1.36 ≈ 1.4 ✓). 10 % load:
  106.5 ÷ 21.85 = 4.9, 26.4 ÷ 6.45 = 4.1, 9.6 ÷ 4.61 = 2.1 (×5 / ×4 / ×2 ✓), and the DDR5:LPDDR module ratio rises
  3.4 → 4.0 ("the gap widens" ✓). "The largest part of the gap is the wire" (55 %) ✓. "Much of the rest is the power
  its chips and the RCD draw, busy or not" (core 2.87 + RCD 2.20 = 5.07 of the remaining 6.92 = 73 %) ✓. The
  idle-power principle holds as a model statement (core and I/O standby are per chip in S04). The capacity-matched
  pair disfavours LPDDR on GB per GB/s (0.83 against 0.63), so the comparison is conservative. Termination 1.1² ÷ 82
  = 14.8 mW, 0.5² ÷ 88 = 2.8 mW. VDDQ 1.1 / 0.5 V; POD against VSS-terminated LVSTL; DDR6 preview November 2026,
  dated.
- 3.5: 546 ÷ 70.6 = 7.7; 448–672 GB/s mid-range band.
- 3.6: 128 × 9.6 ÷ 8 = 153.6; 153.6 ÷ 51.2 = 3.0; 128 against 64 data wires = 2×; per data wire 1.2 / 0.8 / 1.6;
  JESD318 December 2023; 720 ÷ 768 = 15/16; LPDDR6 288 / 32 bits. The F182 numbers themselves (1.5 TB, S-LP-20; 6 TB
  2DPC, S-DDR-23) match the sources; only the framing is at issue (A-M1).
- 4.1: JESD229 2011, ≥ 40 % (2012), JESD235 2013: 1,024 × 1 ÷ 8 = 128 GB/s.
- 4.2: 1 TB/s × 8 ÷ 1,024 = 7.8 Gb/s; 9.2–9.8 rated; 1–4 µm against ≥ 90 µm.
- 4.3 (rewrites): four dies per rank × 256 = 1,024 ✓; 8 × 24 GB = 192 GB "in all" ✓, 8 × 36 = 288 ✓; 1,024 ÷ 8 = 128;
  9.2–9.8 ÷ 6.4 = 1.44–1.53; 128 × 1.44–1.53 = 184–196 ✓; 1.0–1.25 TB/s ÷ 12 ÷ 6.4 = 13–16 ("about fifteen" ✓);
  256 × 7.8–9.8 ÷ 8 ÷ 6.4 = 39–49 ✓; 1.0–1.25 TB/s ÷ 51.2 = 20–24 ✓; 8,000 ÷ 70.6 = 113 ✓, ÷ 8.7 = 13 ✓.
- 4.4: 1.21 + 2.24 + 0.3 + 0.17 = 3.92 ✓; 248 W ÷ (4.52 TB/s × 8) = 6.9 pJ/bit, 7.1 at the 3.4 scope; 7.1 ÷ 21.9 =
  0.32 ✓; 7.1 ≥ 6.5 and 4.6 ("no lower than LPDDR5X" ✓); 141 ÷ 4,800 = 0.029, ÷ 0.63 = 1/21 ✓ (referent: A-m3);
  1.8 TB/s and 96 GB ✓; 25 mm per 2 stacks = 12.5 mm ("about a centimetre") ✓; 8,000 ÷ 19.2 = 417 channels ✓.
- 4.5: 775 µm, 16 dies; 0.99⁸ = 92.3 %, 0.99¹² = 88.6 %; 0.16 ÷ 0.296 = 0.54 ("about half"); 3× (one report 4×).
- 4.6: 2,048 × 8 ÷ 8 = 2,048 GB/s; 2,048 × 9.375 ÷ 8 = 2.4 TB/s; 11.7 Gb/s → 3.0, 13 → 3.3 TB/s; SPHBM4 512 × 4:1,
  JESD330-4 July 2026.
- 5.1: 114 ns, 214–271 ns, DRAM part 32–48 ns; 27–31 W ÷ (36 GB/s × 8) = 94–108 pJ/bit; 70.6 ÷ 36 = 2.0 s,
  ÷ 32 = 2.2 s; x8 × 32 Gb/s ÷ 8 = 32 GB/s; Azure median 50 % untouched; DRAM up to 50 % of server cost.
- 5.2: 38.1 Mb/mm²; 296 ÷ 38.1 = 7.8, 446.67 ÷ 38.1 = 11.7 ("about ten times"); 256 × 500 MB = 128 GB < 288 GB.
- 5.3: 4 of 8 dies, 4 Gb instead of 8; 3× / 10×; LPDDR6-PIM nearing finalization (August 2026), dated.
- 6.1: 20 TB ÷ 576 TB/s = 0.035 s (≈ 1/29, "a thirtieth"); 17 ÷ 14 = 1.2 s; 75 µs ÷ 0.114 µs = 660×.
- 6.2 (bands): HBM/GDDR: 288 ÷ 8,000 = 0.036, 141 ÷ 4,800 = 0.029, 96 ÷ 1,792 = 0.054, 32 ÷ 1,792 = 0.018, MI455X 432
  ÷ 23,300 = 0.019 → 0.02–0.05 s ✓. LPDDR: 128 ÷ 546 = 0.23, 480 ÷ 384 = 1.25, 1,536 ÷ 1,000 = 1.54 → 0.2–1.5 s, "up
  to about a second and a half" ✓. Socket at 1 module per memory channel: 2.5–5 s ✓. CXL card 756 ÷ 52 = 15 s ✓. HBM
  22 % of wafers / 9 % of bits, forecast dated June 2026 ✓.
- Tags: every on-screen number carries a tag; announced or planned items are dated (Xeon 8,000 MT/s, 512 GB second
  maker, DDR6 preview, SPHBM4, LPDDR6-PIM, MI455X, HBF). Vendor balance: memory makers credited evenly in the source
  lines (Micron, Samsung, SK hynix each named; "one maker" on screen); processors from NVIDIA, AMD, Intel and Apple
  all appear.

## Counts

| Severity | Count |
|---|---|
| Blocking | 0 |
| Major | 2 |
| Minor | 6 |
| Nit | 6 |

## The 3 most important fixes

1. **A-M1 (3.6):** do not present Vera's configured 1.5 TB as where SOCAMM2 "stops" (256 GB modules give 2 TB on
   eight channels, S-LP-17), and do not put the whole 4× gap down to "no second module" (a DDR5 socket holds 3 TB
   with one module per memory channel). Use "about one and a half to two terabytes … three with one module per
   memory channel, and six with two".
2. **A-M2 (2.3):** "ten to forty loads on each wire" is a per-module count. In DDR5 each channel's command wires
   see 5–20 loads. Say "up to twenty loads on each wire" or "on a module of ten to forty chips".
3. **A-m1 (3.4):** "a half-volt swing" turns LPDDR5X's 0.5 V rail into a swing (about 0.27 V actual, F83). Say "so
   low a swing". Together with A-m2, make the 3.6/6.2 socket framing consistent: the 6 TB two-module socket would sit
   in the over-ten-seconds band.
