# Round 9 accuracy review: script draft 9 (2026-12-16)

Reviewer: fresh accuracy reviewer (brief `ops/prompts/script_review.md`, section 1, with the 2026-12-16 calibration).

## Inputs read
- `docs/script.md` (draft 9, all scenes: narration, On screen, Detail, word-count table; `tools/split_narration.py --check` run: 261 cues, 4,245 words).
- `docs/fact_sheet.md` (F1–F183, Conflicts rounds 2–8 and family conflicts).
- `docs/sources/*.md`: quotes checked for S-HBM-15, S-HBM-08, S-HBM-40/41, S-XC-30, S-LP-17, S-LP-20 (and the lpddr product table), S-DDR-25/36/37, S-BX-01, S-BX-17, S-BX-108, S-BX-243, S-BX-247.
- `results/s04_energy/results.md` (stream and random tables, intermediate per-device table, validation), `results/s01_array/preset_vs_source.csv`.
- No web lookups were needed: every claim I checked could be settled from the recorded quotes and study outputs.

## Overall
Draft 9 is accurate. I found no blocking or major problems. Every number spoken in the draft-9 lines matches its fact-sheet row and its source or study output, and so does every number shown on screen with them: 2.1, 2.3, 2.5, 3.4, 3.5, 3.6, 4.3, 4.4, 4.5, 5.2, 5.3 and 1.4. I re-derived all of the video's arithmetic; the list is under "What I verified holds" below. It holds to rounding.

The findings that remain are of four kinds:
- one spoken word in 1.3 that, read against 1.2's definition, says one bank delivers at the alternating-group pace;
- stale fact-sheet records about that 1.3 line;
- a mislabelled source in the 5.2 Detail (the 640 pJ is LPDDR2, not "DDR-class");
- two screen labels that need a product name or a consistent range (the 3.6 protection strip and the 6.2 socket band).

## Findings

### Blocking
None.

### Major
None.

### Minor

**A-m1. 1.3, pace line: "Either way, the array hands over one batch about every two and a half nanoseconds: DDR5 doubled the batch, not the pace." [F22]**
- **What is wrong:** 1.2 defines "A bank is one array". Heard against that definition, this line says one array (one bank) delivers a batch every 2.5 ns. 2.5 ns is tCCD_S, which applies only to reads that alternate bank groups. Within one bank group the pace is tCCD_L = 5 ns, in DDR4-3200 and DDR5 alike (`preset_vs_source.csv`: 5.0 ns and 4.99 ns). The screen (item 2) does carry both values.
- **Why it matters:** the triage owner was right to revert to the 2.5 ns basis, because it matches GDDR6's "1 ns array cycle": GDDR6 at 16 Gb/s has tCCD_S = 1 ns. Only the subject of the sentence is wrong, and an expert would catch it. The fix costs no words.
- **Fix:** "Either way, the chip hands over one batch about every two and a half nanoseconds: DDR5 doubled the batch, not the pace." ("The chip's banks hand over…" is also fine.) The batch-per-pin meaning comes from the line before.

**A-m2. Fact sheet F22, F25 and Conflicts (round 8) disagree with the reverted 1.3 line.**
- **What is wrong:**
  - F22's Draft 9 note says 1.3 now speaks "From one group of banks, a new batch can leave only about every five nanoseconds…" and that this "replaces draft 8's 2.5 ns line".
  - F25's Draft 9 note says the same line cites F25.
  - Conflicts, round 8, "Array pace", says "Draft 9 speaks the 5 ns (the invariant)".
  - The script reverted to draft 8's 2.5 ns line, which cites [F22] only (1.3 Detail, "Draft 9, final").
- **Why it matters:** the fact sheet must describe what is spoken. A later reviewer or the storyboard would take the 5 ns as the spoken pace.
- **Fix:**
  - F22: add "Draft 9, final: reverted to draft 8's 2.5 ns line (alternating bank groups, the basis of GDDR's 1 ns in F21); 5 ns same-group on screen only."
  - F25: remove the claim that the pace line cites it.
  - Conflicts round 8: change to "Draft 9 speaks the 2.5 ns (alternating groups, same basis as GDDR's 1 ns) and shows both."

