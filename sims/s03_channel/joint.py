"""Joint check: take every BOARD parameter set that passed the DDR4 RDIMM criterion (ODT per population) and
run, with the SAME board numbers, (a) the DDR4 RDIMM 2133 MT/s out-of-sample check (164/122/70 mV) and (b) the
DDR5 2DPC derating rule. Writes results/s03_channel/joint.csv."""
import csv, os, sys
import numpy as np
from multiprocessing import Pool
import params as P
import band_ddr4 as B
import ddr5_derate as D

OUT = B.OUT


def run(row):
    pb = {k: row[k] for k in P.BOARD}
    for k in ("rtt_park",):
        if pb[k] > 1e8:
            pb[k] = float("inf")
    p4 = dict(pb, **{k: row[k] for k in P.DDR4})
    r2133 = [1e3 * B.opt_margin(p4, d, 2133e6, 0.136, "rdimm") for d in (1, 2, 3)]
    p5 = dict(pb, **P.nominal(P.DDR5))
    o1 = D.curve(p5, 2, 1, True)
    o2 = D.curve(p5, 2, 2, True)
    p5n = dict(p5, dfe_taps=0)
    n1 = D.curve(p5n, 2, 1, True)
    n2 = D.curve(p5n, 2, 2, True)
    return dict(sample=int(row["sample"]), r2133_1=r2133[0], r2133_2=r2133[1], r2133_3=r2133[2],
                ddr5_rate2_dfe4=D.derated_rate(o1, o2) / 1e6, ddr5_rate2_dfe0=D.derated_rate(n1, n2) / 1e6)


if __name__ == "__main__":
    rows = [{k: float(v) for k, v in r.items()} for r in csv.DictReader(open(os.path.join(OUT, "ddr4_band.csv")))]
    M = np.array([159.0, 103.0, 56.0])
    sel = [r for r in rows if np.all(np.abs(np.array([r[f"opt_rdimm_2400_{d}"] for d in (1, 2, 3)]) / M - 1) <= 0.25)]
    with Pool(int(sys.argv[1]) if len(sys.argv) > 1 else 4) as pool:
        res = pool.map(run, sel, chunksize=1)
    with open(os.path.join(OUT, "joint.csv"), "w", newline="") as f:
        w = csv.DictWriter(f, fieldnames=list(res[0].keys())); w.writeheader(); w.writerows(res)
    m21 = np.array([[x[f"r2133_{d}"] for d in (1, 2, 3)] for x in res])
    ok21 = np.all(np.abs(m21 / np.array([164.0, 122.0, 70.0]) - 1) <= 0.25, axis=1)
    r5 = np.array([x["ddr5_rate2_dfe4"] for x in res]); r50 = np.array([x["ddr5_rate2_dfe0"] for x in res])
    ok5 = (r5 >= 4800) & (r5 <= 5600)
    print("n", len(res), "2133 ok", ok21.mean(), "ddr5 dfe4 ok", ok5.mean(), "dfe0 ok", ((r50 >= 4800) & (r50 <= 5600)).mean(),
          "both", (ok21 & ok5).mean())
    print("ddr5 rate2 dfe4 p10/50/90", np.nanpercentile(r5, [10, 50, 90]).round(), "dfe0", np.nanpercentile(r50, [10, 50, 90]).round())
