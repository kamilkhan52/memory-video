# Round 2: how the decisions and findings were applied (script draft 3, 2026-12-15)

Files changed: `docs/script.md` (draft 3, overwritten) and `docs/fact_sheet.md` (rows modified with "**Draft 3:**" notes;
F48 and F77 retired; F166–F172 added; three Conflicts entries added). Scene ids are **draft-3** ids unless marked "d2"
(d2 2.4 folded into 2.3; d2 2.5–2.8 are now 2.4–2.7).

Result: 4,145 spoken words (target 4,000–4,150), 30 scenes, 267 cue lines (d2: 236; long cues and sentences with more
than two spoken numbers were split). About 32.4 minutes at 128 wpm. No cue line is longer than 26 words.

## Decisions

- **E1 Two times.** Applied. 0.2: "the time to read the model once is the shortest time a token can take" (F6). 6.1:
  "The HBM can be read whole in about three hundredths of a second; the LPDDR takes about a second" (seconds, F146).
  6.2: "The diagonals are the time to read the whole memory once" and "If a model fills the memory, that time is also
  the floor under every token" (F6, F154). Conventions now define the two quantities separately.
- **E2 Why HBM, and its energy.** Applied in 4.4. "HBM is not chosen for energy" and the closing "paid for that in
  energy" are gone. Spoken: about seven picojoules per bit, "a third of a DDR5 server module", "close to LPDDR5X on a
  module, and above it on the package"; most energy inside the stack; "HBM is chosen because it alone puts terabytes
  per second and hundreds of gigabytes beside one processor"; "Eight to sixteen dies share each set of wires, and a
  thousand wires fit along about a centimetre of the processor's edge"; "A ring of graphics memory stopped at about one
  point eight terabytes per second and ninety-six gigabytes" (F113, F169). One deviation: E2's "a few millimetres of
  edge" is spoken as "about a centimetre", because the only edge figure in the notes is about 2 stacks per 25 mm (F116).
- **E3 MRDIMM.** Applied in 2.6: "run the DRAM chips at a speed they meet comfortably, and only the channel to the
  module's buffers at twice that speed"; "The buffers are the only load on that channel, so it can run fast, like a
  private wire" (F58).
- **E4 History order.** Applied in 4.1: Wide I/O (2011) → HBM (2013) → Wide I/O 2 (2014). The 2011 product is on screen
  as "used in one handheld console [press]", supported by the lpddr notes and S-LP-42 (F170); speech says "It saw
  little use". No fetch was needed.
- **E5 Interposer.** Applied in 4.2, defined once: "Either a whole slab under both, called an interposer, or, in today's
  largest accelerators, small silicon bridges under the wires between them" (F103, CoWoS-L sources S-HBM-31, S-HBM-25).
- **E6 GDDR7 physical layer.** Applied. "a bus five hundred and twelve bits wide" (3.1); no symbol rate in speech or on
  screen; 3.2: "fewer bits per symbol than PAM4, so it switches somewhat faster than PAM4, though far slower than two
  levels would" (F75); F77 (18.7 GBd) retired; the NRZ line has no number (F160). Atom row: "GDDR7: four channels; 32 B
  per access" (F24). Card row "512 data bits × 28 Gb/s".
- **E7 Same speed.** Applied. 1.2 ends "rows that open at about the same speed"; thesis line updated; 1.3 adds
  "Graphics memory does it about every nanosecond, with faster circuits around the array" (F21). Not linked to the 1.7×
  wafer ratio (F150 note).
- **E8 H200 power.** Applied in 4.4: "One HBM3E accelerator reports its memory power during a read-heavy test: about two
  hundred and fifty watts, a third of its power limit" and "Our model, calibrated to that measurement, puts most of the
  energy inside the stack". Screen: "≈ 81 % [model, calibrated to the measurement]" (F113, F114).
- **E9 Hook.** Applied. 0.1: "One stack of high bandwidth memory, about a dozen dies, can deliver about twelve hundred"
  (F107); the four objects are "packages". 4.3 keeps "about two hundred times" per package in 0.1 and adds "Even per
  die answering at a time, it is two hundred and fifty-six wires against eight: about fifty times" (F166, [model]).
- **E10 Viewer clarity.** Applied. Die and package defined in 0.1 (F171); DRAM in 1.1; row and bank in 1.2; channel
  moved into 1.3 before the narrowing rule; 1.1 no longer says row, bank or channel; 1.3 no longer says module. 1.3
  pacing sentence spelled out (F22). HBM2 model introduced as "a published design study of HBM2, by a GPU maker"
  (F105). 0.2 → 1.1: "Either way, bandwidth sets the pace: why not make the memory chip itself faster?". Yardstick kept
  (12-channel DDR5 socket, ~9 tokens/s) and the 16-channel MRDIMM socket (~23) named once in 2.7 (F167). 6.1 "several
  rungs"; what the LPDDR tank holds is stated as far as the Dynamo/CMX sources support (F134). On screen: every scene's
  note now lists short labels that appear in turn, with derivations and conditions moved to a "Detail" line (not
  drawn). Spoken numbers: sentences were split so that almost all carry at most two numbers; a few keep a small count
  or a comparative ("three modules", "twice", "twelve-high") beside two values.
