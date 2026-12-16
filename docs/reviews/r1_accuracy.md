# Round 1, script review: Accuracy

Reviewer: fresh accuracy agent, 2026-12-15. Inputs: `docs/script.md` (draft 1), `docs/fact_sheet.md` (F1–F155 and
Conflicts), `docs/sources/{ddr,lpddr,gddr,hbm,crosscut,beyond}.md`, `docs/studies/s01,s02,s04,s05,s06`. No web
search. No URL re-fetch was needed: every check below could be settled from the quotes recorded in the source notes.

Method: I checked every narration sentence and every On-screen number against its F-row and the source quote (or the
study for `[sim]`/`[model]`), and redid all the arithmetic. Line numbers refer to `docs/script.md`.

Severity: **blocking** = false, misleading or story-breaking. **major** = an expert would object, or the scope or
mechanism is wrong. **minor** = wording, tag or small scope fix. **nit**.

---------------------------------------------------------------------------------------------------------------------

## Blocking

### B1. 2.7, line 295: "the DRAM cannot run faster, but a short link to a buffer on the module can." [F58]
- **What is wrong.** As stated, this is false, and the script contradicts it itself. Scene 2.2 and the 2.7 measured bars
  use DDR5-8000 RDIMMs. Scene 2.8 shows a DDR5-9200 module (F64). The JEDEC DDR5 RDIMM ceiling is 9.2 GT/s (ddr
  Conflicts 2).
- **What the source says.** S-DDR-20 says something narrower: "Running the individual memory devices slower is what
  keeps per-device timing margins and power in check." MRDIMM runs the DRAM at about half the host rate. It does not
  rely on DRAM that "cannot run faster".
- **Fix.** "Then a trick: run the DRAM chips at a speed they already meet comfortably, and let only a short link from a
  buffer on the module run at twice that speed."

### B2. 4.5, line 552, and on-screen line 558: "at ninety-nine percent per layer, eight high yields ninety-two percent and twelve high eighty-seven" / "0.99ⁿ: 92 % at 8, 87 % at 12"
- **What is wrong.** The arithmetic is wrong. 0.99⁸ = 92.3 %, but 0.99¹² = 88.6 %, which rounds to 89 %. Adding the base
  die gives 0.99¹³ = 87.8 %, and 87 % matches only n = 14.
- **Where it comes from.** SemiAnalysis (S-HBM-18) printed 87 %. Repeating the analyst's slip under an explicit
  "0.99ⁿ" formula puts a false equation on screen.
- **Fix.** Recompute and tag `[model]` (an illustration on an analyst premise). Narration: "eight high yields about
  ninety-two percent and twelve high about eighty-nine." Screen: "0.99⁸ = 92 %, 0.99¹² = 89 % [model; per-layer
  yield is an illustration, SemiAnalysis]".

### B3. 4.4, line 529, and on-screen lines 536–537: "a bit costs about four picojoules: one point two to open its row, two point two to cross the die and descend the stack, and only three tenths to reach the processor" / "1.21 + 2.24 + 0.3 ≈ 3.9 pJ/bit"
- **What is wrong.** The parts do not add up to the total. 1.21 + 2.24 + 0.3 = 3.75. The paper's 3.92 is "including ECC
  overhead", and its 3.97 is the intro figure (S-XC-01, S-HBM-12). As written, the stacked bar is false arithmetic.
- **Fix.** Screen: "1.21 (open row) + 2.24 (across die and stack) + 0.3 (interposer) = 3.75; 3.92 with ECC overhead
  [paper]". Draw a small fourth "ECC" segment of 0.17. Narration: "a bit costs a little under four picojoules: …"

### B4. 5.4, line 660: "So these units do simple multiply-adds, not general computing."
- **What is wrong.** The sentence comes right after a UPMEM quote (line 659, S-BX-112), and UPMEM's DPUs are
  general-purpose cores: "8 DPUs @500MHz", "14 pipe stages", 32-bit RISC processors that are programmable in C.
  HBM-PIM and AiM are multiply-add/SIMD units, so the sentence is true of them but false of the design the viewer
  has just heard about.
- **Other gaps.** The sentence has no F-row. It also adds a conclusion ("So …") that the quote does not support:
  slow, sparse logic limits what the units can do, but does not limit them to multiply-adds.
