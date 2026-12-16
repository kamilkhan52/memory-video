# S02: how much of pins × rate do you get?

**Verdict: IN (two mechanisms), refresh as a validated side number; per-bank refresh results excluded.**
Differences larger than 10 % of peak, each with a mechanism we can draw:
1. **Opening rows is the limit for scattered access.** If every 32–64 B access opens a new row (banks rotated
   perfectly, the best case for random traffic), one channel delivers only **50 %** of its pin bandwidth for DDR5-6400
   and LPDDR5-6400, **33 %** for an HBM3-6400 pseudo-channel and **27 %** for HBM4-8000 (no refresh, reads) `[sim]`.
   The limit is the activation rate (tRRD, tFAW: how many rows may open per window, a power-delivery limit) against
   how few bytes each opened row gives up. Faster pins make it worse: the array did not speed up (S01). This supports
   scene 1.3 ("speed comes from doing more at once") and 1.2 (the array is the slow part).
2. **Shared read/write wires cost turnaround.** Streaming with 50 % reads delivers 82 % of peak on DDR5-6400, 76 % on
   LPDDR5, 86 % on GDDR7 (preset not vendor-timed), 64 % on HBM3 and HBM4 (no refresh) `[sim]`. Every switch of
   direction idles the bus for tWTR/tRTW. Use in scene 5.1 (a serial link is full duplex; a DDR bus is not) and,
   optionally, 1.3.
3. **Refresh.** All-bank refresh takes 8 % (DDR5 16 Gb) and 11 % (DDR5 32 Gb) of streaming read bandwidth `[sim]`,
   matching the datasheet arithmetic 7.6 % and 10.5 % (S-DDR-01, S-BX-123). Bigger dies cost more refresh time.

Not used: **per-bank refresh** rows. For HBM3/HBM4 they come out *worse* than all-bank (e.g. HBM3 read stream 0.74 vs
0.89), the opposite of what per-bank refresh is for; likely an artifact of the in-order bank-rotating stream stalling
on the refreshing bank under this scheduler, not a property of the standard. DDR5 same-bank refresh (REFsb) and LPDDR6
per-bank refresh are not available in this Ramulator commit ("unknown command 'REFpb'"). Open item if the script
needs a same-bank number: use S-DDR-02 (+6–9 %) instead.

## Method `[sim]`
Ramulator 2.1, commit 38c51d4, on Cashew (`sims/s02_efficiency/sweep.py`, `sims/cashew/s02_sweep.sbatch`, job
869538, ~5 CPU-minutes). One channel (DDR5: one 32-bit sub-channel; HBM: one pseudo-channel group as the preset defines
it; GDDR7: one device channel), LatencyThroughputTrace frontend in streaming-only mode, 200,000 requests after 10,000
warm-up cycles, FR-FCFS (row-hit first), open-page policy. Patterns: "rowhit" = the standard's own streaming pattern
(32–64 columns per row, banks cycling fastest); "rowmiss" = one access per row. Read share 100/75/50 %. Refresh none /
all-bank / per-bank. Presets: DDR5_6400AN (16 and 32 Gb x8), LPDDR5_6400 (16 Gb x16; no LPDDR5X preset),
LPDDR6_10667_BL24, GDDR7_28000_PAM3 (**the preset says it is not a vendor timing table**: GDDR7 rows are indicative
only), HBM3_6400Mbps (16 Gb 8-high), HBM4_8000Mbps (32 Gb 8-high).

## Validation
- DDR5-6400 streaming read with all-bank refresh: 92 % of peak `[sim]` against 93.7 % measured on an 8-channel
  DDR5-6400 server (383.7 GB/s of 409.6, EPYC 9575F, MLC all-reads; the decode-chassis anchor,
  `~/decode-chassis/calib/memory/exp24_anchor.json`, source boston.co.uk). Within 2 %.
- HBM3 read stream with all-bank refresh: 89 % `[sim]` against 94 % of peak measured on an HBM3E accelerator read
  benchmark (S-XC-04). Within 5 %.
- Refresh loss: 8 % and 11 % `[sim]` against 7.6 % and 10.5 % from datasheet tRFC/tREFI (S-DDR-01, S-BX-123).
- Mixed traffic: the earlier project found Ramulator 2 15.3 % low on mixed read/write against measurement (older
  commit). Treat the turnaround losses as an upper bound on the effect; say "up to about a fifth" for DDR5, not the
  exact number.
- Not validated: random-access efficiency against a measurement. Real random traffic also suffers bank conflicts,
  so the 50/33/27 % numbers are best cases; present them as "at most half" / "at most a third".

## On screen
- Scene 1.3: one animated bar per family: streaming ≈ full; one access per row opened ≈ half (DDR5, LPDDR5) or a
  third (HBM3) `[sim]`, labelled "best case, one channel, Ramulator 2.1".
