"""S03 inputs. Every entry: (nominal, low, high, tag, source / reasoning).

The nominal values and brackets were written down BEFORE the first validation run (2026-12-15) and are not
changed to fit the measured margins. Values marked [estimate] are engineering judgement with the reasoning
given; the band runs sample uniformly inside [low, high].
Source ids: S-DDR-03 (Micron 16Gb DDR4 datasheet, Tables 92 and 135, Table 38), S-DDR-04 (SK hynix 16Gb DDR5
datasheet, Table 283 and Rx tables), S-GD-06 (Micron TN-ED-03 GDDR6), S-HBM-02 (JEDEC HBM3 release),
S-HBM-35 (2/2 um line/space, snippet), S-GD-08 (Hollis et al., Signal Integrity Journal 2019; die-pad 0.5 pF, 48/60 ohm, PDA method).
"""
import math

OFF = math.inf

# ------------------------------------------------------------------ server board + DIMM (DDR4 and DDR5)
BOARD = {
    "z_mb":        (45.0, 40.0, 50.0, "[estimate]", "DQ routing impedance on server boards and DIMMs is commonly 40-50 ohm; not in our sources"),
    "dk":          (4.0, 3.7, 4.3, "[estimate]", "FR-4-class laminate at 1 GHz"),
    "df":          (0.015, 0.010, 0.020, "[estimate]", "standard to mid-loss FR-4 loss tangent at 1 GHz"),
    "w_trace_um":  (115.0, 100.0, 130.0, "[estimate]", "4-5 mil stripline width, sets skin-effect loss only"),
    "len_host_pkg_mm": (15.0, 10.0, 25.0, "[estimate]", "CPU package route from die bump to ball for a large server socket"),
    "z_pkg":       (45.0, 40.0, 50.0, "[estimate]", "package trace impedance"),
    "c_host_pad_pF": (1.0, 0.7, 1.5, "[estimate]", "host PHY pad + ESD + receiver/driver; host values are not public, taken near the DRAM CIO range"),
    "len_mb_mm":   (100.0, 60.0, 150.0, "[estimate]", "CPU ball to nearest DIMM slot on a 2-socket server board (S-DDR-32 Fig. 4 photo shows slots beside the socket)"),
    "slot_pitch_mm": (9.5, 8.0, 11.0, "[estimate]", "DIMM slot centre-to-centre on server boards (~0.3-0.4 in)"),
    "c_via_slot_pF": (0.35, 0.2, 0.6, "[estimate]", "press-fit through-hole + pad under each connector pin"),
    "len_conn_mm": (6.0, 4.0, 8.0, "[estimate]", "DIMM connector contact length"),
    "z_conn":      (65.0, 55.0, 75.0, "[estimate]", "connector contacts are higher impedance than the 40-50 ohm traces (~1.5-3 nH)"),
    "len_mod_mm":  (12.0, 8.0, 20.0, "[estimate]", "DIMM gold finger to the via that splits to front/back DRAM"),
    "r_series_mod": (7.5, 0.0, 15.0, "[estimate]", "DQ series (stub) resistor on the module: DDR3-era RDIMMs used ~15 ohm; presence on DDR4/5 cards not confirmed in our sources, so 0-15"),
    "len_branch_mm": (4.0, 2.0, 6.0, "[estimate]", "split via to each DRAM ball (front rank, back rank)"),
    "len_dram_pkg_mm": (3.0, 2.0, 5.0, "[estimate]", "DRAM package route ball to pad"),
    "rtt_host":    (48.0, 40.0, 60.0, "[estimate]", "host read ODT; host values not public; chosen in the DRAM RTT range RZQ/6-RZQ/4 (S-DDR-03)"),
    "rtt_nom":     (60.0, 40.0, 120.0, "[estimate]", "read termination in ONE rank of each non-target DIMM; DRAM RTT options 34-240 ohm (S-DDR-03 MR1)"),
    "rtt_park":    (240.0, 120.0, 480.0, "[estimate]", "park termination of other non-driving ranks; 480 stands for 'off'; options 34-240 (S-DDR-03 MR5)"),
    "ron_dram":    (34.0, 34.0, 48.0, "[vendor spec]", "DDR4/DDR5 driver RZQ/7 = 34 ohm or RZQ/5 = 48 ohm (S-DDR-03 MR1; S-DDR-04 MR5)"),
    # data buffer (LRDIMM / MRDIMM): one load near the edge connector
    "len_db_stub_mm": (4.0, 2.0, 6.0, "[estimate]", "finger to data buffer ball; S-DDR-32: buffers 'very close to the edge connector'"),
    "c_db_pF":     (1.1, 0.8, 1.5, "[estimate]", "data-buffer host-side pad capacitance, assumed like a DRAM pad plus a larger package"),
}

