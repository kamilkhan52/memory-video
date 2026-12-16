# Simulators and models

| Tool | Where | Version | Standards / scope | Validation status |
|---|---|---|---|---|
| Ramulator 2.1 (CMU-SAFARI) | Cashew `~/memory-video/ext/ramulator2` (build: `sims/cashew/build_ramulator.sbatch`), venv `~/memory-video/venv` | commit 38c51d4 (2026-06-27, "Added GDDR7 and LPDDR6") | DDR3/4/5 (+RFM, VRR), GDDR6, GDDR7, LPDDR5, LPDDR6, HBM1–4 | decode chassis: Ramulator 2 (older commit) within 1.6 % of measured DDR5-6400 read BW (EPYC 9575F / Xeon 6761P, 8 ch), 15.3 % low on mixed R/W. Re-validate this commit. |
| DRAMPower | Mac `~/decode-chassis/ext/DRAMPower` (read-only) | see decode chassis | DDR4/5, LPDDR4/5, HBM2 core energy from IDD | not yet validated here |
| CACTI 7 | Mac `~/decode-chassis/ext/cacti7` (read-only) | — | SRAM/DRAM array energy, latency | area 46–64 % high: never quote CACTI area |

The Mac copy of Ramulator in `~/decode-chassis/ext/ramulator2` holds only a Linux aarch64 `libramulator.so` (built in a
container); run simulations on Cashew.
