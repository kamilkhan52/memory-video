# Memory video: contract for every session

## The goal (Kamil, 2026-12-15)

> "Make a new video that understands and explains the system level tradeoffs of different types of memory. Use JEDEC
> specs, simulations, research papers, public articles and anything else you need or deem important. About a 30 minute
> video that clearly explains all the different kinds of memory that exist, such as DDR, GDDR, LPDDR, LPCAM, SOCAMM, HBM,
> DIMMs, RDIMM, MRDIMM, and anything else that has a JEDEC standard or even those that don't. Not just cover them in
> isolation: find a thread or story to explore, and the video should have these variants be naturally explained and the
> choices they make. Be thorough. Run a full review loop and use existing and new simulators to explore threads for the
> story. Results that are insignificant or tracks that go nowhere can be dropped. Not everything needs to be included.
> Use the computer or the Cashew and Alpine clusters if you need. Make a great video that is informative and accurate,
> the best video ever made on the topic. Use Fable for tasks that may be hard."

("LPCAM" means LPCAMM / LPCAMM2, the JEDEC CAMM2 module for LPDDR.)

**Deliverable:** `video/out/memory_video.mp4`, about 30 minutes, 1920×1080, animated and narrated, plus
`docs/script.md` (the narration with every claim's source), `docs/fact_sheet.md` (the sourced numbers the video uses)
and `docs/sources.md`. Quality bar: an engineer who works on memory should learn something and find no error; an
engineer who does not should follow every step.

## Where things are
- Repo (this folder): `~/memory-video`
  - `docs/` research notes (`docs/sources/` per-topic notes), script, fact sheet, story documents, review files
    (`docs/reviews/`: `REVIEW_LOOP.md` round log, `rN_*.md` reviewer reports, `rN_decisions.md` binding triage).
  - `data/` machine-readable spec tables (YAML/CSV, every value with tag and source).
  - `sims/` simulator configs, scripts and small inputs; `results/` outputs (small files only on the Mac).
  - `tools/` our own analysis scripts; `notes/` scratch.
  - `video/` the production: `storyboard.md`, `narration/<scene>.txt` (one sentence per line = one cue),
    `scenes/<scene>.html`, `scenes.txt` (order), `tts.py`, `render.py`, `lib/anim.js`, `lib/video.css`,
    `build/` (audio, clips, stills; git-ignored), `out/`.
  - `ops/` watchdog, worker launcher, prompts, `state/` (git-ignored).
- Vault: `/Users/kamil/hermes-memories/20_Research/Memory_Video/`
  - `_Memory_Video.md` briefing, `Memory_Video_Plan.md` (phases, ticks), `Memory_Video_Status.md` (**RESUME HERE**),
    `Memory_Video_Log.md` (append per session), `Memory_Video_Decisions.md` (story and scope decisions),
    `Memory_Video_Studies.md` (registry of simulation and analysis studies), `Memory_Video_Sources.md` (source index).
- Reusable tools from the decode chassis project (read-only; never edit that repo or its deck):
  `~/decode-chassis/ext/ramulator2`, `ext/DRAMPower`, `ext/cacti7`, the memory calibration notes in
  `~/decode-chassis/calib/memory/`, `data/tech_envelope.yaml` (sourced DRAM prices, energies, HBM/GDDR/LPDDR specs —
  re-verify before reuse), and its video framework, copied here. Known validation of those tools (decode chassis):
  Ramulator 2 within 1.6 % of measured read bandwidth, 15.3 % low on mixed read/write; CACTI area 46–64 % high (do not
  use CACTI for area claims). Check the decode chassis notes before reusing a result.

## Startup routine (every session)
1. Read the session context at the end of the prompt, then `Memory_Video_Status.md` (RESUME HERE), the Plan, the
   Decisions, the Studies registry and the end of the Log.
2. If jobs are running on Cashew or Alpine, check them first.
3. Do one solid work unit (2–4 h) on the next plan item; commit as you go with `ops/checkpoint.sh "msg"`.
4. Before ending: rewrite RESUME HERE with the next concrete step, tick the Plan, append to the Log, run
   `ops/checkpoint.sh`. Never end by asking a question; if blocked, record the blocker and do other useful work.

## Phases (details and ticks in the Plan)
1. **Landscape:** every memory type and module, sourced (JEDEC standard numbers and public summaries, vendor
   datasheets and product briefs, papers, reputable press). One machine-readable table `data/memory_types.yaml`.
2. **Story:** find the thread. Propose several, test each against the material and against simulations, choose one
   with a written rationale in Decisions. The variants must appear because the story needs them, each as a choice
   with a reason and a cost.
3. **Studies:** simulations and analyses that make the story's points quantitative (registry entries S01, S02, …).
   Preregister each (question, method, tool, what result would put it in the video, what would drop it). Drop
   insignificant results and dead ends and say so in the registry; nothing needs to be included because it was run.
4. **Script:** `docs/script.md` (about 4,300 words of narration ≈ 30 min), every factual sentence footnoted to
   `docs/fact_sheet.md` / `docs/sources.md`. Script review loop (below) until it passes.
5. **Storyboard and scenes:** `video/storyboard.md`, then scenes, narration audio, stills checks.
6. **Video review loop** on rendered stills and the transcript, then the full render.
7. **Done:** final render, `docs/final_notes.md` (what is in, what was dropped and why, open points), write
   `ops/state/DONE` with a one-paragraph summary. The watchdog then stops starting sessions.

## Evidence standards
- Every number carries a tag and a source: `[JEDEC]` (standard number and, where the document itself is not freely
  readable, the public summary used), `[vendor spec]`, `[paper]`, `[press]`, `[analyst estimate]`, `[sim]` (our
  simulation: tool, config, commit), `[model]` (our calculation: file, commit), `[estimate]` (reasoning given).
- JEDEC documents: use what is publicly readable (free JESD downloads that need no account, JEDEC press releases and
  standard abstracts, vendor datasheets that restate the spec, peer-reviewed papers). Never create an account, log in,
  or pay. If a figure is only behind a login, use a public secondary source and say so.
- **Public information only.** Kamil works at Micron: never use or speculate about non-public Micron (or any company's)
  information; treat all vendors evenhandedly; no vendor branding or vendor photos in the video (draw our own; credit
  public sources in the script and on screen as text).
- Where sources disagree, record both and say which is used and why (`docs/fact_sheet.md`, "Conflicts").
- Future or announced products: say "announced" / "sampling" / "planned" with the date of the source.

## Story rules
- One thread from start to finish; each memory type enters when the story needs it, as an answer to a problem, with
  what it gives up. Comparisons name both sides and use real units (GB/s, pJ/bit, GB, $/GB, mm, W). No ratio axes on
  charts; bars normalized to a named reference are allowed if the reference bar is drawn.
- Explain mechanisms, not just numbers: why a bus is wide or narrow, why a buffer is added, why stacking costs what it
  costs, what a channel, rank, bank group, burst, prefetch, refresh, PAM3, ECC, on-die ECC, CKD, RCD, data buffer, MUX,
  TSV, base die, interposer, CXL controller are, at the moment the viewer needs them.
- Prefer one claim per scene; define each term once; plain words; no project codes on screen.

## Simulation and analysis
- Existing: Ramulator 2, DRAMPower, CACTI (see validation above). New tools are welcome when they answer a story
  question: e.g. DRAMSys (with DRAMPower), gem5 memory models, VAMPIRE, simple channel/signal-integrity models, LLM
  inference memory models, cost/energy models. Build them in `sims/` (or on Cashew), record versions and configs.
- Validate a tool against a public measurement or datasheet before quoting it; record the check in the registry.
- Compute: Mac mini at most 4 parallel workers, niced; keep ≥ 20 % RAM free. **Disk is nearly full (about 5 GB free
  on 15 Dec): never install large packages or download large files on the Mac; the watchdog will not start a session
  below 3 GB free.** Reuse existing environments: system `python3` has playwright and matplotlib;
  `~/decode-chassis/video/.venv/bin/python` has numpy and soundfile (narration). Bulky builds and sweeps go to Cashew.
- Cashew (`ssh cashew`, needs the CSU VPN): own directory `~/memory-video`; CPU jobs on partition `all` with
  `--exclude=smith-gpu1,smith-gpu2 --no-requeue` (owner nodes pre-empt; shards of a few hours; save results as they
  finish; reruns skip finished work); `coe_cpu` for multi-hour runs when it has room. The 1 TB home is shared: check
  `get-quota`, keep usage small, delete nothing outside your directory. Job slots are shared: keep the account at ≤ 18
  submitted jobs (`squeue -h -u kamil | wc -l`), take at most 6 at once. No session logs into the CSU VPN; if Cashew is
  unreachable, record it and work on other things.
- Alpine (CURC): SSH only through an existing ControlMaster (`ssh -O check alpine`); never open a new login (Duo
  lockout). CPU: `--partition=acpu --qos=cpu-normal`. Outputs to scratch.
- CPU budget up to ~100 CPU-hours per study; log larger runs in the Studies registry.
- Long jobs run detached (Slurm or `tmux new-session -d`) and save incrementally; never block a session > ~20 min.

## Review loop (Kamil: "run a full review loop")
- Each round uses **fresh** reviewer subagents (`gpt-6.3-astra`) with only what the audience would get plus the sources:
  1. **Accuracy:** every claim and number against `docs/script.md`, `docs/fact_sheet.md`, and the sources; flags overreach, wrong numbers, and missing tags.
  2. **Memory-architect adversary:** what an expert would object to; missing or wrong mechanisms; misleading relative scales or animations; better explanations.
  3. **No-context viewer:** a capable engineer outside memory: what was unclear, where they got lost, what they would conclude.
  4. **Narrative and pacing** (script rounds) / **visual** (video rounds, on rendered stills `video/build/stills_<scene>/*.png` and `video/notes/<scene>.md`, see `ops/prompts/video_review.md`).
- Triage into a binding `docs/reviews/rN_decisions.md` (or `vrN_decisions.md` for video rounds); apply; log the round in `REVIEW_LOOP.md` (date, loop, kind, findings by severity, fixed, declined with reason). A loop is done after two consecutive rounds with no blocking or major finding. **Caps (Kamil 2026-12-16):** at most **10 rounds per loop**
  (script loop and video loop each). Up to **3 more** rounds only if absolutely needed: a blocking/critical finding
  in round 9 or 10 that is not yet fixed and checked. Wording, style and "major" polish findings never justify extra
  rounds. At the cap, apply the last fixes once, finish, and list open points in `docs/final_notes.md`.

## Video production
- Framework (copied from the decode chassis video; see `video/README.md` there): scenes are HTML pages animated
  only through `lib/anim.js` (`tl.add/draw/count/fn`, times as cues `cN+offset`), deterministic, rendered frame by frame
  by `render.py` (`--still <scene> <t>`, `--draft <scene>`, full render + join). Narration (Kamil 2026-12-16, after a voice trial in `video/voice_trials/`): `tts.py` with Google Gemini 3.8
  Flash TTS, voice Iapetus, through OpenRouter `/audio/speech` (paid API use allowed for narration and music only), cached
  per line, re-takes in `narration/takes.json`; check readings with `video/tools_qa_tts.py` (local faster-whisper).
  Scenes keep their timing through `build/audio_ref/` (the gpt-audio cues they were built against). Music: Google Lyria 4
  beds in `video/music/` (`gen_music.py`, spec `music.json`), laid under the finished render by `video/score.py
  out/memory_video.mp4` -> `out/memory_video_music.mp4` (sections in `music/score.json`, the mix_01 recipe).
- Look: the deck house style (light background, Source Serif headlines, IBM Plex Sans), one colour per memory family
  kept for the whole video (write the palette into `video/storyboard.md`). Text on screen ≥ 30 px; provenance tags on
  numbers; speech rounds numbers, the screen shows exact ones.
- Heavy, purposeful animation: diagrams that build, signals that move, bars that grow from data; something meaningful
  moves every 3–4 s; nothing decorative that misleads. Draw our own diagrams (dies, stacks, modules, channels, boards).
- Keep `video/build/` small: delete draft clips once a scene is final; full clips only for the final render.

## Models and sessions
- **Codex `gpt-6.3-astra` (Astra) exclusively** (Kamil 2026-12-16: switched to Astra and stopped all further Claude usage). Never invoke `claude`, Opus, Fable, or the Claude Artifact tool.
- **Quality priority (Kamil 2026-12-16):** prioritize the quality of animations and general craft across the video/rendering work (choreography, smooth transitions, visual clarity, informative diagrams, tight cue alignment). **Research, studies, `docs/script.md`, and narration audio (re-voiced with Gemini 2026-12-16) are locked and good — do NOT re-research or edit the script.** Focus strictly on the rendering/scene work: review and enhance Claude's already-built scenes/animations (`s0_1`–`s3_3`, `act1`–`act6`, `lib/parts.js`), finish `s3_1`/`s3_3`, build the remaining 14 scenes (`s3_4`–`s6_2`), run the video review loop on visuals/animations, and render `video/out/memory_video.mp4` (the brief Sol session exited at 3 s with no edits).
- Parallel subagents use Codex subagents (`gpt-6.3-astra`), respecting the Mac mini compute cap (at most 4 parallel workers, niced, ≥ 20 % RAM free).
- The project runs around the clock; the watchdog backs off if Codex hits a usage limit and resumes after the reset.
- Never send email or messages, never contact vendors, authors or colleagues. No purchases.
- The claude.ai milestone artifact (`https://claude.ai/artifact/PBCHG6cP6c9ZGaJxGV6UUX`) is frozen at milestone 2 ("script passed") while running on Codex; record progress in `Memory_Video_Status.md` and final summary/open points in `docs/final_notes.md`.
