"""S04: energy per delivered bit on one scope, for every memory family.

Same terms for every family, in pJ per delivered DATA bit (ECC bits are overhead):
  core_act   activate + precharge (row opened)                     DRAM core rails
  core_rdwr  column read inside the die (sense amp -> I/O; for HBM: bank -> TSV -> base die)
  core_bg    background (standby / power-down) + refresh on the core rails, paid per second / delivered bits
  io_bg      background on the DRAM I/O rail (VDDQ standby: receivers, equalisers, I/O clocking)
  dram_io    DRAM-side I/O rail while bursting (serializer, driver, its load)       DRAM VDDQ
  link_term  termination current in the channel (POD: drawn from host VDDQ on 0s; LVSTL: from DRAM VDDQ on 1s)
  module     module / package chips: RCD (RDIMM), CXL controller + SerDes link
  host_phy   host-side PHY (published figure or estimate; excludes host memory-controller logic for every family)
  convert    voltage-regulator loss (PMIC on DDR5 modules, board VRs elsewhere), same efficiency band for all

Core equations (per device, per voltage rail X with voltage V_X, current factor f for datasheet maxima):
  E_act  = f * V * (IDD0*tRC - I_1*tRAS - IDD2N*tRP),  I_1 = IDD2N + (IDD3N-IDD2N)*(1/B + rho*(B-1)/B)
           (DRAMPower 5 bank-wise form, core_calculation_DDR5.cpp: E_act + E_pre with I_theta, I_rho, I_1;
            rho = 1 reproduces Micron TN-41-01: (IDD0*tRC - (IDD3N*tRAS + IDD2N*(tRC-tRAS))) * VDD)
  E_rd   = f * V * (IDD4R - IDD3N) * t_burst                  (DRAMPower E_RD; per bit = P / bit rate)
  E_ref  = f * V * (IDD5B - IDD3N) * tRFC per tREFI           (DRAMPower E_ref_ab)
  P_bg   = f * V * I_state, state = active (IDD2N + a*(IDD3N-IDD2N)), idle (IDD2P .. IDD2N)
Bands: every uncertain input has lo/nom/hi, lo = the lower-energy end; all terms are monotonic in their inputs,
so the band is [f(all lo), f(all hi)] and nom = f(all nom).

Usage: python3 sims/s04_energy/energy_model.py  -> results/s04_energy/*.csv, *.json, *.md, *.png
"""
import csv
import json
from pathlib import Path

import yaml

HERE = Path(__file__).resolve().parent
ROOT = HERE.parents[1]
OUT = ROOT / "results/s04_energy"
INP = yaml.safe_load(open(HERE / "inputs.yaml"))
P = INP["params"]
CORNERS = ("lo", "nom", "hi")
COMPONENTS = ("core_act", "core_rdwr", "core_bg", "io_bg", "dram_io", "link_term", "module", "host_phy", "convert")
SPLIT = {"core": ("core_act", "core_rdwr", "core_bg"), "io": ("io_bg", "dram_io", "link_term"),
         "module": ("module",), "host_phy": ("host_phy",), "convert": ("convert",)}


def p(name, c):
    """Parameter value at corner c ('lo', 'nom', 'hi') or from a dict of sampled values (Monte Carlo)."""
    e = P[name]
    if "val" in e:
        return e["val"]
    return c[name] if isinstance(c, dict) else e[c]


UNCERTAIN = [k for k, e in P.items() if "val" not in e]


def term_pj(v, ron, rtt, ui_ns, frac):
    """Static termination energy per bit on one lane: V^2/(RON+RTT) x UI x fraction of bits at the drawing level."""
    return frac * v * v / (ron + rtt) * ui_ns * 1e3   # W * ns = nJ -> x1e3 pJ


