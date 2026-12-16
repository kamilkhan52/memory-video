"""S03 channel sketch: frequency-domain nodal model of single-ended memory channels.

numpy only. Pieces:
  * lossy transmission line (RLGC per metre): skin effect R(f) = Rdc + (1+j) Ks sqrt(f), causal
    Djordjevic-Sarkar dielectric (Dk, Df given at 1 GHz), or a plain R/C-per-length on-chip wire;
  * two-terminal elements (shunt C / R to AC ground, series R / L);
  * a node-admittance solver over all frequencies at once (numpy batched solve);
  * pulse response by inverse FFT of H(f) x (1-UI pulse with a Gaussian edge);
  * peak-distortion analysis (PDA) of the worst-case eye inside a receiver mask window, with an
    optional ideal N-tap DFE; and a PRBS eye for pictures.

All terminations go to AC ground (POD: VDDQ is AC ground), so the model is linear; the DC level of
the eye is irrelevant to its height. The driver is a Thevenin source (amplitude = VDDQ, impedance = Ron).
"""
import numpy as np

C0 = 299792458.0
MU0 = 4e-7 * np.pi
RHO_CU = 1.72e-8

# ---------------------------------------------------------------- frequency grid (global)
DT = 1e-12            # 1 ps time step
NFFT = 2 ** 16        # 65.5 ns window
F_CUT = 80e9          # H(f) computed up to here; the input edge filter makes content above negligible
FREQS_ALL = np.fft.rfftfreq(NFFT, DT)
NF = int(np.searchsorted(FREQS_ALL, F_CUT))
FREQS = FREQS_ALL[:NF].copy()
FREQS[0] = 1e3        # near-DC point instead of exactly 0 (lines need f > 0)
W = 2 * np.pi * FREQS


def _ds_eps(dk, df, f0=1e9, m1=3.0, m2=12.0):
    """Djordjevic-Sarkar complex permittivity (causal) matched to Dk, Df at f0."""
    w0 = 2 * np.pi * f0
    w1, w2 = 2 * np.pi * 10 ** m1, 2 * np.pi * 10 ** m2
    L0 = np.log10((w2 + 1j * w0) / (w1 + 1j * w0))
    d_eps = -dk * df * (m2 - m1) / L0.imag
    eps_inf = dk - d_eps / (m2 - m1) * L0.real
    eps = eps_inf + d_eps / (m2 - m1) * np.log10((w2 + 1j * W) / (w1 + 1j * W))
    return eps  # eps' - j eps''


def pcb_line(z0, dk, df, width_m, thick_m=17e-6, rough=1.2):
    """Per-metre series impedance Z' and shunt admittance Y' (arrays over FREQS) of a PCB/package line.
    Skin-effect resistance: signal strip plus return planes ~ Rs/w * (1 + 1) * rough (estimate)."""
    eps = _ds_eps(dk, df)
    c_pul = np.sqrt(dk) / (C0 * z0)          # F/m at f0
    l_pul = z0 * np.sqrt(dk) / C0            # H/m
    y = 1j * W * c_pul * eps / dk            # includes dielectric loss
    rdc = RHO_CU / (width_m * thick_m)
    rs = np.sqrt(np.pi * FREQS * MU0 * RHO_CU)         # ohm/square
    rac = rs / (2 * width_m) * 1.4 * rough   # both strip faces carry current; x1.4 return planes/edges (estimate)
    r = np.sqrt(rdc ** 2 + rac ** 2)
    z = r + 1j * rac * (rac / np.maximum(r, 1e-30)) + 1j * W * l_pul   # skin part has equal internal reactance
    return z, y


def rc_wire(r_per_mm, c_per_mm, eps_r=3.9):
    """On-chip / interposer wire: given R and C per mm; L from the dielectric (v = c/sqrt(eps_r))."""
    r = r_per_mm * 1e3
    c = c_per_mm * 1e-12 * 1e3
    l = eps_r / (C0 ** 2 * c)
    z = r + 1j * W * l
    y = 1j * W * c
    return z, y


