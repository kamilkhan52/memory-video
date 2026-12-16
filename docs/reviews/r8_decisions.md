# Round 8 decisions (binding) — script draft 8, 2026-12-16

Reports: `r8_accuracy.md` (0 blocking / 0 major / 7 minor / 7 nit), `r8_architect.md` (Fable 5.2: 0 / 1 / 8 / 6),
`r8_viewer.md` (0 / 0 / 10 / 9), `r8_narrative.md` (0 / 0 / 5 / 8). One major (SRAM read energy stated for all on-chip
SRAM from a 32 KB source). The round is **not clean**; rounds 9 and 10 remain under the cap.

**Policy for the last rounds (triage owner).** Round 7 showed that new spoken lines draw new majors. Draft 9 therefore
changes speech only where a finding needs it, uses wording already checked against a source, and prefers screen-only
fixes. Structural moves are declined. Every changed fact keeps its row with a "**Draft 9:** <id>" note. Budget:
**at most 4,250 words** (`python3 tools/split_narration.py --check`).

## Major

**K1. 5.2: qualify the SRAM read energy (architect M1).** "No refresh, and a read that costs about a hundredth of the
energy of an off-chip one." → "No refresh, and a read from a small block costs about a hundredth of the energy of an
off-chip one." [F136] [F137]. Screen item 2 keeps "32 KB SRAM … 45 nm" and adds small "larger blocks cost more per read
[estimate]". F137 note: the 640 pJ off-chip access is ≈ 20 pJ/bit, a DDR-class access, not in-package LPDDR.

## Speech changes accepted (exact text)

1. Arch m1 (1.3), **only if** `docs/studies/s01_array.md` or the ddr notes give tCCD_L = 5 ns for DDR4 and DDR5
   (max(5 nCK, 5 ns) and max(8 nCK, 5 ns)): replace "Either way, the array hands over one batch about every two and a
   half nanoseconds: DDR5 doubled the batch, not the pace." with "From one group of banks, a new batch can leave only
   about every five nanoseconds, in DDR4 and DDR5 alike: DDR5 doubled the batch, not the pace." Screen item 2 adds
   "same bank group: one batch per 5 ns (DDR4 and DDR5); alternating groups: 2.5 ns at DDR4-3200 and DDR5-6400 [vendor
   spec]"; the banks label reads "32 banks in 8 groups: reads alternate groups to keep the pins busy". If the 5 ns is
   not in the notes, leave the line unchanged.
2. Narr m1 (2.1): "A server module carries two thirty-two-wire channels, each with eight more wires for error
   checking." [F30]
3. Arch n2 (2.3): "Command wires suffer first: every chip on a channel listens to them: without help, up to twenty
   loads on each wire." (fit the punctuation: "…listens to them; without help, up to twenty loads on each wire.")
4. Arch n1 + viewer (2.5): "DDR5's sixteen-bit batch means a burst of sixteen transfers on each wire; on DDR4's single
   sixty-four-wire channel that would return two cache lines." [F47]
5. Viewer (3.4): "LPDDR5X on a module, which we meet shortly, with as much memory per channel: about six and a half."
6. Accuracy (3.4): "Reading bits out of each chip's array costs about the same in both." [F174]
7. Arch m2 (3.4): "…DDR5's pins drive a higher voltage into termination, and their circuits stay powered whether or not
   they are sending." Screen: the 2.8 segment reads "I/O rail, standing (all 20 chips, both ranks)".
8. Narr m4 (3.5): new first cue "Can phone memory also deliver bandwidth?"; then "With enough private channels around
   a processor, it reaches a mid-range graphics card's." [F89]
9. Viewer (3.6 verdict): "On the wire card: three times a server module's bandwidth, on twice the data wires, at
   LPDDR's energy, and replaceable again." [F96] [F88]
10. Narr m2 (end of 3.6 / 4.4): add as 3.6's last cue "The widest ring of graphics memory today stops at about one
    point eight terabytes per second." [F169]; delete 4.4's "A ring of graphics memory stops today at about one point
    eight terabytes per second and ninety-six gigabytes." (4.4 screen item 7 keeps the GDDR point, 1.8 TB/s, ≤ 96 GB.)
