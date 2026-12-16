# Round 8 accuracy review: script draft 8 (2026-12-16)

Reviewer: fresh accuracy reviewer (brief: `ops/prompts/script_review.md`, section 1, with the round-5 calibration).

## Inputs read
- `docs/script.md` (draft 8, all scenes: narration, On screen, Detail, word-count tables).
- `docs/fact_sheet.md` (F1–F183 and Conflicts, rounds 2–7).
- `docs/sources/ddr.md`, `lpddr.md`, `hbm.md`, `beyond.md`, `crosscut.md` (the quotes for S-DDR-21/23/35/36/37,
  S-LP-17/20, S-HBM-15 and hbm Mechanisms 2–3, S-BX-247, S-BX-243/253, S-BX-17, S-XC-30).
- `docs/studies/s04_energy.md` (S-ST04-06 Fig. 22 idle + refresh; I/O standby mechanism; 10 % load) and
  `results/s04_energy/energy_table.csv` (each component recomputed for DDR5 RDIMM x8, LPDDR5X module and package,
  HBM3E anchored and bottom-up).
- One web lookup: TrendForce 2026-03-04 (S-LP-17). It confirms the 2 TB figure word for word: "enabling up to 2TB of
  LPDRAM on an 8-channel server CPU platform", and that Micron "has started shipping customer samples of a 256GB
  SOCAMM2". The notes had recorded this as a paraphrase; it is now a quote.

## Overall
Draft 8 is accurate. I found no blocking or major finding. Every spoken number I re-derived matches its row and source,
within the stated rounding. Every new or changed draft-8 line holds against the notes and S04: the 3.4 split, 2.3's
command loads, 4.4's HBM wording and idle-plus-refresh label, 5.2's SRAM hundredth, 1.3's pace line and 4.3's rank
line. What remains are basis and labelling issues:
- 3.6 compares DDR5 at 256 GB modules against SOCAMM2 at its largest (sampling) module. 2.7 has already shown 512 GB
  modules, so "six with two modules" reads as if six terabytes needs a second module.
- 3.4: the narration says the array read "costs about the same", but the inset's large numbers read 3.0 against 2.1.
- 4.3 uses "rank" in a sense that differs from 2.1's definition.
- Several "Value on screen" cells in the fact sheet are stale. In F123 the stale cell repeats a gloss that the project
  already ruled wrong.

## Blocking
None.

## Major
None.

## Minor

**A-m1. 3.6: the DDR5 capacity basis is narrower than SOCAMM2's, and "six with two modules" is not the only way to
six.**
- Line: "A DDR5 socket holds three, or six with two modules per memory channel." [F182]. Screen: "3 TB with 1 module
  each, 6 TB with 2".
- What is wrong: the 3 TB figure is 12 × 256 GB modules. SOCAMM2, however, is counted at its largest module, the
  sampling 256 GB one (2 TB). The script itself says in 2.7 that "one module can hold five hundred and twelve
  gigabytes", and S-DDR-37 is titled "512GB DDR5 RDIMM: 12TB per Dual-Socket Server at 9200 MT/s". That is 6 TB per
  socket with one module per memory channel (announced September 2026, volume 2H 2027, S-DDR-36). An expert would
  object that six terabytes does not need two modules.
- The conclusion (DDR5 sockets hold several times more) holds, and is stronger on this basis. Whether the yardstick
  EPYC 9005 accepts 512 GB 3DS modules at one per channel is not in the notes. Its published maximum is 6 TB.
- Fix, with no extra spoken words if the screen carries it: keep the narration and change the screen bar to "DDR5
  socket, 12 memory channels: 3 TB (12 × 256 GB); 6 TB with 2 per channel, or with 512 GB stacked modules [vendor spec;
  press; model]".
- Or say: "A DDR5 socket holds three to six terabytes." (−4 words), with the same label.
- Add S-DDR-37 to F182.

**A-m2. 3.4: the spoken "about the same" sits on a different basis from the inset's large numbers.**
- Line: "Reading bits out of the array costs about the same in both." [F174]. Inset (large): "array (core rail): DDR5
  3.0 / LPDDR5X 2.1 pJ", per delivered bit; small: "per chip bit 2.4 / 2.1".
