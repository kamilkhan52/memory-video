# s1_2 "Opening a row": pilot scene notes (2026-12-16)

## What was built
`scenes/s1_2.html`, 61.3 s, timed to `build/audio/s1_2.json` (cues c0–c7). Stills checked at every cue + ~2 s, at
in-between beats and at the last frame (`build/stills_s1_2/*.png`); the draft render ran with no page errors (clip
deleted afterwards).

| Cue | Beat on screen |
|---|---|
| c0 0.6 | Sensing array (centred) builds: faint rows, active row of cells (amber = charge), thin bitlines, sense-amp strip. c0+3 the wordline turns on (thickens), bracket over the row; c0+4.8 "row: 1 KB = 8,192 cells [vendor spec]" + "(DDR5 chips with 4 or 8 data wires)"; c0+6.4 "⋯" at both ends (the row goes on). |
| c1 10.0 | Array slides left; bitlines swell into wide bars, half full (precharge); access switches close (c1+1) and charge sharing starts; voltage trace panel appears; "bitline" label; c1+4 "bitline capacitance ≫ cell capacitance [estimate]" replaces the row label. |
| c2 16.8 | Cells drain towards the bitline level, bitlines move by a small amount (trace: small, slow swing, labelled c2+1.4); c2+3 "sense amplifiers" strip highlighted; c2+5.6 amplifiers switch on and the trace snaps to full / zero in 0.35 s; cells restored c2+6–7.2; "row written back". |
| c3 25.35 | Array shrinks into one tile (keeps its open-row mark) of a die; 31 more banks pop in; "bank = one array with its own sense amplifiers; a chip has many"; c3+3 "DDR5 chip with 4 or 8 data wires: 32 banks [vendor spec]". |
| c4 31.75 | DDR4-3200 stopwatch + pin-rate dial at 3,200 MT/s [vendor spec]; tRCD chart axes (0–20 ns); stopwatch runs to 13.75 ns, then the DDR4 bar grows. |
| c5 39.75 | DDR5-6400 stopwatch; dial swings 3,200 → 6,400 MT/s with "MT/s = million transfers per second per wire"; DDR5 hand stops at 14.4, dashed hand continues to 16.0; both DDR5 bars grow; dial leaves; LPDDR4X and HBM2 bars grow. |
| c6 46.1 | Phase B fades (c6+1.6); tRC chart (0–60 ns) builds, bars from zero with values and pills; GDDR6 label pulses ("graphics included"); 45–60 ns band with dashed edges (no new number). |
| c7 54.95 | Headline "Same kind of cell, rows that open at about the same speed" in two beats; tRC chart stays. |

Both stopwatches run at the same slowed rate (7 ns of chip time per second), so their stop positions are comparable.
The bitline swing is computed from the drawing itself: charge sharing between the cell box and the bitline bar
(drawn area ratio ≈ 15), so the swing is about 3 % of full scale. No bitline/cell capacitance ratio is claimed.

## Helpers added to `lib/parts.js` (additive; documented in its header)
All use absolute coordinates (no `transform` attribute on the returned group), so every anim.js preset is safe on them.
- `P.tag(parent, x, y, text, {cls})` → SVG provenance pill; `cls` vendor | jedec | paper | press | model | sim |
  measured | est (colours mirror `.tag.*` in video.css); `.w` = width. `x, y` = left end and text baseline.
- `P.labelTag(parent, x, y, text, tagText, {tag, size, color, weight, mono, anchor})` → label + pill on one baseline.
- `P.stopwatch(parent, cx, cy, {r, max, minor, major, unit, color, label})` → `{g, set(v), ghost(v|null)}`. Real scale
  0..max per turn, numbers outside the rim (allow r + 60 px), swept sector, dashed ghost hand for the top of a range.
- `P.dial(parent, cx, cy, {r, min, max, ticks, fmt, unit, title, color, value})` → `{g, set(v), readout}`. Semicircle
  gauge, value arc, needle, read-out under the pivot.
- `P.bars(parent, {x, y, w, max, ticks, unit, rowH, barH, title, titleX, rows: [{label, value, text, color, tag,
  tagCls}]})` → `{g, rows, grow(tl, i, at, dur), show(i), xOf(v), axisY, grid}`. Horizontal bars from zero on a real
  axis; row labels right of `x - 18`; value (Plex Mono, counts up) and pill after each bar; `text` overrides the shown
  value (e.g. "≈ 45", "16.0"). Axis group has class `barsaxis`, title `barstitle` (fade them in yourself).
