# Simulators and models

| Tool | Where | Version | Standards / scope | Validation status |
|---|---|---|---|---|
| Ramulator 2.1 (CMU-SAFARI) | Cashew `~/memory-video/ext/ramulator2` (build: `sims/cashew/build_ramulator.sbatch`), venv `~/memory-video/venv` | commit 38c51d4 (2026-06-27, "Added GDDR7 and LPDDR6") | DDR3/4/5 (+RFM, VRR), GDDR6, GDDR7, LPDDR5, LPDDR6, HBM1–4 | decode chassis: Ramulator 2 (older commit) within 1.6 % of measured DDR5-6400 read BW (EPYC 9575F / Xeon 6761P, 8 ch), 15.3 % low on mixed R/W. Re-validate this commit. |
| DRAMPower | Mac `~/decode-chassis/ext/DRAMPower` (read-only) | see decode chassis | DDR4/5, LPDDR4/5, HBM2 core energy from IDD | not yet validated here |
| CACTI 7 | Mac `~/decode-chassis/ext/cacti7` (read-only) | — | SRAM/DRAM array energy, latency | area 46–64 % high: never quote CACTI area |

The Mac copy of Ramulator in `~/decode-chassis/ext/ramulator2` holds only a Linux aarch64 `libramulator.so` (built in a
container); run simulations on Cashew.

Ramulator 2.1 presets at 38c51d4 (org / timing): DDR5 8–32 Gb x4/x8/x16, 3200–6400 (AN/BN/C); LPDDR5 8/16 Gb x16,
6400; LPDDR6 16 Gb x12, 10667 BL24; GDDR6 8–32 Gb x8/x16, 14000; GDDR7 16–64 Gb x8, 28000 PAM3; HBM3 4–32 Gb 8/16-hi,
6400; HBM4 32 Gb 4/8/16-hi, 8000 and 16000. Faster bins need timing overrides from datasheets.

## Preset timing check (2026-12-15, against public datasheet/JEDEC-summary values in `docs/sources/`)
| Preset | tCK | tRCD | tRC | Verdict |
|---|---|---|---|---|
| DDR5_6400AN | 0.312 ns | 46 → 14.4 ns | 149 → 46.5 ns | consistent with the DDR5-6400AN bin (46-46-46); DDR notes give tRCD 16 ns for the common 52-52-52 B bin: say which bin is simulated |
| LPDDR5_6400 | 1.25 ns (CK, 4:1 WCK) | 15 → 18.8 ns | 49 → 61 ns | consistent with JESD209-5B (tRCD 18 ns, tRPab 21 ns) |
| LPDDR6_10667_BL24 | 0.375 ns | 48 → 18 ns | — | read-side tRCD plausible; derived nRP 107 (40 ns) looks long: check before using precharge-bound results |
| GDDR7_28000_PAM3 | 0.571 ns | 30 → 17 ns | 90 → 51 ns | **the preset itself says "CI/smoke/regression only, not a vendor timing table"**: do not quote GDDR7 absolute latency; bandwidth-efficiency trends only, with the caveat |
| HBM3_6400Mbps | 0.625 ns | 31 → 19.4 ns | 72 → 45 ns | plausible for HBM3; no public vendor table to check against yet |
| HBM4_8000Mbps | 0.5 ns | 39 → 19.5 ns | 90 → 45 ns | same ns as HBM3 (array unchanged), plausible; 16000 preset is the 8000 one scaled ×2 in cycles |

S01 update (2026-12-15, `docs/studies/s01_array.md`, `results/s01_array/preset_vs_source.csv`): DDR4-3200AA matches the
Micron datasheet exactly; LPDDR5 row timings match the LPDDR4X datasheet within CK rounding and LPDDR5 8 Gb tRFC
matches the LPDDR5X datasheet. **Wrong in the DDR5 preset:** tFAW resolves to 20 ns (64 nCK at 6400) against 32 nCK
(10 ns) in the datasheet tables, and tRRD_S falls back to 5 ns against 8 nCK: override `nFAW=32`, `nRRDS=8` (x4/x8) in
activation-bound runs. DDR4 16 Gb tRFC 550 vs 350 ns (conflict). GDDR7 preset = GDDR6 1.25 V numbers (placeholder).
LPDDR6 tRP 40 ns = tACU 22 + 18 ns with tRAS 20 ns (tRC 63 ns as LPDDR5); its random-access latency (79 ns) must
not be quoted. Unloaded latency in the simulator is within +3 to +11 % of (nRP+nRCD+nCL)·tCK for all standards.

## Study models (2026-12-15)
| Study | Tool | Rerun |
|---|---|---|
| S01 array timings | datasheet table + Ramulator presets | `sims/s01_array/README.md` |
| S02 efficiency | Ramulator 2.1 sweep on Cashew (DDR5 rerun with S01 timing fix: nRRDS 8, nFAW 32 nCK) | `sbatch sims/s02_sweep.sbatch`, then `python3 sims/s02_efficiency/analyze.py` |
| S04 energy | own IDD-based model (TN-41-01 / DRAMPower equations) + published breakdowns | `python3 sims/s04_energy/energy_model.py` |
| S05 measuring stick | own model, validated on 43 llama.cpp measurements | `python3 sims/s05_stick/stick.py` |
| S06 map | table from `data/memory_types.yaml` | `python3 sims/s06_map/map.py` |
