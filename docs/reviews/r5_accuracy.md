# Round 5 accuracy review: script draft 5 (2026-12-16)

Reviewer: fresh accuracy agent. Inputs read: `docs/script.md` (draft 5), `docs/fact_sheet.md` (F1–F180, Conflicts),
`docs/sources/{ddr,hbm,lpddr,beyond,crosscut,gddr}.md` (the quotes cited by the rows checked), `docs/studies/s01, s02,
s04, s05, s06`. I read nothing in `docs/reviews/`. I made 3 web lookups for one claim (EPYC 9005 two-module speed).
Two of them returned results; the page with the table (Kingston) refused the fetch.

## Overall

The draft is accurate. I re-derived every spoken number and nearly every on-screen number from its row and source
quote, and almost all of them hold (list at the end). Spoken claims are hedged to fit their scope ("our DDR5 figure",
"at most", "rated", "one maker's"). Tags are present and mostly correct. I found one clear factual error, a wrong
expansion of a JEDEC standard name on screen. The other findings are scope and wording issues, plus one spoken
number that rests on a borrowed platform figure.

---

## Major

### A1. 4.6, On screen 4: "SPHBM4 (serialized HBM4), JESD330-4, July 2026: … [JEDEC]"
- **What is wrong.** "SP" does not mean "serialized". The JEDEC release (S-HBM-04, full text reprint) says:
  "JESD330-4: Standard Package High Bandwidth Memory (SPHBM4)". The name refers to the standard (organic)
  package, which is the point of the scene. The 4:1 serialization is a feature of the standard, not its name.
- **Why it matters.** It is a wrong expansion of a JEDEC standard name, on screen, in a video that cites JEDEC
  numbers. A memory engineer would notice it at once. The tag also says [JEDEC], but F123 gives [JEDEC via
  reprint].
- **Fix.** Screen: "SPHBM4 (Standard Package HBM4), JESD330-4, July 2026: 512 data signals, 4:1 serialization,
  organic substrate [JEDEC via reprint]". Optionally, the narration can carry the name's meaning: "A sibling goes the
  other way: SPHBM4, HBM4 for a standard package, uses five hundred and twelve wires, each four times faster,
  serialized in the base die." Update the F123 screen value to match. ("Serialized in the base die" is a fair
  reading of "a new interface base die" plus "4:1 serialization"; mark it [estimate] in F123.)

---

## Minor

### A2. 2.2, narration: "Sharing buys capacity, and the bill is speed: on our job, nine tokens per second become about seven." [F176]
- **What is wrong.** The 5,200 MT/s two-module rate belongs to the 8-channel Xeon 6 6700P. The yardstick is the
  12-channel EPYC 9005 socket, whose own two-module rate is not in the notes. The detail line says so, but the
  narration says "our job", and so the "seven" lands on the yardstick socket. Two search results (snippets only)
  suggest that socket runs slower with two modules. Kingston's Turin population page shows a 2DPC RDIMM row of
  "4,400 MT/s (1R+1R), 4,000 MT/s (2R+2R)" (fetch refused, 403). Fujitsu's Genoa memory paper lists 4,400 and
  4,000 among the configuration-dependent speeds. At 4,000–4,400 MT/s, the 12 channels give 384–422 GB/s, or
  5.4–6.0 tokens/s, not 7.1.
- **Fix.** Either use wording that survives both values: "Sharing buys capacity, and the bill is speed: on our job,
  nine tokens per second fall to about seven, or fewer." Or tie the number to the processor just named: "On our
  job, that slower rate turns nine tokens per second into about seven." Then label the counter "at the 2-module
  rate of the processor above (5,200 MT/s)". Before the final render, try to fetch AMD's EPYC 9005 memory population
  guide (`56301-memory-population-guidelines-epyc-processors.pdf`) for the 2DPC row.

### A3. 4.4, narration: "HBM is chosen because it alone puts terabytes per second and hundreds of gigabytes beside one processor." [F169]
- **What is wrong.** The video's own LPDDR example shows something close. F180 and S-LP-20 give Vera at "Up to
  1.2 TB/s (256 GB to 768 GB LPDDR5X)" from 64 x16 channels, with up to 1.5 TB. That is a terabyte per second and
  hundreds of gigabytes beside one processor, without HBM. The claim holds only if "terabytes" means several
  (8 TB/s), and a listener will not hear it that way.
