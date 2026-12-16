# S01 array timings: how to rerun

Study write-up: `docs/studies/s01_array.md`. Sourced values: `data/s01_array_timings.csv`.

1. Preset dump (Mac, read-only use of the Ramulator 2.1 Python presets, commit 38c51d4; the Mac copy in
   `~/decode-chassis/ext/ramulator2` is the same commit as Cashew):
   `python3 -B -I sims/s01_array/extract_presets.py > results/s01_array/presets_ns.csv`
   (`-B` so no bytecode is written into the decode-chassis tree).
2. Tables: `python3 -B sims/s01_array/build_table.py` writes `data/s01_array_timings.csv`,
   `results/s01_array/core_timings_chart.csv` (one row per family, chart-ready) and
   `results/s01_array/preset_vs_source.csv` (deviation, FLAG when > 10 %). Source values live in the `SOURCE` list
   of that script, each with tag and source id.
3. Simulator unloaded latency vs formula (Cashew): copy `unloaded_latency.sbatch` to `~/memory-video/sims/` on
   Cashew and `sbatch` it (~10 min on 4 CPUs); copy `~/memory-video/results/s01_array_unloaded.txt` back to
   `results/s01_array/unloaded_latency.txt`.
