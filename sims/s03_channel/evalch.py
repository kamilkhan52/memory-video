"""Evaluation helpers: eye opening of a topology at a data rate; DDR margins in the S-DDR-32 sense."""
import numpy as np
import channel as ch
import topologies as tp


def transfer(build):
    net, drv, ron, rx, amp = build
    return net.transfer(drv, ron, rx), amp


def eye_open(H, amp, rate, rise_s, win_ui, dfe_taps=0, nph=64):
    ui = 1.0 / rate
    t, p = ch.pulse_response(H, ui, amp, rise_s)
    ph, ks, c = ch.cursors(t, p, ui, nph=nph)
    r = ch.pda_eye(c, ks, win_ui, dfe_taps, nph=nph)
    return r["open"], (t, p, ph, ks, c, r)


def ddr_margin(p, n_slots, dpc, rate, mask_V, module="rdimm", detail=False):
    """S-DDR-32 'margin' = voltage between the eye and the mask edge, read direction, worst DIMM.
    Symmetric eye assumed: V+ = V- = (inner eye opening in the mask window - mask height) / 2."""
    out = []
    for tgt in range(dpc):
        H, amp = transfer(tp.ddr_read(p, n_slots, dpc, tgt, module))
        op, _ = eye_open(H, amp, rate, p["rise_ps"] * 1e-12, p["mask_ui"], int(p["dfe_taps"]))
        out.append(op)
    worst = min(out)
    m = (worst - mask_V) / 2
    return (m, out) if detail else m
