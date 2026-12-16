# Fact sheet

The sourced numbers the video uses, filled in as the script is written (Phase 4). Each row: the claim as
spoken/shown, the value, tag, source id (resolved in `docs/sources/<family>.md`), and the note on scope.

| # | Claim | Value | Tag | Source | Scope / note |
|---|---|---|---|---|---|

## Conflicts

**Orchestrator notes (2026-12-15):**
- DDR4 16 Gb tRFC1 (350 vs 550 ns): the 350 ns row was extracted from a datasheet table listing 2/4/8/16 Gb columns,
  likely an 8 Gb part's datasheet written before 16 Gb parts shipped. To my knowledge JESD79-4 gives 550 ns for 16 Gb.
  Do not use either value until a 16 Gb DDR4 datasheet is read. The story should use DDR5 refresh numbers anyway.

Collected from the family notes (Phase 1, 2026-12-15). Each lists both values, the one used and why. Resolve or
re-check before a number goes into the script.

### ddr

1. **DDR5 speed ceiling before JESD79-5C: 6400 or 6800?** GIGAZINE and Hackaday say 6800 (S-DDR-05, S-DDR-06); STH says "the
   original DDR5 spec stopped at 6.4 GT/s" (S-DDR-09). Both can be right: the 2020 edition stopped at 6400; an intermediate
   edition (5B, 2022) reached 6800. Use: "6400 in 2020, 8800 in 2024 (JESD79-5C)".
2. **DDR5 top JEDEC speed: 8800 or 9200?** JESD79-5C (2024) defines 8800 (S-DDR-05). JEDEC's 2026 DDR6 preview and the SPD
   update JESD400-5D cite 9200 (S-DDR-09, S-DDR-10, S-DDR-46). Use 9200 as the current JEDEC DDR5 RDIMM ceiling (late 2026),
   noting the device standard edition that adds it was not identified.
3. **MRDIMM gen 1 standard status.** JEDEC (July 2024) announced MRDIMM as a JEDEC module class (S-DDR-13) and press calls
   8800 "Gen1" (S-DDR-15); AMD calls Intel's 8800 modules "pre-standard" (S-DDR-20), STH calls them "technically MCR DIMMs"
   (S-DDR-48). Use: "8800 MT/s first-generation MRDIMM (developed as MCR DIMM, before the JEDEC standard was finalized)".
   AMD is a competitor of the platform that used them; treat its wording as one side.
4. **MRDIMM 12800 vs 8800 gain.** Wccftech: "45% uplift" (S-DDR-15) = 12800/8800 − 1 = 45 % on rate. Rambus/JEDEC: "twice the
   native DRAM" (S-DDR-13, S-DDR-16) refers to 12800 vs 6400. Both correct, different baselines; state the baseline.
5. **DDR6 sub-channels.** Tom's Hardware: four 24-bit sub-channels (S-DDR-12); STH: count/width not stated (S-DDR-09);
   TrendForce: "pseudo-channels" only (S-DDR-11). Use "96-bit, split into pseudo-channels (details not public)".
6. **DDR6 "4×" vs "2.35×" vs ">50 %".** Tom's 4× compares DDR6-12800 (153.6 GB/s) to launch DDR5-4800 (38.4) (S-DDR-12); STH
   2.35× compares DDR6-14400 to DDR5-9200 (S-DDR-09); JEDEC ">50 %" at introduction (S-DDR-11). Use JEDEC's and give units:
   73.6 → 153.6 GB/s per module (DDR5-9200 vs DDR6-12800) `[model]`.
7. **DDR6 module length 74 vs 73 mm.** STH uses both (S-DDR-09); HWBusters and Tom's say 74 mm (S-DDR-10, S-DDR-12). Use 74.
8. **DDR4 16 Gb tRFC: 350 vs 550 ns.** Micron's 16 Gb DDR4 datasheet: 350 ns (S-DDR-03). A wiki snippet says ~550 ns for 16 Gb
   (unsourced; JEDEC JESD79-4 table value for 16 Gb not checked). Use Micron's 350 ns with the device named.
