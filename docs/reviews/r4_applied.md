# Round 4: how the decisions and findings were applied (script draft 5, 2026-12-16)

Draft 5: **4,093 narration words, 254 cues, about 32.0 min at 128 wpm** (budget 4,000–4,100; draft 4 had 4,146 words,
267 cues). Scene targets reset from the word counts; they sum to 31:55. Longest cue 26 words. New fact rows F175–F180;
89 existing rows carry a "**Draft 5:**" note; no row retired. All six TV rows cleared; the script has no `(TV)` marker. The fact
sheet's Conflicts section has a new "Round 4" block. Counter: narration lines only, `[Fn]` and `(TV)` removed,
whitespace-separated (the same counter gives 4,146 / 267 for draft 4).

## Decisions (`r4_decisions.md`)

| Id | How it was applied |
|---|---|
| G1 | 4.3: "Each die that answers drives two hundred and fifty-six wires to a DDR5 chip's eight: forty to fifty times the bandwidth while it answers." and "Shared over all twelve dies, it is still about fifteen times." Screen: "per answering die: 256 wires vs 8 ≈ 39–49×"; "per die of a 12-high stack ≈ 13–16× [model]". The 0.1 payoff label reads "128× the wires × 1.44–1.53× the rate ≈ 184–196×", and the speech says "at most about one and a half times" (accuracy A13, A14). F166 and F4 updated. The draft-4 "Counted die for die" line is gone. |
| G2 | 4.6: "The standard set eight gigabits per second on each, two terabytes per second per stack; shipping parts already run faster." Screen adds "shipping parts, 2026: 2.4–3.3 TB/s per stack [vendor spec; press]". All three quotes were checked in the hbm notes (full text): S-HBM-08 ("over 11 Gb/s ... greater than 2.8 TB/s"), S-HBM-09 ("steady 11.7 Gbps", "maximum of 3.3 TB/s") and S-HBM-24 (shipping 19.2 TB/s at 9.375 Gb/s over 8 stacks = 2.4 TB/s). F121 updated; new Conflicts entry. |
| G3 | 3.4: "A DDR5 server module: about twenty-two, about half of it on its wires and the chips that serve them." and "Moving a bit from the array to the pins costs about the same in both; much of the rest is idle power." The inset label is "array to pins, per bit (core rail)". 4.4: "That is roughly a third of our DDR5 figure, and no lower than LPDDR5X." The chart footnote is "DDR5, LPDDR5X: datasheet worst case; HBM3E: measured, scope not published". The HBM3E-vs-HBM2 clause: "About seven picojoules per bit, counted like the bars before: whole stacks, measured at a higher rate, where the study modelled a bare stack." (2 Gb/s vs about 6.25 Gb/s per pin, in the detail line). F88, F113, F174 updated. |
| G4 | 3.4: "Put LPDDR5X on a module with as much memory per channel, and our model gives about six and a half." The decision said "of the same capacity"; S04's capacity match is per channel (16 GB per x16 channel against 16 GB per 32-bit sub-channel; the modules differ in total), so the wording says "per channel". The on-package bar is narrated: "In the processor's package, with less memory, under five." Phone line: "That is why phones, whose memory waits most of the time, use it." This is [estimate] from the lpddr notes ("Deep idle is where phones live"), new F177. |
| G5 | 1.3: "Once a row is open, its sense amplifiers hold all of it." The next line is "Each read takes a batch of bits per pin from that open row, a prefetch, ..." The decision's sentence is split across these two cues to save words. Banks: "while one bank opens a row, others serve reads". The screen shows the open row lit in the sense-amplifier strip, with batches peeling off. New F175 (beyond Mechanisms PIM 1: "Each activated bank's sense amplifiers hold a whole row"). |
| G6 | 1.3: "In DDR5, four eight-wire chips share one set of commands: a thirty-two-wire channel." and "A server module carries two, so DDR5 calls each a sub-channel and the pair a channel." 2.1 keeps "one channel of two sub-channels"; the screen shows both words with wire counts ("DDR channel = 64 data + 16 check wires"; "= 2 sub-channels of 32 + 8"). Act 2 labels say "DDR channel". The separate general definition cue ("A channel is one set of command wires and the data wires they control") was cut for the budget. The G6 line carries the definition, and the screen keeps the general label. Conventions updated. |
| G7 | 2.1 sets the yardstick: "A common server socket drives twelve such channels, rated at about six hundred gigabytes per second." and "On our job, that allows at most about nine tokens per second: keep that number." 2.2: "Sharing buys capacity, and the bill is speed: on our job, nine tokens per second become about seven." This is new F176 (12 × 64 × 5.2 ÷ 8 = 499 GB/s; ÷ 70.6 = 7.1 [model]). Caveat in the detail line and Conflicts: 5,200 MT/s is the 6700P's two-module rate applied to the twelve-channel socket, whose own two-module rate is not in the notes. 2.6: "On our job, sixteen channels of them would allow about twenty-three tokens per second, against nine." (F167). 2.7 drops the three yardstick lines and is now 3DS → wire card → what the shared wire pays → pull into GDDR. Conventions updated. |
| G8 | The DDR6 line and card moved to 3.4 after the termination sentence: "DDR6, previewed in late 2026, borrows that ground-terminated wire." 6.2 diagonals: "The diagonals, like the rack's two tanks, show how often each byte can be touched." and "Seconds for a server socket, and over ten for one CXL card: room for bytes that sit idle." S06 / F154 has one measured card at 15 s, so "over ten" holds. The 6.2 floor sentence is cut. The 0.2 floor sentence is cut too, because no other line used "floor"; the "floor" convention is retired. Close: "Two hundred times the bandwidth, from the same kind of cell: what you choose is the wire." The on-screen title is kept. A15: "A low-voltage wire bought energy". |
| G9 | 5.1 now runs problem first: "That steps past the long-wire end of the ladder." → idle rented memory ("In one large cloud, the typical virtual machine never touched half the memory it rented.") → "Idle bytes need room, not a fast path, and pins run out first." → "Recall: a DDR channel needs over a hundred and sixty pins." (N20) → serial lane → CXL → latency. Latency clause: "Only a few tens of those are the DRAM; the rest is the processor's caches, on-chip network and controller." This is new F178: S01 tRCD + CL = 32–48 ns [model]; the split follows the crosscut mechanism note [estimate]. Energy: "Energy per bit rises too, around a hundred picojoules: a controller, and a lot of DRAM waiting behind a narrow link." Job: "On our job, one module would allow about one token every two seconds: a place for bytes that wait, not for the model." This is new F179 (70.6 ÷ 32–36 GB/s = 2.0–2.2 s). Turnaround (viewer m16): Acts 1–2 do not show the DDR bus turning around, so per the decision it stays on screen. The serial-pairs animation is captioned "while a DDR bus pauses to turn around", and the spoken "runs both ways at once" cue was cut for the budget. |
| G10 | See the minor and nit lists below. |
| G11 | All six TV results are folded in. F12: 410 ns [vendor spec] (S-DDR-54, S-DDR-55); the screen label is "410 ns [vendor spec]"; the 32 Gb line stays off the narration. F103: screen "interposer wiring 1–4 µm line/space [paper] vs board traces ≥ 90 µm [vendor spec]" (S-HBM-44, S-HBM-45), never "CoWoS wiring". F112: 8 TB/s drawn for both cases [vendor spec ÷ GPUs] (S-HBM-42, S-HBM-43); 192 GB is labelled "of stacks". F133: 75 µs [vendor spec] (S-BX-252), ≈ 660×. F138: "about ten times" (7.8× on 1z, 11.7× on D1b; S-BX-253). F142: "4 Gb each instead of 8" is back on screen (S-BX-108, upgraded to full text); speech unchanged. Every `(TV)` marker is removed. The TV list and header of the fact sheet are updated: no row is TV. |