- Scene 5.1: DDR5 at 50 % writes ≈ 80 % of peak `[sim]` against a full-duplex serial link.
- Scene 1.1 (optional): refresh 8 % → 11 % from 16 to 32 Gb dies `[sim]` agreeing with the datasheet arithmetic.

## All results
| Standard | Pattern | Read % | Refresh | GB/s | Peak GB/s | Delivered / peak |
|---|---|---|---|---|---|---|
| DDR5-6400AN_16Gb_x8 | rowhit | 100 | allbank | 23.41 | 25.6 | 0.92 |
| DDR5-6400AN_16Gb_x8 | rowhit | 100 | none | 25.59 | 25.6 | 1.00 |
| DDR5-6400AN_16Gb_x8 | rowhit | 50 | allbank | 18.99 | 25.6 | 0.74 |
| DDR5-6400AN_16Gb_x8 | rowhit | 50 | none | 21.0 | 25.6 | 0.82 |
| DDR5-6400AN_16Gb_x8 | rowhit | 75 | allbank | 20.61 | 25.6 | 0.81 |
| DDR5-6400AN_16Gb_x8 | rowhit | 75 | none | 22.71 | 25.6 | 0.89 |
| DDR5-6400AN_16Gb_x8 | rowmiss | 100 | allbank | 11.71 | 25.6 | 0.46 |
| DDR5-6400AN_16Gb_x8 | rowmiss | 100 | none | 12.82 | 25.6 | 0.50 |
| DDR5-6400AN_16Gb_x8 | rowmiss | 50 | allbank | 11.64 | 25.6 | 0.46 |
| DDR5-6400AN_16Gb_x8 | rowmiss | 50 | none | 12.8 | 25.6 | 0.50 |
| DDR5-6400AN_16Gb_x8 | rowmiss | 75 | allbank | 11.66 | 25.6 | 0.46 |
| DDR5-6400AN_16Gb_x8 | rowmiss | 75 | none | 12.79 | 25.6 | 0.50 |
| DDR5-6400AN_32Gb_x8 | rowhit | 100 | allbank | 22.66 | 25.6 | 0.89 |
| DDR5-6400AN_32Gb_x8 | rowhit | 100 | none | 25.59 | 25.6 | 1.00 |
| DDR5-6400AN_32Gb_x8 | rowhit | 50 | allbank | 18.36 | 25.6 | 0.72 |
| DDR5-6400AN_32Gb_x8 | rowhit | 50 | none | 21.0 | 25.6 | 0.82 |
| DDR5-6400AN_32Gb_x8 | rowhit | 75 | allbank | 19.95 | 25.6 | 0.78 |
| DDR5-6400AN_32Gb_x8 | rowhit | 75 | none | 22.71 | 25.6 | 0.89 |
| DDR5-6400AN_32Gb_x8 | rowmiss | 100 | allbank | 11.34 | 25.6 | 0.44 |
| DDR5-6400AN_32Gb_x8 | rowmiss | 100 | none | 12.82 | 25.6 | 0.50 |
| DDR5-6400AN_32Gb_x8 | rowmiss | 50 | allbank | 11.26 | 25.6 | 0.44 |
| DDR5-6400AN_32Gb_x8 | rowmiss | 50 | none | 12.8 | 25.6 | 0.50 |
| DDR5-6400AN_32Gb_x8 | rowmiss | 75 | allbank | 11.28 | 25.6 | 0.44 |
| DDR5-6400AN_32Gb_x8 | rowmiss | 75 | none | 12.79 | 25.6 | 0.50 |
| GDDR7-28000_16Gb_x8 | rowhit | 100 | allbank | 24.82 | 28.02 | 0.89 |
| GDDR7-28000_16Gb_x8 | rowhit | 100 | none | 28.02 | 28.02 | 1.00 |
| GDDR7-28000_16Gb_x8 | rowhit | 100 | perbank | 23.75 | 28.02 | 0.85 |
| GDDR7-28000_16Gb_x8 | rowhit | 50 | allbank | 21.23 | 28.02 | 0.76 |
| GDDR7-28000_16Gb_x8 | rowhit | 50 | none | 24.07 | 28.02 | 0.86 |
| GDDR7-28000_16Gb_x8 | rowhit | 50 | perbank | 19.86 | 28.02 | 0.71 |
| GDDR7-28000_16Gb_x8 | rowhit | 75 | allbank | 22.87 | 28.02 | 0.82 |
| GDDR7-28000_16Gb_x8 | rowhit | 75 | none | 25.95 | 28.02 | 0.93 |
| GDDR7-28000_16Gb_x8 | rowhit | 75 | perbank | 21.56 | 28.02 | 0.77 |
| GDDR7-28000_16Gb_x8 | rowmiss | 100 | allbank | 8.68 | 28.02 | 0.31 |
| GDDR7-28000_16Gb_x8 | rowmiss | 100 | none | 9.85 | 28.02 | 0.35 |
| GDDR7-28000_16Gb_x8 | rowmiss | 100 | perbank | 6.78 | 28.02 | 0.24 |
| GDDR7-28000_16Gb_x8 | rowmiss | 50 | allbank | 7.87 | 28.02 | 0.28 |
| GDDR7-28000_16Gb_x8 | rowmiss | 50 | none | 8.84 | 28.02 | 0.32 |
| GDDR7-28000_16Gb_x8 | rowmiss | 50 | perbank | 6.91 | 28.02 | 0.25 |
| GDDR7-28000_16Gb_x8 | rowmiss | 75 | allbank | 8.12 | 28.02 | 0.29 |
| GDDR7-28000_16Gb_x8 | rowmiss | 75 | none | 9.14 | 28.02 | 0.33 |
| GDDR7-28000_16Gb_x8 | rowmiss | 75 | perbank | 7.06 | 28.02 | 0.25 |
| HBM3-6400_16Gb_8hi | rowhit | 100 | allbank | 45.59 | 51.2 | 0.89 |
| HBM3-6400_16Gb_8hi | rowhit | 100 | none | 51.07 | 51.2 | 1.00 |
| HBM3-6400_16Gb_8hi | rowhit | 100 | perbank | 37.75 | 51.2 | 0.74 |
| HBM3-6400_16Gb_8hi | rowhit | 50 | allbank | 29.46 | 51.2 | 0.57 |
| HBM3-6400_16Gb_8hi | rowhit | 50 | none | 32.96 | 51.2 | 0.64 |
| HBM3-6400_16Gb_8hi | rowhit | 50 | perbank | 24.16 | 51.2 | 0.47 |
| HBM3-6400_16Gb_8hi | rowhit | 75 | allbank | 36.57 | 51.2 | 0.71 |
| HBM3-6400_16Gb_8hi | rowhit | 75 | none | 40.87 | 51.2 | 0.80 |
| HBM3-6400_16Gb_8hi | rowhit | 75 | perbank | 29.99 | 51.2 | 0.59 |
| HBM3-6400_16Gb_8hi | rowmiss | 100 | allbank | 15.04 | 51.2 | 0.29 |
| HBM3-6400_16Gb_8hi | rowmiss | 100 | none | 17.09 | 51.2 | 0.33 |
| HBM3-6400_16Gb_8hi | rowmiss | 100 | perbank | 13.25 | 51.2 | 0.26 |
| HBM3-6400_16Gb_8hi | rowmiss | 50 | allbank | 15.05 | 51.2 | 0.29 |
| HBM3-6400_16Gb_8hi | rowmiss | 50 | none | 16.79 | 51.2 | 0.33 |
| HBM3-6400_16Gb_8hi | rowmiss | 50 | perbank | 13.26 | 51.2 | 0.26 |
| HBM3-6400_16Gb_8hi | rowmiss | 75 | allbank | 14.9 | 51.2 | 0.29 |
| HBM3-6400_16Gb_8hi | rowmiss | 75 | none | 16.69 | 51.2 | 0.33 |
| HBM3-6400_16Gb_8hi | rowmiss | 75 | perbank | 13.3 | 51.2 | 0.26 |
| HBM4-8000_32Gb_8Hi | rowhit | 100 | allbank | 55.49 | 64.0 | 0.87 |
| HBM4-8000_32Gb_8Hi | rowhit | 100 | none | 64.0 | 64.0 | 1.00 |
| HBM4-8000_32Gb_8Hi | rowhit | 100 | perbank | 46.2 | 64.0 | 0.72 |
| HBM4-8000_32Gb_8Hi | rowhit | 50 | allbank | 35.21 | 64.0 | 0.55 |
| HBM4-8000_32Gb_8Hi | rowhit | 50 | none | 40.94 | 64.0 | 0.64 |
| HBM4-8000_32Gb_8Hi | rowhit | 50 | perbank | 27.7 | 64.0 | 0.43 |
| HBM4-8000_32Gb_8Hi | rowhit | 75 | allbank | 41.94 | 64.0 | 0.66 |
| HBM4-8000_32Gb_8Hi | rowhit | 75 | none | 48.71 | 64.0 | 0.76 |
| HBM4-8000_32Gb_8Hi | rowhit | 75 | perbank | 34.72 | 64.0 | 0.54 |
| HBM4-8000_32Gb_8Hi | rowmiss | 100 | allbank | 14.64 | 64.0 | 0.23 |
| HBM4-8000_32Gb_8Hi | rowmiss | 100 | none | 17.07 | 64.0 | 0.27 |
| HBM4-8000_32Gb_8Hi | rowmiss | 100 | perbank | 12.86 | 64.0 | 0.20 |
| HBM4-8000_32Gb_8Hi | rowmiss | 50 | allbank | 14.66 | 64.0 | 0.23 |
| HBM4-8000_32Gb_8Hi | rowmiss | 50 | none | 16.82 | 64.0 | 0.26 |
| HBM4-8000_32Gb_8Hi | rowmiss | 50 | perbank | 12.68 | 64.0 | 0.20 |
| HBM4-8000_32Gb_8Hi | rowmiss | 75 | allbank | 14.57 | 64.0 | 0.23 |
| HBM4-8000_32Gb_8Hi | rowmiss | 75 | none | 16.75 | 64.0 | 0.26 |
| HBM4-8000_32Gb_8Hi | rowmiss | 75 | perbank | 12.78 | 64.0 | 0.20 |
| LPDDR5-6400_16Gb_x16 | rowhit | 100 | allbank | 11.71 | 12.8 | 0.91 |
| LPDDR5-6400_16Gb_x16 | rowhit | 100 | none | 12.8 | 12.8 | 1.00 |
| LPDDR5-6400_16Gb_x16 | rowhit | 100 | perbank | 12.27 | 12.8 | 0.96 |
| LPDDR5-6400_16Gb_x16 | rowhit | 50 | allbank | 8.82 | 12.8 | 0.69 |
| LPDDR5-6400_16Gb_x16 | rowhit | 50 | none | 9.71 | 12.8 | 0.76 |
| LPDDR5-6400_16Gb_x16 | rowhit | 50 | perbank | 9.1 | 12.8 | 0.71 |
| LPDDR5-6400_16Gb_x16 | rowhit | 75 | allbank | 10.03 | 12.8 | 0.78 |
| LPDDR5-6400_16Gb_x16 | rowhit | 75 | none | 11.0 | 12.8 | 0.86 |
| LPDDR5-6400_16Gb_x16 | rowhit | 75 | perbank | 10.44 | 12.8 | 0.81 |
| LPDDR5-6400_16Gb_x16 | rowmiss | 100 | allbank | 5.85 | 12.8 | 0.46 |
| LPDDR5-6400_16Gb_x16 | rowmiss | 100 | none | 6.4 | 12.8 | 0.50 |
| LPDDR5-6400_16Gb_x16 | rowmiss | 100 | perbank | 6.02 | 12.8 | 0.47 |
| LPDDR5-6400_16Gb_x16 | rowmiss | 50 | allbank | 4.75 | 12.8 | 0.37 |
| LPDDR5-6400_16Gb_x16 | rowmiss | 50 | none | 5.19 | 12.8 | 0.41 |
| LPDDR5-6400_16Gb_x16 | rowmiss | 50 | perbank | 4.85 | 12.8 | 0.38 |
| LPDDR5-6400_16Gb_x16 | rowmiss | 75 | allbank | 5.1 | 12.8 | 0.40 |
| LPDDR5-6400_16Gb_x16 | rowmiss | 75 | none | 5.57 | 12.8 | 0.43 |
| LPDDR5-6400_16Gb_x16 | rowmiss | 75 | perbank | 5.22 | 12.8 | 0.41 |
| LPDDR6-10667_16Gb_x12 | rowhit | 100 | allbank | 12.59 | 14.22 | 0.89 |
| LPDDR6-10667_16Gb_x12 | rowhit | 100 | none | 14.22 | 14.22 | 1.00 |
| LPDDR6-10667_16Gb_x12 | rowhit | 50 | allbank | 9.42 | 14.22 | 0.66 |
| LPDDR6-10667_16Gb_x12 | rowhit | 50 | none | 10.63 | 14.22 | 0.75 |
| LPDDR6-10667_16Gb_x12 | rowhit | 75 | allbank | 10.75 | 14.22 | 0.76 |
| LPDDR6-10667_16Gb_x12 | rowhit | 75 | none | 12.14 | 14.22 | 0.85 |
| LPDDR6-10667_16Gb_x12 | rowmiss | 100 | allbank | 7.13 | 14.22 | 0.50 |
| LPDDR6-10667_16Gb_x12 | rowmiss | 100 | none | 8.03 | 14.22 | 0.56 |
| LPDDR6-10667_16Gb_x12 | rowmiss | 50 | allbank | 4.96 | 14.22 | 0.35 |
| LPDDR6-10667_16Gb_x12 | rowmiss | 50 | none | 5.57 | 14.22 | 0.39 |
| LPDDR6-10667_16Gb_x12 | rowmiss | 75 | allbank | 5.6 | 14.22 | 0.39 |
| LPDDR6-10667_16Gb_x12 | rowmiss | 75 | none | 6.28 | 14.22 | 0.44 |
