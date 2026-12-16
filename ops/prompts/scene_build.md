# Scene builder brief (one scene per agent)

You build ONE scene of an animated, narrated engineering explainer video on memory types ("Same cell, different
wires"). Repo `~/memory-video`. The scene id is given at the end of the prompt (e.g. `s1_1` = script scene 1.1).

Read first:
- `AGENTS.md` sections "Video production", "Story rules", "Evidence standards" (provenance tag on every number; our own
  flat drawings only; no vendor logos, photos or product renders; text ≥ 30 px).
- `video/storyboard.md` (look, palette = one colour per family, recurring components, act cards, the scene's row).
- `video/notes_s1_2.md` (the pilot's template conventions 1–8: follow them) and `video/scenes/s1_2.html` (the pilot).
- `video/lib/anim.js` (the only animation mechanism; cue times "cN+offset"), `video/lib/parts.js` (drawing helpers,
  documented in its header), `video/lib/video.css`.
- `docs/script.md`, your scene: Narration (line i = cue ci), On screen (the shot list: exact labels, numbers, tags,
  order), Detail (source line and derivations). Do not invent numbers: every number on screen comes from the shot list
  or its Detail line, with its tag.
- Cue times: `video/build/audio/<scene>.json` (cues = start s of each line; dur). If it is missing or its "lines" differ
  from `video/narration/<scene>.txt`, run `~/decode-chassis/video/.venv/bin/python video/tts.py <scene>` (from
  `~/memory-video`; cloud TTS, allowed) to make it.

Build `video/scenes/<scene>.html`:
- Follow the shot list in order, each beat timed to the cue where the narration says it. **Prioritize animation quality
  and craft:** choreograph smooth entrances/exits, continuous hardware/signal motion (pulses, sweeps, transitions,
  counters, progressive reveals), and clear visual hierarchy. Something meaningful moves every 3–4 s; no abrupt or
  stiff pops, no decorative clutter, and nothing that misleads (relative sizes and speeds drawn honestly; bars from
  zero on real axes; no ratio axes).
- At most ~20 readable words on screen at once: labels replace one another in a label slot.
- Recurring components (wire card, job gauge, ladder, packages, modules, the map) must look the same in every scene:
  reuse or extend `lib/parts.js` helpers (additive only, documented in its header; do not change existing signatures
  or looks; if you must change a shared helper, say so in your return).
- Source line at the bottom (`.src`), from the Detail's "Source line".

Check: render stills at every cue + ~2 s and at the last frame (open the page once; see notes_s1_2 convention 8) into
`video/build/stills_<scene>/<t>.png`, and LOOK at every PNG (Read tool). Fix overlaps, clipping, text < 30 px,
contrast, empty periods, collisions; iterate until clean. Then `python3 video/render.py --draft <scene>` must run with
no page errors; delete the draft clip afterwards (keep `build/` small). Do not edit `docs/script.md`, the storyboard,
other scenes, or `render.py`/`anim.js` (report needed changes instead). No installs or large files on the Mac.

Write `video/notes/<scene>.md` (short): beats by cue, helpers added, shot-list problems (anything in the script that
could not be drawn as written, or that a reviewer may question). Return a 10-line summary with the still paths.
