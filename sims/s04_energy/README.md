# S04: energy per delivered bit on one scope

Transparent Python model (no build, runs on the Mac in ~2 s): `python3 sims/s04_energy/energy_model.py`
(system python3 with PyYAML and matplotlib). Writes `results/s04_energy/`:

- `results.md`: all tables (per config, pattern and load: corner band, Monte Carlo p10/p90, nominal split),
  intermediate per-device numbers, separation test, validation.
- `energy_table.csv`: one row per config × pattern × load, with nominal components.
- `energy_results.json`: everything, including per-corner components.
- `energy_bands.png`: draft chart (the video draws its own).

Inputs: `inputs.yaml`. Every number has a tag and a source id (family notes `docs/sources/*.md` or `S-ST04-nn` in
`docs/studies/s04_energy.md`). Uncertain inputs have `lo / nom / hi` with lo = lower energy.

## What is counted (the same for every family)
pJ per delivered data bit (ECC bits are overhead), reads:
1. DRAM core: activate + precharge, column read, background on core rails (accessed rank active, other ranks
   in power-down or standby), refresh. IDD method of Micron TN-41-01 in the DRAMPower 5 bank-wise form
   (`~/decode-chassis/ext/DRAMPower/src/DRAMPower/DRAMPower/standards/ddr5/core_calculation_DDR5.cpp`, commit 1e92c59).
2. DRAM I/O: the DRAM's VDDQ rail while bursting (IDDQ4R − IDDQ3N) and in standby, plus the static termination
   current in the channel, V²/(RON+RTT) × UI × share of bits at the current-drawing level.
3. Module or package chips: RCD (RDIMM); CXL controller logic, device-side DDR5 PHY and the SerDes link.
4. Host PHY (published HBM3E figure; estimates for DDR5, LPDDR5X and GDDR).
5. Regulator loss, the same efficiency band for all families (PMIC on the DDR5 module, board VRs elsewhere).
Not counted: host memory-controller logic (for every family), writes, DQS/strobe lanes, command/address bus energy
(except via the RCD).

## Bands
- Corner band: all inputs at lo, all at hi (every term is monotonic in its inputs). This is the outer bound.
- Monte Carlo band: 4,000 independent triangular draws (mode = nom) within each bracket, seed 4; p10–p90.
  The same draws are used for every config, so ratios between configs are paired.

## Configs
DDR5-6400 RDIMM channel 2R x4 (64 GB) and 2R x8 (32 GB), 16 Gb rev D currents; LPDDR5X-9600 x16 channel on package
(4 GB per channel) and on a SOCAMM/LPCAMM2 module (16 GB per channel); GDDR6 16 Gb/s and GDDR7 28 Gb/s device
(published device figures, no public IDD table); HBM2 stack (O'Connor et al. breakdown); HBM3E stack at the H200
operating point (bottom-up, and anchored to the 248 W measurement); CXL Type-3 (two DDR5-5600 channels behind a
controller and an x8 link, bottom-up; and the vendor module power).

Loads: streaming at 100 % and 10 % of peak; random (one row opened per 64 B) at 50 % (the S02 best case for one
access per row) and 10 %.

## Validation (binding, see the study note)
Grace LPDDR5X 16 W at 500 GB/s; LPCAMM2 4 pJ/bit; HBM3E 6.9 pJ/bit at 94 % on H200; 128 GB RDIMM 10–11 W.
