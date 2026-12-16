"""DDR4 validation over the parameter brackets (S-DDR-32: read margins 159 / 103 / 56 mV, RDIMM 2Rx4, 2400 MT/s).

For each random parameter set (uniform inside the brackets of params.py) compute, with the SAME set for every
population:
  variant 'fixed': ODT values as sampled (same RTT for 1, 2, 3 DPC);
  variant 'opt'  : per population the JEDEC ODT combination that maximises the worst-DIMM margin (BIOS rule).
Outputs results/s03_channel/ddr4_band.csv. Usage: nice python3 band_ddr4.py [n_samples] [n_proc]
"""
import sys, os, csv, itertools, math
import numpy as np
from multiprocessing import Pool
import params as P
import evalch as E

OUT = os.path.join(os.path.dirname(__file__), "..", "..", "results", "s03_channel")
MEAS = {"rdimm": {2133: (164, 122, 70), 2400: (159, 103, 56)}, "buffered": {2133: (168, 98, 94), 2400: (159, 117, 84)}}
MASK = {2133: 0.136, 2400: 0.130}
NOMS = [34.0, 48.0, 60.0, 80.0, 120.0]
PARKS = [120.0, 240.0, math.inf]
HOSTS = [48.0, 60.0]


def opt_margin(p, dpc, rate, mask, module):
    best = -1e9
    noms = NOMS if dpc > 1 else [p["rtt_nom"]]
    parks = PARKS if module == "rdimm" else [p["rtt_park"]]
    for rn, rp, rh in itertools.product(noms, parks, HOSTS):
        q = dict(p, rtt_nom=rn, rtt_park=rp, rtt_host=rh, ron_dram=34.0)
        best = max(best, E.ddr_margin(q, 3, dpc, rate, mask, module))
    return best


def run(i):
    rng = np.random.default_rng(1000 + i)
    p = P.nominal(P.BOARD, P.DDR4) if i == 0 else P.sample(rng, P.BOARD, P.DDR4)
    row = dict(sample=i, **{k: (v if np.isfinite(v) else 1e9) for k, v in p.items()})
    for module in ("rdimm", "buffered"):
        for rate in (2133, 2400):
            for d in (1, 2, 3):
                row[f"fixed_{module}_{rate}_{d}"] = 1e3 * E.ddr_margin(p, 3, d, rate * 1e6, MASK[rate], module)
        for d in (1, 2, 3):
            row[f"opt_{module}_2400_{d}"] = 1e3 * opt_margin(p, d, 2400e6, MASK[2400], module)
    return row


if __name__ == "__main__":
    n = int(sys.argv[1]) if len(sys.argv) > 1 else 300
    nproc = int(sys.argv[2]) if len(sys.argv) > 2 else 4
    os.makedirs(OUT, exist_ok=True)
    with Pool(nproc) as pool:
        rows = pool.map(run, range(n), chunksize=4)
    with open(os.path.join(OUT, "ddr4_band.csv"), "w", newline="") as f:
        w = csv.DictWriter(f, fieldnames=list(rows[0].keys()))
        w.writeheader()
        w.writerows(rows)
    print("wrote", len(rows))
