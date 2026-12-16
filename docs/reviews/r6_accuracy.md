# Round 6 accuracy review: script draft 6 (2026-12-16)

Reviewer: fresh accuracy reviewer (round 6). Brief: `ops/prompts/script_review.md` §1 and the calibration paragraph.
No web lookups were needed: every claim checked here has a full-text quote in the notes, a study result, or arithmetic.

## Inputs read
- `docs/script.md` (draft 6, 4,127 words, all narration, On-screen and Detail lines).
- `docs/fact_sheet.md` rows F1–F181 and Conflicts (rounds 2–5).
- `docs/sources/ddr.md`, `lpddr.md`, `gddr.md`, `hbm.md`, `crosscut.md`, `beyond.md` (the source entries behind the
  rows checked below, by grep).
- `docs/studies/s01_array.md`, `s02_efficiency.md`, `s03_channel.md`, `s04_energy.md`, `s05_stick.md`, `s06_map.md`;
  `results/s04_energy/results.md` and `energy_table.csv` (per-term breakdowns); `sims/s04_energy/inputs.yaml`.

## Overall
Draft 6 is accurate. No spoken number disagrees with its row or its source, and the arithmetic holds throughout
(see "Verified" below). The new draft-6 material holds: the H1 channel wording (1.3, 2.1, 4.3), the per-die
organisation of HBM (F181), the SOCAMM2 cost line (3.6) and the job-to-tank bridge (6.1). No blocking or major finding.

The remaining issues are about scope. The most important one is in the 3.4 energy chart. The narration now places the
RCD in "power drawn busy or not", outside "the wire". The screen still shades a "wire-related" 12.2 pJ/bit that
includes the RCD, and then labels the unshaded part "chips and RCD". The RCD is counted on both sides. Next, the 4.4
chart footnote calls the DDR5 and LPDDR5X bars "datasheet worst case", but S04 computes them at 0.75 × the datasheet
maxima. The 3.4 inset, by contrast, shows the maxima. The rest are generalisations an expert would tidy: x4 as "the"
server chip, a "9-chip module", the clock as "the fastest wire", "a second or so" for LPDDR, and "most PCs". There are
also a few tags and labels to fix.

## Blocking
None.

## Major
None.

## Minor

**m1. 3.4, On screen items 4–5: the RCD is counted in both the shaded and the unshaded part of the DDR5 bar.**
Item 4: "Wire-related share shaded on the DDR5 bar: 12.2 of 21.9 (I/O rail, termination, processor's end, RCD)".
Item 5: "...then the DDR5 bar's unshaded part ('chips and RCD, busy or not') as the line ends."
- What is wrong: 12.2 = I/O rail and termination 7.53 + host PHY 2.50 + RCD 2.20 (S04 `energy_table.csv`, DDR5 RDIMM
  x8, stream, high). The narration (decision H2, F174) now says "Most of the gap is the wire" and puts "its chips and
  the RCD" in "power drawn busy or not". With the RCD inside the shaded "wire" segment, the glow on the unshaded part
  labelled "chips and RCD" is wrong. A careful viewer would see the same 2.2 pJ/bit counted twice.
- Fix: shade the wire as the narration defines it: "the wire (I/O rail, termination, processor's end): 10.0 of 21.9
  [model]". Draw the RCD (2.2) as its own segment inside the "chips and RCD, busy or not" part. On-package LPDDR5X
  stays "wire share 1.4" (it has no RCD). Update F88's screen value and the 3.4 Detail line ("Wire-related part of the
  DDR5 bar: 12.2 of 21.9") to match.

**m2. 4.4 On screen item 5, chart footnote: "DDR5, LPDDR5X: datasheet worst case".**
- What is wrong: the bars (21.9, 6.5, 4.6) are S04 *nominal* values. S04 applies `idd_typ_factor` nom 0.75 to every
  datasheet-maximum current (inputs.yaml; S04 caveat 1). The worst-case corner is 32.6 / 10.6 / 7.0. The label tells
  an expert that the DDR5 bar is pessimistic, and it is not.
