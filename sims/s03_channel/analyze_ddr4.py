"""Score the DDR4 band against S-DDR-32 and write results/s03_channel/ddr4_validation.json.

Criterion (preregistered, story.md S03): with one parameter set, each of 159 / 103 / 56 mV (RDIMM, reads,
2400 MT/s, 1/2/3 DPC) reproduced within about 25 %. Scored here:
  strict : all three model margins within +-25 % of the measured values;
  steps  : both step ratios (2DPC/1DPC = 0.648, 3DPC/2DPC = 0.544) within +-25 % (absolute level free).
Out-of-sample checks for any set that passes: RDIMM at 2133 (164/122/70) and buffered (LRDIMM) at 2400
(159/117/84), same parameters.
"""
import csv, json, os
import numpy as np

HERE = os.path.dirname(__file__)
OUT = os.path.join(HERE, "..", "..", "results", "s03_channel")
MEAS = np.array([159.0, 103.0, 56.0])
MEAS_2133 = np.array([164.0, 122.0, 70.0])
MEAS_LR = np.array([159.0, 117.0, 84.0])


def load():
    with open(os.path.join(OUT, "ddr4_band.csv")) as f:
        return [{k: float(v) for k, v in r.items()} for r in csv.DictReader(f)]


def score(rows, variant):
    m = np.array([[r[f"{variant}_rdimm_2400_{d}"] for d in (1, 2, 3)] for r in rows])
    rel = m / MEAS - 1
    strict = np.all(np.abs(rel) <= 0.25, axis=1)
    with np.errstate(divide="ignore", invalid="ignore"):
        s1 = (m[:, 1] / m[:, 0]) / (MEAS[1] / MEAS[0]) - 1
        s2 = (m[:, 2] / m[:, 1]) / (MEAS[2] / MEAS[1]) - 1
    steps = (np.abs(s1) <= 0.25) & (np.abs(s2) <= 0.25) & (m[:, 2] > 0)
    err = np.max(np.abs(rel), axis=1)
    best = int(np.argmin(err))
    out = dict(variant=variant, n=len(rows),
               nominal_mV=m[0].round(1).tolist(), nominal_rel_err=rel[0].round(3).tolist(),
               p10_mV=np.percentile(m, 10, axis=0).round(1).tolist(),
               p50_mV=np.percentile(m, 50, axis=0).round(1).tolist(),
               p90_mV=np.percentile(m, 90, axis=0).round(1).tolist(),
               frac_strict=float(strict.mean()), frac_steps=float(steps.mean()),
               nominal_steps=[float(m[0, 1] / m[0, 0]), float(m[0, 2] / m[0, 1])],
               median_steps=[float(np.nanmedian(m[:, 1] / m[:, 0])), float(np.nanmedian(m[:, 2] / m[:, 1]))],
               best_sample=int(rows[best]["sample"]), best_mV=m[best].round(1).tolist(),
               best_max_rel_err=float(err[best]))
    if variant == "fixed":
        b = rows[best]
        out["best_out_of_sample_2133_mV"] = [round(b[f"fixed_rdimm_2133_{d}"], 1) for d in (1, 2, 3)]
        out["best_out_of_sample_LR2400_mV"] = [round(b[f"fixed_buffered_2400_{d}"], 1) for d in (1, 2, 3)]
        idx = np.where(strict)[0]
        if len(idx):
            m21 = np.array([[rows[i][f"fixed_rdimm_2133_{d}"] for d in (1, 2, 3)] for i in idx])
            mlr = np.array([[rows[i][f"fixed_buffered_2400_{d}"] for d in (1, 2, 3)] for i in idx])
            out["passing_sets_2133_within25"] = float(np.mean(np.all(np.abs(m21 / MEAS_2133 - 1) <= 0.25, axis=1)))
            out["passing_sets_LR_within25"] = float(np.mean(np.all(np.abs(mlr / MEAS_LR - 1) <= 0.25, axis=1)))
    else:
        b = rows[best]
        out["best_out_of_sample_LR2400_mV"] = [round(b[f"opt_buffered_2400_{d}"], 1) for d in (1, 2, 3)]
    return out


if __name__ == "__main__":
    rows = load()
    res = {v: score(rows, v) for v in ("fixed", "opt")}
    # LRDIMM (buffered) band, both variants
    for v in ("fixed", "opt"):
        lr = np.array([[r[f"{v}_buffered_2400_{d}"] for d in (1, 2, 3)] for r in rows])
        res[v]["LR_nominal_mV"] = lr[0].round(1).tolist()
        res[v]["LR_p10_p50_p90_mV"] = np.percentile(lr, [10, 50, 90], axis=0).round(1).tolist()
    # which inputs drive the 3DPC margin (rank correlation, fixed variant)
    keys = [k for k in rows[0] if not k.startswith(("fixed_", "opt_", "sample"))]
    y = np.array([r["fixed_rdimm_2400_3"] for r in rows[1:]])
    def rank(a):
        return np.argsort(np.argsort(a))
    corr = {}
    for k in keys:
        x = np.array([r[k] for r in rows[1:]])
        if np.std(x) > 0:
            corr[k] = round(float(np.corrcoef(rank(x), rank(y))[0, 1]), 2)
    res["rank_corr_3dpc_fixed"] = dict(sorted(corr.items(), key=lambda kv: -abs(kv[1])))
    with open(os.path.join(OUT, "ddr4_validation.json"), "w") as f:
        json.dump(res, f, indent=1)
    print(json.dumps(res, indent=1))