- What is wrong: per delivered bit, 3.007 against 2.079 (S04 `nom_core_rdwr`) is 1.45×. The viewer hears "about the
  same" while the larger figures on screen differ by almost half. The claim holds only per chip bit (2.4 against 2.1,
  1.14×), as the Detail says.
- Fix (+2 words): "Reading bits out of each chip's array costs about the same in both." Keep the inset as drawn. The
  small "DDR5's check chips read too" line then explains the 3.0.

**A-m3. 3.6: the 2 TB SOCAMM2 figure has a date but not its status.**
- Screen: "8 SOCAMM2 (2026): up to 1.5–2 TB [vendor spec; press]". Narration: "tops out around one and a half to two
  terabytes".
- What is wrong: 1.5 TB is a product configuration (NVIDIA Vera). 2 TB needs 256 GB modules that were "customer
  samples" in March 2026 (S-LP-17, confirmed above). AGENTS.md requires "sampling" with a date.
- Fix (screen only): "8 SOCAMM2: 1.5 TB (shipping CPU, 8 × 192 GB); 2 TB with 256 GB modules (sampling, March 2026)
  [vendor spec; press]".
- In F182, replace "a paraphrase, not a quoted string" with the TrendForce quote "enabling up to 2TB of LPDRAM on an
  8-channel server CPU platform".

**A-m4. 4.3: "rank" now means something different from 2.1's definition.**
- Line: "In one maker's stacks, four dies work side by side as one rank, each serving four of the sixteen channels
  through its own banks." [F111] [F166] [F181].
- What is wrong: 2.1 defines a rank as "the chips that answer one command together". In this HBM organisation the four
  dies serve different channels and do not answer the same command. They share a stack ID (hbm Mechanisms 3,
  S-HBM-15: "four slices per rank"). The source calls it a rank, so this is not false. But a careful viewer, or an
  expert, will see that the word changed meaning between 2.1 and 4.3.
- Fix (same length): "In one maker's stacks, four dies form one layer of the stack, a rank, each serving four of the
  sixteen channels through its own banks." Alternatively, keep the line and add a small screen note: "rank here = 4 dies
  sharing one stack ID; each takes its own commands".

**A-m5. 4.4: "about the same as LPDDR5X" sits beside a 4.6 bar.**
- Line: "That is roughly a third of our DDR5 figure, and about the same as LPDDR5X." [F113] [F88].
- What is wrong: the chart puts 7.1 beside 6.5 (module) and 4.6 (package). Against the package bar 7.1 is 1.54×. The
  decision J4 basis supports the narration: on a common streaming basis HBM3E is 5.3–6.2, between 4.6 and 6.5. But
  that basis is not on screen, and the footnote only says the HBM test opens a row every 128 B.
- Fix (same length): "…and in the same range as LPDDR5X." Optionally add a thin bracket on the HBM3E bar: "same
  basis as the LPDDR bars (open rows): ≈ 5.3–6.2 [model]".

**A-m6. 4.5: the narration still says a bad bond takes the package; the correction is on screen only.**
- Line: "But one bad bonding step can still scrap the stack, and once mounted, the whole package with it." [F118]
  [F109].
- What is wrong: as heard, the bad bond itself scraps the package after mounting. Finished stacks are tested before
  mounting (the Detail and the screen item 4 say so). A package is lost only if a stack fails after mounting.
- The triage dropped the spoken fix for the word budget. A fix with no extra words: "But one bad bonding step can
  still scrap the stack, and a stack that fails once mounted takes the package." (−1 word).

**A-m7. Fact sheet: stale "Value on screen" and tag cells that contradict the script.** The fact sheet is a
deliverable, so each of these should be brought into line with draft 8:
- F123: "SPHBM4 (serialized HBM4)". Decision H5 ruled this gloss wrong; the script correctly says "Standard Package
  HBM4".
- F88 and F113: "[model on datasheet maxima]". The script uses "[model on datasheet values + estimates]" and nominal
  values (0.75 × maxima).
