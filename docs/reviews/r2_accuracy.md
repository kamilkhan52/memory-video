# Review round 2: accuracy (script draft 2)

Reviewer: fresh accuracy reviewer, 2026-12-15. Did not read any r1_* file.
Inputs: `docs/script.md` (draft 2, 4,113 words), `docs/fact_sheet.md` (F1–F165 and Conflicts), `docs/sources/*.md`,
`docs/studies/s01–s06`, `results/s04_energy/results.md`, `sims/s04_energy/inputs.yaml`, `docs/story.md` §6.
No web fetches were needed: each finding below rests on quotes already in the notes.

Method: every narration line and every On-screen number checked against its F-row, the source quote, or the study
table. Arithmetic recomputed (bandwidths, ratios, token ceilings, refresh fractions, ECC overheads, pJ/bit, read-all
times, word counts). Line numbers are those of `docs/script.md`.

**Counts: blocking 1, major 4, minor 25, nit 18.**

---------------------------------------------------------------------------------------------------------------------

## Blocking

**B1. 6.2, line 751: "For our job, that time is the floor under every token." [F6]**
- What is wrong: "that time" is the diagonal of the map, defined on line 749 as "the time to read *everything* once"
  (capacity ÷ bandwidth, F154). The per-token floor is the time to read *the model* once (70.6 GB ÷ bandwidth, F6, S05).
  They are equal only when the model fills the memory. On the map the DDR5 socket sits at 2.5 to ≥ 10 s and the CXL
  card at 15–80 s; read with this sentence, the viewer concludes a server needs ten seconds per token. That contradicts
  2.8 (the same socket: at most about 9 tokens per second, i.e. 0.115 s per token).
