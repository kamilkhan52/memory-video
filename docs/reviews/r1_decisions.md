# Round 1 decisions (binding) — script draft 1, 2026-12-15

Reports: `r1_accuracy.md` (5 blocking, 9 major, 26 minor, 11 nit), `r1_architect.md` (Fable 5.2: 2 blocking, 12
major, 12 minor, 6 nit), `r1_viewer.md` (0 / 9 / 20 / 5), `r1_narrative.md` (0 / 11 / 14 / 4).

**General rule.** Apply every blocking and major finding of all four reports, except those declined below, in the way
the decisions below specify where they speak to it. Apply minor findings unless they conflict with the length budget
or a decision here; nits at the reviser's discretion. Where two reports conflict, the decision below wins; if none
speaks to it, accuracy beats narrative, and the architect beats the viewer on mechanism wording while the viewer beats
the architect on what needs explaining.

## Declined
- **Architect B1 (GDDR7 wire count and symbol rate) — declined as blocking.** The JEDEC press release in the notes
  (S-GD-01) says "number of independent channels doubles from 2 in GDDR6 to 4 in GDDR7" on an x32 device and
  "3 bits ... 2 cycles, aka PAM3 signaling". Four channels × 8 data pins = 32 per device, 512 wires for a 512-bit bus,
  and 28 Gb/s ÷ 1.5 bit/symbol ≈ 18.7 billion symbols per second stand. Fact-sheet F24 and F77: quote S-GD-01 and
  state the derivation (x32 ÷ 4 channels; 28 ÷ 1.5). Do not mention error-detection pins (not sourced).
- Narrative's suggestion to give the wire card one spoken line per family is accepted only in reduced form (D10).

## Decisions
**D1. Length.** Cut narration to **about 4,000 words** (±3 %); budget scenes at ~128 words per minute including the
TTS pauses (narrative N1), so the video lands near 31 minutes. Use the narrative report's cut plan. Structural moves:
fold flash (5.2) into two sentences inside 5.1 or 6.1; compress 4.1 (Wide I/O) to about 60 % of its length; move the
wafer trade (6.2) into a short beat at the end of 4.5 as an HBM cost, and drop all prices from the narration (prices
are unverified; the DDR4 example is wrong per accuracy). Act 6 becomes two scenes: 6.1 tiers (with capacity's
second job), 6.2 the map and the close (renumber; keep ids stable in the fact sheet notes).