- F174 Tag: "[model on datasheet maxima]", but the inset is nominal.
- F121: "shipping parts, 2026: 2.4–3.3 TB/s". The script says "2.4–3.0 TB/s per stack; rated up to 3.3".
- F154: "LPDDR: 0.2–1.3 s". The script says 0.2–1.5 s.
- F4: "4.3: 128× the wires × 1.4–1.5× the rate". The script says 1.44–1.53×.
- F66: card "64 + 16 wires × 6.4 Gb/s; up to 4 ranks per wire". The script says "2 channels × 32 data wires (+ 8 check)
  × 6.4 Gb/s"; "2 ranks per wire (4 with 2 modules…)".
- F111: card "2–4 dies per wire (… 8- to 16-high)". The script says "2–3 (8- to 12-high); 16-high sampled".

## Nit

- **A-n1 (2.4, F45).** F45's draft-8 note quotes "…it ran at twenty-four hundred million transfers per second instead
  of twenty-one hundred…". The script line has no unit: "it ran at twenty-four hundred instead of twenty-one hundred".
  Make the record match the script.
- **A-n2 (4.6, F123).** The script says "so stacks can sit back from the processor's edge". F123's draft-8 note and
  the 4.6 Detail quote "so stacks need not all crowd the processor's edge, and more could fit around it". Update both
  records. The shorter line is a fair [estimate] on "longer supported channel length".
- **A-n3 (3.4 inset).** "output driver (I/O rail): 3.5 / 0.4 pJ". The 0.4 is the LPDDR5X module (0.394); on the
  package it is 0.3 (0.295). Label it "LPDDR5X module".
- **A-n4 (3.4 Detail).** "Much of the rest" = core 2.87 + RCD 2.20 = 5.07 (73 %). The core read (0.93) is not "busy
  or not" power. Standing power alone (core standby 1.94 + RCD 2.20) is 4.14 of 6.92 = 60 %. "Much of" still holds;
  correct the Detail and F174.
- **A-n5 (4.3 screen item 7).** "per answering die: 256 wires vs 8 ≈ 39–49×" reads as 256 ÷ 8 = 32. Use "256 wires
  vs 8, at 1.2–1.5× the rate ≈ 39–49× [model]".
- **A-n6 (4.4).** "Measured on a whole, faster stack…": the measurement covers six stacks of one GPU. Per bit this
  makes no difference, and the screen line says "a whole GPU's stacks". A neutral wording: "Measured on whole, faster
  stacks…".
- **A-n7 (6.2).** "Seconds for a server socket, over ten for a CXL card." The socket band label now includes "≈ 12 s
  with 2", so the socket also goes past ten. This is acceptable because the narration describes the one-module case,
  but "Seconds for a server socket, about fifteen for a CXL card" would remove the overlap (same length).

## Verified holds (re-derived or checked against the quote)
- **0.1:**
  - 6.4 GB/s per x8 DDR5-6400 chip.
  - 1,024 × 9.2–9.8 ÷ 8 = 1.18–1.25 TB/s.
  - ≈ 184–196× → "about two hundred".
- **0.2:**
  - 70.6 GB model.
  - KV cache 80 × 8 × 128 × 2 × 2 B = 320 KiB; × 8,192 = 2.68 GB.
  - 60 % = 1,201 ÷ 2,048 and 1,901 ÷ 3,277.
  - 80 % median (S-ST05-01).
- **1.1:**
  - 32 ms, halved above 85 °C.
  - 295 ns ÷ 3.9 µs = 7.6 % (8 % [sim]).
  - 410 ns ÷ 3.9 µs = 10.5 % (11 % [sim]).
  - "Every DRAM family pays some of this tax" is properly scoped.
- **1.2:**
  - 1 KB = 8,192 cells.
  - tRCD 13.75 / 14.4 / 16.0 / 18 / 16 ns.
  - tRC 45–60 ns.
- **1.3 (new pace line):**
  - 8 ÷ 3.2 = 16 ÷ 6.4 = 2.5 ns.
  - 16 ÷ 4.8 = 3.3 ns; 16 ÷ 8.8 = 1.8 ns.
  - GDDR6 1 ns → 16 Gb/s (TN-ED-03).
  - "Extra silicon" is correctly [estimate].
  - 32 banks (x4/x8).
  - Atoms 64 B and 32 B.
