# Storyboard: Same cell, different wires

Status: **skeleton** (2026-12-16, written while script review round 4 ran). The scene table is filled from the script
once it passes its review loop; the per-scene "On screen" lists in `docs/script.md` are the detailed shot lists, and
this file adds what the build needs: scene file, family colour, recurring components, motion beats, checks.

## Look
- Canvas 1920×1080, light background `#FBFBF8`; headlines Source Serif 4, body IBM Plex Sans, numbers in diagrams
  IBM Plex Mono (`lib/video.css`).
- **Minimum text 30 px** everywhere, source lines (`.src`) and provenance pills (`.tag`) included. At most about 20
  readable words on screen at once; labels replace one another.
- Provenance pill on every number: `[JEDEC]`, `[vendor spec]`, `[paper]`, `[press]`, `[sim]`, `[model]`,
  `[estimate]` (CSS classes `.tag.vendor/.model/.sim/.measured/.est`). Speech rounds, the screen shows the exact value.
- No vendor logos, photos or product renders: every package, die, module and board is our own flat drawing.
- Something meaningful moves every 3–4 s (a wire lights, a bar grows, a label resolves); no decorative motion.

## Palette: one colour per memory family (CSS variables in `lib/video.css`)

| Family | Variable | Colour | Used for |
|---|---|---|---|
| The cell and array (common to all) | `--cell` | `#14213D` ink | cells, bitlines, sense amps, the "same cell" motif |
| DDR on modules (UDIMM, RDIMM, LRDIMM, MRDIMM, CAMM2) | `--ddr` | `#2A78D6` blue | DDR chips, module bus, RCD/data buffers outlined in blue |
| LPDDR (on package, LPCAMM2, SOCAMM2) | `--lp` | `#1F8A84` teal | LPDDR packages, modules, energy bars |
| GDDR | `--gddr` | `#EB6834` orange | GDDR packages, PAM3 eye |
| HBM | `--hbmc` | `#A23B8C` magenta | stacks, TSVs, base die, interposer traces |
| CXL memory and the flash tier | `--cxl` | `#E9A23B` amber | serial lanes, CXL controller, flash |
| On-chip SRAM and PIM | `--sram` | `#6250D6` violet | SRAM blocks, compute-in-memory units |
| Reference / neutral | `--grey` | `#8a8a84` | the DDR5 reference tick, axes, the grey HBM base die (holds no cells) |

Rules: the colour follows the family, not the act (a DDR5 bar is blue in Act 6 too); buffers and controllers take
their family's colour as an outline with a white fill; red (`--red`) only for losses (turnaround gaps, refresh time,
reflections).

## Recurring components (build once in `lib/parts.js`, reuse in every scene)
1. **Package drawings** (top and cut-away): x8 DDR5 chip (one die), LPDDR5X package (several dies), GDDR7 package
   (one die, BGA balls), HBM3E stack (8–12 core dies on a grey base die, TSV columns), on a shared scale bar where the
   scene compares sizes.
2. **Die → bank → array zoom** (Act 1): cell (1T1C), bitline, sense amplifier row, row buffer; the same drawing is
   reused when 0.1 "zooms into every die".
3. **The wire** (signal motif): a horizontal trace with moving bits (dots); variants: shared multi-drop bus with stubs,
   point-to-point, short interposer trace, serial lane (packets). Reflections drawn as a red returning ripple.
4. **The wire card** (from 2.7): a six-row card, DDR5 module row always visible as the reference; rows: wires × rate;
   chips per wire; distance; I/O supply (VDDQ, rail named); GB/s and GB per module/chip/stack; serviceable. New
   column per family slides in from the right in the family colour; the spoken verdict is a one-word badge (e.g.
   "4× the GB/s per wire, ⅛ the GB").
5. **The measuring stick** (from 0.2): the 70 GB model block swept once per token; a counter "tokens per second, at
   most" with the 12-channel DDR5 socket reference tick (≈ 9) on every later counter.
6. **The ladder** (end of 1.4, reprised in 6.1): vertical rungs ordered by wire length/sharing: DDR on DIMMs → GDDR /
   LPDDR → HBM; Act 5 extends it past both ends (CXL below, SRAM above).
