# Round 10: memory-architect adversary (script draft 10)

Reviewer: fresh, role 2 of `ops/prompts/script_review.md` (senior DRAM / memory-system architect). No other file in
`docs/reviews/` was read.

## Inputs
- `docs/script.md`, draft 10 (2026-12-16), all scenes 0.1–6.2: narration, On screen, Detail.
- `docs/fact_sheet.md`: rows checked against the narration for the mechanisms attacked here (F10, F21, F26, F35, F41,
  F42, F44, F50, F58, F60, F62, F63, F75, F78, F80, F84, F86, F103, F104, F109, F111, F116–F123, F125, F130, F136–F138,
  F150, F163, F168, F178, F181).
- `docs/sources/hbm.md` (S-HBM-18 quote, Mechanisms 8), `docs/sources/gddr.md`, `docs/sources/lpddr.md` (spot checks).
- `docs/studies/s04_energy.md` (method, validation table, results table).
- Not checked: number-by-number agreement with the sources (the accuracy reviewer's job); `results/` raw files.

## Overall

No blocking and no major finding. The mechanisms an architect would test first are stated correctly: prefetch and burst
against bank groups (1.3, with the same-group 5 ns on screen), POD against ground-terminated signalling (3.4), RCD
against data buffer against the MRDIMM's multiplexing (2.3, 2.4, 2.6; the ranks run at the same time, the fast link is
host to buffer), clamshell (3.3), PAM3's eye and symbol rate (3.2), HBM channels, halves and sets of four dies (4.3),
"closeness saves the wire, not the work inside the memory" (4.4), and the DRAM share of a 115 ns load (5.1). The three
framings the brief names are handled: "same cell" is qualified by "in a die built around its exit" (1.4) and by the
wafer costs (3.3, 4.5); "closer is better" is refuted in 4.4; HBM is never called low latency.

What remains is minor: two causal attributions that are stronger than their support (3.4 reach, 3.3 silicon), one
energy number carried to modules it was not modelled for (3.6), caveats that live only in the Detail (4.5, 5.2), and
nits. None needs another round.

## Findings

### Blocking
None.

### Major
None.

### Minor

**m1. 3.4, last line (and its echo in 6.2).**
> "LPDDR's price is reach and capacity: a low-voltage swing leaves little margin for echoes, so one package per channel, on a short, clean path."

What is wrong: the cause is asserted, tagged [estimate] (F168), and is not the one an architect would give. The
script's own 2.2 shows a 1.2 V DDR4 bus with a measured eye of 100–160 mV, so a 1.1 V rail does not buy large margin
either, and GDDR at 1.2–1.35 V is also one chip per wire. LPDDR is one package per channel because its standard
defines a point-to-point link with no register and no data buffer to hide extra loads behind; any multi-load wire is
hard at these rates (2.2's own lesson: DDR5 falls to one module per memory channel at its top rates). F168's note says
the row was meant to be "stated as how the interface was specified, not as a margin calculation"; the spoken line is
a margin argument.

Fix (same length): "LPDDR's price is reach and capacity: its standard has no buffer chips to hide extra loads behind,
so one package per channel, on a short, clean path." 6.2's "A low-voltage wire bought energy and paid in reach" can
stay as a recap.

**m2. 3.3.**
> "Speed also costs silicon: a gigabyte of GDDR7 reportedly takes about one point seven times the wafer of standard DRAM."

What is wrong: the colon makes speed the cause of the 1.7×. F150 says the ratio is a single report with no breakdown
and is "not presented as caused by the faster column path"; the screen says "no breakdown given". An expert would
list other contributors (small-capacity dies, node, test time, volume). The direction is plausible; the attribution is
not sourced.

Fix: "GDDR also costs silicon: a gigabyte of GDDR7 reportedly takes about one point seven times the wafer of standard
DRAM." (the claim line of the scene, "speed also costs silicon", should change with it).

**m3. 3.6, verdict and screen item 3.**
> "On the wire card: three times a server module's bandwidth, on twice the data wires, at LPDDR's energy, and replaceable again."
> screen: "energy per bit: 6.5 against 21.9 pJ (3.4) [model]"

What is wrong: 6.5 pJ/bit is the S04 config with 16 GB per x16 channel (a 128 GB module). Two lines later the scene
quotes 192 GB and 256 GB modules, which are 24 and 32 GB per channel. By 3.4's own rule ("the more memory sits behind
a wire, the more each delivered bit pays") those modules sit above 6.5, and the tenth-load band for this config is
already 9–53 pJ/bit. The spoken "at LPDDR's energy" survives; the screen number is attached to modules it was not
computed for.

Fix (screen only): "energy per bit: 6.5 against 21.9 pJ (3.4; 16 GB per channel, a 128 GB module) [model]". If S04 is
rerun at 24–32 GB per channel, show that value instead.

**m4. 4.5.**
> "One maker's HBM3 die held about half the bits per area of its standard DDR4 die."

What is wrong: two things. (a) The Detail still records the spoken text as "…its standard DDR4 die, though on a
different process"; the narration no longer has the clause, so the record and the line disagree. (b) The clause may be
wrong anyway: the notes name only the DDR4 die's node (D1z, S-HBM-18) and hbm Mechanisms 8 reads the pair as "lower
than DDR at the same node". The screen label "(one maker; different process nodes)" therefore asserts something the
notes do not support.

Fix: keep the narration as it is; change the screen label to "(one maker; DDR4 on its D1z node; HBM3 node not
stated)"; correct the Detail line. An expert would add one reason that is in the notes and costs nothing on screen:
"die footprint fixed by the standard".

