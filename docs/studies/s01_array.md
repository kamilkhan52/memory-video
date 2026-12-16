# S01. Is the array really the same? (and are the simulator presets right?)

Study written 2026-12-15. Preregistration: `docs/story.md` §5 S01 (binding). Code: `sims/s01_array/`. Outputs:
`results/s01_array/`. Sourced value table: `data/s01_array_timings.csv` (one row per value, tag and source).

## Question (as preregistered)
Across DDR4, DDR5, LPDDR5X, GDDR6, GDDR7 and HBM3/HBM4, how far apart are the core timings in nanoseconds (open a
row, read a column, close a row) and the access atom in bytes? Are the Ramulator 2.1 presets (commit 38c51d4) right?
**In** if row-open times across families sit within about a factor of two (scene 1.2 shows all families). **Dropped or
softened** if a family is far off or cannot be sourced publicly (1.2 keeps DDR4 and DDR5; 0.1 says "the same kind of
cell").

## Method
1. Core timings and organisation per family from public full-text sources (datasheets that restate JESD tables,
   peer-reviewed papers). Values in ns; nCK-defined values converted at the row's clock and tagged `[model]`.
2. Ramulator 2.1 preset values dumped in ns by `sims/s01_array/extract_presets.py` (reads the preset Python files,
   applies the presets' own secondary-timing rules; Mac copy `~/decode-chassis/ext/ramulator2` is the same commit
   38c51d4 as Cashew). Output `results/s01_array/presets_ns.csv`.
3. `sims/s01_array/build_table.py` builds the long table, the chart CSV and `preset_vs_source.csv` (deviation, flag
   when |dev| > 10 %).
4. Simulator unloaded random-read latency vs the formula (nRP + nRCD + nCL) × tCK per standard, refresh off:
   Ramulator's own fast latency-throughput test, rerun on Cashew with full output (`sims/s01_array/unloaded_latency.sbatch`,
   job 869543, about 10 CPU-minutes × 4). Output `results/s01_array/unloaded_latency.txt`.

Rerun: `python3 -B -I sims/s01_array/extract_presets.py > results/s01_array/presets_ns.csv && python3 -B sims/s01_array/build_table.py`;
the latency run: copy the sbatch to Cashew and `sbatch` it.

## New sources (this study)
Access date 2026-12-15 for all. Existing sources re-read in full text this session for new values: S-DDR-03 (DDR4,
Tables 158 and 161), S-DDR-01 (DDR5 Table 2), S-DDR-04 (DDR5 Tables 244/248/249 and 295/297), S-LP-07 (LPDDR4X
Table 205 and refresh table), S-LP-06 (LPDDR5X Tables 4 and 5), S-GD-06 (GDDR6), S-HBM-12 (Table 2).

- **S-ST01-01** C. S. Lin, J. Qu, G. Saileshwar, "GPUHammer: Rowhammer Attacks on GPU Memories are Practical",
  arXiv 2507.08166 (USENIX Security 2025). https://arxiv.org/pdf/2507.08166 — full text. Quotes: "Between two ACTs to a
  single bank, the MC is required to wait for at least tRC (typically about 45ns)"; "issues REFRESH commands (REF) on
  average at least once every 1.9 µs (tREFI) [34]"; "the tRC, i.e., time between two activations for the GPU memories
  GDDR6 [34] is only around 45ns"; [34] = "JEDEC. Graphics Double Data Rate (GDDR6) SGRAM". Measured GDDR6 (RTX
  A6000) load latency "320 ns to 370 ns" without row conflicts. `[paper]`, citing JESD250.
- **S-ST01-02** A. Olgun et al., "Read Disturbance in High Bandwidth Memory: A Detailed Experimental Study on HBM2
  DRAM Chips", arXiv 2310.14665 (DSN 2024). https://arxiv.org/pdf/2310.14665 — full text. Quotes: "the memory
  controller should issue a REF command on average every 3.9 µs [77] (tREFI)" ([77] = JESD235D); "the default tRAS
  value (29.0 ns)" (real HBM2 chips on an FPGA board). `[paper]`.