**A-m3. 5.2 Detail and F137: "The 640 pJ off-chip access is ≈ 20 pJ/bit (640 ÷ 32), a DDR-class access like 3.4's DDR5 bar, not in-package LPDDR (4.6 pJ/bit)."**
- **What is wrong:** the source's own text names the memory: "640pJ for 32b coefficients in off-chip LPDDR2 DRAM" (S-BX-247; beyond notes line 765: "32-bit read from off-chip LPDDR2 DRAM"). Calling it "a DDR-class access" mislabels the source. Only the energy is DDR-class in size; the part is a mobile LPDDR2 at 45 nm. The spoken line ("an off-chip one") is fine, but the Detail is meant for the video description.
- **Fix (Detail and F137):** "The 640 pJ is an off-chip LPDDR2 read in the 45 nm era (source text), ≈ 20 pJ/bit (640 ÷ 32), similar in size to 3.4's DDR5 module bar; today's in-package LPDDR5X models at 4.6 pJ/bit, so against it the same SRAM read would be nearer a thirtieth [model on paper]."

**A-m4. 3.6 On screen item 5 (silent protection strip): "768 GB raw, 720 GB usable [vendor spec]; likely check bits [estimate]" … "here 1/16, scheme not published".**
- **What is wrong:** the 768/720 GB figure comes from a different configuration than the SOCAMM2 bars it sits under. Per S-LP-20 and the lpddr table, it is the Vera Rubin superchip: 24 Gb dies, "30x 32b" channels, 7,500 MT/s, 900 GB/s. The capacity bars use Vera itself: 8 × 192 GB, "32x 32b", 9,600 MT/s. Two further points:
  - 900 GB/s = 960 bits × 7.5 Gb/s ÷ 8, so the quoted bandwidth counts 30 of 32 channels. The set-aside sixteenth equals two whole channels (30/32 = 720/768), not a share inside each burst.
  - As drawn, the strip reads as a property of the 1.5–2 TB SOCAMM2 configuration.
- **Why it matters:** it is an unattributed product mix on screen, and the record already holds a sharper version of the inference.
- **Fix:** label the strip with its configuration and its arithmetic: "one system (24 Gb dies, 7,500 MT/s): 768 GB raw, 720 GB usable; its 900 GB/s counts 30 of 32 channels [vendor spec; model]; the other sixteenth likely holds check bits [estimate]". Keep "scheme not published".

**A-m5. 6.2 On screen item 3: "DDR5 / MRDIMM socket: 2.5–5 s with 1 module per memory channel; ≈ 12 s with 2".**
- **What is wrong:** 3.6 item 4 shows a 6 TB DDR5 socket at one module per memory channel "with 512 GB stacked modules". At the rated 614 GB/s that is 6,144 ÷ 614 = 10.0 s, outside the "2.5–5 s with 1 module" band. The two screens disagree about the same socket.
- **Fix:** either "2.5–5 s with 1 module per memory channel (10 s with 512 GB stacked modules); ≈ 12 s with 2 [model]", or give the band's basis: "2.5–5 s (≤ 256 GB modules, 1 per memory channel)".

### Nit

**A-n1. 4.3 On screen item 8 (HBM3E wire card): "16-high sampled".**
- **What is wrong:** the label has no date, and the notes give none. The hbm table says only "16 sampled", with no source id. The dated 16-high items in the notes are HBM4: Micron "shipping samples of HBM4 48GB 16H" (S-HBM-08, March 2026) and SK hynix 16-high HBM4 "in qualification" (S-HBM-15, August 2026). AGENTS.md requires a dated "sampling" label.
- **Fix:** drop the clause, or say "16-high HBM4 sampled, March 2026 [vendor spec]" and keep the HBM3E row at 8- to 12-high.

**A-n2. 0.2: "Measured machines reach about sixty to eighty percent of it."**
- **What is wrong:** the two numbers measure different things.
  - The ≈ 80 % is tokens per second against the ceiling.
  - The ≈ 60 % is STREAM bandwidth against rated bandwidth on a server. It is an upper bound on how much of the ceiling a token run could reach, not a measured token rate.

  The strip labels both correctly, so the simplification is acceptable. This is recorded only for the scope rule.
- **Fix (if words allow):** none needed. Keep the strip wording.

