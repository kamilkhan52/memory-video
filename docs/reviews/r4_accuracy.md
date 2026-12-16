# Round 4: accuracy review of script draft 4

Reviewer: fresh accuracy agent, 2026-12-16. Inputs: `docs/script.md` (draft 4), `docs/fact_sheet.md`,
`docs/sources/*.md`, `docs/studies/*.md`. Earlier review files were not read. No web lookups were made: every claim
checked had a recorded quote or a study result.

**Method.** I checked each narration line and On-screen label against its fact-sheet row and the quote in the source
notes, or against the study for `[sim]`/`[model]`. I redid the arithmetic: bandwidth = wires × rate ÷ 8, tokens/s
ceilings, read-all times, ECC overheads, eye margins, refresh shares, yields, pJ/bit divisions and ratios.

**Overall.** The draft is in good shape. Every number I recomputed matches, including 6.4 GB/s, 1.18–1.25 TB/s, 112,
1,792, 153.6, 102.4, 614 → 8.7, 1,638 → 23.2, 1,792 → 25.4, 546 → 7.7, 8 TB/s → 113, 4.8 → 68, 0.035 s, 1.2 s, 2.5–5 s,
14.5 s, 136/128 × 80/64 = 1.33, 0.99¹² = 88.6 %, 248 W ÷ 36.2 Tb/s = 6.86 pJ/bit, 27–31 W ÷ 288 Gb/s = 94–108 pJ/bit,
14.8 and 2.8 mW, 7.6 % and 10.5 %, 1/16 = 720/768, the AMD per-core table and 256 × 7.8–9.8 ÷ 8 ÷ 6.4 = 39–49×.
The DDR5-6400 B-bin tRCD of 16.0 ns is the datasheet value (S-DDR-01 Table 2), not 52 × 0.3125. The TV-marked lines
are worded so they still hold if the value moves. I found nothing blocking. One finding is major: the HBM4 per-wire
rate. The rest are scope and wording fixes.

---

## Major

### A1. 4.6: HBM4 "up to eight gigabits per second" is presented as a ceiling that shipping parts already exceed
> "At up to eight gigabits per second each, that is two terabytes per second per stack." [F121]
> Screen: "HBM4, JESD270-4, April 2025: 2,048 × 8 Gb/s = 2 TB/s per stack [JEDEC]"

- **What is wrong.** The quote (S-HBM-01: "transfer speeds up to 8Gb/s ... up to 2TB/s") is the 2025 JEDEC release.
  The project's own hbm notes record shipping HBM4 well above it, as of 2026-12:
  - Samsung mass-production shipments at 11.7 Gb/s and 3.3 TB/s (S-HBM-09, S-HBM-14);
  - Micron volume shipments above 11 Gb/s and above 2.8 TB/s (S-HBM-08);
  - NVIDIA Rubin's shipping spec of 19.2 TB/s over 8 stacks, which is 2.4 TB/s and 9.4 Gb/s per pin (S-HBM-24).
  
  The fact sheet notes this ("Vendor parts claim 10–13 Gb/s; not spoken"), but the spoken "up to" turns the baseline
  into a maximum.
- **Why it matters.** A memory engineer would object at once. A viewer would also draw a false inference: in 4.2 HBM3E
  is "rated near ten gigabits per second per pin", so "HBM4 ... up to eight" makes each HBM4 wire sound slower than an
  HBM3E wire. In the products, each wire is faster.
- **Fix.**
  - Narration: "The standard set eight gigabits per second on each, two terabytes per second per stack; shipping
    parts already run faster."
  - Screen: keep the JEDEC line and add "shipping parts, 2026: 2.4–3.3 TB/s per stack [vendor spec; press]".
  - Fact sheet: add S-HBM-08/09/24 to F121.

## Minor

### A2. 3.4: "more than half of it spent driving its wires" claims more than the model supports
> "A DDR5 server module: about twenty-two, more than half of it spent driving its wires." [F88]

- **What is wrong.** The wire-related share in S04 is 12.2 of 21.9, or 56 %. That 12.2 includes:
  - the host PHY and the RCD, both estimates (S04 caveats 2–3);
  - the DRAM I/O rail's standby current (IDDQ3N, 80 mW per chip, for receivers, equalisers and I/O clocking). That
    power is drawn whether or not a wire is being driven.
  
  The p10–p90 bands are 7.7–17.9 for the wire part and 19.2–25.1 for the total, so "more than half" is not robust.
  "Driving" also misnames the idle part.
