#!/usr/bin/env python3
"""S01: build the sourced core-timing table, the preset comparison and the chart CSV.

Run (from repo root):  python3 -B sims/s01_array/build_table.py
Inputs : the SOURCE rows below (each value with tag + source id; quotes in docs/studies/s01_array.md),
         results/s01_array/presets_ns.csv (from extract_presets.py, Ramulator 2.1 @ 38c51d4).
Outputs: data/s01_array_timings.csv            long format, one row per value, tag + source
         results/s01_array/core_timings_chart.csv  one row per family, chart-ready
         results/s01_array/preset_vs_source.csv   preset vs source, deviation, flag (>10 %)
"""
import csv, os

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))

V, P, S, M, E, PR = "[vendor spec]", "[paper]", "[sim preset]", "[model]", "[estimate]", "[press]"

# family, label, param, value, unit, tag, source, note
SOURCE = [
 # ---- DDR4-3200, Micron 16Gb MT40A (S-DDR-03), bin -062E 22-22-22, x8 ----
 ("DDR4", "DDR4-3200 22-22-22 (x8)", "tCK", 0.625, "ns", V, "S-DDR-03", ""),
 ("DDR4", "DDR4-3200 22-22-22 (x8)", "tCL", 13.75, "ns", V, "S-DDR-03", "tAA"),
 ("DDR4", "DDR4-3200 22-22-22 (x8)", "tRCD", 13.75, "ns", V, "S-DDR-03", ""),
 ("DDR4", "DDR4-3200 22-22-22 (x8)", "tRP", 13.75, "ns", V, "S-DDR-03", ""),
 ("DDR4", "DDR4-3200 22-22-22 (x8)", "tRAS", 32.0, "ns", V, "S-DDR-03", "Table 158"),
 ("DDR4", "DDR4-3200 22-22-22 (x8)", "tRC", 45.75, "ns", M, "S-DDR-03", "tRC = tRAS + tRP (Table 158)"),
 ("DDR4", "DDR4-3200 22-22-22 (x8)", "tCCD_S", 2.5, "ns", M, "S-DDR-03", "4 nCK x 0.625 ns (Table 161)"),
 ("DDR4", "DDR4-3200 22-22-22 (x8)", "tCCD_L", 5.0, "ns", V, "S-DDR-03", "max(4 nCK, 5 ns) (Table 161)"),
 ("DDR4", "DDR4-3200 22-22-22 (x8)", "tRRD_S", 2.5, "ns", V, "S-DDR-03", "1KB page: max(4 nCK, 2.5 ns)"),
 ("DDR4", "DDR4-3200 22-22-22 (x8)", "tFAW", 21.0, "ns", V, "S-DDR-03", "1KB page: max(20 nCK, 21 ns); 2KB page 30 ns"),
 ("DDR4", "DDR4-3200 22-22-22 (x8)", "tRFC", 350, "ns", V, "S-DDR-03", "tRFC1, 16Gb (JEDEC-side figure 550 ns: conflict, see study)"),
 ("DDR4", "DDR4-3200 22-22-22 (x8)", "tREFI", 7800, "ns", V, "S-DDR-03", "<=85 C"),
 ("DDR4", "DDR4-3200 22-22-22 (x8)", "page", 1024, "B", V, "S-DDR-03", "x4 512 B, x8 1 KB, x16 2 KB"),
 ("DDR4", "DDR4-3200 22-22-22 (x8)", "banks", 16, "per device", V, "S-DDR-03", "x4/x8; x16: 8"),
 ("DDR4", "DDR4-3200 22-22-22 (x8)", "bank_groups", 4, "", V, "S-DDR-03", "x16: 2"),
 ("DDR4", "DDR4-3200 22-22-22 (x8)", "channel_bits", 64, "bit", V, "S-DDR-03", "DIMM channel = 8 x8 devices"),
 ("DDR4", "DDR4-3200 22-22-22 (x8)", "burst", 8, "beats", V, "S-DDR-03", "8n prefetch, BL8"),
 ("DDR4", "DDR4-3200 22-22-22 (x8)", "atom", 64, "B", M, "S-DDR-03", "64 bit x BL8 / 8"),
 # ---- DDR5-6400, Micron 16Gb die D (S-DDR-01) + SK hynix 16Gb (S-DDR-04) ----
 ("DDR5", "DDR5-6400 52-52-52 (x8)", "tCK", 0.3125, "ns", V, "S-DDR-01", "datasheet prints 0.312"),
 ("DDR5", "DDR5-6400 52-52-52 (x8)", "tCL", 16.0, "ns", V, "S-DDR-01", "tAA"),
 ("DDR5", "DDR5-6400 52-52-52 (x8)", "tRCD", 16.0, "ns", V, "S-DDR-01", ""),
 ("DDR5", "DDR5-6400 52-52-52 (x8)", "tRP", 16.0, "ns", V, "S-DDR-01", ""),
 ("DDR5", "DDR5-6400 52-52-52 (x8)", "tRAS", 32.0, "ns", V, "S-DDR-04", "32.000 ns in every bin 4400-5600 printed"),
 ("DDR5", "DDR5-6400 52-52-52 (x8)", "tRC", 48.0, "ns", M, "S-DDR-01; S-DDR-04", "tRC = tRAS + tRP (S-DDR-04 note 8)"),
 ("DDR5", "DDR5-6400 52-52-52 (x8)", "tCCD_S", 2.5, "ns", M, "S-DDR-04", "8 nCK (printed for 4400-5600) x 0.3125 ns"),
 ("DDR5", "DDR5-6400 52-52-52 (x8)", "tCCD_L", 5.0, "ns", V, "S-DDR-04", "max(8 nCK, 5 ns)"),
 ("DDR5", "DDR5-6400 52-52-52 (x8)", "tRRD_S", 2.5, "ns", M, "S-DDR-04", "8 nCK x 0.3125 ns"),
 ("DDR5", "DDR5-6400 52-52-52 (x8)", "tFAW", 10.0, "ns", M, "S-DDR-04", "1KB page: 32 nCK x 0.3125 ns (11.43 ns at 5600 printed); 2KB: 40 nCK"),
 ("DDR5", "DDR5-6400 52-52-52 (x8)", "tRFC", 295, "ns", V, "S-DDR-02; S-DDR-04", "tRFC1, 16Gb; 24/32Gb ~410 ns lead only (S-DDR-49)"),
 ("DDR5", "DDR5-6400 52-52-52 (x8)", "tREFI", 3900, "ns", V, "S-DDR-01; S-DDR-04", "0-85 C"),
 ("DDR5", "DDR5-6400 52-52-52 (x8)", "page", 1024, "B", V, "S-DDR-01", "x4/x8 1 KB, x16 2 KB"),
 ("DDR5", "DDR5-6400 52-52-52 (x8)", "banks", 32, "per device", V, "S-DDR-01", "x4/x8; x16: 16"),
 ("DDR5", "DDR5-6400 52-52-52 (x8)", "bank_groups", 8, "", V, "S-DDR-01", "x16: 4"),
 ("DDR5", "DDR5-6400 52-52-52 (x8)", "channel_bits", 32, "bit", V, "S-DDR-02", "sub-channel"),
 ("DDR5", "DDR5-6400 52-52-52 (x8)", "burst", 16, "beats", V, "S-DDR-02", "16n prefetch, BL16"),
 ("DDR5", "DDR5-6400 52-52-52 (x8)", "atom", 64, "B", M, "S-DDR-02", "32 bit x BL16 / 8"),
 # ---- LPDDR4X-4267, Micron Z42M (S-LP-07), full core-timing table ----
 ("LPDDR4X", "LPDDR4X-4267 (x16 ch)", "tCK", 0.469, "ns", M, "S-LP-07", "2/4267 us"),
 ("LPDDR4X", "LPDDR4X-4267 (x16 ch)", "tCL", 16.9, "ns", M, "S-LP-07", "RL-A 36 nCK x 0.469 ns"),
 ("LPDDR4X", "LPDDR4X-4267 (x16 ch)", "tRCD", 18.0, "ns", V, "S-LP-07", "max(18 ns, 4 nCK)"),
 ("LPDDR4X", "LPDDR4X-4267 (x16 ch)", "tRP", 18.0, "ns", V, "S-LP-07", "tRPpb max(18 ns, 3 nCK); tRPab 21 ns"),
 ("LPDDR4X", "LPDDR4X-4267 (x16 ch)", "tRAS", 42.0, "ns", V, "S-LP-07", "max(42 ns, 3 nCK)"),
 ("LPDDR4X", "LPDDR4X-4267 (x16 ch)", "tRC", 60.0, "ns", M, "S-LP-07", "tRAS + tRPpb (63 with tRPab)"),
 ("LPDDR4X", "LPDDR4X-4267 (x16 ch)", "tCCD_S", 3.75, "ns", M, "S-LP-07", "tCCD 8 nCK x 0.469 ns"),
 ("LPDDR4X", "LPDDR4X-4267 (x16 ch)", "tRRD_S", 7.5, "ns", V, "S-LP-07", "4267: max(7.5 ns, 4 nCK)"),
 ("LPDDR4X", "LPDDR4X-4267 (x16 ch)", "tFAW", 30.0, "ns", V, "S-LP-07", "4267 bin; 40 ns at lower rates"),
 ("LPDDR4X", "LPDDR4X-4267 (x16 ch)", "tRFC", 280, "ns", V, "S-LP-07", "tRFCab, 8Gb per channel"),
 ("LPDDR4X", "LPDDR4X-4267 (x16 ch)", "tREFI", 3906, "ns", V, "S-LP-07", ""),
 ("LPDDR4X", "LPDDR4X-4267 (x16 ch)", "page", 2048, "B", V, "S-LP-07", ""),
 ("LPDDR4X", "LPDDR4X-4267 (x16 ch)", "banks", 8, "per channel", V, "S-LP-07", ""),
 ("LPDDR4X", "LPDDR4X-4267 (x16 ch)", "channel_bits", 16, "bit", V, "S-LP-07", ""),
 ("LPDDR4X", "LPDDR4X-4267 (x16 ch)", "burst", 16, "beats", V, "S-LP-07", "16n prefetch"),
 ("LPDDR4X", "LPDDR4X-4267 (x16 ch)", "atom", 32, "B", M, "S-LP-07", "16 bit x BL16 / 8"),
 # ---- LPDDR5/5X: organisation + refresh from Micron Y52Q (S-LP-06); row timings only from the simulator preset ----
 ("LPDDR5X", "LPDDR5/5X (x16 ch)", "tCL", 21.25, "ns", S, "S-ST01-06", "LPDDR5-6400 RL 17 nCK x 1.25 ns (CK)"),
 ("LPDDR5X", "LPDDR5/5X (x16 ch)", "tRCD", 18.0, "ns", S, "S-ST01-06", "preset 15 nCK at 1.25 ns = ceil(18 ns); cites JESD209-5B; equals LPDDR4X vendor value"),
 ("LPDDR5X", "LPDDR5/5X (x16 ch)", "tRP", 18.0, "ns", S, "S-ST01-06", "tRPpb; tRPab 21 ns"),
 ("LPDDR5X", "LPDDR5/5X (x16 ch)", "tRAS", 42.0, "ns", S, "S-ST01-06", "preset 34 nCK"),
 ("LPDDR5X", "LPDDR5/5X (x16 ch)", "tRC", 60.0, "ns", S, "S-ST01-06", "tRAS + tRPpb (63 with tRPab)"),
 ("LPDDR5X", "LPDDR5/5X (x16 ch)", "tFAW", 20.0, "ns", S, "S-ST01-06", "BG mode, preset comment cites JESD209-5B Table 372"),
 ("LPDDR5X", "LPDDR5/5X (x16 ch)", "tRFC", 210, "ns", V, "S-LP-06", "tRFCab, 8Gb channel; tRFCpb 120 ns"),
 ("LPDDR5X", "LPDDR5/5X (x16 ch)", "tREFI", 3906, "ns", S, "S-ST01-06", "32 ms / 8192"),
 ("LPDDR5X", "LPDDR5/5X (x16 ch)", "page", 2048, "B", V, "S-LP-06", ""),
 ("LPDDR5X", "LPDDR5/5X (x16 ch)", "banks", 16, "per channel", V, "S-LP-06", "BG mode 4x4 or 16-bank mode"),
 ("LPDDR5X", "LPDDR5/5X (x16 ch)", "bank_groups", 4, "", V, "S-LP-06", "BG mode"),
 ("LPDDR5X", "LPDDR5/5X (x16 ch)", "channel_bits", 16, "bit", V, "S-LP-06", ""),
 ("LPDDR5X", "LPDDR5/5X (x16 ch)", "burst", 16, "beats", V, "S-LP-06", "BL16 or BL32"),
 ("LPDDR5X", "LPDDR5/5X (x16 ch)", "atom", 32, "B", M, "S-LP-06", "16 bit x BL16 / 8 (256-bit array prefetch)"),
 # ---- GDDR6: organisation (Micron TN, S-GD-06); tRC and tREFI from a paper citing JESD250; row timings from presets ----
 ("GDDR6", "GDDR6 (x16 ch)", "tRCD", 15.4, "ns", S, "S-ST01-06", "Ramulator 14 Gb/s 1.35 V (Samsung 8Gb datasheet basis); 17.1 at 1.25 V; DRAMsim3 15.8"),
 ("GDDR6", "GDDR6 (x16 ch)", "tRP", 15.4, "ns", S, "S-ST01-06", "as tRCD"),
 ("GDDR6", "GDDR6 (x16 ch)", "tRAS", 30.2, "ns", S, "S-ST01-06", "34.2 at 1.25 V; DRAMsim3 35.6"),
 ("GDDR6", "GDDR6 (x16 ch)", "tRC", 45.0, "ns", P, "S-ST01-01", "'typically about 45ns' / 'only around 45ns' (GDDR6, citing JEDEC)"),
 ("GDDR6", "GDDR6 (x16 ch)", "tREFI", 1900, "ns", P, "S-ST01-01", "'every 1.9 us (tREFI)'; S-GD-06 example uses a 2 us REFab interval"),
 ("GDDR6", "GDDR6 (x16 ch)", "banks", 16, "per channel", V, "S-GD-06", ""),
 ("GDDR6", "GDDR6 (x16 ch)", "page", 2048, "B", S, "S-ST01-06", "1024 columns x 16 bit (Ramulator org); TV"),
 ("GDDR6", "GDDR6 (x16 ch)", "channel_bits", 16, "bit", V, "S-GD-06", "2 channels x 16 per device"),
 ("GDDR6", "GDDR6 (x16 ch)", "burst", 16, "beats", V, "S-GD-06", "16n prefetch"),
 ("GDDR6", "GDDR6 (x16 ch)", "atom", 32, "B", V, "S-GD-06", "'2 ch x 32 bytes'"),
 # ---- GDDR7: organisation only (press); no public timing table ----
 ("GDDR7", "GDDR7 (x8 ch)", "channel_bits", 8, "bit", PR, "S-GD-04", "4 channels x 8 per device (snippet)"),
 ("GDDR7", "GDDR7 (x8 ch)", "burst", 32, "UI-equivalent", PR, "S-GD-04", "32n prefetch keeps 256 bit per access"),
 ("GDDR7", "GDDR7 (x8 ch)", "atom", 32, "B", PR, "S-GD-04", "snippet; consistent with 32/4"),
 # ---- HBM2: two papers + one press-derived controller dump ----
 ("HBM2", "HBM2 (pseudo-channel)", "tCL", 16.0, "ns", P, "S-HBM-12", "NVIDIA model parameters (Table 2)"),
 ("HBM2", "HBM2 (pseudo-channel)", "tRCD", 16.0, "ns", P, "S-HBM-12", "Vega controller settings 12 ns (S-ST01-05)"),
 ("HBM2", "HBM2 (pseudo-channel)", "tRP", 16.0, "ns", P, "S-HBM-12", "Vega 14 ns (S-ST01-05)"),
 ("HBM2", "HBM2 (pseudo-channel)", "tRAS", 29.0, "ns", P, "S-ST01-02; S-HBM-12", "measured chip default 29.0 ns; NVIDIA model 29; Vega 28"),
 ("HBM2", "HBM2 (pseudo-channel)", "tRC", 45.0, "ns", P, "S-HBM-12", "Vega 42 ns (S-ST01-05)"),
 ("HBM2", "HBM2 (pseudo-channel)", "tCCD_S", 2.0, "ns", P, "S-HBM-12", ""),
 ("HBM2", "HBM2 (pseudo-channel)", "tCCD_L", 4.0, "ns", P, "S-HBM-12", ""),
 ("HBM2", "HBM2 (pseudo-channel)", "tRRD_S", 2.0, "ns", P, "S-HBM-12", ""),
 ("HBM2", "HBM2 (pseudo-channel)", "tFAW", 12.0, "ns", P, "S-HBM-12", "Vega 16 ns; DRAMsim3 30 ns: sources disagree"),
 ("HBM2", "HBM2 (pseudo-channel)", "tRFC", 220, "ns", S, "S-ST01-05", "Vega controller dump via DRAMSys memspec (press screenshot)"),
 ("HBM2", "HBM2 (pseudo-channel)", "tREFI", 3900, "ns", P, "S-ST01-02", "'every 3.9 us [JESD235D]'"),
 ("HBM2", "HBM2 (pseudo-channel)", "page", 1024, "B", P, "S-HBM-12; S-ST01-03", "'row-size/activate 1KB'; 32 columns x 32 B"),
 ("HBM2", "HBM2 (pseudo-channel)", "banks", 16, "per (pseudo-)channel", P, "S-HBM-12; S-ST01-03", ""),
 ("HBM2", "HBM2 (pseudo-channel)", "channel_bits", 64, "bit", V, "S-HBM-13", "128-bit channel split into 2 x 64 pseudo-channels"),
 ("HBM2", "HBM2 (pseudo-channel)", "burst", 4, "beats", P, "S-HBM-12", "tBURST 2 ns at 2 Gb/s"),
 ("HBM2", "HBM2 (pseudo-channel)", "atom", 32, "B", M, "S-HBM-12", "64 bit x BL4 / 8"),
 # ---- HBM3/3E: organisation public; timings only from the simulator preset ----
 ("HBM3", "HBM3/3E (pseudo-channel)", "tCL", 12.5, "ns", S, "S-ST01-06", "HBM3_6400 preset"),
 ("HBM3", "HBM3/3E (pseudo-channel)", "tRCD", 19.4, "ns", S, "S-ST01-06", ""),
 ("HBM3", "HBM3/3E (pseudo-channel)", "tRP", 16.25, "ns", S, "S-ST01-06", ""),
 ("HBM3", "HBM3/3E (pseudo-channel)", "tRAS", 28.1, "ns", S, "S-ST01-06", ""),
 ("HBM3", "HBM3/3E (pseudo-channel)", "tRC", 45.0, "ns", S, "S-ST01-06", ""),
 ("HBM3", "HBM3/3E (pseudo-channel)", "tFAW", 15.0, "ns", S, "S-ST01-06", ""),
 ("HBM3", "HBM3/3E (pseudo-channel)", "tREFI", 3900, "ns", S, "S-ST01-06", ""),
 ("HBM3", "HBM3/3E (pseudo-channel)", "banks", 16, "per pseudo-channel", P, "S-HBM-14", "HBM3E 4 BG x 4 (Samsung ISSCC via review)"),
 ("HBM3", "HBM3/3E (pseudo-channel)", "bank_groups", 4, "", P, "S-HBM-14", ""),
 ("HBM3", "HBM3/3E (pseudo-channel)", "channel_bits", 32, "bit", V, "S-HBM-13", ""),
 ("HBM3", "HBM3/3E (pseudo-channel)", "burst", 8, "beats", V, "S-HBM-13", ""),
 ("HBM3", "HBM3/3E (pseudo-channel)", "atom", 32, "B", M, "S-HBM-13", "32 bit x BL8 / 8"),
 # ---- HBM4: organisation public; timings preset only ----
 ("HBM4", "HBM4 (pseudo-channel)", "tRCD", 19.5, "ns", S, "S-ST01-06", "HBM4_8000 preset"),
 ("HBM4", "HBM4 (pseudo-channel)", "tRP", 16.5, "ns", S, "S-ST01-06", ""),
 ("HBM4", "HBM4 (pseudo-channel)", "tRAS", 28.5, "ns", S, "S-ST01-06", ""),
 ("HBM4", "HBM4 (pseudo-channel)", "tRC", 45.0, "ns", S, "S-ST01-06", ""),
 ("HBM4", "HBM4 (pseudo-channel)", "banks", 16, "per pseudo-channel", P, "S-HBM-14", "2 BG x 8 (Samsung ISSCC 2026 via review)"),
 ("HBM4", "HBM4 (pseudo-channel)", "bank_groups", 2, "", P, "S-HBM-14", ""),
 ("HBM4", "HBM4 (pseudo-channel)", "channel_bits", 32, "bit", P, "S-HBM-14", ""),
 ("HBM4", "HBM4 (pseudo-channel)", "atom", 32, "B", M, "S-HBM-14", "32 I/O x BL8 / 8"),
]

