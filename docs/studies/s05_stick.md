# S05: the measuring stick (token ceiling and tiers)

**Verdict: IN.** The bandwidth ceiling (bandwidth ÷ bytes read per token) sits above all 43 public measurements, and
the memory-bound cases (F16 and Q8_0) reach 54–91 % of it (median 83 % F16, 80 % Q8_0), inside the preregistered
"within about 2×". The stick appears in scenes 0.2, 2.8, 3.3, 3.5 and 4.6, always worded as a **ceiling** ("at most").

## Question (preregistered, `docs/story.md` §5)
For a 70 GB job, what are the capacity fit and the bandwidth ceiling in tokens per second on each example system, and
how do batching and the KV cache move the balance between bandwidth and capacity?

## Method `[model]` (`sims/s05_stick/stick.py`)
At batch 1, generating one token reads every weight once plus the sequence's KV cache:
ceiling = bandwidth ÷ (weight bytes + KV bytes per token of context × context). With batch B: B × bandwidth ÷
(weights + B × KV × context), and it fits only if weights + B × KV × context ≤ capacity. Compute, software and
interconnect are ignored: it is an upper bound, never a prediction.

Inputs: Llama 3.3 70B at one byte per parameter, 70.6 GB; KV cache 320 KiB per token of context at FP16 (80 layers ×
8 KV heads × 128 × 2 × 2 B) (S-XC-35). System bandwidths and capacities: table below, sources as given.