## Majors by report

| Report, id | How applied |
|---|---|
| Accuracy A1 (HBM4 8 Gb/s as a ceiling) | G2. |
| Architect A1 (per-die ratio basis) | G1. |
| Viewer M1 (channel vs sub-channel) | G6. |
| Viewer M2 (14 ns row vs 2.5 ns batches) | G5. |
| Viewer M3 (LPDDR energy on a module; on-package bar silent) | G4. |
| Narrative N1 (job silent through Act 2) | G7. |
| Narrative N2 (overloaded ending) | G8. |

## Minor findings and nits

Applied:
- **Accuracy:**
  - A2, A3 (G3); A4 (G1); A5 ("a dozen dies on a base die"); A6 ("Refresh commands pause the whole die", merged with the F11 cue).
  - A7 ("about eight thousand cells that open together"); A8 ("twice a sixty-four-hundred module"; the 1.6× against DDR5-8000 is in the detail line); A9 ("ten to forty chips").
  - A10 (screen "select models: 8,000 MT/s at 1 module per channel since August 2026"); A11 (eye label "both at 2,400 MT/s", and "fastest stable" on its own line); A12 (3.3 strip "(same report: HBM 4×)"; 4.5 label "(one report: 4×)").
  - Nits A13–A18 and A20–A25:
    - A13 and A14: screen 1.44–1.53×; 39–49×.
    - A15: GDDR7 card "distance = estimate".
    - A16: card "2 ranks per wire (4 with 2 modules, at a lower rate)".
    - A17: "does not destroy the bit".
    - A18: "most of the data".
    - A20: hook label [model]; closing bars tagged.
    - A21: "check bits per data bit".
    - A22: moot, the 768/720 line is cut.
    - A23: "a whole GPU's stacks measured".
    - A24: "(against DDR5-4800)".
    - A25: Seoul Economic Daily credited first in the 4.5 source line.
  - A19 is moot: the 1.2 phone/stacked row line was cut for the budget.