# ----------------------------------------------------------------------------------------------------------------
# DDR5
# ----------------------------------------------------------------------------------------------------------------
def ddr5_device(table_speed, width, c, density_gb=16):
    """Per-device energies (pJ) and powers (mW) for one DDR5 die, from Micron 16Gb rev D Table 8."""
    d = INP["ddr5_16gb_revD"]
    I = d[str(table_speed)][f"x{width}"]
    V = d["V"]
    t = d["timing"]
    f = p("idd_typ_factor", c)
    rho = p("ddr5_bankwise_rho", c)
    B = d["banks"]
    tRAS, tRP = t["tRAS"], t["tRP"]
    tRC = tRAS + tRP
    tRFC = t["tRFC_16Gb"] if density_gb <= 16 else t["tRFC_32Gb"]
    a = p("active_bg_frac", c)
    rails = (("VDD", "IDD"), ("VPP", "IPP"), ("VDDQ", "IDDQ"))
    e_act = p_rd_core = p_rd_io = e_ref = 0.0
    act, pd, sb = {"core": 0.0, "io": 0.0}, {"core": 0.0, "io": 0.0}, {"core": 0.0, "io": 0.0}
    for vname, pre in rails:
        v = V[vname]
        i0, i2n, i3n = I[pre + "0"], I[pre + "2N"], I[pre + "3N"]
        i1 = i2n + (i3n - i2n) * (1.0 / B + rho * (B - 1) / B)
        ea = v * (i0 * tRC - i1 * tRAS - i2n * tRP)            # mA*ns*V = pJ
        if vname != "VDDQ":                                    # DRAMPower: core energy on VDD and VPP only
            e_act += max(0.0, ea)
        pr = v * (I[pre + "4R"] - i3n)                          # mW above active standby while bursting
        if vname == "VDDQ":
            p_rd_io += pr
        else:
            p_rd_core += pr
        dom = "io" if vname == "VDDQ" else "core"
        act[dom] += v * (i2n + a * (i3n - i2n))
        pd[dom] += v * I[pre + "2P"]
        sb[dom] += v * i2n
        e_ref += v * (I[pre + "5B"] - i3n) * tRFC              # pJ per REF command
    mix = p("idle_mix", c)
    idle = {k: pd[k] + mix * (sb[k] - pd[k]) for k in pd}
    return {"e_act": f * e_act, "p_rd_core": f * p_rd_core, "p_rd_io": f * p_rd_io,
            "p_active": {k: f * v for k, v in act.items()}, "p_idle": {k: f * v for k, v in idle.items()},
            "p_ref": f * e_ref / t["tREFI"],  # pJ/ns = mW
            "bits_per_ns": width * table_speed / 1000.0, "page_bits": d["page_bytes"] * 8}


