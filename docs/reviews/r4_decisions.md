# Round 4 decisions (binding) — script draft 4, 2026-12-16

Reports: `r4_accuracy.md` (0 blocking, 1 major, 11 minor, 13 nit), `r4_architect.md` (Fable 5.2: 0 / 1 / 9 / 6),
`r4_viewer.md` (0 / 3 / 18 / 8), `r4_narrative.md` (0 / 2 / 12 / 6). Second round with no blocking finding; 7 major,
so the round is not clean.

**General rule.** As in rounds 1–3: apply every blocking/major unless declined below; apply minors and nits unless
they break the word budget or a decision. Earlier decisions (D, E, F series) hold unless overridden here. Word budget
for draft 5: **4,000–4,100 words** (narrative N13: likely ~33 min at 4,146; aim ~4,060). Every new or changed number
gets a fact-sheet row or an updated row (tag, source, arithmetic); no new fact without a source in the notes.

## Decisions

**G1. HBM per-die ratio (architect A1 major, accuracy A4).** Name both bases in 4.3: "Each die that answers drives two
hundred and fifty-six wires to a DDR5 chip's eight: forty to fifty times the bandwidth while it answers. Shared over
all twelve dies, it is still about fifteen times." Screen: "per answering die: 256 wires vs 8 ≈ 39–49×; per die of a
12-high stack ≈ 13–16× [model]". Fix the 4.3 screen arithmetic: "128× the wires × 1.44–1.53× the rate ≈ 184–196×"
(accuracy A13/A14).

**G2. HBM4 rate (accuracy A1 major).** 4.6: "The standard set eight gigabits per second on each, two terabytes per
second per stack; shipping parts already run faster." Screen adds "shipping parts, 2026: 2.4–3.3 TB/s per stack
[vendor spec; press]" only from full-text quotes in the hbm notes (S-HBM-08, -09, -24; check each); update F121.

**G3. Energy wording (architect A2, A3; accuracy A2, A3).**
- 3.4: "A DDR5 server module: about twenty-two, about half of it on its wires and the chips that serve them."
- 3.4 inset: "Moving a bit from the array to the pins costs about the same in both"; label "array to pins, per bit
  (core rail)".
- 4.4: "That is roughly a third of our DDR5 figure, and no lower than LPDDR5X." Chart footnote: "DDR5, LPDDR5X:
  datasheet worst case; HBM3E: measured, scope not published".
- 4.4 (viewer m14): one spoken clause on why HBM3E (≈7) is above the HBM2 design study (≈4): a whole stack measured
  at a higher rate, counted like the bars before, against a design model of the bare stack. Keep it short.

**G4. LPDDR energy framing and the phone (viewer M3 major, narrative N7).** 3.4: "To compare like with like, put
LPDDR5X on a module of the same capacity; our model gives about six and a half." Narrate the on-package bar in a few
words ("soldered beside the processor, under five"). One phone line, worded to the sources: e.g. "That is why phones,
whose memory waits most of the time, use it." Tag the "waits most of the time" part [estimate] or soften to what the
lp notes support.

**G5. The open row (viewer M2 major).** 1.3, before the prefetch line: "Once a row is open, its sense amplifiers hold
all of it, and reads take pieces of it, one batch at a time." Screen: the open row lit in the sense-amplifier strip,
batches peeling off. The bank line then reads "while one bank opens a row, others serve reads".

**G6. Channel naming (viewer M1 major).** 1.3: "In DDR5, four eight-wire chips share one set of commands: a
thirty-two-wire channel. A server module carries two, so DDR5 calls each a sub-channel and the pair a channel." 2.1
keeps "one channel of two sub-channels", both words on screen with wire counts; Act 2 screen labels say "DDR channel"
where "channel" means the 64 + 16 bus.

**G7. The job moves inside Act 2 (narrative N1 major).** 2.1 sets the socket yardstick (12 channels, ≈ 600 GB/s
rated, at most ≈ 9 tokens/s: "keep that number"); 2.2: "Sharing buys capacity, and the bill is speed: on our job,
nine tokens per second become about seven." (new row: 12 × 64 bits × 5.2 GT/s ÷ 8 = 499 GB/s; ÷ 70.6 GB = 7.1
[model]); 2.6: "On our job, sixteen channels of them would allow about twenty-three tokens per second, against nine."
2.7 drops the three yardstick lines and becomes 3DS → wire card → the price.

**G8. The ending (narrative N2 major, N15).** Move the DDR6 line to 3.4 after the termination sentence ("DDR6,
previewed in late 2026, borrows that ground-terminated wire."; screen card moves with it). Compress the 6.2 diagonals
into "how often each byte can be touched", tied to the rack's two tanks; use the fact-sheet values (HBM/GDDR
hundredths of a second; server socket seconds; one CXL card tens of seconds — check S06 for the exact figures before
writing "over ten"). Drop the 6.2 floor sentence; drop the 0.2 floor sentence only if no other line uses "floor".
Close in one line: "Two hundred times the bandwidth, from the same kind of cell: what you choose is the wire." Keep
the on-screen title "The cell is the same. The wire is the choice."

