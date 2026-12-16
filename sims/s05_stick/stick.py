"""S05: the measuring stick. Bandwidth ceiling on single-stream decode and capacity fit for a 70 GB model.

Model [model]: generating one token at batch 1 reads every weight once, plus the KV cache of the sequence.
  ceiling_tokens_per_s = bandwidth / (weight_bytes + kv_bytes_per_token_of_context * context)
  with batch B: tokens_per_s = B * bandwidth / (weight_bytes + B * kv * context), fits if weight + B*kv*ctx <= capacity.
Validation: measured single-stream text generation (tg128, batch 1) for Llama 2 7B on Apple M-series chips
(llama.cpp discussion #4167, ggerganov, 2023-11-22, build 8e672ef; table copied verbatim in
docs/studies/s05_stick.md, source S-ST05-01). Criterion (preregistered): ceiling above each measurement, within ~2x
for the memory-bound cases.
Usage: python3 sims/s05_stick/stick.py  -> results/s05_stick/{validation.csv,ceilings.csv,batch.csv}
"""
import csv
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
OUT = ROOT / "results/s05_stick"
GiB = 2**30

# Llama 2 7B file sizes from the llama-bench output in the source (GiB): F16, Q8_0, Q4_0.
SIZES = {"F16": 12.55 * GiB, "Q8_0": 6.67 * GiB, "Q4_0": 3.56 * GiB}
# chip, GPU cores, bandwidth GB/s (as listed in the source, Apple spec), TG t/s F16, Q8_0, Q4_0 (None = blank)
MEASURED = [
    ("M1", 8, 68, None, 7.91, 14.15), ("M1 Pro", 16, 200, 12.75, 22.34, 36.41),
    ("M1 Max", 32, 400, 23.03, 40.2, 61.19), ("M1 Ultra", 64, 800, 37.01, 59.87, 83.73),
    ("M2", 10, 100, 6.72, 12.21, 21.91), ("M2 Pro", 19, 200, 13.06, 23.01, 38.86),
    ("M2 Max", 38, 400, 24.65, 41.83, 65.95), ("M2 Ultra", 76, 800, 41.02, 66.64, 94.27),
    ("M3", 10, 100, None, 12.27, 21.34), ("M3 Pro", 18, 150, 9.89, 17.53, 30.74),
    ("M3 Max", 40, 400, 25.09, 42.75, 66.31), ("M3 Ultra", 80, 800, 39.78, 63.93, 92.14),
    ("M4", 10, 120, 7.43, 13.54, 24.11), ("M4 Pro", 20, 273, 17.18, 30.69, 50.74),
    ("M4 Max", 40, 546, 31.64, 54.05, 83.06),
]

# The 70 GB job: Llama 3.3 70B at one byte per parameter (S-XC-35); KV cache 320 KiB per token of context at FP16
# (80 layers x 8 KV heads x 128 dims x 2 (K,V) x 2 bytes = 327,680 B; S-XC-35).
W70 = 70.6e9
KV = 327_680
# Example systems (bandwidth GB/s, capacity GB, tag/source as in docs/story.md S05).
SYSTEMS = [
    ("Phone, LPDDR5X 64-bit", 84.8, 24, "S-XC-33 (TV)"),
    ("Laptop, on-package LPDDR5X 512-bit", 546, 128, "S-XC-32 / S-LP-28"),
    ("Server socket, 12 x DDR5-6400 RDIMM", 614.4, 1536, "S-DDR-23 (capacity: 12 x 128 GB, example)"),
    ("Server socket, 16 x MRDIMM-12800", 1638.4, 2048, "S-DDR-22 (capacity: 16 x 128 GB, example)"),
    ("Graphics card, GDDR7 512-bit, 32 GB", 1792, 32, "S-GD-09"),
    ("Workstation card, GDDR7 512-bit clamshell, 96 GB", 1792, 96, "S-GD-10"),
    ("Accelerator, HBM3E, 4.8 TB/s, 141 GB", 4800, 141, "S-XC-04"),
    ("Accelerator, HBM3E, 8 TB/s, 288 GB", 8000, 288, "S-HBM-23"),
]


def main():
    OUT.mkdir(parents=True, exist_ok=True)
    rows = []
    for chip, cores, bw, *tg in MEASURED:
        for (q, size), meas in zip(SIZES.items(), tg):
            if meas is None:
                continue
            ceil = bw * 1e9 / size
            rows.append({"chip": chip, "gpu_cores": cores, "bw_GBps": bw, "quant": q,
                         "model_GB": round(size / 1e9, 2), "ceiling_tps": round(ceil, 1),
                         "measured_tps": meas, "measured_over_ceiling": round(meas / ceil, 3)})
    with open(OUT / "validation.csv", "w", newline="") as f:
        w = csv.DictWriter(f, fieldnames=rows[0].keys()); w.writeheader(); w.writerows(rows)
    above = all(r["measured_over_ceiling"] <= 1.0 for r in rows)
    by_q = {}
    for r in rows:
        by_q.setdefault(r["quant"], []).append(r["measured_over_ceiling"])
    print(f"validation: {len(rows)} points; ceiling above every measurement: {above}")
    for q, v in by_q.items():
        print(f"  {q:5s} measured/ceiling min {min(v):.2f} median {sorted(v)[len(v)//2]:.2f} max {max(v):.2f}")

    ce = []
    for name, bw, cap, src in SYSTEMS:
        fits = W70 / 1e9 <= cap
        ce.append({"system": name, "bw_GBps": bw, "capacity_GB": cap, "fits_70GB": fits,
                   "seconds_to_read_70GB": round(W70 / (bw * 1e9), 3),
                   "ceiling_tps_ctx0": round(bw * 1e9 / W70, 1) if fits else "",
                   "ceiling_tps_ctx8k": round(bw * 1e9 / (W70 + KV * 8192), 1) if fits else "",
                   "source": src})
    with open(OUT / "ceilings.csv", "w", newline="") as f:
        w = csv.DictWriter(f, fieldnames=ce[0].keys()); w.writeheader(); w.writerows(ce)
    for r in ce:
        print(f"  {r['system']:52s} {r['bw_GBps']:7.0f} GB/s {r['capacity_GB']:5} GB fits={r['fits_70GB']!s:5} "
              f"{r['seconds_to_read_70GB']:7.3f} s/read ceiling {r['ceiling_tps_ctx0']} t/s")

    # Batching: aggregate ceiling and capacity limit at 8k context, for the two accelerators and the server socket.
    bt = []
    for name, bw, cap, _ in SYSTEMS:
        if W70 / 1e9 > cap:
            continue
        for b in (1, 2, 4, 8, 16, 32, 64, 128, 256):
            need = W70 + b * KV * 8192
            bt.append({"system": name, "batch": b, "bytes_per_step_GB": round(need / 1e9, 1),
                       "fits": need / 1e9 <= cap, "aggregate_ceiling_tps": round(b * bw * 1e9 / need, 1)})
    with open(OUT / "batch.csv", "w", newline="") as f:
        w = csv.DictWriter(f, fieldnames=bt[0].keys()); w.writeheader(); w.writerows(bt)
    for name in {r["system"] for r in bt}:
        last = [r for r in bt if r["system"] == name and r["fits"]][-1]
        print(f"  max batch that fits at 8k ctx, {name}: {last['batch']} -> {last['aggregate_ceiling_tps']} t/s aggregate")


if __name__ == "__main__":
    main()
