"""Figures and small CSVs for the study note (results/s03_channel/).
  ddr4_validation.png      model bands vs the measured S-DDR-32 margins
  ddr5_derate.png          nominal 1DPC / 2DPC eye-opening curves and the derating rule
  eye_vs_rate.png          five topologies, nominal + p10-p90 band (from sweep.py)
  pulse_ddr4_dpc.csv/.png  nominal pulse responses at the host for 1/2/3 DIMMs (illustrative: shows the echoes)
"""
import csv, os, json
import numpy as np
import matplotlib
matplotlib.use("Agg")
import matplotlib.pyplot as plt
import params as P
import evalch as E
import topologies as tp
import channel as ch

OUT = os.path.join(os.path.dirname(__file__), "..", "..", "results", "s03_channel")
plt.rcParams.update({"font.size": 11, "axes.spines.top": False, "axes.spines.right": False})
TAG = "[sim] S03 channel sketch, sims/s03_channel"


def rd(name):
    with open(os.path.join(OUT, name)) as f:
        return [{k: (float(v) if k != "topology" and k != "eq" and k != "threshold" else v) for k, v in r.items()}
                for r in csv.DictReader(f)]


def fig_ddr4():
    rows = rd("ddr4_band.csv")
    meas = {"rdimm": [159, 103, 56], "buffered": [159, 117, 84]}
    fig, axs = plt.subplots(1, 2, figsize=(11, 4.2), sharey=True)
    for ax, mod, title in zip(axs, ("rdimm", "buffered"), ("RDIMM (2 DRAM loads per DIMM)", "LRDIMM (1 buffer load per DIMM)")):
        x = np.array([1, 2, 3])
        ax.plot(x, meas[mod], "ko-", lw=2, label="measured (S-DDR-32)")
        for off, var, col in ((-0.08, "fixed", "#c0392b"), (0.08, "opt", "#2471a3")):
            m = np.array([[r[f"{var}_{mod}_2400_{d}"] for d in (1, 2, 3)] for r in rows])
            lo, med, hi = np.percentile(m, [10, 50, 90], axis=0)
            ax.errorbar(x + off, med, yerr=[med - lo, hi - med], fmt="s", color=col, capsize=4,
                        label=f"model, ODT {'fixed' if var == 'fixed' else 'per population'}: median, p10-p90")
            ax.plot(x + off, m[0], "x", color=col, ms=9, label=f"  nominal set, ODT {'fixed' if var == 'fixed' else 'per population'}")
        ax.axhline(0, color="0.6", lw=0.8)
        ax.set_xticks(x); ax.set_xlabel("DIMMs per channel"); ax.set_title(title, fontsize=11)
    axs[0].set_ylabel("read margin to mask at 2400 MT/s (mV)")
    axs[0].legend(fontsize=8, loc="upper right")
    fig.suptitle("DDR4 read-eye margin: measured vs channel sketch  " + TAG, fontsize=9)
    fig.tight_layout(); fig.savefig(os.path.join(OUT, "ddr4_validation.png"), dpi=130); plt.close(fig)


def fig_ddr5():
    r = rd("ddr5_derate.csv")[0]
    rates = sorted({int(k.split("_")[1]) for k in r if k.startswith("c1_")})
    c1 = [r[f"c1_{x}"] for x in rates]; c2 = [r[f"c2_{x}"] for x in rates]
    fig, ax = plt.subplots(figsize=(7, 4))
    ax.plot(rates, c1, "-", color="#2471a3", label="1 DIMM per channel")
    ax.plot(rates, c2, "-", color="#c0392b", label="2 DIMMs per channel")
    need = np.interp(6400, rates, c1)
    ax.axhline(need, color="0.4", ls="--", lw=1, label="opening of 1DPC at 6400 (rule)")
    ax.axvline(5200, color="k", ls=":", lw=1, label="platform 2DPC speed 5200 (S-DDR-27)")
    ax.axvline(r["fixed_rate2"], color="#c0392b", ls=":", lw=1, label=f"model 2DPC speed {r['fixed_rate2']:.0f}")
    ax.set_xlabel("data rate (MT/s)"); ax.set_ylabel("worst-case eye opening (mV)")
    ax.set_title("DDR5 RDIMM reads, nominal set, 4-tap DFE  " + TAG, fontsize=8)
    ax.legend(fontsize=8); fig.tight_layout(); fig.savefig(os.path.join(OUT, "ddr5_derate.png"), dpi=130); plt.close(fig)