**G9. CXL enters problem-first (narrative N8, N9; viewer m16, m17; architect A7).** Order: past the long-wire end of
the ladder → idle rented memory (half never touched) → bytes that sit idle need room, not a fast path, and pins run
out first → a DDR channel needs over 160 pins (as a callback, N20) → serial lane… Energy line: "Energy per bit rises
too, around a hundred picojoules: a controller, and a lot of DRAM waiting behind a narrow link." Job reading: "On our
job, one such module would allow at most one token every two seconds: a place for bytes that wait, not for the model."
(new row, 70.6 GB ÷ the module's GB/s [model]). Latency (viewer m17): one clause that the DRAM's own part of the
114 ns load is a few tens of nanoseconds (from S01 timings, [model]); the rest is the processor's caches, network and
controller — only as far as the notes support. Turnaround (viewer m16): half a sentence pointing back to the DDR bus
pausing to change direction, if Act 1/2 already shows it; otherwise screen only.

**G10. Minor and nit fixes accepted (wording as proposed in the reports unless noted).**
- Accuracy: A5 ("a dozen dies on a base die"); A6 ("refresh commands that pause the whole die"); A7/architect A11
  ("about eight thousand cells that open together"); A8/architect A6 ("twice a sixty-four-hundred module"); A9 ("ten
  to forty chips"); A10 (screen label adds the August 2026 DDR5-8000 update); A11 (eye label: both at 2,400 MT/s);
  A12 (3.3 wafer strip "(same report: HBM 4×)"); remaining nits at the reviser's judgment.
- Architect: A4 (25 % conditional: "to keep that, each sub-channel needs its own"; screen "9-chip modules: 12.5 %,
  weaker correction"); A5 (yield per bonding step); A8 ("a small on-chip SRAM"); A9 ("Measured laptops with smaller
  models reach about eighty percent of that ceiling; servers usually reach less of their rated bandwidth" or the
  on-screen alternative, whichever fits the budget); A12, A13, A14, A15, A16; A10 only as a wire-card label "up to 2
  ranks in the package" for LPDDR.
- Viewer: m2 (why smaller atoms: only if the notes source what graphics/AI processors fetch; otherwise neutral
  wording); m3 (say the transfer-rate unit once in 2.2; "MT/s" beside every bare rate on screen in Act 2); m4 ("load"
  defined in 2.2); m5 (why the clock first: it toggles fastest and reaches every chip — [estimate]); m6/N16 (CKD in
  one line; "The second fix…" framing); m7 (pins price without an unsourced total); m8 (GDDR7: "twenty-eight gigabits
  per second on each of its thirty-two data wires" if F-rows support 32 DQ at 28 Gb/s each; this supersedes F1's
  "every bit of bus width" wording; never "per pin"); m9/N6 (fraction line: "its symbols run faster than PAM4's,
  though slower than plain two-level signalling"; ratios on screen); m10 ("the report gives no breakdown"); m11/N10
  (cut the 768/720 line; merged 3.6 verdict); m12 (SOCAMM2's cost in one clause, only if sourced); m13 (card "dies per
  wire: 2–4 (8- to 16-high; ranks take turns)"; "thirty-two narrow channels" for pseudo-channels); m15 (why
  accelerators do not ring themselves with LPDDR: edge, from 3.5/4.4).
- Narrative: N3 (signpost "its bit is a tiny charge, and that causes two problems"; cut the 32 Gb/11 % line and the
  per-bank line from speech — keep on screen/detail; 1.2 opens "The second problem is reading it"); N5 (Act 2 ending
  pull into GDDR); N11 (4.4 opening question); N12 ("one stack" in the card verdict); N14 (merge the die definition
  into the cell line); N17; N18 (vary one or two "price" formulas); N20.

**G11. To-verify items cleared (`docs/reviews/tv_check_2026-12-16.md`).** Fold all six results into the fact sheet
(rows F12, F103, F112, F133, F138, F142; sources into `docs/sources/*.md` with quotes, URLs, access date) and remove
every `(TV)` marker they cover. Consequences: F12 410 ns becomes [vendor spec] (the 32 Gb line may stay off the
narration per N3, screen label "410 ns [vendor spec]"); F112 B200 8 TB/s [vendor spec, per GPU from the 8-GPU system
figure] may be drawn for both cases, 192 GB only as stack capacity; F103 screen may show "interposer wiring 1–4 µm
line/space [paper] vs board traces ≥ 90 µm [vendor spec]" (never "CoWoS wiring"); F138 may say "about ten times"
(7.8× on 1z, 11.7× on a D1b LPDDR5X die [analyst]); F142 the 4 Gb vs 8 Gb die figure may return to the screen (speech
unchanged unless words allow); F133 SSD 75 µs [vendor spec], ≈ 660× the 114 ns load. Update the fact sheet's TV list.

## Declined
- Narrative N4 (move the GDDR pair from 1.3 to 3.1): runtime is tight; keep in 1.3.
- Narrative N19 (SRAM job reading): adds words; the rack-vs-accelerator capacity line carries the point.
- Viewer m1 (spoken per-die caveat in 0.1): G1 pays it off in 4.3; an on-screen "per die: see Act 4" note is allowed.
- Viewer m18 ($/GB ordering): prices wait for the S06 price part (storyboard-phase decision, as in rounds 1–3).
- Architect A10 clocking/training and row hammer: out of scope (as in rounds 2–3).