- **S-ST01-03** A. Olgun et al., "An Experimental Analysis of RowHammer in HBM2 DRAM Chips", arXiv 2305.17918
  (DSN-S 2023). https://arxiv.org/pdf/2305.17918 — full text. Quote: "HBM2 interface clock speed is 600 MHz). Our HBM2
  chip has i) a stack density of 4 GiB, ii) 8 channels, iii) 2 pseudo channels, iv) 16 banks, v) 16384 rows, and vi)
  32 columns." `[paper]`.
- **S-ST01-04** DRAMsim3 (UMD), configs `GDDR6_8Gb_x16.ini`, `HBM2_8Gb_x128.ini`, commit 2981759 (master,
  2026-12-15), https://github.com/umd-memsys/DRAMsim3/tree/master/configs. GDDR6 at tCK 0.66 ns: CL 24, tRCDRD 24,
  tRP 24, tRAS 54, tFAW 32, tREFI 11862 nCK; HBM2 at tCK 1 ns: CL 14, tRCD 14, tRP 14, tRAS 34, tFAW 30, tRFC 260,
  tREFI 3900. `[sim preset]`, an independent second simulator, used only as a cross-check.
- **S-ST01-05** DRAMSys (TU Kaiserslautern / Fraunhofer IESE), `configs/memspec/HBM2.json`, commit fddc573,
  https://github.com/tukl-msd/DRAMSys. Its `memoryId` is a ComputerBase article (2019-05, AMD memory tweak tool for
  Vega HBM2 cards), i.e. timings read out of a shipping GPU's memory controller: at tCK 1 ns, RCDRD 12, RP 14, RAS 28,
  RC 42, FAW 16, RFC 220, REFI 3900. `[sim preset]` (secondary, a register dump reported via press); cross-check only.
- **S-ST01-06** Ramulator 2.1 presets, commit 38c51d4, `python/ramulator/dram/*.py`. Comments cite JESD79-5,
  JESD209-5B (Tables 235, 330–372), JESD209-6 (Tables 302, 381–415), a Samsung 8 Gb GDDR6 datasheet, JESD235D; the
  GDDR7 preset says "CI/smoke/regression only. This is not a vendor timing table." `[sim preset]`.