**D2. The hook (0.1) and its payoff.** Replace the per-die comparison (press figures, ratio inconsistent, per-die HBM
bandwidth holds only while that die's rank is selected) with a per-package comparison from datasheet arithmetic: one
DDR5 chip on a server module, x8 at 6,400 MT/s = 6.4 GB/s `[model on vendor spec]`; one HBM3E stack about 1.2 TB/s
(F: hbm3e per-stack row) — "about two hundred times more, from the same kind of cell". Pay it off explicitly in 4.3:
eight wires against a thousand and twenty-four, at a similar or lower rate per wire. State the cost half of the thesis
in the opening ("and each choice of wire costs something").

**D3. The ladder.** Say the organising image aloud: end of 1.4 introduces the exits as a ladder from the shared,
pluggable wire to the shortest, widest one; Act 5 opens "past both ends of that ladder"; 6.1 refers back to it.

**D4. Latency (architect B2, accuracy major).** Remove the GPU-vs-CPU latency sentence from 4.4. Replace with: being
close does not open a row any sooner — the array timings of 1.2 are the same in HBM (reuse those bars). No GPU or CPU
latency numbers on screen.

**D5. Energy comparisons (accuracy, architect M4).** Spoken comparison in 3.4 is the capacity-fair pair from S04:
LPDDR5X on a module about 6.5 against a DDR5 RDIMM (x8) about 22 pJ per bit; on screen add LPDDR5X on package 4.6 and
DDR5 x4 32.5, each labelled with scope "DRAM + module chips + host PHY + regulators, reads, full load `[model]`". Keep
one sentence that the gap widens at light load (S04: ×2 vs ×5). Explain the gap with the mechanism, not the per-lane
milliwatts alone: termination and the always-on I/O rail on every DDR5 chip (S04 split: wire-related 12.2 vs 1.4
pJ/bit). "Swing" becomes "I/O voltage" everywhere (0.5, 1.1, 0.4 V are rails, not swings); wire card row renamed.

**D6. HBM power (4.4).** "During a memory-read benchmark, the memory drew about 250 W, about a third of the chip's
700 W power limit" — measured value, stated conditions, limit named as a limit.

**D7. Arithmetic on screen.** Yield: our arithmetic 0.99⁸ = 92 %, 0.99¹² = 89 % `[model]`, labelled "if each layer
were 99 % good"; do not attribute 87 %. HBM2 energy bar: 1.21 + 2.24 + 0.3 + ECC overhead segment = 3.92 pJ/bit as
the paper gives it; label the ECC segment.

**D8. Mechanism fixes (architect, accuracy).**
- 2.1 rank: one 64 B request is answered by one sub-channel's chips (ten x4 or five x8 incl. ECC chips as applicable);
  a rank is the set of chips that answer together on one channel.
- 2.2: add that chips not being addressed switch in termination (ODT) to absorb the echo, and DDR5 receivers cancel
  part of it (equalisation, define once here); keep measured margins 159/103/56 mV and "slower buys margin" (S03:
  70 vs 56 mV at 2133 vs 2400 with three DIMMs, measured); 6400→5200 stays (TV).
- 2.5: module ECC is not new; DDR5 splits the module into two 32-bit sub-channels (answering the 64 B atom of 1.3),
  each needs its own check bits, so 8 per 32 instead of 8 per 64: 25 % vs 12.5 %; on-die ECC adds its own 8 per 128
  inside each chip; total about a third more cells than data `[model]`. Two requests in flight.
- 2.7 MRDIMM: both ranks work at the same time, each at half the host rate; the data buffers interleave them onto the
  host link at twice the rate; the DRAM runs at a rate it meets easily, only the short host link runs fast. Never say
  "the DRAM cannot run faster".
- 3.1 GDDR speed: point-to-point and soldered (no stubs, no connector) plus strong, power-hungry, equalised
  transceivers and a checked, retried link; DDR5 also trains its pins, so do not present training as the
  difference. Clock-and-data-same-path claim: say it only for writes or drop it.
- 3.2 PAM3: say why GDDR left NRZ (at ~28 Gb/s and up, a two-level symbol would have to switch 28 billion times a
  second; loss and circuit speed rise with symbol rate), then why three levels not four (taller eye: 1/2 vs 1/3 of the
  range); PAM3 switches faster than PAM4 at the same bit rate (narrative N16).
- 3.4/3.5 LPDDR: not "one chip per wire": one package per channel, short and soldered; dies inside a package can share
  the wires (ranks).
- 1.1 refresh: "with all-bank refresh under full read load"; one clause that same-bank refresh recovers part of it
  (S-DDR-02). 32 Gb figure stays (TV).
- 5.4 PIM: distinguish multiply-add units (HBM-PIM, AiM) from general-purpose cores (UPMEM); fix "not general
  computing".
- Missing costs, one clause each: HBM heat and no rework once bonded; GDDR's energy and PHY silicon; error protection
  as a cost on LPDDR modules (already in 3.6) and DDR5 (2.5).

**D9. Viewer gaps.** Add: a bridge in 1.2→1.4 (one bank is slow; dozens working in turn are fast; the exit cannot
carry it all); define bank group, CXL (at first use), UDIMM/SODIMM, "attach point"; plant capacity's second job early
(0.2 or 2.8: each conversation also keeps its own working memory, the KV cache, so more capacity means more users at
once) so 6.1's payoff follows; introduce "seconds to read all of it once" in 0.2 next to the stick.

**D10. Recurring devices.** Wire card: at most six rows (wires × rate; chips per wire; distance; I/O voltage;
GB/s and GB per attach point; serviceable), one short spoken reference per family at most. Measuring stick: every
reading is compared with the server socket's ~9 tokens/s; make the "laptop ≈ server socket" moment explicit; move the
HBM reading from 4.6 to 4.3/4.4.

**D11. Act 2 order and act endings.** Move the client clock-driver scene (2.6) right after 2.3; move the CAMM2
connector sentence to 3.6; reframe 2.5 as the answer to the 64 B atom. Each act ends on a pull into the next.

**D12. Scope and sourcing.**
- Azure: "the typical virtual machine never touched half of the memory it rented" (median).
- Vendor balance: no single vendor's product claim spoken in the narration (the 512 GB module example becomes
  "one stacked 512 GB module" with the source as text); keep makers mixed across examples.
- Remove S-BX-123 (a third-party copy of a registration-only JEDEC document) from F10/F12; the other sources cover them.
- Every changed number gets its fact-sheet row updated; keep (TV) markers.

## Not changed
The spine, act structure (apart from D1/D11), and the strongest scenes named by the reviewers (1.2, 2.2, 2.7, 3.1,
3.2, 3.3, 3.4, 4.3, 4.4, 6.1, map close).