def fig_sweep():
    rows = rd("eye_vs_rate.csv")
    names = {"ddr5_2dpc": "DDR5, 2 DIMMs/ch", "ddr5_1dpc": "DDR5, 1 DIMM/ch", "ddr5_buf_1dpc": "buffered module, 1/ch",
             "ddr5_buf_2dpc": "buffered module, 2/ch", "gddr_p2p": "soldered point-to-point (GDDR6-like)",
             "hbm_interposer": "interposer wire (HBM-like)"}
    cols = {"ddr5_2dpc": "#c0392b", "ddr5_1dpc": "#e67e22", "ddr5_buf_1dpc": "#8e44ad", "ddr5_buf_2dpc": "#bb8fce",
            "gddr_p2p": "#27ae60", "hbm_interposer": "#2471a3"}
    fig, axs = plt.subplots(1, 2, figsize=(12, 4.5), sharey=True)
    for ax, kind in zip(axs, ("raw", "eq")):
        for nm in names:
            rr = [x for x in rows if x["topology"] == nm]
            g = np.array([x["rate_gbps"] for x in rr])
            ax.fill_between(g, [x[f"{kind}_p10_mV"] for x in rr], [x[f"{kind}_p90_mV"] for x in rr], color=cols[nm], alpha=0.15)
            ax.plot(g, [x[f"{kind}_nom_mV"] for x in rr], color=cols[nm], label=names[nm])
        ax.set_xscale("log"); ax.set_ylim(0, None); ax.set_xlabel("data rate per pin (Gb/s)")
        ax.set_title("raw channel, no equalisation" if kind == "raw" else "with the family's DFE (DDR5 4-tap, GDDR6 1-tap, HBM none)", fontsize=10)
        ax.set_xticks([2, 4, 8, 16, 32]); ax.set_xticklabels(["2", "4", "8", "16", "32"])
    axs[0].set_ylabel("worst-case eye opening, 0.2-UI window (mV)")
    axs[0].legend(fontsize=8)
    fig.suptitle("Eye opening vs data rate, nominal line and p10-p90 band over input brackets  " + TAG, fontsize=9)
    fig.tight_layout(); fig.savefig(os.path.join(OUT, "eye_vs_rate.png"), dpi=130); plt.close(fig)


def pulse_ddr4():
    """Nominal DDR4 parameters with the per-population ODT the optimiser picked for the nominal set."""
    p = P.nominal(P.BOARD, P.DDR4)
    odt = {1: dict(rtt_park=float("inf"), rtt_host=60.0), 2: dict(rtt_nom=34.0, rtt_park=float("inf"), rtt_host=60.0),
           3: dict(rtt_nom=34.0, rtt_park=float("inf"), rtt_host=60.0)}
    ui = 1 / 2400e6
    fig, ax = plt.subplots(figsize=(8, 4))
    cols = ["#2471a3", "#e67e22", "#c0392b"]
    out = {}
    for d in (1, 2, 3):
        q = dict(p, **odt[d])
        H, amp = E.transfer(tp.ddr_read(q, 3, d, 0, "rdimm"))       # read from the far DIMM
        t, pr = ch.pulse_response(H, ui, amp, q["rise_ps"] * 1e-12)
        t0 = ch.T_LAUNCH
        sel = (t >= t0) & (t <= t0 + 6e-9)
        out[d] = (1e12 * (t[sel] - t0), 1e3 * pr[sel])
        ax.plot(out[d][0] / 1e3, out[d][1], color=cols[d - 1], label=f"{d} DIMM{'s' if d > 1 else ''} per channel")
    ax.set_xlabel("time after the DRAM launches a one-bit pulse (ns)"); ax.set_ylabel("voltage at the processor pin (mV)")
    ax.set_title("DDR4-2400 read, one-bit pulse from the far DIMM, nominal inputs (illustrative)  " + TAG, fontsize=8)
    ax.legend(fontsize=9); fig.tight_layout(); fig.savefig(os.path.join(OUT, "pulse_ddr4_dpc.png"), dpi=130); plt.close(fig)
    with open(os.path.join(OUT, "pulse_ddr4_dpc.csv"), "w") as f:
        f.write("# " + TAG + "; DDR4-2400 read pulse response at the host pin, nominal inputs, NOT validated (see docs/studies/s03_channel.md)\n")
        f.write("t_ps,v_1dpc_mV,v_2dpc_mV,v_3dpc_mV\n")
        for i in range(0, len(out[1][0]), 5):
            f.write(f"{out[1][0][i]:.0f},{out[1][1][i]:.2f},{out[2][1][i]:.2f},{out[3][1][i]:.2f}\n")


if __name__ == "__main__":
    fig_ddr4()
    if os.path.exists(os.path.join(OUT, "ddr5_derate.csv")):
        fig_ddr5()
    if os.path.exists(os.path.join(OUT, "eye_vs_rate.csv")):
        fig_sweep()
    pulse_ddr4()
    print("ok")