- **Fix.** "A DDR5 server module: about twenty-two, about half of it on its wires and the chips that serve them." The
  screen keeps "wire-related share 12.2 of 21.9 [model]".

### A3. 4.4: "in LPDDR5X's range" while the drawn bar sits above both LPDDR5X bars
> "That is a third of a DDR5 server module, and in LPDDR5X's range, not below it." [F113]
> Screen: HBM3E 7.1 beside 6.5 and 4.6.

- **What is wrong.** The two LPDDR5X bars span 4.6–6.5, and the HBM3E bar shows 7.1, outside that span. "In the range"
  holds only with the Monte Carlo band (SOCAMM p90 7.5) or with the bottom-up 5.4–6.1, and neither is drawn. The viewer
  hears one thing and sees another.
- **Fix.** "That is a third of a DDR5 server module, and no lower than LPDDR5X." This survives either scope, as
  decision F2 intends. Alternatively, draw the LPDDR5X module bar's 5.4–7.5 band.

### A4. 4.3: "Counted die for die" can be heard as the stack's bandwidth divided by its dies
> "Counted die for die, the stack still delivers forty to fifty times as much." [F166]

- **What is wrong.** 39–49× is one die's interface (256 wires at 7.8–9.8 Gb/s) against one DDR5 chip's 8 wires. It is
  a per-die peak while that die's rank is answering.
- **Why it matters.** The stack's bandwidth averaged over its 12 dies is 1.2 TB/s ÷ 12 ≈ 100 GB/s, about 16×. An
  expert who divides that way will say the line is wrong. The comparison is fair, since a DDR5 chip's 6.4 GB/s is also
  its peak while selected, but the words do not say so.
- **Fix.** "Even die for die, each HBM die drives two hundred and fifty-six wires to the DDR5 chip's eight: forty to
  fifty times the bandwidth while it answers."

### A5. 0.1: "up to a dozen dies" conflicts with 4.3 and 4.5
> "One stack of high bandwidth memory, up to a dozen dies, can deliver about twelve hundred." [F4] [F107]

- **What is wrong.** Other parts of the project go above twelve:
  - 16-high HBM3E is in qualification (S-HBM-15, August 2026);
  - HBM3 provides for 16-high stacks (S-HBM-02);
  - the script itself says "up to sixteen dies" (4.5) and "8- to 16-high" on the 4.3 card.
  
  "Up to a dozen" states a maximum that is wrong.
- **Fix.** "One stack of high bandwidth memory, a dozen dies on a base die, can deliver about twelve hundred." The
  stack shown is the 12-high part of S-HBM-40.

### A6. 1.1: "refreshing a whole die at once" misdescribes all-bank refresh
> "Under full read load, refreshing a whole die at once cost our simulated DDR5 about eight percent of its bandwidth." [F12]

- **What is wrong.** All-bank refresh (REFab) refreshes a few rows in every bank per command, one command every 3.9 µs.
  The cost is that each command blocks the whole die for tRFC. "Refreshing a whole die at once" sounds like every cell
  is rewritten in one go. That contradicts the line before ("within thirty-two milliseconds") and the 8,192 commands in
  the Detail line.
- **Fix.** "Under full read load, refresh commands that pause the whole die cost our simulated DDR5 about eight percent
  of its bandwidth."

### A7. 1.2: "about eight thousand cells on one control wire" is physically too literal
> "To read a bit, the chip first opens its row: in DDR5, about eight thousand cells on one control wire." [F13] [F14]

- **What is wrong.** The 1 KB page (S-DDR-01) is a logical row. Physically, one row address drives a main word line
  and many local word-line segments across the array tiles; no single wire carries 8,192 cells. The source gives only
  the page size, so the "one control wire" part has no row and no tag.
- **Fix.** "To read a bit, the chip first opens its row: in DDR5, about eight thousand cells that open together."

### A8. 2.6: "twice a standard module" next to a measured 1.6× against the same platform's own standard modules
> "... at twelve thousand eight hundred: about a hundred gigabytes per second, twice a standard module." [F60]
> next line: "about nineteen hundred ... against twelve hundred with its fastest standard modules." [F61]