# which preset row (from presets_ns.csv) to compare with which source family, and which params
# S01 verdict: which timing bars scene 1.2 may show (publicly sourced only)
ON_SCREEN = {"DDR4": "tRCD,tRC", "DDR5": "tRCD,tRC", "LPDDR4X": "tRCD,tRC", "HBM2": "tRCD,tRC (tRCD whisker 12-16)",
             "GDDR6": "tRC only", "LPDDR5X": "none (or label as simulator preset)"}
ALL = ["tCL", "tRCD", "tRP", "tRAS", "tRC", "tCCD_S", "tCCD_L", "tRRD_S", "tFAW", "tRFC", "tREFI"]
ROWP = ["tRCD", "tRP", "tRAS", "tRC", "tRFC", "tREFI"]
# family -> (org preset, timing preset, params compared, note)
COMPARE = {
    "DDR4": ("DDR4_16Gb_x8", "DDR4_3200AA", ALL, "same bin as the datasheet"),
    "DDR5": ("DDR5_16Gb_x8", "DDR5_6400AN", ALL,
             "preset is the JEDEC AN bin (46-46-46 = 14.4 ns); datasheet part is the B bin (52-52-52 = 16 ns): tCL/tRCD/tRP gap is a bin choice, not an error"),
    # LPDDR5 preset against the LPDDR4X datasheet: only the row (array) timings are meant to match
    "LPDDR4X": ("LPDDR5_16Gb_x16", "LPDDR5_6400", ["tRCD", "tRP", "tRAS", "tRC", "tREFI"],
                "different standard (LPDDR5 preset vs LPDDR4X datasheet): row timings only"),
    "LPDDR5X": ("LPDDR5_8Gb_x16", "LPDDR5_6400", ["tRFC"], "8Gb channel, as the Y52Q datasheet"),
    "GDDR6": ("GDDR6_16Gb_x16", "GDDR6_14000_1350mV_double", ALL, ""),
    "HBM2": ("HBM2_8Gb", "HBM2_2400Mbps", ALL, "paper values are NVIDIA model parameters (S-HBM-12), not a datasheet"),
}