**A-n3. 3.6 On screen item 4: "up to 9.6 Gb/s 'where platform signal integrity allows' [JEDEC via press]".**
- **What is wrong:** the SOCAMM2 standard (JESD328) was "nearing completion, October 2025", and its publication is unconfirmed (F95). The label has no date or status, so the [JEDEC] tag can read as a published standard.
- **Fix:** "… [JEDEC draft via press, October 2025]".

## What I verified holds (by recomputation or quote)
- **0.1 and 4.3:**
  - One DDR5-6400 x8 chip: 8 × 6.4 ÷ 8 = 6.4 GB/s.
  - One stack: 1,024 × 9.2 ÷ 8 = 1,178 GB/s, × 9.6 = 1,229, × 9.8 = 1,254.
  - Package ratio: 184–196× = 128 × (1.44–1.53). "About two hundred" holds.
  - Per answering die: 256 × 7.8–9.8 ÷ 8 ÷ 6.4 = 39–49×. Per die of a 12-high stack: 1.0–1.25 TB/s ÷ 12 ÷ 6.4 = 13–16×.
  - Wire-card verdict: 1.0–1.25 TB/s ÷ 51.2 GB/s = 20–24×.
  - Capacity: 8 × 24 = 192 GB and 8 × 36 = 288 GB.
  - Job: 8,000 ÷ 70.6 = 113 tokens/s, and 113 ÷ 8.7 = 13×.
  - The "four dies side by side, each serving four of the sixteen channels" line matches S-HBM-15 (four slices per rank, 1,024 IOs over 16 channels) and the per-die mapping in F181. Dropping the word "rank" is correct.
- **0.2:**
  - Model size 70.6 GB.
  - KV cache: 80 × 8 × 128 × 2 × 2 B = 320 KiB per token, and × 8,192 = 2.68 GB.
- **1.1 and 1.2:**
  - Refresh cost: 295 ns ÷ 3.9 µs = 7.6 % and 410 ÷ 3.9 = 10.5 %.
  - Charge: 40,000 e = 6.4 fC.
  - tRCD: 22 × 0.625 = 13.75 ns; 46 × 0.3125 = 14.4 ns; 16.0 ns is tRCDmin for the B bin.
  - tRC = tRAS + tRP: 45.75, 48 and 60 ns.
- **1.3:**
  - 16 ÷ 6.4 = 8 ÷ 3.2 = 2.5 ns; 16 ÷ 4.8 = 3.3 ns; 16 ÷ 8.8 = 1.8 ns.
  - Atom: 32 × 16 bits = 64 B. LPDDR and GDDR6: 16 × 16 bits = 32 B. HBM3: 32 × 8 bits = 32 B.
- **2.1–2.2:**
  - Socket: 12 × 51.2 = 614 GB/s, and ÷ 70.6 = 8.7 tokens/s.
  - Two modules per channel: 12 × 64 × 5.2 ÷ 8 = 499 GB/s, and ÷ 70.6 = 7.1 tokens/s.
  - Eye margins 159, 103 and 56 mV, and 70 mV at 2,133 MT/s (F37).
  - 6,400 and 5,200 MT/s match the S-DDR-25 quotes; the July 2026 announcement is dated.
- **2.3:** loads per command wire, 5–20 per channel: 1Rx8 = 4 + 1 = 5; 2Rx4 = 2 × (8 + 2) = 20.
- **2.5 (draft-9 line):**
  - 64 wires × 16 beats = 1,024 bits = 128 B = two cache lines.
  - Check chips per 16 data chips: 2 in DDR4, 4 in DDR5.
  - Check bits per data bit: 8/64 = 12.5 % and 8/32 = 25 %.
  - Both levels: 136/128 × 80/64 = 1.33.
  - 9x4 modules: 4/32 = 12.5 %.
- **2.6:**
  - GB/s per core: 170.6 ÷ 32 = 5.3; 614 ÷ 192 = 3.2; 1,024 ÷ 256 = 4.0; 1,638 ÷ 256 = 6.4.
  - MRDIMM: 102.4 ÷ 51.2 = 2.0.
  - Socket: 16 × 102.4 = 1,638 GB/s, and ÷ 70.6 = 23 tokens/s.
  - STREAM ratio: 1,901 ÷ 1,201 = 1.58.