- **Fix.** "So these units are small and slow: multiply-add arrays beside the banks, or a few simple processor cores per
  chip, good for streaming arithmetic rather than general computing." Add a row citing S-BX-101/106 (MAC/SIMD units)
  and S-BX-112 (DPU cores).

### B5. 2.1, line 178: "A rank is the set of chips that answer one request together: on a server module, twenty narrow chips or ten wider ones." [F31]
- **What is wrong.** This is false for DDR5, the module being described.
  - One 64 B request goes to one 40-bit sub-channel. Ten x4 chips answer it (or five x8 chips), not twenty or ten
    (S-DDR-19, S-DDR-31; ddr Mechanisms: "ten x4 chips make a 40-bit sub-channel rank").
  - The 20/10 counts are for both sub-channels together. Twenty x4 chips × BL16 would return 128 B of data, which
    contradicts the 64 B atom defined in 1.3.
  - It also contradicts 2.5 (line 256: "two requests can be in flight on one module at once").
- **Fix.** "A rank is one set of chips that fills the data width and is selected together: on a server module,
  twenty narrow chips or ten wider ones, split between the module's two halves." Alternatively, keep the "answers one
  request" wording and say "ten narrow chips or five wider ones on each half". The on-screen line "rank: 20 × x4 or
  10 × x8" can stay if it adds "(both halves)".

---------------------------------------------------------------------------------------------------------------------

## Major

### M1. 5.1, line 602 (also used in 6.1, line 689, and the 5.1 claim, "bytes that are mostly idle"): "In one large cloud, half of the memory rented to virtual machines was never touched" [F131]
- **What is wrong.** The narration turns a median into an aggregate. The source (Pond, S-BX-01) says "Overall, the 50th
  percentile is 50% untouched memory": the median VM never touches half of its memory. That is not "half of the memory
  rented" overall.
- **Related overreach.** Line 689 ("where most bytes sit idle") and the 5.1 claim ("bytes that are mostly idle") go
  further than either reading.
- **Fix.** 5.1: "In one large cloud, the typical virtual machine never touched half of the memory it rented."
  6.1: "where much of the memory sits idle." Screen is already right: "half of VM memory untouched (median)".

### M2. 3.4, line 400, and on-screen line 408: "Its signals swing half a volt, against one point one volts for DDR5." [F83]
- **What is wrong.** 0.5 V and 1.1 V are the I/O supply (VDDQ), not the signal swing. The fact sheet says "VDDQ", and
  S-LP-06 calls LPDDR5X "Low-swing single-ended, VSS terminated", where the swing is a fraction of VDDQ. With the
  RON/RTT pair the script itself uses, the swings come out at about 0.27 V for LPDDR5X (0.5 × 48/88) and about 0.64 V
  for DDR5 POD (1.1 − 1.1 × 34/82) `[estimate]`.
- **Effect.** The direction and the story are unchanged. But a memory engineer will catch "swing = VDDQ", and the
  "two waveforms to scale, 1.1 V and 0.5 V" image would be wrong.
- **Contrast.** HBM3's "0.4 V" (line 488) is fine, because JEDEC itself says "low-swing (0.4V) signaling".
- **Fix.** "Its I/O runs on half a volt, against one point one volts for DDR5." On screen, label the waveforms "I/O
  supply (VDDQ) 1.1 V / 0.5 V [vendor spec]". If swing is drawn, use the estimated swings and tag them. Rename the
  wire-card row "swing" to "I/O voltage", or fill it with VDDQ and say so.

### M3. 4.4, claim lines 523–524 ("it is now a third of the accelerator's power") and line 531 ("measured memory power averaged about two hundred and fifty of its seven hundred watts, about a third") [F114]
- **What is wrong.** 700 W is the H200's power budget (TDP). S-XC-04 says "approximately 35% of the GPU's 700 W power
  budget". The 248 W was measured "as high as 248 W on average" during a read-heavy microbenchmark at 94 % of peak
  bandwidth (crosscut E12).
- **Why it matters.** It is not a share of the accelerator's typical power. The claim line generalises it to "now a
  third of the accelerator's power".
