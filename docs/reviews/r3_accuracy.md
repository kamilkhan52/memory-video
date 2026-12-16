# Review round 3: accuracy (script draft 3)

Reviewer: fresh accuracy reviewer, 2026-12-15. Inputs: `docs/script.md` (draft 3), `docs/fact_sheet.md`,
`docs/sources/*.md`, `docs/studies/s01–s06`. Earlier review files were not read. No web fetches were needed: every
check below was made against the quotes recorded in the source notes and the study tables.

Method: I checked every narration line and every On-screen and Detail number against its fact-sheet row, then against
the recorded source quote or study table. I recomputed every derived number. Severity follows
`ops/prompts/script_review.md`: **blocking** = false or misleading, **major** = an expert would object, **minor** =
wording, scope or tag, **nit** = small.

**Result: 0 blocking, 3 major, 20 minor, 15 nits.** Nearly all of the arithmetic is right (table at the end). The
problems are a few spoken lines where the wording claims more than the source, and some on-screen tags or labels that
do not match their rows.

---

## Major

**M1. 3.2, cue 7: the PAM3 symbol-rate comparison has the wrong proportions.**
Quote: "The price: fewer bits per symbol than PAM4, so it switches somewhat faster than PAM4, though far slower than
two levels would."
Problem: at a fixed data rate the symbol rates are NRZ 1, PAM3 2/3 and PAM4 1/2 (F75: 1, 1.5 and 2 bits per symbol).
PAM3 switches 1.33× faster than PAM4 and 1.5× slower than NRZ. On a log scale the two gaps are almost the same size,
and each is "a third" in plain words. Calling one gap "somewhat" and the other "far" tells the viewer that PAM3 sits
near PAM4, which is wrong. F75 states only the qualitative comparison and gives no support for "far" against
"somewhat".
Fix: "The price: fewer bits per symbol than PAM4, so it switches a third faster than PAM4, but still a third slower
than two levels would."

**M2. 1.3, cue 10: "so the pins never wait" overreaches.**
Quote: "A DDR5 chip also has thirty-two banks that take turns, so the pins never wait."
Problem: F25 and S02 support "banks taking turns keep the pins busy" only in the best case: perfect rotation across
bank groups, streaming reads, no refresh. Two scenes earlier, 1.1 told the viewer that refresh costs 8 % of the pins'
time. S02 also shows read/write turnaround (82 %), and the study notes that truly random traffic collides in one bank
(one row cycle of about 46 ns per access). An expert will object to "never".
Fix: "A DDR5 chip also has thirty-two banks that take turns, so the pins need not wait for a row to open."

**M3. 3.6, cue 5: the narration says the capacity is set aside for error correction, which the source does not say.**
Quote: "Servers also need error correction: one server sets capacity aside for it, and LPDDR6 makes room inside every
burst."
Problem: the source (S-LP-20, NVIDIA Vera tuning guide) says only "768 GB raw, 720 GB usable". The lpddr notes record
the ECC reading as "[estimate: inference from public numbers; NVIDIA does not describe the scheme]". F97 repeats the
story §6 rule: say "set aside", not how. "For it" now says why, and the row is tagged [vendor spec]. The inference is
plausible, since 720/768 = 30/32 matches Grace's 480-of-540-bit ECC width (S-LP-23), but the narration states it as
the maker's fact.
Fix (keeps the cue): "Servers also need error correction: one server's module shows 768 gigabytes raw but 720 usable,
and LPDDR6 makes room for check bits inside every burst." Add to the screen label: "reason not stated by the maker;
likely check bits [estimate]".

---

## Minor

**m1. 0.1, cue 3: "Inside every die is the same kind of cell."** Line 2 of the same scene's On-screen notes draws "8–12
DRAM dies on a base die". The base die holds no DRAM cells; in HBM4 it is a logic die (F122). Fix: "Inside every
memory die is the same kind of cell: one transistor and one tiny capacitor."

**m2. 1.1, cue 9 and On-screen 4: the refresh recovery figure has a different scope from the loss figure, and the wrong
tag.** The viewer sees "16 Gb die: 8 % [sim]" and then "refreshing one bank per group: 6–9 % more throughput". Micron's
6–9 % is "system performance throughput" in Micron's own simulation (S-DDR-02). It is nearly as large as the whole
loss, so set beside the 8 % it implies that same-bank refresh recovers all of it, which "wins part of it back" denies.
The tag [vendor spec] also suits a vendor simulation badly. Fix: label it "same-bank refresh: 6–9 % higher system
throughput in the maker's own simulation (different workload) [vendor white paper, simulated]", or drop the number and
keep the spoken line.