- The same conflation is in the Conventions (line 28: "Seconds to read it all once: capacity ÷ bandwidth, the stick
  turned around"). Line 69 in 0.2 is correct ("reading all seventy gigabytes once is the shortest time a token can
  take").
- Fix (line 751): "For our job, the time to read just the model once, not the whole memory, is the floor under every
  token; where the model fills the memory, the two are the same." Or drop the sentence; the map stands without it.
  Fix the Conventions line to "capacity ÷ bandwidth (the stick turned around when the model fills the memory)".

## Major

**M1. 2.7, line 314: "run the DRAM chips at a speed they meet comfortably, and run only a short buffer link on the
module at twice that speed." [F58]**
- What is wrong: the link that runs at 12,800 MT/s is the host channel from the processor to the module's data
  buffers, not a link on the module. S-DDR-16: "This allows the host memory bus to run at twice the data rate of the
  native DRAM devices"; ddr Mechanisms: "only the short, point-to-point host link to the buffer runs at 12.8 GT/s". On
  the module, buffer-to-DRAM runs at the DRAM rate. Line 317 then says the buffers put the data "onto the channel at
  twelve thousand eight hundred", so the scene contradicts itself, and an expert will object to the mechanism.
- Fix: "Then a trick: run the DRAM chips at a speed they meet comfortably, and run only the wire from the processor to
  a buffer on the module, one load and point to point, at twice that speed."

**M2. 4.1, lines 504–507: "First, for phones, Wide I/O 2, a JEDEC standard from 2014, ... The idea succeeded instead
beside a large graphics processor ... The first high bandwidth memory, HBM, in 2013" [F99–F101]**
- What is wrong: the chronology is reversed. HBM (JESD235, October 2013, S-HBM-27) came before Wide I/O 2 (JESD229-2,
  September 2014, S-LP-40). The phone attempt that came first was the original Wide I/O (JESD229, 2011), which *did*
  ship, in the PlayStation Vita (lpddr Facts, S-LP-42). The scene claim (line 498: "it failed on cost in phones, then
  succeeded beside a graphics processor") inherits the same order. The 40 % TSV-cost estimate (2012, S-LP-41) predates
  Wide I/O 2, so "then estimated" is also off by two years relative to the standard named.
- Fix: "First, for phones: Wide I/O, a JEDEC standard from 2011, stacked a DRAM die on the processor with about five
  hundred wires. It saw little use, and its 2014 successor none in volume; the vias through silicon were estimated in
  2012 at forty percent or more of a stacked device's cost." On screen: "Wide I/O, JESD229, 2011 (one console); Wide
  I/O 2, JESD229-2, 2014: up to 68 GB/s per die". Keep "The first HBM, in 2013" after it; it now reads in order.

**M3. 4.2, line 521: "So the processor and the memory stack sit side by side on a slab of silicon, an interposer"
[F103]**
- What is wrong: the scene's own example (B300, line 524–525, F106) does not sit on a slab of silicon. S-HBM-31
  (TechInsights teardown, full text) analyses B300's HBM "from the CoWoS-L interposer interface"; MI455X is also on
  CoWoS-L (S-HBM-25, full text). hbm Facts: "CoWoS-L (silicon bridges in an RDL/organic interposer)". The fine wires
  are on silicon *bridges* embedded in an organic interposer, not a full silicon interposer. An expert will object;
  the claim also blurs the 4.6 contrast (SPHBM4 moves to "standard organic substrates rather than silicon substrates",
  S-HBM-04).
- Fix: "So the processor and the memory stack sit side by side on silicon: a whole slab, an interposer, or in today's
  largest packages small silicon bridges buried under the gap between them, wired like a chip's top layers." On
  screen, add "CoWoS-L (bridges) in the 8-stack accelerator [press]".

**M4. 4.4, line 575: "So HBM is not chosen for energy or for a quick first byte; it is chosen because nothing else
puts terabytes per second beside one chip." (no row) and line 569 "Close is not the same as cheap in energy."**
- What is wrong: the video's own numbers contradict "not chosen for energy". S04 (same scope): HBM3E 7.1 pJ/bit
  against 21.9 for a DDR5 x8 RDIMM, ratio 2.7–3.1–3.5 (p10–p50–p90, P = 1.00); HBM2 3.9 against GDDR5 14.0 pJ/bit
  in the paper the scene quotes (S-XC-01 Fig. 1a). The 4.4 On-screen bar is labelled "same scope as the LPDDR and DDR5
  bars of 3.4", so the viewer sees HBM at a third of DDR5 while hearing it is "not chosen for energy". The supported
  claim is narrower: most of HBM's energy is spent inside the stack, so the short wire saves only the hop (about 1.2
  of 6.3 pJ/bit), and HBM is not cheaper than LPDDR on the package (4.6). The close (line 754, "paid for that in ...
  energy") repeats the problem for HBM.
- Fix (line 575): "So closeness saves only the last hop: HBM costs about a third of a DDR5 module's energy per bit but
  more than LPDDR on the package, and it opens a row no sooner. It is chosen because nothing else puts terabytes per
  second beside one chip." Line 754: "paid for that in capacity, silicon or the freedom to replace it" (drop "energy",
  or say "energy or" only if GDDR is meant).

## Minor

**m1. 0.2 On screen, line 80: "[paper, measured]"** for the llama.cpp community benchmark. F7 and S05 tag it
`[measured, community benchmark]`; it is a GitHub discussion, not a paper. Fix: use F7's tag.

**m2. 0.2 On screen, line 81: "one 8,000-token conversation ≈ 2.7 GB [model]".** 320 KiB × 8,000 = 2.62 GB; the 2.68 GB
of F162 is for 8,192 tokens. Fix: "one 8,192-token conversation ≈ 2.7 GB" or "8,000 tokens ≈ 2.6 GB". Also say "(KV at
16-bit)" since the weights are at 8-bit (S05 inputs).

**m3. 1.1, line 99: "With the longer refresh time listed for thirty-two-gigabit dies, it lost about eleven." [F12] (TV)**
The only full-text place for 410 ns is the simulator preset (S-DDR-49). "Listed" suggests a datasheet. Fix: "With the
longer refresh time expected for thirty-two-gigabit dies, about eleven." On screen, "datasheet arithmetic" (line 106)
should not cover the 410 ns term: "295 ns ÷ 3.9 µs = 7.6 % [model on vendor spec]; 410 ns (simulator preset) ÷ 3.9 µs =
10.5 % [model]".