- Fix: "DDR5, LPDDR5X: datasheet currents, scaled to typical (estimate); HBM3E: measured, scope not published".

**m3. 3.4 On screen item 5 (inset): the inset uses a different basis from the bars beside it.**
"array, per bit (core rail): DDR5 3.2 / LPDDR5X 2.8 pJ" and "output driver (I/O rail): 3.7 / 0.4 pJ [model on
datasheet values]".
- What is wrong: these are the S04 *hi corner* (datasheet maxima) per *device* bit. The bars are nominal (0.75 ×
  maxima) per *delivered* bit. At the bars' basis the pairs are 2.4 / 2.1 and 2.8 / 0.3 (S04 intermediate table, nom).
  The spoken "about the same" holds on either basis. A viewer comparing the inset with the bars (3.7 output driver
  against a wire part of about 7.5 in a 21.9 bar) gets mismatched scales.
- Fix: use the nominal pairs, "array, per bit (core rail): DDR5 2.4 / LPDDR5X 2.1 pJ"; "output driver (I/O rail):
  2.8 / 0.3 pJ [model on datasheet values]". Or keep the maxima and label them "datasheet maxima, per device bit".

**m4. 3.4 narration: the colon puts standby power under "the wire".**
"Most of the gap is the wire: DDR5's pins drive a higher voltage into termination, and its chips and the RCD draw
power busy or not."
- What is wrong: both clauses read as explaining "the wire". F174 counts the wire (I/O rail, termination, host PHY) as
  54 % of the module gap. Core standby (about 18 %) and the RCD (14 %) are a separate part. As written, the line
  attributes idle chip and RCD power to the wire.
- Fix (+4 words): "Most of the gap is the wire, where DDR5's pins drive a higher voltage into termination; much of the
  rest is its chips and the RCD, drawing power busy or not."

**m5. 2.1 narration: "Server modules use narrower chips, four data wires each".**
- What is wrong: the line is stated as universal, but x8 RDIMMs (1Rx8 and 2Rx8, 16–32 GB) are common. The script
  itself uses one: the "DDR5 server module" of 3.4 (22 pJ/bit) is the 2Rx8 32 GB RDIMM (F88; the x4 module models at
  32.5). F3's note says only that server RDIMMs "more often" use x4.
- Fix: "Many server modules use narrower chips, four data wires each: ten fill one channel, eight for data and two for
  checking." No change in 3.4 (its bar is already labelled "DDR5 RDIMM x8").

**m6. 2.5 On screen item 4: "9-chip modules: 12.5 %, weaker correction [vendor spec; model]".**
- What is wrong: the source says "10x4 and 9x4 ... In 9x4 DIMMs, each channel consists of 36 bits, 32 data bits plus 4
  ECC bits" (ddr notes on S-DDR-31). That is 9 chips *per channel*, 18 per rank on the module. "9-chip modules" states
  the wrong count, and it reads like the DDR4 9-chip x8 ECC UDIMM.
- Fix: "9x4 modules (9 chips per channel, 32 + 4 wires): 12.5 %, weaker correction [vendor spec; model]".

**m7. 2.3 narration: "only their clock, the fastest wire, gets a driver: the CKD."**
- What is wrong: at DDR5-6400 the clock runs at 3.2 GHz. A data wire at 6.4 Gb/s has the same 3.2 GHz fundamental, so
  the clock is not faster. The reason in F53 is that the clock "toggles every cycle and reaches every chip" [estimate].
  The Rambus quote (S-DDR-51) gives the purpose: "to manage jitter and close timing". An expert would object to
  "fastest".
- Fix (+1 word): "...from about sixty-four hundred, only their clock, the wire that reaches every chip, gets a driver:
  the CKD."

