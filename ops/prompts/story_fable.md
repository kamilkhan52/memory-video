# Story brief (Phase 2): find the thread

You are choosing the story of a ~30-minute animated, narrated explainer video (about 4,300 words of narration) on the
**system-level trade-offs of memory types**. Kamil's request (verbatim in `~/memory-video/AGENTS.md`, "The goal"):
explain DDR, GDDR, LPDDR, LPCAMM2, SOCAMM, HBM, DIMMs, RDIMM, MRDIMM and anything else with or without a JEDEC
standard, not in isolation but through **one thread or story** in which each variant appears naturally as a choice
with a reason and a cost. Audience: an engineer who works on memory must learn something and find no error; an
engineer who does not must follow every step. Read the "Story rules" in AGENTS.md: they are binding.

## Material (read it; it is the evidence base)
- `~/memory-video/docs/sources/*.md`: per-family research notes (DDR and DIMMs, LPDDR and modules, GDDR, HBM,
  beyond-DRAM: CXL/PIM/flash/SRAM/emerging, and cross-cutting numbers: energy per bit, price per GB, latency,
  beachfront, workloads). Each has "Mechanisms" and "Story hooks" sections.
- `~/memory-video/data/memory_types.yaml`: the merged table.
- Tools available for studies (`~/memory-video/sims/README.md`): Ramulator 2.1 cycle-level simulator with DDR4/5,
  LPDDR5/6, GDDR6/7, HBM1-4 models (on the Cashew cluster); DRAMPower (core energy from IDD); our own Python models
  (energy, cost, channel/signal-integrity sketches, LLM-inference memory models). Validation required before quoting.
- Candidate threads already noted (not binding) are in
  `/Users/kamil/hermes-memories/20_Research/Memory_Video/Memory_Video_Plan.md`, Phase 2.

## What to produce
Write `~/memory-video/docs/story.md` with:
1. **At least four candidate threads**, each: the spine in two sentences; the act structure; where each memory type
   enters and *what problem it answers and what it gives up*; which types fit awkwardly or not at all; the
   quantitative studies that would carry it (what we would simulate or compute, and what result would make or break
   the thread); the biggest risk (to accuracy, clarity, or interest).
2. **The test**: score each thread against (a) every requested type earns a place as an answer to a problem, (b) one
   continuous line a newcomer can follow, (c) an expert learns something non-obvious, (d) supported by sources and
   simulations we can actually run, (e) holds 30 minutes without a list-of-products feel. Be honest about weaknesses.
3. **The choice** (one thread, or a blend with a clear primary spine) and a written rationale.
4. **The outline**: acts and scenes with target minutes (sum ≈ 30), the one claim per scene, the type(s) introduced,
   the mechanism explained there, the key number(s) with their source ids from the notes, and the visual idea.
   Define each term at its first need (channel, rank, bank, burst, prefetch, refresh, termination, PAM3, ECC, on-die
   ECC, RCD, data buffer, MUX, CKD, TSV, base die, interposer, CXL controller…).
5. **Studies to preregister** (S01, S02, …): question, method and tool, the result that puts it in the video and the
   result that drops it, rough compute. Prefer few, decisive studies over many. Note any study whose answer could
   change the story.
6. **Open questions and risks**: facts the story depends on that are weakly sourced; what to verify next.

Be bold about the story and strict about the facts: do not state a number that is not in the notes; mark anything you
add from your own knowledge as "to verify". Do not edit any file other than `docs/story.md`. Final reply: the chosen
thread in a paragraph, the act outline in ~10 lines, the preregistered studies in one line each, and the top risks.