**m4. 1.2, line 121 and On screen line 129: DDR4-3200 22-22-22 (13.75 ns) against DDR5-6400 52-52-52 (16.0 ns). [F17]**
The DDR4 bin is the fastest 3200 bin; the DDR5 bin is a slow 6400 bin (the AN bin is 46-46-46, 14.4 ns; S01, S-DDR-04).
The claim "has not become faster" holds, but the pair as chosen suggests DDR5 rows got slower. Fix: say "about fourteen
in DDR4-3200 and fourteen to sixteen in DDR5-6400", and show both DDR5 bins on screen.

**m5. 2.7, line 318: "Against the fastest standard modules, at eight thousand" [F61].** DDR5 RDIMMs at 9,200 are
defined by JEDEC (ddr Conflicts 2) and announced (S-DDR-36), and RCDs go to 9,600 (S-DDR-18); F58's note says so. Fix:
"Against standard modules at eight thousand, the fastest that server supports, ...".

**m6. 2.7, line 312: "bandwidth per core fell from about five gigabytes per second to about three, as cores per socket
grew sixfold" [F56].** The endpoints are accurate, but the same AMD table shows 3.2 already in 2019 (64 cores), 4.8 in
2022, and 4.0 (RDIMM-8000) / 6.4 (MRDIMM) in 2026 (S-DDR-20). Presented alone, the two points imply a steady decline.
Acceptable as a motivation if the screen shows all five points or says "at its low point". Fix (screen): plot the
table's points from zero, ending with the 2026 recovery the next sentence explains.

**m7. 2.8 On screen, lines 343–344: "another maker announced one in September 2026 at 16.0 W against 44.2 W for 4 ×
128 GB (maker's test conditions ...)".** A single maker's marketing comparison (one module against four, speeds
unstated), shown for one maker only; the story does not need it (vendor balance, AGENTS.md "treat all vendors
evenhandedly"). Fix: drop the power figures and keep "512 GB 3DS RDIMM: introduced 2021; a second maker announced one,
September 2026, volume 2H 2027".

**m8. 3.1 On screen, line 375: "I/O 1.35 V for GDDR6 (GDDR7 value not public)".** S-GD-05 (secondary) reports Samsung
GDDR7 "will operate on 1.2V". Fix: "GDDR7: 1.2 V reported for one maker's part [secondary]" or "(GDDR7: no primary
source)".

**m9. 3.3 On screen, line 418: "GDDR6 device ≈ 7.5 pJ/bit [vendor via press]".** S-GD-25 and S-XC-07 are search snippets
with a unit conflict (gddr Conflicts 2–3); story §6 says "no GDDR energy number" if unverified; S04 caveat 5 calls it a
snippet. It is not marked TV and the tag is not in the AGENTS scheme. Fix: drop it, or show "5.5–7.5 pJ/bit (secondary
and snippet sources)" with TV status.

**m10. 3.4, line 427: "and spends them on energy instead of speed." [F83]** LPDDR5X pins run 8.5–10.7 Gb/s (S-LP-06:
19.2 GB/s per x16 channel = 9.6 Gb/s; lpddr Conflicts 3), faster than DDR5-6400's 6.4. Against GDDR7 it is slower; against
DDR5, the scene's comparison, it is not. Fix: "and spends them on energy rather than on GDDR's top speed."

**m11. 3.5, line 454: "A laptop processor with its memory on the package" [F90].** F90 notes "memory on the package"
was not re-checked on the two Apple pages and the memory type rests on a snippet (S-LP-30). Fix: add a full-text source
for on-package placement or say "with its memory beside it in the same package (as reported)".

