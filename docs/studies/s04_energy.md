# S04: energy per bit on one scope

**Verdict: IN** for DDR5 RDIMM against LPDDR5X (on package and on a module) and against HBM. The bands separate at
every pattern and load, even the outer corner bands. **SOFTEN** for GDDR6/GDDR7: they rest on published device figures
plus an estimated PHY, and their corner bands overlap LPDDR5X; show them as labelled estimates and make no tight
ranking against LPDDR. **HBM3E validation failed bottom-up** (−21 %). The HBM3E bar is therefore anchored to the H200
measurement, and its split is a model. **CXL** is shown with both a bottom-up band and the vendor module figure.

All outputs `[model]`: `sims/s04_energy/energy_model.py`, inputs `sims/s04_energy/inputs.yaml`, results
`results/s04_energy/results.md` (full tables), `energy_table.csv`, `energy_results.json`, draft chart
`energy_bands.png`. Runs on the Mac in about 2 s. No DRAMPower build: a Python implementation of the same equations
(cited below).

## Question (preregistered, docs/story.md §5)
Counting the same things for every family (DRAM core, DRAM I/O, module chips, host PHY, and background at a stated
utilization), what is the energy per delivered bit, and how does it move between 100 % and 10 % utilization?

## Method
Units are pJ per delivered **data** bit for reads; ECC bits count as overhead. The scope is the same for every family:

| Term | How | Source of inputs |
|---|---|---|
| Activate + precharge | E = f·V·(IDD0·tRC − I₁·tRAS − IDD2N·tRP) per rail (VDD, VPP; LPDDR VDD1/2H/2L), with I₁ = IDD2N + (IDD3N − IDD2N)(1/B + ρ(B−1)/B). This is the DRAMPower 5 bank-wise form; ρ = 1 gives Micron TN-41-01. | S-DDR-01 / S-ST04-01, S-LP-06 / S-ST04-05, S-ST04-02 |
| Column read (core) | f·V·(IDD4R − IDD3N) ÷ device bit rate | same |
| Background (core) | the accessed rank between IDD2N and IDD3N; the other ranks or dies between power-down (IDD2P) and standby (IDD2N); refresh f·V·(IDD5B − IDD3N)·tRFC per tREFI | same |
| DRAM I/O rail | (IDDQ4R − IDDQ3N)·VDDQ ÷ bit rate while bursting, plus VDDQ standby (IDDQ2N/2P/3N) | same; LPDDR5X IDD4RQ is a typical value at 5 pF |
| Termination | V²/(RON+RTT) × UI × share of bits at the current-drawing level (POD: 0s; LVSTL: 1s) | mechanism; the formula reproduces TN-ED-03's 13.5 mA = 1.35 V/(60+40) Ω (S-GD-06) |
| Module chips | RCD 0.5–1.5 W `[estimate]`; CXL: controller logic 3–10 W `[estimate]` + device DDR5 PHY + SerDes 5–6 pJ/bit × flit overhead | S-ST04-04, S-BX-21, S-BX-09 |
| Host PHY | HBM3E 0.63 pJ/bit `[vendor spec]` (S-XC-05); DDR5 1.5–4, LPDDR5X 0.6–1.5, GDDR 2–5 `[estimate]` | see inputs.yaml |
| Regulator loss | η 0.85–0.92 for **every** family (PMIC on DDR5 modules, board VRs elsewhere) `[estimate]` | S-ST04-03 |

GDDR6/7 have no public IDD table. Their device energy is the published device figure (GDDR6 5.5–7.5 pJ/bit, S-XC-07,
S-GD-24; GDDR7 4.0–6.5, an estimate). It is split into background (15–35 %), core and I/O by estimate. HBM2 uses the
O'Connor et al. components (S-XC-01). Background for HBM2 is 0.3–1.5 W per stack, an estimate from the Olgun et al. HBM2
idle current. HBM3E uses the H200 idle + refresh measurement (35–45 W for 6 stacks, read from S-XC-04 Fig. 22).

