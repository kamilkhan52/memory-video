#!/usr/bin/env python3
"""S01: dump Ramulator 2.1 preset core timings in ns (read-only use of the preset files).

Run:  python3 -B -I sims/s01_array/extract_presets.py [RAMULATOR_PYTHON_DIR] > results/s01_array/presets_ns.csv
Default dir: ~/decode-chassis/ext/ramulator2/python (commit 38c51d4, same as Cashew copy).
Values are in CK cycles in the presets; ns = n * tCK_ps / 1000 (tick_multiplier only matters inside the simulator).
"""
import csv, os, subprocess, sys

root = sys.argv[1] if len(sys.argv) > 1 else os.path.expanduser("~/decode-chassis/ext/ramulator2/python")
sys.path.insert(0, root)
import ramulator.dram as d  # noqa: E402

commit = subprocess.run(["git", "-C", root, "log", "-1", "--format=%h"], capture_output=True, text=True).stdout.strip()

# (standard, org preset, timing preset) chosen to match the datasheet rows in s01 table
PICKS = [
    ("DDR4", "DDR4_16Gb_x8", "DDR4_3200AA"),
    ("DDR4", "DDR4_16Gb_x8", "DDR4_3200W"),
    ("DDR5", "DDR5_16Gb_x8", "DDR5_6400AN"),
    ("DDR5", "DDR5_16Gb_x8", "DDR5_4800BN"),
    ("DDR5", "DDR5_32Gb_x8", "DDR5_6400AN"),
    ("LPDDR5", "LPDDR5_16Gb_x16", "LPDDR5_6400"),
    ("LPDDR5", "LPDDR5_8Gb_x16", "LPDDR5_6400"),
    ("LPDDR6", "LPDDR6_16Gb_x12", "LPDDR6_10667_BL24"),
    ("GDDR6", "GDDR6_16Gb_x16", "GDDR6_14000_1350mV_double"),
    ("GDDR6", "GDDR6_16Gb_x16", "GDDR6_14000_1250mV_quad"),
    ("GDDR7", "GDDR7_16Gb_x8", "GDDR7_28000_PAM3"),
    ("HBM2", "HBM2_8Gb", "HBM2_2400Mbps"),
    ("HBM3", "HBM3_16Gb_8hi", "HBM3_6400Mbps"),
    ("HBM4", "HBM4_32Gb_8Hi", "HBM4_8000Mbps"),
    ("HBM4", "HBM4_32Gb_8Hi", "HBM4_16000Mbps"),
]

# canonical column -> candidate preset parameter names (first found wins)
COLS = {
    "tCL": ["nCL", "nRL"],
    "tRCD": ["nRCD", "nRCDRD", "nRCDr"],
    "tRP": ["nRP"],
    "tRPab": ["nRPab"],
    "tRAS": ["nRAS"],
    "tRC": ["nRC"],
    "tCCD_S": ["nCCDS", "nCCD"],
    "tCCD_L": ["nCCDL", "nCCDSB"],
    "tRRD_S": ["nRRDS", "nRRD"],
    "tFAW": ["nFAW"],
    "tRFC": ["nRFC", "nRFCab"],
    "tREFI": ["nREFI"],
    "tBL": ["nBL", "nBL_min"],
}

w = csv.writer(sys.stdout)
w.writerow(["standard", "org_preset", "timing_preset", "rate_MTps", "tCK_ns"] + [c + "_ns" for c in COLS]
           + [c + "_nCK" for c in COLS] + ["ramulator_commit"])
for std, org, tim in PICKS:
    cls = getattr(d, std)
    o = dict(cls.org_presets[org])
    t = dict(cls.timing_presets[tim])
    cls.resolve_secondary_timings(t, o)
    tck = t["tCK_ps"] / 1000.0
    ns, nck = [], []
    for c, cands in COLS.items():
        k = next((k for k in cands if k in t), None)
        v = t.get(k) if k else None
        if v is None or v == -1:
            ns.append(""); nck.append("")
        else:
            ns.append(f"{v * tck:.2f}"); nck.append(f"{k}={v}")
    w.writerow([std, org, tim, t.get("rate"), f"{tck:.4f}"] + ns + nck + [commit])