**m12. 3.6, line 477: "Servers also need error correction; with no spare chip, capacity is set aside" [F97].** Story §6
(binding): "show the two numbers, say 'set aside', not how". "No spare chip" asserts a mechanism, and the notes' best
inference is that whole channels hold check bits (720/768 = 30/32; the Vera Rubin entry lists "30x 32b" channels; Grace
reports 480 data bits of 540 total, S-LP-23). Fix: "Servers also need error correction, and an LPDDR channel has no
spare byte for it, so capacity is set aside: one server lists ..." (the "no spare byte" wording is in lpddr Facts).

**m13. 4.3 On screen, line 554: "HBM3: on-die ECC mandatory; outcome reported on every read [JEDEC]".** The JEDEC quote
(S-HBM-02) says "strong, symbol-based ECC on-die, as well as real-time error reporting"; "mandatory" and "every read"
are not in it (the severity pins come from Synopsys, S-HBM-13, [vendor spec]). Fix: "HBM3: on-die ECC with real-time
error reporting [JEDEC]; two severity signals per pseudo-channel [vendor spec]".

**m14. 4.4, lines 570–572 and On screen lines 580–583.** (a) "In that HBM2 model": no HBM2 model has been mentioned in
the narration (F105: "No longer spoken in 4.2"), and the viewer is not told it is a floorplan model, not silicon. Fix:
"In one published model of HBM2, a bit costs ...". (b) The screen carries three HBM3E numbers at once, 6.3 ("at the
rails"), 6.9 ("delivered", measured) and 7.1 (model, 3.4 scope), with no statement of what separates them (host PHY,
regulator loss). Fix: label each with its scope in one line: "6.9 measured memory power per bit; 7.1 = same scope as
3.4 (adds host PHY and regulator loss) [model]".

**m15. 4.4, line 573: "the memory drew about two hundred and fifty watts" [F114].** F114: what nvidia-smi's "GPU memory
power" covers is not stated, and the paper says the reading "includes" power its model does not model. The screen
omits this. Fix (screen): "248 W 'GPU memory power' as reported by the GPU (scope not published)". Speech: "the
memory rails drew about ...", or keep and add the screen line.

**m16. 4.4, line 574: "the stack's array timings are those we saw earlier." [F18] [F19]** Only HBM2 timings are public
(S01: "no public timing table" for HBM3/3E/4); the stack under discussion is HBM3E. Fix: "an HBM2 row opens no faster
than the others we saw earlier."

**m17. Voltages, 4.2 line 523 and 4.6 On screen line 626; wire-card row "I/O voltage".** The card puts DDR5 1.1 V and
LPDDR5X 0.5 V (supply rails, VDDQ) in the same row as HBM3E "0.4 V signalling" (a swing, S-HBM-02), which F104 says
must "never [be] compared with LPDDR's supply". Then 4.6 shows "HBM4 ... VDDQ down to 0.7 V", which reads as a rise
from 0.4 V. (The HBM3E VDDQ is 1.1 V per S-HBM-14.) Fix: name the row "I/O supply (VDDQ)" and put "HBM3E 1.1 V; 0.4 V
swing" on the HBM card, or rename the row "signal swing" and give swings for all (F83 has the DDR5/LPDDR5X swings as
estimates). In 4.6 write "VDDQ 0.7–0.9 V (vendor choice), from 1.1 V in HBM3E".

**m18. 5.1 On screen, line 659: wire card "x8 lanes × 32 Gb/s; ... 36 GB/s".** x8 × 32 Gb/s ÷ 8 = 32 GB/s per
direction; the 36 GB/s is a 2:1 read/write mix over both directions (S-BX-09, beyond Facts table). A viewer applying the
video's own formula gets 32. Fix: "36 GB/s (reads and writes together, 2:1; 32 GB/s each way)". The narration "at full
load" (line 648) should also read "at its rated bandwidth": the vendor power is "typical" (S04).

