# S03. Loads against speed: a channel sketch

Study written 2026-12-15. Preregistration: `docs/story.md` §5 S03 (binding). Code: `sims/s03_channel/` (README there:
how to rerun, about 1 h CPU on the Mac, 4 niced workers). Outputs: `results/s03_channel/`.

**Verdict: DROP** (as the preregistration defines it). The model cannot reproduce the measured DDR4 margin trend with
its a-priori parameter set, it reproduces it only for a minority of parameter sets chosen inside the brackets, and
those sets fail the independent LRDIMM check from the same paper. It also derates DDR5 2DPC too far with the
nominal set (about 4,000–4,200 MT/s against 5,200). Scene 2.2 therefore shows the **measured** margins and a schematic
echo, as the preregistration planned. No model millivolt value or modelled speed limit goes on screen.

## Question (as preregistered)
Does a simple transmission-line model reproduce the ordering and rough size of the speed limits of five topologies
(2 DIMMs per channel, 1 DIMM per channel, one buffer load at the module edge, a soldered point-to-point trace, a
millimetre interposer wire)? Validation: with **one** parameter set, reproduce 159 → 103 → 56 mV (S-DDR-32) within
about 25 % at each step, and the 6400 → 5200 MT/s 2DPC derating (S-DDR-27) within one speed step. In the video if
it passes (2.2 animates the model's pulse and eye; 3.1 and 4.2 reuse it). Dropped if it needs per-case tuning.

## What the measurement is (S-DDR-32, re-read in full 2026-12-15)
IDT/Micron white paper, Malech et al. 2016 (PDF from renesas.com, full text, 7 pages). Conditions: 32 GB 2Rx4
RDIMMs and LRDIMMs on 8 Gb DDR4; a 2-socket Intel server, "each with 4 memory channels and 3 DPC"; 2133 and 2400
MT/s; "Receive (DRAM Reads)" and "Transmit (DRAM Writes)". Definition (p. 4): V+ and V− are "a measure of how much
voltage margin is available between the actual Data Eye Signal and the Data Eye Mask"; the mask size is not given.
Full Figure 6 table (V−, V+ in mV):

| Module | DPC | 2133 reads | 2400 reads | 2133 writes | 2400 writes |
|---|---|---|---|---|---|
| RDIMM | 1 | −173 / 164 | −159 / 159 | −156 / 156 | −133 / 133 |
| RDIMM | 2 | −117 / 122 | −103 / 103 | −125 / 125 | −86 / 94 |
| RDIMM | 3 | −66 / 70 | −51 / 56 | −70 / 70 | −47 / 47 |
| LRDIMM | 1 | −173 / 168 | −164 / 159 | −140 / 172 | −140 / 148 |
| LRDIMM | 2 | −108 / 98 | −122 / 117 | −156 / 156 | −140 / 148 |
| LRDIMM | 3 | −84 / 94 | −80 / 84 | −117 / 117 | −101 / 109 |

The validation target is RDIMM, reads, 2400 MT/s, V+: 159 / 103 / 56 mV. The 2133 rows and the LRDIMM rows were
held back as out-of-sample checks.

## Method
- **Model** (`channel.py`, numpy only): lossy lines from Z0, Dk, Df (causal Djordjevic-Sarkar dielectric) and
  skin-effect resistance; connector contacts as short high-impedance lines; via, pad and die capacitance; open stubs
  (empty slots, GDDR via stubs); ODT and driver resistances to AC ground (POD signalling is linear around VDDQ);
  interposer wire from R and C per mm. A node-admittance matrix is solved at 5,243 frequencies to 80 GHz; inverse FFT
  of H(f) times a 1-UI pulse with a Gaussian edge gives the pulse response. Sanity checks: matched 100 mm line 0.5
  V/V at DC, 667 ps delay at Dk 4, 0.5–0.9 dB at 1 GHz; open line charges to the source.
- **Eye**: peak-distortion analysis (worst-case pattern) inside a rectangular receiver mask (0.2 UI for DDR4, the
  DRAM's TdiVW), best sampling point, optional ideal DFE. A PRBS15 eye gave the same DDR4 numbers within 2 mV, so the
  pattern choice does not drive the result.
- **S-DDR-32 margin in the model** = (worst-case inner eye opening − mask height) / 2, reading from the worst DIMM;
  mask height = the DRAM's VdiVW (136 mV at 2133, 130 mV at 2400, S-DDR-03 Table 92), used as a proxy for the host's
  non-public mask `[estimate]`.
- **Topology** (`topologies.py`): host pad → host package → board trace to the nearest slot → slot pitch → 3 slots,
  DIMMs filled from the far end; RDIMM = series resistor, module trace, split to a front and a back DRAM (2 loads);
  buffered = one data-buffer load 2–6 mm from the finger. Read direction (the DRAM drives at 34/48 Ω).
- **ODT, two variants**, both with one parameter set for all populations: *fixed* (the sampled RTT values for 1, 2
  and 3 DPC alike) and *per population* (for each population the JEDEC RTT combination with the best worst-DIMM
  margin, as BIOS training does; a rule, not a fit to the measurements).
- **Bands**: 400 parameter sets uniform inside the brackets (`band_ddr4.py`); the nominal set is sample 0. Nominal
  values and brackets were fixed in `params.py` before the first run and not changed afterwards.

## Inputs (all in `sims/s03_channel/params.py` with tag, bracket and reasoning)
| Input | Nominal [bracket] | Tag, source |
|---|---|---|
| DDR4 DQ pad capacitance CIO | 0.85 [0.55–1.15] pF | `[vendor spec]` S-DDR-03 Table 135 (DDR4-2400/2666: 0.55–1.15 pF) |
| DDR5 DQ pad capacitance CIO | 0.65 [0.45–0.85] pF | `[vendor spec]` S-DDR-04 Table 283 (DDR5-5200/5600: 0.45–0.85 pF) |
| DRAM driver | 34 [34–48] Ω | `[vendor spec]` RZQ/7, RZQ/5 (S-DDR-03 MR1; S-DDR-04 MR5) |
| DRAM ODT options | 34–240 Ω | `[vendor spec]` RZQ/7 … RZQ/1 (S-DDR-03, S-DDR-04) |
| DDR4 Rx mask | 136 / 130 mV, 0.2 UI | `[vendor spec]` S-DDR-03 Table 92 (DRAM mask; host mask proxy `[estimate]`) |
| DDR5 Rx window | 0.235 UI; stressed eye 60–75 mV, 4-tap DFE | `[vendor spec]` S-DDR-04 Tables 201–211 |
| VDDQ | DDR4 1.2 V, DDR5 1.1 V, GDDR6 1.35 V, HBM3 0.4 V swing | S-DDR-03, S-DDR-01, S-GD-06, S-HBM-02 |
| GDDR6 ODT / driver / die pad | 60 or 48 Ω / 40 Ω / 0.5 pF | `[vendor spec]` S-GD-06; `[paper]` S-GD-08 (0.5 pF "at each end", PDA method) |
| Interposer wire | 8 [4–12] Ω/mm, 0.2 [0.15–0.3] pF/mm, 4 [2–6] mm | `[model]` Cu 2 µm wide (S-HBM-35, snippet) × 1–2 µm thick; C and length `[estimate]` |
| Board: Z0, Dk, Df, trace to first slot, slot pitch, via, connector, module trace, series R, branch, host pad, host ODT, edges | see file | `[estimate]` each with reasoning; none of these is in our sources |

New quotes from existing sources (all accessed 2026-12-15, full text): S-DDR-32 Figure 6 full table and the margin
definition (above); S-DDR-03 Table 92 "VIN Rx mask input peak-to-peak VdiVW … 136 … 130 … 120 … 115 … 110 mV", "DQ Rx
input timing window TdiVW … 0.2 … 0.2 … 0.22 … 0.23 … 0.23 UI", Table 135 "CIO 0.55 1.4 0.55 1.15 0.55 1.00 0.55
1.00 pF", Table 38 ODT/VREFDQ settings; S-DDR-04 Table 283 "CIO … 0.45 0.9 0.45 0.85 pF", Table 202 "VRx_DQ … 60
mV", Table 211 "RxEH_Stressed_Eye … 65 … 60 mV", "RxEW … 0.235 UI", "|Tap-2| + |Tap-3| + |Tap-4| < 60mV"; S-GD-08
(Signal Integrity Journal page re-read): "The parasitic capacitive loading at the die pad is assumed to be 0.5pF at
each end of the channel", termination "through 48Ω or 60Ω to a 1.35V VDDQ supply", "peak distortion analysis (PDA)",
16 Gb/s vertical eye 269.65 mV without and 428.16 mV with back-drilling. No new source ids were needed.

## Validation result
**DDR4 RDIMM, reads, 2400 MT/s, margin in mV (measured 159 / 103 / 56)** — `ddr4_validation.json`, `ddr4_validation.png`

| Variant | Nominal set | Error vs measured | Band median (p10–p90) | Sets passing all three within ±25 % |
|---|---|---|---|---|
| ODT fixed | 177 / 65 / 5 | +11 % / −37 % / −91 % | 142 / 48 / −6 (3DPC: −33 to +24) | 3 of 400 (0.75 %) |
| ODT per population | 236 / 116 / 36 | +48 % / +13 % / −36 % | 209 / 116 / 50 (3DPC: 25–67) | 97 of 400 (24 %) |

Step ratios only (absolute level free): measured 0.65 and 0.54; nominal per-population 0.49 and 0.31; band median
0.56 and 0.43; 55 % of sets pass both ratios within ±25 %. The model loses margin with each added DIMM faster than
the hardware did, and over-predicts the single-DIMM margin.

**Out-of-sample checks on the 97 passing sets (same numbers, nothing re-fitted)** — `joint.csv`
- RDIMM at 2133 (measured 164 / 122 / 70): 41 % of them within ±25 % (median 193 / 114 / 52).
- LRDIMM at 2400 (measured 159 / 117 / 84): **0 %** within ±25 %; median 237 / 118 / 51. The model gives the buffered
  module a much larger single-DIMM margin than the RDIMM (the measurement shows the same 159 mV) and no advantage at
  3DPC (median −4 mV; measured +28 mV).
- DDR5 derating (below) with the same board numbers: 19 % within 4800–5600 with a 4-tap host DFE, 79 % without host
  DFE. DDR4 at 2400 + 2133 + DDR5 (no host DFE) together: 32 of 400 sets (8 %).

**DDR5 2DPC derating (rule fixed before running: the 2DPC speed is the highest rate at which 2DPC still has the eye
opening 1DPC has at 6400 MT/s)** — `ddr5_derate.csv`, `ddr5_derate.png`, 60 sets independent of the DDR4 band:
nominal set 3,990 MT/s (ODT fixed), 4,219 MT/s (per population), 3,878 MT/s (1DPC on a 1-slot board); band medians
3,992 and 4,218; within 4,800–5,600: 9/60 and 11/60. Measured platform value 5,200 (S-DDR-27). The result also swings
by about 800 MT/s with the assumed host equalisation (above), which is not public.

**Reading.** No per-case tuning was used, so the preregistration's letter is ambiguous, but its intent is not met:
the a-priori set fails both checks, a passing set exists only as a fit within wide brackets (about 8 % of the space
for all RDIMM checks), and the fitted sets fail the one independent check that tests the mechanism the video is about
(a buffer load instead of two DRAM loads). We therefore do not trust the model's millivolts or speed limits.

Likely reasons, for the record (not tested further): (1) the measured single-DIMM margin is about 160 mV for RDIMM
and LRDIMM at both speeds, so it is set by something the model does not contain (host receiver noise, crosstalk,
supply noise, the margining tool's step); (2) the real board, connector and module geometry and the per-population
ODT/equalisation the BIOS trains are unknown, and the margin trend is very sensitive to them (fixed-ODT band, rank correlation of the
3DPC margin with RTT_NOM −0.67, module trace length +0.49, module series resistor +0.28).

## Results that are robust enough to state (from the measurement, not the model)
These come straight from S-DDR-32 and can go on screen with that source (`[vendor white paper]`, IDT/Micron 2016):
1. Read margin 159 → 103 → 56 mV for 1, 2, 3 RDIMMs at 2400 MT/s (already in the fact sheet).
2. Slowing down buys margin: 3DPC RDIMM reads 70 mV at 2133 against 56 mV at 2400; the paper ran 3DPC RDIMMs at 2133
   for that reason ("IDT chose this 2133 MT/s speed configuration"), and LRDIMMs at 2400 (135 vs 125 GB/s measured).
   This is the derating mechanism in one measured pair and fits the "rate dial stepping down" in 2.2.
3. A buffer does not help a lone DIMM (159 vs 159 mV) but does when slots are shared (3DPC reads 84 vs 56 mV; writes
   109 vs 47 mV): the buffer turns two DRAM loads per module into one load near the connector.

## Five-topology sweep (recorded, not for the video)
`sweep.py`, 40 sets per topology, `eye_vs_rate.csv`, `speed_limits.csv`, `eye_vs_rate.png`. Highest rate with a
worst-case opening ≥ 100 mV, raw channel, median (p10–p90): DDR5 2DPC 4.4 (3.7–5.0) Gb/s; DDR5 1DPC 5.8 (5.3–6.7);
buffered module 1DPC 9.7 (8.1–10.7); buffered 2DPC 5.7 (4.6–6.8); GDDR6-like point-to-point 19 (16–21); HBM-like
interposer wire 9.0 (7.0–15). With the family's DFE: DDR5 2DPC 5.0, 1DPC 9.1, buffered 13, GDDR 21 Gb/s. The
ordering (2DPC < 1DPC < buffered, interposer wire in the high single digits, soldered point-to-point highest) matches
the shipping products (5.2, 6.4–8.0, 8.8, 9.6, 16–20 NRZ), but since the model failed its DDR validation this
agreement is not evidence and is not to be quoted. The video should show the ordering with the real product speeds
(sourced in the family notes), not with this model.

## What goes on screen (scene 2.2) and caveats
- Measured margins 159 / 103 / 56 mV (S-DDR-32), the 2133-vs-2400 pair (70 vs 56 mV, 3DPC), and the platform
  derating 6400 → 5200 (S-DDR-27, snippet: TV). Label the measurement: "DDR4 server, 32 GB RDIMMs, reads, margin to
  the receiver mask (IDT/Micron 2016)".
- The echo is drawn as a schematic (a pulse running down the bus, a reflection at each slot). If the storyboard
  wants a real-looking waveform for the schematic, `pulse_ddr4_dpc.csv` (model, nominal inputs) can supply the
  shape, with no axis numbers and no "simulation" label; it shows the main pulse shrinking as more terminated DIMMs
  share the wire (673 → 438 → 306 mV peak in the model) more than separate echoes, which is the honest picture of what
  the termination does.
- Scenes 3.1 and 4.2 do not use this model; they use the sourced per-pin rates (S-GD-09, S-DDR-01, S-HBM-02/23).
- Do not say "our simulation shows" for anything in 2.2.

## Open items
- If a later round wants the model back: a public DDR4/DDR5 channel with published geometry and a measured or
  simulated eye (for example a JEDEC or DesignCon reference channel) would allow a fair calibration; the host mask
  and host equalisation of the S-DDR-32 platform are not public.
- S-DDR-27 (6400/5200) is a search snippet (TV) and should be checked before it reaches the script.