- **2.7:** 2 × 32 × 6.4 ÷ 8 = 51.2 GB/s. 512 GB 3DS dated (2021; September 2026; volume 2H 2027).
- **3.1 and 3.3:**
  - One chip: 32 × 28 ÷ 8 = 112 GB/s. Bus: 512 bits → 1,792 GB/s.
  - Capacity: 16 × 2 × 3 GB = 96 GB.
  - Job: 1,792 ÷ 70.6 = 25 tokens/s.
  - Wire-card verdict: 112 ÷ 51.2 = 2.2.
- **3.2:** eye heights 1, ½ and ⅓; symbol rates 1, ⅔ and ½; 3² = 9 ≥ 2³ = 8.
- **3.4 (draft-9 lines), against S04 `results.md` (stream, nominal):**
  - Full load: 21.9, 6.5 and 4.6 pJ/bit.
  - Tenth load: 106.5 (corners 62.3–162.7), 26.4 (9.2–52.9) and 9.6 (4.1–17.6). These match the tenth-load chart exactly.
  - Per chip bit, core: 2.4 against 2.1. Per chip bit, VDDQ: 2.8 against 0.30. So "each chip's array … about the same" holds per chip bit, and the inset's 3.0 = 2.4 × 40/32.
  - Standing I/O: (10 × 60.4 + 10 × 54.9) mW ÷ 409.6 Gb/s = 2.81 pJ/bit, from "all 20 chips, both ranks". A 2Rx8 32 GB RDIMM with check chips has 20 chips.
  - Wire share of the DDR5 bar: 34 % + 11 % of 21.9 ≈ 9.9–10.0. Package wire share: 8 % + 22 % of 4.6 ≈ 1.4.
  - Idle power: 72 mA × 1.1 V = 79 mW and 0.6 mA × 0.5 V = 0.3 mW.
  - Termination: 1.1² ÷ 82 = 14.8 mW and 0.5² ÷ 88 = 2.8 mW.
  - "The gap widens": 80 against 15 pJ/bit, ratio 4.0 against 3.4.
  - The DDR6 preview is dated November 2026 and marked not final.
- **3.5:**
  - 546 GB/s, and ÷ 70.6 = 7.7 tokens/s.
  - It falls inside the 448–672 GB/s mid-range graphics band.
  - The "up to 500 GB/s in only about 16 W" quote is a recorded vendor quote (F91).
- **3.6 (draft-9 lines):**
  - SOCAMM2: 128 × 9.6 ÷ 8 = 153.6 GB/s, ÷ 51.2 = 3.0×, on 128 against 64 data wires.
  - Per data wire: 1.2, 0.8 and 1.6 GB/s.
  - Capacity: 8 × 192 = 1.5 TB; 8 × 256 = 2 TB (S-LP-17 verbatim, dated March 2026); 12 × 256 = 3 TB; 6 TB.
  - GB per data wire: 1,536–2,048 ÷ 1,024 = 1.5–2; 3,072 ÷ 768 = 4; 6,144 ÷ 768 = 8.
  - "At LPDDR's energy" points to the S04 SOCAMM/LPCAMM2 configuration at 9,600 MT/s, the same rate as the spoken SOCAMM2.
  - The 1.8 TB/s ceiling is 1,792 GB/s.
- **4.1–4.2:**
  - First HBM: 1,024 × 1 ÷ 8 = 128 GB/s.
  - Accelerator pin rate: 1 TB/s × 8 ÷ 1,024 = 7.8 Gb/s.
  - Interposer wiring 1–4 µm against a 90 µm board minimum is quoted.
- **4.4 (draft-9 line):**
  - HBM2 study: 1.21 + 2.24 + 0.3 + 0.17 = 3.92 pJ/bit.
  - Measured HBM3E: 248 W ÷ (4.52 TB/s × 8) = 6.86 pJ/bit, plus host PHY and regulator loss = 7.1.
  - Against DDR5: 7.1 ÷ 21.9 = 0.32.
  - "In the same range as LPDDR5X" holds: 7.1 sits beside 6.5 and 4.6, and the streaming equivalent is 5.3–6.2.
  - Edge: 25 mm ÷ 2 = 12.5 mm, "about a centimetre".