- **Fix.** "On one accelerator running a memory-read benchmark, its HBM drew about two hundred and fifty watts, a
  third of the chip's seven-hundred-watt budget." Claim line: "and under heavy reading it takes about a third of
  the accelerator's power budget." Screen: add "(read benchmark at 94 % of peak; 700 W = TDP)".

### M4. 4.4, line 533: "Nor is close memory quick to answer: graphics processors wait several hundred nanoseconds for their memory, against about a hundred and ten for a server processor's DDR5." [F115]
- **What is wrong.** The figures are load-to-use latencies of whole processors. They are dominated by the GPU's own
  caches, network and queues.
- **What the sources say.**
  - crosscut 2.4: "the rest of the 100–600 ns comes from the path".
  - S01: "the array is a minority of what a processor sees". The HBM2 array row-conflict latency is 48 ns, the same as
    DDR5's.
  - The same source table (S-XC-13) gives an RTX 4090 with GDDR6X at about 227 ns, which is not "several hundred".
  - The HBM figure is TV (converted from clocks at maximum clock).
- **Why it matters.** As phrased, the latency gap is pinned on the memory ("close memory is not quick"). The true point
  is that closeness does not buy latency, and that the gap is the processor's path.
- **Fix.** "Nor does closeness buy speed of reply: a graphics processor waits a few hundred nanoseconds for its memory,
  against about a hundred and ten on a server processor with DDR5; the cells open rows equally fast in both, and the
  difference is the processor's own path." Screen: add "array part ≈ 30–50 ns in every family [model, S01]".

### M5. 6.2, line 710: "a DDR4 chip that sold for about a dollar and a half at the end of 2024 sold for about forty dollars two years later; analysts count the shift of wafers to HBM among the causes." [F152] (TV)
- **What is wrong.** DDR4 is the wrong example for a story about HBM demand.
  - DDR4 is in end-of-life, and its spot price is driven by supply exits. The project's own notes say "end-of-life
    DDR4 now costs more per bit than DDR5" (ddr Price, S-DDR-41).
  - The cause sentence is sourced to S-DDR-43, which talks about server DDR5 and HBM's 3× wafer use, not DDR4.
  - A viewer will read the 27× rise as the HBM effect.
- **Fix.** Use DDR5, which is on the same wafers and in the same fabs: "a DDR5 chip that sold for about six dollars in
  mid-2025 sold for about fifty in December 2026."
  - Sources: S-DDR-42 $6.01 (2025-06-23, snippet, so TV) and S-DDR-41/S-XC-21 $52.50 (2026-12-16).
  - Alternatively, keep DDR4 and add "partly because makers are ending DDR4", or cut the sentence, as F152's note
    already allows.

### M6. 3.4, line 399 ("takes the same private wire"), with 3.1's "one chip per wire" definition and the wire card's "chips per wire" row
- **What is wrong.** LPDDR channels are point-to-point to one package, but that package often holds several dies on
  the same data wire:
  - two ranks per channel in Vera Rubin (S-LP-20, "24 Gb dies, 2 ranks");
  - "four 16-die LPDDR5X stacks" per SOCAMM (S-LP-15);
  - the Micron 561-ball package with two dies (S-LP-06).
- **Why it matters.** "The same private wire", meaning "exactly one chip per wire", is therefore wrong for most LPDDR,
  and a "chips per wire = 1" LPDDR wire card would be wrong.
- **Fix.** "Phone memory, LPDDR, also runs short, point-to-point wires, each to one package that may hold a few stacked
  dies, and spends them on energy instead of speed." On the wire card, fill "chips per wire" for LPDDR as "1 package
  (1–4 dies)" `[vendor spec/press]`.

### M7. 0.1, line 36 and on-screen line 43: "A DDR5 die in a server module delivers about eight gigabytes per second." [F3] (TV)
- **What is wrong.**
  - Server RDIMMs mostly use x4 dies, which the script itself recommends in 2.5 for chipkill. An x4 die at 6,400 MT/s
    delivers 3.2 GB/s, and an x8 die 6.4 GB/s.
  - The "≈ 8 GB/s" press figure fits only an x8 die at 8,000 MT/s.
  - The on-screen check line "one x8 DDR5-6400 die = 6.4 GB/s" already contradicts the bar beside it and makes the
    ratio 40×, not "about thirty".
