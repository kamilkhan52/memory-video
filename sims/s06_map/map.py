"""S06: the map. Capacity (GB) against bandwidth (GB/s) per attach point and per processor, from data/memory_types.yaml.

Every point is read from the merged landscape table (value, tag and source id carried along); ranges are kept as
[low, high] so the chart can draw boxes, not dots. Prices are NOT included yet (preregistered drop condition: price
sources must be verified in full text first). Usage: python3 sims/s06_map/map.py -> results/s06_map/{attach,systems}.csv
and a draft PNG (the video draws its own chart).
"""
import csv
from pathlib import Path

import yaml

ROOT = Path(__file__).resolve().parents[2]
OUT = ROOT / "results/s06_map"
D = {e["id"]: e for e in yaml.safe_load(open(ROOT / "data/memory_types.yaml"))}


def get(eid, *path):
    node = D[eid]
    for p in path:
        node = node.get(p) if isinstance(node, dict) else None
        if node is None:
            raise KeyError(f"{eid}.{'.'.join(path)} missing")
    return node


def rng(v):
    return (float(v[0]), float(v[1])) if isinstance(v, list) else (float(v), float(v))


# Attach point = the unit a designer adds to a system: one module, one soldered device, one stack, one CXL device.
# (label, family, id for bandwidth, bw path, id for capacity, cap path, status, note)
ATTACH = [
    ("DDR5 RDIMM", "DDR", "ddr5_rdimm", ("bandwidth", "per_module_GBps"), "ddr5_rdimm", ("capacity", "module_GB"), "shipping", "one module, 4800-9200 MT/s"),
    ("DDR5 3DS RDIMM", "DDR", "ddr5_rdimm", ("bandwidth", "per_module_GBps"), "ddr5_3ds_rdimm", ("capacity", "module_GB"), "shipping", "bandwidth as RDIMM"),
    ("DDR5 MRDIMM (12800)", "DDR", "ddr5_mrdimm_gen2", ("bandwidth", "per_module_GBps"), "ddr5_mrdimm_gen1", ("capacity", "module_GB"), "sampling/shipping", "capacity range of gen 1 modules"),
    ("DDR5 UDIMM/SODIMM", "DDR", "ddr5_udimm_sodimm", ("bandwidth", "per_module_GBps"), "ddr5_camm2", ("capacity", "module_GB"), "shipping", "client capacity range taken from CAMM2 row (8-128 GB)"),
    ("LPCAMM2", "LPDDR", "lpcamm2", ("bandwidth", "per_module_GBps"), "lpcamm2", ("capacity", "module_GB"), "shipping", "128-bit LPDDR5X module"),
    ("SOCAMM2", "LPDDR", "socamm2", ("bandwidth", "per_module_GBps"), "socamm2", ("capacity", "module_GB"), "shipping", "128-bit LPDDR5X server module"),
    ("GDDR6 device", "GDDR", "gddr6", ("bandwidth", "per_device_GBps"), "gddr6", ("capacity", "device_or_stack_GB"), "shipping", "x32 device"),
    ("GDDR7 device", "GDDR", "gddr7", ("bandwidth", "per_device_GBps"), "gddr7", ("capacity", "device_or_stack_GB"), "shipping", "x32 device"),
    ("HBM3E stack", "HBM", "hbm3e", ("bandwidth", "per_module_GBps"), "hbm3e", ("capacity", "device_or_stack_GB"), "shipping", "1024-bit stack"),
    ("HBM4 stack", "HBM", "hbm4", ("bandwidth", "per_module_GBps"), "hbm4", ("capacity", "device_or_stack_GB"), "shipping (2026)", "2048-bit stack"),
    ("CXL E3.S expander", "CXL", "cxl_type3_e3s_module", ("bandwidth", "per_module_GBps"), "cxl_type3_e3s_module", ("capacity", "module_GB"), "shipping", "x8 PCIe 5 link"),
    ("CXL add-in card", "CXL", "cxl_aic_expander", ("bandwidth", "per_module_GBps"), "cxl_aic_expander", ("capacity", "module_GB"), "shipping", "card with DIMM slots"),
    ("High Bandwidth Flash stack", "flash", "hbf", ("bandwidth", "per_device_GBps"), "hbf", ("capacity", "device_or_stack_GB"), "planned (samples 2027)", "vendor target"),
]
SYSTEMS = [
    ("Laptop SoC, on-package LPDDR5X (M4 Max)", "LPDDR", "apple_m4_max"),
    ("Desktop/workstation SoC, LPDDR5X 512-bit (M3 Ultra)", "LPDDR", "apple_m3_ultra"),
    ("PC APU, LPDDR5X 256-bit (Strix Halo)", "LPDDR", "amd_strix_halo"),
    ("Server CPU, LPDDR5X (Grace)", "LPDDR", "nvidia_grace_lpddr5x"),
    ("Server CPU, SOCAMM2 (Vera)", "LPDDR", "nvidia_vera_socamm2"),
    ("Server socket, 12 ch DDR5 (EPYC 9005)", "DDR", "amd_epyc_9005_memory"),
    ("Server socket, 16 ch MRDIMM (EPYC 9006)", "DDR", "amd_epyc_9006_memory"),
    ("Server socket, Xeon 6", "DDR", "intel_xeon6_memory"),
    ("Console, GDDR6 (PS5)", "GDDR", "ps5_gddr6"),
    ("Graphics card, GDDR7 (RTX 5090)", "GDDR", "rtx5090_gddr7"),
    ("Workstation card, GDDR7 clamshell (RTX PRO 6000)", "GDDR", "rtx_pro_6000_gddr7"),
    ("Accelerator, HBM3 (H100)", "HBM", "nvidia_h100_hbm"),
    ("Accelerator, HBM3E (B300)", "HBM", "nvidia_b300_hbm"),
    ("Accelerator, HBM4 (MI455X, announced)", "HBM", "amd_mi455x_hbm"),
]