9. **"remaining 12 banks" under REFsb.** Micron WP says 12 banks stay available on a 16 Gb x4/x8 (S-DDR-02); the datasheet's 32
   banks / 8 groups (S-DDR-01) imply 24 remain when one bank per group (8) refreshes. Probably a figure from a 16-bank
   example; use the arithmetic from the datasheet (8 of 32 blocked).
10. **1.1 V vs 1.2 V "≈20 % less power".** Lenovo (S-DDR-30). For CV²f power, (1.1/1.2)² = 0.84 → ≈16 % at equal capacitance
    and frequency `[model]`. Use "about 16 % less switching energy per transition"; do not quote 20 %.
11. **DDR5 max SDP die: 64 Gb (spec) vs 32 Gb (shipping).** Spec allows 64 Gb (S-DDR-19, S-DDR-30, S-DDR-10); shipping max
    is 32 Gb (S-DDR-35, S-DDR-38). Say which.
12. **Module power numbers differ by conditions.** 128 GB RDIMM: 10 W at DDR5-4800 (S-DDR-34) vs 11.05 W (44.2/4, Micron test
    conditions, S-DDR-36). High-capacity 15–25 W (S-DDR-35). Use ranges with conditions.

---------------------------------------------------------------------------------------------------------------------


### lpddr

1. **LPDDR6 signalling: NRZ or PAM3?** electronicsforu (S-LP-45, 2026-09-01) says "The new standard supports PAM3".
   The JEDEC release digest (S-LP-01), Keysight (S-LP-04), Synopsys (S-LP-05, S-LP-46) and the SK hynix ISSCC
   coverage (S-LP-03) do not mention PAM3; the bandwidth arithmetic in S-LP-04 (24 pins × 14.4 Gb/s × 0.889 =
   38.4 GB/s) assumes one bit per pin per UI, i.e. NRZ. **Use: NRZ (estimate)**, and do not put PAM3 in the video
   unless a primary source confirms it.
2. **LPDDR6 "doubles" bandwidth vs LPDDR5X.** True per channel only when comparing a 24-bit LPDDR6 channel at
   14.4 Gb/s with a 16-bit LPDDR5X channel at 9.6 Gb/s (S-LP-04). Per pin, payload rate rises 14.4 × 0.889 / 9.6 =
   1.33×; vendors claim +33 % to +60 % (S-LP-43, SK hynix). Use per-pin and per-channel numbers explicitly.
3. **LPDDR5X top rate.** JEDEC 2021 release: 8533 (S-LP-38). Products: 9600 (Micron data sheet, SOCAMM2), 10667
   (Samsung, MediaTek). Keysight writes "LPDDR5X's ~9.6 Gbps cap" (S-LP-04). Use: standard launched at 8533; parts
   ship at 9600 and 10667 (vendor specs).
4. **Vera bandwidth.** Press: 1.2 TB/s with 1.5 TB. NVIDIA tuning guide: 1.2 TB/s only for 256–768 GB; 1 TB/s at 1 TB
   and 1.5 TB (S-LP-20). Use NVIDIA's table.
5. **Grace bandwidth.** NVIDIA marketing "up to 500 GB/s" vs tuning guide 512 GB/s (≤ 240 GB) and 384 GB/s (480 GB)
   (S-LP-22). Use the tuning guide numbers and say which capacity.
6. **GB300 Grace capacity.** Supermicro 496 GB (4 × 128 GB SOCAMM) vs Gigabyte 480 GB (S-LP-25, S-LP-26). Both
   snippets; difference probably ECC reservation or SKU (estimate). Use "about 0.5 TB".
