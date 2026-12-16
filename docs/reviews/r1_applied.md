# Round 1: how the decisions and findings were applied (script draft 2, 2026-12-15)

Files changed: `docs/script.md` (draft 2, overwritten) and `docs/fact_sheet.md` (rows modified, F69/F70/F87/F115/F132/F152
retired, F156–F165 added). Scene ids below are **draft-2** ids unless marked "d1".

Result: 4,110 spoken words (numbers written as words; target 4,000, +2.8 %), 31 scenes, 236 cue lines (d1: 261). At
128 wpm including pauses that is about 32 minutes. Scene target times sum to 31.4 minutes.

## Decisions

- **D1 Length.** Applied. The narration was cut from about 4,760 spoken words in the first rewrite to 4,110. The 128 wpm
  budget is in the header and the table. Moves: flash (d1 5.2) became two sentences in 6.1; 4.1 was cut to 94 words
  (d1: about 139 spoken, 68 %); the wafer trade became the last two lines of 4.5; every price was dropped from the
  narration (F152 retired). Act 6 is now 6.1 tiers and 6.2 map and close. The narrative cut plan was used (§3: 5.1
  trimmed, 6.3 rewritten, 1.2 one sentence for the other families, 1.3 rule in place of the GDDR split, 3.4 line 402
  cut, 3.6 hedges cut, 4.6 hedge and stick moved, 5.4 date to screen, 1.1 shortened).
- **D2 Hook and payoff.** Applied. 0.1 compares per package: one x8 DDR5-6400 chip at 6.4 GB/s `[model on vendor
  spec]` (F3) against one HBM3E stack at about 1.2 TB/s (F4): "about two hundred times". The cost half is said in the
  opening line "each choice of wire buys something by giving something else up". The payoff is in 4.3: "one DDR5 chip
  has eight data wires, one stack a thousand and twenty-four, each at most one and a half times as fast". This
  deviates from the decision's "similar or lower rate per wire", because rated HBM3E pins (9.2–9.8 Gb/s) are 1.4–1.5×
  a DDR5-6400 pin. A "lower rate" would be false. The pins are lower only in the shipping 8 TB/s accelerator (7.8 Gb/s
  per pin, still above 6.4).
- **D3 Ladder.** Applied. The end of 1.4 introduces the ladder (shared → private → thousands of short wires), with what
  each step gives up, and pulls into Act 2. 5.1 opens "That is the whole ladder. Now step past both ends …". 6.1 opens
  "every rung of the ladder".
- **D4 Latency.** Applied. The GPU-against-CPU latency sentence and screen strip were removed (F115 retired). 4.4 now
  says "Being close does not open a row any sooner either: the stack's array timings are those we saw earlier", and
  the 1.2 bars return. No GPU or CPU latency number is on screen.