def ddr5_channel(c, pattern, u, *, width=8, ranks=2, rate=6400, table_speed=6400, density_gb=16,
                 rcd=True, phy="host_phy_ddr5_pj", bytes_per_act=64):
    """One DDR5 channel: 64 data + 16 ECC bits, two 40-bit sub-channels, `ranks` ranks."""
    dev = ddr5_device(table_speed, width, c, density_gb)
    ecc = 80 / 64
    dev_per_rank = 80 // width
    n_dev = dev_per_rank * ranks
    data_gbps = 64 * rate / 1000.0                        # Gb/s of data at peak
    bits_ns = data_gbps * u                                # delivered data bits per ns
    r = {}
    if pattern == "stream":
        r["core_act"] = dev["e_act"] * ecc / dev["page_bits"]
    else:   # one row opened per 64 B access, on every device of the 40-bit sub-channel
        r["core_act"] = dev["e_act"] * (40 // width) / (bytes_per_act * 8)
    r["core_rdwr"] = dev["p_rd_core"] / dev["bits_per_ns"] * ecc
    r["dram_io"] = dev["p_rd_io"] / dev["bits_per_ns"] * ecc
    pb = {k: dev_per_rank * (u * dev["p_active"][k] + (1 - u) * dev["p_idle"][k])
          + dev_per_rank * (ranks - 1) * dev["p_idle"][k] for k in ("core", "io")}
    pb["core"] += n_dev * dev["p_ref"]
    p_bg = pb["core"] + pb["io"]
    r["core_bg"] = pb["core"] / bits_ns
    r["io_bg"] = pb["io"] / bits_ns
    ui = 1000.0 / rate                                     # ns
    r["link_term"] = term_pj(1.1, p("ddr5_ron_ohm", c), p("ddr5_rtt_ohm", c), ui, p("zero_one_fraction", c)) * ecc
    r["module"] = (p("rcd_power_w", c) * 1000.0 / bits_ns) if rcd else 0.0    # W -> mW / (bits/ns) = pJ/bit
    r["host_phy"] = p(phy, c)
    meta = {"peak_GBps": data_gbps / 8, "devices": n_dev, "rate": rate, "width": width, "ranks": ranks,
            "p_bg_W": p_bg / 1000.0, "p_bg_io_W": pb["io"] / 1000.0, "dev": dev}
    return r, meta


# ----------------------------------------------------------------------------------------------------------------
# LPDDR5X
# ----------------------------------------------------------------------------------------------------------------
def lp5x_channel(c, pattern, u, *, rate=9600, gb_per_channel=4, onpkg=True, bytes_per_act=64):
    d = INP["lpddr5x_y52q"]
    I = d[str(rate)]
    V = d["V"]
    t = d["timing"]
    f = p("idd_typ_factor", c)
    rho = p("lpddr5x_bankwise_rho", c)
    a = p("active_bg_frac", c)
    B = d["banks"]
    tRAS, tRP = t["tRAS"], t["tRP"]
    tRC = tRAS + tRP
    n_die = gb_per_channel / d["gb_per_channel_die"]       # channel-dies sharing the x16 channel
    rails = (("VDD1", "_1"), ("VDD2H", "_2H"), ("VDD2L", "_2L"))
    e_act = p_rd = p_active = p_pd = p_sb = e_ref = 0.0
    for vname, suf in rails:
        v = V[vname]
        i0, i2n, i3n = I["IDD0" + suf], I["IDD2N" + suf], I["IDD3N" + suf]
        i1 = i2n + (i3n - i2n) * (1.0 / B + rho * (B - 1) / B)
        e_act += max(0.0, v * (i0 * tRC - i1 * tRAS - i2n * tRP))
        p_rd += v * (I["IDD4R" + suf] - i3n)
        p_active += v * (i2n + a * (i3n - i2n))
        p_pd += v * I["IDD2P" + suf]
        p_sb += v * i2n
        e_ref += v * (I["IDD5" + suf] - i3n) * t["tRFCab"]
    vq = V["VDDQ"]
    mix = p("idle_mix", c)
    idle = p_pd + mix * (p_sb - p_pd)
    q_active = f * vq * I["IDD3N_Q"]
    q_idle = f * vq * (I["IDD2P_Q"] + mix * (I["IDD2N_Q"] - I["IDD2P_Q"]))
    e_act, p_rd, p_active, idle, p_ref = (f * e_act, f * p_rd, f * p_active, f * idle, f * e_ref / t["tREFI"])
    ioq = p("lpddr5x_ioq_factor_onpkg" if onpkg else "lpddr5x_ioq_factor_module", c)
    p_io = vq * (I["IDD4R_Q"] - I["IDD3N_Q"]) * ioq       # typical value, not scaled by f
    bpn = 16 * rate / 1000.0
    bits_ns = bpn * u
    r = {}
    r["core_act"] = e_act / (d["page_bytes"] * 8) if pattern == "stream" else e_act / (bytes_per_act * 8)
    r["core_rdwr"] = p_rd / bpn
    r["dram_io"] = p_io / bpn
    p_bg = (u * p_active + (1 - u) * idle) + (n_die - 1) * idle + n_die * p_ref
    p_bgq = (u * q_active + (1 - u) * q_idle) + (n_die - 1) * q_idle
    r["core_bg"] = p_bg / bits_ns
    r["io_bg"] = p_bgq / bits_ns
    odt = p("lp5x_onpkg_odt_on", c) if onpkg else 1.0
    r["link_term"] = odt * term_pj(vq, p("lp5x_ron_ohm", c), p("lp5x_rtt_ohm", c), 1000.0 / rate, p("zero_one_fraction", c))
    r["module"] = 0.0
    r["host_phy"] = p("host_phy_lp5x_pj", c)
    meta = {"peak_GBps": bpn / 8, "dies_per_channel": n_die, "rate": rate, "p_bg_W": (p_bg + p_bgq) / 1000.0,
            "e_act_pJ_per_row": e_act, "p_rd_core_mW": p_rd, "p_io_mW": p_io, "p_active_mW": p_active + q_active,
            "p_idle_mW": idle + q_idle, "p_ref_mW": p_ref}
    return r, meta


# ----------------------------------------------------------------------------------------------------------------
# GDDR6 / GDDR7 (published device figures, split by estimate)
# ----------------------------------------------------------------------------------------------------------------
def gddr_device(c, pattern, u, *, gen=7):
    rate, vdd, name = (28.0, 1.2, "gddr7_device_pj") if gen == 7 else (16.0, 1.35, "gddr6_device_pj")
    e_dev = p(name, c)
    s = p("gddr_bg_share_full", c)
    k = p("gddr_core_share_dyn", c)
    bpn = 32 * rate                                         # Gb/s per device = bits/ns
    p_bg = s * e_dev * bpn                                  # mW
    dyn = (1 - s) * e_dev
    r = {"core_rdwr": k * dyn, "dram_io": (1 - k) * dyn, "core_bg": p_bg / (bpn * u), "io_bg": 0.0}
    # Activation: the published figures are averages over graphics traffic. For the random pattern we ADD one 2 KB
    # row per 64 B, using the LPDDR5X 2 KB-row energy scaled by (VDD/1.05)^2 [estimate, by analogy].
    lp, lpm = lp5x_channel(c, "random", 1.0)
    e_row = lpm["e_act_pJ_per_row"] * (vdd / 1.05) ** 2
    r["core_act"] = e_row / 512 if pattern == "random" else 0.0
    r["link_term"] = 0.0          # host-side termination is inside host_phy_gddr; DRAM-side inside the device figure
    r["module"] = 0.0
    r["host_phy"] = p("host_phy_gddr_pj", c)
    return r, {"peak_GBps": bpn / 8, "rate": rate, "p_bg_W": p_bg / 1000.0}


# ----------------------------------------------------------------------------------------------------------------
# HBM2 (O'Connor et al. breakdown) and HBM3E (H200 measurement)
# ----------------------------------------------------------------------------------------------------------------
def hbm2_stack(c, pattern, u, bytes_per_act=64):
    bpn = 1024 * 2.0
    e_row = p("hbm2_act_pj_per_row", c)
    r = {"core_act": e_row / 8192 if pattern == "stream" else e_row / (bytes_per_act * 8),
         "core_rdwr": p("hbm2_datapath_pj", c),
         "dram_io": p("hbm2_io_pj", c),
         "core_bg": p("hbm2_bg_w_per_stack", c) * 1000.0 / (bpn * u), "io_bg": 0.0,
         "link_term": 0.0, "module": 0.0, "host_phy": p("host_phy_hbm2_pj", c)}
    return r, {"peak_GBps": bpn / 8, "rate": 2.0}


def hbm3e_stack(c, pattern, u, *, calibrated=True, bytes_per_act=64, rate=6.25):
    """One HBM3E stack at the H200 operating point (6 stacks, 4.8 TB/s peak -> 6.25 Gb/s per pin)."""
    bpn = 1024 * rate
    e_row = p("hbm3e_act_nj_per_row", c) * 1000.0
    p_idle = p("hbm3e_idle_w_6stacks", c) / 6 * 1000.0    # mW per stack, idle + refresh
    io = p("hbm2_io_pj", c)
    if calibrated:
        # Read energy that makes the H200 measurement come out exactly: 248 W at 4.52 TB/s, 128 B per activate.
        meas_bits_ns = p("hbm3e_meas_tbps", c) * 8000.0
        e_meas = p("hbm3e_meas_w", c) * 1000.0 / meas_bits_ns
        u_meas = p("hbm3e_meas_tbps", c) / 4.8
        dp_io = e_meas - e_row / (p("hbm3e_meas_bytes_per_act", c) * 8) - p_idle / (bpn * u_meas)
    else:
        dp_io = p("hbm3e_datapath_io_pj", c)
    r = {"core_act": e_row / 8192 if pattern == "stream" else e_row / (bytes_per_act * 8),
         "core_rdwr": dp_io - io, "dram_io": io,
         "core_bg": p_idle / (bpn * u), "io_bg": 0.0, "link_term": 0.0, "module": 0.0,
         "host_phy": p("host_phy_hbm3e_pj", c)}
    return r, {"peak_GBps": bpn / 8, "rate": rate, "datapath_io_pJ": dp_io}


# ----------------------------------------------------------------------------------------------------------------
# CXL Type-3 expander: DDR5 behind a controller + SerDes link (CZ120-class: x8 PCIe 5, 36 GB/s, 128 GB)
# ----------------------------------------------------------------------------------------------------------------
def cxl_expander(c, pattern, u):
    link_GBps = p("cxl_module_gbps", c)
    dram_peak = 2 * 64 * 5600 / 8000.0                       # two DDR5-5600 channels, GB/s
    u_dram = u * link_GBps / dram_peak
    rd, _ = ddr5_channel(c, pattern, u_dram, width=4, ranks=2, rate=5600, table_speed=5600, rcd=False)
    # ddr5_channel returns per-bit values for ONE channel at u_dram; two identical channels share the traffic,
    # so per-bit values are unchanged.
    bits_ns = link_GBps * 8 * u
    r = dict(rd)
    r["host_phy"] = 0.0                                        # host side of the link is inside serdes (TX+RX)
    dev_phy = p("host_phy_ddr5_pj", c)                         # device-side DDR5 PHY, same band as a host's
    r["module"] = (dev_phy + p("serdes_pj", c) * p("cxl_flit_overhead", c)
                   + p("cxl_ctrl_logic_w", c) * 1000.0 / bits_ns)
    return r, {"peak_GBps": link_GBps, "u_dram": u_dram}


def cxl_vendor(c, pattern, u):
    """Vendor module power (CZ120 typical) spread over its 36 GB/s, plus the host end of the link (half a SerDes)."""
    bits_ns = p("cxl_module_gbps", c) * 8
    e_mod = p("cxl_module_w", c) * 1000.0 / bits_ns       # at the module's stated bandwidth
    r = {k: 0.0 for k in COMPONENTS}
    r["module"] = e_mod / u if u < 1 else e_mod           # held constant in W (no load curve is published)
    r["host_phy"] = 0.5 * p("serdes_pj", c)
    return r, {"peak_GBps": p("cxl_module_gbps", c)}


# ----------------------------------------------------------------------------------------------------------------
def finish(r, c):
    base = sum(r[k] for k in COMPONENTS if k != "convert")
    eta = p("vr_efficiency", c)
    r["convert"] = base * (1 / eta - 1)
    return r


CONFIGS = {
    "DDR5 RDIMM x4 (2R, 64 GB, 6400)": lambda c, pt, u: ddr5_channel(c, pt, u, width=4, ranks=2),
    "DDR5 RDIMM x8 (2R, 32 GB, 6400)": lambda c, pt, u: ddr5_channel(c, pt, u, width=8, ranks=2),
    "LPDDR5X on package (9600, 4 GB/ch)": lambda c, pt, u: lp5x_channel(c, pt, u, rate=9600, gb_per_channel=4, onpkg=True),
    "LPDDR5X SOCAMM/LPCAMM2 (9600, 16 GB/ch)": lambda c, pt, u: lp5x_channel(c, pt, u, rate=9600, gb_per_channel=16, onpkg=False),
    "GDDR6 device + PHY (16 Gb/s)": lambda c, pt, u: gddr_device(c, pt, u, gen=6),
    "GDDR7 device + PHY (28 Gb/s)": lambda c, pt, u: gddr_device(c, pt, u, gen=7),
    "HBM2 stack + PHY (2 Gb/s)": hbm2_stack,
    "HBM3E stack + PHY (6.25 Gb/s, H200-anchored)": lambda c, pt, u: hbm3e_stack(c, pt, u, calibrated=True),
    "HBM3E stack + PHY (bottom-up, HBM2 datapath)": lambda c, pt, u: hbm3e_stack(c, pt, u, calibrated=False),
    "CXL Type-3, bottom-up (2x DDR5-5600 + ctrl + x8 link)": cxl_expander,
    "CXL Type-3, vendor module power (CZ120) + host link end": cxl_vendor,
}
FAMILY = {k: k.split(" ")[0] for k in CONFIGS}


def samples(n=4000, seed=4):
    """Independent triangular draws (mode = nom) within each uncertain input's [lo, hi] bracket."""
    import random
    rng = random.Random(seed)
    out = []
    for _ in range(n):
        s = {}
        for k in UNCERTAIN:
            e = P[k]
            a, b = sorted((float(e["lo"]), float(e["hi"])))
            s[k] = rng.triangular(a, b, float(e["nom"])) if a < b else a
        out.append(s)
    return out


def pct(xs, q):
    xs = sorted(xs)
    i = q * (len(xs) - 1)
    lo = int(i)
    return xs[lo] + (xs[min(lo + 1, len(xs) - 1)] - xs[lo]) * (i - lo)


def run_mc(name, pattern, u, S):
    return [sum(finish(dict(CONFIGS[name](s, pattern, u)[0]), s).values()) for s in S]


def run_case(name, pattern, u):
    out = {}
    for c in CORNERS:
        r, meta = CONFIGS[name](c, pattern, u)
        out[c] = (finish(dict(r), c), meta)
    return out


def loads_for(pattern):
    L = INP["loads"]
    return (("high", L["stream_high"] if pattern == "stream" else L["random_high"]), ("10%", L["low"]))


# ----------------------------------------------------------------------------------------------------------------
# Validation
# ----------------------------------------------------------------------------------------------------------------
def v_grace(c):
    """V1: Grace, 480 data bits = 30 x16 channels at 8533, 240 GB (8 GB per channel), streaming at 500 of 512 GB/s."""
    u = 500.0 / 512.0
    r, m = lp5x_channel(c, "stream", u, rate=8533, gb_per_channel=8, onpkg=True)
    r = finish(r, c)
    tot = sum(r.values())
    no_phy = tot - r["host_phy"] / p("vr_efficiency", c)
    bits_ns = 30 * m["peak_GBps"] * 8 * u
    return {"W_incl_phy": tot * bits_ns / 1000.0, "W_excl_phy": no_phy * bits_ns / 1000.0,
            "pJ_incl_phy": tot, "pJ_excl_phy": no_phy}


def v_lpcamm2(c):
    """V1b: LPCAMM2 64 GB, 128 bits = 8 channels -> 8 GB/channel, 9600, streaming at peak."""
    r, m = lp5x_channel(c, "stream", 1.0, rate=9600, gb_per_channel=8, onpkg=False)
    r = finish(r, c)
    dev = (r["core_act"] + r["core_rdwr"] + r["core_bg"] + r["io_bg"] + r["dram_io"] + r["link_term"])
    return {"pJ_full_scope": sum(r.values()), "pJ_device_and_link_only": dev}


def v_hbm3e(c):
    """V2: HBM3E on H200, bottom-up, at the measured operating point (128 B per activate, 94 % of peak)."""
    r, m = hbm3e_stack(c, "random", p("hbm3e_meas_tbps", c) / 4.8, calibrated=False,
                       bytes_per_act=p("hbm3e_meas_bytes_per_act", c))
    stack = r["core_act"] + r["core_rdwr"] + r["dram_io"] + r["core_bg"]
    return {"stack_pJ": stack, "stack_plus_phy_pJ": stack + r["host_phy"], "act": r["core_act"],
            "datapath_io": r["core_rdwr"] + r["dram_io"], "bg": r["core_bg"]}


def v_rdimm(c, load=1.0):
    """V3: 128 GB RDIMM, 2R x4, 40 dies of 32 Gb, DDR5-4800 (5600 currents as proxy), RCD + PMIC, no host PHY."""
    r, m = ddr5_channel(c, "stream", load, width=4, ranks=2, rate=4800, table_speed=5600, density_gb=32)
    r["host_phy"] = 0.0
    r = finish(r, c)
    tot = sum(r.values())
    return {"module_W": tot * m["peak_GBps"] * 8 * load / 1000.0, "pJ_module": tot, "bg_W": m["p_bg_W"]}


def validate(S):
    checks = {
        "V1_grace_lpddr5x": ("about 16 W at 500 GB/s = 4.0 pJ/bit (S-XC-06; scope 'memory subsystem')", v_grace),
        "V1b_lpcamm2": ("4 pJ/bit 'Energy per Bit' (S-LP-08; scope and load not stated)", v_lpcamm2),
        "V2_hbm3e_h200": ("248 W / (4.52 TB/s x 8) = 6.86 pJ/bit 'GPU memory power' at 94 % (S-XC-04)", v_hbm3e),
        "V3_128GB_rdimm_load1.0": ("10 W at DDR5-4800 (S-DDR-34); 11.05 W (S-DDR-36); load not stated", v_rdimm),
        "V3_128GB_rdimm_load0.5": ("same, at half load", lambda c: v_rdimm(c, 0.5)),
    }
    V = {}
    for key, (target, fn) in checks.items():
        rows = {c: fn(c) for c in CORNERS}
        draws = [fn(s) for s in S]
        for q, v in (("p10", .1), ("p50", .5), ("p90", .9)):
            rows[q] = {k: pct([d[k] for d in draws], v) for k in draws[0]}
        V[key] = {"target": target, "model": rows}
    V["V2_hbm3e_h200"]["measured_pJ_per_bit"] = 248.0 / (4.52 * 8)
    return V


# ----------------------------------------------------------------------------------------------------------------
def main():
    OUT.mkdir(parents=True, exist_ok=True)
    table, results = [], {}
    S = samples()
    mc = {}
    for name in CONFIGS:
        for pattern in ("stream", "random"):
            for lname, u in loads_for(pattern):
                res = run_case(name, pattern, u)
                tots = {c: sum(res[c][0].values()) for c in CORNERS}
                mc[(name, pattern, lname)] = run_mc(name, pattern, u, S)
                tots.update({q: pct(mc[(name, pattern, lname)], v) for q, v in (("p10", .1), ("p50", .5), ("p90", .9))})
                split = {c: {s: sum(res[c][0][k] for k in ks) for s, ks in SPLIT.items()} for c in CORNERS}
                key = f"{name} | {pattern} | {lname}"
                results[key] = {"u": u, "total": tots, "components": {c: res[c][0] for c in CORNERS},
                                "split": split, "meta": res["nom"][1]}
                row = {"config": name, "pattern": pattern, "load": lname, "utilization": u,
                       "lo": round(tots["lo"], 2), "p10": round(tots["p10"], 2), "nom": round(tots["nom"], 2),
                       "p90": round(tots["p90"], 2), "hi": round(tots["hi"], 2)}
                for k in COMPONENTS:
                    row[f"nom_{k}"] = round(res["nom"][0][k], 3)
                for s in SPLIT:
                    row[f"share_{s}_nom"] = round(split["nom"][s] / tots["nom"], 3)
                table.append(row)
    with open(OUT / "energy_table.csv", "w", newline="") as fh:
        w = csv.DictWriter(fh, fieldnames=list(table[0].keys()))
        w.writeheader()
        w.writerows(table)
    val = validate(S)
    verdict = separation(mc)
    json.dump({"results": results, "validation": val, "separation": verdict}, open(OUT / "energy_results.json", "w"), indent=1,
              default=float)
    write_md(table, results, val, verdict)
    plot(results)


PAIRS = [("DDR5 RDIMM x8 (2R, 32 GB, 6400)", "LPDDR5X on package (9600, 4 GB/ch)"),
         ("DDR5 RDIMM x4 (2R, 64 GB, 6400)", "LPDDR5X on package (9600, 4 GB/ch)"),
         ("DDR5 RDIMM x8 (2R, 32 GB, 6400)", "LPDDR5X SOCAMM/LPCAMM2 (9600, 16 GB/ch)"),
         ("DDR5 RDIMM x4 (2R, 64 GB, 6400)", "LPDDR5X SOCAMM/LPCAMM2 (9600, 16 GB/ch)"),
         ("DDR5 RDIMM x8 (2R, 32 GB, 6400)", "HBM3E stack + PHY (6.25 Gb/s, H200-anchored)"),
         ("GDDR7 device + PHY (28 Gb/s)", "LPDDR5X on package (9600, 4 GB/ch)"),
         ("CXL Type-3, bottom-up (2x DDR5-5600 + ctrl + x8 link)", "DDR5 RDIMM x4 (2R, 64 GB, 6400)")]


def separation(mc):
    """Preregistered test: do the bands separate? Outer corners and the paired Monte Carlo ratio (same draws)."""
    out = []
    for a, b in PAIRS:
        for pattern in ("stream", "random"):
            for lname, _ in loads_for(pattern):
                xa, xb = mc[(a, pattern, lname)], mc[(b, pattern, lname)]
                ratios = [x / y for x, y in zip(xa, xb)]
                out.append({"A": a, "B": b, "pattern": pattern, "load": lname,
                            "ratio_p10": pct(ratios, .1), "ratio_p50": pct(ratios, .5), "ratio_p90": pct(ratios, .9),
                            "P_ratio_ge_2": sum(r >= 2 for r in ratios) / len(ratios),
                            "A_p10": pct(xa, .1), "B_p90": pct(xb, .9), "mc_bands_separate": pct(xa, .1) > pct(xb, .9)})
    return out


def fmt(x):
    return f"{x:.1f}" if x >= 1 else f"{x:.2f}"


def write_md(table, results, val, verdict):
    L = []
    L.append("# S04 results (generated by sims/s04_energy/energy_model.py; do not edit by hand)\n")
    L.append("pJ per delivered data bit, band lo–hi with nominal; scope = DRAM core + DRAM I/O + termination + "
             "module chips + host PHY + regulator loss. `[model]`\n")
    for pattern in ("stream", "random"):
        L.append(f"\n## Pattern: {pattern}\n")
        L.append("Shares (core, I/O, module, host PHY, VR loss) are of the nominal total. I/O = DRAM I/O rail "
                 "(bursting + standby) + channel termination.\n")
        L.append("| Config | load | corner lo | MC p10 | nom | MC p90 | corner hi | core | I/O | module | host PHY | VR loss |")
        L.append("|---|---|---|---|---|---|---|---|---|---|---|---|")
        for row in table:
            if row["pattern"] != pattern:
                continue
            key = f"{row['config']} | {pattern} | {row['load']}"
            s = results[key]["split"]["nom"]
            t = results[key]["total"]["nom"]
            L.append(f"| {row['config']} | {row['load']} ({row['utilization']:.0%}) | {fmt(row['lo'])} | "
                     f"{fmt(row['p10'])} | **{fmt(row['nom'])}** | {fmt(row['p90'])} | {fmt(row['hi'])} | "
                     + " | ".join(f"{100 * s[k] / t:.0f} %" for k in ("core", "io", "module", "host_phy", "convert"))
                     + " |")
    L.append("\n## Intermediate per-device numbers (corners lo / nom / hi)\n")
    L.append("| Quantity | lo | nom | hi |")
    L.append("|---|---|---|---|")
    for w in (8, 4):
        ds = {c: ddr5_device(6400, w, c) for c in CORNERS}
        rows = [(f"DDR5-6400 x{w}: activate+precharge per device (pJ, 1 KB row)", lambda d: d["e_act"]),
                (f"DDR5-6400 x{w}: column read, core rails (pJ per device bit)", lambda d: d["p_rd_core"] / d["bits_per_ns"]),
                (f"DDR5-6400 x{w}: column read, VDDQ (pJ per device bit)", lambda d: d["p_rd_io"] / d["bits_per_ns"]),
                (f"DDR5-6400 x{w}: background, accessed rank, core rails (mW/device)", lambda d: d["p_active"]["core"]),
                (f"DDR5-6400 x{w}: background, accessed rank, VDDQ (mW/device)", lambda d: d["p_active"]["io"]),
                (f"DDR5-6400 x{w}: background, idle rank, core rails (mW/device)", lambda d: d["p_idle"]["core"]),
                (f"DDR5-6400 x{w}: background, idle rank, VDDQ (mW/device)", lambda d: d["p_idle"]["io"]),
                (f"DDR5-6400 x{w}: refresh, average (mW/device, 16 Gb)", lambda d: d["p_ref"])]
        for label, fn in rows:
            L.append(f"| {label} | " + " | ".join(fmt(fn(ds[c])) for c in CORNERS) + " |")
    ls = {c: lp5x_channel(c, "stream", 1.0, rate=9600, gb_per_channel=1)[1] for c in CORNERS}
    bpn = 16 * 9.6
    for label, fn in [("LPDDR5X-9600: activate+precharge per channel-die (pJ, 2 KB row)", lambda m_: m_["e_act_pJ_per_row"]),
                      ("LPDDR5X-9600: column read, core rails (pJ/bit)", lambda m_: m_["p_rd_core_mW"] / bpn),
                      ("LPDDR5X-9600: column read, VDDQ, on package (pJ/bit)", lambda m_: m_["p_io_mW"] / bpn),
                      ("LPDDR5X-9600: background, accessed die, all rails (mW per 1 GB channel-die)", lambda m_: m_["p_active_mW"]),
                      ("LPDDR5X-9600: background, idle die, all rails (mW per 1 GB channel-die)", lambda m_: m_["p_idle_mW"]),
                      ("LPDDR5X-9600: refresh, average (mW per 1 GB channel-die)", lambda m_: m_["p_ref_mW"])]:
        L.append(f"| {label} | " + " | ".join(fmt(fn(ls[c])) for c in CORNERS) + " |")
    L.append("\n## Separation test (preregistered: IN if the bands separate)\n")
    L.append("| A | B | pattern | load | A p10 | B p90 | MC bands separate | ratio A/B p10–p50–p90 | P(A/B >= 2) |")
    L.append("|---|---|---|---|---|---|---|---|---|")
    for v in verdict:
        L.append(f"| {v['A']} | {v['B']} | {v['pattern']} | {v['load']} | {fmt(v['A_p10'])} | {fmt(v['B_p90'])} | "
                 f"{'yes' if v['mc_bands_separate'] else 'NO'} | {v['ratio_p10']:.1f}–{v['ratio_p50']:.1f}–"
                 f"{v['ratio_p90']:.1f} | {v['P_ratio_ge_2']:.2f} |")
    L.append("\n## Validation\n")
    L.append("| Check | target | quantity | corner lo | MC p10 | nom | MC p50 | MC p90 | corner hi |")
    L.append("|---|---|---|---|---|---|---|---|---|")
    for key, v in val.items():
        for qty in v["model"]["nom"]:
            mm = v["model"]
            L.append(f"| {key} | {v['target']} | {qty} | " + " | ".join(fmt(mm[c][qty]) for c in
                     ("lo", "p10", "nom", "p50", "p90", "hi")) + " |")
    (OUT / "results.md").write_text("\n".join(L))


def plot(results):
    """Draft chart (the video draws its own): linear axis, stacked nominal split, whisker = Monte Carlo p10-p90."""
    import matplotlib
    matplotlib.use("Agg")
    import matplotlib.pyplot as plt
    show = ["DDR5 RDIMM x4 (2R, 64 GB, 6400)", "DDR5 RDIMM x8 (2R, 32 GB, 6400)",
            "LPDDR5X on package (9600, 4 GB/ch)", "LPDDR5X SOCAMM/LPCAMM2 (9600, 16 GB/ch)",
            "GDDR6 device + PHY (16 Gb/s)", "GDDR7 device + PHY (28 Gb/s)",
            "HBM2 stack + PHY (2 Gb/s)", "HBM3E stack + PHY (6.25 Gb/s, H200-anchored)"]
    colors = {"core": "#4C72B0", "io": "#DD8452", "module": "#8172B3", "host_phy": "#55A868", "convert": "#BBBBBB"}
    names = {"core": "DRAM core (activate, read, standby, refresh)", "io": "DRAM I/O rail + termination",
             "module": "module chips (RCD)", "host_phy": "host PHY", "convert": "regulator loss"}
    fig, axes = plt.subplots(2, 2, figsize=(16, 10))
    for ax, (pattern, lname) in zip(axes.flat, [("stream", "high"), ("stream", "10%"), ("random", "high"),
                                                 ("random", "10%")]):
        for i, name in enumerate(show):
            res = results[f"{name} | {pattern} | {lname}"]
            left = 0.0
            for s, col in colors.items():
                v = res["split"]["nom"][s]
                ax.barh(i, v, left=left, color=col, label=names[s] if i == 0 else None)
                left += v
            t = res["total"]
            ax.plot([t["p10"], t["p90"]], [i, i], color="black", lw=1.5)
            ax.text(t["p90"] + 1, i, f"{t['nom']:.1f}  ({t['p10']:.1f}-{t['p90']:.1f})", va="center", fontsize=8)
        ax.set_yticks(range(len(show)))
        ax.set_yticklabels(show, fontsize=8)
        ax.invert_yaxis()
        ax.set_xlim(0, max(results[f"{n} | {pattern} | {lname}"]["total"]["p90"] for n in show) * 1.3)
        ax.set_xlabel("pJ per delivered data bit")
        u = results[f"{show[0]} | {pattern} | {lname}"]["u"]
        cxl = results[f"CXL Type-3, bottom-up (2x DDR5-5600 + ctrl + x8 link) | {pattern} | {lname}"]["total"]
        ax.set_title(f"{pattern}, {u:.0%} of peak   (CXL expander, off scale: {cxl['nom']:.0f}, "
                     f"{cxl['p10']:.0f}-{cxl['p90']:.0f})", fontsize=10)
    axes.flat[0].legend(fontsize=8, loc="lower right")
    fig.suptitle("S04 energy per delivered bit on one scope [model]; bar = nominal split, line = Monte Carlo p10-p90 "
                 "(draft; the video draws its own chart)")
    fig.tight_layout()
    fig.savefig(OUT / "energy_bands.png", dpi=100)


if __name__ == "__main__":
    main()