11. Accuracy + arch r7 m1 (4.3): drop "rank" for HBM (2.1 defines a rank as chips answering one command together):
    "In one maker's stacks, four dies work side by side, each serving four of the sixteen channels through its own
    banks." / "More dies add sets of four that take turns on the same wires, so height adds capacity, not bandwidth."
    [F111] [F166] [F181]. The wire card's "ranks take turns" label becomes "sets of 4 dies take turns".
12. Accuracy (4.4): "…and about the same as LPDDR5X." → "…and in the same range as LPDDR5X." [F113] [F88]
13. Arch m4 + accuracy (4.5): "But one bad bonding step can still scrap the stack." (the after-mounting loss stays on
    screen) [F118]
14. Narr n1 (5.3): "So the units stay small and slow." (screen item 4 names both kinds) [F164]
15. Narr n2 (1.4): after "Each step buys bandwidth or energy, and gives up capacity or the freedom to swap a part.",
    add "Each rung keeps the same cell, in a die built around its exit." [F21] [F120] (the 1.4 screen label already
    says this; it reconciles "same cell" with 3.3's and 4.5's die costs).

## Screen and Detail changes accepted
- Arch m3 (3.6): under the capacity bars "GB per data wire: SOCAMM2 1.5–2; DDR5 4 with 1 module per memory channel, 8
  with 2 [model]".
- Accuracy (3.6): DDR5 basis label "3 TB (12 × 256 GB); 6 TB with 2 per memory channel, or with 512 GB stacked modules
  [vendor spec; model]" (S-DDR-37 for 512 GB); the 2 TB SOCAMM2 figure carries "sampling, March 2026" and the TrendForce
  quote verbatim in F182 (the accuracy reviewer confirmed: "up to 2TB of LPDRAM on an 8-channel server CPU platform").
- Arch m8 (3.6): next to the protection strip "DDR5 RDIMM: 25 % check bits, survives a failed chip (2.5); here 1/16,
  scheme not published [vendor spec; estimate]".
- Arch n3 (3.4, AGENTS.md "no ratio axes"): the tenth-load chart becomes bars in pJ/bit beside the full-load ones
  (DDR5 RDIMM 106.5 vs 21.9; LPDDR5X module 26.4 vs 6.5, band 9–53 "depends on idle state"; in package 9.6 vs 4.6
  [model]); verify each value in `results/s04_energy/`.
- Arch n4 (4.4): the access-pattern footnote moves onto the HBM3E bar.
- Arch m5 + narr n6 (4.6): item 4 adds "faster wires need stronger transceivers: more I/O energy per bit [estimate]".
- Arch m7 (5.1): item 2 adds "one device can serve several servers (pooling) [paper]" only if S-BX-01's notes say so.
- Narr m5: drop 4.4 item 8 (silent LPDDR overflow).
- Accuracy: refresh the stale "Value on screen" and tag cells of F4, F66, F88, F111, F113, F121, F123 ("Standard
  Package HBM4"), F154, F174 to match the script.
- Narr n8: per-scene word table recomputed from the final draft-9 counts.

## Declined
- Narr m3 (move the 3DS lines into Act 2's middle): structural churn this late; 2.4's "we will meet shortly" stays.
- Arch m6 (GDDR6 hatched energy bar): the S04 GDDR rows rest mostly on estimates; the note "GDDR7: no public energy
  figure" stays.
- Viewer minors not listed above (1.2 tRC vs tRCD, 1.3 atom size, 3.4 termination physics, 4.4 4 vs 7 pJ, 4.5 height,
  5.1 "far end", serial-link direction): wording or curiosity under the calibration; each would add a spoken line in
  the last rounds.
- Arch n5, n6; viewer nits: no change needed or wording preferences.

## Addendum (triage owner, after the reviser, 2026-12-16)
Item 1 (1.3 same-group 5 ns) was applied by the reviser and then **reverted in speech**: the next spoken line gives GDDR's
pace as "one batch about every nanosecond" (F21), which is the alternating-group (pin-burst) basis, so speaking DDR on
the same-group basis would compare different bases. The 5 ns same-group fact and the bank-group reason stay on screen
(1.3 items 2 and 4). Draft 9 final: **4,245 words, 261 cues, ≈ 32.2 min**.