**m5. 5.2.**
> "No refresh, and a read from a small block costs about a hundredth of the energy of an off-chip one."

What is wrong: one-sided as heard. A 6T cell leaks all the time, and per stored bit its standing power is well above
DRAM's refresh power; "no refresh" alone sounds like free retention. The Detail says "SRAM cells leak all the time;
the saving is per access", and F137 says draft 2 had it on screen, but the current On screen list does not.

Fix (screen, item 2): restore "SRAM leaks all the time; the saving is per access [estimate]".

**m6. 3.6, spoken cost of SOCAMM2.**
> "What it keeps from LPDDR is the limit: one package on each channel, and no second module."

What is wrong: for a server module the cost an architect lists first after capacity is protection: no chip-failure
correction of the DDR5 RDIMM kind, scheme not published. The script has this only as a silent strip (item 5). A viewer
who listens hears capacity as the whole price of "replaceable again".

Fix (7 words, inside the remaining budget): "What it keeps from LPDDR is the limit: one package on each channel, no
second module, and lighter error protection." If the budget is tight, leave as is; the strip is adequate.

**m7. 4.5, height.**
> "Height: a fixed package height, at most seven hundred and seventy-five micrometres, for up to sixteen dies."

What is wrong: no reason is given for the limit, so it reads as arbitrary, and it is the one bound in the scene
without a mechanism. The reason is geometric: the stack has to end level with the processor die beside it, under one
lid or cold plate. The Detail says the notes give only the 720 → 775 µm change; the screen can still carry the reason
as an estimate.

Fix (screen, item 2): add "the stack must end level with the processor beside it, under one lid [estimate]".

### Nit

