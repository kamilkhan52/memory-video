# Round 6: narrative and pacing review (draft 6)

Reviewer: fresh narrative and pacing reviewer. Inputs: `docs/reviews/r6_viewer_copy.md` and the brief in
`ops/prompts/script_review.md`. No other review files read.

## Verdict in one paragraph

The thread holds from the first line to the last: "same cell, different wires", with each family brought in as a
choice of wire. The ladder, the job counter and the wire card give the viewer something to hold onto. Every act ends
with a pull into the next. Nothing here is blocking. Three findings are major. (1) LPDDR enters before the problem it
solves. (2) The climax of 4.3 piles up seven multipliers against four different references. (3) The final device,
"seconds to read the whole memory", is drawn and listed but its meaning is never said. All three can be fixed for
about zero net words. Timing is inside the budget (4,127 words, about 32.2 min) but sits at the top of the window, so
the changes below are balanced to come out near net zero.

## Timing

Cumulative target times, from the table: Act 0 ends 2:10, Act 1 6:30, Act 2 13:25, Act 3 19:40, Act 4 26:40, Act 5
29:45, Act 6 32:15. Act lengths are well balanced: Acts 2, 3 and 4 run 6.2–7.0 min each, Acts 5 and 6 are short
codas. Pause arithmetic: 257 cues give about 2.2 min of pauses, so the voice must speak at about 138 wpm. That is
plausible, but acronym tokens (LPDDR5X, SOCAMM2, HBM3E, MRDIMM) each count as one word and take 4–7 syllables. The
heaviest scenes are 3.4, 3.6, 4.3 and 6.1; synthesize them first. The job readings land at about 7:40, 8:55, 12:15,
16:00, 18:35, 22:55 and 28:00, 1.5–5 min apart. That spacing is good.

## First 60 s (0.1)

Strong. The first line is a concrete mystery ("two hundred times"). By 0:35 the cell is shown to be the same, by
0:50 the thesis is stated, and the stakes (cost, phone power, AI speed) follow. Each stake is paid off later: 2.1 for
cost, 3.4 for phone power, the job counters for AI speed. One weakness: the hook answers its own mystery at once and
leaves no open question for the next 31 minutes (m1).

## Last 90 s (end of 6.1, then 6.2)