- **What is wrong.** "Twice" is against DDR5-6400 (51.2 GB/s), which is AMD's "twice the native DRAM" baseline. But on
  the 2026 platform the standard module is DDR5-8000 (64 GB/s; the AMD table's own 2026 RDIMM row), and against that
  MRDIMM-12800 is 1.6×. The next sentence measures 1.58× against exactly that module. A careful viewer hears "twice",
  then sees 1.6, and suspects an error.
- **Fix.** "... about a hundred gigabytes per second, twice a DDR5-6400 module." Alternatively, keep the wording and
  add on screen "(DDR5-8000 RDIMM: 64 GB/s)".

### A9. 2.3: speech "twenty or forty chips" against the screen's "10–40"
> "The first fix is for the command wires: on a module of twenty or forty chips, each must reach many chips." [F40]
> Screen: "host sees 1 command load per module, not 10–40 chip inputs".

- **What is wrong.** F40 gives 10 (1R x8) to 40 (2R x4). Single-rank x8 RDIMMs with 10 chips are common (16 and
  32 GB). The two lines disagree, and the speech leaves out a real configuration.
- **Fix.** "... on a module of ten to forty chips, each must reach many chips." Alternatively, change the screen to
  "20–40" and say which configurations.

### A10. 2.2: "is qualified at sixty-four hundred" is out of date for select SKUs
> "So one current server processor is qualified at sixty-four hundred with one module per channel. With two, fifty-two hundred." [F38]
> Screen: "Xeon 6 6700P: 6,400 MT/s with 1 module per channel; 5,200 with 2 [press]".

- **What is wrong.** S-DDR-25 (full text): DDR5-8000 at one module per channel is enabled on select 6700P SKUs "as soon
  as this August" (2026). The script is dated December 2026, so the speech and the label describe the platform before
  that update. The Detail line mentions the update, but the screen does not.
- **Fix.** Keep the speech, which is still true of the platform's base qualification, and add to the screen label
  "(select models: 8,000 at 1 module per channel since August 2026) [press]". Alternatively, say "was qualified".

### A11. 2.4 screen: the eye values sit next to the two rates as if each was measured at its own rate
> "3 modules per channel: read eye 56 → 84 mV; RDIMM 2,133, LRDIMM 2,400 MT/s [vendor white paper, measured]"

- **What is wrong.** Both eyes were measured at 2,400 MT/s (S-DDR-32). The RDIMM's eye at 2,133 was 70 mV, not 56.
  Pairing "56 → 84" with "RDIMM 2,133" invites the reading that 56 mV is the RDIMM at 2,133. The Detail line is
  correct, but it is not drawn.
- **Fix.** "3 modules per channel, both at 2,400 MT/s: read eye 56 → 84 mV"; then on its own line, "fastest stable:
  RDIMM 2,133, LRDIMM 2,400 MT/s".

### A12. 3.3 / 4.5: the GDDR7 1.7× and the HBM 3× come from sources that disagree on HBM
> 3.3: "a gigabyte of GDDR7 reportedly takes about one point seven times the wafer of standard DRAM." [F150]
> 4.5: "In all, a gigabyte of HBM takes about three times the wafer of standard DRAM." [F120]

- **What is wrong.** The only source for 1.7× (S-GD-28, TrendForce relaying Commercial Times) says in the same sentence
  that HBM takes 4×. The script pairs that report's GDDR7 figure with other sources' HBM figure (3×, S-XC-18 and
  S-XC-19). A viewer who sets 1.7 beside 3 gets a GDDR7-to-HBM gap that no single source states. The fact sheet's
  Conflicts note covers HBM 3× against 4×, but not this pairing.
- **Fix.**
  - Keep both numbers, and add to the 3.3 wafer strip "(same report: HBM 4×)".
  - Alternatively, in 4.5's label, write "≈ 3× wafer per GB (one report: 4×) [press]" so the spread is visible where
    the two are compared.

## Nits

### A13. 4.3: "at most one and a half times"
The top of the range is 9.8 ÷ 6.4 = 1.53. The screen's "1.4–1.5× the rate ≈ 184–196×" does not multiply out: 128 ×
1.4 = 179 and 128 × 1.5 = 192. The 184–196 needs 1.44–1.53.
- Fix the screen to "128× the wires × 1.44–1.53× the rate ≈ 184–196×".
- Fix the speech to "about one and a half times at most".

### A14. 4.3 screen item 9: "≈ 40–49×" against the Detail's 39–49×
The two should agree. Use "≈ 39–49×", or keep "≈ 40–50×" to match the speech.

### A15. 3.3 GDDR7 wire card: the tag does not mark the distance as an estimate
"A few cm of board trace" is an [estimate], as the Detail says. The card's tag "[vendor spec; model]" leaves this out,
unlike the 3.6, 4.3 and 5.1 cards. Add "distance = estimate".

### A16. 2.7 card: "up to 4 ranks per wire" sits beside a rate that allows at most 2 ranks
With "× 6.4 Gb/s", the rate holds only at one module per channel, which means 2 ranks per wire, or more as 3DS logical
ranks behind one load. Four ranks means two modules at a lower rate. Write "2 ranks per wire (4 with 2 modules, at a
lower rate)".

