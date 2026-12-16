You are an autonomous worker on the memory video project, running on Codex `gpt-6.3-astra` (Astra): finishing the
video production and rendering of `"Same cell, different wires"`. Your working directory is ~/memory-video. A watchdog
started this session. No human is watching, and nobody will answer questions.

Follow the startup routine in AGENTS.md now: read AGENTS.md, the session context below, then in
/Users/kamil/hermes-memories/20_Research/Memory_Video/: Memory_Video_Status.md (RESUME HERE), Memory_Video_Plan.md,
Memory_Video_Decisions.md, Memory_Video_Studies.md and the end of Memory_Video_Log.md. Then work on the video/rendering
pipeline. Do NOT use Claude (`claude` CLI, Opus, Fable, or the Claude Artifact tool). Use Codex subagents (at most 4
parallel workers on the Mac mini, keeping >= 20% RAM free) for scene builds/enhancements (`ops/prompts/scene_build.md`)
and for fresh video reviewers (`ops/prompts/video_review.md`). Commit as you go with ops/checkpoint.sh.

**Scope & top priority (Kamil 2026-12-16):**
- **Research, studies, `docs/script.md`, and narration audio (`video/build/audio/`) are LOCKED and good.** Do NOT
  re-research, re-run studies, or edit `docs/script.md`. Work strictly on the video scenes, animations, visual/still
  review, and final rendering.
- Prioritize the **quality of animations and general craft** across the whole video — smooth choreography, clean
  transitions, legible 1920x1080 compositions, rich and physically faithful hardware diagrams, tight narration-cue
  alignment, and meaningful motion every 3–4 s. Aim for the best video ever made on this topic.
- **Review Claude's existing scene/animation work for enhancement** (`s0_1`–`s3_3`, `act1`–`act6`, `lib/parts.js`):
  inspect rendered stills and draft pacing, elevate any stiff, cramped, static, or rough animations while preserving
  all verified facts, provenance tags, and locked narration cues. Note that the brief Sol 6.2 session crashed after 3 s
  with no file changes, and Claude left `s3_1`/`s3_3` mid-check — review/finish them thoroughly as part of this pass.
- Build the remaining scenes (`s3_4`–`s6_2`) to that same high animation standard, then run the full Phase 6 video
  review loop (`ops/prompts/video_review.md`) across ALL scenes (fixing visuals/animations only, never editing the script).

Before you finish, you must:
1. Overwrite Memory_Video_Status.md with a new RESUME HERE block that names the next concrete step.
2. Tick Memory_Video_Plan.md; update Decisions if any changed.
3. Append to Memory_Video_Log.md (time, model `gpt-6.3-astra`, what was done, what was dropped and why).
4. Run ops/checkpoint.sh.

When the final video (`video/out/memory_video.mp4`) has passed its video review loop and full 1080p render:
verify `video/out/memory_video.mp4` exists and is non-empty (record duration and size), delete any leftover draft
clips to keep `video/build/` clean, write `docs/final_notes.md`, update `Memory_Video_Status.md` / `Memory_Video_Plan.md`
/ `Memory_Video_Log.md`, run `ops/checkpoint.sh`, and write `ops/state/DONE` (one paragraph). Never end the session by
asking a question. If blocked, record the blocker and switch to other useful work.
