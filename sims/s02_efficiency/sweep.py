"""S02: how much of pins x rate do you get? Ramulator 2.1 sweep over standards, access pattern, read share, refresh.

Runs on Cashew from ~/memory-video/ext/ramulator2 (PYTHONPATH=. so `tests.*` helpers import). One channel (or one
pseudo-channel group, as the preset defines it) per standard, driven by the LatencyThroughputTrace frontend in
streaming-only mode:
  pattern "rowhit": the standard's stream (stream_cls columns per row, banks cycling fastest) = sequential/streaming.
  pattern "rowmiss": stream_cls = 1: every request opens a new row, banks cycling fastest = random access with best-case
                     bank spread (an upper bound for truly random traffic, which also suffers bank conflicts).
read_ratio: share of reads among the stream (100, 75, 50).
refresh: none | allbank | perbank (per-bank / same-bank where the standard's refresh manager supports it).
Each result is saved as JSON in results/s02_efficiency/raw/ and skipped on rerun. Usage:
  python sims/s02_efficiency/sweep.py [--jobs 8] [--only NAME]
"""
import argparse
import json
import os
import sys
import time
import traceback
from concurrent.futures import ProcessPoolExecutor, as_completed
from pathlib import Path

RAM = Path.home() / "memory-video/ext/ramulator2"
OUT = Path.home() / "memory-video/results/s02_efficiency/raw"
sys.path.insert(0, str(RAM))
sys.path.insert(0, str(RAM / "python"))

# name: (dram_class, org_preset, timing_preset, controller_class, frontend_clock_ratio, stream_cls, ctrl kwargs)
CONFIGS = {
    "DDR5-6400AN_16Gb_x8": ("DDR5", "DDR5_16Gb_x8", "DDR5_6400AN", "GenericDDR", 8, 64, {}),
    "DDR5-6400AN_32Gb_x8": ("DDR5", "DDR5_32Gb_x8", "DDR5_6400AN", "GenericDDR", 8, 64, {}),
    "LPDDR5-6400_16Gb_x16": ("LPDDR5", "LPDDR5_16Gb_x16", "LPDDR5_6400", "LPDDR5", 8, 64, {}),
    "LPDDR6-10667_16Gb_x12": ("LPDDR6", "LPDDR6_16Gb_x12", "LPDDR6_10667_BL24", "LPDDR6", 8, 64, {}),
    "GDDR7-28000_16Gb_x8": ("GDDR7", "GDDR7_16Gb_x8", "GDDR7_28000_PAM3", "GDDR7", 16, 64,
                            {"read_buffer_size": 64, "write_buffer_size": 64}),
    "HBM3-6400_16Gb_8hi": ("HBM3", "HBM3_16Gb_8hi", "HBM3_6400Mbps", "HBM34", 16, 32,
                           {"read_buffer_size": 128, "write_buffer_size": 64}),
    "HBM4-8000_32Gb_8Hi": ("HBM4", "HBM4_32Gb_8Hi", "HBM4_8000Mbps", "HBM34", 16, 32,
                           {"read_buffer_size": 64, "write_buffer_size": 64}),
}
# Timing overrides from S01 (datasheet S-DDR-04): DDR5 tRRD_S = 8 nCK and tFAW = 32 nCK (x4/x8); the preset's fallback
# gives 16 and 64 nCK at 6400 (2x too long), which makes activation-bound traffic too pessimistic.
OVERRIDES = {"DDR5-6400AN_16Gb_x8_S01fix": {"nRRDS": 8, "nFAW": 32}, "DDR5-6400AN_32Gb_x8_S01fix": {"nRRDS": 8, "nFAW": 32}}
CONFIGS["DDR5-6400AN_16Gb_x8_S01fix"] = CONFIGS["DDR5-6400AN_16Gb_x8"]
CONFIGS["DDR5-6400AN_32Gb_x8_S01fix"] = CONFIGS["DDR5-6400AN_32Gb_x8"]
PATTERNS = ("rowhit", "rowmiss")
READ_RATIOS = (100, 75, 50)
REFRESH = ("none", "allbank", "perbank")
N_REQ = 200_000
WARMUP = 10_000