**m3. 1.2, On-screen 3: "DDR5-6400 14.4 ns (fast bin) [vendor spec]" has no vendor source in the notes.** The recorded
datasheet (S-DDR-01, Table 2) lists DDR5-6400 only as 52-52-52 at 16.000 ns. 46 nCK at 6400 (14.375 ns) appears only
as the Ramulator preset DDR5_6400AN (S01, S-ST04-08). S01's remark that S-DDR-04 "prints AN bins at 14.5 ns" is not
backed by a quote in the ddr notes. Fix: tag the fast bin [JEDEC via tool] (simulator preset) or record a vendor quote
for the 46-46-46 bin. Otherwise say "16 in DDR5" and show only the B bin.

**m4. 1.2, cue 7: "Phone, graphics and stacked memories sit in the same range"** refers to the time to open a row (tRCD).
No public tRCD exists for graphics memory: S01 has GDDR6 tRCD only as a simulator preset and shows GDDR6 "by tRC
only", and the screen's tRCD bars have no GDDR entry. Fix: "Phone and stacked memories open rows in the same range,
and graphics memory too reuses a bank about as often." Or say the GDDR6 bar is tRC only.

**m5. 1.3, On-screen 5: "GDDR7: four channels; 32 B per access [vendor spec; JEDEC]".** "Four channels" is in the JEDEC
release (S-GD-01). "32 B per access" is not: it rests on the AnandTech snippet "32n prefetch" (S-GD-04, search snippet
only) together with a channel width that E6 itself declined to state. Fix: tag the GDDR7 brick [press, snippet], or
show "GDDR7: four channels per chip [JEDEC]" without the byte count.

**m6. 2.4, cue 3: "at a cost in delay, power and price" has no source quote.** F44 is tagged [vendor spec] (S-DDR-32).
The recorded quotes cover the 4:1 load and the buffer placement, but not delay, power or price. Fix: tag the cost
clause [estimate] in F44, or add a quote.

**m7. 2.6, cue 12: "a little delay" for MRDIMM conflicts with the cited source.** AMD (S-DDR-20) says "Unloaded,
single-DIMM latency can be broadly comparable to RDIMM". F62 marks the delay as [estimate] with no supporting quote.
Fix: "In exchange: ten more chips, more power and price, and one module per channel." Or keep "a little delay" and
record the conflict in the fact sheet.

**m8. 3.3, On-screen 5: "I/O supply 1.2 V (one maker's first parts) [press]".** F172 gives [press via secondary]
(Wikipedia citing press, S-GD-05). Fix: use the F172 tag.

**m9. 3.6, cue 1: "That short, clean path left no room for a connector, so LPDDR was soldered down."** This is a causal
claim with only [estimate] support (F168), and it runs the cause backwards. Phone memory was soldered, often
package-on-package, for size and power, and the interface was then specified for that path. F168 says it is "stated
as how the interface was specified, not as a margin calculation". The narration states a cause. Fix: "LPDDR was
specified for that short, clean path to a soldered package, with no connector."

**m10. 4.1, cue 2: "Phones tried it first: Wide I/O ..."** The only product named in the sources is a handheld console
(S-LP-42; the screen says "used in one handheld console"). No phone shipped Wide I/O. Fix: "Mobile chips tried it
first: Wide I/O ...".

**m11. 4.3, cue 7 (TV): the wording does not survive if the B200 figure is wrong.** Quote: "Its successor's
twelve-high stacks hold two hundred and eighty-eight, at the same bandwidth." This asserts B200 bandwidth = B300
bandwidth, and F112 is still TV because the recorded S-HBM-23 quote lacks the B200's 8 TB/s. The fact sheet's "speech
no longer depends on it" is not true of this line. Fix (survives any value): "Its successor's twelve-high stacks hold
two hundred and eighty-eight, on the same eight thousand wires." The wire count is sourced: "8,192-bit total width"
(S-HBM-23), and the B200's 8 × 1,024 is derived. Show "8 TB/s" only for the 12-high case until F112 clears.