7. **Lunar Lake bus width.** 128-bit (Tom's Hardware, AnandTech) vs 160-bit (TechPowerUp) in search snippets; 128 data
   bits is consistent with 4 × x32 channels; 160 may count sub-channel CA or is an error. Use 128.
8. **LPCAMM2 first-laptop speed.** 7500 MT/s (Tom's) vs 7467 MT/s (iFixit) (S-LP-35/36): same grade, rounding.
9. **SOCAMM pin count.** 694 vs 649 in secondary reports (S-LP-14 and others). Use 694 with "reported".
10. **Energy per bit: 4 pJ/bit vs "one-eighth".** Micron LPCAMM2 4 pJ/bit (S-LP-08) and Grace 4 pJ/bit (S-LP-22)
    agree; NVIDIA's 1/8 vs DDR5 (S-LP-24) would imply ~32 pJ/bit for DDR5, far above DDR5 device estimates; it must
    count a whole DDR5 RDIMM subsystem at low utilisation or an older baseline. Prefer per-die measured ratios
    (S-LP-08: IDD4R 140 vs 302 mA) and say what is counted.

---


### gddr

1. **GDDR7 maximum density.** JEDEC press release: 16–32 Gb (S-GD-01/02). AnandTech/Wikipedia: up to 64 Gb (S-GD-04/05).
   Use 16–32 Gb (primary, public); note 64 Gb as reported addressing headroom, unverified.
2. **GDDR6X energy unit.** Tom's Hardware: 7.25 pJ/bit vs 7.5 for GDDR6; AnandTech labelled 7.25 per byte (S-GD-25).
   7.25 pJ/byte (0.9 pJ/bit) is implausibly low for a PCB link at 21 Gb/s; use pJ/bit, mark as vendor via press.
3. **GDDR6 energy.** 7.5 pJ/bit (Micron via press, S-GD-25) vs 5.5 pJ/bit (Spartus Table VII citing TN-ED-03, S-GD-24).
   The 5.5 figure is not in the TN-ED-03 text we read. Use 7.5 (closer to the vendor), show 5.5 as a low bound.
4. **GDDR6 JEDEC speed.** "JEDEC standard covers 12 to 14Gb/s" at 2019 (S-GD-08) vs Micron "Up to 16 Gb/s" (S-GD-06) and
   shipping 20 Gb/s (S-GD-10). Spec revisions/vendor bins; quote shipping 14–20 Gb/s.
5. **SK hynix GDDR7 mass-production timing.** 3Q24 (press release) vs Q1 2025 (TweakTown at Computex 2024); search
   snippets only. Not needed for the story.
6. **Rubin CPX memory.** NVIDIA 2025: 128 GB GDDR7 (S-GD-14). GTC 2026: CPX pulled (S-GD-16). Kuo, Sept 2026: revived
   with 168 GB HBM4 (S-GD-17, analyst, not NVIDIA). Video must say "announced with GDDR7 (Sept 2025); later pulled; an
   analyst reports a revival with HBM4" and date each.
7. **Samsung 24 Gb efficiency baseline.** Some press say +30 % vs GDDR6; Samsung's footnote says vs its 16 Gb GDDR7
   (S-GD-20). Use Samsung's own baseline.
8. **Rubin CPX 128 GB arithmetic.** 128 GB on a 512-bit bus (SemiAnalysis estimate) needs 32 x 4 GB (32 Gb dies,
   clamshell), not yet a shipping GDDR7 density in 2026; 3 GB devices would give 96 GB. Either the bus estimate or the
   die assumption is off. Flag; do not show CPX bus width as fact.


### hbm

- **HBM3E JEDEC status.** No JEDEC HBM3E document (e.g. JESD238A/B) was found. Tom's Hardware (2024) said HBM3E "still
  has not been formally published by JEDEC" (search snippet). Use: "HBM3E is a vendor speed extension of JEDEC HBM3
  (JESD238)". Some press calls HBM4 "JESD238" (an error; HBM4 is JESD270-4 [S-HBM-01]).
- **HBM4 pin rate.** JEDEC 8 Gb/s [S-HBM-01] vs vendor 10 (SK hynix), >11 (Micron), 11.7-13 (Samsung) [S-HBM-10,
  -08, -09] vs shipping Rubin 9.375 Gb/s [S-HBM-24]. Use JEDEC 8 Gb/s as the standard, show vendor claims as claims,
  and Rubin's 9.375 as what ships in the flagship product.
- **Rubin bandwidth.** 22 TB/s (GTC 2026; and 22.2 TB/s at CES 2026, TweakTown snippet) vs 19.2 TB/s shipping spec
  [S-HBM-24]. Use 19.2 TB/s (shipping, Oct 2026).
- **B300 stack count.** NVIDIA's blog body says "Eight 12-Hi stacks" but its update note mentions "12 HBM stacks"
  [S-HBM-23]. Use eight 12-high stacks: 8 x 36 GB = 288 GB and 8 x 1024 = 8,192 bits, both as published.
- **HBM2 per-stack energy.** 3.97 pJ/bit (intro) vs 3.92 pJ/bit (Section 2.1, "including ECC overhead"), same paper
  [S-HBM-12]. Use 3.9 pJ/bit spoken; show 3.92 with the breakdown. Patsnap's "HBM3E 7-9 pJ/bit" and "HBM1 35-40
  pJ/bit" are unsourced and rejected.
- **HBM3 bandwidth on SK hynix slide.** STH lists HBM3 at 717 GB/s (5.6 Gb/s) [S-HBM-15] vs JEDEC 819 GB/s [S-HBM-02].
  Both true: 717 is SK hynix's first HBM3 product bin; use 819 for the standard.
- **HBM3E vs HBM4 footprint / die size.** STH: HBM3E base 10 x 11 mm, HBM4 12.4 x 11 (also a 12.8 x 11 part)
  [S-HBM-15]; vlsi.kr: Samsung HBM3E die 11 x 11 mm and HBM4 die 12.8 x 11 mm [S-HBM-14]. Vendors differ; use "about
  11 x 11 mm growing to about 12.5-13 x 11 mm"; derived densities are uncertain by ~10 %.
- **MR-MUF vs TC-NCF thermal.** SK hynix sources say MR-MUF has better thermal performance [S-HBM-18, S-HBM-36]; SK
  hynix's own Hot Chips 2026 slide lists TC-NCF as "low thermal resistivity" and MR-MUF as "higher thermal resistivity"
  [S-HBM-15]. Context differs (material vs whole-stack result). Do not put a thermal winner on screen.
- **Package height.** 720 µm (HBM3/3E JEDEC, per S-HBM-18/-16) vs ~800 µm for 16-high HBM3E (Tom's Hardware snippet).
  Use 720 µm -> 775 µm for the JEDEC limit.
- **HBM vs DDR cost multiple.** 3x or more per GB (SemiAnalysis 2024 [S-HBM-19]) vs 2026 contract prices where
  commodity DDR5 spiked (the decode-chassis notes found DDR5 spot above HBM3E per bit in late 2026; not re-verified
  here). Use wafer-area multiple (3-4x) for the cost argument; treat price ratios as dated.


### beyond

#### CXL and serial memory

1. **CXL added latency.** Expected +70 ns for an ASIC (Intel port measurement plus expected controller, 2022,
   S-BX-01); CoaXiaL assumes +30–50 ns round trip (S-BX-17); measured devices add ~+100–157 ns over socket-local DDR5
   (214–271 ns vs 114–117 ns, S-BX-02); Meta's figure 170–250 ns vs ~100 ns (S-BX-03); Sun et al. "35% longer" to
   "3× longer" than remote-socket DDR5 (S-BX-04). **Use the measured Melody Table 1 values** (named devices anonymised,
   but measured on shipping CPUs), and say "about one extra NUMA hop, ~100–150 ns more"; quote the 25 ns port round
   trip to show that the link itself is a small part.
2. **Pins per DDR channel.** >160 (CoaXiaL, data + ECC pins driven to the CPU, S-BX-17), 250 per two DDR5 channels
   (Intel slide, snippet, S-BX-19), 380 per channel (Microchip blog, S-BX-18, which likely counts every package ball
   including power/ground). **Use ">160 signal pins"** and the 4-pins-per-lane comparison; avoid 380.
3. **Bandwidth convention.** The CXL 3.0 white paper's "256 GB/s for x16" counts both directions (S-BX-05); one
   direction is 128 GB/s. The CXL 4.0 paper's "768 GB/s in each direction" is a bundle of three x16 ports (S-BX-06).
   **Always state per direction**, and note that DDR bandwidth is shared between reads and writes.
4. **"First" CXL cloud deployment.** Astera calls the Nov 2025 Azure preview "the industry's first announced deployment"
   (S-BX-07); Microsoft calls Azure "the first cloud provider" (S-BX-13). Both are previews (private/limited), not GA
   (S-BX-15). **Say "preview since Nov 2025".**
5. **Bandwidth gains from adding CXL.** Micron +24% bandwidth per CPU (4 × CZ120 added to 12 RDIMMs, S-BX-09), SK
   hynix +30% (S-BX-10), Azure 2.3× (compares VMs that differ in more than CXL, S-BX-15). Vendor-run; use only with the
   configuration stated.
6. **Power11 OMI bandwidth.** Press gives ~1,200 GB/s per socket (IT Jungle via search snippet) vs 512 GB/s
   (Raptor wiki, snippet); not needed for the video; use POWER10's 410 GB/s from IBM's slide.

#### PIM, DRAM cell, emerging

1. **HBM-PIM PCU placement**: Tom's Hardware "each memory bank has an embedded PCU" (S-BX-108) vs TechInsights "32 processing units between even/odd bank pairs" (S-BX-117). Samsung's own "Internal memory BW x4" (S-BX-101) and its later remark that LPDDR5X-PIM gives each bank its own PIM "an advancement over HBM-PIM" (S-BX-102) support **one PCU per bank pair**. Use bank pair.
2. **HBM-PIM energy saving**: ">70 %" (launch, S-BX-108), "62 %" system power (Alveo, S-BX-107), "85 %" (HC2023, vs conventional HBM, S-BX-101), ISCA 3.2x system energy efficiency (S-BX-110). Different baselines and workloads. Use the Alveo measurement (~2.5x, -62 % system power) as the one measured customer result, and say "vendor-measured".
3. **GDDR6-AiM compute**: ISSCC title "1TFLOPS" vs HC2024 per-die table "512 GFLOPS" at 1 GHz (S-BX-106). Possibly counting convention (MAC=2 FLOP) or per-die vs per-chip. Use 512 GFLOPS with 512 GB/s internal (same deck, self-consistent at 1 FLOP/B) and footnote the ISSCC figure.
4. **LPDDR5X-PIM speedup**: 3.01x (tokens/s, headline) vs 2.28x (run time) - same experiment, different metrics (S-BX-103). Quote both with metric names.
5. **Name of JEDEC PIM spec**: Tom's "LPDDR6X-PIM" (S-BX-102) vs "LPDDR6-PIM"/"LP6-PIM" (S-BX-103, S-BX-104) and JEDEC "LPDDR6 ... Processing-in-Memory" (S-BX-105). Use "LPDDR6 PIM (in development)".
6. **PrIM speedups**: 93.0x/27.9x (13 benchmarks, abstract) vs 23.2x/10.1x (all 16) (S-BX-111). Use the all-16 averages, or name the subset.
7. **DDR4 tREFI**: the task brief said "tREFI 3.9 us in DDR4/DDR5"; DDR4 is **7.8 us** at <= 85 C (3.9 us only at 85-95 C) (S-BX-124). DDR5 is 3.9 us (S-BX-123).
8. **Cell capacitance**: 25 fF historic guideline (S-BX-131) vs <10 fF D1z/D1a (S-BX-120) vs ~6-7 fF (S-BX-122). Use "under 10 fF, about 6-7 fF in current nodes" with the 2022/2024 dates.
9. **eDRAM vs SRAM size**: IT Jungle says eDRAM "was a bit larger than standard SRAM" (S-BX-143); the common understanding (and the reason eDRAM existed) is that eDRAM is denser per bit. Not resolved with a fetched source (search budget exhausted). Do not quote IT Jungle on density; quote it only for "POWER10 L3 is SRAM".
10. **Micron 32 Gb module speed**: 8000 MT/s (announcement) vs 5600 MT/s (shipping release) (S-BX-127). Not needed for this scope.
11. **Samsung 4F2 schedule**: 2028 production (The Elec via TrendForce, S-BX-132) vs "hasn't publicly committed to any schedule" (S-BX-133). Say "reported".
12. **NVDRAM endurance**: abstract says "10yr reliability (endurance and retention)" (S-BX-141); Blocks & Files gives 10^15 cycles (S-BX-142, snippet). Use the abstract wording.
13. **UPMEM ownership**: CB Insights "acquired by Qualcomm, June 2025" (S-BX-114) with no primary source. Do not use.

#### Flash and SRAM

1. **Optane latency 305 ns vs 346 ns** (S-BX-207). 305 ns is the measured average random load latency in the body (section 1); 346 ns appears in the executive summary without method. Use 305 ns (random) and 169 ns (sequential), with DRAM 81 ns from the same platform; name the platform (Cascade Lake, 256 GB PMMs).
2. **Optane max capacity per socket 3 TB vs 6 TB** (S-BX-207). Section 1 says "A single CPU can host six Optane DC PMMs for a total of 3 TB"; section 2 says "a maximum of 6 TB". 6 × 512 GB = 3 TB, so use 3 TB per socket (the 6 TB likely counts both iMCs twice or two sockets).
3. **Optane 512 GB price $7,816 vs $8,250** (S-BX-210, snippets). Both retailer/partner listings, April 2019. Use "$5.4-7/GB for the 128 GB module", avoid quoting the 512 GB price.
4. **HBF capacity multiple 8-16x vs "up to 8x" vs "more than 14x"** (S-BX-204, S-BX-205 search summary, S-BX-201). 8-16x is SanDisk's fact-sheet wording; "more than 14x" is The Register's comparison with a 36 GB HBM4 stack. Use "512 GB per stack, about 14x a 36 GB HBM stack" with the arithmetic shown.
5. **HBF sampling 2H 2026 vs 2027** (S-BX-204/S-BX-201 vs S-BX-203). The Aug 2026 investor-day slide ("samples: 2027") supersedes. Say "planned; first inference-product samples 2027 (SanDisk, Aug 2026)".
6. **Groq 3 LPU SRAM 500 MB vs 512 MB** (S-BX-234 vs S-BX-233). NVIDIA's own page says 500 MB; Tom's says 512 MB. Use 500 MB (vendor primary); 256 × 500 MB = 128 GB matches the rack spec, 256 × 512 MB = 128 GiB also matches — so both may be the same quantity in decimal vs binary units.
7. **WSE-3 bandwidth 21 vs 21.6 PB/s** (S-BX-238/S-BX-237 vs The Register snippet). Use 21 PB/s (Cerebras' own blog).
8. **Cerebras "7,000x H100"** vs arithmetic 6,364x (21 PB/s ÷ 3.3 TB/s). Quote the two absolute numbers, not the ratio.
9. **Groq 70B chip count: 576 demo vs ~305-609 by arithmetic** (S-BX-231, S-BX-230). The 576 was a demo system size (8-9 racks), not a minimum. Use "hundreds of chips; the 2023 demo used 576".
10. **Groq gen-1 foundry**: GlobalFoundries is asserted only by a LinkedIn post; Groq's brief says only "14nm". Say "14 nm" without foundry.
11. **TSMC N2 bitcell 0.0175 µm² vs a decode-chassis note citing 0.021 for N2** (lead). S-BX-245 (Wikipedia citing TechInsights IEDM 2024 and Tom's) gives 0.0175; the 38.1 Mb/mm² macro (S-BX-243) is consistent with some shrink over the ≈31.8 Mb/mm² N3E figure. Use 0.0175 µm² as "reported", with 38.1 Mb/mm² as the paper-backed number.
12. **3 nm 38 Mb/mm² (ISSCC 2025, dual-rail FinFET) vs ≈31.8 Mb/mm² N3E (lead)**: different designs and possibly different foundry/cell; affiliation not visible. Prefer N2 38.1 (TSMC, paper) for "best macro density" and do not claim N3E = 31.8 without re-verification.
13. **d-Matrix SRAM per chiplet (256 MB vs 1 GB) and LPDDR5 vs LPDDR5X** (S-BX-239 snippets). Use only "2 GB SRAM + up to 256 GB LPDDR per card" if at all.
14. **Micron 9650 vs Samsung PM1763 "first PCIe 6.0 SSD"**: Micron mass production Feb 2026, Samsung July 2026 (S-BX-211, S-BX-212); both are fine to cite with dates; avoid "first".


### crosscut

| Topic | Values | Use | Why |
|---|---|---|---|
| HBM pJ/bit | HBM2 3.97 (S-XC-01, model, dynamic, interposer link incl.); HBM3E 6.9 measured on H200 (S-XC-04, incl. standby/refresh, 94 % utilization); HBM4 model 6.2–6.7 (S-XC-04) | Show both with scope; use 6.9 for "what an HBM3E GPU pays per bit delivered", 3.97 for "the breakdown of where it goes" | Different scope and generation; HBM3E runs at 3× the pin rate and 12-high stacks with higher background power. No vendor publishes an absolute HBM3E/HBM4 pJ/bit. |
| GDDR5 pJ/bit | 14.0 (S-XC-01, system incl. both ends) vs 8.0 for GDDR5X device (S-XC-07) | Device numbers for device comparisons; 14 for "system" | Scope differs (device vs whole interface). |
| Trade ratio | ~3× (Micron Hot Chips 2026, SEDaily, ijiwei); 4× (Commercial Times 2025-12); 2.5–2.9× implied by TrendForce shares | "about 3×, rising toward 4× for HBM4/4E" | Multiple independent ~3× sources; 4× is a single press report of "industry experts". |
| HBM per-bit premium | ~5× (Micron, Aug 2026); 5.7× (2025F) and 7.0× (2026F) implied by TrendForce revenue/bit shares (Oct 2025); but TrendForce says DDR5 64GB RDIMM revenue *per wafer* overtook HBM in 1Q26, which with a 3× trade ratio means the per-bit premium fell below ~3× in 1Q26; Dec 2026 DDR5 spot ($26–43/GB) exceeds HBM3E LTA ($12–13/GB) | State the premium as regime-dependent: ~5× in normal times, inverted on the spot market in late 2026 | HBM is sold on annual contracts negotiated a year ahead; commodity DRAM reprices quarterly (contract) or daily (spot). |
| Vera Rubin HBM4 bandwidth | 22 TB/s per GPU, 1,580 TB/s rack (US page) vs 19.2 TB/s, 1,400 TB/s (EU page, snippet) | 22 TB/s with "preliminary" | NVIDIA marks specs preliminary; US page fetched in full. |
| 1Q26 contract increase | +55–60 % (Jan forecast) vs +90–95 % (Feb revision); later reports of ~93–98 % actual (iconnect007 snippet) | +90–95 % (TrendForce revision, full text) | Most recent primary-source forecast seen. |
| HBM share of DRAM capacity 2026 | 22 % wafer input end-2026 (TrendForce) vs "about 20 % currently" (Samsung, Sep 2026) | ~20 % | Consistent within the difference of "end of year" vs "current" and capacity vs input. |

---


