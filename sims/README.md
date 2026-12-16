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
