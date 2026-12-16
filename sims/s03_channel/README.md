# S03 channel sketch (`s03_channel`)

Own Python model (numpy + matplotlib only, system `python3`) of single-ended memory read channels: lossy PCB/package
lines (skin effect, causal Djordjevic-Sarkar dielectric), connector segments, via and pad capacitance, open stubs,
ODT/driver resistances, R/C-per-mm interposer wires; node-admittance solve over 0-80 GHz, inverse FFT to the pulse
response, worst-case eye by peak-distortion analysis (PDA) in a receiver-mask window, optional ideal DFE; PRBS eye for
pictures. Study note: `docs/studies/s03_channel.md`. Results: `results/s03_channel/`.

| File | What |
|---|---|
| `channel.py` | line models, `Net` nodal solver, pulse/step response, cursors, PDA eye, PRBS eye |
| `params.py` | every input with nominal, bracket, tag and source/reasoning (fixed before the first run) |
| `topologies.py` | DDR read channel (n slots, RDIMM 2 loads or buffered 1 load), GDDR point-to-point, HBM interposer wire |
| `evalch.py` | eye opening at a rate; S-DDR-32 margin = (opening - mask) / 2, worst DIMM |
| `band_ddr4.py` | DDR4 validation over the brackets (fixed ODT and ODT chosen per population) -> `ddr4_band.csv` |
| `analyze_ddr4.py` | scores the band against 159/103/56 mV -> `ddr4_validation.json` |
| `ddr5_derate.py` | DDR5 1DPC/2DPC curves and the derating rule -> `ddr5_derate.csv` |
| `joint.py` | DDR4-passing board sets re-run on 2133 MT/s and on the DDR5 derating -> `joint.csv` |
| `sweep.py` | five topologies, eye vs data rate, bands -> `eye_vs_rate.csv`, `speed_limits.csv` |
| `plots.py` | figures and the illustrative pulse CSV |

Rerun (Mac, about 1 h CPU in total, 4 workers, niced):

```
cd sims/s03_channel
export VECLIB_MAXIMUM_THREADS=1
nice -n 10 python3 band_ddr4.py 400 4      # ~9 min wall
python3 analyze_ddr4.py
nice -n 10 python3 ddr5_derate.py 60 4     # ~8 min
nice -n 10 python3 joint.py 4              # ~28 min
nice -n 10 python3 sweep.py 40 4           # ~5 min
python3 plots.py
```

Sanity checks built in: a matched 50-ohm, 100-mm line gives 0.5 V/V at DC, 667 ps delay (Dk 4) and 0.5 dB/0.87 dB
loss at 1 GHz (Df 0 / 0.02); an open line charges to the source voltage.