### A17. 5.2: "a read that does not disturb the bit"
SRAM read stability (read disturb) is a known design limit. The intended contrast with DRAM is a non-destructive read.
Say "a read that does not destroy the bit".

### A18. 5.3: "so data never cross the narrow exit"
Inputs, commands and results still cross the exit. Say "so most of the data never cross the narrow exit".

### A19. 1.2: "Phone and stacked memories open rows in the same range" [F18]
LPDDR4X's 18 ns lies outside the 14–16 ns just spoken. S01 notes that LPDDR rows are about a third slower in tRAS.
"In much the same range" or "only a little slower" would match the bars.

### A20. 0.1 screen: the hook label "≈ 200×" has no tag
Add "[model]". The same applies to the 6.2 closing bars ("6.4 GB/s and 1.2 TB/s"), which should carry their 0.1 tags
or "[vendor spec; model]".

### A21. 2.5 screen: the "check chips per data chip" label shows wire counts
"DDR4 8/64; DDR5 8/32" are check wires over data wires. The ratio is the same, but the label and the numbers disagree.
Write "check bits per data bit".

### A22. 3.6: "One server shows ..."
The S-LP-20 figure is for the Vera Rubin superchip, a board, not a whole server. Say "One server board shows ...", or
leave it if "server" is meant loosely.

### A23. 4.4 screen: "HBM3E: a whole stack measured at a higher rate"
The measurement is the GPU's six stacks together, reported by nvidia-smi (S-XC-04). Write "HBM3E: a whole GPU's
stacks measured, at a higher rate".

### A24. 5.1: "about four times the bandwidth per pin" [F125]
S-BX-17's 4× compares a PCIe 5 lane with DDR5-4800 (38.4 GB/s per channel). Against the video's DDR5-6400 reference,
the advantage is somewhat smaller. "About four times" is still fair as the paper's figure. Optionally add "(against
DDR5-4800)" to the screen label.

### A25. Vendor balance (no error)
Most device timings and currents come from one maker's public datasheets, and the 4.5 "≈ 3×" leans on that maker's
Hot Chips talk (S-XC-18). Everything is credited as text and correct as stated. For evenhandedness, credit Seoul
Economic Daily / DigiTimes first on the 4.5 wafer line, and keep the "one maker's" wording in the narration.

---

## Checked and correct (no finding)
- **0.1–0.2:** 6.4 GB/s; 1.18–1.25 TB/s; ≈ 200× (184–196×); 70.6 GB; 320 KiB per token × 8,192 = 2.68 GB; 80 %
  median (S-ST05-01).
- **1.1:** 40,000 e (S-BX-122); 32 ms and 16 ms above 85 °C (S-DDR-01); 8 % and 11 % `[sim]` against 7.6 % and 10.5 %;
  REFsb 6–9 % labelled as the maker's own simulation (S-DDR-02).
- **1.2:** DDR4 13.75 ns; DDR5 14.4 (preset) and 16.0 ns (datasheet); tRC 45.75, 48 and 60; GDDR6 ≈ 45; HBM2 16 and
  45.
- **1.3:** 2.5 ns cadence (8 ÷ 3.2 = 16 ÷ 6.4); 1 ns GDDR6 cycle (S-GD-06); 32 banks in 8 groups; 64 B and 32 B atoms.
- **1.4:** 512 and 32 GB/s, peaks (S-BX-106).
- **2.1–2.2:**
  - 50 % of server cost (S-BX-01); 64 + 16 = two 40-bit sub-channels (S-DDR-31).
  - Eye 159, 103, 56 and 70 mV (S-DDR-32, S03).
  - 6700P at 6,400 with one module per channel and 5,200 with two (S-DDR-25).
