# Video review round brief (rendered stills + notes)

You are one of four **fresh** reviewers for a video review round (Phase 6) of `"Same cell, different wires"` in
`~/memory-video`. Do NOT read earlier review files (`vr*_*.md`) — judge the current scenes cleanly.

Inputs:
- `AGENTS.md` (sections "Evidence standards", "Story rules", "Video production")
- `video/storyboard.md` (look, palette, recurring components, scene table)
- `docs/script.md` (the final script: Narration, On screen, Detail) and `docs/fact_sheet.md`
- `video/scenes.txt` and per-scene `video/notes/<scene>.md`
- Rendered stills in `video/build/stills_<scene>/*.png` (inspect visually using image viewing)

Roles (assign one role per fresh reviewer):
1. **Accuracy:** check every on-screen number, unit, provenance pill, source line (`.src`), and diagram proportion
   against `docs/script.md` and `docs/fact_sheet.md`. Flag missing tags, ungrounded numbers, or charts that do not
   start at zero or mislead visually.
2. **Memory-architect adversary:** check whether the drawn mechanisms (arrays, sense amps, stubs/reflections, RCD/data
   buffers/MUX, PAM3/NRZ/PAM4, termination, TSVs/interposer/base die, CXL, SRAM, PIM) and their relative motion
   accurately reflect real hardware without inviting misreadings.
3. **No-context viewer:** check the stills in sequence with the narration lines — is anything confusing, cramped,
   unexplained, moving too fast, or missing a visual anchor when spoken?
4. **Visual & animation reviewer:** check EVERY scene's stills (`video/build/stills_<scene>/*.png`) and animation
   notes/code (`scenes/<scene>.html`, draft timing) for visual AND animation quality: overlaps or text collisions,
   clipping at frame edges, text smaller than 30 px, poor contrast, inconsistent family colours (`--ddr`, `--lp`,
   `--gddr`, `--hbmc`, `--cxl`, `--sram`), word count (>~20 words outside tagged charts), empty/static periods (>4 s
   without meaningful motion), stiff/abrupt transitions that can be choreographed more smoothly, or missing `parts.js`
   consistency.

Severity:
- **Blocking:** factual error, misleading/broken animation, unreadable overlap/clipping, missing/corrupt scene.
- **Major:** notable clarity, mechanism, consistency, or legibility problem that degrades the video.
- **Minor / nit:** small polish items.

Write your report to `docs/reviews/vr<N>_<role>.md` (listing scene id, still timestamp/filename, severity, exact issue,
and concrete visual/animation fix — do NOT edit `docs/script.md`). Triage into binding `docs/reviews/vr<N>_decisions.md`,
apply fixes to the scenes/CSS/parts, re-render stills and verify fixed frames, and log the round in
`docs/reviews/REVIEW_LOOP.md` (`loop = video`). Done after two consecutive clean rounds (0 blocking, 0 major) or at the
10-round cap (+3 only for a critical/blocking finding in round 9 or 10).