Bands: the **corner band** sets all inputs at lo and all at hi; it is the outer bound. The **Monte Carlo band** is
p10–p90 of 4,000 independent triangular draws within each bracket. The same draws serve every config, so ratios are
paired. Loads: streaming at 100 % and 10 % of peak. Random means one row opened per 64 B, at 50 % of peak (the S02
best case for one access per row, `[sim]`) and at 10 %.

Configs: DDR5-6400 RDIMM 2R x4 (64 GB) and 2R x8 (32 GB), each with RCD. LPDDR5X-9600 x16 channel, on package
(4 GB per channel) and on SOCAMM/LPCAMM2 (16 GB per channel, ODT on, 5 pF load). GDDR6 16 Gb/s and GDDR7 28 Gb/s, one
device each. One HBM2 stack at 2 Gb/s. One HBM3E stack at the H200 point, 6.25 Gb/s. CXL Type-3 at the CZ120 class:
x8 link at 36 GB/s, two DDR5-5600 channels of 2R x4, 128 GB.

Capacity per unit of bandwidth differs between the configs, and it drives background energy. SOCAMM (0.83 GB per GB/s)
holds more per GB/s than the DDR5 x8 RDIMM (0.63), so **DDR5 x8 against SOCAMM is the capacity-fair comparison**.

## Validation (binding criteria from the preregistration)
| Check | Target | Model (nominal; MC p10–p90; corners) | Result |
|---|---|---|---|
| LPDDR5X subsystem, Grace (30 × x16 at 8533, 240 GB, 500 GB/s) | ~16 W = 4.0 pJ/bit (S-XC-06) | without host PHY **17.3 W, 4.3 pJ/bit** (14.1–20.3 W; 9.2–27.8). With host PHY 21.8 W (18.6–25.1) | **Pass** if NVIDIA's "memory subsystem" excludes the CPU-side PHY. That is likely, because NVIDIA compares it with DIMM power. Including the PHY, the model is ~35 % high: open item |
| LPCAMM2 | 4 pJ/bit (S-LP-08, scope not stated) | device + link 3.7 (3.1–4.3); full scope 5.3 | **Pass** at device + link scope |
| 128 GB RDIMM (2R x4, 40 × 32 Gb, DDR5-4800, RCD + PMIC) | 10 W (S-DDR-34), 11.05 W (S-DDR-36); load not stated | **11.4 W** (9.5–13.2; 6.9–16.6) at full read load; 9.2 W (7.7–10.7) at half load | **Pass** at both loads. 16 Gb currents are used for the 32 Gb die (no public table) |
| HBM3E on H200, bottom-up (HBM2 datapath energy, activate 0.9–1.8 nJ per row, 128 B per activate, measured idle) | 6.86 pJ/bit stack at 94 % (S-XC-04) | stack **5.4** (5.1–5.8; corners 4.4–6.5); stack + PHY 6.1 (5.7–6.4) | **Fail**, −21 % and outside even the corner band. The measurement implies ~4.5 pJ/bit for bank-to-pin data movement and I/O, against 2.5–3.5 in HBM2 (S-XC-01). That fits S-XC-04: "read energy per bit increases with data rate". The HBM3E bar uses the measurement-anchored variant |

Cross-checks (not preregistered):
- 12 channels of DDR5 x8 RDIMM at 614 GB/s come to ~94 W at DRAM scope. Against Grace's 16 W that is 5.8×; NVIDIA says
  "one fifth" (S-XC-06).
- The notes' ~20 pJ/bit DDR5 subsystem estimate (crosscut E17) is **confirmed, not shrunk**: x8 22, x4 32 pJ/bit.
- Device read energy, column read only, datasheet maxima: DDR5 x8 3.2 core + 3.7 VDDQ = 6.9 pJ per device bit, against
  2.8 + 0.4 = 3.2 for LPDDR5X. This agrees with the notes' 7.4 against 2.9 from S-LP-08.

