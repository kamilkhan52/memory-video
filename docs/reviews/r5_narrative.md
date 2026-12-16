# Review round 5: narrative and pacing

Reviewer: fresh narrative and pacing reviewer, round 5. Input: `docs/reviews/r5_viewer_copy.md` (draft 5, 4,093
words, 254 cues) and the brief in `ops/prompts/script_review.md` (common header and section 4). No other review file
read; no web search.

## Verdict

The story holds from start to finish. The thesis is stated in the first minute ("the difference is not in the cells
but in the wires"), the ladder spoken at 1.4 is a real spine (shared, private, thousands of short wires, then past both
ends, then all rungs in one machine), and every act ends with a pull into the next. The "same cell" thread is kept
alive by callbacks that each add something new: rows open at the same speed (1.2), the array-to-pins energy is the same
(3.4), an HBM2 row opens no sooner (4.4), and only a few tens of nanoseconds of a load are the DRAM (5.1). The 200x hook
is paid off at about 22:20 with "Now the opening adds up", and the close returns to it. I found nothing blocking. Two
findings are major: the last act swaps in a new measuring device without connecting it to the job, and one memory type
(SOCAMM2/LPCAMM2) leaves the stage with no spoken cost, which breaks the video's own rule. The rest are tightening and
ordering.

## Timeline (cumulative scene targets)

| Act | Spans | Peaks | Dips |
|---|---|---|---|
| 0 | 0:00–2:10 | hook, 200x (0:10) | 0.2 middle (validation, KV cache) |
| 1 | 2:10–6:30 | "same cell, rows open at the same speed" (4:00) | 1.3 (1:35, densest scene so far) |
| 2 | 6:30–13:15 | eye closing 160→100→60 mV (8:15); MRDIMM "the buffer came back" (12:05) | 2.3–2.5 (9:00–10:50): RCD, RDIMM, CKD, LRDIMM, ECC in two minutes |
| 3 | 13:15–19:30 | 1.8 TB/s ring (14:10); LPDDR energy (17:00) | 3.2 last line; 3.4 accounting middle |
| 4 | 19:30–26:15 | 200x payoff (22:20); "closeness saves the wire" (23:30) | 4.3 tail (per-die); 4.4 method line |
| 5 | 26:15–29:25 | CXL latency split; SRAM rack < one HBM | none significant |
| 6 | 29:25–31:55 | recap; wafer turn; closing line | 6.2 diagonal recital |

Job readings fall at about 7:20, 8:45, 12:05, 16:00, 18:30, 22:00 and 27:35: a good rhythm, except a 5.5-minute
gap after 0.2 (all of Act 1) and none in Act 6.

## Findings

### Major

**N1. 6.1, 6.2: a new measuring device in the last 2.5 minutes, not connected to the job; the job thread never
closes.**
Quoted: 6.1 "The HBM can be read whole in about a thirtieth of a second; the LPDDR takes about a second." and 6.2 "The
diagonals, like the rack's two tanks, show how often each byte can be touched."
Problem: the job (time to read 70 GB once per token) has been the measuring stick for 25 minutes, and the viewer is
trained on it. In Act 6 it disappears and "seconds to read the whole memory" replaces it with no bridge, even though it
is the same idea: one read of a whole memory instead of one read of the model. 5.1 even sets it up: "about one token
every two seconds" is a seconds-to-read number. Without the link, the map's diagonals, the device the ending rests on,
read as a new metric introduced at the last minute, and the job ends on CXL's 0.5 tokens/s, its weakest reading. The
6.2 wording also answers "how often" with a duration ("hundredths of a second"), which takes a moment to invert.
Fix (about +15 words, −6 in 6.2):
- 6.1, insert after "Two tanks of nearly equal size, with very different pipes.":
  "Our job timed one read of the model; now time one read of a whole tank."
- 6.2, replace "The diagonals, like the rack's two tanks, show how often each byte can be touched." with:
  "The diagonals mark the time to read a whole memory once, as for the two tanks."
- 6.2, merge the two recital lines (see N11).
Both devices then end as one: the job turns into the map.