- **Fix.** "HBM is chosen because it alone puts several terabytes per second, and hundreds of gigabytes, beside one
  processor." The next two lines (a dozen dies per thousand wires; the GDDR ring at 1.8 TB/s) and the silent
  420-channel label then support it directly.

### A4. 2.4, narration: "DDR5 servers mostly dropped it: the third slot went away, and bigger and stacked dies supplied the capacity." [F46]
- **What is wrong.** The timing is off. Three modules per channel mostly ended in the DDR4 generation: Xeon
  Scalable (2017 on) and EPYC 7001–7003 support at most two. LRDIMMs were still common in those two-slot DDR4
  servers (for 64–128 GB modules). So the loss of the third slot does not explain why DDR5 dropped the LRDIMM. F46's
  reasons are tagged [estimate] from the ddr notes; no source ties the third slot to DDR5.
- **Fix.** "DDR5 servers mostly dropped it: with two slots per channel at most, bigger and stacked dies supplied the
  capacity behind a plain register." Or, more simply: "DDR5 servers mostly dropped it: bigger and stacked dies
  supplied the capacity instead."

### A5. 6.2, On screen 3: "LPDDR: 0.2–1.3 s" (and narration "up to about a second for LPDDR") [F154]
- **What is wrong.** S06 pairs Vera's maximum capacity (1,536 GB) with its maximum bandwidth (1,229 GB/s) and gets
  1.25 s. NVIDIA's tuning guide (S-LP-20; lpddr Conflicts 4: "Use NVIDIA's table") gives "Up to 1 TB/s (1 TB, 1.5
  TB LPDDR5X)". At 1.5 TB that is 1.5 s. Grace has the same pairing issue (480 GB at 384 GB/s = 1.25 s, not 0.94),
  but it stays inside the band.
- **Fix.** Band "LPDDR: 0.2–1.5 s [model]". Narration: "up to a second or so for LPDDR". Correct the S06 table rows
  (Vera 1,536 GB at 1,000 GB/s = 1.54 s; Grace 480 GB at 384 GB/s = 1.25 s).

### A6. 3.4 and 4.4, energy chart tag "[model on datasheet maxima]" [F88]
- **What is wrong.** The tag understates what the bars contain. The DDR5 and LPDDR5X bars include estimated host PHY,
  RCD and regulator loss. By F88's note these are about a third of the on-package gap, and the host PHY for DDR5 and
  LPDDR5X has no public figure (S04 caveats 2–3). The detail line says this, but the screen tag does not. The
  narration ("including the processor's end of the wire") claims something the tag does not cover.
- **Fix.** Chart tag "[model: datasheet maxima + estimated host PHY, RCD, regulator]". If that is too long:
  "[model; partly estimated]", with the full scope in the description.

### A7. 4.3, On screen 2: "A badge on the base die: 'HBM3: on-die ECC with real-time error reporting [JEDEC]'"
- **What is wrong.** On-die ECC sits in the DRAM core dies that hold the cells, not in the base die. The base die is
  shown as "interface, test and repair". A badge on the base die tells the viewer the ECC is there.
- **Fix.** Put the badge on the core dies (or on the stack as a whole). Keep the label text.

### A8. 4.3, Detail: "16-high HBM3E in qualification, August 2026 [press]"
- **What is wrong.** The source (S-HBM-15, STH on SK hynix at Hot Chips 2026) says "12-high HBM4 in production,
  16-high in qualification". That is HBM4. For HBM3E the notes say 16-high was sampled (hbm table: "8, 12 (16
  sampled)"; S-HBM-08: Micron 48 GB 16H HBM4 samples). F111's note repeats the misattribution.
- **Fix.** Detail: "16-high HBM3E sampled; 16-high HBM4 in qualification, August 2026 [press]". The card's "8- to
  16-high" can stay. Correct F111.