**m12. 4.3, cue 12: "about fifty times" uses the top of the rated range; the public per-die figures give about forty.**
The detail line gives 46–49× from 9.2–9.8 Gb/s. Two sources in the notes state HBM3E die throughput as 256 GB/s
(S-XC-18, Micron at Hot Chips 2026; S-HBM-19, SemiAnalysis), which is 40× a 6.4 GB/s DDR5 chip. At the 7.8 Gb/s the
featured accelerator actually runs (4.2), the ratio is 39×. Fix: "about forty to fifty times", with the screen showing
"≈ 40–49× (7.8–9.8 Gb/s per pin) [model]". Record the 256 GB/s per die figure in the fact-sheet Conflicts.

**m13. 4.3 card and 4.4, cue 10: "dies share the wires" contradicts the scene's own mechanism.** Quote (4.4): "Eight
to sixteen dies share each set of wires". The 4.3 card says "8–12 dies share the wires". F111 and S-HBM-15 give 4 dies
per rank, and F166 states that each die answers on 256 of the 1,024 wires. So each wire is shared by one die per rank:
2 (8-high), 3 (12-high) or 4 (16-high). It is not shared by 8–16 dies. There are two further problems: 16-high was "in
qualification" in August 2026 (S-HBM-15), and the two scenes give different ranges. Fix (4.4): "Eight to twelve dies,
sixteen in the newest stacks, sit behind each stack's wires." Card: "8–12 dies behind the wires (2–3 per wire)".

**m14. 4.3, On-screen 6 (card): "I/O supply 1.1 V (0.4 V swing)" for HBM3E.** The 1.1 V rests on a blog review of a
paywalled ISSCC paper (S-HBM-14, [paper via press]). JEDEC calls 1.1 V the "operating voltage" and 0.4 V the host
interface signalling (S-HBM-02). Synopsys says "IO down to 400mV" (S-HBM-13). A card row headed "I/O supply" that
shows 1.1 V for HBM beside 0.5 V for LPDDR5X invites the wrong conclusion, that HBM's I/O runs on a higher supply.
Fix: label the row "I/O drive 0.4 V (VDDQ 1.1 V) [JEDEC; paper via press]", or keep the label and tag the 1.1 V
[paper via press].

**m15. 4.4, cue 2: "only three tenths take it to the processor".** Right after "a little under four picojoules",
"three tenths" can be heard as 30 % of the energy. The real share is 0.3 of 3.92 pJ, or 8 %. Fix: "only three tenths of
a picojoule take it to the processor."

**m16. 4.4, cue 6: "That is close to LPDDR5X on a module".** The bars mix two kinds of input. The DDR5 and LPDDR5X bars
are built from worst-case datasheet maxima (S04 caveat 1: typical/maximum 0.5–1.0). The HBM3E bar is calibrated to a
measured value with an unpublished scope (S04 caveat 6: possibly up to 20 % high). S04 ran no separation test between
HBM3E and the LPDDR5X module. "Close" is defensible as a reading of the model, but the screen should say the bars
differ in kind. Fix: label the HBM3E bar "[model, calibrated to a measurement]" and the others "[model on datasheet
maxima]", as 4.4 line 4 already does for the 81 %. Or say "in the same range as LPDDR5X on a module".

**m17. 5.1, On-screen 3: "(82 % of peak, upper bound)" points the wrong way.** Ramulator was 15.3 % low on mixed
traffic (S02 validation), so the real efficiency is at least 82 %, and the 18 % loss is the upper bound. As drawn,
"82 % ... upper bound" contradicts "up to a fifth less" on the same label. Fix: "DDR5-6400 with 50 % writes: up to a
fifth less (≥ 82 % of peak) [sim]".

**m18. 5.1, cue 8 and On-screen 4: the low end of the CXL latency range is a DDR4 device.** The narration has just
said "There, a device drives ordinary DDR5". The 214 ns figure is CXL-A, "2×DDR4" (S-BX-02, S-XC-11), and the DDR5
expanders are 239–271 ns. The two papers also disagree about CXL-B ("1×DDR5" in S-BX-02, "2×DDR5" in S-XC-11). Neither
changes "over two hundred", but the screen range should match what the narration describes. Fix: "CXL expanders
214–271 ns (DDR4- and DDR5-backed)" or "DDR5 expanders 239–271 ns". Add the CXL-B conflict to the fact sheet.

