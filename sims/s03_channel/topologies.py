"""Topology builders. Each returns (Net, driver_node, ron, rx_node, amplitude).

DDR channels are modelled for READS (the DRAM or data buffer drives, the host receives), which is what the
measured margins in S-DDR-32 are. Slots are numbered 0 = far end of the daisy chain; DIMMs fill from slot 0.
"""
import math
import channel as ch

MM = 1e-3


def _term(net, node, r):
    if r is not None and math.isfinite(r) and r < 400:
        net.shunt_r(node, r)


def ddr_read(p, n_slots, n_pop, target, module="rdimm"):
    """Server DDR channel: host -- package -- board -- n_slots connectors; DIMMs in slots 0..n_pop-1.
    module: 'rdimm' (two DRAM loads per DQ: front and back rank) or 'buffered' (one data-buffer load near the
    edge). target: slot index of the DIMM being read (its rank 0 or its buffer drives)."""
    net = ch.Net()
    pcb = ch.pcb_line(p["z_mb"], p["dk"], p["df"], p["w_trace_um"] * 1e-6)
    pkg = ch.pcb_line(p["z_pkg"], p["dk"], p["df"], 60e-6)
    conn = ch.pcb_line(p["z_conn"], 1.5, 0.002, 300e-6)          # air-ish connector contact
    mod = pcb
    host = net.node("host")
    net.shunt_c(host, p["c_host_pad_pF"] * 1e-12)
    net.shunt_r(host, p["rtt_host"])
    ball = net.node()
    net.line(host, ball, pkg, p["len_host_pkg_mm"] * MM)
    # slots from nearest (n_slots-1) to farthest (0)
    slot_nodes = {}
    prev = ball
    for s in reversed(range(n_slots)):
        nd = net.node(f"slot{s}")
        length = p["len_mb_mm"] if s == n_slots - 1 else p["slot_pitch_mm"]
        net.line(prev, nd, pcb, length * MM)
        net.shunt_c(nd, p["c_via_slot_pF"] * 1e-12)
        slot_nodes[s] = nd
        prev = nd
    drv = None
    for s in range(n_slots):
        finger = net.node(f"finger{s}")
        net.line(slot_nodes[s], finger, conn, p["len_conn_mm"] * MM)
        if s >= n_pop:
            continue                                   # empty slot: open connector contact
        if module == "rdimm":
            a = net.node()
            net.series_r(finger, a, p["r_series_mod"]) if p["r_series_mod"] > 0.05 else net.series_r(finger, a, 1e-3)
            split = net.node()
            net.line(a, split, mod, p["len_mod_mm"] * MM)
            for rank in (0, 1):
                b = net.node()
                net.line(split, b, mod, p["len_branch_mm"] * MM)
                pad = net.node(f"dram{s}{rank}")
                net.line(b, pad, pkg, p["len_dram_pkg_mm"] * MM)
                net.shunt_c(pad, p["c_dram_pF"] * 1e-12)
                if s == target and rank == 0:
                    drv = pad
                elif s == target:
                    _term(net, pad, p["rtt_park"])
                elif rank == 0:
                    _term(net, pad, p["rtt_nom"])
                else:
                    _term(net, pad, p["rtt_park"])
        else:  # buffered: one data-buffer load near the edge connector
            b = net.node()
            net.line(finger, b, mod, p["len_db_stub_mm"] * MM)
            pad = net.node(f"db{s}")
            net.line(b, pad, pkg, p["len_dram_pkg_mm"] * MM)
            net.shunt_c(pad, p["c_db_pF"] * 1e-12)
            if s == target:
                drv = pad
            else:
                _term(net, pad, p["rtt_nom"])
    return net, drv, p["ron_dram"], host, p["vddq"]


def gddr_read(p):
    """GDDR point-to-point: DRAM pad -- DRAM package -- via (stub) -- PCB -- via (stub) -- GPU package -- GPU pad (ODT)."""
    net = ch.Net()
    line = ch.pcb_line(p["z0"], 4.0, 0.012, 90e-6)
    gpu = net.node("gpu")
    net.shunt_c(gpu, p["c_pad_pF"] * 1e-12)
    net.shunt_r(gpu, p["rtt"])
    g_ball = net.node()
    net.line(gpu, g_ball, line, p["len_gpu_pkg_mm"] * MM)
    for end in ("g", "d"):
        pass
    v1 = net.node()
    net.line(g_ball, v1, line, 0.5 * MM)
    net.shunt_c(v1, p["c_via_pF"] * 1e-12)
    st = net.node()
    net.line(v1, st, ch.pcb_line(38.0, 4.0, 0.012, 250e-6), p["via_stub_mm"] * MM)     # open via stub
    v2 = net.node()
    net.line(v1, v2, line, p["len_pcb_mm"] * MM)
    net.shunt_c(v2, p["c_via_pF"] * 1e-12)
    st2 = net.node()
    net.line(v2, st2, ch.pcb_line(38.0, 4.0, 0.012, 250e-6), p["via_stub_mm"] * MM)
    d_ball = net.node()
    net.line(v2, d_ball, line, 0.5 * MM)
    pad = net.node("dram")
    net.line(d_ball, pad, line, p["len_dram_pkg_mm"] * MM)
    net.shunt_c(pad, p["c_pad_pF"] * 1e-12)
    return net, pad, p["ron"], gpu, p["vddq"]


def hbm_read(p):
    """HBM data wire: base-die driver pad -- interposer wire (R, C per mm) -- PHY pad, unterminated."""
    net = ch.Net()
    drv = net.node("stack")
    net.shunt_c(drv, p["c_pad_pF"] * 1e-12)
    rx = net.node("phy")
    net.shunt_c(rx, p["c_pad_pF"] * 1e-12)
    net.line(drv, rx, ch.rc_wire(p["r_per_mm"], p["c_per_mm"]), p["len_mm"] * MM)
    net.shunt_r(rx, 1e6)          # receiver gate: effectively open (keeps the DC solution defined)
    return net, drv, p["ron"], rx, p["vddq"]
