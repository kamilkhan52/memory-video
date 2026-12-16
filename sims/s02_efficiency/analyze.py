"""S02 analysis: efficiency (delivered / pins x rate) per standard, pattern, read share, refresh.
Usage: python3 sims/s02_efficiency/analyze.py <raw_dir>  -> results/s02_efficiency/summary.csv + printed table."""
import csv
import json
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
raw = Path(sys.argv[1]) if len(sys.argv) > 1 else ROOT / "results/s02_efficiency/raw"
rows = []
for f in sorted(raw.glob("*.json")):
    r = json.loads(f.read_text())
    c = r["controller"]
    rows.append({"standard": r["name"], "pattern": r["pattern"], "read_pct": r["read_ratio"], "refresh": r["refresh"],
                 "GBps": round(r["throughput_GBps"], 2), "peak_GBps": round(r["peak_GBps"], 2),
                 "efficiency": round(r["throughput_GBps"] / r["peak_GBps"], 3),
                 "row_hits": c.get("row_hits"), "row_misses": c.get("row_misses"),
                 "row_conflicts": c.get("row_conflicts")})
out = ROOT / "results/s02_efficiency/summary.csv"
out.parent.mkdir(parents=True, exist_ok=True)
with open(out, "w", newline="") as fh:
    w = csv.DictWriter(fh, fieldnames=rows[0].keys()); w.writeheader(); w.writerows(rows)
idx = {(r["standard"], r["pattern"], r["read_pct"], r["refresh"]): r["efficiency"] for r in rows}
stds = sorted({r["standard"] for r in rows})
print(f"{'standard':24s} {'pattern':8s} " + " ".join(f"r{rr}/{rf[:4]:4s}" for rr in (100, 75, 50)
                                                     for rf in ("none", "allbank", "perbank")))
for s in stds:
    for p in ("rowhit", "rowmiss"):
        cells = []
        for rr in (100, 75, 50):
            for rf in ("none", "allbank", "perbank"):
                e = idx.get((s, p, rr, rf))
                cells.append(f"{e:9.2f}" if e is not None else f"{'-':>9s}")
        print(f"{s:24s} {p:8s} " + " ".join(cells))