**m19. 6.2, On-screen 3: the band "DDR5 / MRDIMM socket: 2.5–10 s" conflicts with its own detail line ("to ≥ 10 s (6 TB
at 2 per channel)").** 6 TB needs two modules per channel at a lower rate, and the notes give no EPYC 9005 2DPC rate.
At 5,200 MT/s, the 2DPC limit given for Xeon 6 in 2.2, the socket takes 6,144 ÷ 499 ≈ 12 s, close to the CXL card's
15 s. That narrows the contrast in "Seconds for a server socket, and over ten for one CXL card". Fix: band "2.5 to
more than 10 s" (matching the detail), or anchor the upper end at the 1-module-per-channel capacity (12 × 256 GB ÷
614 GB/s = 5 s) and say so.

**m20. 6.2, cue 14: "... sends out two hundred times as much as another only because it chose a different wire."**
"Only" overstates the case. 4.3 itself shows that the ratio also needs four dies answering at once (256 wires per die)
and a base die with TSVs to gather them. The wire count is the dominant factor, but it is not the only one. Fix: drop
"only": "... sends out two hundred times as much as another because it chose a different wire."

---

## Nits

- **n1. 0.1 On-screen 2 and 4:** "8–12 DRAM dies on a base die [vendor spec]": F107 is [JEDEC]; [press]. The 9.8 Gb/s
  upper end rests on a secondary summary (S-HBM-27). Tag it "[vendor spec; 9.8 via secondary]" or show 9.2–9.6
  (both full text).
- **n2. 0.1, cue 5:** "about six and a half gigabytes per second" for 6.4 GB/s. "About six and a half" rounds up; "six
  point four" is shorter than it looks when spoken.
- **n3. 1.2, On-screen 4:** "LPDDR4X 60 ns [vendor spec]" is tRAS + tRP (S01: [model]), as the DDR4/DDR5 tRC bars are
  tagged.
- **n4. 1.3, cue 5:** "with faster circuits around the array" is our explanation. F21's quote gives only the 1 ns
  cycle. Tag [estimate] in F21.
- **n5. 1.4, cue 1:** "a chip has dozens" of banks. The die shown has 16 banks (GDDR6-based), DDR5 32. "Many" is safer.
- **n6. 2.2, On-screen 6:** "DDR5-8000 RDIMM, MRDIMM-12800: 1 module per channel only [vendor spec]". The 8000 1DPC
  rule is from STH [press] (S-DDR-25), the MRDIMM rule from AMD [vendor spec]. Use [vendor spec; press].
- **n7. 2.7, cue 6:** "It delivers about six hundred gigabytes per second" is the peak (12 × 51.2). After 0.2's
  "measured ... about eighty percent", "is rated at" is more accurate.
- **n8. 4.2, On-screen 2:** tag "[vendor]" is not in the AGENTS.md scheme. Use [vendor spec] (Rambus, IP vendor). Same
  for 5.3 On-screen 3 (UPMEM quote), where the fact sheet says [vendor] and the script [vendor spec]: make them match.
- **n9. 4.2, cue 4:** "needs no termination and no heavy equalisation, so HBM3 signals at only four tenths of a volt".
  The low swing is a choice made possible by the short wire, not a result of dropping termination. "... so HBM3 can
  signal at only ..." is enough.
- **n10. 4.3, cue 11:** "at most one and a half times as fast": 9.8 ÷ 6.4 = 1.53. "About one and a half times at most".
- **n11. 4.5, cue 3:** "under seven hundred and seventy-five micrometres": the JEDEC figure is a nominal limit of
  775 µm (S-HBM-17). "Within" or "at most".
- **n12. 4.5, cue 8:** "Together, a gigabyte of HBM takes about three times the wafer". Edge, height and heat are not
  wafer terms. The sourced reasons are TSV area and density (S-HBM-18, S-HBM-19) and yield. "In all, ..." or "With
  density and yield, ...".
- **n13. 5.2, detail:** "296 ÷ 38.1 = 7.8× ... [estimate]" is [model].
- **n14. 6.1, cue 6:** "about three hundredths of a second" for 0.035 s (the screen shows 0.035). "About three or four
  hundredths", or "a thirtieth of a second".
- **n15. 6.2, On-screen 5:** "≈ 22 % of DRAM wafers": the TrendForce quote is "of total DRAM wafer input" (S-XC-16).
  "Of DRAM wafer input" is closer.

---

## TV items: does the wording survive?

