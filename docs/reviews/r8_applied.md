# Round 8: how the decisions and findings were applied (script draft 9, 2026-12-16)

Draft 9: **4,250 narration words, 261 cues, about 32.2 min at 132 wpm** (TTS calibration of 2026-12-16). Budget at
most 4,250 (`r8_decisions.md`): **met exactly**, with K1 and all fifteen listed speech changes applied; nothing was
dropped for words. Draft 8 had 4,233 words and 258 cues. Counter: `python3 tools/split_narration.py --check`, run with
`--check` only; no `video/` file was touched. Scene targets are reset from the draft-9 counts at 132 wpm (rounded to
5 s) and sum to 32:20. The act minutes are words ÷ 132. The longest cues are 27 words: 1.3 (decision item 1's exact
text) and 4.4 (J4's, unchanged). One sentence of 28 words (3.4, item 7) was split at its colon into two cues; no word
changed. No fact row was added or retired. 31 rows carry a "**Draft 9:**" note: F4, F21, F22, F25, F30, F40, F41, F45,
F47, F66, F86, F88, F89, F96, F109, F111, F113, F118, F120, F121, F123, F131, F136, F137, F154, F164, F166, F169, F174,
F181, F182. The fact sheet also gets a new header sentence and a "Round 8" block in Conflicts. Files edited:
`docs/script.md`, `docs/fact_sheet.md`, `docs/sources/lpddr.md` (the S-LP-17 quote) and this file.

## Major

| Id | How it was applied (final text) |
|---|---|
| K1 | 5.2, exact text: "No refresh, and a read from a small block costs about a hundredth of the energy of an off-chip one." [F136] [F137] (20 words). Screen item 2 keeps "45 nm: 32-bit read from 32 KB SRAM 5 pJ, from off-chip DRAM 640 pJ [paper]" → "≈ 1/128 [model]" and adds, in small type, "larger blocks cost more per read [estimate]". F137 note: the 640 pJ off-chip access is ≈ 20 pJ/bit (640 ÷ 32), a DDR-class access like 3.4's DDR5 bar (21.9), not in-package LPDDR (4.6); against that, the same read would be nearer a thirtieth [model]. The reviewer's recalled larger-block figures are not in the notes and are not used. The F137 claim cell now says "small on-chip SRAM block". |

## Speech changes (exact decision text)

| # | Scene | Final text / change | Δ words |
|---|---|---|---|
| 1 | 1.3 | **Condition met** (see Conditional outcomes). "From one group of banks, a new batch can leave only about every five nanoseconds, in DDR4 and DDR5 alike: DDR5 doubled the batch, not the pace." [F22] [F25] Screen item 2: "same bank group: one batch per 5 ns (DDR4 and DDR5); alternating groups: 2.5 ns at DDR4-3200 and DDR5-6400 [vendor spec]". The two old "→ one batch per 2.5 ns" arrows are trimmed so 2.5 ns is not shown twice, and the small grade line now begins "alternating groups,". Item 4 label: "32 banks in 8 groups: reads alternate groups to keep the pins busy". | +5 |
| 2 | 2.1 | "A server module carries two thirty-two-wire channels, each with eight more wires for error checking." [F30] | −1 |
| 3 | 2.3 | "Command wires suffer first: every chip on a channel listens to them; without help, up to twenty loads on each wire." [F40] [F41] (the decision's punctuation fit). | +2 |
| 4 | 2.5 | "DDR5's sixteen-bit batch means a burst of sixteen transfers on each wire; on DDR4's single sixty-four-wire channel that would return two cache lines." [F47] Screen item 1 reads "DDR4's single 64-wire channel with a 16-beat burst" to match. | +1 |
| 5 | 3.4 | "LPDDR5X on a module, which we meet shortly, with as much memory per channel: about six and a half." [F88] | +3 |
| 6 | 3.4 | "Reading bits out of each chip's array costs about the same in both." [F174] | +2 |
| 7 | 3.4 | "The largest part of the gap is the wire." [F174] / "DDR5's pins drive a higher voltage into termination, and their circuits stay powered whether or not they are sending." [F174] [F86]. Split at the colon: 28 words as one cue. Screen: the 2.8 segment reads "I/O rail, standing (all 20 chips, both ranks)" and lights on the new clause. Claim line updated. | +4, +1 cue |
| 8 | 3.5 | New first cue "Can phone memory also deliver bandwidth?", then "With enough private channels around a processor, it reaches a mid-range graphics card's." [F89] The question is a transition and carries no marker. | +4, +1 cue |
| 9 | 3.6 | "On the wire card: three times a server module's bandwidth, on twice the data wires, at LPDDR's energy, and replaceable again." [F96] [F88] **Screen fitting** (spoken claim without a screen anchor): small under item 3, "energy per bit: 6.5 against 21.9 pJ (3.4) [model]". 6.5 is the S04 config "LPDDR5X SOCAMM/LPCAMM2". | +3 |
| 10 | 3.6 / 4.4 | 3.6's last cue: "The widest ring of graphics memory today stops at about one point eight terabytes per second." [F169] 4.4's ring line is deleted, and 4.4 item 7 keeps "16 GDDR7 chips: 1.8 TB/s, ≤ 96 GB". **Screen fitting:** new 3.6 item 7, "widest ring today: 16 GDDR7 chips, 512 bits: 1.8 TB/s [vendor spec]", so the spoken number appears on screen. Both Claim lines updated. | −2 (0 cues net) |
| 11 | 4.3 | "In one maker's stacks, four dies work side by side, each serving four of the sixteen channels through its own banks." [F111] [F166] [F181] / "More dies add sets of four that take turns on the same wires, so height adds capacity, not bandwidth." [F111] Wire card: "sets of 4 dies take turns". **Screen fitting** (the decision drops "rank" for HBM): item 4 reads "Four dies light side by side" / "4 dies side by side, 256 wires each", and "Four more dies are added, a set that takes turns". The Claim line says "in sets of four". The Detail names the source's term (S-HBM-15: "rank", a shared stack ID). | −1 |
| 12 | 4.4 | "That is roughly a third of our DDR5 figure, and in the same range as LPDDR5X." [F113] [F88] | +1 |
| 13 | 4.5 | "But one bad bonding step can still scrap the stack." [F118] (F109 no longer cited on this line). Screen item 4's after-mounting label is now shown "as the bonding line is spoken". | −8 |
| 14 | 5.3 | "So the units stay small and slow." [F164] (screen item 4 names both kinds). | −12 |
| 15 | 1.4 | After "Each step buys bandwidth or energy, and gives up capacity or the freedom to swap a part.", the new cue "Each rung keeps the same cell, in a die built around its exit." [F21] [F120] Screen item 3's existing label now appears on this line. | +13, +1 cue |

Net: K1 +3 and items +14 = **+17 words** (4,233 → 4,250); **+3 cues** (258 → 261).

## Screen and Detail changes

| Scene | Finding | Change |
|---|---|---|
| 3.6 | Arch m3 | Under the capacity bars: "GB per data wire: SOCAMM2 1.5–2; DDR5 4 with 1 module per memory channel, 8 with 2 [model]". Arithmetic: 1,536–2,048 GB ÷ 1,024 data wires = 1.5–2.0; 3,072 ÷ 768 = 4.0; 6,144 ÷ 768 = 8.0. |
| 3.6 | Accuracy A-m1 | DDR5 bar: "DDR5 socket, 12 memory channels: 3 TB (12 × 256 GB); 6 TB with 2 per memory channel, or with 512 GB stacked modules [vendor spec; model]". S-DDR-37 and S-DDR-36 are added to F182. |
| 3.6 | Accuracy A-m3 | SOCAMM2 bar: "8 SOCAMM2: 1.5 TB (8 × 192 GB) to 2 TB (8 × 256 GB, sampling, March 2026) [vendor spec; press]". F182 quotes TrendForce verbatim (see F182 below). |
| 3.6 | Arch m8 | Next to the protection strip: "DDR5 RDIMM: 25 % check bits, survives a failed chip (2.5); here 1/16, scheme not published [vendor spec; estimate]". |
| 3.4 | Arch n3 | **Values verified** in `results/s04_energy/results.md` (stream, nominal). The tenth-load chart is now bars in pJ/bit: "at 10 % load / full load: DDR5 RDIMM 106.5 / 21.9; LPDDR5X module 26.4 / 6.5 (band 9–53: depends on idle state); in the package 9.6 / 4.6 [model]". The LPDDR5X module's corner band is 9.2–52.9. Its idle dies sit between power-down and standby in the model (`docs/studies/s04_energy.md`, background row), which is why the band is the widest. The DDR5 band is 62.3–162.7 and the package band 4.1–17.6 (Detail only). The ratio labels ×5 / ×4 / ×2 are gone. |
| 4.4 | Arch n4 | On the HBM3E bar: "test opens a row every 128 B; the DDR5 and LPDDR5X bars read from open rows". The chart footnote keeps only the scope line. |
| 4.6 | Arch m5 + narr n6 | Item 4 adds, in small type, "faster wires need stronger transceivers: more I/O energy per bit [estimate]". No public serializer figure exists, so nothing is spoken. |
| 5.1 | Arch m7 | **Condition met.** Item 2 adds, in small type, "one device can serve several servers (pooling) [paper]" (F131 note). |
| 4.4 | Narr m5 | Item 8, the silent LPDDR overflow, is dropped; its numbers stay in the Detail for the description. |
| — | Accuracy A-m7 | Stale cells refreshed: F4 (1.44–1.53×, "DDR5-6400 pin"); F66 (draft-8 card and counter); F88 (tag "datasheet values + estimates", the standing label, the tenth-load bars); F111 (claim and card: 2–3 dies, 8- to 12-high, "sets of 4 dies"); F113 (bar tag, bar note, the measured line); F121 (2.4–3.0 TB/s; rated up to 3.3); F123 ("Standard Package HBM4"; the "serialized HBM4" gloss is gone); F154 (LPDDR 0.2–1.5 s; socket "≈ 12 s with 2"); F174 (tag on the nominal basis). |
| — | Narr n8 | Per-scene word table recomputed from the final draft-9 counts. A Δ-vs-draft-8 column was added; the base is the true draft-8 count, 4,233. |

**Record corrections (not speech):**
- Accuracy A-n1: the 2.4 Detail and F45 now quote the line as spoken after the r7 addendum trim: "…twenty-four hundred instead of twenty-one hundred…".
- Accuracy A-n2: the 4.6 Detail and F123 now quote "so stacks can sit back from the processor's edge".

## F182 and S-LP-17

The verbatim quote was **not** in `docs/sources/lpddr.md`; only the paraphrase "up to 2 TB on an 8-channel CPU" was
there. It is now added to the S-LP-17 entry: "enabling up to 2TB of LPDRAM on an 8-channel server CPU platform" and
Micron "has started shipping customer samples of a 256GB SOCAMM2", marked "quote confirmed by round-8 accuracy
reviewer's fetch, 2026-12-16". No fetch was made in this session.

F182 changes:
- **Claim:** adds "sampling, March 2026" and the 512 GB route.
- **Value:** all four new 3.6 labels.
- **Tag:** "2 TB [press, sampling]"; "512 GB modules [press]".
- **Sources:** the quote, plus S-DDR-37 and S-DDR-36.
- **Note:** the draft-8 phrase "this is the notes' paraphrase, not a quoted string" is replaced by the confirmed quote.

## Conditional outcomes

1. **Item 1 (1.3, 5 ns): applied.**
   - `docs/studies/s01_array.md` gives DDR5 tCCD_L = max(8 nCK, 5 ns) and reports that tCCD_S and tCCD_L at 6400 agree with the source.
   - The study's full preset table (`results/s01_array/preset_vs_source.csv`, cited from the study as "Full list") gives DDR4-3200 tCCD_L 5.0 ns [vendor spec, S-DDR-03; preset 5.00] and DDR5-6400 5.0 ns [vendor spec, S-DDR-04; preset 4.99].
   - `presets_ns.csv` gives 4.99 ns at DDR5-4800.
   - Caveat for round 9: the S-DDR-03 quote list in `docs/sources/ddr.md` does not itself record a tCCD_L string. The DDR4 value rests on the S01 table's datasheet column.
2. **Arch m7 (5.1 pooling label): applied.** S-BX-01 is Pond, "CXL-Based Memory Pooling Systems for Cloud Platforms": pools of 8–16 sockets, and "Pond reduces DRAM costs by 7%…". beyond Mechanisms says: "Pooling (CXL 2.0): a device … is carved up and each slice is assigned to one host".
3. **Tenth-load pJ/bit values: applied as found.** They match the decision's numbers exactly (106.5 / 21.9; 26.4 / 6.5, corner band 9.2–52.9 → "9–53"; 9.6 / 4.6), in `results/s04_energy/results.md` and `energy_table.csv`.

## Not applied, and why

- **Declined in `r8_decisions.md`:** narrative m3 (3DS move); architect m6 (GDDR6 energy bar); the viewer minors listed there; architect n5 and n6; viewer nits.
- **Findings the decisions do not list** (policy: "nothing else"):
  - Accuracy A-n3: the inset's "0.4" is the module value; the package value is 0.3.
  - Accuracy A-n4: in the 3.4 Detail and F174, "much of the rest" counts the core read (0.93) as busy-or-not power. Standing power alone is 4.14 of 6.92 = 60 %, so "much of" still holds; the record should say so.
  - Accuracy A-n5 (4.3 item 7: "at 1.2–1.5× the rate"), A-n6 ("whole, faster stacks") and A-n7 (6.2: "about fifteen for a CXL card").
  - Architect m1's optional GDDR6 same-group label.
  - Narrative n3 (storyboard glyphs).
  - The rest of narrative m5: hold times for 2.3, the 3.6 strip and the closing title. These are noted in the Word-count production note only; `video/storyboard.md` was not edited.
- **Open points for round 9** (wording unchanged, flagged so the next reviewer is not surprised):
  - 1.3 now speaks the DDR pace on the same-group basis (5 ns). The next line keeps GDDR's "one batch about every nanosecond", which is GDDR6's pin-burst (alternating) basis; on S01's preset its same-group figure is 2.28 ns, still faster than 5 ns. A careful reviewer may ask for like-with-like.
  - 3.6 still says "or six with two modules per memory channel" while the screen also names the 512 GB route. Accuracy A-m1 judged this acceptable with the label.

## Fact sheet

- **No new rows; none retired.**
- **Rewritten claim cells:** F22, F47, F88, F96, F111, F113, F118, F123, F137, F164, F169, F174, F182.
- **Refreshed value or tag cells:** F4, F22, F25, F47, F66, F88, F111, F113, F121, F123, F131, F137, F154, F169, F174, F182.
- **Draft 9 notes:** 31 rows, listed in the header of this file.
- **Header:** names draft 9.
- **Conflicts, Round 8:** DDR5 capacity at one module per memory channel (3 TB with 256 GB modules against 6 TB with 512 GB modules; the yardstick socket's support for 512 GB is not in the notes); the array pace, 2.5 ns (tCCD_S) against 5 ns (tCCD_L).

## Checks run

- `python3 tools/split_narration.py --check`: 30 scenes, 261 cues, 4,250 words, ~32.2 min at 132 wpm.
- **Markers.** A scripted scan found 37 narration lines without a marker. 36 are the draft-8 transitions, unchanged. The new one is 3.5's question "Can phone memory also deliver bandwidth?", a transition. Every changed or new factual line carries a marker.
- **F-numbers.** Every cited F-number exists in the fact sheet, and none is retired.
- **Cue length.** The longest cue is 27 words (1.3 and 4.4); every other cue is ≤ 26.
- **Spoken numbers against screen and rows:**

| Scene | Spoken | Screen | Row |
|---|---|---|---|
| 1.3 | about every five nanoseconds | "one batch per 5 ns" | F22 |
| 2.1 | thirty-two-wire channels, eight more wires | "DDR5 channel: 32 + 8 wires" | F30 |
| 2.3 | up to twenty | "5–20 chip inputs per channel" | F40 |
| 2.5 | sixteen transfers, sixty-four-wire channel, two cache lines | "64 × 16 = 128 B = two cache lines" | F47 |
| 3.4 | about six and a half | 6.5 | F88 |
| 3.6 | about one point eight terabytes per second | new item 7, "1.8 TB/s" (1,792 GB/s) | F169, F72 |
| 4.3 | four of the sixteen channels | "16 channels, 4 per die" | F111, F181 |
| 4.4 | a third, in the same range as LPDDR5X | 7.1 against 21.9, 6.5 and 4.6 | F113, F88 |
| 5.2 | about a hundredth | 5 / 640 = 1/128 | F137 |

  Unchanged spoken numbers keep the draft-8 checks in `r7_applied.md`.
