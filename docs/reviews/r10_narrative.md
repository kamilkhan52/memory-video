# Round 10: narrative and pacing review (draft 10)

Reviewer: fresh narrative-and-pacing reviewer, round 10. Inputs: `ops/prompts/script_review.md` (brief, calibration,
section 4) and `docs/reviews/r10_viewer_copy.md` only. Rate used: 132 words per minute including cue pauses (calibrated
TTS), not the brief's 128. Word counts below were recounted from the narration lines of the viewer copy (4,238 words,
260 cues; they match the header).

## Verdict

**The structure holds. There are no blocking or major findings.** The thread ("same cell, different wires") is stated in
the first 30 s, carried by the ladder (1.4), and closed with the opening's own numbers (6.2). Every act ends on a pull
into the next. Five of the six pulls are questions or problems, and the sixth (3.6 into Act 4) states a ceiling but no
need: see m1. The memory types enter as answers and leave with a spoken cost. Only SPHBM4 leaves with its cost on screen
alone (m3). The recurring devices are used consistently and each one pays off. Each scene is within ±5 s of its
target. The four minor findings are about local order and emphasis, not structure. Applied together, the recommended
fixes add 7 words net, which keeps the draft inside the 4,250 budget.

## Timing

| Act | Scenes | Words | Cues | Spoken min (132 wpm) | Note |
|---|---|---|---|---|---|
| 0 | 0.1–0.2 | 282 | 19 | 2.1 | no title card |
| 1 | 1.1–1.4 | 587 | 36 | 4.4 | |
| 2 | 2.1–2.7 | 885 | 52 | 6.7 | |
| 3 | 3.1–3.6 | 903 | 58 | 6.8 | 3.4 is the longest scene (2:12) |
| 4 | 4.1–4.6 | 862 | 49 | 6.5 | |
| 5 | 5.1–5.3 | 400 | 25 | 3.0 | |
| 6 | 6.1–6.2 | 319 | 21 | 2.4 | |
| **Total** | | **4,238** | **260** | **32.1** | + 6 × 2.5 s title cards ≈ **32.4 min** |

Scene against target (spoken seconds minus target seconds): 0.1 +2, 0.2 +1, 1.1 0, 1.2 +2, 1.3 −4, 1.4 −2, 2.1 −1,
2.2 −2, 2.3 −2, 2.4 +2, 2.5 −2, 2.6 −2, 2.7 +1, 3.1 +1, 3.2 +1, 3.3 −1, 3.4 +2, 3.5 0, 3.6 +3, 4.1 +1, 4.2 0, 4.3 +1,
4.4 +1, 4.5 −5, 4.6 −2, 5.1 −2, 5.2 −2, 5.3 +1, 6.1 0, 6.2 −5. Every scene is within ±5 s. The longest cue has 27
words (4.4). No scene is so short that its animation would have to rush, and none drags because of its length.

The shape is good. There is a short hook (2.1 min), one mechanism act (4.4), three balanced 6.5–6.8 min acts for the
three rungs, a quicker 3-minute act for the escapes, and a 2.4-minute close. The runtime is about 2.4 min over "about
30". It is within the binding 4,250-word cap, so no cut is required. If Kamil wants to come closer to 30, the optional
cuts are in the word ledger.

**Where energy drops, and what holds it:**
1. **1.3 (about 4:00–5:35)** has the densest run of terms in the video: prefetch, burst, pace, bank groups, banks,
   channel, cache line, atom and the rule, in 13 cues. The terms are all needed later. The fix here is production, not
   words (n4).
2. **2.3–2.5 (about 9:40–11:45)** is two minutes of module internals in which the job counter does not move. The corner
   eye and rate dial carry the motion, and "Remember this buffer; it comes back" plants a payoff. This stretch is
   acceptable. 2.5 is the weakest scene for momentum (m2).
3. **The second half of 3.4 (about 16:40–17:30)** is an energy accounting passage. It earns its place, because it is the
   thesis proved in pJ/bit: the array costs about the same and the gap is the wire. The tenth-load line and the DDR6
   line keep it moving. Production note n5.

## First 60 s