- **Architect:**
  - A2, A3 (G3); A4 ("to keep whole-chip protection, each sub-channel needs its own"; screen "9-chip modules: 12.5 %, weaker correction").
  - A5 ("dies are tested first, but one bad bond..."; "If each bonding step..."; screen "if each bond were 99 % good").
  - A6 (as A8); A7 (G9); A8 ("A read from a small on-chip SRAM...").
  - A9 is on screen only, the decision's allowed alternative. The measurements include desktop parts, so "Measured laptops" would be inaccurate. The strip reads "processors with memory in the package: about 80 %", with "one measured server: ≈ 60 % of its rated bandwidth" (S-DDR-28: "59% of the 2,048GB/s"; F7).
  - A10 only as the LPDDR card label "1 package per channel (up to 2 ranks in it)" (S-LP-20).
  - A11 (as A7); A12 ("each read fetches"); A13 ("can afford to signal"); A14 (3.6 close: "Shared or private, every wire so far crosses a board or a package substrate, and those carry only so many."); A15 ("A low-voltage wire"); A16 ("together, in bursts").
- **Viewer:**
  - m3: "sixty-four hundred million transfers per second" is said once in 2.2; "MT/s" sits beside every bare rate on screen in Act 2, and the screen defines it.
  - m4: load defined: 2.1 "every chip on those wires is a load"; 2.2 "Each load hangs off the line as a short branch, a stub".
  - m5: "their clock, the fastest wire reaching every chip" [estimate]. The decision suggested "toggles fastest and reaches every chip". The wording is narrowed because data wires at the same rate can switch as fast; the clock is the fastest of the wires that reach every chip (F53).
  - m6 and N16: the CKD is one cue; "The second fix is for the data wires".
  - m7: 2.7 "The shared wire pays in speed, in pins, over a hundred and sixty per channel, and in energy" (no unsourced pin total).
  - m9 and N6: G10 wording.
  - m10: "though the report gives no breakdown".
  - m11 and N10: 768/720 cut from speech; merged verdict "three times a server module, with module-sized capacity, and replaceable again". The set-aside bar and the LPDDR6 burst stay as an optional silent strip.
  - m13: "thirty-two narrow channels"; card "dies per wire: 2–4 (8- to 16-high; ranks take turns)".
  - m14 (G3); m16 (G9, screen); m17 (G9).
  - m1 note allowed by the decisions: "per die: see Act 4" under the 0.1 stack bar.
  - Nits: n2 ("is a load" replaces "has a price"), n3 ("kept falling back"), n4 (screen "two symbols: 9 states carry 3 bits"), n6 (shorter per-bank label), n7 ("fourteen terabytes per second"), n8 (G8).