### A9. 2.2, On screen 5 (small line): "select models: 8,000 MT/s at 1 module per channel since August 2026 [press]"
- **What is wrong.** S-DDR-25 (July 20, 2026) announces a plan: "Starting as soon as this August, Intel is going to
  be enabling support…". "Since August 2026" states that it happened; no source confirms delivery. The detail line
  has it right ("announced … in July 2026, for August 2026").
- **Fix.** "select models: 8,000 MT/s at 1 module per channel (announced July 2026) [press]".

### A10. 1.4, On screen 1: "inside: 512 GB/s / at the pins: 32 GB/s [vendor spec]"; narration "about five hundred gigabytes per second inside"
- **What is wrong.** The source defines both figures as "a peak during burst operations" (S-BX-106). Scene 5.3's
  label says "(peak)", but 1.4's does not, and the narration states 500 GB/s inside as if sustained.
- **Fix.** Screen: "inside: 512 GB/s (peak) / at the pins: 32 GB/s [vendor spec]". Narration: "…about five hundred
  gigabytes per second inside at its peak, thirty-two at its pins." That adds two words; or leave the narration and
  fix only the label.

### A11. Vendor balance in source lines (1.1, 1.2, 1.3, 2.2–2.5, 3.1, 3.3, 3.4, 3.6, 4.5, 5.1)
- **What is wrong.** Nearly every DDR5, LPDDR5X and DDR4 device number is credited to one maker's datasheets (the
  DDR5 and LPDDR5X IDD tables, tRCD and tRC, banks, VDDQ, TN-ED-03, the LPCAMM2 brief, the SOCAMM2 release, CZ120,
  the Hot Chips 2026 wafer talk). Each is public and correctly cited. Still, the same maker's name sits in most
  source lines, and the house rule asks for even-handed treatment. Where the notes already hold another maker's
  full-text value, credit both. Examples: SK hynix 16 Gb DDR5 datasheet S-DDR-04 for tRFC 295 ns, tREFI 3.9 µs and
  tRFCsb 130 ns; S-DDR-54 (Advantech) for 410 ns; Samsung's HBM3E VDDQ via S-HBM-14; SK hynix's CMM-DDR5 (S-BX-10)
  beside CZ120 for CXL module bandwidth.
- **Fix.** Add the second maker to the 1.1, 1.3 and 5.1 source lines where a value matches. Do not change any
  numbers.

---

## Nits

- **N1. 4.6 screen 3:** "VDDQ 0.7–0.9 V (vendor choice), from 1.1 V in HBM3E [JEDEC; paper]". The HBM3E 1.1 V comes
  from a review of an ISSCC paper (S-HBM-14), so the tag should be "[JEDEC; paper via press]", matching the 4.3
  card.
- **N2. 2.3 narration:** "the processor sees one load per module instead of tens". This holds for the 20–40-chip
  modules, but on a 1Rx8 module each sub-channel's command wires reach 5 chips. Suggested: "…one load per module
  instead of one per chip."
- **N3. 3.4 narration:** "A DDR5 server module: about twenty-two". The module built in 2.1 and 2.5 uses four-wire
  chips (needed for whole-chip protection), and that module models at 32.5 pJ/bit. The x8 module is the
  capacity-matched pair, and the screen says "x8", so this choice favours DDR5 and is not misleading. Optional:
  "A DDR5 server module of eight-wire chips: about twenty-two."
- **N4. 1.2 On screen 4:** HBM2 tRC "45 ns [paper]" is the model parameter. The Vega read-out in S01 gives 42 ns,
  just below the spoken "forty-five to sixty". Keep 45 [paper], but an expert reading S01 could object to "forty-five
  to sixty" for every family; "about forty-five to sixty" covers it.
- **N5. 3.1 On screen 5:** "server socket 614 GB/s" has no tag. Add [model] (12 × 51.2).
- **N6. 5.3 narration:** "half the dies gave up memory for compute". Each compute die kept half its capacity (4 Gb
  of 8, F142). "…half the dies gave up half their memory for compute" is exact, at +2 words.
- **N7. Fact sheet only:** F114 says the H200 HBM3E ran "at 6.4 Gb/s", while F113, S04 and the 4.4 detail use 6.25
  Gb/s (4.8 TB/s ÷ 6 ÷ 1,024). Harmonise to 6.25 (derived) or note that 6.4 is the part rating.