**n1. 1.4.** "about five hundred gigabytes per second inside, thirty-two at its pins": both are peaks during bursts
(F26), and a standard die could not open all banks at once (tFAW, in F26's note). The screen says "(peak)". Spoken
fix, +2 words: "up to about five hundred gigabytes per second inside".

**n2. 1.1.** "that cost our simulated DDR5 about eight percent of its bandwidth": saturated reads with all-bank
refresh is the worst case; a controller with idle time postpones refresh into gaps. The Detail says so; a screen word
"worst case: saturated reads" under the bar would pre-empt the objection.

**n3. 4.6.** "With the edge full, each stack must carry more": the HBM4 footprint also grew (about 10 × 11 to
12.4 × 11 mm in hbm Mechanisms 8), so part of the doubling is paid in edge length if the long side faces the
processor. Wires per millimetre of edge still rise; no change to speech. Optional screen note: "footprint ≈ 12.4 × 11
mm (HBM3E ≈ 10 × 11)".

**n4. 2.5.** On-die ECC: an expert expects the catch that single-bit correction inside the die can miscorrect a
double-bit error and that the host does not see each correction. The second half is on screen ("not reported per
read"); F50's note has the first. Nothing to change unless a spare label is wanted: "corrects one bit per 128; cannot
fix two".

**n5. 2.1.** "The chips that answer one command together are a rank: here, those ten." On a DDR5 RDIMM JEDEC's rank
is the 20 chips across both channels. The Detail explains the choice and it is consistent with 4.3 no longer saying
"rank" for HBM. Acceptable; noted only because a module engineer will notice.

**n6. 3.4, idle strip.** "I/O rail when idle: 80 mW per DDR5 chip" is the whole VDDQ rail (receivers, clocking,
delay-locked loop), not the output drivers. The label "I/O rail" is honest; "the wire" for all of it is an accounting
by rail. The small line under the strip already names the clock circuits. No change.

## What an expert would learn

- The "wires × beats = atom" rule (1.3, 2.5) as one explanation for DDR5's two half-width channels, HBM3's
  thirty-two-wire halves and the doubled check chips. Most architects know each fact and have not seen them joined.
- Same-bank-group against alternating-group pace in DDR4 and DDR5 in nanoseconds (1.3 screen): DDR5 doubled the batch,
  not the pace.
- The energy split by mechanism at one scope (3.4): array read about equal per chip bit; the gap is driving bits, the
  standing I/O rail, then standby and RCD. The capacity-matched pairing is the right control and is rarely done.
- 4.4: most of HBM's energy is inside the stack, and at a common scope HBM sits in LPDDR5X's range, not below it.
- SOCAMM2 read per data wire in both bandwidth and capacity against RDIMM and MRDIMM (3.6 screen).
- The seconds-to-read-all diagonals (6.2) as a single axis that orders HBM, LPDDR, DDR and CXL.

## Where it is weakest

1. **The energy chain (3.4, 3.6, 4.4, 5.1).** Every bar is a model on datasheet currents with estimated host PHY, RCD
   and regulator terms; the HBM3E bar is anchored to one measurement whose scope is not published, after the bottom-up
   model missed it by 21 % (S04). The script says all this on screen and claims no ordering against LPDDR, which is
   the right restraint, but it is the part an expert would probe hardest, and m3 is where a number travels furthest
   from its config.
2. **Causes tagged [estimate].** LPDDR's reach (m1), GDDR's silicon (m2), the HBM height limit (m7), stacked dies
   running hotter (4.5, no number). Each is plausible; m1 and m2 are worded more firmly than the support.
3. **Latency and protection as trade-offs.** Latency appears for CXL only, plus "rows open no sooner" for HBM; LPDDR's
   slower row timings are on screen in 1.2 and never spoken. Protection is spoken only for DDR5; GDDR's replay, HBM's
   error reporting and SOCAMM2's sixteenth are screen-only. This is a scope choice and acceptable; m6 is the one place
   where it changes what a listener concludes.
4. **Heat.** The bound that most limits stack height in practice gets one sentence and no number (F163 has none that
   is safe to show).

## Counts

| Severity | Count |
|---|---|
| Blocking | 0 |
| Major | 0 |
| Minor | 7 |
| Nit | 6 |

## The 3 most important fixes

1. **m1 (3.4):** give LPDDR's one-package limit its real cause, the point-to-point standard with no buffer chips, in
   place of the low-swing margin argument.
2. **m3 (3.6 screen):** label the 6.5 pJ/bit with its configuration (16 GB per channel, a 128 GB module), since the
   scene's 192–256 GB modules carry 24–32 GB per channel.
3. **m2 (3.3):** drop "Speed" as the stated cause of the 1.7× wafer figure ("GDDR also costs silicon: …"), in line
   with F150's own note.