- **D5 Energy.** Applied. The spoken pair is LPDDR5X on a module about 6.5 against a DDR5 x8 RDIMM about 22 pJ/bit,
  "at about the same gigabytes per channel". The screen adds 4.6 (on package) and 32.5 (x4), with capacities and the
  scope label. A light-load sentence was kept ("At a tenth of full load the gap widens, because idle power is paid
  every second"), with ×5/×4/×2 on screen. The mechanism is spoken: termination to ground against termination to the
  supply, I/O kept powered while idle, and "more than half of DDR5's twenty-two goes to the wire" (wire-related 12.2,
  against 1.4 for LPDDR on package, on screen). "Swing" is now "I/O runs on" or "VDDQ" everywhere. HBM3 keeps JEDEC's
  own "low-swing 0.4 V signalling" wording and is not compared with LPDDR. The wire-card row is "I/O voltage".
- **D6 HBM power.** Applied verbatim in 4.4. The screen reads "read benchmark at 94 % of peak; 700 W = the GPU's power
  limit (TDP)" (F114).
- **D7 Arithmetic.** Applied. Yield: 0.99⁸ = 92 %, 0.99¹² = 89 % `[model]`, "if each layer were 99 % good", with
  nothing attributed to the analyst's 87 % (F118). The HBM2 bar is 1.21 + 2.24 + 0.3 = 3.75, plus a labelled ECC
  segment of 0.17 = 3.92 (F105).
- **D8 Mechanism fixes.**
  - **Rank (2.1).** "the set of chips that answer a request together: ten chips with four data wires each fill one
    half" (F31). The screen shows 10 × x4 per half (20 on the module) or 5 × x8.
  - **2.2.** Non-target on-die termination was added (F35), and DDR5 receiver equalisation is defined (F157). The
    measured 159/103/56 mV stay, plus "Running slower buys some back: at twenty-one hundred, three modules kept about
    seventy" (F37, S03's measured table). 6,400 → 5,200 keeps its (TV) (F38).
  - **2.6 ECC (d1 2.5).** Module ECC is "long carried". The split into two 32-bit sub-channels answers the 64 B atom.
    Each half needs its own check bits (8/32 against 8/64: a quarter more chips against an eighth). On-die ECC adds 8
    per 128, motivated by weak bits in small cells. Both levels together give "about a third more bits than data"
    `[model]` (F47, F50–F52). "Two requests in flight" is kept.
  - **2.7 MRDIMM.** "run the DRAM chips at a speed they meet comfortably, and run only a short buffer link on the module
    at twice that speed" and "Both ranks work at the same time, each at sixty-four hundred"; "cannot run faster" is gone
    (F58, F60).
  - **3.1 GDDR.** The training and forwarded-clock sentences were replaced by "The transceivers at both ends spend power
    on that speed: they pre-shape each pulse and cancel the echo of the bits before" (F158) and "every burst carries a
    checksum, so a bit that still arrives wrong is caught and sent again" (F159). F69 and F70 are retired.
  - **3.2 PAM3.** The scene now says why GDDR left NRZ (28 billion symbols a second; loss and circuit speed get harder,
    F160), then why three levels and not four (1/2 against 1/3), and states that PAM3's symbol rate is a third higher
    than PAM4's (F75, F77).
  - **3.4/3.5 LPDDR.** "each channel to one package of one or more dies" (F83). The wire card shows "1 package per wire
    (one or more dies)". The ladder line says "one package each".
  - **1.1 refresh.** "Refreshing all banks at once under a full read load …" and "Refreshing a few banks at a time
    wins part of it back" (F156, S-DDR-02). The 32 Gb figure keeps (TV), worded as "with the longer refresh time
    listed". The temperature rule is spoken.
  - **5.3 PIM (d1 5.4).** "multiply-add arrays beside the banks, or a few simple processor cores per chip" (F164). The
    screen shows both kinds of unit.
  - **Missing costs.** HBM heat is a bound in 4.5 (F163). No rework once bonded is in 4.3 (F109, F161). GDDR's power is
    in 3.1 (transceivers) and its silicon in 3.3 (1.7× wafer per GB, F150); GDDR6 7.5 pJ/bit is on screen. Error
    protection is a cost on DDR5 (2.6) and on LPDDR modules (3.6).
- **D9 Viewer gaps.** Applied.
  - The 1.2 → 1.4 bridge: 1.3 "both arrays hand over a batch only every two and a half nanoseconds" (F22), and 1.4
    opens "One bank is slow, but a chip has dozens, and together they could deliver far more than its pins can carry".
  - Defined terms: bank group with its reason (1.3, F25); CXL at first use (5.1, F127); UDIMM and SODIMM (2.4, F53);
    attach point (1.4).
  - Capacity's second job is planted in 0.2 (KV cache; serving many shares each read, F162). Seconds to read it all
    once is introduced in 0.2 ("Turned around …").
- **D10 Recurring devices.** Applied, with one reduction.
  - The wire card has six rows (conventions; 1.4 screen); pJ/bit is off the card.
  - One spoken card line (2.8, DDR5). The other families fill the card silently. The decision says "at most", and the
    budget is tight.
  - Every later stick reading is compared with the socket's nine: 3.3 "nearly three times", 3.5 "nearly the whole
    server socket's nine", 4.3 "thirteen times". The reference tick is drawn on every counter. The laptop ≈ socket
    moment is explicit (3.5).
  - The HBM reading moved from d1 4.6 to 4.3.
- **D11 Act 2 order and endings.**
  - Order is now 2.1, 2.2, 2.3 RCD, 2.4 CKD (d1 2.6), 2.5 LRDIMM (d1 2.4, opening with the unbuffered data wires),
    2.6 DDR5 rebuild (d1 2.5, reframed as the answer to the 64 B atom), 2.7, 2.8.
  - The CAMM2 sentence moved to 3.6.
  - Act endings:
    - Act 0: "But why can't a memory chip run faster? The answer starts inside the cell."
    - Act 1: "Start with the longest, most shared wires."
    - Act 2: "… and energy, which the next act measures."
    - Act 3: "Both still cross a circuit board, and a board can carry only so many wires."
    - Act 4: "… memory leaves the package altogether."
    - Act 5: "No single answer wins; the machines that matter most use them all at once."
- **D12 Scope and sourcing.**
  - Azure: "the typical virtual machine never touched half of the memory it rented" (F131). 6.1 now says "much of the
    memory sits idle" (screen only).
  - The 512 GB module is "one stacked module holds five hundred and twelve gigabytes". The power claim is on screen
    only, with conditions, and two makers are credited (F64). Makers stay mixed elsewhere (e.g. 5.2 screen has a
    second maker's wafer-scale engine).
  - S-BX-123 was removed from F9, F10 and F12, and noted in the fact-sheet header and the beyond Conflicts item 7.
  - Every changed number has its row updated. (TV) markers are kept on F12, F26, F38, F54, F90, F92, F95, F103, F123,
    F138, F142 and F155; on-screen-only TV rows (F133, F139, F144) are marked in the fact sheet.

## Accuracy report (`r1_accuracy.md`)

- **B1** MRDIMM "cannot run faster": fixed with the report's wording (D8; F58).
- **B2** Yield 87 %: fixed to 92 % / 89 % `[model]` (D7; F118).
- **B3** HBM2 parts do not sum: 3.75 + ECC 0.17 = 3.92 on screen; "a little under four picojoules" spoken (D7; F105).
- **B4** PIM "not general computing": replaced; UPMEM cores and MAC units distinguished (D8; F164).
- **B5** Rank count: ten x4 per half (D8; F31).
- **M1** Azure median: fixed (D12; F131). The 5.1 claim line now says "bytes that sit idle", and "most bytes" is gone.
- **M2** Swing → VDDQ: fixed everywhere (D5; F83). The card row is "I/O voltage".
- **M3** 248 W context: fixed (D6; F114).
- **M4** GPU latency: sentence removed (D4; F115 retired).
- **M5** DDR4 price example: all prices dropped (D1; F152 retired).
- **M6** LPDDR "one chip per wire": now "one package of one or more dies" (D8; F83); the card says the same.
- **M7** 0.1 DDR5 die figure: per-package datasheet arithmetic, 6.4 GB/s; HBM "can deliver" (D2; F3, F4).
- **M8** Unequal-capacity energy pair: capacity-fair pair spoken; tag changed to "[model: datasheet currents + estimated
  host PHY, RCD, regulator]" (D5; F88).
- **M9** Forwarded clock "same path": sentence removed (D8; F70 retired, F159 new).
- **Minors**
  - Applied: m1 (F38 tag "[press, partly reported]", "one server platform"), m2, m3, m4, m5, m6 (D12), m7 (card text),
    m8, m9, m10, m11, m12, m13, m14, m15, m16, m17, m18, m19 (now "hundreds of times slower than DRAM", against the
    load latency), m20, m21 (on screen in 6.1, F165; the sentence was cut for length), m22, m23, m24 (whisker
    removed), m25 (GDDR7 brick tagged "[press, snippet]" for 32n), m26 (D12).
  - Nits applied: n1 (except that the community benchmark keeps "[measured, community benchmark]", because the scheme
    has no fitting tag; noted in F7), n2, n3, n4 (training removed), n5 (CAMM2 sentence reworded and moved), n6, n7,
    n8, n9, n10, n11.

## Architect report (`r1_architect.md`)

- **B1** GDDR7 wire count and symbol rate: **declined as blocking** per the decisions. F24 and F77 now quote S-GD-01
  and state the derivations (x32 ÷ 4 channels; 28 ÷ 1.5). Error-detection pins are not mentioned.
- **B2** Latency: applied (D4).
- **M1** Training and WCK are not GDDR's differentiators: replaced with equalising transceivers and checksum with replay
  (D8; F158, F159). Equalisation is now defined in 2.2.
- **M2** GDDR's other costs: silicon spoken in 3.3 (1.7× wafer, F150); power through "transceivers spend power" (3.1);
  GDDR6 7.5 pJ/bit on screen, labelled vendor via press. There is still no GDDR bar in the energy chart, per the S04
  SOFTEN verdict.
- **M3** Swing: applied (D5).
- **M4** Energy pair: applied (D5). Light load is in one sentence plus the screen.
- **M5** MRDIMM ranks simultaneous; costs: applied (D8). "The full gain only when both ranks have work" was added. The
  buffer latency cost is not spoken (budget), but the screen and F62 carry it.
- **M6** ECC history, reason for 25 %, on-die motivation, total: applied (D8; F50–F52).
- **M7** ODT and equalisation in 2.2: applied (D8; F35, F157).
- **M8** Refresh scope, same-bank refresh, temperature: applied (D8; F12, F156, F10). The refresh-energy clause was not
  spoken (budget).
- **M9** 248 W against a budget: applied (D6).
- **M10** Heat and rework: heat added to 4.5 (F163); rework added in 4.3 (F109, F161); "one bad layer" in place of "one
  bad die". The suggested "one bad joint" was not used, because the 0.99 illustration is per layer.
- **M11** Protection: not added as a card row (D10 caps the card at six rows). Instead, protection is spoken per
  family: DDR5 (2.6), GDDR (3.1, checksum and replay), LPDDR (3.6, capacity set aside; LPDDR6 check bits in the
  burst) and HBM (4.3, on-die ECC reported on every read; F161).
- **M12** Per-die hook: replaced by per-package (D2). "and the circuits that drive them" was added to the thesis line.
- **Minors**
  - Applied: 1, 2, 3, 4, 5, 6 (spoken as a mechanism; units on screen), 7, 8 (sentence cut; the interposer's cost is
    covered by 4.5 and the beachfront), 9 (the power claim moved to screen with conditions, D12), 10 (UDIMM/SODIMM;
    HBM3E as "the faster version of HBM3").
  - Not applied: 11 (GDDR6X restricted transitions: unverified, no source) and 12 (LPDDR's other costs: no room in the
    budget; the slower row timings are visible in the 1.2 bars).

## Viewer report (`r1_viewer.md`)

- **V1** 0.1 number contradicted: one number, 6.4 GB/s, from datasheet arithmetic (D2).
- **V3** Array slow and inside fast: bridged (D9; F22, 1.4 opener).
- **V4** Why the atom matters: "atoms stay small because bigger ones would move bytes nobody asked for" plus the
  narrowing rule. The rule pays off in 2.6 and 4.3. The GDDR generations are on screen.
- **V12** "DRAM cannot run faster": fixed (D8). The baseline of the measured gain is named ("Against the fastest
  standard modules, at eight thousand").
- **V15** Why leave NRZ: added (D8; F160).
- **V16** Energy gap unexplained: the mechanism is spoken, and the wire-related share is on screen (D5).
- **V21** Why use HBM: "So HBM is not chosen for energy or for a quick first byte; it is chosen because nothing else puts
  terabytes per second beside one chip." The on-die path cost is spoken ("some ten millimetres of thin wire inside the
  stack"). Latency is no longer blamed on the memory (D4).
- **V28** Conversations appear from nowhere: planted in 0.2 (D9; F162) and paid off in 6.1 (F148).
- **V32** Cost per GB and GDDR energy for every family: **partly applied**. No $/GB, because D1 drops prices and the
  S06 price part is unverified. Relative silicon cost is given as wafer per GB (HBM 3×, GDDR7 1.7×), and GDDR6 device
  energy is on screen. No public GDDR7 figure exists, and the screen says so.
- **Minors applied:** V2, V5, V6, V7 (bank now defined before use in 1.2; 1.1 says "banks it covers"), V9, V10, V11,
  V13, V17, V18 (status on screen), V19, V20, V22, V23, V25 (PIM job verdict), V26, V27, V30.
- **Minors not applied:** V8 (no source for an ordinary die's gap; the line says "could deliver"), V31 (the GDDR7 1.7×
  reason is not sourced beyond "reported"; no price line), and V33 (screen density, which belongs to the visual round).
- **Nits:** V14 (the power claim moved off the narration), V24 and V29 were applied. V34 is for the storyboard.

## Narrative report (`r1_narrative.md`)

- **N1** Runtime: applied (D1). Budget at 128 wpm effective; 4,110 words.
- **N2** Ladder said aloud: applied (D3).
- **N3** Opening puzzle answered: in 4.3 (D2). The opening has the cost half, and the close returns to the four chips.
- **N4** Stick comparisons: applied (D10).
- **N5** Conversations planted early: in 0.2 (D9; the decision allowed 0.2 or 2.8, and the narrative suggested 3.3).
- **N6** Wire card earning its place: card cut to six rows. One spoken ledger line (2.8). 6.2 opens "Put every card on
  one map". The other per-family ledger lines were not added (D10 "at most", and the length budget).
- **N7** Act endings pull: applied to all six acts (D11).
- **N8** Act 2 order, CAMM2 move and 2.5 reframe: applied (D11).
- **N9** Act 5 catalogue and 5.1 overload: 5.1 trimmed, with OMI and the turnaround simulation on screen only. Flash was
  folded into 6.1 (D1). Act 5 is CXL, SRAM, PIM. The 5.1 cloud reason is a callback to 2.1.
- **N10** Ending: 6.2 rewritten along the suggested lines; the list is shortened, and DDR6 is "so far a preview".
- **N11** 1.3 overload and the atom as a rule: applied. The GDDR split is on screen only.
- **Minors**
  - Applied: N12 (a–d), N13 ("The price is" varied: "In exchange", "paying with", "Its price"), N14, N15, N16 (the
    PAM3 receiver-threshold cost was dropped, being unsourced), N17, N18, N19, N20 (partly: CKD "one more chip, for
    one wire"; PAM3's cost is its faster symbols; 3DS and HBM4 base-die costs are unsourced and not added), N21, N22
    (moot: prices dropped), N23, N24 (every narration line is now under 35 words; most long lines were split or cut),
    N25 (moot: latency removed; the row-timing point gets its own line).
  - Nits applied: N26 (numbers written as words in the narration), N27, N28, N29 (moot: the callback is in 5.1).

## TV corrections applied (2026-12-15)

Source: `docs/reviews/tv_check_2026-12-15.md` (its "Summary of edits" table). Rows are draft-2 rows, found by content.
Narration +3 words (4,110 → 4,113; 2.2 +2, 4.2 +4, 5.3 −3); the word-count table in the script is updated. New sources:
S-DDR-50 to S-DDR-53, S-HBM-40, S-HBM-41, S-XC-38, S-XC-39; upgraded to full text: S-XC-29, S-XC-32, S-XC-33, S-LP-28,
S-BX-117.

- **F4 (0.1 hook, HBM3E ≈ 1.2 TB/s per stack):** sources upgraded to Samsung's page (1,180 GB/s at 9.2 Gb/s, S-HBM-40) and
  SK hynix's release (9.6 Gb/s, S-HBM-41; 1,229 GB/s [model]) plus GUC (S-XC-05); tag [vendor spec]; screen adds the two
  examples; source line names both makers. Only the 9.8 Gb/s upper end stays secondary.
- **F12 (UNCONFIRMED):** (TV) kept; 11 % stays [sim]; screen labels 410 ns "simulator preset, JEDEC value as encoded";
  row note says no datasheet, Ramulator preset only. DDR4 350 vs 550 ns conflict resolved in fact-sheet Conflicts and
  ddr Conflicts 8 (new S-DDR-53).
- **F26 (CONFIRMED):** (TV) removed in 1.4 and 5.3; row cleared.
- **F38 (CONFIRMED, wording corrected):** (TV) removed; speech "one runs" → "one is qualified at"; screen names Xeon 6
  6700P, "qualified at 6,400 MT/s with one module per channel, 5,200 with two (8,000 with one on select models, announced
  July 2026) [press]"; new S-DDR-50 (Intel 6788P page); S-DDR-25 quotes re-read.
- **F54 (CONFIRMED):** (TV) removed; tag [vendor spec] (Rambus, new S-DDR-51, S-DDR-52); screen "standard on client
  modules at 6,400 MT/s and above"; standard numbers still hidden.
- **F90 / F92 (CONFIRMED, scope corrected):** (TV) removed from both; screen "up to 546 GB/s (16-core M4 Max; the 14-core
  version 410 GB/s)" [vendor spec]; new S-XC-38 (Apple tech specs); S-XC-32 and S-LP-28 now full text.
- **Phone (S-XC-33, CORRECTED):** LPDDR5X-10600 (5300 MHz), not 10667, in the crosscut systems table; S-XC-33 full text.
  Not in the script or the fact sheet.
- **F95 / F96 (CONFIRMED as worded):** (TV) removed from the SOCAMM2 line, which claims no publication; row says never
  say "published" (publication still unconfirmed). F96 noted as full-text confirmed.
- **F103 (partly UNCONFIRMED):** (TV) kept; "wires micrometres wide and millimetres long" → "wires far finer than a
  circuit board's, only millimetres long"; screen drops "≈ 55 µm pitch, lines ≈ 2 µm" and "drawn to scale", shows
  "microbumps tens of µm apart [press]" and the Rambus "far more than a circuit board can carry" line; sources S-HBM-16,
  S-HBM-34 (Fujitsu S-HBM-35 marked gone).
- **F114 (CONFIRMED, scope CORRECTED):** "excludes the GPU PHY" removed (fact-sheet note and crosscut E12), replaced by
  "scope of nvidia-smi 'GPU memory power' not stated (may include rails beyond the DRAM stacks)"; screen "measured,
  read-heavy test … (average of 3 GPUs)", 700 W = "maximum TDP (configurable)"; new S-XC-39 (NVIDIA H200 page).
- **F123 (CONFIRMED):** (TV) removed; screen drops "reported reach up to 20 mm [press, snippet]", adds "longer channel";
  S-HBM-05 not cited.
- **F135 (CORRECTED):** screen "first product samples planned for 2027 (SanDisk, as of August 2026)"; row explains
  that die samples were targeted for late 2026.
- **F138 (UNCONFIRMED):** (TV) kept; narration unchanged ("roughly ten times"); screen drops 431 Mb/mm² and shows
  "DRAM die 0.296 Gb/mm² on an older (1z) node, newer nodes denser [analyst estimate]; roughly 8–11× [estimate]";
  source line SemiAnalysis (S-HBM-18) instead of TechInsights.
- **F139 (CONFIRMED):** row cleared (on screen only).
- **F142 (UNCONFIRMED 4 Gb / 8 Gb):** (TV) kept; speech softened to "half of its dies gave up memory for compute"
  (full text: IEEE Spectrum and TechInsights, bottom four of eight dies replaced; Tom's Hardware 2026, banks cut for the
  logic); screen drops "4 Gb where 8 Gb stood" and "half the cells"; S-BX-117 now full text.
- **F144 (CONFIRMED [press]):** tag [JEDEC via press, snippet] → [press] (TrendForce, ServeTheHome, August 2026);
  screen "first JEDEC LPDDR6 PIM specification: nearing finalization (August 2026) [press]".
- **F152 (retired):** note that the price facts were confirmed; S-XC-29 now full text.
- **F155 (CONFIRMED):** (TV) removed; "like LPDDR" kept because it is sourced through F84 (S-LP-06 "VSS terminated"),
  now cited on the line as [F84].

Remaining (TV) markers in the narration: 4 (F12, F103, F138, F142). Fact-sheet rows still TV: F12, F103, F133, F138,
F142 (F133 was not on the TV-check list).
