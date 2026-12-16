# Round 10 accuracy review: script draft 10 (2026-12-16)

Reviewer: fresh accuracy reviewer (round 10). Brief: `ops/prompts/script_review.md`, common inputs, severity definitions,
the calibration paragraph (2026-12-16) and section 1.

## Inputs read

- `docs/script.md`, draft 10 (all scenes 0.1–6.2: narration, On screen, Detail; header and word-count tables), and the
  draft 9 → draft 10 diff (`git diff 242c5ad HEAD -- docs/script.md`), so the draft-10 edits were checked one by one.
- `docs/fact_sheet.md`: rows F1–F183 and Conflicts (rounds 2–8 and the per-family lists).
- `docs/sources/*.md`: targeted reads of the entries behind the rows I re-checked (S-LP-20 and the lpddr "ECC on LPDDR"
  section, S-XC-30, S-BX-01, S-BX-09, S-BX-17, S-BX-247, S-DDR-02, S-DDR-20 and the ddr platform table, S-HBM-08,
  S-HBM-09, S-HBM-15, the hbm summary table).
- Studies and results: `results/s04_energy/results.md` (stream/random tables, intermediate per-device numbers,
  validation), `results/s05_stick/ceilings.csv`, `results/s06_map/systems.csv`, `results/s01_array/core_timings_chart.csv`
  and `docs/studies/s01_array.md` (HBM2 timings), `docs/studies/s02_efficiency.md` (refresh loss).
- No web lookups were needed; every point below is decided by the recorded quotes and results.
- `docs/reviews/` was not read (only this report was written there).

## Overall

Draft 10 is accurate in speech. Every spoken number I re-derived matches its row and source, and the scopes stated
aloud (rated against measured, per chip bit against per delivered bit, capacity-matched energy pair, ceilings for one
user) hold. The draft-10 speech edits are correct: "In both, the chip hands over one batch about every two and a half
nanoseconds" (tCCD_S, 2.5 ns at DDR4-3200 and DDR5-6400); clamshell "share command wires and split the data wires";
"a quarter of the memory behind each wire" (4 GB against 16 GB per x16 channel); "the successor's eight terabytes per
second" (B300, 113 tokens/s); the merged 6.2 diagonal line.

One screen item is a **major** finding: draft 10 removed the 768 → 720 GB pair from 3.6's protection strip because it
belongs to a different system, but kept the "one sixteenth … set aside for check bits" shading and the label "here 1/16"
that were derived only from that pair. The fraction now has no source for the system the scene shows. The rest are
minor sourcing, dating and label-arithmetic points, and records that lag draft 10.

## Findings

### Blocking

None.

### Major

**A-M1. 3.6, On screen item 5 (silent protection strip).** Quoted: "one sixteenth of a capacity bar shaded 'set aside for
check bits' as a schematic, no capacity figure (draft 10: the 768 → 720 GB pair belongs to a different system, 30 of 32
channels, accuracy r9)" and "DDR5 RDIMM: 25 % check bits, survives a failed chip (2.5); here 1/16, scheme not published
[vendor spec; estimate]".

- What is wrong: the 1/16 has no source for SOCAMM2 or the processor of this scene. Its only basis is S-LP-20's **Vera
  Rubin superchip** row ("30x 32b", 7,500 MT/s, 900 GB/s, "768 GB raw, 720 GB usable"). Draft 10 itself says that pair
  belongs to a different system. The scene's system is the standalone Vera of the capacity bars (S-LP-20: "32x 32b
  channels", "Up to 1.5 TB SOCAMM", 1,229 GB/s at 384 GB = 1,024 wires × 9.6 Gb/s ÷ 8). For that system the notes record
  no capacity set aside.
- The fraction is also not established as check bits on any system. The lpddr notes say only "These suggest NVIDIA
  dedicates part of the LPDDR capacity/channels to check bits (720/768 = 30/32 …) [estimate: inference from public
  numbers; NVIDIA does not describe the scheme]". The Vera Rubin row is 30 of 32 channels, so unused or disabled
  channels explain it equally well. The one recorded ECC width on an NVIDIA LPDDR5X part, Grace's SMBIOS "Data Width 480
  of Total Width 540 bits" (S-LP-23), is 1/9, not 1/16.