The hook is strong and right for the topic. The first line is a claim with a number ("about two hundred times as many
bytes per second"). It is grounded at once in four familiar objects (server, phone, graphics card, AI accelerator).
The reveal ("every memory die … holds the same kind of cell") lands at about 15 s and the two numbers at about 30 s.
The thesis in plain words ("The difference is not in the cells but in the wires") comes at about 40 s. The stakes for
three kinds of viewer (server cost, phone power, AI speed) and the trade-off promise follow, ending "that is why all
four still exist". Act 0 has no title card, so the video opens on the hook itself. The job arrives at about 70 s and
ends on the question that launches Act 1 ("why not make the chip itself faster?"). No change is needed. Pairing a
DDR5 chip with an HBM stack is a package-to-package comparison. 4.3 pays it off explicitly, and the per-die answer
("about fifteen times") disarms the expert's objection before it becomes one.

## Last 90 s

This span is the last cue of 6.1 and all of 6.2 (about 80 s).

- The map with its diagonals turns the "seconds to read" device into one picture. The spoken range ("hundredths of a
  second for HBM … to over ten for a CXL card") is concrete.
- The five "bought … paid in …" lines are a list, but an earned one. They restate 1.4's ladder promise ("Each step buys
  … and gives up …") rung by rung, in the order the viewer met them.
- The factories turn ("same factories … a fifth of all DRAM wafers, for under a tenth of the bits … takes bits away
  from every other") is the one genuinely new fact in the final 25 s. It is the right system-level ending, because it
  makes the choices interact. As heard, though, it arrives without a visible link to the 4.5 wafer figure that set it
  up (m4).
- The closing line echoes the opening's number and cell and lands the title's thesis: "Two hundred times the
  bandwidth, from the same kind of cell: what you choose is the wire." It is strong. Do not touch it.

## Recurring devices

| Device | Uses | Verdict |
|---|---|---|
| **The job** (70 GB model, tokens/s ceiling) | Set up in 0.2. Yardstick 9 in 2.1 ("keep that number"). Then 7 (2.2), 23 (2.6), "cannot hold" and 25 (3.3), 8 (3.5), peak 113 (4.3), 0.5 (5.1). It turns into "seconds to read" in 6.1. The many-users branch of 0.2 pays off in 5.3 and 6.1. | **Earns its place.** It is the spine: a single number that rises and falls with each wire choice, said as a ceiling every time. The tick marks carry the comparisons, so the speech stays light. Peaking in 4.3 and collapsing in 5.1 gives the act structure an arc. |
| **The ladder** | Named in 1.4. "Next rung" (3.1), "The last rung" (4.1), "the ladder's far end" (5.1), "the near end" (5.2), "several rungs … at once" (6.1), laid on its side (6.1 screen). | **Earns its place.** It is the table of contents the viewer can hear. Act 5's "past both ends" only works because of it. |
| **The wire card** | Filled for DDR5 in 2.7 (the reference row), then GDDR7 (3.3), LPDDR5X (3.6), HBM3E (4.3) and CXL (5.1, silent). Its colours carry onto the 6.2 map. | **Earns its place.** The spoken verdicts use one formula ("On the wire card: one …, N times a server module's bandwidth, …, soldered/replaceable/bonded"), short enough to work as a rhythm. Keep the CXL card silent; the job line already does the speaking. |
| **Seconds to read the whole memory** | Spoken only in 6.1 ("now time one read of a whole tank") and 6.2 (the diagonals). | **Earns its place, narrowly.** It comes late, but it is explicitly derived from the job, so it reads as the job's last form, not a new device. The two-tank picture ("a thirtieth of a second … about a second") makes it intuitive. No earlier planting is needed. |
| Minor devices: corner eye and rate dial (2.2–2.6); the 0.1 bars returning (4.3, 6.2); the 1.4 compute die returning (5.3); "Remember this buffer" (2.4 → 2.6); the 1.3 rule (→ 2.5, 4.3); "rows open no faster" (1.3 → 4.4); "half a server's cost" and "160 pins" (2.1/2.7 → 5.1) | | All are callbacks with a payoff. None is decorative. |

## Entry and exit of each memory type

| Type | Enters as the answer to | Leaves with the cost (spoken unless noted) |
|---|---|---|
| DDR on DIMMs (2.1) | capacity you can add | loads → speed (2.2); pins, energy (2.7) |
| RDIMM / RCD (2.3) | command-wire loads | a chip, a clock of delay, an RCD per speed step |
| CKD, UDIMM/SODIMM (2.3) | screen only | screen only (acceptable) |
| LRDIMM (2.4) | data-wire loads with three modules | delay, power, price; then dropped in DDR5 |
| DDR5 two-channel module, ECC, on-die ECC (2.5) | the atom rule | check chips: a quarter instead of an eighth |
| MRDIMM (2.6) | each core's falling share of bandwidth | ten chips, power, price, one module per memory channel |
| 3DS (2.7) | capacity behind one load | "Stacking has a price; HBM will show it in full" (paid in 4.5) |
| GDDR7 (3.1–3.3) | bandwidth for a graphics card | transceiver power (3.1), capacity, wafer (3.3) |
| PAM3 (3.2) | symbols too short for NRZ | symbols faster than PAM4's |
| Clamshell (3.3) | the capacity cap | "bandwidth does not" double |
| LPDDR (3.4) | a phone's battery and idle memory | reach and capacity |
| LPDDR in the package (3.5) | bandwidth from phone memory | capacity fixed at build; edge pins |
| CAMM2 / LPCAMM2 / SOCAMM2 (3.6) | no connector, fixed capacity | one package per channel, no second module, 1.5–2 TB against 3–6 TB |
| DDR6 (3.4) | preview: borrows ground termination | none (a preview; acceptable) |
| Wide I/O (4.1) | bandwidth by width | the cost of its TSVs → little use |
| HBM (4.1–4.5) | bandwidth past the board's ring | edge, height, heat, yield, density, ≈ 3× wafer; not replaceable |
| HBM4 (4.6) | a full edge | none spoken (declined in r7; it inherits 4.5) |
| SPHBM4 (4.6) | reach without silicon | **screen only** (m3) |
| CXL (5.1) | idle bytes, pin shortage | latency, energy per bit |
| SRAM (5.2) | no off-chip wire | density |
| PIM (5.3) | the narrow exit | bits, weak transistors; helps less with many users |
| Flash (6.1) | overflow capacity | hundreds of times slower; wears with writes |

## Findings by severity

### Blocking
None.

### Major
None.

### Minor

**m1. The pull from Act 3 into Act 4 states a ceiling but no need.** (3.6, last cue) "The widest ring of graphics
memory today stops at about one point eight terabytes per second." Every other act ends on a question or a problem
the viewer wants answered: 0.2 "why not make the chip itself faster?", 1.4 "Start with the longest…", 2.7 "what if each
wire had just one chip?", 4.6 "memory leaves the processor's board", 5.3 "the biggest machines combine several". This
one ends on a fact. After a silent title card, 4.1 opens by answering a question that was never asked. The viewer is
not lost, because the previous line explains why boards cap wires, but the act boundary loses its tension at the
two-thirds mark, where a lift is most needed.
*Fix (+10 words):* "The widest ring of graphics memory today stops at about one point eight terabytes per second. How do you put
several times that beside one processor?" This gives two cues, the second new. Alternatively, append the question to
the same cue. 4.1's "The last rung gets bandwidth a different way" then answers it directly, and 4.4's "it alone puts
several terabytes per second … beside one processor" closes the loop.

**m2. In 2.5 the on-die ECC line separates "the split" from its cost.** Order now: split (cue 3) → ECC defined
(cue 4) → "Inside each die, DDR5 added a second level…" (cue 5) → "And the split doubles the check chips." (cue 6). The
"And" after the on-die line makes the doubling sound like a consequence of on-die ECC. "The split" now points back
three cues, about 15 s. 2.5 is also the stretch where Act 2's momentum is lowest.
*Fix (+1 word, reorder only):* cues 1–4 unchanged, then "And the split doubles the check chips." / "To survive a whole
chip failing, each channel needs its own two check chips, a quarter more chips instead of an eighth." / "Inside each
die, DDR5 also added a second level, because smaller cells produce more single weak bits." Swap screen items 3 and 4 to
match. Item 5 ("both levels: about a third more bits than data") lands on the new last cue, so the scene still ends on
a cost.

**m3. SPHBM4 leaves without a spoken cost.** (4.6) "That needs no silicon under the wires and reaches farther, so
stacks can sit back from the processor's edge." The story rule says each type enters "as an answer to a problem, with
what it gives up". The cost ("faster wires need stronger transceivers: more I/O energy per bit [estimate]") is on
screen only, after r8. Heard alone, SPHBM4 sounds like a free lunch, the one type in the video that is. The viewer was
taught in 3.1 that fast wires cost transceiver power, so a six-word clause recalls that lesson instead of introducing
a new one.
*Fix (+6 words):* "That needs no silicon under the wires and reaches farther, so stacks can sit back from the processor's edge,
at a cost in transceiver energy." It is tagged [estimate] as on screen. If the triage owner keeps estimates out of
speech for this line, keep the screen label and record the exception.

**m4. The factories turn arrives in the final 25 s without a visible link to its setup.** (6.2) "And all of these
DRAMs share one kind of cell and the same factories." / "HBM was forecast to take about a fifth of all DRAM wafers,
for under a tenth of the bits." The setup is 4.5's "a gigabyte of HBM takes about three times the wafer". That was 12
minutes earlier, and it is not recalled. As heard, the coda introduces a new economic argument just as the viewer
expects the recap to finish.
*Fix (0 words, screen only):* when the wafer-supply bar (6.2 item 5) appears, bring back 4.5's wafer strip in small
size beside it ("one wafer of HBM … three of standard DRAM, ≈ 3× per GB"), so the eye makes the link the ear does not
need. Do not add a spoken "three times" here: beside "a fifth of wafers for a tenth of bits" it invites arithmetic on a
different basis.

### Nit

**n1. (4.3, last cue) "the successor's eight terabytes per second".** "Successor" was introduced five cues (about
25 s) earlier, before the 200× payoff. *Fix (+1):* "On our job, the newer accelerator's eight terabytes per second
allow at most…"

**n2. (2.4) "it ran at twenty-four hundred instead of twenty-one hundred".** These are bare numbers in speech; the unit
is on the dial only. *Fix (−6, optional saving):* "With three DDR4 modules per memory channel it ran a speed step
faster, paying in delay, power and price." The screen keeps 2,133 → 2,400 MT/s and the eye values.

**n3. (4.4) "Measured on a whole, faster stack, and counted with the processor's end as we did for DDR5 and LPDDR, it
comes to about seven picojoules per bit."** This is the longest cue (27 words), and it is method in speech. *Fix (−5,
optional):* "Measured on a whole, faster stack, and counted as we counted DDR5 and LPDDR, it comes to about seven picojoules
per bit." The scope ("processor's end") stays in the chart footnote. Apply only if accuracy has no objection: J4 chose
this wording.

**n4. (1.3) production.** Hold about a 0.8 s visual beat before "Chips that share one set of command wires form a
channel." The in-die half of the scene (prefetch, pace, banks) and the channel and atom half then read as two steps,
not one 13-cue run. No words change.

**n5. (3.4) production.** Give "So count both the same way, with the same memory per channel, including the
processor's end of the wire." a clear visual reset, with the rails and idle strips clearing before the bars grow. The
2:12 scene then plays as "why LPDDR is frugal" followed by "the bill". No words change.

## Word ledger

| Item | Scene | Change | Words |
|---|---|---|---|
| m1 | 3.6 | add the question pull ("How do you put several times that beside one processor?") | +10 (+1 cue if split) |
| m2 | 2.5 | reorder; add "also" | +1 |
| m3 | 4.6 | ", at a cost in transceiver energy" | +6 |
| m4 | 6.2 | screen callback only | 0 |
| n1 | 4.3 | "successor's" → "newer accelerator's" | +1 |
| n2 | 2.4 | "a speed step faster" | −6 |
| n3 | 4.4 | shorter method clause (optional) | −5 |
| **Net, all applied** | | 4,238 → **4,245** | **+7** (within the 4,250 cap) |

Optional deeper cuts, only if a runtime nearer 30 min is wanted (none is needed for the story):

| Scene | Cut | Saves |
|---|---|---|
| 4.2 | "HBM3E, a faster HBM3, is rated near ten gigabits per second per pin; a current accelerator runs it below eight." / "Far slower than GDDR7, but a thousand per stack, and eight stacks in one package." → "Each wire runs far slower than GDDR7's, but there are a thousand per stack, and eight stacks in one package." (the rate stays on screen; 4.3's "one and a half times as fast as a DDR5 pin" still lands) | ≈ 17 |
| 4.1 | "Mobile chips tried it first: Wide I/O, a JEDEC standard from 2011, stacked a DRAM die on the processor." / "It saw little use; TSVs were then estimated at forty percent or more of a stacked device's cost." → "Mobile chips tried it first, in 2011, but its TSVs were then estimated at forty percent of the cost." | ≈ 17 |
| 0.2 | "Measured machines reach about sixty to eighty percent of it." → screen only (the validation strip stays) | 10 |

## Counts

- Blocking: 0
- Major: 0
- Minor: 4 (m1–m4)
- Nit: 5 (n1–n5)

## The three most important fixes

1. **m1:** End Act 3 on a question ("How do you put several times that beside one processor?"), so the HBM act opens
   on a felt need, like every other act.
2. **m3:** Say SPHBM4's cost aloud (", at a cost in transceiver energy"), so no memory type leaves the story free.
3. **m2:** Reorder 2.5 so "the split doubles the check chips" follows the split and the ECC definition directly, with
   on-die ECC as the scene's last line.