DDR4 = {
    "vddq":        (1.2, 1.2, 1.2, "[vendor spec]", "VDDQ = 1.2 V (S-DDR-03)"),
    "c_dram_pF":   (0.85, 0.55, 1.15, "[vendor spec]", "DQ CIO 0.55-1.15 pF at DDR4-2400/2666 (S-DDR-03 Table 135); bracket = datasheet min-max"),
    "rise_ps":     (60.0, 40.0, 100.0, "[estimate]", "DRAM output 20-80 % edge at DDR4-2400"),
    "mask_mV_2133": (136.0, 136.0, 136.0, "[vendor spec]", "DRAM Rx mask VdiVW 136 mV at <=2133 (S-DDR-03 Table 92), used as proxy for the (non-public) host mask [estimate]"),
    "mask_mV_2400": (130.0, 130.0, 130.0, "[vendor spec]", "VdiVW 130 mV at 2400 (S-DDR-03 Table 92), proxy for the host mask"),
    "mask_ui":     (0.2, 0.2, 0.2, "[vendor spec]", "TdiVW 0.2 UI at 1600-2400 (S-DDR-03 Table 92)"),
    "dfe_taps":    (0, 0, 0, "[estimate]", "no read equalisation assumed at the 2016 host"),
}

DDR5 = {
    "vddq":        (1.1, 1.1, 1.1, "[vendor spec]", "VDDQ 1.1 V (S-DDR-01)"),
    "c_dram_pF":   (0.65, 0.45, 0.85, "[vendor spec]", "DQ CIO 0.45-0.85 pF at DDR5-5200/5600 (S-DDR-04 Table 283)"),
    "rise_ps":     (35.0, 25.0, 50.0, "[estimate]", "DRAM output 20-80 % edge at DDR5-6400"),
    "mask_ui":     (0.235, 0.235, 0.235, "[vendor spec]", "Rx stressed-eye width 0.235 UI at 5200/5600 (S-DDR-04 Table 211), used as the sampling window"),
    "dfe_taps":    (4, 0, 4, "[estimate]", "host read DFE assumed like the DRAM's 4-tap DFE (S-DDR-04); host EQ not public, so 0-4"),
}

# ------------------------------------------------------------------ GDDR6 point-to-point
GDDR = {
    "vddq":        (1.35, 1.35, 1.35, "[vendor spec]", "POD135 (S-GD-06)"),
    "ron":         (40.0, 40.0, 48.0, "[vendor spec]", "driver/ODT 60/40 or 48/40 ohm (S-GD-06)"),
    "rtt":         (60.0, 48.0, 60.0, "[vendor spec]", "ODT 60 or 48 ohm (S-GD-06; S-GD-08)"),
    "c_pad_pF":    (0.5, 0.4, 0.7, "[paper]", "0.5 pF die pad at each end (S-GD-08); bracket +-"),
    "len_gpu_pkg_mm": (15.0, 10.0, 20.0, "[estimate]", "GPU package route to the ball"),
    "len_pcb_mm":  (25.0, 15.0, 40.0, "[estimate]", "GPU ball to DRAM ball; chips ring the package edge at a few cm"),
    "z0":          (42.0, 38.0, 48.0, "[estimate]", "board/package trace impedance"),
    "via_stub_mm": (0.3, 0.1, 1.2, "[estimate]", "residual via stub: back-drilled (~0.1-0.3) to not back-drilled (~1+); S-GD-08 shows the stub matters"),
    "c_via_pF":    (0.2, 0.1, 0.3, "[estimate]", "via barrel/pad"),
    "len_dram_pkg_mm": (4.0, 3.0, 6.0, "[estimate]", "DRAM package route"),
    "rise_ps":     (15.0, 10.0, 22.0, "[estimate]", "DRAM output edge for 16-20 Gb/s"),
    "dfe_taps":    (1, 0, 1, "[vendor spec]", "GDDR6 has a 1-tap DFE in the DRAM (S-GD-06); host similar assumed"),
}

# ------------------------------------------------------------------ HBM on a silicon interposer
HBM = {
    "vddq":        (0.4, 0.4, 0.4, "[JEDEC]", "HBM3 low-swing 0.4 V signalling (S-HBM-02)"),
    "ron":         (50.0, 35.0, 70.0, "[estimate]", "unterminated low-swing driver"),
    "len_mm":      (4.0, 2.0, 6.0, "[estimate]", "PHY bump to stack bump across the interposer; the UCIe CoWoS link in S-XC-09 is <=2 mm, HBM sits beside the die"),
    "r_per_mm":    (8.0, 4.0, 12.0, "[model]", "Cu 2 um wide (S-HBM-35, snippet), 1-2 um thick: rho/(w t) = 4.3-8.6 ohm/mm, thin-line resistivity raises it"),
    "c_per_mm":    (0.2, 0.15, 0.3, "[estimate]", "on-chip-class wire capacitance ~0.2 fF/um"),
    "c_pad_pF":    (0.3, 0.2, 0.5, "[estimate]", "microbump + ESD + driver/receiver at each end"),
    "rise_ps":     (25.0, 15.0, 40.0, "[estimate]", "driver edge into the wire"),
    "dfe_taps":    (0, 0, 0, "[estimate]", "no equalisation on HBM data"),
}


def nominal(*tables):
    out = {}
    for t in tables:
        out.update({k: v[0] for k, v in t.items()})
    return out


def sample(rng, *tables, fixed=None):
    """Uniform sample inside the brackets (integers stay integers)."""
    out = {}
    for t in tables:
        for k, (nom, lo, hi, _, _) in t.items():
            if isinstance(nom, int):
                out[k] = int(rng.integers(lo, hi + 1))
            else:
                out[k] = float(rng.uniform(lo, hi)) if hi > lo else nom
    if fixed:
        out.update(fixed)
    return out