Not found publicly (no account, no search budget): a full LPDDR5/5X AC-timing table (Micron's "General LPDDR5/LPDDR5X
Specifications 2" is referenced by S-LP-06 but not mirrored at a known URL), any GDDR6 or GDDR7 vendor timing table,
any HBM3/HBM3E/HBM4 timing table. JESD209-5, JESD250, JESD239, JESD238, JESD270-4 are behind a login.

## Results

### Core timings (ns) and organisation, one row per family
Chart CSV: `results/s01_array/core_timings_chart.csv`. Tag of the row timings in the last column.

| Family (row) | tRCD | tCL/tAA | tRP | tRAS | tRC | tFAW | tRFC | tREFI | page | banks / ch | BG | ch bits × BL = atom | row-timing basis |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| DDR4-3200 22-22-22, x8 | 13.75 | 13.75 | 13.75 | 32 | 45.75 | 21 (1 KB) | 350 (16 Gb) | 7.8 µs | 1 KB | 16 | 4 | 64 × 8 = **64 B** | vendor (S-DDR-03) |
| DDR5-6400 52-52-52, x8 | 16.0 | 16.0 | 16.0 | 32 | 48.0 | 10.0 (32 nCK) | 295 (16 Gb) | 3.9 µs | 1 KB | 32 | 8 | 32 × 16 = **64 B** | vendor (S-DDR-01, -04) |
| LPDDR4X-4267, x16 ch | 18 | 16.9 | 18 (pb), 21 (ab) | 42 | 60 (63 ab) | 30 | 280 (8 Gb/ch) | 3.9 µs | 2 KB | 8 | – | 16 × 16 = **32 B** | vendor (S-LP-07) |
| LPDDR5/5X, x16 ch | 18 | 21.25 (RL 17 @ 800 MHz) | 18 (pb), 21 (ab) | 42 | 60 (63 ab) | 20 | 210 (8 Gb/ch) | 3.9 µs | 2 KB | 16 | 4 | 16 × 16 = **32 B** | row timings sim preset (= LPDDR4X vendor values); organisation and tRFC vendor (S-LP-06) |
| GDDR6, x16 ch | 15.4 (17.1 at 1.25 V) | 13.7 | 15.4 | 30.2 | **45** | 16.5 | 120 | **1.9 µs** | 2 KB (TV) | 16 | 4 | 16 × 16 = **32 B** | tRC and tREFI paper citing JESD250 (S-ST01-01); tRCD/tRP/tRAS sim preset |
| GDDR7, x8 ch | – | – | – | – | – | – | – | – | – | – | – | 8 × 32n = **32 B** (press) | **no public table** |
| HBM2, pseudo-ch | 16 (Vega 12) | 16 | 16 (Vega 14) | 29 (measured chip default) | 45 (Vega 42) | 12 (Vega 16) | 220 (Vega) | 3.9 µs | 1 KB | 16 | 4 | 64 × 4 = **32 B** | paper (S-HBM-12 model parameters; S-ST01-02 measured chip) |
| HBM3/3E, pseudo-ch | 19.4 | 12.5 | 16.25 | 28.1 | 45 | 15 | 350 | 3.9 µs | 1 KB | 16 | 4 | 32 × 8 = **32 B** | sim preset only; organisation paper/vendor |
| HBM4, pseudo-ch | 19.5 | 10 | 16.5 | 28.5 | 45 | 15 | 450 | 3.9 µs | 1 KB | 16 | 2 | 32 × 8 = **32 B** | sim preset only; organisation paper (S-HBM-14) |

Units ns unless marked. tRC = tRAS + tRP where the source defines it so `[model]`. HBM2 page: 32 columns × 32 B
`[model]` from S-ST01-03, and "row-size/activate 1KB" in S-HBM-12. Atom = channel bits × burst ÷ 8 `[model]`.

### Spread of the array timings (the preregistered test)
Publicly sourced rows only (vendor and paper; no sim presets), `[model]` = max ÷ min:

| Timing | min (family) | max (family) | ratio |
|---|---|---|---|
| tRCD (open a row) | 13.75 (DDR4) | 18 (LPDDR4X) | **1.31** (1.5 if the Vega HBM2 12 ns is included) |
| tRP (close a row) | 13.75 (DDR4) | 18 per bank / 21 all bank (LPDDR4X) | 1.31 / 1.53 |
| tRAS (open to closable) | 29 (HBM2) | 42 (LPDDR4X) | 1.45 |
| tRC (row cycle) | 45 (GDDR6, HBM2) | 60 / 63 (LPDDR4X) | **1.33 / 1.40** (1.5 with Vega 42) |
| tCL / tAA (column to first data) | 13.75 (DDR4) | 16.9 (LPDDR4X) | 1.23 |

With the sim presets added (LPDDR5 18 ns, HBM3/4 19.5 ns tRCD; GDDR6 15–17 ns) the tRCD range is 13.75–19.5 ns
(1.42×) and tRC stays 45–63 ns. **Every family's row opens in 14–20 ns and cycles in 45–63 ns: well within the 2×
criterion.**

Formula unloaded latency of the array part `[model]` (no controller, no PHY, no wires): closed bank tRCD + tCL,
row conflict tRP + tRCD + tCL: DDR4-3200 27.5 / 41.3 ns; DDR5-6400 (B bin) 32 / 48 ns; LPDDR4X-4267 34.9 / 52.9 ns;
HBM2 (S-HBM-12) 32 / 48 ns. Measured loaded latencies on real systems are far larger (GPU GDDR6 320–370 ns, S-ST01-01;
HBM 370–400 ns, S-XC-13; CPU DDR5 about 110 ns, S-XC-11): the array is a minority of what a processor sees.

### What genuinely differs (so the script does not overreach)
- **Access atom: 64 B for DDR4/DDR5, 32 B for every other family.** DDR5 halved the channel (64 → 32 bits) and doubled
  the burst (8 → 16) to keep 64 B; LPDDR, GDDR and HBM pseudo-channels deliver 32 B. A factor of 2, set by the
  interface, not the cell.
- **Page (row) size: 1 KB or 2 KB** (DDR4 x4 512 B). DDR4/DDR5 x4/x8 and HBM 1 KB; LPDDR4X/5X, DDR x16 and GDDR6 2 KB.
- **Banks per channel 8–32 and bank groups 1–8:** LPDDR4X 8 banks, no groups; LPDDR5X and GDDR6 16 (4 groups);
  DDR4 16 (4 groups); DDR5 32 (8 groups); HBM 16 per pseudo-channel (HBM3E 4 × 4; HBM4 2 × 8), with many
  pseudo-channels per stack.
- **Refresh: tREFI 7.8 µs (DDR4), 3.9 µs (DDR5, LPDDR, HBM), 1.9 µs (GDDR6).** GDDR6 refreshes twice as often as DDR5
  (`[paper]` citing JESD250; S-GD-06's example uses a 2 µs interval). tRFC 120–450 ns grows with density.
- **tFAW 10–30 ns (3×):** DDR5-6400 x8 10 ns (32 nCK), DDR4 21 ns (1 KB) / 30 ns (2 KB), LPDDR4X 30 ns, LPDDR5 20 ns,
  HBM2 12 ns. This is a limit on how many rows may be opened per window (the activation current a die is allowed to
  draw), not on how fast one row opens; it scales with page size and per-generation choices.
- **LPDDR rows are slower by about a third** (tRCD 18 ns, tRAS 42 ns against 14–16 and 32). The sources state the
  values, not the reason; the script should state the number, not a cause.
- HBM's lower bit density (0.16–0.2 against about 0.3–0.43 Gb/mm², story §6 risk 2) and on-die ECC in DDR5 are real
  array-level differences outside this timing table.

### Preset check (Ramulator 2.1 @ 38c51d4)
Full list: `results/s01_array/preset_vs_source.csv`. Findings (> 10 % from a public source):

| Preset | Parameter | Preset | Source | Dev. | Verdict |
|---|---|---|---|---|---|
| DDR4 16 Gb (all bins) | tRFC1 | 550 ns | 350 ns (Micron 16 Gb, S-DDR-03) | +57 % | known conflict (S-DDR Conflicts 8: 550 ns is the JEDEC-side figure in a wiki snippet). Use 350 for the Micron part; any refresh-overhead result needs the density and tRFC stated. |
| DDR5 6400AN | tCL/tRCD/tRP | 14.375 ns (46 nCK) | 16.0 ns (52-52-52 B bin) | −10 % | **bin choice, not an error** (AN 46-46-46 is a JEDEC bin; S-DDR-04 prints AN bins at 14.5 ns). Name the bin when simulating. |
| DDR5 5600AN/6400AN (fallback) | tRRD_S | 5.0 ns (16 nCK at 6400) | 8 nCK = 2.5 ns (S-DDR-04, printed to 5600) | +100 % | **preset wrong**: fallback rule max(8 nCK, 5 ns) applies to tRRD_L, not tRRD_S |
| DDR5 (all, x4/x8) | tFAW | 20 ns (64 nCK at 6400) | 32 nCK (10 ns at 6400; 11.43 ns at 5600 printed) | +100 % (+75 % at 5600) | **preset wrong** ("~20 ns" comment); x16 25 ns vs 40 nCK (12.5 ns) likewise |
| DDR5 5600AN | tCCD_L | 12 nCK = 4.28 ns | max(8 nCK, 5 ns) = 14 nCK | −14 % | preset low |
| DDR5 3200 | tRRD_L | 5 nCK | max(8 nCK, 5 ns) = 8 nCK | −37 % | preset low (3200 bin not used by the project) |
| HBM2 2400 | tRCD/tRP/tCL | 14.2 ns | 16 (NVIDIA model), 12/14 (Vega) | −11 % vs model, inside Vega–model range | within the spread of the public values; not a defect |
| HBM2 2400 | tRAS | 33.3 ns | 29.0 ns (measured chip default; NVIDIA model 29) | +15 % | preset somewhat long; tRC 47.5 vs 45 (+5.5 %) |
| HBM2 2400 | tRRD_S / tFAW | 4.2 / 15.8 ns | 2 / 12 ns (NVIDIA model); Vega 16 ns tFAW; DRAMsim3 30 ns | +108 % / +32 % | public values disagree among themselves; no verdict |
| LPDDR6 10667 | tRP (nRP 107) | 40.1 ns | none public | – | derived in the preset as tACU (22 ns, "JESD209-6 Tables 414-415") + 18 ns, and tRAS is set to 20 ns; tRC = 63.4 ns, which equals LPDDR5's 63 ns. So the 40 ns is a split of the same row cycle (part of the restore moved into precharge), not a slower array. **Unverifiable publicly; do not quote LPDDR6 tRP/tRAS separately; tRC is consistent.** |
| GDDR7 28000 | all row timings | nRCD 30, nRP 30, nRAS 60, nRC 90 at 0.571 ns | none public | – | **identical to the GDDR6 1.25 V preset in cycles and clock**; the file says it is not a vendor table. **Do not quote any GDDR7 timing.** |
| HBM3 / HBM4 | all | tRCD 19.4–19.5, tRC 45 | none public | – | plausible (same tRC as the HBM2 sources), not checkable |

Agreeing within 10 %: DDR4-3200AA all core timings (tAA, tRCD, tRP 0 %; tRAS +1.6 %; tFAW +1.2 %); DDR5 tRAS, tRC,
tCCD_S/L at 6400, tRFC 295, tREFI; LPDDR5 row timings vs the LPDDR4X datasheet (+1 to +4 %, ceiling to whole CK);
LPDDR5 8 Gb tRFCab 210 ns and tRFCpb 120 ns exactly as the Y52Q LPDDR5X datasheet; GDDR6 1.35 V tRC 45.0 and tREFI
1.9 µs as S-ST01-01 (the 1.25 V variant's 51.3 ns is +14 %; DRAMsim3's GDDR6 tRC 51.5 ns agrees with it).

Consequences for other studies: the DDR5 tFAW/tRRD_S errors make the DDR5 preset too pessimistic only for
activation-bound traffic (random access with many bank switches); streaming and row-hit traffic are unaffected.
S02/S03 runs that rely on DDR5 random-access throughput should override `nFAW = 32` and `nRRDS = 8` (x4/x8) or say
that the preset is conservative.

### Simulator unloaded latency vs formula
Ramulator's fast latency-throughput test (random probe reads, refresh off, 10,000 samples), job 869543, full output
`results/s01_array/unloaded_latency.txt`. `[sim]` Ramulator 2.1 @ 38c51d4, presets as listed (the test's own choice).

| Standard (preset) | Formula (nRP+nRCD+nCL)·tCK | Simulated | Dev. |
|---|---|---|---|
| DDR4 (2400R, 8 Gb x8) | 40.0 ns | 44.3 ns | +10.7 % |
| DDR5 (4800AN, 16 Gb x8) | 42.4 ns | 45.8 ns | +7.9 % |
| LPDDR5 (6400, 8 Gb x16) | 58.8 ns | 63.8 ns | +8.5 % |
| LPDDR6 (10667 BL24) | 79.1 ns | 82.6 ns | +4.3 % |
| GDDR6 (14000, 1.25 V) | 47.9 ns | 49.8 ns | +4.1 % |
| GDDR7 (28000 PAM3, placeholder) | 48.0 ns | 49.9 ns | +3.9 % |
| HBM2 (2000) | 42.0 ns | 45.1 ns | +7.3 % |
| HBM3 (6400) | 48.1 ns | 49.9 ns | +3.7 % |
| HBM4 (8000) | 46.0 ns | 47.4 ns | +3.1 % |

The simulator adds 1.4–4.3 ns over the formula (burst transfer and command-bus cycles the formula omits): it
implements its timings faithfully. All row-conflict latencies from the presets fall in 42–64 ns except LPDDR6
(79 ns), which carries the unverified 40 ns tRP: **LPDDR6 random-access latency from this preset is about 20 ns
pessimistic relative to an LPDDR5-like split and must not be quoted.** Streaming bandwidth in the same run is within
0.3 % of the theoretical peak for every standard.

## Validation against the preregistered criterion
The criterion is the 2× band on row-open and row-cycle times. Publicly sourced values: tRCD 13.75–18 ns (1.31×),
tRC 45–63 ns (1.40×). Pass. Validation of the tools: the Ramulator presets match the DDR4 vendor table exactly and
the LPDDR row timings within the 1.25 ns clock rounding; they fail on DDR5 tFAW/tRRD_S (documented above).

## Verdict: **IN**, softened at two edges
- **IN** for the claim: "every family uses the same kind of cell and an array of about the same speed: a row opens in
  about 14–18 ns and a bank can start a new row about every 45–60 ns, in DDR4, DDR5, LPDDR, GDDR6 and HBM alike."
  Scene 1.2 may show DDR4, DDR5, LPDDR4X, GDDR6 (tRC only) and HBM2 bars.
- **SOFTEN** for GDDR7 and HBM3/HBM3E/HBM4: no public timing table exists. They may appear on screen only as
  organisation (32 B atom), not as timing bars; the narration must not attach a number to them. LPDDR5X's row bars use
  the LPDDR4X datasheet values (the same 18/42 ns, sim preset confirms) and must be labelled LPDDR4X, or labelled
  "LPDDR5 (simulator preset, JESD209-5B)".
- The hook's wording stands: "the same kind of cell, an array of about the same speed". Not "the same array": the
  atom (32 vs 64 B), page (1 vs 2 KB), banks (8–32 per channel), refresh interval (1.9–7.8 µs) and HBM's density
  differ.

## What goes on screen (and caveats)
1. Scene 1.2, "row opens in about the same time everywhere": horizontal bars of tRCD (ns), one per family, exact
   values and tags: DDR4-3200 13.75 [vendor spec]; DDR5-6400 16.0 [vendor spec]; LPDDR4X-4267 18 [vendor spec];
   HBM2 16 [paper, model parameters] (range 12–16 shown as a whisker); GDDR6 shown by tRC 45 ns [paper] next to the
   others' tRC (DDR4 45.75, DDR5 48, LPDDR4X 60, HBM2 45). Speech: "about fifteen nanoseconds to open a row, about
   fifty to cycle one, in all of them."
2. Scene 1.3, the atom: 64 B (DDR4 64 bit × 8, DDR5 32 bit × 16) against 32 B (LPDDR 16 × 16, GDDR6 16 × 16, GDDR7
   8 × 32n, HBM 32 × 8 / 64 × 4) [model on vendor/paper organisation].
3. Optional line (Act 3, GDDR): GDDR6 refreshes every 1.9 µs against 3.9 µs for DDR5 [paper citing JESD250; vendor].
- No ratio axis; bars in ns from zero. Name bins (DDR5 B bin 52-52-52).
- Do not show any GDDR7, HBM3/3E/HBM4 or LPDDR6 timing number.

## Open items
- Public LPDDR5/5X AC-timing table (vendor datasheet restating JESD209-5) would turn the LPDDR5X row timings from
  sim preset to vendor spec; also a public GDDR6 tRCD/tRAS table (only tRC is sourced).
- DDR4 16 Gb tRFC 350 vs 550 ns remains a conflict (not used on the spine).
- Fix or override the DDR5 tFAW / tRRD_S presets in any activation-bound run (notify S02/S03).
- GDDR6 2 KB page is from a simulator organisation (TV).