- **4.5:**
  - Yield: 0.99⁸ = 92.3 % and 0.99¹² = 88.6 %.
  - Density: 0.16 ÷ 0.296 = 0.54.
  - The draft-9 bonding line no longer says that a bad bond scraps the package.
- **4.6:**
  - Standard: 2,048 × 8 ÷ 8 = 2.05 TB/s.
  - Shipping parts: 2,048 × 9.375 ÷ 8 = 2.4 TB/s; 2,048 × 11.7 ÷ 8 = 3.0; 2,048 × 13 ÷ 8 = 3.3 ("rated").
  - The SPHBM4 quotes are full text.
- **5.1:**
  - Module energy: 27–31 W ÷ 288 Gb/s = 94–108 pJ/bit.
  - Job: 70.6 ÷ 36 = 2.0 s and 70.6 ÷ 32 = 2.2 s per token.
  - Latency: 114 ns local; DRAM part 32–48 ns; expanders 214–271 ns.
  - Pins: > 160 per memory channel against 4 per lane.
  - Azure: median VM leaves 50 % of its memory untouched (S-BX-01, quoted).
- **5.2 (draft-9 line):**
  - 5 ÷ 640 = 1/128, from the 32 KB block, which is the source's own scope.
  - SRAM density against DRAM: 296 ÷ 38.1 = 7.8 and 446.67 ÷ 38.1 = 11.7.
  - 256 × 500 MB = 128 GB, against 288 GB of HBM.
- **5.3:** 4 Gb against 8 Gb per die, in the bottom 4 of 8 dies (S-BX-108). "3x slower" and "10 times less dense" are quoted. The PIM item is dated August 2026.
- **6.1:**
  - Rack figures 20 TB, 576 TB/s, 17 TB and 14 TB/s match S-XC-30 verbatim.
  - Read times: 20 ÷ 576 = 0.035 s (≈ 1/29) and 17 ÷ 14 = 1.2 s.
  - Flash against DRAM: 75 ÷ 0.114 = 658×.
- **6.2:**
  - HBM and GDDR band: 288 ÷ 8,000 = 0.036; 96 ÷ 1,792 = 0.054; 432 ÷ 23,300 = 0.019.
  - LPDDR band: 1,536 ÷ 1,000 = 1.54; 480 ÷ 384 = 1.25; 128 ÷ 546 = 0.23.
  - Socket band: 4,096 ÷ 1,638 = 2.5; 3,072 ÷ 614 = 5.0; 6,144 ÷ 499 = 12.3.
  - CXL card: 756 ÷ 52 = 14.5 s.
  - Wafer forecast: 22 % of wafers and 9 % of bits, "a fifth" and "under a tenth"; the forecast is dated June 2026.
- **Tags and dates:**
  - No `(TV)` items remain.
  - Every announced, sampling, preview or planned item carries a date, except A-n1.
  - Vendor balance is acceptable. DRAM makers appear evenhandedly: Micron for the 2 TB SOCAMM2, a 512 GB module, HBM4 > 11 Gb/s and CZ120; Samsung for HBM3E, 512 GB 3DS (2021), HBM-PIM and HBM4 at 11.7–13 Gb/s; SK hynix for per-die HBM, AiM, CMM-DDR5 and density. On-screen labels name no DRAM brand, and the source lines credit several makers.

## Counts

| Severity | Count |
|---|---|
| Blocking | 0 |
| Major | 0 |
| Minor | 5 (A-m1 to A-m5) |
| Nit | 3 (A-n1 to A-n3) |

## The 3 most important fixes
1. **A-m1:** in 1.3, change "the array hands over" to "the chip hands over". As written, it contradicts 1.2's "a bank is one array", because within one bank group the pace is 5 ns. Then bring F22, F25 and Conflicts round 8 in line with the reverted line (**A-m2**).
2. **A-m3:** correct the 5.2 Detail and F137. The source's 640 pJ off-chip read is LPDDR2 at 45 nm, not "a DDR-class access".
3. **A-m4:** label the 3.6 protection strip with its own configuration. It comes from a 30-of-32-channel, 7,500 MT/s system, not the 8 × 192 GB SOCAMM2 bar it sits under. Its sixteenth equals two whole channels, which sharpens the "likely check bits" inference.