**m8. 2.1 narration, first line, no fact row: "The memory in most servers and PCs is DDR, on a plug-in module called a
DIMM."**
- What is wrong: the line has no marker and no row. "Most PCs" on a plug-in DIMM is doubtful for laptops: many ship
  soldered LPDDR5X (3.5 shows one) or soldered DDR5. The script elsewhere avoids unsourced market-share claims.
- Fix: "The memory in most servers and desktop PCs is DDR, on a plug-in module called a DIMM." Or add a row with a
  public market source.

**m9. 6.2 narration: "a second or so for LPDDR".**
"Hundredths of a second for HBM and GDDR, a second or so for LPDDR, seconds for a server socket, over ten for a CXL
card."
- What is wrong: the band on screen is 0.2–1.5 s (F154, corrected in round 5). Its low end is the M4 Max at 0.23 s, a
  fifth of a second. "A second or so" does not cover it, and the screen band contradicts the voice.
- Fix: "...up to a second and a half for LPDDR, seconds for a server socket..." (+3 words). Or "tenths of a second to
  a second and a half for LPDDR".

**m10. Vendor balance (processors and accelerators).**
- Every accelerator, GPU and LPDDR server example on screen or in speech is from one company: RTX 5090, RTX PRO 6000,
  H200, B200/B300, GB300 NVL72, Grace, Vera and the SRAM rack. The second maker's accelerator (MI455X, 432 GB HBM4,
  23.3 TB/s [press], S-HBM-25) appears only in Detail lines. The memory makers are balanced well.
- Fix: plot MI455X on the 6.2 map, labelled "announced, August 2026" (432 GB ÷ 23.3 TB/s = 0.019 s, inside the
  "HBM and GDDR" band). Or give it the 4.3 "second accelerator" detail line instead of the H200.

## Nit

**n1. 4.2 On screen item 4: "in an 8-stack accelerator 1 TB/s ÷ 1,024 = 7.8 Gb/s".** As written, the division gives
0.98 GB/s. Fix: "1 TB/s × 8 ÷ 1,024 wires = 7.8 Gb/s".

**n2. 4.6 On screen item 1: "shipping parts, 2026: 2.4–3.3 TB/s per stack [vendor spec; press]".** In S-HBM-09,
3.3 TB/s is Samsung's "maximum" at 13 Gb/s ("pushed further"); the "steady" 11.7 Gb/s gives 3.0 TB/s. Fix: "shipping
parts, 2026: 2.4–3.0 TB/s per stack; rated up to 3.3 [vendor spec; press]". Or keep it and add "(rated)".

**n3. 4.1 On screen item 2: "Wide I/O 2 ... no volume product [JEDEC via press]".** "No volume product" means none was
found in the sources. It is not a JEDEC statement. Fix: "...up to 68 GB/s per die [JEDEC via press]; no volume product
found [estimate]".