## Validation
Source **S-ST05-01**: llama.cpp discussion #4167, "Performance of llama.cpp on Apple Silicon M-series", ggerganov,
2023-11-22, https://github.com/ggml-org/llama.cpp/discussions/4167 (full text of the post read 2026-12-15 via
fetch). Quotes: "`TG` means "text-generation" (`bs = 1`), `t/s` means "tokens per second""; "we are evaluating the
performance against the same build 8e672ef (2023 Nov 21)"; model sizes "llama 7B mostly F16 12.55 GiB", "Q8_0
6.67 GiB", "Q4_0 3.56 GiB". Bandwidths are the table's listed values (Apple specifications). Tag `[measured, community
benchmark]`; the newer build (2026-08-25) is faster (M2 Ultra 76-core F16 41.02 → 49.55 t/s), i.e. closer to the
ceiling, which only strengthens the check.

| Chip | Bandwidth GB/s | Weights | Model GB | Ceiling t/s | Measured t/s | Measured / ceiling |
|---|---|---|---|---|---|---|
| M1 (8-core GPU) | 68 | Q8_0 | 7.16 | 9.5 | 7.91 | 0.83 |
| M1 (8-core GPU) | 68 | Q4_0 | 3.82 | 17.8 | 14.15 | 0.80 |
| M1 Pro (16-core GPU) | 200 | F16 | 13.48 | 14.8 | 12.75 | 0.86 |
| M1 Pro (16-core GPU) | 200 | Q8_0 | 7.16 | 27.9 | 22.34 | 0.80 |
| M1 Pro (16-core GPU) | 200 | Q4_0 | 3.82 | 52.3 | 36.41 | 0.70 |
| M1 Max (32-core GPU) | 400 | F16 | 13.48 | 29.7 | 23.03 | 0.78 |
| M1 Max (32-core GPU) | 400 | Q8_0 | 7.16 | 55.9 | 40.2 | 0.72 |
| M1 Max (32-core GPU) | 400 | Q4_0 | 3.82 | 104.6 | 61.19 | 0.58 |
| M1 Ultra (64-core GPU) | 800 | F16 | 13.48 | 59.4 | 37.01 | 0.62 |
| M1 Ultra (64-core GPU) | 800 | Q8_0 | 7.16 | 111.7 | 59.87 | 0.54 |
| M1 Ultra (64-core GPU) | 800 | Q4_0 | 3.82 | 209.3 | 83.73 | 0.40 |
| M2 (10-core GPU) | 100 | F16 | 13.48 | 7.4 | 6.72 | 0.91 |
| M2 (10-core GPU) | 100 | Q8_0 | 7.16 | 14.0 | 12.21 | 0.87 |
| M2 (10-core GPU) | 100 | Q4_0 | 3.82 | 26.2 | 21.91 | 0.84 |
| M2 Pro (19-core GPU) | 200 | F16 | 13.48 | 14.8 | 13.06 | 0.88 |
| M2 Pro (19-core GPU) | 200 | Q8_0 | 7.16 | 27.9 | 23.01 | 0.82 |
| M2 Pro (19-core GPU) | 200 | Q4_0 | 3.82 | 52.3 | 38.86 | 0.74 |
| M2 Max (38-core GPU) | 400 | F16 | 13.48 | 29.7 | 24.65 | 0.83 |
| M2 Max (38-core GPU) | 400 | Q8_0 | 7.16 | 55.9 | 41.83 | 0.75 |
| M2 Max (38-core GPU) | 400 | Q4_0 | 3.82 | 104.6 | 65.95 | 0.63 |
| M2 Ultra (76-core GPU) | 800 | F16 | 13.48 | 59.4 | 41.02 | 0.69 |
| M2 Ultra (76-core GPU) | 800 | Q8_0 | 7.16 | 111.7 | 66.64 | 0.60 |
| M2 Ultra (76-core GPU) | 800 | Q4_0 | 3.82 | 209.3 | 94.27 | 0.45 |
| M3 (10-core GPU) | 100 | Q8_0 | 7.16 | 14.0 | 12.27 | 0.88 |
| M3 (10-core GPU) | 100 | Q4_0 | 3.82 | 26.2 | 21.34 | 0.82 |
| M3 Pro (18-core GPU) | 150 | F16 | 13.48 | 11.1 | 9.89 | 0.89 |
| M3 Pro (18-core GPU) | 150 | Q8_0 | 7.16 | 20.9 | 17.53 | 0.84 |
| M3 Pro (18-core GPU) | 150 | Q4_0 | 3.82 | 39.2 | 30.74 | 0.78 |
| M3 Max (40-core GPU) | 400 | F16 | 13.48 | 29.7 | 25.09 | 0.84 |
| M3 Max (40-core GPU) | 400 | Q8_0 | 7.16 | 55.9 | 42.75 | 0.77 |
| M3 Max (40-core GPU) | 400 | Q4_0 | 3.82 | 104.6 | 66.31 | 0.63 |
| M3 Ultra (80-core GPU) | 800 | F16 | 13.48 | 59.4 | 39.78 | 0.67 |
| M3 Ultra (80-core GPU) | 800 | Q8_0 | 7.16 | 111.7 | 63.93 | 0.57 |
| M3 Ultra (80-core GPU) | 800 | Q4_0 | 3.82 | 209.3 | 92.14 | 0.44 |
| M4 (10-core GPU) | 120 | F16 | 13.48 | 8.9 | 7.43 | 0.83 |
| M4 (10-core GPU) | 120 | Q8_0 | 7.16 | 16.8 | 13.54 | 0.81 |
| M4 (10-core GPU) | 120 | Q4_0 | 3.82 | 31.4 | 24.11 | 0.77 |
| M4 Pro (20-core GPU) | 273 | F16 | 13.48 | 20.3 | 17.18 | 0.85 |
| M4 Pro (20-core GPU) | 273 | Q8_0 | 7.16 | 38.1 | 30.69 | 0.81 |
| M4 Pro (20-core GPU) | 273 | Q4_0 | 3.82 | 71.4 | 50.74 | 0.71 |
| M4 Max (40-core GPU) | 546 | F16 | 13.48 | 40.5 | 31.64 | 0.78 |
| M4 Max (40-core GPU) | 546 | Q8_0 | 7.16 | 76.2 | 54.05 | 0.71 |
| M4 Max (40-core GPU) | 546 | Q4_0 | 3.82 | 142.8 | 83.06 | 0.58 |

Smaller models (Q4_0, 3.8 GB) sit further below the ceiling (40–84 %) because per-token compute and overheads weigh
more when there are fewer bytes to read: the stick is a ceiling, and it is closest for big models — which is the 70 GB
case the video uses.

## Results: the 70 GB job on the example systems `[model]`
| System | GB/s | GB | Fits 70 GB? | Seconds to read 70 GB | Ceiling t/s (short context) | Ceiling t/s (8k context) | Source |
|---|---|---|---|---|---|---|---|
| Phone, LPDDR5X 64-bit | 85 | 24 | no | 0.833 | — | — | S-XC-33 (TV) |
| Laptop, on-package LPDDR5X 512-bit | 546 | 128 | yes | 0.129 | 7.7 | 7.5 | S-XC-32 / S-LP-28 |
| Server socket, 12 x DDR5-6400 RDIMM | 614 | 1536 | yes | 0.115 | 8.7 | 8.4 | S-DDR-23 (capacity: 12 x 128 GB, example) |
| Server socket, 16 x MRDIMM-12800 | 1,638 | 2048 | yes | 0.043 | 23.2 | 22.4 | S-DDR-22 (capacity: 16 x 128 GB, example) |
| Graphics card, GDDR7 512-bit, 32 GB | 1,792 | 32 | no | 0.039 | — | — | S-GD-09 |
| Workstation card, GDDR7 512-bit clamshell, 96 GB | 1,792 | 96 | yes | 0.039 | 25.4 | 24.5 | S-GD-10 |
| Accelerator, HBM3E, 4.8 TB/s, 141 GB | 4,800 | 141 | yes | 0.015 | 68.0 | 65.5 | S-XC-04 |
| Accelerator, HBM3E, 8 TB/s, 288 GB | 8,000 | 288 | yes | 0.009 | 113.3 | 109.2 | S-HBM-23 |

Batching (results/s05_stick/batch.csv): capacity sets how many 8k-token conversations fit beside the weights (laptop
16, 96 GB card 8, 141 GB accelerator 16, 288 GB accelerator 64, server sockets 256+), bandwidth sets the aggregate
ceiling. Capacity buys batch; bandwidth buys speed. Batched ceilings ignore compute and are not for the screen without
that caveat; use at most as a one-line remark in Act 6.

## What goes on screen
- "At most N tokens per second": laptop ~8, server socket ~9, MRDIMM socket ~23, 96 GB card ~25, accelerators ~68 and
  ~113; phone and 32 GB card: does not fit. Speech rounds; screen shows the value and `[model]`.
- Validation line (optional, Act 0 or a footnote): "on real machines, measured speed reaches about 80 % of this
  ceiling" with the llama.cpp benchmark credited as text.
- Caveats: batch 1; ceiling, not prediction; one byte per parameter; system capacities for the server sockets are
  examples (12 or 16 × 128 GB).

## Open items
- Phone and laptop rows inherit "to verify" sources (S-XC-33, S-XC-32).
