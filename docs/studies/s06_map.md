# S06: the map (capacity and bandwidth per attach point)

**Verdict: IN for GB and GB/s; price part DROPPED 2026-12-16** (no same-date public $/GB for GDDR7, LPDDR5X, HBM; prices moved 3–4× within a year; wafer area per GB is the cost unit — Decisions 2026-12-16) (preregistered: prices only if verified in full text; the
notes' late-2026 prices are partly search snippets and the web-search budget was exhausted on 2026-12-15).

## Finding: one number sorts the families, "seconds to read all of it once"
Per processor, capacity ÷ bandwidth falls into separate bands by family `[model]` (from the sourced table):
accelerators with HBM and graphics cards with GDDR read their whole memory in **0.02–0.05 s**; machines with LPDDR
on the package or on SOCAMM in **0.2–1.5 s**; a DDR5 or MRDIMM server socket at full capacity in **2.5–10 s**; a CXL add-in card
(52 GB/s for 2–4 TB) in **40–80 s**. Each family sits on its own diagonal of the map. This gives Act 6 its closing
chart and connects to the measuring stick (S05: reading 70 GB once is the time per token). Proposed for scene 6.3:
the map with diagonal lines labelled "0.01 s, 0.1 s, 1 s, 10 s to read everything once".

Per attach point (one module, device or stack) the families are distinct too, except that CXL modules sit on top of
DDR5 modules in GB/s (by design: a CXL expander puts DDR5 behind a link of similar bandwidth).

## Per processor
| System | GB (max) | GB/s | Seconds to read all once | Tags and sources |
|---|---|---|---|---|
| Laptop SoC, on-package LPDDR5X (M4 Max) | 128 | 546 | 0.23 | vendor spec S-LP-28; vendor spec S-LP-28 |
| Desktop/workstation SoC, LPDDR5X 512-bit (M3 Ultra) | 512 | 819 | 0.63 | press S-LP-30; vendor spec S-LP-29 |
| PC APU, LPDDR5X 256-bit (Strix Halo) | 128 | 256 | 0.50 | vendor spec S-LP-31; vendor spec S-LP-31 |
| Server CPU, LPDDR5X (Grace) | 480 | 384 at 480 GB (512 at 120/240 GB) | 1.25 (corrected 2026-12-16, script draft 7, accuracy r6 n8: S-LP-22 "Up to 384 GB/s for 480GB"; the first pass paired 480 GB with the 120/240 GB figure, 512 GB/s = 0.94 s) | vendor spec S-LP-22; vendor spec S-LP-22 |
| Server CPU, SOCAMM2 (Vera) | 1536 | 1229 (≤ 768 GB); 1,000 at 1–1.5 TB | 1.5 (corrected 2026-12-16: S-LP-20 "Up to 1 TB/s (1 TB, 1.5 TB LPDDR5X)"; the first pass paired 1.5 TB with 1.2 TB/s) | vendor spec S-LP-20; vendor spec S-LP-20 |
| Server socket, 12 ch DDR5 (EPYC 9005) | 6144 | 614 | 10.01 | vendor spec S-DDR-20; vendor spec S-DDR-23 |
| Server socket, 16 ch MRDIMM (EPYC 9006) | 4096 | 1638.4 | 2.50 | vendor spec S-DDR-22; vendor spec S-DDR-21 |
| Server socket, Xeon 6 | 4096 | 844.8 | 4.85 | vendor spec S-DDR-22; vendor spec S-DDR-24 |
| Console, GDDR6 (PS5) | 16 | 448 | 0.04 | press S-GD-32; press S-GD-32 |
| Graphics card, GDDR7 (RTX 5090) | 32 | 1792 | 0.02 | vendor spec S-GD-09; vendor spec S-GD-11 |
| Workstation card, GDDR7 clamshell (RTX PRO 6000) | 96 | 1792 | 0.05 | vendor spec S-GD-10; vendor spec S-GD-12 |
| Accelerator, HBM3 (H100) | 80 | 3350 | 0.02 | vendor spec S-HBM-23; vendor spec S-HBM-22 |
| Accelerator, HBM3E (B300) | 288 | 8000 | 0.04 | vendor spec S-HBM-23; vendor spec S-HBM-23 |
| Accelerator, HBM4 (MI455X, announced) | 432 | 23300 | 0.02 | press S-HBM-25; press S-HBM-25 |

## Per attach point
| Attach | GB | GB/s | Tags and sources | Status | Note |
|---|---|---|---|---|---|
| DDR5 RDIMM | 16–256 | 38.4–73.6 | model S-DDR-20; press S-DDR-35 | shipping | one module, 4800-9200 MT/s |
| DDR5 3DS RDIMM | 128–512 | 38.4–73.6 | model S-DDR-20; press S-DDR-36 | shipping | bandwidth as RDIMM |
| DDR5 MRDIMM (12800) | 32–256 | 102.4–102.4 | vendor spec S-DDR-20; vendor spec S-DDR-33 | sampling/shipping | capacity range of gen 1 modules |
| DDR5 UDIMM/SODIMM | 8–128 | 38.4–51.2 | model S-DDR-30; press S-DDR-39 | shipping | client capacity range taken from CAMM2 row (8-128 GB) |
| LPCAMM2 | 16–96 | 120–153.6 | estimate S-LP-08; vendor spec S-LP-08 | shipping | 128-bit LPDDR5X module |
| SOCAMM2 | 192–256 | 153.6–153.6 | vendor spec S-LP-18; press S-LP-17 | shipping | 128-bit LPDDR5X server module |
| GDDR6 device | 1–2 | 56–80 | model S-GD-06; vendor spec S-GD-06 | shipping | x32 device |
| GDDR7 device | 2–3 | 112–192 | JEDEC S-GD-01; vendor spec S-GD-21 | shipping | x32 device |
| HBM3E stack | 24–36 | 1180–1280 | vendor spec S-HBM-27; press S-HBM-31 | shipping | 1024-bit stack |
| HBM4 stack | 24–64 | 2048–3300 | JEDEC S-HBM-01; JEDEC S-HBM-01 | shipping (2026) | 2048-bit stack |
| CXL E3.S expander | 96–256 | 36–72 | vendor spec S-BX-11; vendor spec S-BX-11 | shipping | x8 PCIe 5 link |
| CXL add-in card | 2048–4096 | 52–52 | paper S-BX-02; vendor spec S-BX-12 | shipping | card with DIMM slots |
| High Bandwidth Flash stack | 512–512 | 1600–1600 | vendor spec S-BX-203; vendor spec S-BX-203 | planned (samples 2027) | vendor target |

Method: `sims/s06_map/map.py` reads `data/memory_types.yaml` (merge of 2026-12-15); draft chart
`results/s06_map/map_draft.png` (the video draws its own). Caveats: server sockets are shown at maximum supported
capacity (EPYC 9005: 6 TB with 2 DIMMs per channel at reduced speed; check the DPC condition before use); MI455X is
announced, not shipping; HBF is a vendor target (planned, samples 2027).

## Open items
- `results/s06_map/systems.csv` is the generated first pass and still pairs Grace 480 GB with 512 GB/s (0.94 s) and
  Vera 1,536 GB with 1,229 GB/s (1.25 s); the table above carries the corrections (2026-12-16). Rerun `map.py` with the
  corrected pairs before the chart is drawn from the CSV.
- Prices ($/GB and $/(GB/s), two dates): verify the crosscut price sources in full text, then add.
- Server socket capacity at the bandwidth shown (1 DPC) vs maximum (2 DPC): use the 1 DPC pair on screen.