- **1.4:** 512 / 32 GB/s, both peaks (S-BX-106).
- **2.1:**
  - 12 × 64 × 6.4 ÷ 8 = 614 GB/s; ÷ 70.6 = 8.7.
  - 10 × x4 = 32 + 8.
  - 2 modules per channel (S-DDR-23).
  - DRAM up to 50 % of server cost (S-BX-01).
- **2.2:**
  - 159 / 103 / 56 / 70 mV.
  - 6,400 / 5,200 MT/s (S-DDR-25).
  - 499 GB/s → 7.1.
- **2.3 (new):**
  - Per DDR5 channel: 1Rx8 = 4 + 1 = 5; 2Rx4 = 2 × (8 + 2) = 20.
  - "Up to twenty loads on each wire" and the screen's "5–20 per channel" are correct. They describe the counterfactual
    of an unregistered module.
  - One RCD load per module.
- **2.4:** 2,400 against 2,133 MT/s; eye 56 → 84 mV at 2,400.
- **2.5:**
  - 64 × 16 = 128 B.
  - 8/32 = 25 % against 8/64 = 12.5 %.
  - Two x4 check chips per 40-bit channel.
  - 136/128 × 80/64 = 1.33.
- **2.6:**
  - 102.4 against 51.2 GB/s.
  - 16 × 102.4 = 1,638 → 23.2 tokens/s.
  - 2026 per-core 4.0 / 6.4.
  - +10 chips (MRCD + 10 MDB against an RCD).
- **2.7:** 51.2 GB/s card row; > 160 pins (S-BX-17); 512 GB 3DS with dates.
- **3.1:** 28 Gb/s per data bit; 32 × 28 ÷ 8 = 112; 1,792 GB/s.
- **3.2:** eye ½ and ⅓; 3 bits per 2 symbols; JESD239 March 2024.
- **3.3:** 16 × 2 × 3 = 96 GB; 1,792 ÷ 70.6 = 25.4; 112 ÷ 51.2 = 2.2; 1.7× [analyst estimate via press].
- **3.4 (new split), from S04 `energy_table.csv`:**
  - DDR5 x8 21.85 = 0.034 + 3.007 + 3.963 + 2.814 + 3.505 + 1.21 + 2.197 + 2.5 + 2.622.
  - Wire 10.03 = standing 2.81 + driving 7.22 (3.505 + 1.21 + 2.5).
  - Standing check: 1,153 mW ÷ 409.6 Gb/s = 2.81.
  - Module-pair gap 15.40; wire 8.49 (55 %, "the largest part").
  - LPDDR5X module 6.45; package 4.61.
  - ×4.9 / ×4.1 / ×2.1 at 10 % load.
  - VDDQ 1.1 / 0.5 V; 80 mW / 0.3 mW idle.
  - Termination 14.8 / 2.8 mW.
  - "Low-voltage swing" wording correct (≈ 0.27 V swing).
- **3.5:** 546 GB/s → 7.7 tokens/s; 448–672 GB/s mid-range cards.
- **3.6:**
  - 128 × 9.6 ÷ 8 = 153.6 GB/s = 3 × 51.2.
  - Per wire 1.2 / 0.8 / 1.6 GB/s.
  - 1.5 TB (S-LP-20 "Up to 1.5 TB SOCAMM").
  - 2 TB (S-LP-17, quote confirmed).
  - 6 TB at 2DPC (S-DDR-23); 12 × 256 = 3 TB [model].
  - "Up to 1 TB/s (1 TB, 1.5 TB)" against 1.2 TB/s.
  - 720 ÷ 768 = 15/16.
- **4.1:** JESD229 2011; TSVs ≥ 40 % (2012); JESD235 2013; 1,024 × 1 Gb/s = 128 GB/s.
- **4.2:** 1 TB/s × 8 ÷ 1,024 = 7.8 Gb/s; 0.4 V; 1–4 µm against ≥ 90 µm; "usually silicon" with an organic option.
- **4.3:**
  - 16 channels × 2 × 32 bits; BL8 → 32 B.
  - 4 dies × 4 channels = 16 (S-HBM-15, hbm Mechanisms 3).
  - 192 / 288 GB.
  - 128 × 1.44–1.53 = 184–196.
  - Per die 13–16× (12-high).
  - Card verdict 20–24×.
  - 8,000 ÷ 70.6 = 113 → ≈ 13 × 8.7.
