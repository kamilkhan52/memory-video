"""Five topologies: eye opening vs data rate (bands over the brackets) and animation data.

Topologies (all READ direction: memory drives, processor receives):
  ddr5_2dpc      DDR5 RDIMM 2Rx4, two DIMMs on a 2-slot channel (worst DIMM)
  ddr5_1dpc      DDR5 RDIMM 2Rx4, one DIMM on a 1-slot channel
  ddr5_buf_1dpc  DDR5 buffered module (one data-buffer load at the edge), 1 slot
  ddr5_buf_2dpc  same, two modules on a 2-slot channel (extra)
  gddr_p2p       GDDR6-style soldered point-to-point, ODT at the receiver
  hbm_interposer HBM-style interposer wire, unterminated
Eye = worst-case (PDA) opening in a 0.2-UI window, raw channel (no equalisation) and with the family's DFE.
Usage: nice python3 sweep.py [n_band] [n_proc]
"""
import sys, os, csv, json
import numpy as np
from multiprocessing import Pool
import params as P
import evalch as E
import topologies as tp
import channel as ch

OUT = os.path.join(os.path.dirname(__file__), "..", "..", "results", "s03_channel")
RATES = np.array([1.6, 2.4, 3.2, 4.0, 4.8, 5.6, 6.4, 7.2, 8.0, 8.8, 9.6, 11.2, 12.8, 14.4, 16, 18, 20, 22, 24,
                  28, 32, 36, 40]) * 1e9
WIN = 0.2

TOPOS = {
    "ddr5_2dpc":      ((P.BOARD, P.DDR5), lambda p: [tp.ddr_read(p, 2, 2, t, "rdimm") for t in (0, 1)]),
    "ddr5_1dpc":      ((P.BOARD, P.DDR5), lambda p: [tp.ddr_read(p, 1, 1, 0, "rdimm")]),
    "ddr5_buf_1dpc":  ((P.BOARD, P.DDR5), lambda p: [tp.ddr_read(p, 1, 1, 0, "buffered")]),
    "ddr5_buf_2dpc":  ((P.BOARD, P.DDR5), lambda p: [tp.ddr_read(p, 2, 2, t, "buffered") for t in (0, 1)]),
    "gddr_p2p":       ((P.GDDR,), lambda p: [tp.gddr_read(p)]),
    "hbm_interposer": ((P.HBM,), lambda p: [tp.hbm_read(p)]),
}


def topo_curve(name, p, dfe):
    builds = TOPOS[name][1](p)
    Hs = [E.transfer(b) for b in builds]
    swing = min(abs(H[0]) * a for H, a in Hs)
    out = []
    for r in RATES:
        out.append(min(E.eye_open(H, a, r, p["rise_ps"] * 1e-12, WIN, dfe)[0] for H, a in Hs))
    return swing, np.array(out)


def job(args):
    name, i = args
    tables = TOPOS[name][0]
    rng = np.random.default_rng(sum(map(ord, name)) * 101 + 17 * i)
    p = P.nominal(*tables) if i == 0 else P.sample(rng, *tables)
    sw, raw = topo_curve(name, p, 0)
    taps = int(p["dfe_taps"])
    _, eq = topo_curve(name, p, taps) if taps else (sw, raw)
    return name, i, sw, raw, eq


def limit(rates, op, thr):
    """Highest rate (interpolated) at which the opening is still >= thr."""
    ok = op >= thr
    if not ok[0]:
        return float("nan")
    i = np.where(~ok)[0]
    if len(i) == 0:
        return float(rates[-1])
    j = i[0]
    return float(rates[j - 1] + (thr - op[j - 1]) * (rates[j] - rates[j - 1]) / (op[j] - op[j - 1]))


if __name__ == "__main__":
    n = int(sys.argv[1]) if len(sys.argv) > 1 else 60
    nproc = int(sys.argv[2]) if len(sys.argv) > 2 else 4
    os.makedirs(OUT, exist_ok=True)
    jobs = [(nm, i) for nm in TOPOS for i in range(n)]
    with Pool(nproc) as pool:
        res = pool.map(job, jobs, chunksize=2)
    by = {}
    for nm, i, sw, raw, eq in res:
        by.setdefault(nm, []).append((i, sw, raw, eq))
    rows, lim_rows = [], []
    for nm, lst in by.items():
        lst.sort(key=lambda x: x[0])
        sw = np.array([x[1] for x in lst])
        raw = np.array([x[2] for x in lst])
        eq = np.array([x[3] for x in lst])
        for j, r in enumerate(RATES):
            rows.append(dict(topology=nm, rate_gbps=r / 1e9,
                             swing_nom_mV=1e3 * sw[0],
                             raw_nom_mV=1e3 * raw[0, j], raw_p10_mV=1e3 * np.percentile(raw[:, j], 10),
                             raw_p50_mV=1e3 * np.percentile(raw[:, j], 50), raw_p90_mV=1e3 * np.percentile(raw[:, j], 90),
                             eq_nom_mV=1e3 * eq[0, j], eq_p10_mV=1e3 * np.percentile(eq[:, j], 10),
                             eq_p50_mV=1e3 * np.percentile(eq[:, j], 50), eq_p90_mV=1e3 * np.percentile(eq[:, j], 90)))
        for kind, arr in (("raw", raw), ("eq", eq)):
            for thr_name, thr in (("100mV", lambda k: 0.100), ("half_swing", lambda k: 0.5 * sw[k])):
                lims = np.array([limit(RATES, arr[k], thr(k)) for k in range(len(lst))]) / 1e9
                lim_rows.append(dict(topology=nm, eq=kind, threshold=thr_name, nominal_gbps=lims[0],
                                     p10_gbps=np.nanpercentile(lims, 10), p50_gbps=np.nanpercentile(lims, 50),
                                     p90_gbps=np.nanpercentile(lims, 90), n=len(lims)))
    with open(os.path.join(OUT, "eye_vs_rate.csv"), "w", newline="") as f:
        w = csv.DictWriter(f, fieldnames=list(rows[0].keys())); w.writeheader(); w.writerows(rows)
    with open(os.path.join(OUT, "speed_limits.csv"), "w", newline="") as f:
        w = csv.DictWriter(f, fieldnames=list(lim_rows[0].keys())); w.writeheader(); w.writerows(lim_rows)
    for r in lim_rows:
        print({k: (round(v, 2) if isinstance(v, float) else v) for k, v in r.items()})