**m19. 5.2, line 673: "a DRAM die roughly ten times as many." [F138] (TV)** On the fully sourced numbers the ratio is
296 ÷ 38.1 = 7.8 × (S-HBM-18, older 1z node); "about 11×" rests on an unfetched lead (S-BX-251). Fix: "a DRAM die about
eight times as many, more on newer nodes" until the lead is confirmed.

**m20. 6.1, line 725: "Behind them sits flash: hundreds of times slower to answer than DRAM ..." [F133] [F134]** F133 is
still TV (70 µs is a snippet, S-BX-213; fact-sheet header lists F133 among the remaining TV rows), but the line carries
no (TV) marker, unlike F12, F103, F138, F142. Fix: add (TV); the wording already survives a change.

**m21. 6.1 On screen, line 736: "first product samples planned for 2027 (SanDisk, as of August 2026)".** F135's
correction: first HBF samples were targeted for 2H 2026; 2027 is for *inference-product* samples (S-BX-203 headline:
"targets 2027 for inference product samples"). "First product samples" still reads as the first samples. Fix: "first
inference-product samples planned for 2027".

**m22. 6.2, line 750: "about a second for LPDDR" [F154].** The band is 0.2–1.3 s (S06: M4 Max 0.23 s, Grace 0.94,
Vera 1.25). Fix: "a fraction of a second to about a second for LPDDR".

**m23. 6.2, line 748 and On screen line 757: "Put every card on one map" against axes "GB per processor ... GB/s per
processor".** The wire cards are per attach point (Conventions, line 22–23), the map is per processor, and the CXL
point is per card. Fix: "Put every machine on one map" in speech, and label the CXL point "one add-in card".

**m24. 6.2 On screen, lines 760–761: "2–4 TB at that rate = 40–80 s".** The 4 TB figure is Marvell's Structera A, which
the same source rates at "up to 200 GB/sec" (S-BX-12), i.e. 20 s; 2 TB is Astera's controller (no bandwidth). Pairing
them with the 52 GB/s of a different, measured card is a mismatch. The measured card's own 15 s already supports "tens
of seconds" weakly (15 s). Fix: show only "756 GB at 52 GB/s measured = 15 s" and say "over ten seconds" in speech, or
give each controller its own bandwidth.

**m25. Claims with no fact-sheet row.** Line 434 "a wire this quiet has little margin for long traces or a socket",
line 473 "A half-volt wire has little margin for a connector, so LPDDR was soldered down", line 575 (see M4). These are
causal claims, not transitions. Fix: add `[estimate]` rows with the reasoning (lpddr Mechanisms), or soften to "had
little margin, the makers judged".

## Nits

- **n1. 0.1, line 43: "four memory chips".** The HBM3E item is a stack of 8–12 dies on a base die. "Four memory
  packages" is exact and costs nothing.
- **n2. 0.1 On screen, line 54: "1,229 at 9.6 ... [vendor spec]".** 1,229 GB/s is our arithmetic (F4: [model]); tag
  it so.
- **n3. 1.2, line 118: "about a kilobyte of them in a DDR5 chip".** "Them" are cells; a 1 KB page is 8,192 cells.
  Fix: "a row holds about a kilobyte, eight thousand bits, in a DDR5 chip".
- **n4. 1.3, line 148: "A DDR5 chip has thirty-two banks in eight bank groups".** x4/x8 only; x16 has 16 in 4
  (S-DDR-01). Screen: "(x4/x8)".
- **n5. 2.2 / 2.5 On screen: "[vendor spec, measured]"** for the IDT/Micron white-paper margins; F45 uses "[vendor
  white paper, measured]". Pick one.
- **n6. 2.3, line 241: "every command, address and clock wire must reach every chip".** In DDR5 each sub-channel's
  command wires reach only that half's chips (ddr Mechanisms). "reach every chip on its half" is exact.
- **n7. 2.4, lines 257–258: "at higher speed it fails first"; "one more chip, for one wire".** The source says the CKD
  is there "to manage jitter and close timing" (S-DDR-51); "fails first" is our inference, and the clock is a
  differential pair re-driven to several outputs. Fix: "at higher speed its timing runs out first"; "for the clock
  alone".