- **4.4 (new):**
  - 3.92 pJ/bit = 1.21 + 2.24 + 0.3 + 0.17.
  - 248 W; 248 ÷ (4.52 TB/s × 8) = 6.9; 7.13 with PHY and regulator; 7.13 ÷ 21.85 = 0.33.
  - Idle + refresh ≈ 38 W read from Fig. 22 (S-ST04-06), properly labelled.
  - 8 TB/s and 288 GB against 1.8 TB/s and 96 GB.
  - ≈ 417 x16 channels.
- **4.5:** 775 µm; 0.99⁸ = 92.3 %, 0.99¹² = 88.6 %; 0.16 ÷ 0.296 = 0.54; ≈ 3× (one report 4×).
- **4.6:**
  - 2,048 × 8 ÷ 8 = 2 TB/s.
  - Shipping 2.4–3.0 TB/s, rated 3.3.
  - VDDQ 0.7–0.9 V.
  - SPHBM4 512 signals, 4:1, organic substrate, July 2026.
- **5.1:**
  - 114 ns; 214–271 ns; DRAM part 32–48 ns.
  - 27–31 W at 36 GB/s → 94–108 pJ/bit.
  - 70.6 ÷ 32–36 = 2.0–2.2 s per token.
  - Four pins per lane, ≈ 4× per pin (S-BX-17).
- **5.2 (new):**
  - 5 ÷ 640 = 1/128 → "about a hundredth". Scope: 32-bit read, 32 KB SRAM against off-chip LPDDR2 at 45 nm
    (S-BX-247).
  - 38.1 Mb/mm².
  - 296 and 446.67 Mb/mm² → 7.8–11.7×.
  - 256 × 500 MB = 128 GB < 288 GB.
- **5.3:** 4 Gb of 8 on the bottom 4 of 8 dies; "3x slower", "10 times less dense"; LPDDR6-PIM dated.
- **6.1:**
  - 20 TB / 576 TB/s and 17 TB / 14 TB/s (S-XC-30).
  - 0.035 s ≈ 1/29; 1.2 s.
  - 75 µs ÷ 0.114 µs ≈ 660×.
- **6.2:**
  - Bands 0.02–0.05 s, 0.2–1.54 s, 2.5–4.9 s, 12.0 s (6 TB ÷ 499 GB/s), 15 s (756 GB ÷ 52 GB/s).
  - 22 % of wafers and 9 % of bits (forecast, June 2026).
  - MI455X 432 GB ÷ 23.3 TB/s = 0.019 s.
- **Dates on announced and planned items:**
  - Present on: DDR6 preview (Nov 2026), 6700P DDR5-8000 (July 2026), second 512 GB module (Sept 2026), MI455X
    (Aug 2026), LPDDR6-PIM (Aug 2026), HBF (Aug 2026), SPHBM4 (July 2026), HBM4 16-high.
  - Missing only on SOCAMM2's 2 TB (A-m3).
- **Vendor balance:** DRAM makers are named evenly in the source lines, and the screen labels say "one maker". GPU and
  CPU product names are text only.

## Counts

| Severity | Count |
|---|---|
| Blocking | 0 |
| Major | 0 |
| Minor | 7 |
| Nit | 7 |

## The 3 most important fixes
1. **A-m1 (3.6):** put the DDR5 capacity on the same basis as SOCAMM2. The label should say that 3 TB is 12 × 256 GB,
   and that 6 TB comes from two modules per channel or from 512 GB stacked modules at one. Or say "three to six
   terabytes". Add S-DDR-37 to F182.
2. **A-m2 (3.4):** "Reading bits out of each chip's array costs about the same in both." This matches the spoken claim
   to the 2.4 / 2.1 per-chip basis; the inset's larger 3.0 / 2.1 is per delivered bit.
3. **A-m7 (fact sheet):** fix the stale "Value on screen" and tag cells in F123, F88, F113, F174, F121, F154, F4, F66
   and F111, and add A-m3's "sampling, March 2026" to the SOCAMM2 2 TB label.