## Results (pJ per delivered bit; nominal, MC p10–p90 in brackets; full tables in results/s04_energy/results.md)
| Config | Stream 100 % | Stream 10 % | Random 50 % | Random 10 % |
|---|---|---|---|---|
| DDR5 RDIMM x4 (2R, 64 GB) | 32.5 (27.8–37.6) | 179 (151–209) | 53.7 (45.6–62.5) | 184 (156–215) |
| DDR5 RDIMM x8 (2R, 32 GB) | 21.9 (19.2–25.1) | 107 (92–124) | 33.7 (29.3–38.9) | 109 (94–127) |
| LPDDR5X on package (4 GB/ch) | 4.6 (4.0–5.3) | 9.6 (7.5–11.7) | 6.4 (5.4–7.4) | 10.8 (8.6–13.2) |
| LPDDR5X SOCAMM/LPCAMM2 (16 GB/ch) | 6.5 (5.4–7.5) | 26 (19–34) | 9.9 (8.0–11.9) | 28 (20–36) |
| GDDR6 device + PHY `[estimate-heavy]` | 11.4 (10.2–12.5) | 28 (24–32) | 15.3 (14.0–16.7) | 30 (26–34) |
| GDDR7 device + PHY `[estimate-heavy]` | 9.7 (8.6–11.0) | 22 (19–27) | 12.8 (11.6–14.4) | 24 (21–29) |
| HBM2 stack + PHY | 4.5 (4.3–4.9) | 8.0 (7.0–10.8) | 6.8 (6.5–7.4) | 9.9 (8.9–12.6) |
| HBM3E stack + PHY (H200-anchored) | 7.1 (6.8–7.4) | 17.4 (16.8–18.5) | 11.1 (10.7–11.4) | 20.2 (19.6–21.3) |
| CXL Type-3, bottom-up | 86 (75–99) | 651 (557–766) | 154 (133–179) | 656 (561–772) |
| CXL Type-3, vendor module power + host link end | 117 (112–122) | not modelled* | not modelled* | not modelled* |

\*The vendor figure is one "typical" power at 36 GB/s. No load curve is published, so the 10 % and 50 % rows in
results.md (power held constant) are not meaningful.

**Separation test** (paired MC ratio, p10–p50–p90; outer-corner check):
- DDR5 x8 against LPDDR5X on package: 4.4–4.8–5.2 (stream 100 %), 9.8–11.3–13.4 (stream 10 %), 4.9–5.3–5.8
  (random 50 %). P(ratio ≥ 2) = 1.00 at every load. Corners: DDR5 lo 13.2 > LPDDR5X hi 7.0.
- DDR5 x8 against SOCAMM (capacity-fair): 3.1–3.4–3.8 (stream 100 %), 3.3–4.1–5.4 (10 %). Corners separate:
  13.2 > 10.6, 20.0 > 17.5, 62.3 > 52.9. The worst independent-corner ratio is 1.25×.
- DDR5 x8 against HBM3E: 2.7–3.1–3.5 (stream 100 %). GDDR7 against LPDDR5X: 1.8–2.1–2.5, but the corners overlap
  (6.5 < 7.0).
- CXL bottom-up against DDR5 x4: 2.4–2.7–3.0.

## Where the energy goes (the two claims the video needs)
**"Most of HBM's energy is spent inside the stack."** Holds. HBM3E, streaming at 100 %, at the rails (regulator loss
excluded): activation, bank-to-base-die data movement and standby take **81 %** (74–88 % over the corners). Adding
the DRAM's own I/O drivers makes it 90 % (87–92 %). The hop to the GPU (DRAM I/O 0.3–0.8 plus host PHY 0.5–0.8) is
**~1.2 pJ/bit of ~6.3** (0.8–1.6). For random 64 B access the inside share rises to 88 % (85–91 %). HBM2 gives 74 %
(69–81 %), or 87 % with the drivers, matching the published 0.3 of 3.9 pJ/bit for the interposer hop (S-XC-01). The
HBM3E split comes from the model on top of the measurement. The robust part is the hop's small size: a published PHY
figure plus a bounded DRAM I/O term. The robust part is not the exact interior split.