def main():
    os.makedirs(os.path.join(ROOT, "results/s01_array"), exist_ok=True)
    with open(os.path.join(ROOT, "data/s01_array_timings.csv"), "w", newline="") as f:
        w = csv.writer(f)
        w.writerow(["family", "label", "param", "value", "unit", "tag", "source", "note"])
        w.writerows(SOURCE)

    # chart CSV
    fams = []
    for r in SOURCE:
        if r[0] not in fams:
            fams.append(r[0])
    cols = ["tRCD", "tCL", "tRP", "tRAS", "tRC", "tFAW", "tRFC", "tREFI", "page", "banks", "bank_groups",
            "channel_bits", "burst", "atom"]
    with open(os.path.join(ROOT, "results/s01_array/core_timings_chart.csv"), "w", newline="") as f:
        w = csv.writer(f)
        w.writerow(["family", "label"] + [c + ("_B" if c in ("page", "atom") else "_ns" if c.startswith("t") else "")
                                         for c in cols] + ["row_timing_basis", "scene_1_2_bars"])
        for fam in fams:
            rows = {r[2]: r for r in SOURCE if r[0] == fam}
            label = next(r[1] for r in SOURCE if r[0] == fam)
            vals = [rows[c][3] if c in rows else "" for c in cols]
            tags = {rows[c][5] for c in ("tRCD", "tRC") if c in rows}
            basis = "none public" if not tags else "/".join(sorted(t.strip("[]") for t in tags))
            w.writerow([fam, label] + vals + [basis, ON_SCREEN.get(fam, "none")])

    # preset vs source
    presets = {(r["org_preset"], r["timing_preset"]): r for r in csv.DictReader(open(os.path.join(ROOT, "results/s01_array/presets_ns.csv")))}
    with open(os.path.join(ROOT, "results/s01_array/preset_vs_source.csv"), "w", newline="") as f:
        w = csv.writer(f)
        w.writerow(["family", "preset", "param", "source_ns", "source_tag", "source", "preset_ns", "dev_pct",
                    "flag_gt10pct", "note"])
        for fam, (org, pre, params, note) in COMPARE.items():
            pr = presets[(org, pre)]
            for p in params:
                src = [r for r in SOURCE if r[0] == fam and r[2] == p and r[5] != S]
                if not src or not pr.get(p + "_ns"):
                    continue
                s = src[0]
                pv = float(pr[p + "_ns"])
                dev = 100 * (pv - s[3]) / s[3]
                w.writerow([fam, org + "/" + pre, p, s[3], s[5], s[6], f"{pv:.2f}", f"{dev:+.1f}",
                            "FLAG" if abs(dev) > 10 else "", note])


if __name__ == "__main__":
    main()