class Net:
    """Node-admittance network; node 0 is AC ground."""

    def __init__(self):
        self.n = 1
        self.stamps = []   # (a, b, Y11, Y12) two-port or (a, 0, y, None) shunt etc.
        self.names = {"gnd": 0}

    def node(self, name=None):
        k = self.n
        self.n += 1
        if name:
            self.names[name] = k
        return k

    def line(self, a, b, zy, length_m):
        z, y = zy
        if length_m <= 0:
            self.series_r(a, b, 1e-6)
            return
        zc = np.sqrt(z / y)
        g = np.sqrt(z * y)
        x = g * length_m
        e = np.exp(-x)
        om = -np.expm1(-2 * x)                # 1 - e^2
        y11 = (1 + e * e) / om / zc
        y12 = -2 * e / om / zc
        self.stamps.append(("2p", a, b, y11, y12))

    def shunt_y(self, a, y):
        self.stamps.append(("sh", a, None, y, None))

    def shunt_c(self, a, c):
        if c > 0:
            self.shunt_y(a, 1j * W * c)

    def shunt_r(self, a, r):
        if r is not None and np.isfinite(r) and r > 0:
            self.shunt_y(a, np.full(W.shape, 1.0 / r, dtype=complex))

    def series_y(self, a, b, y):
        self.stamps.append(("2p", a, b, y, -y))

    def series_r(self, a, b, r):
        self.series_y(a, b, np.full(W.shape, 1.0 / max(r, 1e-6), dtype=complex))

    def series_rl(self, a, b, r, l):
        self.series_y(a, b, 1.0 / (max(r, 1e-6) + 1j * W * l))

    def transfer(self, drv, ron, rx):
        """H(f) = V(rx) / Vs for a Thevenin source Vs with impedance ron at node drv."""
        n = self.n
        Y = np.zeros((NF, n, n), dtype=complex)
        for kind, a, b, y1, y2 in self.stamps:
            if kind == "sh":
                Y[:, a, a] += y1
            else:
                Y[:, a, a] += y1
                Y[:, b, b] += y1
                Y[:, a, b] += y2
                Y[:, b, a] += y2
        Y[:, drv, drv] += 1.0 / ron
        Yr = Y[:, 1:, 1:]
        I = np.zeros((NF, n - 1), dtype=complex)
        I[:, drv - 1] = 1.0 / ron
        V = np.linalg.solve(Yr, I[..., None])[..., 0]
        return V[:, rx - 1]


# ---------------------------------------------------------------- time domain
T_LAUNCH = 2e-9   # pulse starts here inside the window


def pulse_response(H, ui, amp, rise2080):
    """Response to a 1-UI pulse of amplitude amp with a Gaussian edge (20-80 % time rise2080)."""
    sigma = rise2080 / 1.683
    f = FREQS_ALL[:NF]
    X = amp * ui * np.sinc(f * ui) * np.exp(-1j * np.pi * f * ui) * np.exp(-0.5 * (2 * np.pi * f * sigma) ** 2)
    X = X * np.exp(-2j * np.pi * f * T_LAUNCH)
    spec = np.zeros(len(FREQS_ALL), dtype=complex)
    spec[:NF] = H * X / DT
    p = np.fft.irfft(spec, NFFT)
    t = np.arange(NFFT) * DT
    return t, p


def step_response(H, amp, rise2080):
    """Response to a step of amplitude amp with a Gaussian edge."""
    sigma = rise2080 / 1.683
    f = FREQS_ALL[:NF]
    X = amp * np.exp(-0.5 * (2 * np.pi * f * sigma) ** 2) * np.exp(-2j * np.pi * f * T_LAUNCH)
    spec = np.zeros(len(FREQS_ALL), dtype=complex)
    spec[:NF] = H * X / DT
    imp = np.fft.irfft(spec, NFFT)          # derivative of the step response (V/s)
    return np.arange(NFFT) * DT, np.cumsum(imp) * DT


def cursors(t, p, ui, nph=64, pre=4, post_ns=40e-9, span_ui=2):
    """Sampling phases spanning span_ui UI around the pulse peak and the cursor matrix
    c[phase, k] = p(phase + k UI), k = -pre .. +post. Any phase can serve as the main cursor."""
    ipk = int(np.argmax(p))
    t_pk = t[ipk]
    npost = int(post_ns / ui)
    ks = np.arange(-pre, npost + 1)
    nn = span_ui * nph
    phases = t_pk - span_ui * ui / 2 + (np.arange(nn) + 0.5) * ui / nph
    tt = phases[:, None] + ks[None, :] * ui
    c = np.interp(tt.ravel(), t, p, left=0.0, right=0.0).reshape(tt.shape)
    return phases, ks, c