**"LPDDR spends the private wire on energy."** Holds, and it is the largest piece of the gap. Streaming at 100 %, the
wire-related energy (DRAM I/O rail + termination + host PHY + RCD) is **1.4 pJ/bit** for LPDDR5X on package (0.8–2.1)
against **12.2** for a DDR5 x8 RDIMM (7.7–17.9). The I/O part alone is 0.36 against 7.5 pJ/bit. Of the 17.2 pJ/bit gap
between them, the DRAM I/O rail and termination are 42 %, core standby 20 %, the RCD 13 %, the host PHY 9 %,
regulator loss 12 %, and the core read 5 %. Mechanisms, all from the datasheets:
- Termination per lane is V²/(RON+RTT). That is 1.1² / 82 Ω = 14.8 mW for a DDR5 0 against 0.5² / 88 Ω = 2.8 mW for
  an LPDDR5X 1. Per bit at 6400 against 9600 MT/s, that is ~1.0 against ~0.12 pJ.
- I/O-rail standby: DDR5 IDDQ3N is 72 mA × 1.1 V ≈ **80 mW per chip** (maximum), paid while idle. LPDDR5X IDD3NQ is
  0.6 mA × 0.5 V = **0.3 mW** per channel (S-DDR-01, S-LP-06). The datasheet does not itemise the DDR5 figure
  (receivers, equalisers, I/O clocking).
- Core standby also differs: IDD2N 49 mA at 1.1 V per DDR5 chip, against 28 mA at 1.05 V per LPDDR5X channel. The
  LPDDR power-down current is 2.3 mA against 47 mA for DDR5 IDD2P, so LPDDR's idle dies nearly switch off.

**Utilization.** Background and refresh are paid per second. At 10 % load, energy per bit rises about 2× for LPDDR5X
on package and HBM2, 2.5× for HBM3E, 4× for a SOCAMM with 16 GB per channel, and 5× for a DDR5 RDIMM. At low load the
capacity attached per channel, more than the interface, sets the energy.

**CXL.** The expander's DRAM can deliver 89.6 GB/s, but the x8 link carries 36 GB/s. So the DRAM background is spread
over less than half its bandwidth, and the controller and a second PHY are added. That gives ~86 pJ/bit bottom-up
(75–99), against 94–108 pJ/bit from the vendor's 27–31 W module figure. Read the bottom-up band as a lower estimate:
the controller power is a guess.

## What goes on screen (proposed)
- **Scene 3.4 / 6.3 bar chart, one scope, streaming at full load:** DDR5 RDIMM ≈ 22 (x8) to 32 (x4) pJ/bit;
  LPDDR5X ≈ 4.6 on package, 6.5 on SOCAMM; HBM3E ≈ 7 (measured on H200 + published PHY); CXL expander ≈ 90–120. Label:
  "energy per delivered bit: DRAM + I/O + module chips + host PHY + regulator loss; reads; model from datasheet
  currents [model]". Show the reference scope in the title. GDDR bars only with "estimate" on them, or omit.
- **Scene 3.4:** "LPDDR spends the wire on energy": termination 14.8 mW against 2.8 mW per lane, and I/O-rail standby
  80 mW against 0.3 mW (datasheet arithmetic). Speech: "the DDR5 chip's I/O burns about eighty milliwatts doing
  nothing; the LPDDR5X channel, a third of a milliwatt".
- **Scene 4.4:** the hop is ~1.2 of ~6–7 pJ/bit. More than 80 % of an HBM3E bit's energy is spent before it leaves the
  stack. Keep the HBM2 published split (1.21 + 2.24 + 0.3) as the primary visual; HBM3E is the "still true today"
  line, with the caveat that its split is modelled.