- **Fix.** Name the die: "A DDR5 chip with eight data wires, as in a fast server module, delivers about six to eight
  gigabytes per second." Then say "thirty to forty times". Or keep the press figure as the bar and drop "in a server
  module".
- **Also (F4).** Line 37 says "delivers about two hundred and fifty". Because dies in one stack take turns (F111),
  "can deliver" is accurate and "delivers" is not.

### M8. 3.4, line 405: "Counting the same things for both, our model puts LPDDR5X beside a processor at about five picojoules per delivered bit, and a DDR5 server module at about twenty to thirty." [F88]
- **What is wrong.** The scope is the same, but the capacity per channel is not. The on-package case is 4 GB per
  channel, against 32–64 GB for the RDIMMs. S04 says background energy follows attached capacity and that "DDR5 x8
  against SOCAMM is the capacity-fair comparison": 6.5 against 21.9, a ratio of 3.4×.
- **Why it matters.** The spoken pair implies 4–7×. An energy expert will object that the comparison is not
  capacity-fair.
- **Fix.** "…puts LPDDR5X at about five to six and a half picojoules per delivered bit, on the package or on a module,
  and a DDR5 server module at about twenty to thirty." Screen: keep both LPDDR bars and add a note "same capacity per
  channel: 6.5 vs 21.9 (3.4×)".
- **Tag.** Change the chart tag to "[model: datasheet currents + estimated host PHY, RCD, regulator]". Host PHY, RCD
  and regulator loss are estimates and make up about 34 % of the gap (S04).

### M9. 3.1, line 344: "The data travel with their own forwarded clock, so clock and data see the same path." [F70]
- **What is wrong.** WCK is forwarded from the controller to the DRAM, so for writes, clock and data do share a path.
  For reads, GDDR6 sends no clock back with the data: the host trains the read phase of each pin and tracks drift.
- **Sourcing.** S-GD-06 supports "forwarded WCK for data". The "same path" sentence is the gddr notes' own gloss.
- **Fix.** "A fast data clock is sent along with the data wires, and each pin's timing is trained against it." If a
  read clock is wanted, it needs a GDDR7 RCK source, which the notes do not have.

---------------------------------------------------------------------------------------------------------------------

## Minor

### m1. 2.2, line 202 and on-screen line 209: "one current server platform runs sixty-four hundred with one module per channel and fifty-two hundred with two." [F38] (TV)
- The 5,200 figure is "presumed" in S-DDR-25 and a snippet in S-DDR-27.
- Since July 2026, select Xeon 6 6700P SKUs run DDR5-8000 at one module per channel (S-DDR-25), so "runs 6400"
  describes the base cap, not the current maximum.
- Screen tag: "[press, partly reported]". Narration: "one server platform runs …".

### m2. 2.4, on-screen line 245: "RDIMM 2,133 MT/s, LRDIMM 2,400 MT/s; read eye 56 → 84 mV"
- Both eyes were measured at 2,400 MT/s (S-DDR-32), but the label sits next to "RDIMM 2,133".
- Add "(both eyes measured at 2,400)".

### m3. 2.5, line 260: "with narrow four-bit chips, a server can survive the failure of an entire chip" [F51]
- AMD's quote (S-DDR-21) is "full single-device data correction on DDR5 RDIMM and MRDIMM" for its platform. The
  x4-only condition is the ddr notes' `[estimate]` (Reed–Solomon reasoning).
- Tag the x4 part `[estimate]` on screen, or say "on one maker's platform".

### m4. 2.5, line 261: "so a quarter more DRAM goes to protection, against an eighth in DDR4." [F52]
- This counts only module-level check chips. On-die ECC adds another 8/128 = 6.25 % inside every DDR5 die, as the
  previous sentence says.
- Also, EC4 (9 × 4) DDR5 modules sit at 12.5 % (F52 note).
- Fix: "so a server module carries a quarter more chips for check bits, against an eighth in DDR4."

### m5. 2.8, line 315: "Capacity now comes from stacking dies behind a single load."
- This is overgeneral. Monolithic 32 Gb dies give 128–256 GB modules without stacking (S-DDR-38, S-DDR-35), and the
  vendor claims they beat 3DS on density, energy and latency.