7. **The map** (6.2): capacity (GB) against bandwidth (GB/s), log axes in real units, diagonals = "seconds to read all
   of it once" labelled in seconds.

## Act title cards and production notes (added 2026-12-16 after script round 6)
- **Act title cards** (viewer r6 m19): before each act's first scene, a silent 2.5 s card clip in the act's lead
  colour (`scenes/act1.html` … `act6.html`, `window.DUR = 2.5`, listed in `scenes.txt` before the act's first scene;
  render.py handles scenes without narration): "Act 1 · Inside the die", "Act 2 · The shared wire: DDR and the DIMM",
  "Act 3 · The private wire: GDDR and LPDDR", "Act 4 · Thousands of short wires: HBM", "Act 5 · Past both ends of the
  ladder", "Act 6 · All the wires in one machine" (≈ 15 s in all). Scenes 0.1 and 2.7 refer to acts on screen; the
  cards make that meaningful.
- **Energy dips to watch in the draft render** (narrative r6 m3): 2.3–2.5 (module mechanics); make the rate dial tick
  up on the RCD line and the eye reopen on the LRDIMM line. 4.3 (densest scene): the stack must build visibly with every
  cue.
- **Timing first** (narrative r6 m13): synthesize 3.4, 3.6, 4.3, 6.1 first once the script passes; the TTS rate is 132
  wpm including pauses (calibrated 2026-12-16 on 1.1, 1.2, 1.4, 4.2, 4.6).
- **Round 7 production notes** (narrative r7 m2, m7, n3, n4): 3.4 runs about 2 min: give it a visual reset halfway
  (the energy bars replace the termination drawing on a clean frame; the scene may be built as two HTML files sharing
  one narration if that is easier). Every silent screen item (2.3 CKD vignette, 3.6 protection strip, 4.4 item 8) gets
  an explicit 3–4 s hold after the scene's last cue (≈ +10–12 s in all; tts.py TAIL can be raised per scene). 6.2: keep
  the five recap labels on screen while the wafer bar builds. 2.1: introduce terms one per cue on screen (DIMM, memory
  channel, x4 chip, rank, two modules, socket).
- **Template**: `scenes/s1_2.html` and `notes_s1_2.md` (conventions 1–8: skeleton, fallback cues, label slot, one writer
  per continuous quantity, CSS transforms on SVG groups, charts from zero, still checks).

## Scene table
Families: cell = `--cell`, DDR = `--ddr`, LP = `--lp`, GD = `--gddr`, HBM = `--hbmc`, CXL = `--cxl`, SRAM = `--sram`.
Components: pkg = package drawings, arr = die/bank/array zoom, wire = signal motif, card = wire card, job = measuring
stick (gauge), lad = ladder, mod = module drawing, p25 = 2.5D package cut-away, map = the map. Motion beats (keyed to
cue numbers) are added once the script passes and narration audio exists (cues come from `build/audio/<scene>.json`).