**N2. 3.6: SOCAMM2 leaves with no spoken cost; the thesis rule breaks once.**
Quoted: "On the wire card: three times a server module, with module-sized capacity, and replaceable again."
Problem: every other choice in the video names what it pays. This one ends on three wins (bandwidth, capacity,
serviceability), and the scene's own claim ("still at the price of one package per channel") stays on screen only. A
viewer outside memory will reasonably conclude that SOCAMM2 beats the DDR5 RDIMM everywhere and wonder why servers still
use DIMMs. That works against the thesis stated at 0.1 and 1.4.
Fix (about +20 words): keep the verdict, then add the cost before the act-closing line:
"On the wire card: three times a server module's bandwidth, module-sized capacity, and replaceable again."
"What it keeps from LPDDR is the limit: one package per channel on a short path, so no second module can share the
wire."
(Wording uses only what the On screen notes already state: "1 package per channel" and "where platform signal
integrity allows".)

### Minor

**N3. Whole script: running time sits at the top of the band, and the synthesized audio will likely exceed it.**
4,093 words is about 32.0 min at 128 wpm. The word-count note expects 5–10 s over in each of five acronym-heavy scenes,
which puts the audio at about 32.4–32.8 min. The edits below are roughly neutral (about −30 net, table at the end). If
the first audio pass comes in over 32:30, cut these three in this order: the 2.6 measured line (−19, its bars stay on
screen), the 0.2 validation line reworded to "Real machines reach about eighty percent of it." (−3), and the 6.1 flash
line shortened (N-ledger, −6). Do not cut whole scenes: each one either sets up a later payoff (2.4 for the 2.6 buffer,
4.1 for the TSV cost, 1.4's die for 5.3) or is a choice with a cost on the thread (3.2).

**N4. 2.5 restates what 1.3 and 2.1 already said; the rule's payoff is not a reveal, and the scene ends flat.**
Quoted: "DDR5 then rebuilt the module around the atom." / "A sixteen-beat burst on all sixty-four wires would return
two cache lines." / "So each sub-channel works alone, with its own commands, returning one line." Last line: "Inside
each die, DDR5 added a second level of ECC, because smaller cells produce more single weak bits."
Problem: by 2.5 the viewer has heard about the sub-channel split twice (1.3 "A server module carries two, so DDR5 calls
each a sub-channel", 2.1 "one channel of two sub-channels"). The third pass should be a callback to "watch for that rule",
not a restatement. The scene then ends on an aside (on-die ECC) instead of on the cost, and 2.6 has to start with
"Meanwhile".
Fix (about −5 words): open with the callback, and move on-die ECC before the cost so the scene ends on it:
"Here is that rule from inside the die at work."
"Sixteen beats on all sixty-four wires would return two cache lines, so each sub-channel works alone."
"Server modules have long carried extra chips for error correction, ECC: check bits that find and fix flipped bits."
"Inside each die, DDR5 added a second level, because smaller cells produce more single weak bits."
"And the split doubles the module's share: to keep whole-chip protection, each sub-channel needs its own, a quarter more
chips instead of an eighth."

**N5. 4.3: the climax is diluted; the scene ends on a second per-die basis instead of a high point.**
Quoted: "Each die that answers drives two hundred and fifty-six wires to a DDR5 chip's eight: forty to fifty times the
bandwidth while it answers." / "Shared over all twelve dies, it is still about fifteen times."
Problem: 4.3 is the longest scene (1:45, 13 cues) and does three jobs: mechanism, the wire card and job reading, and
the 200x payoff. The payoff ("Now the opening adds up") is the emotional peak of the video, but it is followed by two
more ratios on two bases, so the scene trails off. The job reading (113 tokens/s), the job's highest point, is buried
before the payoff.
Fix (about −19 words): reorder to mechanism → capacity → payoff → one per-die line → wire card → job, and speak one
per-die basis (both stay on screen, item 9):
"Even per die, shared over all twelve, a stack delivers about fifteen times a DDR5 chip."
then the wire card line, then close on:
"On our job, that accelerator allows at most about a hundred and thirteen tokens per second, thirteen times the
server socket."
(113 ÷ 8.7 = 13. If the architect review wants the answering-die basis spoken, keep it and drop the shared basis
instead; one is enough by ear.) In the storyboard, give the payoff its own visual reset ("the two bars of 0.1 return")
so the scene plays as two beats.

**N6. 4.4: a methods sentence in the narration, at the scene's key turn.**
Quoted: "About seven picojoules per bit, counted like the bars before: whole stacks, measured at a higher rate, where
the study modelled a bare stack."
Problem: three scope qualifiers in one spoken line, right where the viewer needs to hear the verdict. The caveat
matters (why 4 becomes 7), but the On screen note (item 5) already carries it in full.
Fix (−8): "Counted like the bars before, for whole stacks running faster: about seven picojoules per bit."

**N7. 4.6: HBM4 enters as a spec, not as an answer; the new parts leave with no cost.**
Quoted: "The current standard, HBM4, doubles the wires to two thousand and forty-eight."
Problem: 4.5 has just set the problem (the beachfront is full; height, heat and yield are bounded). HBM4's doubling and
SPHBM4's reach are the two answers to the width limit, but the narration does not say so, so 4.6 sounds like a
product update. The logic-process base die and the serializer cost something (logic wafers, serializer power); neither
is said.
Fix (+8): "With the edge full, each stack must carry more: the current standard, HBM4, doubles its wires to two thousand
and forty-eight." If a sourced cost exists in the notes for the logic base die or the serializer, add a half-line;
if not, leave it, since the "bounded on every side" list in 4.5 covers the stack's price.

**N8. 3.3: the GDDR section ends on a hedge; the wire-card verdict is buried mid-scene.**
Quoted: "Speed also costs silicon: a gigabyte of GDDR7 reportedly takes about one point seven times the wafer of
standard DRAM, though the report gives no breakdown."
Problem: the last thing heard about GDDR is "though the report gives no breakdown"; the act then cuts to LPDDR with no
bridge. The strong summary ("one chip, twice a server module's bandwidth, a few gigabytes, soldered for good") sits two
lines earlier.
Fix (−6): move the wafer line before the wire-card line and drop the hedge clause from speech (keep it on screen as
"no breakdown given"): "Speed also costs silicon: a gigabyte of GDDR7 reportedly takes about one point seven times the
wafer of standard DRAM." Then close the scene with the wire card. 3.4's opener ("also runs short, soldered wires, but
spends them on energy rather than top speed") then works as the bridge.

**N9. 3.1 → 3.2: abrupt cut into signalling theory.**
Quoted: 3.1 ends "Together: about eighteen hundred gigabytes per second."; 3.2 starts "Ordinary signalling, called
NRZ, uses two levels: one bit per symbol."
Problem: the viewer is not told why the video turns to symbol levels. The last line of 3.2 is also hard to follow
by ear: "Once the symbol rate is down, a board's noise and reflections hurt more than the remaining loss, so the taller
eye won."
Fix (+7, −7): open 3.2 with "Speed like that strains the signal itself." End it with "At those rates, noise and
reflections mattered more than loss, so the taller eye won."

**N10. 3.4: the comparison is spoken reference-last, and DDR6 interrupts the mechanism.**
Quoted: "Put LPDDR5X on a module with as much memory per channel, and our model gives about six and a half." / "A DDR5
server module: about twenty-two, ..." and "DDR6, previewed in late 2026, borrows that ground-terminated wire."
Problem: everywhere else the DDR5 module is the reference spoken first. Here the viewer hears 6.5 before knowing what
it is compared with. The DDR6 line sits between the termination mechanism and the idle mechanism, so the energy
argument is split in two.
Fix (0 words): order the bars DDR5 (22) → LPDDR5X module (6.5) → in the package (under 5). Move the DDR6 line to just
after "That is why phones, whose memory waits most of the time, use it." and change "that" to "its": "DDR6, previewed in
late 2026, borrows its ground-terminated wire." This also gives the scene a forward-looking end beat before "The price
is reach and capacity".

**N11. 6.2: the last 90 seconds dip on a four-number recital.**
Quoted: "Hundredths of a second for HBM and GDDR, up to about a second for LPDDR." / "Seconds for a server socket, and
over ten for one CXL card: room for bytes that sit idle."
Problem: four numbers in two cues, right before the recap, which is the strongest writing in the video. The bands are
on screen.
Fix (−6): one cue: "Hundredths of a second for HBM and GDDR, about a second for LPDDR, seconds for a server socket, over
ten for a CXL card." Then go straight to the recap.

**N12. 0.2 → 6.1: "KV cache" is named once and never used again.**
Quoted: 0.2 "but each keeps its own working memory, the KV cache." 6.1 "The model and active conversations sit in the
HBM; overflow conversations can move to the LPDDR, then to flash."
Problem: a term defined in minute two and dropped. 6.1 is its payoff (capacity buys users), and that is where it
should be named.
Fix (+4): 6.1 "The model and the KV caches of active conversations sit in the HBM; overflow moves to the LPDDR, then to
flash." (Or drop the term in 0.2 and keep "its own working memory".)

**N13. Act 1: 5.5 minutes with no job reading; the stake goes quiet before the first memory type.**
Quoted: 1.4 "The exit, the channel, is the bottleneck: its bandwidth is data wires times bits per second per wire, over
eight."
Problem: the first variant (DDR) arrives at 6:30, more than a fifth of the runtime in. Act 1 is needed for the "same
cell" thesis, but the job introduced at 1:00 is not used again until 7:20. One line keeps the stake alive.
Fix (optional, +16; pay for it with N3's optional cuts): after the formula line in 1.4: "For our job, that exit is
everything: every byte of the model passes through it once per token."

**N14. 2.3–2.5: the run of fixes is the act's weakest stretch (RCD, RDIMM, CKD, LRDIMM, ECC in about 2 minutes).**
Quoted: "PC modules have no RCD; from about sixty-four hundred, their clock, the fastest wire reaching every chip, gets
its own driver: the CKD."
Problem: five acronyms in about two minutes, and the job counter does not move. The corner eye and rate dial carry the
thread on screen, which is right. The CKD line is the one aside that ties least to the scoreboard. It is a JEDEC part
and should stay, but shorter.
Fix (−4): "Desktop and laptop modules have no RCD; from about sixty-four hundred, only their clock, the fastest wire,
gets a driver: the CKD." In the storyboard, make each fix move the corner dial or eye visibly as it is named (2.3
already does; 2.5 should show the dial unchanged while the ECC bars grow, so the cost reads as a cost).

### Nits

**N15. 5.3 → 6.1: echo.** "the machines that matter most use several at once." then "A large AI system uses several
rungs of the ladder at once." Fix: 5.3 "No single answer wins; the biggest machines combine them."

**N16. 6.2: "And all of them share one cell and the same wafers."** This line comes just after 6.1 drew SRAM and flash
tiers, which do not share the cell. Fix: "And all of these DRAMs share one cell and the same wafers."

**N17. 6.2 On screen 1: "All wire cards fly onto one chart"**, but the map points are machines, not cards (Detail).
Fix: "the family colours of the wire cards carry onto one chart of machines", so the viewer does not try to find each
card's row as a point.

**N18. 4.6 → 5.1: two motivations back to back.** 4.6 pulls CXL in as the extreme of "fewer, faster, longer wires"
(a technology push); 5.1 opens with idle rented memory (a problem). Both are fine, but the second makes the first
redundant. Optional: end 4.6 on "...and memory can leave the processor's board entirely." and let 5.1's problem do
the motivating.

**N19. 5.1: the CXL wire card fills on screen but is the only card with no spoken verdict.** Acceptable, since the job
line does the work. Optional, for symmetry: "On the wire card: less bandwidth than a server module, more gigabytes, and
replaceable."

## Recurring devices

- **The wire card: earns its place.** The four spoken verdicts (2.7, 3.3, 3.6, 4.3) are short, parallel ("soldered
  for good" / "bonded for good" / "replaceable again") and always against the same DDR5 reference, which is the right
  discipline. It also feeds the final map. Watch two things: the SOCAMM2 verdict needs its cost (N2), and the
  card-to-map handoff should not imply that cards become points (N17).
- **The job (measuring stick): earns its place, with the best payoffs of any device.** The "keep that number" set-up
  at 2.1, the drop to 7 from sharing, the MRDIMM 23, "cannot hold the model at all" (3.3, the capacity side), "nearly
  the server socket's nine" (3.5) and 113 (4.3) make every family's trade concrete. Two gaps: Act 1 (N13, optional)
  and the ending (N1). As written, its last reading is CXL's 0.5 tokens/s and it never comes back.
- **Seconds to read all: earns its place only with the bridge.** It is the right device for the map, because its
  diagonals turn capacity against bandwidth into one reading. Introduced cold in 6.1, it is a new idea in the last
  150 seconds. With the one-line bridge from the job (N1), it becomes the job's final form rather than a replacement.
- **The ladder: the strongest structural device.** It is spoken once at 1.4, stepped past in Act 5 and laid on its
  side in 6.1. No change.

## Opening (first 60 s) and ending (last 90 s)

- **Opening: strong.** It opens with a concrete hook (200x), shows the same cell in all four packages, gives the two
  numbers that ground the hook, states the thesis, then the stakes (cost, phone power, AI speed) and the trade-off
  promise, all in 65 s. Matching the hook's chip-against-stack comparison with "a dozen dies on a base die", plus the
  on-screen "per die: see Act 4", heads off the obvious expert objection without slowing the hook. 0.2 is denser
  (11 cues, six ideas); the validation line could be shortened (N3).
- **Ending: strong recap and a good final turn**, provided N11 removes the number recital in front of it. The five
  parallel "bought / paid" lines are the best-written passage in the script. The wafer line turns the "same cell"
  thesis into a consequence (choosing a wire takes bits from every other machine), set up by 3.3 (1.7x) and 4.5 (3x).
  The last line bookends 0.1. With N1, the job also gets a close.

## Act endings (pulls)

All six work: "The answer starts inside the cell." / "Start with the longest, most shared wires." / "what if each wire
had just one chip?" / "those carry only so many." / "to the far end of a serial link." / "the machines that matter most
use several at once." No change, except the echo in N15.

## Each type: enters as an answer, leaves with a cost

| Type | Problem it answers | Spoken cost |
|---|---|---|
| DDR on DIMMs | capacity you can add | loads → speed (2.2) |
| RDIMM / RCD | command-wire loads | a chip, a clock, a new RCD per step |
| CUDIMM / CKD | clock edges at high rate | not spoken (minor; N14) |
| LRDIMM | data-wire loads | delay, power, price |
| DDR5 sub-channels | the fixed atom | ECC share doubled |
| MRDIMM | bandwidth per core | chips, power, price, 1 module per channel, both ranks busy |
| 3DS | capacity behind one load | deferred to HBM (good set-up) |
| GDDR7 | bandwidth | capacity, silicon, transceiver power |
| PAM3 | symbol rate | faster symbols than PAM4 |
| LPDDR5X | energy | reach, capacity |
| LPDDR in the package | bandwidth from many channels | fixed capacity, edge pins |
| CAMM2 / LPCAMM2 / SOCAMM2 | fixed capacity | **not spoken (N2)** |
| Wide I/O | bandwidth in mobile | TSV cost |
| HBM | TB/s plus hundreds of GB beside one processor | stacking bounds, wafer, serviceability |
| HBM4 / SPHBM4 | (should be: edge full, N7) | not spoken |
| CXL | idle bytes, pins | latency, energy |
| SRAM | no off-chip wire | area |
| PIM | the narrow exit | bits, weak transistors |
| Flash | overflow | slow, wear |

## Word ledger for the proposed edits

| Finding | Δ words |
|---|---|
| N1 bridge (6.1) and diagonal line (6.2) | +15, −2 |
| N2 SOCAMM2 cost | +20 |
| N4 2.5 callback | −5 |
| N5 4.3 per-die and job | −19 |
| N6 4.4 method line | −8 |
| N7 4.6 problem | +8 |
| N8 3.3 hedge | −6 |
| N9 3.2 in and out | 0 |
| N11 6.2 recital merge | −6 |
| N12 KV cache | +4 |
| N14 CKD line | −4 |
| 6.1 flash line: "Flash answers hundreds of times slower and wears with every write: it holds what is written once and read later." | −6 |
| **Net** | **about −9 (→ about 4,084)** |
| Optional, if the audio runs over 32:30: 2.6 measured line (−19), 0.2 validation reworded (−3); N13 (+16) only if paid for | |

## Counts

- Blocking: 0
- Major: 2 (N1, N2)
- Minor: 12 (N3–N14)
- Nit: 5 (N15–N19)

## The 3 most important fixes

1. **N1:** bridge the job into "seconds to read the whole memory" in 6.1 ("Our job timed one read of the model; now
   time one read of a whole tank.") and reword the 6.2 diagonal line, so the video's measuring stick turns into the
   final map instead of being replaced by a new metric in the last 2.5 minutes.
2. **N2:** give SOCAMM2/LPCAMM2 its spoken cost in 3.6 ("What it keeps from LPDDR is the limit: one package per
   channel on a short path, so no second module can share the wire."), the one place the thesis rule breaks.
3. **N5 with N6 and N11:** clear the clutter around the three peaks. 4.3 ends on the job's high point (113, thirteen
   times the socket) after one per-die line; the 4.4 method sentence becomes one clause; the 6.2 recital becomes one
   cue before the recap. This is also where the running time is recovered.