- Fix: "The largest modules get their capacity by stacking dies behind a single load."

### m6. 2.8, line 318: "One announced 512-gigabyte module draws sixteen watts, against forty-four for four modules of 128 gigabytes." [F64]
- These are vendor test-condition claims about an announced product, spoken as a measured fact.
- This is also the only product-level memory-vendor claim in the narration, and it is from Micron.
  - Samsung introduced 512 GB RDIMMs in 2021 (S-DDR-36).
  - Micron documents dominate the datasheet sourcing too: DDR4, DDR5, LPDDR4X and LPDDR5X datasheets, TN-ED-03, the
    LPCAMM2 brief, CZ120 and the Hot Chips talk.
- Fix: "One maker says its announced 512-gigabyte module draws sixteen watts, against forty-four for four 128-gigabyte
  modules." Where an SK hynix datasheet exists (S-DDR-04 for DDR5 tRFC/tREFI), co-cite it, for evenhandedness.

### m7. 2.8, on-screen line 325: wire card "64 + 16 wires × 6.4 Gb/s; up to 4 ranks per wire (2 modules × 2 ranks)"
- Two modules per channel does not run at 6.4 Gb/s on the platforms cited (F38). Quad-rank and 3DS modules also exist.
- Fix: "6.4 Gb/s at 1 module per channel; 2 modules per channel at a lower rate".

### m8. 1.4, line 147: "So a die holds far more bandwidth inside than it can send out."
- The only evidence is a compute-in-memory die built for "true all-bank parallelism", with the internal figure being
  "a peak during burst operations" (S-BX-106).
- A standard die cannot fire all banks at once, because power-delivery limits on row openings apply (tFAW; S01/S02).
- Fix: "So a die's banks together could deliver far more than its pins carry: one die built to compute inside the
  memory moves …".

### m9. 1.1, line 84: refresh "about eleven percent with thirty-two-gigabit dies" [F12] (TV)
- The 32 Gb result is a simulation whose key input (tRFC 410 ns) is a snippet-level lead (S-DDR-49/S-BX-125).
- The sentence's wording would not survive if the tRFC were different.
- Fix: "and, with the longer refresh time listed for thirty-two-gigabit dies, about eleven." Also note that "one DDR5
  channel" was one 32-bit sub-channel (S02).

### m10. 3.2, line 366: "a PAM3 pin changes level about nineteen billion times a second"
- That is the symbol rate. The level does not change on every symbol.
- Fix: "sends about nineteen billion symbols a second instead of twenty-eight".

### m11. 3.4, line 406 against 3.6, line 440: "a wire this quiet has no margin for long traces or a socket" / "has little margin for a connector"
- The script contradicts itself, and 3.6 then shows that a compression connector works.
- Fix 3.4: "little margin for long traces or a socket".

### m12. 3.5, line 424: "a server processor reaches five hundred and twelve, in about sixteen watts for the memory" [F91]
- 512 GB/s is the tuning-guide figure for 120/240 GB. "About 16 W" belongs to NVIDIA's "up to 500 GB/s" sentence
  (S-LP-22, S-XC-06).
- Fix: "a server processor reaches about five hundred, in about sixteen watts for the memory".
- Also, the on-screen 546 GB/s tag says "[vendor spec]", but the source is a snippet (S-LP-28, S-XC-32). Show it as TV
  until it is re-opened.