| File | Script | Title | Colours | Components | Key visual (one line) |
|---|---|---|---|---|---|
| s0_1 | 0.1 | Four packages, one kind of cell | all four + cell | pkg, arr | four packages open to the same 1T1C cell; two bars 6.4 GB/s vs 1.2 TB/s from zero |
| s0_2 | 0.2 | Two numbers and one job | neutral | job | 70 GB block swept once per token; "fits?" gauge and the tokens/s counter |
| s1_1 | 1.1 | A charge that leaks | cell | arr | charge drains from the capacitor; refresh sweep across rows; % of time lost bar |
| s1_2 | 1.2 | Opening a row | cell | arr | wordline lights a row; bitline swing grows slowly, sense amp snaps it; row-open ns bars per family, all ~same |
| s1_3 | 1.3 | Doing more at once | cell, DDR | arr, wire | open row held in sense amps; batches peel off as a burst; banks take turns; 4 chips × 8 wires = one 32-wire channel; 64 B atom |
| s1_4 | 1.4 | The exit | cell + all | arr, lad | many banks behind a narrow exit (512 vs 32 GB/s, peak); the ladder appears rung by rung |
| s2_1 | 2.1 | The DIMM's bargain | DDR | mod, job | module with ranks on shared wires; two channels = one memory channel (80 wires); socket of 12; counter set at ≈ 9 |
| s2_2 | 2.2 | Every load reflects | DDR, red | wire, job | stubs reflect (red ripples); eye shrinks 159 → 103 → 56 mV; counter 9 → 7 |
| s2_3 | 2.3 | One chip listens for the module | DDR | mod | RCD lights: host sees one command load; CKD on a PC module (label only) |
| s2_4 | 2.4 | Buffer the data too | DDR | mod | LRDIMM data buffers; eye 56 → 84 mV at 2,400 MT/s |
| s2_5 | 2.5 | DDR5 rebuilds the module around the atom | DDR | mod, arr | 64 wires × 16 beats = 2 lines → split into two channels; check chips; on-die ECC inside each die |
| s2_6 | 2.6 | The buffer returns | DDR | mod, job | per-core bandwidth falling by year; MRDIMM mux weaving two ranks; counter → 23 |
| s2_7 | 2.7 | Capacity behind one load, and the score | DDR | pkg, card | 3DS stack behind one load; the wire card appears with its DDR5 column |
| s3_1 | 3.1 | One chip per wire | GD | wire, card | one chip per wire, soldered beside the processor; GDDR7 column slides into the card |
| s3_2 | 3.2 | Three levels | GD | wire | NRZ / PAM4 / PAM3 eyes side by side; relative symbol rates 1, ⅔, ½ |
| s3_3 | 3.3 | The price is capacity, and silicon | GD | pkg, card, job | bus width caps capacity (clamshell); wafer per GB strip; GPU counter |
| s3_4 | 3.4 | LPDDR spends the wire on energy | LP, DDR | wire | ground vs supply termination (current arrows); energy bars from zero: DDR5 22, LP module 6.5, on package 4.6; core vs I/O split |
| s3_5 | 3.5 | Many private channels | LP | pkg, job | processor ringed by LPDDR packages; laptop counter ≈ 8 |
| s3_6 | 3.6 | A connector after all | LP | mod, card | CAMM2/LPCAMM2 pressed onto pads (no stubs); SOCAMM2 column; one package per channel |
| s4_1 | 4.1 | Wide, not fast | HBM | wire | many short slow wires vs few fast ones |
| s4_2 | 4.2 | Silicon under both | HBM | p25 | interposer / bridge under the wires; board trace vs interposer wiring widths |
| s4_3 | 4.3 | The stack | HBM | pkg, card, job | stack builds die by die on the base die; TSVs; ranks of four; 128× wires × 1.5× rate ≈ 200×; counter 113 |
| s4_4 | 4.4 | Where the energy goes, and why HBM | HBM, LP, DDR | — | energy bars from zero with the HBM3E bar split inside/outside the stack |
| s4_5 | 4.5 | Bounded on every side | HBM, red | p25 | edge fills with stacks; height, heat, yield (0.99^n), wafer per GB |
| s4_6 | 4.6 | Wider, and narrower | HBM | pkg | HBM4 2,048 wires, logic base die; SPHBM4 on organic substrate |
| s5_1 | 5.1 | A serial link | CXL, DDR | wire, card, job | idle rented memory; serial lanes vs a 160-pin memory channel; controller; latency +; counter ≈ 0.5 |
| s5_2 | 5.2 | No off-chip wire | SRAM | arr | SRAM on the processor; density vs DRAM; a rack's SRAM vs one accelerator's HBM |
| s5_3 | 5.3 | Compute in the memory | SRAM, HBM | arr | compute units inside the banks; half the dies give up memory |
| s6_1 | 6.1 | Several rungs at once | all | lad | one AI rack: HBM and LPDDR tanks with different pipes; flash below |
| s6_2 | 6.2 | One map, one cell | all | map, pkg | every point onto capacity × bandwidth; diagonals = seconds to read all once; back to the four packages and one cell |
