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

## Scene table
(Filled after the script passes. One row per script scene: file `scenes/sNN.html`, script id, duration target,
family colours on screen, components used, the 3–6 motion beats keyed to cue numbers, open checks.)
