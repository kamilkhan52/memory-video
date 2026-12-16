# Study brief (common)

Project: ~30-min explainer video on memory-type trade-offs; story "Same cell, different wires" (`~/memory-video/docs/story.md`,
read §0, §4 for the scenes your study feeds, and §5 for your study's preregistration, which is binding: question,
method, validation, in/drop criteria). Rules: `~/memory-video/AGENTS.md` (Evidence standards, Simulation and analysis).
Facts and sources: `~/memory-video/docs/sources/<family>.md` (numbered sources S-XXX-nn), `data/memory_types.yaml`.

- **WebSearch is unavailable this session (budget exhausted).** You may use WebFetch on URLs already listed in the
  notes or on well-known stable URLs (vendor datasheet pages, arXiv, GitHub); record every new source with URL, date,
  access level and exact quote in your study's notes, numbered `S-STxx-nn`.
- Public information only; evenhanded across vendors; never non-public information or speculation about it.
- Every input number gets a tag and a source; every output gets `[sim]` or `[model]` with file and commit-ready path.
- Mac: no installs of large packages, no large downloads; system `python3` has numpy? (check; matplotlib yes). Keep
  outputs small. Do not edit anything in `~/decode-chassis`.
- Write: `~/memory-video/sims/<study>/` (code, configs, README with how to rerun), `~/memory-video/results/<study>/`
  (small outputs, plots), and `~/memory-video/docs/studies/<study>.md` (question, method, inputs with tags, validation
  result vs the preregistered criterion, results, **verdict: IN / SOFTEN / DROP per the preregistration**, what goes on
  screen and with which caveats, open items). Be honest: a failed validation is a valid result.
- Final reply (≤ 20 lines): verdict, validation numbers, the 3–5 numbers the video may use (with tags), caveats, files.