- **n8. 2.6 On screen, line 300: "on-die ECC ... invisible to the host".** DDR5 error-check-and-scrub reports counts to
  the host. "Corrections invisible to the host" is exact.
- **n9. 2.7, line 320: "eleven logic chips per module".** An RDIMM already has one (the RCD); the MRDIMM adds ten.
  "Eleven buffer chips, ten more than a standard module" if precision matters.
- **n10. 2.8, line 338: "hundreds of gigabytes".** The card says 16–256 GB per module (512 GB with stacks). "Tens to
  hundreds of gigabytes."
- **n11. 3.1, line 366: "every burst carries a checksum, ... sent again".** GDDR6 CRC is a mode-register option and the
  retry is the controller's; GDDR7 names it "Error Detection and Replay" (S-GD-09). "Each burst can carry a checksum"
  is exact.
- **n12. 3.2, line 390: "noise and reflections hurt more than loss, so the taller eye won".** Reads against line 385
  (loss is why NRZ was left). "Once the symbol rate is down, noise and reflections hurt more than the loss that
  remains" removes the tension.
- **n13. 3.4 On screen, line 439: "80 mW per DDR5 chip; 0.3 mW per LPDDR5X channel ... [vendor spec]".** Current ×
  voltage is ours: `[model on vendor spec]`.
- **n14. 4.3, line 550: "each at most one and a half times as fast".** 9.8 ÷ 6.4 = 1.53. "About one and a half times".
- **n15. 4.3, line 549 / F112: B200 "8 TB/s".** The S-HBM-23 quotes give "8 TB/s per GPU" for Blackwell Ultra and
  "192 GB HBM3E" for Blackwell; the B200's 8 TB/s is not in the recorded quote. Add it to the source note.
- **n16. 4.6, line 619: "The newest standard, HBM4".** SPHBM4 (July 2026) is newer. "The current standard, HBM4".
- **n17. 6.1 On screen, line 733: "AMD MI455X (announced, Hot Chips, August 2026)".** S-HBM-25 is a Hot Chips talk
  report, not the announcement. "(presented at Hot Chips, August 2026; announced, not shipping)".
- **n18. 6.2 On screen / F154: CXL-D "756 GB".** The same group's two papers disagree: S-BX-02 "2×DDR5 756" against
  S-XC-11 "4×DDR5 768". Record it in Conflicts and say which is used.

---------------------------------------------------------------------------------------------------------------------

## Checked and correct (no finding)

