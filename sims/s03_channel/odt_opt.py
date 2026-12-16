"""Per-population ODT choice, as BIOS training does: pick, for each DIMM population, the JEDEC RTT/RON
combination that maximises the worst-DIMM margin. Not fitted to any measurement."""
import itertools, math
import evalch as E

RTT_SET = [34.0, 40.0, 48.0, 60.0, 80.0, 120.0, 240.0, math.inf]
HOST_SET = [40.0, 48.0, 60.0]
RON_SET = [34.0, 48.0]


def best_margin(p, n_slots, dpc, rate, mask_V, module="rdimm"):
    best = (-1e9, None)
    noms = RTT_SET if dpc > 1 else [p["rtt_nom"]]
    parks = RTT_SET if module == "rdimm" else [p["rtt_park"]]
    for rn, rp, rh, ron in itertools.product(noms, parks, HOST_SET, RON_SET):
        q = dict(p, rtt_nom=rn, rtt_park=rp, rtt_host=rh, ron_dram=ron)
        m = E.ddr_margin(q, n_slots, dpc, rate, mask_V, module)
        if m > best[0]:
            best = (m, dict(rtt_nom=rn, rtt_park=rp, rtt_host=rh, ron=ron))
    return best