| Row | Line | Survives? |
|---|---|---|
| F12 (32 Gb) | "With bigger dies and the longer refresh time expected for them, about eleven." | Yes: the screen marks 410 ns as a simulator preset and the bar is [sim]. |
| F103 | "made like a chip's top layers, far finer than a board's, and only millimetres long" | Yes. |
| F112 | "at the same bandwidth" (4.3) | **No**: see m11. |
| F133 | "hundreds of times slower to answer" | Yes (70–75 µs SSD snippets against 0.11 µs; any SSD in the 20–100 µs range keeps it). |
| F138 | "about eight times as many, more on newer nodes" | Yes. |
| F142 | "half the dies gave up memory for compute" | Yes (full text: bottom four of eight replaced; banks cut). |

## Dates and status of announced items
All checked and present: SOCAMM2 standard status (no claim of publication; "nearing completion, October 2025" in the
detail line); SPHBM4 (July 2026; no product as of December 2026); MI455X ("announced, not shipping", Hot Chips
August 2026); HBF ("planned", August 2026); LPDDR6 PIM ("nearing finalization (August 2026)"); DDR6 ("preview,
November 2026, not final"); Xeon 6 8,000 MT/s ("announced July 2026"); second maker's 512 GB module ("volume planned
2H 2027"); HBM wafer share ("forecast, June 2026"). EPYC 9006 (16 channels) is dated by its source line (November 2026)
and is shipping (StorageReview review). The one gap is m13: 16-high HBM had no qualification date where it is spoken.

## Vendor balance
Balanced. Makers are named only in source lines and as "one maker" on screen. Micron appears often in source lines, but
as datasheets and white papers, which are the public primary documents. Its 512 GB module is anonymised ("a second
maker"). SK hynix (AiM, stack organisation, density), Samsung (HBM3E rating, HBM-PIM, 512 GB in 2021) and NVIDIA/AMD
platforms carry comparable weight. AMD's single-device-correction claim against LP memory is used only for the DDR5
mechanism, not for the comparison with LP memory. That is correct, since it is a competitor's claim.

## Arithmetic and on-screen numbers checked (all correct unless listed above)
- 0.1: 8 × 6.4 ÷ 8 = 6.4 GB/s; 1,024 × 9.2 ÷ 8 = 1,177.6 ≈ 1,180; × 9.6 = 1,228.8; × 9.8 = 1,254.4 → 1.18–1.25 TB/s;
  ratio 184–196 → "about two hundred".
- 0.2: 80 × 8 × 128 × 2 × 2 B = 327,680 B = 320 KiB; × 8,192 = 2.68 GB; median of the 15 Q8_0 runs = 0.80 (F16 median
  0.83); 43 runs, all below the ceiling.
- 1.1: 8,192 × 3.9 µs = 32 ms; 295 ÷ 3,900 = 7.6 %; 410 ÷ 3,900 = 10.5 %; S02 0.92 / 0.89 → 8 % / 11 %.
- 1.2: 22 × 0.625 = 13.75 ns; DDR5-6400B 16.000 ns (datasheet); tRC 32 + 13.75 = 45.75, 32 + 16 = 48; LPDDR4X 18 / 60;
  HBM2 16 / 45; GDDR6 ≈ 45.
- 1.3: 8 ÷ 3.2 = 16 ÷ 6.4 = 2.5 ns; 16 ÷ 16 Gb/s = 1 ns; 32 × 16 ÷ 8 = 64 B; 16 × 16, 32 × 8 → 32 B.
- 1.4: 16 pins × 16 Gb/s ÷ 8 = 32 GB/s, consistent with S-BX-106.
- 2.1: 10 × x4 = 40 bits per half; 2 × 40 = 64 + 16.
- 2.5: 64 × 16 ÷ 8 = 128 B; 8/64 = 12.5 %, 8/32 = 25 %; 136/128 × 80/64 = 1.328.
- 2.6: AMD table 5.3 / 3.2 / 4.8 / 3.2 / 4.0 / 6.4 (each recomputed from cores and channels); 2 × 6,400 = 12,800;
  64 × 12.8 ÷ 8 = 102.4 against 51.2; 1,901 ÷ 1,201 = 1.58; 1,201 ÷ 2,048 = 59 %.
- 2.7: 12 × 51.2 = 614.4; ÷ 70.6 = 8.70; 16 × 102.4 = 1,638.4; ÷ 70.6 = 23.2; 6.4 ÷ 8 = 0.8 GB/s per pin.
- 3.1: 28 ÷ 6.4 = 4.4 ("four times"); 32 × 28 ÷ 8 = 112; 16 × 112 = 1,792.
- 3.2: eyes 1, ½, ⅓; bits per symbol 1, 1.5, 2 (see M1 for the symbol-rate wording).
- 3.3: 16 × 2 × 3 = 96 GB; 1,792 ÷ 70.6 = 25.4; ÷ 8.7 = 2.9.
- 3.4: 1.1² ÷ 82 = 14.8 mW; 0.5² ÷ 88 = 2.8 mW; 72 mA × 1.1 V = 79 mW; 0.6 × 0.5 = 0.3 mW; 12.2 ÷ 21.9 = 56 %;
  107 ÷ 21.9 = 4.9, 26 ÷ 6.5 = 4.0, 9.6 ÷ 4.6 = 2.1; the gap widens 3.4× → 4.1×.
- 3.5: 546 ÷ 70.6 = 7.7 (89 % of 8.7); 546 is within 448–672.
- 3.6: 128 × 9.6 ÷ 8 = 153.6; 720 ÷ 768 = 15/16; 12 × 24 = 288 = 256 + 32.
- 4.1: 1,024 × 1 ÷ 8 = 128 GB/s; 68 GB/s ÷ 1.066 Gb/s × 8 ≈ 512 wires.
- 4.2: 8 TB/s ÷ 8 stacks ÷ 1,024 × 8 = 7.8 Gb/s.
- 4.3: 8 × 24 = 192, 8 × 36 = 288; 8,000 ÷ 70.6 = 113.3 (÷ 8.7 = 13.0); 4,800 ÷ 70.6 = 68.0; per die 294–314 GB/s
  ÷ 6.4 = 46–49× (see m12).
- 4.4: 1.21 + 2.24 + 0.3 + 0.17 = 3.92; 248 ÷ 700 = 35 %; 248 W ÷ (4.52 TB/s × 8) = 6.86 pJ/bit; 7.1 ÷ 21.9 = 0.32;
  25 mm ÷ 2 = 12.5 mm per stack.
- 4.5: 0.99⁸ = 92.3 %, 0.99¹² = 88.6 %; 0.16 ÷ 0.296 = 0.54; 775 ÷ 17 = 45.6 µm.
- 4.6: 2,048 × 8 ÷ 8 = 2,048 GB/s; 512 × 4 = 2,048.
- 5.1: 8 × 32 Gb/s ÷ 8 = 32 GB/s each way; 27 W ÷ (36 GB/s × 8) = 94 pJ/bit, 31 → 108; 114 / 214–271 ns.
- 5.2: 296 ÷ 38.1 = 7.8; 256 × 500 MB = 128 GB < 288 GB; 5 ÷ 640 = 0.8 %.
- 6.1: 72 × 288 GB = 20.7 TB; 72 × 8 = 576 TB/s; 20 ÷ 576 = 0.035 s; 17 ÷ 14 = 1.21 s; 70 µs ÷ 0.114 µs ≈ 610.
- 6.2: bands recomputed from S06 (HBM/GDDR 0.018–0.054; LPDDR 0.23–1.25; MRDIMM 2.5; CXL 756 ÷ 52 = 14.5); 22 %
  wafers for 9 % bits implies ≈ 2.9× wafer per bit, consistent with the ≈ 3× of 4.5.

---

## Counts
Blocking 0 · Major 3 · Minor 20 · Nit 15.

## The five most important fixes
1. **M1 (3.2):** restate the PAM3 symbol rate as a third faster than PAM4 and a third slower than NRZ, not
   "somewhat" against "far".
2. **M3 (3.6):** do not attribute the 768 → 720 GB reservation to error correction as fact. Give the numbers and mark
   the reason as our inference.
3. **M2 (1.3):** "so the pins need not wait for a row to open", not "never wait".
4. **m11 (4.3, TV):** "on the same eight thousand wires" in place of "at the same bandwidth", so the line survives the
   unresolved B200 figure.
5. **m13 / m12 (4.3–4.4):** make the dies-per-wire wording match the scene's own 4-dies-per-rank mechanism (2–4 dies
   per wire, 16-high dated), and give the per-die ratio as about 40–50× to match the public 256 GB/s per die figures.