- The tag "[vendor spec; estimate]" makes the 1/16 read as a vendor figure for SOCAMM2. An expert would call "here
  1/16 … for check bits" unsupported. The round-9 fix was half applied: the number went, and the fraction built on it
  stayed.
- Fix (screen only, no words spoken). Drop the fraction and the shaded sixteenth. Keep the LPDDR6 burst, which is
  sourced. Replacement label: "DDR5 RDIMM: 25 % check bits, survives a failed chip (2.5). LPDDR5X: no spare check wires
  in a 16-wire channel; how a server protects it is not published [estimate]". If a number is wanted, show it with its
  own system and no purpose: "one LPDDR5X system: 768 GB raw, 720 GB usable (30 of 32 channels); reason not stated
  [vendor spec]". Also update the 3.6 Detail, which still says "protection comparison: … against SOCAMM2's 48 GB of
  768 GB set aside" (lines 852–853) and "720 ÷ 768 = 15/16 … that the sixteenth holds check bits is our inference" (line
  867). Update F97 too: it still describes "One server shows 768 GB raw, 720 GB usable" as the 3.6 strip.

### Minor

**A-m1. 5.1, cue 2.** Quoted: "In that same cloud, where memory is half a server's cost, the typical virtual machine never
touched half the memory it rented." [F131] [F33]
- What is wrong: S-BX-01 says "DRAM can be 50% of server cost", and 2.1 says it correctly ("memory can be half a
  server's cost"). The callback turns "can be" into "is".
- Fix: "In that same cloud, where memory can be half a server's cost, the typical virtual machine never touched half the
  memory it rented." (+1 word.)

**A-m2. 4.3, On screen item 8 (HBM3E wire card).** Quoted: "dies per wire: 2–3 (8- to 12-high; sets of 4 dies take turns);
16-high sampled".
- What is wrong: no recorded quote supports 16-high **HBM3E** samples. The hbm summary table says "(16 sampled)" with
  no source. The quoted 16-high items are all **HBM4**: S-HBM-08 (Micron, 2026-03-16, "shipping samples of HBM4 48GB
  16H") and S-HBM-15 ("16-high in qualification", Hot Chips, August 2026). The fact sheet's own round-5 conflict notes
  this. The label also carries no date, which AGENTS.md requires for "sampling".
- Fix: "16-high: HBM4 samples, 2026 [vendor spec]", or drop "16-high sampled" from the HBM3E row.

**A-m3. 4.5, cue 9.** Quoted: "One maker's HBM3 die held about half the bits per area of its standard DDR4 die." [F119]
- What is wrong: draft 10 cut ", though on a different process" (−4 words). Spoken alone, the line reads as a
  like-for-like density penalty. The two dies are on different nodes (S-HBM-18 names only the DDR4's, D1z), so the 0.54
  ratio mixes the HBM design cost with the node difference. The screen label keeps "(one maker; different process
  nodes)", so this is minor.
- Fix: restore the caveat, "One maker's HBM3 die held about half the bits per area of its DDR4 die, on a different
  process." (+3 words against draft 10). Or leave the speech and keep the screen label large while the line is spoken.

**A-m4. 6.1, On screen item 5.** Quoted: "SSD random read ≈ 75 µs [vendor spec]; DRAM load ≈ 0.1 µs [paper]" → "≈ 660×
[model]".
- What is wrong: the numbers as drawn give 75 ÷ 0.1 = 750×. The 660× uses 0.114 µs (F133). A viewer who divides gets a
  different answer.
- Fix: "DRAM load 0.114 µs [paper]" → "≈ 660× [model]", or keep "≈ 0.1 µs" and write "hundreds of times
  (≈ 660×)".

**A-m5. 3.6, On screen item 4 / card (SOCAMM2 status and date).** Quoted: "up to 9.6 Gb/s 'where platform signal integrity
allows' [JEDEC via press]".
- What is wrong: the only JEDEC source for SOCAMM2 is the October 2025 release of a standard "nearing completion"
  (S-LP-12; F95: "final publication still UNCONFIRMED … Never say 'published'"). The screen tags the figure [JEDEC via
  press] and gives no status or date, so it reads as a published JEDEC limit. AGENTS.md asks for a dated
  announced/planned status.
- Fix: "up to 9.6 Gb/s 'where platform signal integrity allows' (JESD328, nearing completion, October 2025) [JEDEC via
  press]".

### Nit

**A-n1. Records that lag draft 10** (no effect on what is heard or drawn, but the next reviser reads them):
- Fact sheet header (line 6): "Rows serve `docs/script.md` draft 9". It should say draft 10.
- F22 "Claim (as spoken)" still gives the same-group 5 ns line. Conflicts, round 8, "Array pace" says "Draft 9 speaks
  the 5 ns (the invariant)". Draft 10 speaks the alternating-group 2.5 ns, and F22's draft-10 note says so; align the
  claim cell and the conflict entry.
- 1.3 Detail (line 252) quotes the reverted line as "Either way, the array hands over…". The narration says "In both,
  the chip hands over…".
- 6.2 Detail: "spoken 'up to about a second and a half' (accuracy r6 A-m9)". The LPDDR clause is no longer spoken in
  draft 10 (the screen band 0.2–1.5 s carries it).
- F154 claim column still lists "up to about a second for LPDDR" and "≈ 12 s with 2". The screen now reads "≈ 10–12 s
  with 2, or with 512 GB modules".

**A-n2. 0.2, cue 7.** Quoted: "Measured machines reach about sixty to eighty percent of it."
- The 80 % is tokens/s against the ceiling (S-ST05-01). The 60 % is a server's STREAM bandwidth against its rated
  bandwidth (S-DDR-28), which caps the token rate but was not measured on tokens.
- An expert would accept this as a simplification, and the strip labels both. No change needed. If a word is free:
  "Measured machines get about sixty to eighty percent of it."

**A-n3. 3.5, On screen item 2.** Quoted: "laptop processor, memory in the package: up to 546 GB/s, up to 128 GB [vendor
spec]".
- The vendor tag covers the bandwidth and capacity. "In the package" and LPDDR5X rest on press (F90: "as reported by
  the press"; not re-checked on the Apple pages).
- Fix: "[vendor spec; placement: press]".

**A-n4. 3.4, On screen item 3.** Quoted: "I/O rail when idle: 80 mW per DDR5 chip; 0.3 mW per LPDDR5X channel".
- Both values are active-standby currents (IDDQ3N, IDD3NQ), and one is per chip, the other per channel. The label names
  the units, and the spoken line is qualitative ("nearly switches off"), so it holds.
- Optional: "(active standby, datasheet maximum)".

## What I verified holds

Arithmetic (all re-derived):
- 0.1: 8 × 6.4 ÷ 8 = 6.4 GB/s. 1,024 × 9.2 / 9.6 / 9.8 ÷ 8 = 1,178 / 1,229 / 1,254 GB/s. 1,200 ÷ 6.4 = 188 → "about
  two hundred".
- 0.2: 70.6 GB. KV cache 80 × 8 × 128 × 2 × 2 B = 320 KiB, × 8,192 = 2.68 GB.
- 1.1: 295 ns ÷ 3.9 µs = 7.6 % against 8 % [sim] (S02). 410 ÷ 3,900 = 10.5 % against 11 %.
- 1.2: tRC = tRAS + tRP: DDR4 32 + 13.75 = 45.75; DDR5 32 + 16 = 48; LPDDR4X 42 + 18 = 60. HBM2 29 + 16 = 45 (S01).
- 1.3: tCCD_S 4 × 0.625 = 8 × 0.3125 = 2.5 ns. 16 ÷ 4.8 = 3.3 ns and 16 ÷ 8.8 = 1.8 ns. 32 × 16 = 512 bits = 64 B.
  16 × 16, 32 × 8 = 32 B.
- 2.1: 12 × 64 × 6.4 ÷ 8 = 614 GB/s → 8.7 tokens/s.
- 2.2: 12 × 64 × 5.2 ÷ 8 = 499 GB/s → 7.1 tokens/s.
- 2.5: 64 × 16 = 128 B. 8/64 = 12.5 %, 8/32 = 25 %, 4/32 = 12.5 %. 136/128 × 80/64 = 1.33. Check chips 2 → 4 per 16
  data chips.
- 2.6: AMD per-core table 5.3 / 3.2 / 4.8 / 3.2 / 4.0 / 6.4 matches S-DDR-20 and the core and channel counts.
  102.4 ÷ 51.2 = 2. 16 × 102.4 = 1,638 → 23.2 tokens/s.
- 2.7: 2 × 32 × 6.4 ÷ 8 = 51.2 GB/s.
- 3.1: 32 × 28 ÷ 8 = 112; 16 × 112 = 1,792.
- 3.2: eye ½ and ⅓; 3² = 9 ≥ 2³ = 8; symbol rates ⅔ and ½.
- 3.3: 16 × 2 × 3 = 96 GB. 1,792 ÷ 70.6 = 25.4. 112 ÷ 51.2 = 2.2.
- 3.4: 1.1² ÷ 82 = 14.8 mW; 0.5² ÷ 88 = 2.8 mW. 72 mA × 1.1 V = 79 mW; 0.6 mA × 0.5 V = 0.3 mW.
  (10 × 60.4 + 10 × 54.9) mW ÷ 409.6 Gb/s = 2.8 pJ/bit; 2.8 + 7.2 = 10.0. 2.4 × 40/32 = 3.0; 2.8 × 40/32 = 3.5.
  Bars 21.9 / 6.5 / 4.6 and 106.5 / 26.4 / 9.6 with corner bands 62.3–162.7, 9.2–52.9, 4.1–17.6 match
  `results/s04_energy/results.md` (stream, nominal).
- 3.5: 546 ÷ 70.6 = 7.7.
- 3.6: 128 × 9.6 ÷ 8 = 153.6. 153.6 ÷ 51.2 = 3.0. Per wire 1.2 / 0.8 / 1.6. 8 × 192 = 1,536; 8 × 256 = 2,048;
  12 × 256 = 3,072. GB per data wire 1.5–2.0 / 4 / 8.
- 4.1: 1,024 × 1 ÷ 8 = 128 GB/s. Wide I/O 2 at 68 GB/s ≈ 512 × 1.066 ÷ 8.
- 4.2: 8,000 × 8 ÷ 8,192 = 7.8 Gb/s.
- 4.3: 8 × 24 = 192 GB; 8 × 36 = 288 GB. 128 × 1.44–1.53 = 184–196. 256/8 × 7.8–9.8/6.4 = 39–49.
  1.0–1.25 TB/s ÷ 12 ÷ 6.4 = 13–16. 1.0–1.25 ÷ 0.0512 = 20–24. 8,000 ÷ 70.6 = 113. 113 ÷ 8.7 = 13.
- 4.4: 1.21 + 2.24 + 0.3 + 0.17 = 3.92. 248 ÷ (4.52 × 8) = 6.86 → 7.1 with PHY and regulator loss (S04 anchored row
  7.1). 7.1 ÷ 21.9 = 0.32 ("roughly a third").
- 4.5: 0.99⁸ = 92.3 %, 0.99¹² = 88.6 %. 0.16 ÷ 0.296 = 0.54. 775 ÷ 17 ≈ 45 µm.
- 4.6: 2,048 × 8 ÷ 8 = 2,048 GB/s. 8 × 2.4 = 19.2 TB/s.
- 5.1: 27 and 31 W ÷ 288 Gb/s = 94 and 108 pJ/bit. 70.6 ÷ 36 = 2.0 s; 70.6 ÷ 32 = 2.2 s.
- 5.2: 5 ÷ 640 = 1/128. 296 and 446.67 ÷ 38.1 = 7.8–11.7. 256 × 500 MB = 128 GB < 288 GB.
- 6.1: 20 ÷ 576 = 0.035 s; 17 ÷ 14 = 1.2 s (S-XC-30 quote matches all four numbers).
- 6.2: bands match `results/s06_map/systems.csv`:
  - HBM/GDDR 0.018–0.054 s;
  - LPDDR 0.23–1.54 s;
  - DDR5 sockets 2.5 / 4.85 / 5.0 s at one module per channel;
  - 6,144 ÷ 614 = 10.0 s with 512 GB modules and 6,144 ÷ 499 = 12.3 s at two per channel;
  - CXL 756 ÷ 52 = 14.5 s.

Sources and scope (spot-checked against quotes):
- Pond "can be 50%" and "50th percentile is 50% untouched" (S-BX-01).
- CZ120 36 GB/s, 27 W / 31 W typical, 128 and 256 GB (S-BX-09).
- CoaXiaL > 160 pins and ≈ 4× per pin against DDR5-4800 (S-BX-17).
- EIE 5 pJ against 640 pJ, LPDDR2, 45 nm (S-BX-247; the draft-10 Detail correction is right).
- REFsb 6–9 % as the maker's own system throughput (S-DDR-02).
- Xeon 6 6700P 6,400 / 5,200 and the July 2026 announcement of 8,000 (F38).
- HBM4 shipping 2.4 / 2.8 / 3.0 / 3.3 TB/s with their bases (S-HBM-08, S-HBM-09, S-HBM-24).
- HBM2 timings from the NVIDIA model (S01).
- H200 248 W, 4.52 TB/s, 700 W (F114).

Speech scopes that hold:
- "rated" on the yardstick.
- "at most" on every job reading.
- "per chip bit" basis for "costs about the same".
- Capacity-matched energy pair.
- "in the same range as LPDDR5X" (no ordering).
- "one maker's" for the SK hynix HBM organisation.

Dates and status, all present:
- DDR6 "previewed in late 2026".
- Xeon 8,000 MT/s "announced July 2026".
- 512 GB 3DS "a second maker announced one, September 2026".
- 2 TB SOCAMM2 "sampling, March 2026".
- MI455X "announced, August 2026".
- LPDDR6 PIM "nearing finalization (August 2026)".
- HBF "planned".

Vendor balance:
- The narration names no memory maker.
- On screen, "one maker" items are spread across makers (SK hynix HBM organisation and HBM3 density; Micron GDDR6X and
  256 GB SOCAMM2; Samsung 2021 512 GB module; a second maker's 512 GB module; Samsung and SK hynix HBM3E rates).
- Source lines credit all three makers. The frequent Micron datasheet credits reflect which datasheets are public in
  full text, not a claim made in speech.

## Counts

| Severity | Count |
|---|---|
| Blocking | 0 |
| Major | 1 |
| Minor | 5 |
| Nit | 4 |

## The 3 most important fixes

1. **A-M1 (3.6 protection strip):** remove "here 1/16" and the shaded sixteenth "set aside for check bits". Their only
   basis is the Vera Rubin superchip's 768 → 720 GB (30 of 32 channels), which draft 10 already ruled a different system
   and which no source calls check bits. Use "LPDDR5X: no spare check wires in a 16-wire channel; how a server protects
   it is not published [estimate]", and update the 3.6 Detail and F97.
2. **A-m2 (4.3 HBM3E card):** "16-high sampled" has no HBM3E source. The quoted 16-high samples are HBM4 (2026).
   Relabel as "16-high: HBM4 samples, 2026 [vendor spec]" or drop it.
3. **A-m1 (5.1 callback):** "where memory **can be** half a server's cost", as in 2.1 and the source.