def run_point(name, pattern, rr, refresh):
    import ramulator
    from tests.utils import extract_dram_layout
    from tests.latency_throughput.utils.spec import resolve_spec

    dcls, org, timing, ctrl_name, fcr, scls, kw = CONFIGS[name]
    dram = getattr(ramulator.dram, dcls)(org_preset=org, timing_preset=timing, **OVERRIDES.get(name, {}))
    layout = extract_dram_layout(dram)
    frontend = ramulator.frontend.LatencyThroughputTrace(
        clock_ratio=fcr, nop_counter=1, num_probe_requests=0, num_streaming_requests=N_REQ,
        streaming_only=True, warmup_cycles=WARMUP, seed=12345, read_ratio=rr,
        stream_cls=(1 if pattern == "rowmiss" else scls), stagger_stream_rows=True, **layout)
    if refresh == "none":
        rm = ramulator.refresh_manager.NoRefresh()
    elif refresh == "allbank":
        rm = ramulator.refresh_manager.AllBank()
    elif dcls.startswith("HBM"):
        rm = ramulator.refresh_manager.HBM34PerBankRefresh()
    else:
        rm = ramulator.refresh_manager.PerBank()
    ctrl = getattr(ramulator.controller, ctrl_name)(
        dram=dram, scheduler=ramulator.scheduler.FRFCFSRowHit(), row_policy=ramulator.row_policy.Open(),
        addr_mapper=ramulator.addr_mapper.PassThroughAddrMapper(), refresh_manager=rm, **kw)
    mem = ramulator.memory_system.GenericDRAM(
        clock_ratio=1, controllers=[ctrl], channel_mapper=ramulator.channel_mapper.PassThroughChannelMapper())
    sim = ramulator.Simulation(frontend, mem)
    sim.run()
    c = sim.stats["memory_system"]["controller"]
    cfg = {"name": name, "dram_class": dcls, "org_preset": org, "timing_preset": timing,
           "controller_class": ctrl_name, "frontend_clock_ratio": fcr, "stream_cls": scls}
    spec = resolve_spec(cfg)
    tim = dram.resolve()[1] if hasattr(dram, "resolve") else {}
    keep = {k: v for k, v in c.items() if not isinstance(v, (dict, list))}
    return {"name": name, "pattern": pattern, "read_ratio": rr, "refresh": refresh,
            "throughput_GBps": c["total_throughput_MBps"] / 1000.0,
            "peak_GBps": spec.max_theoretical_throughput, "bytes_per_req": spec.bytes_per_req,
            "tCK_ns": spec.tCK_ns, "controller": keep,
            "timings": {k: tim.get(k) for k in ("nRRDS", "nRRDL", "nFAW", "nRCD", "nRP", "nRFC", "nREFI") if k in tim}}


def job(args):
    name, pattern, rr, refresh = args
    path = OUT / f"{name}__{pattern}__r{rr}__{refresh}.json"
    if path.exists():
        return path.name, "cached"
    t = time.time()
    try:
        res = run_point(name, pattern, rr, refresh)
        res["wall_s"] = time.time() - t
        tmp = path.with_suffix(".tmp")
        tmp.write_text(json.dumps(res, indent=1))
        tmp.replace(path)
        return path.name, f"{res['throughput_GBps']:.2f}/{res['peak_GBps']:.2f} GB/s in {res['wall_s']:.0f}s"
    except Exception:
        err = traceback.format_exc(limit=3)
        (OUT / (path.stem + ".err")).write_text(err)
        return path.name, "ERROR " + err.splitlines()[-1]


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--jobs", type=int, default=int(os.environ.get("SLURM_CPUS_PER_TASK", 4)))
    ap.add_argument("--only")
    a = ap.parse_args()
    OUT.mkdir(parents=True, exist_ok=True)
    os.chdir(RAM)
    jobs = [(n, p, r, f) for n in CONFIGS for p in PATTERNS for r in READ_RATIOS for f in REFRESH
            if not a.only or a.only in n]
    with ProcessPoolExecutor(max_workers=a.jobs) as pool:
        for fut in as_completed([pool.submit(job, j) for j in jobs]):
            print(*fut.result(), flush=True)


if __name__ == "__main__":
    main()
