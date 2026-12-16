"""DDR5 derating check (S-DDR-27: Xeon 6 '6400 MT/s (1DPC) / 5200 MT/s (2DPC)').

Rule (fixed before running): the platform qualifies 1DPC at 6400 MT/s, so the eye opening the 1DPC channel
has at 6400 is taken as the required opening; the model's 2DPC speed is the highest rate at which the 2DPC
channel still has that opening. Pass if it lands within one 400-MT/s speed step of 5200 (4800-5600).
Same parameters for 1DPC and 2DPC; board with 2 slots per channel (1DPC leaves an empty slot) and, as a
variant, a 1-slot board for 1DPC. Variants: ODT fixed (as sampled) and ODT chosen per population.
Usage: nice python3 ddr5_derate.py [n_samples] [n_proc]
"""
import sys, os, csv, itertools, math
import numpy as np
from multiprocessing import Pool
import params as P
import evalch as E
import topologies as tp

OUT = os.path.join(os.path.dirname(__file__), "..", "..", "results", "s03_channel")
RATES = np.arange(3200, 8801, 200) * 1e6
NOMS = [34.0, 48.0, 60.0, 80.0, 120.0]
PARKS = [120.0, 240.0, math.inf]
HOSTS = [48.0, 60.0]


def worst_open(p, n_slots, dpc, rate):
    ops = []
    for tgt in range(dpc):
        H, amp = E.transfer(tp.ddr_read(p, n_slots, dpc, tgt, "rdimm"))
        op, _ = E.eye_open(H, amp, rate, p["rise_ps"] * 1e-12, p["mask_ui"], int(p["dfe_taps"]))
        ops.append(op)
    return min(ops)


def curve(p, n_slots, dpc, opt):
    """Worst-DIMM eye opening vs rate (V); with opt, best ODT combination per rate."""
    if not opt:
        Hs = [E.transfer(tp.ddr_read(p, n_slots, dpc, t, "rdimm")) for t in range(dpc)]
        return np.array([min(E.eye_open(H, a, r, p["rise_ps"] * 1e-12, p["mask_ui"], int(p["dfe_taps"]))[0]
                             for H, a in Hs) for r in RATES])
    combos = list(itertools.product(NOMS if dpc > 1 else [p["rtt_nom"]], PARKS, HOSTS))
    best = np.full(len(RATES), -1e9)
    for rn, rp, rh in combos:
        q = dict(p, rtt_nom=rn, rtt_park=rp, rtt_host=rh, ron_dram=34.0)
        Hs = [E.transfer(tp.ddr_read(q, n_slots, dpc, t, "rdimm")) for t in range(dpc)]
        c = np.array([min(E.eye_open(H, a, r, q["rise_ps"] * 1e-12, q["mask_ui"], int(q["dfe_taps"]))[0]
                          for H, a in Hs) for r in RATES])
        best = np.maximum(best, c)
    return best


def derated_rate(c1, c2):
    """Highest rate where the 2DPC opening >= the 1DPC opening at 6400."""
    need = np.interp(6400e6, RATES, c1)
    ok = np.where(c2 >= need)[0]
    if len(ok) == 0:
        return float("nan")
    i = ok.max()
    if i + 1 < len(RATES):   # interpolate the crossing
        x0, x1, y0, y1 = RATES[i], RATES[i + 1], c2[i], c2[i + 1]
        return float(x0 + (need - y0) * (x1 - x0) / (y1 - y0)) if y1 != y0 else float(x0)
    return float(RATES[i])


def run(i, opt_too=True):
    rng = np.random.default_rng(5000 + i)
    p = P.nominal(P.BOARD, P.DDR5) if i == 0 else P.sample(rng, P.BOARD, P.DDR5)
    row = dict(sample=i, **{k: (v if np.isfinite(v) else 1e9) for k, v in p.items()})
    c1 = curve(p, 2, 1, False)
    c1s = curve(p, 1, 1, False)
    c2 = curve(p, 2, 2, False)
    row["fixed_open1_6400_mV"] = 1e3 * np.interp(6400e6, RATES, c1)
    row["fixed_rate2"] = derated_rate(c1, c2) / 1e6
    row["fixed_rate2_1slot"] = derated_rate(c1s, c2) / 1e6
    if opt_too:
        o1 = curve(p, 2, 1, True)
        o2 = curve(p, 2, 2, True)
        row["opt_open1_6400_mV"] = 1e3 * np.interp(6400e6, RATES, o1)
        row["opt_rate2"] = derated_rate(o1, o2) / 1e6
    for r, a, b in zip(RATES, c1, c2):
        row[f"c1_{int(r/1e6)}"] = 1e3 * a
        row[f"c2_{int(r/1e6)}"] = 1e3 * b
    return row


if __name__ == "__main__":
    n = int(sys.argv[1]) if len(sys.argv) > 1 else 100
    nproc = int(sys.argv[2]) if len(sys.argv) > 2 else 4
    os.makedirs(OUT, exist_ok=True)
    with Pool(nproc) as pool:
        rows = pool.map(run, range(n), chunksize=2)
    with open(os.path.join(OUT, "ddr5_derate.csv"), "w", newline="") as f:
        w = csv.DictWriter(f, fieldnames=list(rows[0].keys()))
        w.writeheader()
        w.writerows(rows)
    import statistics
    for key in ("fixed_rate2", "fixed_rate2_1slot", "opt_rate2"):
        v = [r[key] for r in rows if np.isfinite(r[key])]
        print(key, "nominal", round(rows[0][key]), "median", round(statistics.median(v)),
              "p10-p90", np.percentile(v, [10, 90]).round(), "in 4800-5600:",
              sum(4800 <= x <= 5600 for x in v), "/", len(rows))