- **Narrative:**
  - N3: 1.1 signpost "its bit is a tiny charge, and that causes two problems". The 32 Gb / 11 % and per-bank lines are cut from speech and stay on screen. 1.2 opens "The second problem is reading it".
  - N5: 2.7 ends "A graphics card needs bandwidth far more than capacity: what if each wire had just one chip?" [framing].
  - N11: 4.4 opens "Short wires are cheap to drive; is HBM the frugal choice?"
  - N12: "On the wire card: one stack, ...".
  - N14: die definition merged into the cell line.
  - N15: floor sentence cut.
  - N17: "Stacking has a price; HBM will show it in full."
  - N18: "The private wire pays in capacity"; "The shared wire pays in ...".
  - N20: "Recall: a DDR channel needs over a hundred and sixty pins."

Applied only on screen, or declined, with reason:
- **Viewer m2 (why smaller atoms):** declined, neutral wording kept, per the decision's condition. The notes hold only our own mechanism statement ("64 bytes per access — too coarse for a GPU", [estimate]), not a source on what graphics or AI processors fetch.
- **Viewer m8 (GDDR7 "thirty-two data wires at 28 each"):** not applied. The decision makes it conditional on F-rows supporting 32 DQ at 28 Gb/s each. F71/S-GD-01 give a 32-bit (x32) device, but the physical pin layout per GDDR7 channel is not public (Conflicts, rounds 2–3), so "per data wire" is not supported. F1's "for every bit of bus width" stays; "per pin" is never used.
- **Viewer m12 (SOCAMM2's cost):** on screen only. A spoken clause was drafted ("its top rate holds only where the board allows, and each channel still ends at one package"; S-LP-12 full text, lpddr Mechanisms) and cut for the word budget. The screen carries "up to 9.6 Gb/s 'where platform signal integrity allows'" and "1 package per channel, up to 2 ranks in it". The only price statement for SOCAMM2 in the notes (S-LP-48) is a search snippet and is not used.
- **Viewer m15 (why not ring an accelerator with LPDDR):** on screen only, for the word budget. The spoken line was drafted and cut. New F180 is an optional silent label: "LPDDR5X at 8 TB/s: ≈ 420 x16 channels [model]" beside "largest LPDDR processor here: 64 [vendor spec]".
- **Viewer n1 (expand "DDR"):** not applied. It is a nit outside the decision's list, and the word budget is at its limit.
- **Viewer n5 (HBM card VDDQ order):** no change. The card already leads with "I/O drive 0.4 V" and puts VDDQ 1.1 V in brackets.
- **Declined in the decisions:** narrative N4 and N19; viewer m1 (spoken), m18; architect A10 clocking, training and row hammer.

## Cuts made for the word budget (beyond the decisions' own cuts)

These cuts paid for the round-4 additions. Each fact stays on screen or in the detail line.
- **Act 0 (0.2):** the KV-cache lines are merged into two cues.
- **Act 1:**
  - 1.1: the refresh pause and 8 % lines are merged.
  - 1.2: "Phone and stacked memories open rows in (much) the same range" is cut.
  - 1.3: the general channel definition cue is cut; the GDDR pair is merged, and "at a cost in silicon" is no longer spoken there; the atom line is shortened.
  - 1.4: "in nearly every server and PC" is cut.
- **Act 2:**
  - 2.2: the two on-die termination cues are merged; the "Running slower buys some back" line is cut (70 mV at 2,133 MT/s stays on screen).
  - 2.5: the whole-chip rebuild line is cut (the dark-chip animation stays).
  - 2.6: the exchange lines are merged; the measured-server line is shortened.
- **Act 3:**
  - 3.2: the GDDR6X clause is cut.
  - 3.4: "one package per channel" is removed from the opening line.
  - 3.5: the laptop job line is shortened.
  - 3.6: "Shared wires bought capacity; private wires bought speed or thrift" is folded into the closing line.
- **Act 4:**
  - 4.3: "Once bonded, a stack cannot be swapped" is cut; the 192/288 GB lines are merged; "thirteen times the server socket" is cut (tick only).
  - 4.4: the 250 W line is shortened ("a third of its power limit" on the gauge only).
- **Act 5:**
  - 5.1: "runs both ways at once" and "The link is not the slow part ... 25 ns" are cut (screen only); the CXL controller lines are merged.
  - 5.3: "like the die from earlier" is cut.

## Fact sheet

- **New rows:**
  - F175 (open row; [vendor spec], mechanism [estimate]).
  - F176 (2.2: 9 → 7 tokens/s; [model]).
  - F177 (phones wait most of the time; [estimate]).
  - F178 (DRAM part of the 114 ns load ≈ 32–48 ns; [model], split [estimate]).
  - F179 (CXL module ≈ 2 s per token; [model]).
  - F180 (LPDDR5X at 8 TB/s ≈ 420 channels; [model], screen only).
- **Changed rows (TV cleared, with tag, source and claim updated):** F12, F103, F112, F133, F138, F142.
- **Changed rows (claim and note):** F121 (G2), F166 (G1), F6, F14, F66, F88, F113, F154, F155.
- **"Draft 5" notes on the other changed rows:** F1, F4, F7, F8, F11, F13, F18, F20–F27, F30, F33–F35, F37, F38, F40, F43, F45, F51–F54, F56, F60–F63, F65, F74–F76, F81, F83, F92, F95–F98, F104, F106, F107, F109–F111, F114, F118, F120, F124–F127, F129–F131, F136, F137, F141, F145, F150, F156, F161, F162, F167–F169, F171, F173, F174.
- **Header:** draft 5, rows F175–F180, the list of rows that left the narration, and the TV paragraph (no row is TV).
- **Conflicts:** a new "Round 4" block covers the HBM4 rate, B200 192 vs 180–186 GB, DRAM density by node, the two-module rate applied to the yardstick socket, and the two per-die bases.

## Sources added (from `tv_check_2026-12-16.md`; quotes, URLs, access date 2026-12-16)

- **`ddr.md`:**
  - S-DDR-54 (Advantech DDR5 SODIMM data sheet: tRFC by density, SPD 410 ns).
  - S-DDR-55 (SK hynix 16 Gb DDR5 data sheet: 295 ns).
  - The S-DDR-49 lead is marked superseded.
- **`hbm.md`:**
  - S-HBM-42 (NVIDIA DGX B200 page).
  - S-HBM-43 (NVIDIA GB200 NVL72 page).
  - S-HBM-44 (Zoschke et al., ECTC 2024, Fraunhofer Publica copy).
  - S-HBM-45 (JLCPCB PCB capabilities).
- **`beyond.md`:**
  - S-BX-108 upgraded to full text (Tom's Hardware 2021-02-17, 4 Gb vs 8 Gb).
  - S-BX-252 (Seagate Nytro 5550/5350 data sheet, 75 µs).
  - S-BX-253 (TechInsights D1b LPDDR5X public summary, 446.67 Mb/mm²).
  - S-BX-254 (TechInsights DDR5 density blog, for scale).

## Word count

Draft 5 has **4,093 words in 254 cues, about 32.0 min at 128 wpm**. The per-scene and per-act tables are at the end of
`docs/script.md`. By act: Act 0, 280 words; Act 1, 551; Act 2, 872; Act 3, 800; Act 4, 873; Act 5, 398; Act 6, 319.
The net change from draft 4 is −53 words. It lands at the top of the 4,000–4,100 band, not at the suggested ~4,060,
because the decisions added about 230 words (open row, channel naming, the job inside Act 2, the problem-first CXL
entry with its latency split and job reading, the two per-die bases, the energy and phone lines). The acronym-heavy
scenes (3.2, 3.4, 3.6, 6.1, 6.2) should be timed from audio first. If audio runs long, the next cuts are:
- 4.4 "Nor does an HBM2 row open any sooner" (−8);
- 3.1 the checksum line (−17, on screen);
- the 4.4 opening question (−10).