- Optional (Act 6): "at 10 % load the same bit costs 2–5× more"; standby dominates.
- Speech rounds: "about twenty", "about five", "about seven", "about a hundred".

## Caveats (must travel with the numbers)
1. Datasheet IDD values are worst-case maxima. The typical/maximum factor 0.5–1.0 rests on one Micron comparison
   (S-LP-08), and it is the largest single uncertainty for DDR5 and LPDDR5X.
2. Host PHY energy for DDR5, LPDDR5X and GDDR is an **estimate**: no public figure was found. Only HBM3E has one (GUC).
3. RCD power and regulator efficiency are estimates. TI and Renesas pages give no power or efficiency curve.
4. DDR5 activation energy is poorly constrained, because the table's IDD3N (all banks open) exceeds IDD0 and the
   classic formula goes negative. The bank-wise form with ρ ≤ 0.05 is used. Activation matters only for the random
   pattern.
5. GDDR6/7: no IDD table. GDDR6 7.5 pJ/bit is a search snippet (S-XC-07); GDDR7 is an estimate.
6. The HBM3E split is calibrated to the measurement. If nvidia-smi's "memory power" already includes regulator loss or
   the PHY, the HBM3E bar is up to ~20 % high.
7. Reads only. Writes, DQS lanes and the command bus (beyond the RCD) are not modelled, nor is host controller logic
   (excluded for every family).
8. 32 Gb dies are modelled with 16 Gb currents (no public 32 Gb table).

## Open items
- A public DDR5 or LPDDR5X host PHY power figure (ISSCC or vendor brief) would replace the largest estimate.
- A public RCD datasheet with power and a DDR5 PMIC efficiency curve.
- A GDDR6 or GDDR7 datasheet with IDD values (would turn GDDR from SOFTEN into IN).
- Whether NVIDIA's Grace "16 W" includes the CPU-side PHY.

## New sources (S-ST04-nn; all fetched 2026-12-15, public, no login)
- **S-ST04-01** Micron 16Gb DDR5 die rev D datasheet, Rev. F 04/2024 (the S-DDR-01 document; full text and page
  renders), https://mm.digikey.com/Volume0/opasdata/d220001/medias/docus/7969/16gb-ddr5-sdram-dierevd.pdf. Table 8,
  DDR5-6400 (5600), mA: "IDD0 53 (53)", "IPP0 9", "IDDQ0 71", "IDD2N 49", "IPP2N 7", "IDDQ2N 75 (73)", "IDD2P 47",
  "IPP2P 7", "IDDQ2P 58", "IDD3N 92 (91)", "IPP3N 8", "IDDQ3N 72 (70)", "IDD4R x4 208 (191), x8 238 (218)", "IPP4R x4 9,
  x8 10", "IDDQ4R x4 180 (161), x8 246 (218)", "IDD5B 377", "IPP5B 33", "IDDQ5B 77 (76)". Header: "Maximum values for
  IDD currents considering worst-case conditions of process, temperature, and voltage." `[vendor spec]`
- **S-ST04-02** DRAMPower 5 source, `src/DRAMPower/DRAMPower/standards/ddr5/core_calculation_DDR5.cpp`,
  github.com/tukl-msd/DRAMPower, commit 1e92c59 (local read-only copy in ~/decode-chassis/ext/DRAMPower). Equations:
  `I_rho = rho*(I_B - IXX2N) + IXX2N`, `I_theta = (IXX_0*(t_RP + t_RAS) - IBeta*t_RP)/t_RAS`,
  `I_1 = (1/B)*(I_B + (B-1)*I_rho)`, `E_act = VDD*(I_theta - I_1)*t_RAS`, `E_pre = VDD*(IBeta - IDD2_N)*t_RP`,
  `E_RD = VDD*(IDD4_R - I_B)*(BL/DR)*t_CK`, `E_ref_ab = (1/B)*VDD*(IDD5B - I_B)*tRFC` (per bank, summed over B). `[paper/tool]`
