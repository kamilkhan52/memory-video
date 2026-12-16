# Review loop log

Rules (AGENTS.md): each round uses fresh reviewers (accuracy, memory-architect adversary on Fable, no-context viewer,
narrative/pacing for script rounds; visual for video rounds); binding triage in `rN_decisions.md`; a loop is done after
two consecutive rounds with no blocking or major finding. Caps (Kamil 2026-12-16): 10 rounds per loop; at most 3 more only for a critical (blocking) finding in a recent round.

| Round | Date | Loop | Kind | Blocking | Major | Minor | Fixed | Declined (reason) |
|---|---|---|---|---|---|---|---|---|
| 1 | 2026-12-15 | script | full (accuracy, architect on Fable 5.2, no-context viewer, narrative) | 7 (acc 5, arch 2) | 41 (acc 9, arch 12, viewer 9, narr 11) | 72 | applied in draft 2 per `r1_decisions.md` (D1–D12; details `r1_applied.md`) | architect B1 GDDR7 wiring/symbol rate: JEDEC press release in the notes confirms 4 channels on x32 and 3 bits per 2 cycles |
| 2 | 2026-12-15 | script | full (fresh accuracy, architect on Fable 5.2, viewer, narrative) on draft 2 | 1 (acc 1: read-all time called the per-token floor) | 25 (acc 4, arch 5, viewer 10, narr 6) | 71 | applied in draft 3 per `r2_decisions.md` (E1–E13; `r2_applied.md`) | narrative: further word cuts (timing on target); architect m5 row hammer (out of scope) |
| 3 | 2026-12-15 | script | full (fresh accuracy, architect on Fable 5.2, viewer, narrative) on draft 3 | 0 | ~19 (acc 3, arch 3, viewer 4–5, narr 8) | 59 | applied in draft 4 per `r3_decisions.md` (F1–F14; `r3_applied.md`) | row hammer (out of scope); per-family latency and $/GB (not on the thread / prices pending) |
| 4 | 2026-12-16 | script | full (fresh accuracy, architect on Fable 5.2, viewer, narrative) on draft 4 | 0 | 7 (acc 1: HBM4 8 Gb/s heard as a ceiling; arch 1: per-die ratio basis; viewer 3: open row vs burst pace, channel/sub-channel, LPDDR energy on a module; narr 2: job silent in Act 2, overloaded ending) | ~50 | applied in draft 5 per `r4_decisions.md` (G1–G11; `r4_applied.md`); second TV pass cleared all six TV items (`tv_check_2026-12-16.md`) | N4 move GDDR pair (runtime); N19 SRAM job line (words); $/GB (S06 price part pending); clocking/training, row hammer (scope) |