def vo(eid, path):
    node = get(eid, *path)
    return node, rng(node["v"])


def main():
    OUT.mkdir(parents=True, exist_ok=True)
    rows = []
    for label, fam, bid, bpath, cid, cpath, status, note in ATTACH:
        b, (blo, bhi) = vo(bid, bpath)
        c, (clo, chi) = vo(cid, cpath)
        rows.append({"attach": label, "family": fam, "GB_lo": clo, "GB_hi": chi, "GBps_lo": blo, "GBps_hi": bhi,
                     "bw_tag": b.get("tag"), "bw_src": b.get("src"), "cap_tag": c.get("tag"), "cap_src": c.get("src"),
                     "status": status, "note": note})
    with open(OUT / "attach.csv", "w", newline="") as f:
        w = csv.DictWriter(f, fieldnames=rows[0].keys()); w.writeheader(); w.writerows(rows)
    srows = []
    for label, fam, eid in SYSTEMS:
        b, (blo, bhi) = vo(eid, ("bandwidth", "per_module_GBps"))
        c, (clo, chi) = vo(eid, ("capacity", "module_GB"))
        srows.append({"system": label, "family": fam, "GB_lo": clo, "GB_hi": chi, "GBps_lo": blo, "GBps_hi": bhi,
                      "GBps_per_GB_hi_cap": round(bhi / chi, 2), "s_to_read_all": round(chi / bhi, 3), "bw_tag": b.get("tag"), "bw_src": b.get("src"),
                      "cap_tag": c.get("tag"), "cap_src": c.get("src")})
    with open(OUT / "systems.csv", "w", newline="") as f:
        w = csv.DictWriter(f, fieldnames=srows[0].keys()); w.writeheader(); w.writerows(srows)
    for r in rows:
        print(f"{r['attach']:28s} {r['GB_lo']:7.0f}-{r['GB_hi']:<7.0f} GB  {r['GBps_lo']:7.0f}-{r['GBps_hi']:<7.0f} GB/s  {r['status']}")
    print()
    for r in srows:
        print(f"{r['system']:52s} {r['GB_lo']:6.0f}-{r['GB_hi']:<6.0f} GB {r['GBps_lo']:7.0f}-{r['GBps_hi']:<7.0f} GB/s  {r['GBps_per_GB_hi_cap']} GB/s per GB")
    try:
        import matplotlib
        matplotlib.use("Agg")
        import matplotlib.pyplot as plt
        col = {"DDR": "#2a5db0", "LPDDR": "#1f9a6e", "GDDR": "#e07a1f", "HBM": "#8a46b0", "CXL": "#4f6f7f", "flash": "#7a7a7a"}
        fig, axs = plt.subplots(1, 2, figsize=(15, 6.5))
        for ax, data, key in ((axs[0], rows, "attach"), (axs[1], srows, "system")):
            for r in data:
                x0, x1, y0, y1 = r["GB_lo"], r["GB_hi"], r["GBps_lo"], r["GBps_hi"]
                ax.add_patch(plt.Rectangle((x0, y0), max(x1 - x0, x0 * 0.08), max(y1 - y0, y0 * 0.08),
                                           color=col[r["family"]], alpha=0.35))
                ax.text(x1 * 1.08, (y0 * y1) ** 0.5, r[key].split(",")[0] if key == "system" else r[key], fontsize=7.5,
                        color=col[r["family"]], va="center")
            for t in (0.01, 0.1, 1, 10, 100):
                xs = [0.5, 2e4]
                ax.plot(xs, [x / t for x in xs], color="0.6", lw=0.7, ls=":")
                ax.text(3e3 if key == "system" else 6e3, (3e3 if key == "system" else 6e3) / t, f"{t:g} s", fontsize=7, color="0.45")
            ax.set_xscale("log"); ax.set_yscale("log"); ax.set_xlabel("capacity, GB"); ax.set_ylabel("bandwidth, GB/s")
            ax.grid(True, which="both", alpha=0.2)
        axs[0].set_xlim(0.5, 1e4); axs[0].set_ylim(10, 1e4); axs[0].set_title("per attach point (one module, device or stack)")
        axs[1].set_xlim(10, 1e4); axs[1].set_ylim(100, 5e4); axs[1].set_title("per processor")
        fig.tight_layout(); fig.savefig(OUT / "map_draft.png", dpi=110)
    except ImportError:
        pass


if __name__ == "__main__":
    main()