- **S-ST04-03** TI TPS53830 datasheet SLUSEO3 (Sept 2021, product preview), https://www.ti.com/lit/ds/symlink/tps53830.pdf:
  "Integrated Step-Down Digital Converter for DDR5 On-DIMM Power Supply"; "3 Outputs to supply VDD (1.1V), VDDQ
  (1.1V) and VPP (1.8V)"; "Wide input voltage: 4.5 V to 15 V"; "12 A for VDD". No efficiency data. `[vendor spec]`
- **S-ST04-04** Renesas RG5R256 product page (Gen 2 DDR5 RCD), https://www.renesas.com/en/products/rg5r256: "contains
  two separate channels with some common logic such as clocking"; "Each channel has a 7-bit double data rate CA bus
  input ... produces two copies of 14-bit single data rate CA bus outputs"; "common clock input and PLL"; "DDR5 server
  speeds up to 5600 MT/s"; "Input Voltage Range (V) 1.06 - 1.16". No power figure (short-form datasheet checked too).
  `[vendor spec]`
- **S-ST04-05** Micron Y52Q LPDDR5X datasheet Rev. G 05/2025 (the S-LP-06 document), Table 16, one x16 channel of a
  2-channel die, 9600 (8533) Mb/s, mA: IDD0 VDD1 3.5 / VDD2H 40 / VDD2L 0.2 / VDDQ 0.6; IDD2P 1.4 / 2.3 / 0.2 / 0.6;
  IDD2N 1.3 / 28 / 0.2 / 0.6; IDD3N 2.7 / 35 / 0.2 / 0.6; IDD4R 17 (16) / 416 (382) / 0.2 / 121.5 (121); IDD5 14 / 124
  / 0.2 / 0.6; note 4 "IDD4RQ value is reference only. Typical value. Output load = 5pF; RON = 40 ohms"; Table 5 "tRFCab
  210 ns". `[vendor spec]`
- **S-ST04-06** Olgun et al., arXiv 2610.14244 (the S-XC-04 document), added quotes: footnote 15 "The trace activates
  a random row, issues four reads to consecutive columns in that row, and precharges the bank, cycling through all 16
  banks"; "Because no public HBM3E IDD values exist, we configure Ayna by extrapolating our empirically-characterized
  HBM2 IDD values"; "The difference between the activate–precharge current (IDD0) and the standby current (IDD2N/3N)
  grows with data rate (from 30.5 to 40.8 mA per pseudo-channel as data rate increases from 4.8 Gbps/pin to 8.0
  Gbps/pin)"; Fig. 22 (right): H200 measured idle + refresh HBM3E power ≈ 38–39 W, error bar ≈ 35–45 W (**read from
  the figure**, no number in the text). `[paper]`
- **S-ST04-07** O'Connor et al. (the S-XC-01 document), added quotes: Table 2 "tRC=45, tRCD=16, tRP=16, tRAS=29";
  "we assume a conservative design similar to high-speed GDDR5 1.2V terminated pseudo-open drain logic (PODL)".
  `[paper]`
- **S-ST04-08** Ramulator 2.1 presets (JEDEC values as encoded), `python/ramulator/dram/lpddr5.py` LPDDR5_6400 "nRAS":
  34, "nRC": 49 at tCK 1250 ps; `ddr5.py` DDR5_6400AN "nRAS": 103 at 312 ps; tRFC1 "295" / "410" ns for 16 / 32 Gb;
  tREFI 3,900 ns (DDR5), 3,906 ns (LPDDR5). `[JEDEC via tool]`
- Used without new quotes: S02 study `[sim]` (one access per row delivers ≤ ~50 % of peak); S-GD-06 (TN-ED-03 13.5 mA
  per low line, used to check the termination formula); S-XC-05, S-XC-06, S-XC-07, S-LP-08, S-DDR-34, S-DDR-36,
  S-BX-09, S-BX-21.