- **2.4–2.5:**
  - LRDIMM 2,400 against 2,133; "a quarter instead of an eighth" (40/32 against 72/64); on-die ECC 8 per 128
    (S-DDR-02).
  - 256 GB monolithic RDIMM exists (80 × 32 Gb, S-DDR-34, S-DDR-35), so "16–256 GB (512 with stacks)" holds.
- **2.6–2.7:**
  - AMD table 5.3, 3.2, 4.8, 3.2, 4.0 and 6.4 (S-DDR-20); STREAM 1,201 and 1,901 (S-DDR-28).
  - MRDIMM "somewhat more power" and "more costly on a $/GB basis" (S-DDR-20).
  - 512 GB 3DS (S-DDR-36); more than 160 pins (S-BX-17).
- **3.1–3.3:**
  - RTX 5090 and RTX PRO 6000: 512-bit, 28 Gb/s, 1,792 GB/s, 96 GB (S-GD-09, S-GD-10, S-GD-12).
  - PAM3 against PAM4 against NRZ ratios; JESD239, March 2024.
- **3.4–3.6:**
  - 0.5 and 1.1 V; LVSTL to VSS against POD (S-LP-06, S-DDR-01); 80 against 0.3 mW (IDDQ3N against IDD3NQ).
  - 21.9, 6.5 and 4.6 pJ/bit and the 10 %-load multipliers (S04).
  - M4 Max 546 GB/s (S-XC-32, S-XC-38); Grace "up to 500 GB/s in only about 16W" (S-LP-22).
  - 153.6 GB/s (S-LP-18); 768/720 GB (S-LP-20); LPDDR6 288 = 12 × 24.
- **4.1–4.3:**
  - Wide I/O 2011, HBM 2013, Wide I/O 2 68 GB/s (512 × 1.066 ÷ 8); TSVs ≥ 40 % (2012).
  - HBM3 0.4 V swing (S-HBM-02); B300 8 TB/s, 288 GB, 8,192 bits (S-HBM-23).
  - 4 dies per rank, 256 wires each (S-HBM-15).
- **4.4–4.5:**
  - 3.92 pJ/bit split (S-XC-01); 248 W, 35 % of 700 W (S-XC-04, S-XC-39).
  - 2 stacks per 25 mm; 775 µm (S-HBM-17); 0.16 against 0.296 Gb/mm² (S-HBM-18).
  - Yields 92.3 % and 88.6 % (our arithmetic; the analyst's 87 % correctly left unused).
- **4.6–5.1:**
  - SPHBM4 512 signals and 4:1 serialization, JESD330-4, July 2026 (S-HBM-04, S-HBM-06).
  - 114 and 214–271 ns (DDR4- and DDR5-backed labelled); 25 ns port round trip (S-BX-01).
  - Median VM 50 % untouched (S-BX-01).
- **5.2–6.2:**
  - 5 against 640 pJ; 38.1 Mb/mm²; 296 ÷ 38.1 = 7.8×; 128 GB LPX rack (S-BX-234).
  - GB300 NVL72: 20 TB, 576 TB/s, 17 TB, 14 TB/s (S-XC-30).
  - 22 % of wafers and 9 % of bits, end 2026 (S-XC-16); DDR6 VSS-terminated and 96 bits (S-DDR-09, S-DDR-10).
- **TV lines (F12, F103, F112, F133, F138, F142):** the wording survives a changed value in each case.

## Counts
| Severity | Count |
|---|---|
| Blocking | 0 |
| Major | 1 (A1) |
| Minor | 11 (A2–A12) |
| Nit | 13 (A13–A25) |

## The three most important fixes
1. **A1 (4.6).** Say that HBM4's 8 Gb/s is the standard's baseline and that shipping parts run faster, at 2.4–3.3 TB/s
   per stack. As written, HBM4's wires sound slower than HBM3E's.
2. **A2 (3.4).** Replace "more than half of it spent driving its wires" with "about half of it on its wires and the
   chips that serve them". The share rests on estimated PHY and RCD power and includes idle I/O current.
3. **A3 (4.4).** Replace "in LPDDR5X's range" with "no lower than LPDDR5X", so the narration matches the drawn bars
   (7.1 against 6.5 and 4.6).