Arithmetic recomputed and found right: 8 × 6.4 ÷ 8 = 6.4 GB/s; 1,024 × 9.2/9.6/9.8 ÷ 8 = 1,178/1,229/1,254 GB/s;
1,200 ÷ 6.4 = 188 ("about two hundred"); 70.6 GB ÷ 614.4, 546, 1,792, 4,800, 8,000 GB/s → 8.7, 7.7, 25.4, 68.0, 113.3
tokens/s; 25.4 ÷ 8.7 = 2.9; 113.3 ÷ 8.7 = 13.0; 7.7 ÷ 8.7 = 0.89; KV 80 × 8 × 128 × 2 × 2 B = 320 KiB; S05 medians 83 %
(F16, 13 runs) and 80 % (Q8_0, 15 runs), 43 runs total; 295 ÷ 3,900 = 7.6 %, 410 ÷ 3,900 = 10.5 %, S02 0.92 / 0.89;
32 ms ÷ 8,192 = 3.9 µs; 8 ÷ 3.2 = 16 ÷ 6.4 = 2.5 ns; 32 × 16 ÷ 8 = 64 B; 64 × 16 ÷ 8 = 128 B; 8/64 = 12.5 %, 8/32 = 25 %,
136/128 × 80/64 = 1.328; 192 ÷ 32 = 6; 2 × 51.2 = 102.4 GB/s; 1,901 ÷ 1,201 = 1.58; 12 × 51.2 = 614.4 GB/s; 6.4 ÷ 8 = 0.8
GB/s per pin; 28 ÷ 6.4 = 4.4; 32 × 28 ÷ 8 = 112; 16 × 112 = 1,792; 28 ÷ 1.5 = 18.7 GBd, 18.7 ÷ 14 = 1.33; 16 × 2 × 3 = 96
GB; 1.1² ÷ 82 = 14.8 mW, 0.5² ÷ 88 = 2.8 mW; 72 mA × 1.1 V = 79 mW, 0.6 mA × 0.5 V = 0.3 mW; 12.2 ÷ 21.9 = 56 %; 107 ÷
21.9 = 4.9, 26 ÷ 6.5 = 4.0, 9.6 ÷ 4.6 = 2.1; 128 × 9.6 ÷ 8 = 153.6; 48 ÷ 768 = 1/16; 288 − 256 = 32; 1,024 × 1 ÷ 8 = 128;
512 × 1.066 ÷ 8 = 68; 8 TB/s ÷ 8,192 pins = 7.8 Gb/s; 1.21 + 2.24 + 0.3 = 3.75, + 0.17 = 3.92; (6.3 − 1.2) ÷ 6.3 = 81 %;
248 ÷ 700 = 35 %; 248 W ÷ (4.52 TB/s × 8) = 6.86 pJ/bit; 0.99⁸ = 92.3 %, 0.99¹² = 88.6 %; 0.16 ÷ 0.296 = 0.54; 775 ÷ 17 =
45.6 µm; 2,048 × 8 ÷ 8 = 2,048 GB/s; 27–31 W ÷ (36 GB/s × 8) = 94–108 pJ/bit; 70 µs ÷ 0.114 µs ≈ 600; 20 ÷ 576 = 0.035 s,
17 ÷ 14 = 1.2 s, 576 ÷ 20 = 29 per second; 4,096 ÷ 1,638 = 2.5 s; 6,144 ÷ 614 = 10.0 s; 756 ÷ 52 = 14.5 s; narration
recount 4,113 words in 236 cue lines (matches the table).

Quotes confirmed against the notes (full text unless stated): F1, F8 (SemiAnalysis "about 40,000 electrons"), F10,
F14, F16, F17, F22, F23, F25, F26 (both peaks "during burst operations"), F29, F30, F32, F33 (Pond "DRAM can be 50 % of
server cost"), F37 (159/103/56, 70 at 2,133), F38 (STH 6700P), F41, F42, F44, F45, F47, F50, F51 (AMD SDDC), F54
(Rambus), F55, F56, F57, F59, F60, F61 (StorageReview, STREAM Triad), F64, F65, F68, F71, F72, F74, F76, F77, F80,
F81, F84, F86, F88 (S04 table), F89, F90, F91 (Grace "up to 500 GB/s ... about 16W"), F94–F98, F101, F102, F104,
F105, F106, F108, F110–F112, F113 (S04), F114, F116–F121, F122, F123, F124, F125, F127–F131, F135 targets, F137,
F139, F140, F143, F144, F145, F149–F151, F155, F156, F158, F159, F161, F162, F165. Dates on announced, sampling and
planned items are present everywhere they are needed (Xeon 8,000 July 2026; 512 GB module September 2026; SOCAMM2
October 2025; SPHBM4 July 2026; LPDDR6 PIM August 2026; HBF August 2026; DDR6 preview November 2026).

## Three most important fixes
1. **B1:** the read-everything time is not the per-token floor (6.2, line 751); fix the sentence and the Conventions
   line, or the closing scene teaches the wrong lesson.
2. **M4 / M1:** HBM is cheaper per bit than DDR5 in the video's own chart, so "not chosen for energy" must go; and the
   MRDIMM's fast link is the host channel, not a link on the module.
3. **M2 / M3:** put the wide-I/O history in order (Wide I/O 2011, HBM 2013, Wide I/O 2 2014) and stop calling today's
   HBM package "a slab of silicon" when the example accelerator sits on silicon bridges (CoWoS-L).