- `P.senseArray(parent, x, y, {cols, pitch, blW, blH, cell, rows, bits})` → `{g, wl, cells, bls, sw, sa, others,
  setBit(j, v), setCell(j, v), ratio, x0, x1, y0, y1, rowY, saY, wlY}`. The bitline drawing for 1.2 (and the open
  row held in the sense amplifiers for 1.3). Levels 0..1; switches start open (`rotate(-35deg)`); animate to 0deg.
- Header also warns: a CSS transform (every preset except fadeIn/fadeOut/dim/wipe*) replaces an SVG `transform`
  attribute, so the older translate-placed parts (P.cell, P.chip, P.stack, P.module, …) need opacity-only presets or
  a plain wrapper `<g>`.

## Template conventions for the other scenes
1. Skeleton: `video.css`, `.stage`, `.kicker` (scene title, no section numbers), one full-frame `<svg id="s">` with
   absolute coordinates, `.src` source line (`left/right: 80px` so the long line stays on one line at 30 px),
   `#progress`; scripts `anim.js` then `parts.js`. `.headline` only for the closing line (or a scene-opening claim).
2. Fallback timing at the top: `window.CUES = window.CUES && window.CUES.length ? window.CUES : [...]` and
   `window.DUR = window.DUR || <dur>` copied from `build/audio/<scene>.json`, plus a comment mapping each cue to its beat.
3. All times as cue strings (`'c2+5.6'`); estimate word positions inside a line at ≈ 0.4 s per word.
4. One "label slot" (top left, baseline ≈ 200–240) where labels replace one another: `fadeUp` in, `fadeOut` with
   `fill: 'forwards'` out (so the exit does not hide the entry). Keep ≥ 30 px everywhere (P.label default is 30).
5. Continuous quantities (levels, hands, traces, needles) are driven by ONE `tl.fn(0, 1e6, (p, t) => …)` each, computed
   from `t` only: never two writers on the same attribute. Use physically consistent rates (same slowed clock for
   things that are compared).
6. CSS transforms on SVG groups: set `style.transformBox` (`view-box` with origin `0px 0px` for moves/scales in page
   coordinates, `fill-box` with `50% 50%` for pops/swells). Do not stack two `fill: 'both'` transform animations on one
   element: the later one's backward fill wins; wrap in a parent group instead (as `phA` / `arrG` here).
7. Charts: `P.bars` from zero with a real unit axis, family colours, a pill on every value; swap charts rather than
   stacking two (word budget).
8. Checking: `python3 render.py --still <scene> <t>` writes `build/still_<scene>_<t>.png` (not `still_<scene>.png`) and
   starts Chrome each time. For many stills, open the page once: import `render`, call `render.open_scene(page, sc,
   render.meta(sc))`, then `page.evaluate(f"window.seek({t})")` + `page.screenshot(...)` per time.

## Problems in the shot list (for the script/storyboard owner)
- Row label: the screen shows "row: 1 KB = 8,192 cells" (1 KB × 8 = 8,192 cells, from F14's note) because the speech
  says "about eight thousand cells"; the shot list had only "row: 1 KB". Check that the reviewers accept the arithmetic
  under the [vendor spec] pill.
- The bank beat (c3) shows a count, "DDR5 chip with 4 or 8 data wires: 32 banks [vendor spec]" (F16 screen text is
  "DDR5: 32 banks"; x16 DDR5 chips have 16 banks, so the label is qualified like the row label). Not in the shot list.
- The dial values 3,200 / 6,400 MT/s are tagged [vendor spec] (speed-grade names, Micron datasheets); the shot list
  gave no tag.
- LPDDR4X and HBM2 tRCD bars are not spoken any more (draft 5 cut), so they sit on screen only ≈ 3.5 s (c5+5 to
  c6+1.6) before the tRC chart replaces them.
- The closing line speaks of rows opening (tRCD) while the screen at that moment shows tRC. Acceptable, but a reviewer
  may ask for the tRCD bars at the close.
- Word budget: the tRCD chart moment (five rows, five values, five pills, two stopwatch labels) reaches about 35
  readable words, above the ~20 guideline; the dial and its gloss leave at c5+4.8 to reduce it. A five-row tagged chart
  cannot meet 20 words.
- The rise of the bitline is time-stretched (several seconds) and the snap is 0.35 s: relative speeds are right
  (sensing waits, amplification is fast), absolute time is not drawn; no ns on the trace.