**n4. 3.1 On screen item 3: "equalisation at both ends [vendor spec]".** F158 tags the host side [estimate] (S-GD-06
describes the DRAM's TX EQ and DFE). Fix: "[vendor spec; host side estimate]".

**n5. 2.6 On screen item 2: "Memory channels per socket 12 → 16"** has no tag and no date. Fix: "Memory channels per
socket 12 → 16 (2026) [vendor spec]" (S-DDR-22).

**n6. 1.2 narration: "And in every family, graphics included, a bank waits about forty-five to sixty
nanoseconds..."** Only DDR4, DDR5, LPDDR4X, GDDR6 and HBM2 have public tRC values (S01). GDDR7 and HBM3 onward do
not. The screen names the parts, so this is acceptable. If words allow: "in every family we can check".

**n7. 5.3 narration: "No single answer wins; the biggest machines combine them."** The machine of 6.1 combines HBM,
LPDDR and flash, plus SRAM decode accelerators in the Detail. No source shows PIM in such a machine. Fix: "No single
answer wins; the biggest machines combine several."

**n8. Study doc, not script: `docs/studies/s06_map.md`** still lists Grace at 480 GB with 512 GB/s (0.94 s). The fact
sheet (F154, Conflicts round 5) uses 384 GB/s for 480 GB (1.25 s). The Vera row is corrected; the Grace row is not.
The 0.2–1.5 s band is unaffected.

## Verified (holds)
- 0.1: 8 × 6.4 ÷ 8 = 6.4 GB/s (x8, DDR5-6400). 1,024 × 9.2–9.6 ÷ 8 = 1,178–1,229 GB/s; S-HBM-40 "1,180GB/s at
  9.2Gbps", S-HBM-41 "9.6 Gbps". 1.18–1.25 TB/s ÷ 6.4 = 184–196, so "about two hundred" holds.
- 0.2: KV cache 80 × 8 × 128 × 2 × 2 B = 320 KiB per token; × 8,192 = 2.68 GB. Server strip 1,201 ÷ 2,048 = 59 %;
  1,901 ÷ 3,277 = 58 %. The 80 % (F7) is the median of memory-bound runs, as stated.
- 1.1: 295 ns ÷ 3.9 µs = 7.6 % (sim 8 %); 410 ÷ 3.9 = 10.5 % (sim 11 %), as in S02. 32 ms and twice as often above
  85 °C (S-DDR-01). 40,000 e = 6.4 fC, about 1 V on 6–7 fF.
- 1.2–1.3: tRCD 13.75 / 14.4 / 16.0 / 18 / 16 ns and tRC 45.75 / 48 / 60 / ≈ 45 / 45 ns, as in the S01 table. 8 bits
  ÷ 3.2 Gb/s = 16 ÷ 6.4 = 2.5 ns. GDDR6 1 ns → 16 Gb/s (TN-ED-03 quote). DDR5: 32 banks in 8 groups (x4/x8, 16 Gb).
  32 × 16 ÷ 8 = 64 B. LPDDR and GDDR6 16 × 16 = 32 B; HBM3 32 × 8 = 32 B.
- 1.4: 512 / 32 GB/s, both peaks (S-BX-106, full text).
- 2.1–2.2: 12 × 51.2 = 614 GB/s, ÷ 70.6 = 8.7 (S-DDR-23: "up to 12 DDR5-6400 memory channels"). 159 / 103 / 56 mV
  and 70 mV at 2,133 (S03 re-read of S-DDR-32). Xeon 6 6700P 6,400 / 5,200 MT/s and the 8,000 announcement of July 2026
  (S-DDR-25, full text). 12 × 64 × 5.2 ÷ 8 = 499 GB/s → 7.1, and "or fewer" covers the unsourced EPYC two-module rate.
- 2.3–2.4: 10–40 chips (1Rx8 to 2Rx4 with check chips). LRDIMM 2,400 against RDIMM 2,133 at 3 modules per channel;
  eye 56 → 84 mV, both at 2,400 (S03 table).
- 2.5: 64 × 16 ÷ 8 = 128 B. Check chips 2 / 16 (DDR4 x4) against 2 / 8 per channel (DDR5): doubled.
  136 / 128 × 80 / 64 = 1.33.
- 2.6: AMD table 5.3 / 3.2 / 4.8 / 3.2 / 4.0 / 6.4 GB/s per core (S-DDR-20, full text). 102.4 ÷ 51.2 = 2.0.
  16 × 102.4 = 1,638.4 GB/s → 23.2 tokens/s (S-DDR-22 "1,638.4 GB/s"). 1 MRCD + 10 MDB. 1,901 ÷ 1,201 = 1.58.
- 2.7: 512 GB 3DS module (2021; second maker September 2026). "> 160 processor pins ... data and ECC bits" (S-BX-17).
  Card 51.2 GB/s; 16–256 GB.
- 3.1–3.3: 32 × 28 ÷ 8 = 112 GB/s. 512-bit, 1,792 GB/s (S-GD-09). 16 × 2 × 3 GB = 96 GB (S-GD-10, S-GD-13).
  1,792 ÷ 70.6 = 25.4. 112 ÷ 51.2 = 2.2. GDDR7 1.7× wafer (S-GD-28 quote). PAM3 / PAM4 eye ½ / ⅓; symbol rate
  ⅔ / ½ of NRZ; 3² = 9 ≥ 8.
- 3.4: 21.9 / 6.5 / 4.6 pJ/bit, the nominal stream values in `results.md`. Load ratios 106.5 ÷ 21.9 = 4.9,
  26.4 ÷ 6.5 = 4.1, 9.6 ÷ 4.6 = 2.1. Module-pair gap 15.4: wire (I/O 6.99 + host PHY 1.50) = 55 %, so "most" holds.
  Termination 1.1² ÷ 82 = 14.8 mW, 0.5² ÷ 88 = 2.8 mW. Idle I/O 72 mA × 1.1 V = 79 mW; 0.6 mA × 0.5 V = 0.3 mW. DDR6
  preview November 2026: 96 data wires, VSS-terminated (S-DDR-10).
- 3.5: 546 GB/s and 128 GB (16-core M4 Max, S-XC-32 / S-XC-38). 546 ÷ 70.6 = 7.7. Grace "up to 500 GB/s of
  bandwidth in only about 16W" (S-XC-06, full text). Mid-range cards 448–672 GB/s (S-GD-11).
- 3.6: CAMM2 JESD318, December 2023. LPCAMM2 "only four package placements". SOCAMM2 128 × 9.6 ÷ 8 = 153.6 GB/s
  (Samsung page, full text). 153.6 ÷ 51.2 = 3.0. 48–256 GB (Micron release). The silent strip's 768 → 720 GB is
  Vera Rubin (S-LP-20) and is tagged as an inference. LPDDR6 12 × 24 = 288, of which 32 are metadata.
- 4.1–4.2: Wide I/O 2011, TSV ≥ 40 % (2012), HBM 2013 with 1,024 × 1 Gb/s = 128 GB/s. Interposer 1–4 µm against a
  90 µm board minimum (S-HBM-44, S-HBM-45). HBM3 0.4 V (S-HBM-02, S-HBM-13 "IO down to 400mV"). 1 TB/s × 8 ÷ 1,024 =
  7.8 Gb/s.
- 4.3: 16 channels × 2 × 32 wires. 4 dies per rank × 256 wires; 4 channels = 8 pseudo-channels per die (S-HBM-15,
  hbm notes). B200 8 × 24 = 192 GB of stacks; B300 8 × 36 = 288 GB at 8 TB/s (S-HBM-23; ÷ GPUs from S-HBM-42/43).
  1,024 ÷ 8 = 128; 9.2–9.8 ÷ 6.4 = 1.44–1.53; 256 × 7.8–9.8 ÷ 8 ÷ 6.4 = 39–49×. 1.0–1.25 TB/s ÷ 12 ÷ 6.4 = 13–16×.
  1.0–1.25 TB/s ÷ 51.2 = 20–24×. 8,000 ÷ 70.6 = 113; 113 ÷ 8.7 = 13.
- 4.4: 1.21 + 2.24 + 0.3 + 0.17 = 3.92 pJ/bit (S-XC-01 quotes). 248 W ÷ (4.52 TB/s × 8) = 6.86 pJ/bit (S-XC-04).
  7.1 ÷ 21.9 = 0.32. 141 ÷ 4,800 = 0.029 against 0.63, about one twentieth. 8,000 ÷ 19.2 = 417 channels; Vera
  32 × 32b = 64 x16 channels. About 12.5 mm of edge per stack.
- 4.5: 775 µm, up to 16-high (S-HBM-15/16/17). 0.99⁸ = 92.3 %, 0.99¹² = 88.6 %. 0.16 ÷ 0.296 = 0.54. About 3×
  wafer per GB (S-XC-17/18/19; 4× in S-XC-20 shown as the conflict).
- 4.6: 2,048 × 8 ÷ 8 = 2,048 GB/s (S-HBM-01). Rubin 8 × 2,048 × 9.375 ÷ 8 = 19.2 TB/s (S-HBM-24). VDDQ 0.7–0.9 V.
  SPHBM4 "Standard Package", 512 signals, 4:1 (S-HBM-04).
- 5.1: Pond "50th percentile is 50% untouched". 114 ns local; 214–271 ns expanders (S-BX-02, Table 1). DRAM part
  tRCD + CL = 32 ns, tRP + tRCD + CL = 48 ns (S01). 27–31 W ÷ (36 GB/s × 8) = 94–108 pJ/bit. 8 × 32 ÷ 8 = 32 GB/s
  each way. 70.6 ÷ 36 = 2.0 s; ÷ 32 = 2.2 s. "≥ 82 %" with 50 % writes (S02 0.82 at the 15.3 % low bias).
- 5.2–5.3: 5 pJ against 640 pJ (45 nm). 38.1 Mb/mm²; 296 ÷ 38.1 = 7.8, 446.67 ÷ 38.1 = 11.7. 256 × 500 MB = 128 GB
  against 288 GB. HBM-PIM 4 of 8 dies at 4 Gb instead of 8 (S-BX-107/108). UPMEM 3× / 10× and 8 DPUs at 500 MHz.
- 6.1–6.2: GB300 NVL72 20 TB / 576 TB/s and 17 TB / 14 TB/s (S-XC-30, full text). 20 ÷ 576 = 0.035 s (about 1/29);
  17 ÷ 14 = 1.2 s. 75 µs ÷ 0.114 µs = 660×. Map bands: GDDR 32–96 GB ÷ 1,792 = 0.018–0.054 s; HBM 0.029–0.036 s;
  LPDDR 0.23–1.54 s; sockets 4,096 ÷ 1,638 = 2.5 s to 3,072 ÷ 614 = 5.0 s; CXL 756 ÷ 52 = 14.5 s. Wafer input 22 %,
  bits 9 % (S-XC-16, June 2026 forecast).
- Dates on announced or sampling items are present: DDR6 preview (November 2026), select Xeon 6 at 8,000 (July
  2026), the second 512 GB module (September 2026), LPDDR6 PIM (August 2026), SPHBM4 (July 2026; "no product" in the
  Detail), 16-high HBM3E sampled and HBM4 in qualification (August 2026), HBF (planned, Detail).
- Memory-maker balance holds: Micron, Samsung and SK hynix each supply sourced figures. "One maker" wording is used in
  speech, and the "3× wafer" claim credits a non-maker source first.

## Counts

| Severity | Count |
|---|---|
| Blocking | 0 |
| Major | 0 |
| Minor | 10 |
| Nit | 8 |

## The 3 most important fixes
1. **3.4 chart (m1, with m4):** make the DDR5 bar's "wire" segment match the narration: 10.0 of 21.9 (I/O rail,
   termination, processor's end), with the RCD in "chips and RCD, busy or not". Reword the spoken line so the colon
   does not put standby power under the wire.
2. **Energy basis labels (m2, m3):** the 4.4 footnote "datasheet worst case" is wrong for nominal bars computed at
   0.75 × maxima. Relabel it. Put the 3.4 inset on the bars' basis (2.4 / 2.1 and 2.8 / 0.3), or label it "datasheet
   maxima, per device bit".
3. **Generalisations an expert would correct (m5, m6, m7, m9):** "Many server modules use narrower chips"; "9x4
   modules (9 chips per channel)"; the clock as "the wire that reaches every chip", not "the fastest"; LPDDR "up to a
   second and a half", to match the 0.2–1.5 s band.
