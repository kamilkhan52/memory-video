# Round 3 decisions (binding) — script draft 3, 2026-12-15

Reports: `r3_accuracy.md` (0 blocking, 3 major, 20 minor, 15 nit), `r3_architect.md` (Fable 5.2: 0 / 3 / 10 / 7),
`r3_viewer.md` (0 / 4–5 / 13 / 7), `r3_narrative.md` (0 / 8 / 16 / 5). First round with no blocking finding.

**General rule.** As in rounds 1–2 (apply blocking/major unless declined; minors unless they break the 4,000–4,150
word budget or a decision; same conflict order). Round 1 and 2 decisions still hold unless overridden here.

## Decisions
**F1. GDDR7 rate wording (architect M1).** Say "twenty-eight gigabits per second for every bit of bus width" (or "per
data bit of the bus"), never "per pin"; screen label likewise. The PAM3 comparison (accuracy M1): "a third faster
than PAM4 and a third slower than two-level signalling" holds per data line (1.5 vs 2 vs 1 bits per symbol) — use it,
with no absolute symbol-rate number.

**F2. HBM energy rank (architect M3).** "That is in LPDDR5X's range, not below it"; keep "a third of a DDR5 module";
add the scope caveat on the gauge (the 7.1 bar is anchored to the memory power the chip reports, scope not
published). Answer the viewer's question in one on-screen line: the HBM3E figure is a measurement of a whole stack at
a higher rate; the HBM2 study is a design model (no spoken number needed).

**F3. Why rows did not get faster (architect M2, viewer).** Two cues in 1.2: the cell's tiny charge is shared onto a
bitline with far more capacitance, so the sense amplifier must wait for a small swing to develop and then restore it;
that RC and sensing time, not the pins, sets the row time. Use only what the notes support (source it in the fact
sheet; mark TV if only a snippet).

**F4. Dies per wire (architect m2, accuracy m12/m13).** Match 4.3's mechanism: dies in a stack form ranks of four;
each wire is shared by 2–4 dies (8- to 16-high); card row "dies per wire: 2–4 (one per rank answers)". Speech in 4.4:
"a dozen dies sit behind each thousand wires". Per-die ratio "about forty to fifty times".

**F5. The 200× payoff (narrative M5, viewer 3).** Say it plainly in 4.3: "a hundred and twenty-eight times the wires,
each up to one and a half times as fast: about two hundred times. Counted die for die, still forty to fifty times."
Address "many slow wires" vs pins up to 1.5× DDR5's: in 4.1 call them "many short wires" (or "wide, not fast"), and
in 4.3 say the pins are about as fast as DDR5's, not faster per wire by much.

**F6. Channel definition (viewer 1).** Define the channel once, early and consistently: in 0.1/1.3 a chip's eight
data wires join others to form a channel; DDR5 calls each 32-bit half a sub-channel; 2.1's module bus is "one channel
of two sub-channels". No term used before it is defined.

**F7. 1.3 "faster circuits" vs the title (viewer 2, architect m1, accuracy M2).** Rows open at the same speed; the
column path around the array is faster in graphics memory, paid for in area (say so only if sourced; otherwise "at a
cost in silicon"). "the pins need not wait for a row to open" (not "never wait"). Derive "channels get narrower" from
the fixed request size (narrative M2).

**F8. 3.4 vs 4.4 energy story (viewer 4, 5).** Make them agree: on a DDR5 module most energy is spent driving the
shared, terminated wires and the module's own chips (3.4); in HBM the off-stack hop is short, so most of what remains
is inside the stack (4.4) — "closeness saves the wire, not the work inside the memory". Narrate the x4 bar or remove
it; one line explains that the DRAM-internal part differs because of I/O rail standby and refresh (S04 split) — or
drop the internal-energy sub-bars if they invite the "same cell, different energy" confusion.

**F9. LPDDR ECC reservation (accuracy M3).** Give 768 → 720 GB as numbers; say "set aside, we infer for error
protection" or drop the reason.

**F10. B200 line (accuracy m11).** "on the same eight thousand wires" instead of "at the same bandwidth".

**F11. Opening and close (narrative M1, M6).** 0.1 opens on the 200× line within the first ~10 s and one line on why
it matters (what a server costs, how long a phone lasts, how fast a model answers); definitions follow. 6.2: land the
wafer point, speak DDR6 in one dated line or drop it from screen, drop "only" from "only because it chose a different
wire", close on "Two hundred times the bandwidth, from the same kind of cell. The cell is the same; what you choose is
the wire."

**F12. Wire card and Act 2 sag (narrative M3, M4, M7).** Always say "the wire card"; its spoken lines are short
verdicts against the DDR5 module. 2.6 per-core bandwidth: show the falling years first, then the 2026 bars as the
answer. 3.4 must not say "LPDDR5X on a module" before 3.6 (say "on a plug-in module, as we will see"). Trim 2.3–2.5
by ~10 %.

**F13. Viewer minors worth taking.** 1.1 "longer refresh time" → "each refresh takes longer"; 5.1 give a latency
reference point (local DDR5 ~114 ns idle) before CXL's added latency; 3.6 explain SOCAMM2's ~150 GB/s
(128 bits × 9.6 Gb/s ÷ 8).

**F14. Process.** Fix `ops/prompts/script_review.md` timing reference to ~128 words per minute including pauses.

## Declined
- Architect m (row hammer): out of scope, as in round 2.
- Viewer's wish for side-by-side latency of every family and $/GB: latency per family is not on the thread; prices
  wait for the S06 price part (now possible: full-text sources confirmed) — revisit in the storyboard phase.