def pda_eye(c, ks, win_frac, dfe_taps=0, nph=64):
    """Worst-case (peak-distortion) inner eye opening inside a rectangular mask win_frac UI wide.
    c: [2*nph phases spanning 2 UI, nk]. Ideal DFE: tap weights taken at the mask centre phase and
    subtracted at every phase of the window. Returns dict(open, ic, top, bot)."""
    k0 = int(np.where(ks == 0)[0][0])
    hw = int(round(win_frac * nph / 2))
    best = dict(open=-np.inf)
    for ic in range(nph // 2, nph // 2 + nph):
        cc = c
        if dfe_taps > 0:
            cc = c.copy()
            cc[:, k0 + 1:k0 + 1 + dfe_taps] -= c[ic, k0 + 1:k0 + 1 + dfe_taps][None, :]
        isi = np.delete(cc, k0, axis=1)
        top = cc[:, k0] + np.minimum(isi, 0).sum(axis=1)
        bot = np.maximum(isi, 0).sum(axis=1)
        sl = slice(ic - hw, ic + hw + 1)
        op = top[sl].min() - bot[sl].max()
        if op > best["open"]:
            best = dict(open=op, ic=ic, top=top, bot=bot)
    return best


def prbs(n_bits, order=7, seed=0x5A):
    taps = {7: (7, 6), 9: (9, 5), 11: (11, 9), 15: (15, 14)}[order]
    state = (seed & ((1 << order) - 1)) or 1
    out = np.empty(n_bits, dtype=np.int8)
    for i in range(n_bits):
        b = ((state >> (taps[0] - 1)) ^ (state >> (taps[1] - 1))) & 1
        state = ((state << 1) | b) & ((1 << order) - 1)
        out[i] = b
    return out


def prbs_waveform(t, p, ui, n_bits=1200, order=9, spu=48, pre=4, post_ns=30e-9):
    """Bit stream through the channel: returns (bits, v[n_bits, spu]) with v[n, j] the received
    voltage (relative to the all-zeros level) at phase j of UI n, phases spanning one UI centred on
    the pulse peak of bit n."""
    bits = prbs(n_bits, order).astype(float)
    ph, ks, c = cursors(t, p, ui, nph=spu, pre=pre, post_ns=post_ns, span_ui=1)
    v = np.zeros((n_bits, spu))
    for j, k in enumerate(ks):
        sh = np.roll(bits, k)          # bit n-k
        if k > 0:
            sh[:k] = 0
        elif k < 0:
            sh[k:] = 0
        v += sh[:, None] * c[None, :, j]
    return bits, v


_PRBS_CACHE = {}


def prbs_open(c, ks, win_frac, nph, order=15, dfe_taps=0):
    """Eye opening inside a win_frac-UI mask for a PRBS pattern (one full period) instead of the
    worst-case pattern. c: cursor matrix over 2 UI (2*nph phases). The ideal DFE subtracts the
    true post-cursors at the mask centre (decisions assumed correct)."""
    if order not in _PRBS_CACHE:
        _PRBS_CACHE[order] = prbs((1 << order) - 1 + 200, order)[200:].astype(np.float32)
    bits = _PRBS_CACHE[order]
    k0 = int(np.where(ks == 0)[0][0])
    sel = slice(nph // 2, nph // 2 + nph)          # the middle UI
    cm = c[sel].astype(np.float32)
    v = np.zeros((len(bits), cm.shape[0]), dtype=np.float32)
    for j, k in enumerate(ks):
        v += np.roll(bits, k)[:, None] * cm[None, :, j]    # periodic pattern: roll is exact
    hw = int(round(win_frac * nph / 2))
    one = bits > 0.5
    best = -np.inf
    for ic in range(hw, nph - hw):
        vv = v
        if dfe_taps > 0:
            corr = np.zeros(len(bits), dtype=np.float32)
            for d in range(1, dfe_taps + 1):
                corr += np.roll(bits, d) * cm[ic, k0 + d]
            vv = v - corr[:, None]
        sl = slice(ic - hw, ic + hw + 1)
        op = vv[one, sl].min() - vv[~one, sl].max()
        best = max(best, op)
    return float(best)