### m13. 3.6, line 444: "Servers also need error correction, and an LPDDR channel has no spare chip for it: one server lists 768 gigabytes raw and 720 usable." [F97]
- The narration ties the 48 GB directly to ECC. F97 and the lpddr notes say NVIDIA does not describe the scheme ("say
  'set aside', not how").
- Fix: "…no spare chip for it, so capacity is set aside instead: one server lists 768 gigabytes raw and 720 usable."
  This survives whatever the scheme is.

### m14. 3.6, line 445: "LPDDR6 carries it inside the burst: 288 bits, of which 256 are data." [F98]
- The 32 non-data bits are "masking, ECC, and EDC" (S-LP-04), not error correction alone.
- Fix: "LPDDR6 carries check bits and other metadata inside the burst: 288 bits, of which 256 are data."

### m15. 4.4, line 530: "more than eighty percent of a bit's energy is spent before it leaves the stack" [F113]
- The S04 value is 81 % nominal, with a range of 74–88 %, and it excludes regulator loss. The split is modelled on top
  of a measurement, after the bottom-up model failed by −21 %.
- "More than" overstates it.
- Fix: "about four-fifths".
- On screen, "≈ 7.1 pJ/bit; hop ≈ 1.2" mixes scopes: the 1.2 is out of about 6.3 at the rails. Show "hop ≈ 1.2 of
  ≈ 6.3 (rails)", or recompute the hop's share at the 7.1 scope.

### m16. 4.5, line 549: "stacks can sit only along two edges of the processor die"
- The source (S-HBM-18, S-HBM-07; crosscut Mechanisms 4) describes this as practice: the other edges carry I/O.
- MI455X (shown in 6.1) has 12 stacks.
- Fix: "stacks usually sit along only two edges of the processor die, because the other edges carry its other
  connections".

### m17. 4.6, line 570: "Its base die moves to a logic process" [F122]
- The source says "most suppliers are transitioning" (S-HBM-07). Not every HBM4 base die is on a foundry logic
  process.
- Fix: "Its base die moves, at most makers, to a logic process …".

### m18. 5.1, on-screen line 608: "E3.S module 27–31 W at 36 GB/s → ≈ 90–120 pJ/bit"
- Dividing the shown inputs gives 94–108 pJ/bit. The 117 upper value adds the host link end (S04).
- Fix: "→ ≈ 94–108 pJ/bit (module); ≈ 117 with the host's link end [model]", or show "≈ 100".

### m19. 5.2, line 619: "against tens of nanoseconds for DRAM" [F133]
- This conflicts with 4.4 and 5.1, which give about 110–115 ns to load from DRAM. "Tens of ns" is only the array part.
- The SN861 70 µs is a projected snippet (S-BX-213), so the row should carry TV.
- Fix: "against about a hundred nanoseconds for DRAM".

### m20. 5.2, line 620: "flash suits data written rarely and read often, such as saved conversation context" [F134]
- The source (S-BX-216/217) says KV cache in flash is "transient and recomputable". Nothing says it is read often.
- Fix: "flash suits data written once and read back later, such as saved conversation context".

### m21. 6.1, line 689: "The same reasoning puts CXL memory behind cloud servers"
- Deployment is a private preview: Azure since November 2025, and Mv4 private preview at Ignite 2026 (S-BX-13/14).
- The beyond Conflicts entry 4 says: "Say 'preview since Nov 2025'."
- Fix: "The same reasoning is bringing CXL memory into cloud servers, in preview since late 2025, where much of the
  memory sits idle."

### m22. 6.3, line 728 and on-screen line 738: "a CXL memory card about a minute" / "CXL add-in card (2–4 TB at 52 GB/s)"
- This band combines one device's measured bandwidth (CXL-D, 756 GB, S-BX-02) with other controllers' capacity
  claims (Astera "up to 2 TB per controller", Marvell 4 TB). It is not one product.
- Fix: tag it "[model: capacity from controller specs, bandwidth from a measured x16 card]". Or anchor it to one
  device: 756 GB ÷ 52 GB/s ≈ 15 s.

### m23. 0.2, line 58: "On real machines, measured speeds reach about eighty percent of that ceiling." [F7]
- The measurements are 7B models on Apple M-series machines, at 54–91 % of the ceiling.
- Fix: "On real machines, measured speeds for smaller models reach about eighty percent of that ceiling." The screen
  already names the machines.

### m24. 1.2, on-screen line 113: "HBM2 16 ns, whisker 12–16 [paper]"
- The 12 ns comes from the DRAMSys HBM2 config, a Vega register dump reported via press (S-ST01-05, "sim preset,
  secondary; cross-check only"), not from a paper.
- Tag the whisker "[sim preset, via press]", or drop it.

### m25. 1.3, on-screen line 137: "GDDR7 4 × (8 × 32) = 32 B … [model on vendor/JEDEC organisation]"
- The 32n prefetch rests on an AnandTech snippet (S-GD-04). The fact sheet tags it "[press, snippet]".
- Show that tag for the GDDR7 brick.

### m26. Evidence standard: S-BX-123 (F10, F12, also S02 validation)
- This is a third-party GitHub copy of JESD79-5, a document JEDEC serves only after registration.
- AGENTS.md allows only publicly readable sources ("free JESD downloads that need no account").
- F10 and F12 are fully covered by S-DDR-01/-02/-04, so drop S-BX-123 from those rows.

---------------------------------------------------------------------------------------------------------------------

## Nits

- **n1. Tags.** These on-screen tags are not in the AGENTS.md tag scheme: "[measured]" (0.2), "[vendor white paper]"
  (2.2, 2.4), "[vendor]" (5.4), "[vendor claim; analyst]", "[analyst]" (4.5), "[analyst illustration]" (4.5).
  - Map them to the scheme: [paper, measured], [vendor spec], [analyst estimate].
- **n2. 3.5, line 425 (F92).** The narration line has no "(TV)", but F92 inherits F90's TV.
- **n3. 6.1, on-screen line 694.** "AMD MI455X (announced)" needs its date ("Hot Chips, August 2026", S-HBM-25).
- **n4. 3.1, line 343.** Per-pin training is presented as a GDDR feature. DDR5 trains per pin too: DFE, per-DQ
  training (S-DDR-01). Say "Each pin is trained even more finely …", or accept it as emphasis.
- **n5. 2.6, line 279.** "The laptop socket is being replaced too" overstates it, since only a few laptops ship
  LPCAMM2/CAMM2. Use "now has a flat replacement".
- **n6. 4.1, line 467.** "It found no volume market" rests on absence of evidence (lpddr notes). The original Wide I/O
  shipped in the PS Vita (S-LP-42). Say "Wide I/O 2 found no volume market".
- **n7. 4.1, line 466.** "a JEDEC standard from 2014, stacked a DRAM die on the phone processor": the standard
  *defined* a die "optimized to stack on top of" a processor. Use "was designed to stack …".
- **n8. 4.5, line 551.** "the stack must stay level with the processor" is an unsourced reason. The source states the
  JEDEC height cap. Use "the stack must fit a fixed package height".
- **n9. 2.4, line 240; 5.1, line 599.** "The price is the buffer's delay, power and cost on every access." and "The
  rest is controller and protocol." are factual and have no marker. Point them to F44 and F129 (Pond: "expected
  controller-side latencies").
- **n10. 6.3, line 728.** "A fully loaded DDR5 server socket takes several seconds": the 6 TB case needs two modules
  per channel at reduced speed, so it takes ≥ 10 s. That is fine for "several seconds", but the on-screen band
  should say "≥ 10 s at 6 TB".
- **n11. 0.1, line 37.** "delivers about two hundred and fifty" should be "can deliver" (see M7).

---------------------------------------------------------------------------------------------------------------------

## Checked and correct (no finding)

Arithmetic and values verified against rows and sources:
- **Bandwidth and the token ceiling.** 614.4 GB/s ÷ 70.6 GB = 8.7 tokens/s. 1,792 ÷ 70.6 = 25.4. 546 ÷ 70.6 = 7.7.
  8,000 ÷ 70.6 = 113. 4,800 ÷ 70.6 = 68. 1,792 ÷ 614 = 2.9.
- **Devices and modules.**
  - GDDR7 chip: 32 × 28 ÷ 8 = 112 GB/s. 16 × 32 = 512 wires. Clamshell capacity: 16 × 2 × 3 = 96 GB.
  - DDR5: 32 × 16 = 64 B. Check bits: 8/32 = 25 %.
  - SOCAMM2: 128 × 9.6 ÷ 8 = 153.6 GB/s.
  - HBM4: 2,048 × 8 ÷ 8 = 2,048 GB/s. HBM1: 1,024 × 1 ÷ 8 = 128 GB/s. Wide I/O 2: 512 × 1.066 ÷ 8 ≈ 68 GB/s.
  - HBM3E pin rate: 1 TB/s ÷ 1,024 pins = 7.8 Gb/s.
  - HBM capacity: 8 × 24 = 192 GB and 8 × 36 = 288 GB. HBM stack height: 775 ÷ 17 = 45.6 µm per layer.
- **Refresh.** 8,192 × 3.9 µs = 32 ms. 295 ns ÷ 3.9 µs = 7.6 %. 410 ns ÷ 3.9 µs = 10.5 %.
- **Signalling and termination.** 1.1² ÷ 82 = 14.8 mW. 0.5² ÷ 88 = 2.8 mW. 72 mA × 1.1 V = 79 mW. 0.6 mA × 0.5 V =
  0.3 mW. PAM3 symbol rate: 28 ÷ 1.5 = 18.7 GBd. PAM3 eye ½ against PAM4 ⅓, symbol-rate ratio 1.33.
- **Ratios and other arithmetic.**
  - 720/768 = 15/16. 256/8 = 32×. 248 ÷ (4.52 TB/s × 8) = 6.9 pJ/bit. 248/700 = 35 %.
  - Per-core bandwidth: 170/32 = 5.3 and 614/192 = 3.2 GB/s.
  - Rack: 20.7 TB ÷ 576 TB/s = 0.036 s and 17 ÷ 14 = 1.2 s.
  - Wafer share: 22 % for 9 % of bits, which is consistent with the 3× trade ratio.
  - HBM density: 0.16 ÷ 0.296 = 0.54.
- **Sourced statements, matched to quotes.**
  - Cell and array: 1T1C and 40,000 electrons; tRCD 13.75 and 16.0 ns with bins named; tRC 45–60 ns; the GDDR6
    1 ns → 16 Gb/s quote; DDR5 32 banks in 8 groups.
  - DDR4 eye: 159, 103 and 56 mV.
  - RCD and MRDIMM: RCD tiers; MRDIMM 1 MRCD + 10 MDB, 12,800 MT/s and 102.4 GB/s; STREAM 1,201 → 1,901 GB/s.
  - CXL and serial memory: the CoaXiaL >160 pins / 4 pins / 4× per pin; Melody 114 and 214–271 ns; Intel's 25 ns;
    OMI < 10 ns.
  - Microsoft Azure: Pond's "50 % of server cost".
  - HBM: HBM3 16 × 2 pseudo-channels and 0.4 V; HBM4 2,048 × 8 Gb/s; SPHBM4's 512 signals and 4:1 serialization;
    STH's 4 dies per rank and > 20 K TSVs.
  - LPDDR, flash and SRAM: the Grace and GB300 NVL72 tables; LPDDR6 288/256; HBF 512 GB and 1.6 TB/s with samples
    in 2027; LPX 256 × 500 MB = 128 GB; WSE-3 44 GB; SRAM 38.1 Mb/mm².
  - Wafer and market: TrendForce 22 % / 9 %; the 3× wafer trade ratio (three independent sources; 4× recorded as a
    conflict); DDR6 preview values.
- **Dates.** Every announced, sampling or planned item carries a date on screen, except MI455X (n3) and CXL
  deployment (m21).

---------------------------------------------------------------------------------------------------------------------

## Counts by severity

| Severity | Count |
|---|---|
| Blocking | 5 (B1–B5) |
| Major | 9 (M1–M9) |
| Minor | 26 (m1–m26) |
| Nit | 11 (n1–n11) |

## The three most important fixes

1. **Correct the false arithmetic and the self-contradicting mechanism claims** (B1, B2, B3):
   - "DRAM cannot run faster" contradicts the script's own DDR5-8000/9200 modules;
   - the yield line 0.99¹² is 89 %, not 87 %;
   - the HBM2 energy parts sum to 3.75, not 3.9; show the ECC remainder.
2. **Fix the two definitions an engineer would catch first** (B5, M2):
   - a DDR5 request is answered by one sub-channel's ten x4 chips (or five x8), not twenty;
   - 0.5 V / 1.1 V is the I/O supply, not the signal swing. The wire card's "swing" row inherits this.
3. **Remove the scope overreaches that drive the story's comparisons** (M1, M3, M4, M8, plus B4):
   - Pond's median VM, not half of all memory;
   - HBM's 248 W was during a read benchmark against a 700 W budget;
   - GPU latency is the processor's path, not "close memory";
   - the LPDDR-vs-DDR5 energy comparison should be spoken at equal capacity per channel (about 6.5 against 22);
   - PIM units are not all "multiply-adds" (UPMEM runs general-purpose cores).