The bookend works: the map, then the five-line "bought / paid" litany, which is the right use of a list (a recap in
parallel form, in act order), then the wafer twist, then the 200× line and the title card. The wafer twist ("the wire
chosen for one machine takes bits away from every other") is earned: it is set up by the wafer ratios in 3.3 and 4.5.
It is the strongest new thought of the ending; keep it. The weak spot is the map itself (M3).

## Recurring devices

- **The job (measuring stick).** Earns its place clearly. Seven readings, always "at most", one reference tick
  ("keep that number"), a real arc (9 → 7 → 23 → 25 → 8 → 113 → 0.5). It is absent from 5.2–5.3, where one phrase
  would tie PIM to it (m11).
- **The wire card.** Earns its place. It is introduced at the right moment (end of Act 2, once there is something to
  compare), and the spoken verdicts escalate cleanly (reference, 2×, 3×, 20×) with the cost word last ("soldered for
  good", "replaceable again", "bonded for good"). Its colours carry into the 6.2 map. No change, except the job line
  that follows the HBM verdict (M2).
- **Seconds to read the whole memory.** This is the late transform of the job, bridged well in 6.1 ("Our job timed
  one read of the model; now time one read of a whole tank"). But it arrives in the last three minutes and the
  narration never says what a short or long time *means*. It does not yet earn its place (M3).
- **The ladder.** Set up well in 1.4 and paid off in 5.1 and 6.1, but never named while the viewer climbs it (Acts
  2–4). It costs almost nothing to say "rung" at the act openings (m4).

## Entry and exit of each memory type

Every type enters as an answer to a problem and leaves with its cost: RDIMM, LRDIMM, the DDR5 split, MRDIMM, 3DS,
GDDR, PAM3, clamshell, the many-channel LPDDR, CAMM2/LPCAMM2/SOCAMM2, Wide I/O, HBM, CXL, SRAM, PIM and flash. The
exceptions: LPDDR's problem comes after its answer (M1). HBM4 and SPHBM4 leave without a cost (m8). The CKD gets no
cost, which is acceptable for one clause.

---------------------------------------------------------------------------------------------------------------------

## Findings

### Major

**M1. 3.4: LPDDR enters before its problem.**
Quoted: "Phone memory, LPDDR, also runs short, soldered wires, but spends them on energy rather than top speed." The
problem it answers (a battery, memory that is idle most of the time) arrives eleven lines later: "That is why phones,
whose memory waits most of the time, use it."
*Problem.* The story rule is answer to a problem, then cost. 3.4 is the longest scene in Act 3 (1:40). As written,
the viewer hears a list of mechanisms (0.5 V, ground termination, idle switch-off) before learning why anyone wants
them. The phone stake from 0.1 ("how much power a phone's memory draws") is the natural opener, and it is wasted at
the end of the scene.
*Fix.* Open with the problem and drop the late "that is why" line.
- Insert before line 1: "A phone's problem is the opposite of a graphics card's: a small battery, and memory that
  waits most of the time." (+20)
- Line 1 becomes: "Its memory, LPDDR, also runs short, soldered wires, but spends them on energy rather than top
  speed." (−1)
- Delete: "That is why phones, whose memory waits most of the time, use it." (−12). The tenth-load line ("At a tenth
  of full load the gap widens, because that idle power is paid every second") now answers the opening directly. Show
  the phone outline on that line instead.
Net +7 words, ±0 cues.

**M2. 4.3: too many ratios at the climax.**
Quoted run: "a hundred and twenty-eight times as many" / "about one and a half times as fast" / "about two hundred
times" / "Per die, that is forty to fifty times a DDR5 chip while its rank answers." / "Shared over all twelve dies,
still about fifteen times." / "twenty times a server module's bandwidth" / "thirteen times the server socket."
*Problem.* Seven multipliers in eight lines, against four references (a chip, a die, a module, a socket). This is
the payoff of the opening hook, and it reaches the ear as a jumble. The last two collide outright: "twenty times a
server module" is followed at once by "thirteen times the server socket". A viewer who does not track module against
socket will hear HBM get worse within one sentence. "While its rank answers" needs the rank concept from three lines
earlier, mid-arithmetic.
*Fix.* Keep 128 × 1.5 ≈ 200 (the payoff), one per-die figure and the card verdict. Anchor the job reading to the
number the viewer was told to keep.
- Replace the two per-die lines with one: "Even shared over all twelve dies, that is about fifteen times a DDR5 chip
  per die." (−7, −1 cue; the 39–49× "per answering die" stays on screen, item 7)
- Job line: "On our job, that accelerator allows at most about a hundred and thirteen tokens per second, against the
  server socket's nine." (±0; the "≈ 13×" stays on the tick label)
Net −7 words, −1 cue.

**M3. 6.2: the closing device is never interpreted.**
Quoted: "The diagonals mark the time to read a whole memory once, as for the two tanks." / "Hundredths of a second
for HBM and GDDR, a second or so for LPDDR, seconds for a server socket, over ten for a CXL card."
*Problem.* The scene's Claim says the diagonals "say how often each byte can be touched", but the narration never
says it. The viewer gets four time bands and no "so what". The map is the climax of the synthesis: without one
interpreting clause it reads as a chart of numbers, and the device ("the job's last form") does not pay off. The only
reading on screen is "room for bytes that sit idle" for CXL.
*Fix.* Replace the first quoted line with: "The diagonals mark the time to read a whole memory once: the shorter it
is, the more often each byte can be used." (+5). Optional: end the band line with "…over ten for a CXL card, where
most bytes wait." (+4)
Net +5 (or +9).

### Minor

**m1. 0.1: the hook leaves no open question.**
Quoted: "And each choice of wire buys something by giving something else up."
*Problem.* The opening solves its own mystery at once ("the difference is the wires"). A viewer has no reason to
wait for a second, unanswered question: if one is 200× better, why do the other three exist?
*Fix.* "And each choice of wire buys something by giving something else up: that is why all four still exist." (+7)
This is the question the whole video answers, and 6.2's litany is its answer.

**m2. 0.2: a validation hedge in minute two.**
Quoted: "Measured machines with smaller models reach about eighty percent of that ceiling."
*Problem.* It is a correct and useful caveat, but it slows the setup of the job in the second minute. The strip on
screen already carries the detail.
*Fix.* Use the script's own fallback now: "Real machines reach about eighty percent of it." (−5)

**m3. 2.3–2.5: two minutes of module fixes without the job moving.**
Quoted: "Desktop and laptop modules have no RCD; from about sixty-four hundred, only their clock, the fastest wire,
gets a driver: the CKD."
*Problem.* RCD, RDIMM, CKD, LRDIMM, ECC and on-die ECC come in 2:05 with no job reading. It is the likeliest energy
dip of Act 2. The scenes are short, each ends on a cost, and the corner eye and rate dial keep something moving, so
this is acceptable. Watch it in the draft render.
*Fix.* No word change needed. Make sure the corner rate dial visibly ticks up on the RCD line and the eye reopens on
the LRDIMM line (both are in the On-screen notes). In 2.5, "Here is that rule at work" already re-anchors to 1.3;
keep it.

**m4. 3.1 and 4.1: the ladder is silent while the viewer climbs it; "a third way" is ambiguous.**
Quoted (3.1): "Now remove the sharing." Quoted (4.1): "There is a third way to get bandwidth: many short wires, wide
rather than fast."
*Problem.* The ladder is promised aloud in 1.4 and recalled only in 5.1 and 6.1. In 4.1 the viewer cannot tell what
the first two "ways" were: faster wires? more channels? shared against private?
*Fix.* 3.1: "Next rung: remove the sharing." (+1). 4.1: "The last rung gets bandwidth a different way: many short
wires, wide rather than fast." (±0).

**m5. 4.4: the row-open line sits alone.**
Quoted: "Nor does an HBM2 row open any sooner." / "So closeness saves the wire, not the work inside the memory."
*Problem.* On its own, the latency line reads as a non-sequitur inside an energy argument. Merged, it supports the
conclusion.
*Fix.* "Its rows open no sooner either: closeness saves the wire, not the work inside the memory." (−3, −1 cue)

**m6. 4.4: one line carries three comparisons.**
Quoted: "That is roughly a third of our DDR5 figure and no lower than LPDDR5X, with about a twentieth of the memory
behind each gigabyte per second."
*Problem.* At 25 words it is the densest spoken line of Act 4. "Memory behind each gigabyte per second" is a new
compound unit, heard once at speed.
*Fix (if the budget needs words).* "That is roughly a third of our DDR5 figure, and no lower than LPDDR5X." The
capacity clause stays on screen as the "GB per GB/s" labels (−12). If the clause must stay spoken, make it its own
cue: "And behind each gigabyte per second sits only a twentieth as much memory." (±0, +1 cue)

**m7. 4.4: the scene ends flat on repeated numbers.**
Quoted: "A ring of graphics memory stops today at about one point eight terabytes per second and ninety-six
gigabytes."
*Problem.* These are the third and second hearings of these numbers (3.1, 3.3), and they end a scene. The line
before ("those wires fit along about a centimetre of the processor's edge") is the natural pull into 4.5's "Width:
stacks usually line only two edges".
*Fix.* Swap the last two lines and add a connective. "HBM is chosen because it alone puts several terabytes per
second and hundreds of gigabytes beside one processor." / "A ring of graphics memory stops today at about one point
eight terabytes per second and ninety-six gigabytes." / "HBM gets there because a dozen dies sit behind each thousand
wires, and those wires fit along about a centimetre of the processor's edge." (+3). 4.5 then opens on the edge.

**m8. 4.6: HBM4 and SPHBM4 leave without a cost.**
Quoted: "At most makers its base die moves to a logic process, like a processor's, with lower-voltage transistors
and room to route that many wires." / "That needs no silicon under the wires and reaches farther, so more stacks
could fit around a processor."
*Problem.* These are the only entries since Act 2 that leave without "what it gives up". This breaks the pattern the
viewer has learned.
*Fix.* Only if the fact sheet has a source, add a cost clause, e.g. "…at a logic die's price" (HBM4), or for SPHBM4
"…at the cost of a serializer at each end". If no source exists, add none and leave it as is. Do not invent one.

**m9. 5.1 and 5.2: "the other end" twice, in opposite directions.**
Quoted (5.1): "That steps past the other end of the ladder, beyond the long shared wires." Quoted (5.2): "At the
other end there is no off-chip wire at all: memory on the processor itself."
*Problem.* We arrive from HBM (the short end), jump to the long end, then jump back. Using the same phrase for both
makes the viewer lose orientation on the ladder.
*Fix.* 5.1: "That steps off the ladder's far end, past even the long shared wires." 5.2: "At the near end, past
HBM's short wires, there is no off-chip wire at all: memory on the processor itself." (+4)

**m10. 5.1: two "half" statistics from "one large cloud".**
Quoted (2.1): "in one large cloud, memory can be half a server's cost." Quoted (5.1): "In one large cloud, the
typical virtual machine never touched half the memory it rented."
*Problem.* Twenty minutes apart, two different halves from an unnamed cloud. Viewers will conflate them, or wonder
whether it is the same cloud. Linked, they are stronger: the expensive part is the idle part.
*Fix.* 5.1: "In that same cloud, the typical virtual machine never touched half the memory it rented." (±0) Or, to
make the link explicit: "In that same cloud, where memory is half a server's cost, the typical virtual machine never
touched half of what it rented." (+6)

**m11. 5.3: PIM is not tied to the job.**
Quoted: "That suits one user, where each byte read is used once, and helps less when many users share each read."
*Problem.* This is exactly the job's one-user case, and the recurring device is not invoked.
*Fix.* "That suits our job with one user, where each byte read is used once, and helps less when many users share
each read." (+3)

**m12. 3.2: the closing line is hard to parse by ear.**
Quoted: "With the symbol rate down, a board's noise and reflections mattered more than the remaining loss, so the
taller eye won."
*Problem.* "With the symbol rate down" follows a line saying PAM3's symbols run *faster* than PAM4's. The ear hears
a contradiction before the comparison resolves.
*Fix.* "At these rates, a board's noise and reflections hurt more than the extra loss, so the taller eye won." (−2)

**m13. Whole script: timing headroom.**
*Problem.* 4,127 words is 3 under the ceiling. The acronym-dense scenes (3.4, 3.6, 4.3, 6.1) will probably run long
in audio. The goal says "about 30 minutes", and 32+ is already the upper end.
*Fix.* Time 3.4, 3.6, 4.3 and 6.1 from audio before anything else. If the total is over 32:30, cut in this order:
m6 (−12), the 4.6 "like a processor's" clause (−3), then the 2.6 clause "and the full gain only with both ranks
busy" moved to screen (−8).

### Nit

**n1. 0.2, first line.** "Two numbers describe any memory." This cuts abruptly from the stakes to a definition.
Fix: "To keep score, two numbers describe any memory." (+3) Or leave it; the visual cut can carry it.

**n2. 3.5, the job line.** "On our job, that laptop allows at most about eight tokens per second, nearly the
server socket's nine." The surprise is that a laptop holds the model at all. Fix: "…at most about eight tokens per
second, nearly the server socket's nine, and the model fits." (+4, only if the budget allows)

**n3. 3.6: three CAMM names in three lines.** "CAMM2 … LPCAMM2 … SOCAMM2". This is necessary for the goal's list.
Acceptable, but slow the TTS there, or let the screen label carry "CAMM2" and say "A flat module standard changed
that…".

**n4. 2.4, the setup line.** "Remember this buffer; it comes back." Keep it. The 2.5 interlude between setup and
payoff gives the callback in 2.6 ("came back for bandwidth") the right distance. Do not move 2.5. (Noted because
reordering Act 2 is tempting; it would weaken this pair.)

---------------------------------------------------------------------------------------------------------------------

## Word ledger for the proposed changes

| Change | Δ words | Δ cues |
|---|---|---|
| M1 (3.4 problem first) | +7 | 0 |
| M2 (4.3 ratios) | −7 | −1 |
| M3 (6.2 meaning) | +5 | 0 |
| m1 (0.1) | +7 | 0 |
| m2 (0.2) | −5 | 0 |
| m4 (3.1, 4.1) | +1 | 0 |
| m5 (4.4 merge) | −3 | −1 |
| m7 (4.4 reorder) | +3 | 0 |
| m9 (5.1, 5.2) | +4 | 0 |
| m11 (5.3) | +3 | 0 |
| m12 (3.2) | −2 | 0 |
| **Net** | **+13** (4,140) | −2 |
| with m6 applied | **+1** (4,128) | −2 |

Apply m6 together with the others to stay inside 4,130.

## Counts by severity

- Blocking: 0
- Major: 3 (M1, M2, M3)
- Minor: 13 (m1–m13)
- Nit: 4 (n1–n4)

## The three most important fixes

1. **M3:** in 6.2, say what the diagonals mean ("the shorter it is, the more often each byte can be used"), so the
   closing map lands as a conclusion, not a chart.
2. **M2:** in 4.3, cut the ratio pile-up at the climax (merge the per-die lines; read the job against "the server
   socket's nine" instead of a second "times").
3. **M1:** in 3.4, open LPDDR on the phone's problem (battery, idle memory) and drop the late "that is why phones"
   line.