- **E11 Structure.** Applied. The wafer-share lines moved from 4.5 to 6.2 ("And all of them share one cell and the same
  wafers"), with a five-line recap of what each wire bought and paid; 4.5 ends on "about three times the wafer". DDR6
  is an on-screen label only. 4.3 cleared (on-die ECC line cut; "Now the opening adds up." gets its own cue). d2 2.4
  (CKD) folded into the end of 2.3 (CUDIMM/CSODIMM on screen). 2.5 keeps one spoken ECC ratio ("a quarter more chips
  instead of an eighth"); "about a third" on screen. 4.6 ends "memory moves off the processor's board, to the far end
  of a serial link". The wire card is introduced aloud in 2.7; one spoken card line each for GDDR (3.3), LPDDR (3.6)
  and HBM (4.3).
- **E12 Accuracy minors.** Applied: llama.cpp tag `[measured, community benchmark]`; 8,192 tokens ≈ 2.7 GB; (TV) on the
  flash line; GDDR6 7.5 pJ/bit removed; LPDDR ECC mechanism removed ("one server sets capacity aside"); card row "I/O
  supply (VDDQ)" with each value labelled (F172); CXL "x8 lanes, 32 GB/s each way" and 36 GB/s labelled as reads and
  writes together, with capacity from the same product; HBF "first inference-product samples planned for 2027"
  (optional detail label); the 16 W vs 44 W comparison removed.
- **E13 Pronunciation.** Not a script change; left for Phase 5 (extend the SAY table in `video/tts.py` for every
  acronym and speed grade). Draft 3 already speaks fewer speed grades (most moved to the screen).

## Blocking and major findings

### Accuracy (`r2_accuracy.md`)
- **B1** (6.2 floor = model, not memory): applied via E1.
- **M1** (MRDIMM fast link is the host channel): applied via E3.
- **M2** (Wide I/O chronology): applied via E4.
- **M3** (slab of silicon vs bridges): applied via E5.
- **M4** ("not chosen for energy" contradicts the chart): applied via E2; closing line drops "energy".

### Architect (`r2_architect.md`)
- **M1** (4.4 contradicts 3.1; why HBM over GDDR): applied via E2 (F169).
- **M2** (GDDR7 physical layer unsourced): applied via E6; recorded in Conflicts.
- **M3** ("array of about the same speed"): applied via E7.
- **M4** (H200 telemetry; "our model agrees"): applied via E8; scope caveat in the detail line and F114.
- **M5** (chip vs a dozen dies): applied via E9.

### Viewer (`r2_viewer.md`)
- **V1** (unmotivated turn into Act 1): applied ("Either way, bandwidth sets the pace: why not make the memory chip
  itself faster?").
- **V2** (terms before definition): applied via E10 (die, row, bank, channel, module).
- **V3** (1.3 too dense; pacing unsaid): applied; pacing sentence spoken; bank groups on screen only.
- **V4** (which MRDIMM link is fast; why a buffer can be fast): applied via E3 ("the only load on that channel ... like a
  private wire"). The "logic process" foreshadowing was not added (length; 5.3 carries DRAM-process logic).
- **V5** (yardstick looks lowballed): applied via E10 (F167, second tick on screen).
- **V6** ("that HBM2 model"): applied (F105).
- **V7** (energy message mixed): applied via E2.
- **V8** ("every rung"; what the LPDDR tank holds): applied ("several rungs"; F134). Naming a DDR-on-DIMM tier in the rack
  was not done: no source in the notes.
- **V9** (6.2 floor): applied via E1.
- **V10** (too many numbers and long labels): applied via E10 (labels in sequence, Detail lines, split sentences).

### Narrative (`r2_narrative.md`)
- **N2-01** (seconds-to-read changes meaning): applied via E1; seconds form throughout.
- **N2-02** (ending adds facts; wafer trade buried): applied via E11 (recap and wafer lines in 6.2; DDR6 to screen; HBF,
  SRAM decode and CXL-preview labels made optional detail).
- **N2-03** ("leaves the package altogether"): applied via E11.
- **N2-04** (acronym run; three ECC ratios): applied via E11.
- **N2-05** (4.3 payoff buried): applied via E11.
- **N2-06** (1.4 overloaded; card introduced too early): applied via E11; 1.4 now ends "Start with the longest, most
  shared wires: the ones in nearly every server and PC"; "attach point" dropped from speech.

## Minor findings not applied (or applied differently)
- Accuracy m11 (laptop "memory on the package"): speech keeps "with its memory in the same package"; the screen detail
  says in-package placement and memory type are "as reported by the press".
- Architect m5 (row hammer): declined by the decisions.
- Architect m7 (heat costs refresh in HBM): not added; no HBM-specific source.
- Architect m8 (cost of the logic base die): not added; no sourced cost statement (custom HBM is HBM4E, 2027).
- Architect m4 (single-error-correcting code can miscorrect): not added (length); screen says "not reported per read".
- Viewer V14 (why 32 Gb dies refresh longer): not added; no source for the reason. The two simulation sentences were
  shortened instead.
- Viewer V23 (why GDDR7 takes more wafer): declined by E7 (no causal claim).
- Viewer V25 (does LPDDR server ECC survive a chip failure): not answered; the vendor does not describe the scheme.
- Narrative N2-07 (open on the 13× stakes): not applied (length; the 200× hook arrives within about 15 s).
- Narrative N2-11 ("it even got slightly slower"): declined; conflicts with accuracy m4 (the fast DDR5-6400 bin is
  14.4 ns, not slower than DDR4-3200's 13.75 ns).
- Narrative N2-20: see E13.
- New TV item: F112, the B200's 8 TB/s is not in the recorded S-HBM-23 quote (accuracy n15); speech says only "at the
  same bandwidth" and carries (TV).