- **N8. 2.1 yardstick:** the EPYC 9005 datasheet gives "UP TO MAX DDR5 MT/S (1DPC) 6400" (S-DDR-23), but AMD's
  architecture overview (search result) lists 6,000 MT/s as the reference maximum. At 6,000 the socket is 576 GB/s,
  8.2 tokens/s, still "about six hundred" but nearer eight than nine. "Rated" covers it. Keep it, and add "(up to
  6,400 MT/s; 6,000 on reference platforms)" to the description.

---

## Checked and correct (arithmetic and quotes re-derived)

- 0.1: 8 × 6.4 ÷ 8 = 6.4 GB/s; 1,024 × 9.2–9.8 ÷ 8 = 1,178–1,254 GB/s; 1,200 ÷ 6.4 ≈ 188 ("about two hundred").
- 0.2: 70.6 GB weights (Llama 3.3 70B, 8-bit); KV 80 × 8 × 128 × 2 × 2 B = 320 KiB; × 8,192 = 2.68 GB; validation
  80 % (median Q8_0), 83 % F16 (S05, llama.cpp #4167); server 1,201 ÷ 2,048 = 59 %, 1,901 ÷ 3,277 = 58 %.
- 1.1: 32 ms / 16 ms above 85 °C (S-DDR-01 quote); 295 ÷ 3,900 = 7.6 %, 410 ÷ 3,900 = 10.5 % against sim 8 % and
  11 % (S02 table); 40,000 e (S-BX-122).
- 1.2: tRCD 13.75 (22 × 0.625), 16.0 (52 × 0.3125), 14.4 (46 nCK); tRC 45.75, 48, 60; 1 KB page = 8,192 cells.
- 1.3: 8 ÷ 3.2 = 16 ÷ 6.4 = 2.5 ns; GDDR6 1 ns ↔ 16 Gb/s (TN-ED-03 quote); 32 banks in 8 groups (x4/x8);
  32 × 16 = 64 B; 16 × 16, 32 × 8 = 32 B.
- 2.1: 12 × 51.2 = 614.4 GB/s; ÷ 70.6 = 8.70; 10 x4 = 40 bits = 32 + 8.
- 2.2: 159/103/56 mV, 70 mV at 2,133 (S-DDR-32); 6,400 / 5,200 (S-DDR-25 full text); 12 × 64 × 5.2 ÷ 8 = 499 GB/s
  → 7.07 (but see A2).
- 2.5: 64 × 16 = 128 B; 8/64 = 12.5 %, 8/32 = 25 %, 4/32 = 12.5 %; 136/128 × 80/64 = 1.328.
- 2.6: the AMD table 5.3 / 3.2 / 4.8 / 3.2 / 4.0 / 6.4 GB/s per core (S-DDR-20 quote, each recomputed from cores ×
  channels × rate); 102.4 ÷ 51.2 = 2.0; 16 × 102.4 = 1,638 → 23.2 tokens/s; STREAM 1,201 → 1,901 (S-DDR-28); 1 MRCD
  + 10 MDB (S-DDR-16).
- 3.1 / 3.3: 32 × 28 ÷ 8 = 112; 512 × 28 ÷ 8 = 1,792; 16 × 2 × 3 = 96 GB; 1,792 ÷ 70.6 = 25.4; 112 ÷ 51.2 = 2.2;
  GDDR7 1.7× and HBM 4× in one report (S-XC-20).
- 3.2: eye ½ vs ⅓; 9 states ≥ 8; symbol rate ⅔ and ½ of NRZ; JESD239 March 2024.
- 3.4: 1.1² ÷ 82 = 14.8 mW, 0.5² ÷ 88 = 2.8 mW; 72 mA × 1.1 V = 79 mW, 0.6 mA × 0.5 V = 0.3 mW; 21.9 / 6.5 / 4.6
  pJ/bit and the ×5 / ×4 / ×2 ratios (107 ÷ 21.9, 26 ÷ 6.5, 9.6 ÷ 4.6) against S04; 12.2 ÷ 21.9 = 56 % ("about
  half"); 3.2 vs 2.8 pJ core read.
- 3.5: 546 ÷ 70.6 = 7.7; Grace "up to 500 GB/s in only about 16W" (S-LP-22 quote); 448–672 GB/s.
- 3.6: 128 × 9.6 ÷ 8 = 153.6; ÷ 51.2 = 3.0; 720 ÷ 768 = 15/16; LPDDR6 12 × 24 = 288.
- 4.1: JESD229 2011, JESD235 2013, 1,024 × 1 ÷ 8 = 128 GB/s, TSV ≥ 40 % (2012).
- 4.2: 8,000 ÷ 8 ÷ 1,024 × 8 = 7.8 Gb/s; 0.4 V (S-HBM-02 quote); 1–4 µm vs 90 µm (S-HBM-44, S-HBM-45).
- 4.3: 128 × 1.44–1.53 = 184–196; 32 × 1.22–1.53 = 39–49; 1.0–1.25 TB/s ÷ 12 ÷ 6.4 = 13–16; ÷ 51.2 = 20–24;
  8 × 24 = 192, 8 × 36 = 288 GB; 8,000 ÷ 70.6 = 113; four slices per rank and > 20K TSVs (S-HBM-15).
- 4.4: 1.21 + 2.24 + 0.3 + 0.17 = 3.92; 248 ÷ (4.52 × 8) = 6.86; 7.1 ÷ 21.9 = 0.32; 8,000 ÷ 19.2 = 417 channels;
  700 W "Up to … (configurable)".
- 4.5: 0.99⁸ = 92.3 %, 0.99¹² = 88.6 %; 0.16 ÷ 0.296 = 0.54; 775 µm (S-HBM-17); "2 edges" (S-HBM-18).
- 4.6: 2,048 × 8 ÷ 8 = 2,048 GB/s; 19.2 ÷ 8 = 2.4 TB/s, > 2.8 TB/s, 3.3 TB/s; VDDQ 0.7–0.9 V (S-HBM-01 quote).
- 5.1: > 160 pins, 4 pins per lane, 4× (S-BX-17 quote); 114 ns, 214–271 ns (S-BX-02 Table 1); 25 ns (S-BX-01);
  27–31 W ÷ (36 × 8) = 94–108 pJ/bit; 70.6 ÷ 32–36 = 2.0–2.2 s; DRAM part 32–48 ns (16 + 16, + 16); ≥ 82 % with
  50 % writes (S02).
- 5.2: 5 vs 640 pJ; 296 ÷ 38.1 = 7.8, 446.67 ÷ 38.1 = 11.7; 256 × 500 MB = 128 GB < 288 GB.
- 6.1: 20 TB, 576 TB/s, 17 TB, 14 TB/s (S-XC-30 quote); 0.035 s (≈ 1/29), 1.2 s; 75 ÷ 0.114 = 658.
- 6.2: 22 % of wafer input, 9 % of bits (S-XC-16 quote); 756 ÷ 52 = 14.5 s; 4,096 ÷ 1,638 = 2.5 s; 3,072 ÷ 614 =
  5.0 s; MI455X 432 ÷ 23,300 = 0.019 s; RTX PRO 96 ÷ 1,792 = 0.054 s.
- Dates and status: DDR6 preview (Nov 2026, not final), SOCAMM2 "nearing completion" (Oct 2025), MI455X announced,
  HBF planned, LPDDR6-PIM "nearing finalization" (Aug 2026), SPHBM4 published July 2026 with no product found: all
  carry dates or status words.

## Counts

| Severity | Count |
|---|---|
| Blocking | 0 |
| Major | 1 (A1) |
| Minor | 10 (A2–A11) |
| Nit | 8 (N1–N8) |

## The 3 most important fixes

1. **A1:** correct the SPHBM4 expansion to "Standard Package HBM4" (JESD330-4), and tag it [JEDEC via reprint].
2. **A2:** stop presenting the 6700P's two-module rate as the yardstick socket's own ("about seven, or fewer", or tie
   it to the processor named). Try to get AMD's 9005 2DPC table before the render.
3. **A3:** "it alone puts *several* terabytes per second…": the video's own LPDDR example (Vera, 1.2 TB/s and up to
   1.5 TB) otherwise contradicts "it alone".
