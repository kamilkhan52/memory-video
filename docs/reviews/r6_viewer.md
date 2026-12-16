# Round 6: no-context viewer report

Reviewer: fresh no-context viewer (a capable engineer outside memory). Input: `docs/reviews/r6_viewer_copy.md` only
(narration as heard, On-screen notes as seen; Detail lines and header conventions skimmed, not judged). Brief:
`ops/prompts/script_review.md` section 3 and the round-5 calibration. Date: 2026-12-16.

## Overall

The thread holds from start to finish: same cell, different wires, one job that keeps score. The ladder (1.4) is the
best device in the video, because each later act knows which rung it is on. The job counter (9 → 7 → 23 → 25 → 8 → 113 →
0.5 tokens/s) gives a non-memory viewer a number to care about in every act. Acts 0, 1, 3.1–3.3, 4.1–4.2, 5.2–5.3 and
6.1 were easy to follow. I got lost in two places. The first is the energy comparison (3.4, picked up again in 4.4):
it depends on a principle the narration never states. The second is SOCAMM2 (3.6): the cost it names does not read as
a cost, so I came away thinking SOCAMM2 beats an RDIMM on every count. Nothing I saw was blocking.

## Findings

### Major

**V1. 3.4 (and 4.4): the energy comparison rests on idle power growing with capacity, but the narration never says so.**
Lines: "To compare fairly, give LPDDR5X a module with as much memory per channel: about six and a half." / "In the
processor's package, with less memory, under five." / 4.4: "…with about a twentieth of the memory behind each gigabyte
per second."
Problem: I can't tell why memory per channel should affect picojoules per bit. "With less memory, under five" sounds
as if having less memory is what saves energy, and I didn't know why. The reason does come, two lines later ("its chips and
the RCD draw power busy or not") and in "that idle power is paid every second", but by then I had already stopped
following. In 4.4, "a twentieth of the memory behind each gigabyte per second" can't be parsed by ear. I couldn't
tell whether it is a point for HBM, a point against it, or a warning that the comparison is not like for like. 5.1
uses the same principle again ("a lot of DRAM waiting behind a narrow link"), so it is the key to three scenes.
Fix: state the principle once, before the numbers, in 3.4. Replace "Count energy the same way for both, including the
processor's end of the wire." with: "Every chip also draws power just to stay ready, so the more memory sits behind a
wire, the more each delivered bit pays; count both the same way, with the same memory per channel." Then cut "with
less memory" from the next line ("In the processor's package, under five."). In 4.4 replace the clause with: "…and no
lower than LPDDR5X, even though so little memory sits behind each gigabyte per second that it pays almost no idle
power." (Adjust the direction of the claim to match what the model actually says, but say the direction.)

**V2. 3.6: the cost of SOCAMM2 does not land, so it looks strictly better than an RDIMM.**
Lines: "On the wire card: three times a server module's bandwidth, with module-sized capacity, and replaceable again." /
"What it keeps from LPDDR is the limit: one package on each channel, close to the processor, so no second module can
share the wire."
Problem: The card shows 48–256 GB per SOCAMM2 module against 16–256 GB for the RDIMM, along with 3× the bandwidth, a
third of the energy (from 3.4), and "serviceable". By ear, "no second module can share the wire" is a rule, not a
consequence. I never learned what a server loses from it. My conclusion was "why does anyone still buy RDIMMs?", and
the video doesn't answer that. It breaks the story rule that every type leaves with a cost.
Fix: turn the limit into a consequence the viewer can measure, at the socket level, in the same units as Act 2. For
example: "What it keeps from LPDDR is the limit: one package per channel and no second module, so a socket tops out at
[N] modules, about [X] terabytes, where DDR5 with two modules per memory channel and stacked dies reaches [Y]." If the
fact sheet supports it, add the protection difference already drawn silently in item 5 ("and its check bits are fewer
than a server module's"). If there is no sourced socket number, at least say "so its capacity stops at what fits beside
the processor", and drop "with module-sized capacity" from the verdict line, since that phrase undercuts the cost.

### Minor

**m1. 1.3: GDDR's faster array path conflicts with "its pace did not change" and with the thesis.**
Line: "Graphics memory hands one over about every nanosecond, with rows no faster: only its path out of the array is
faster."
Problem: One line earlier the array's pace was presented as a constant ("its pace did not change"). Now one family beats
it 2.5×, and nothing says why DDR doesn't do the same. It also makes me ask whether GDDR is a different die rather than
just a different wire. The answer (it costs silicon, 3.3) only arrives two acts later.
Fix: "Graphics memory hands one over about every nanosecond, with rows no faster: its die spends extra silicon on a
faster path out of the array, a cost we will meet again." That also sets up the 1.7× wafer line in 3.3.

**m2. 2.1: "load" is used before it is explained.**
Line: "That is how a server reaches terabytes, but every chip on those wires is a load."
Problem: "Load" is only explained in 2.2 ("hangs off the line as a short branch"). A software engineer hears it as CPU
load or as a load instruction.
Fix: "…but every chip on those wires is a load: one more input the signal has to drive."

**m3. 2.1: the cost line arrives as a non-sequitur, and a callback is missed.**
Line: "Its bargain is capacity you can add later; in one large cloud, memory can be half a server's cost."
Problem: The sentence jumps from "you can add capacity" to "it's expensive". 5.1 then says the same cloud's VMs never
touched half their rented memory, and the video doesn't connect the two.
Fix: in 5.1, "In that same cloud, where memory is half a server's cost, the typical virtual machine never touched half
the memory it rented." That pays off the cost line and makes the case for CXL stronger.

**m4. 2.1–2.5: "channel" and "memory channel" are too close to tell apart by ear.**
Lines: "Servers count the pair, eighty wires, as one memory channel." / 2.5: "So the module's two channels work alone,
each with its own commands, returning one line."
Problem: After hearing "per memory channel" many times in 2.2–2.4, the bare "two channels" in 2.5 sounded to me like
two memory channels per module. The on-screen box helps, but only if I'm looking at it.
Fix: in 2.5 say "the module's two forty-wire channels"; in 2.1 add the reason for the second name: "Servers count the
pair, eighty wires, as one memory channel, the unit a processor's specification counts."

**m5. 2.3: the first fix targets the command wires, but the problem just shown was the data eye.**
Line: "The first fix is for the command wires: on a module of ten to forty chips, each wire must reach many chips."
Problem: 2.2 closed the data eye, and then the fix goes to a different set of wires. That made me stop and ask whether the
two are the same problem.
Fix: "Command wires suffer first: every chip on the module listens to them, ten to forty loads on each wire."

**m6. 2.4: "stacked dies" is used before it is explained.**
Line: "DDR5 servers mostly dropped it: bigger and stacked dies supplied the capacity instead."
Problem: Stacking is only introduced in 2.7 (3DS, TSVs).
Fix: "…bigger dies, and stacks of dies we will meet shortly, supplied the capacity instead."

**m7. 2.5: "beat" is spoken but never defined, and the chain from 1.3 is left for the viewer to rebuild.**
Line: "A sixteen-beat burst on all sixty-four wires would return two cache lines."
Problem: 1.3 said "sixteen bits per pin", and here it is "sixteen-beat burst". I had to work out that these are the same
thing.
Fix: "DDR5's sixteen-bit prefetch means a burst of sixteen transfers per wire; on all sixty-four wires that would return
two cache lines."

**m8. 2.6: "twenty-three against nine" folds two changes into one.**
Line: "On our job, sixteen memory channels of them would allow about twenty-three tokens per second, against nine."
Problem: The gain is 16/12 from more channels times 2× from MRDIMM. By ear, I credited all of it to the MRDIMM.
Fix: "…sixteen memory channels of them, a third more channels at twice the rate, would allow about twenty-three…"

**m9. 3.2: the line that decides the PAM3 trade-off is too dense to follow by ear.**
Line: "With the symbol rate down, a board's noise and reflections mattered more than the remaining loss, so the taller
eye won."
Problem: The trade is loss (which favours fewer symbols) against noise margin (which favours fewer levels). The sentence
makes the viewer rebuild that.
Fix: "Once symbols were slow enough that loss was tolerable, noise and reflections were the bigger threat, and PAM3's
taller eye handles those better."

**m10. 3.3: "speed also costs silicon" gives no mechanism.**
Line: "Speed also costs silicon: a gigabyte of GDDR7 reportedly takes about one point seven times the wafer of
standard DRAM."
Problem: I wanted to know why. If m1 is applied ("extra silicon on a faster path out of the array"), this line becomes
a payoff rather than an unexplained number.
Fix: "Speed also costs silicon: that faster path and the fast transceivers take die area, and a gigabyte of GDDR7
reportedly takes about one point seven times the wafer."

**m11. 3.4: "Most of the gap is the wire" is followed by things that are not the wire.**
Line: "Most of the gap is the wire: DDR5's pins drive a higher voltage into termination, and its chips and the RCD
draw power busy or not."
Problem: The second clause (standby power, RCD) is not the wire, so the sentence blurs its own point.
Fix: split it. "Most of the gap is the wire: DDR5's pins drive a higher voltage into termination. Much of the rest is
power its chips and the RCD draw, busy or not." (Under V1 the second sentence partly repeats the principle, so it can
be short.)

**m12. 3.4: "The price is reach" gives no mechanism.**
Line: "The price is reach and capacity: one package per channel, on a short, clean path."
Problem: Why does a half-volt, ground-terminated wire need a short, clean path? An EE can guess (small swing, little
margin for reflections). A software engineer can't.
Fix: "The price is reach and capacity: a half-volt swing has little margin for echoes, so one package per channel, on a
short, clean path."

**m13. 4.3: "eight-high stacks held 192 GB" sounds like a per-stack figure.**
Line: "One accelerator's eight-high stacks held a hundred and ninety-two gigabytes; its successor's twelve-high, two
hundred and eighty-eight."
Problem: By ear I took 192 GB to be one stack. The wire card then says 24–36 GB per stack.
Fix: "One accelerator's eight stacks, each eight dies high, held a hundred and ninety-two gigabytes in all; its
successor's twelve-high stacks, two hundred and eighty-eight."

**m14. 4.3: the rank and half-channel passage is too many numbers in three sentences.**
Lines: "In HBM3, its thousand wires split into sixteen channels, each run as two thirty-two-wire halves…" / "In one
maker's stacks, four dies answer together as a rank, each driving two hundred and fifty-six of the wires." / "Each die
works them as eight of those halves, each with its own banks."
Problem: 1,024, 16, 2, 32, 4, 256 and 8 in about 20 seconds. I only kept the conclusion ("height adds capacity, not
bandwidth"), which is the part that matters.
Fix: drop the 256 and eight from the narration and leave them on screen: "In one maker's stacks, four dies answer
together as a rank, each driving a quarter of the wires through its own banks."

**m15. 4.4: two HBM energy numbers (4 and 7 pJ), and no clear statement of which one to keep.**
Lines: "…puts a bit at a little under four picojoules." / "For whole stacks running faster, it comes to about seven
picojoules per bit."
Problem: The newer, faster part comes out higher, and "for whole stacks running faster" doesn't say that the 7 is the
number counted like DDR5 and LPDDR in 3.4. I left unsure what HBM's energy per bit is.
Fix: "Counted the way we counted DDR5 and LPDDR, for a whole faster stack and the processor's end, it comes to about
seven picojoules per bit."

**m16. 4.5: the height limit is given no reason, and the density line hedges itself away.**
Lines: "Height: a fixed package height, at most seven hundred and seventy-five micrometres, for up to sixteen dies." /
"…about half the bits per area of a standard die of a different generation."
Problem: Why is the height fixed? Saying "a different generation" invites the reply "then why compare them?"
Fix: "Height: the stack must sit level with the processor under one cooler, at most seven hundred and seventy-five
micrometres…" (if a source supports that reason). For density: "…about half the bits per area of a standard DDR4 die,
though an older one".

**m17. 0.1: the promise "what a server costs" gets only a weak payoff.**
Line: "Those wires set what a server costs, how much power a phone's memory draws, and how fast an AI model answers."
Problem: Energy and speed are paid off with numbers. Cost gets "memory can be half a server's cost" and wafer ratios,
with no $/GB anywhere. Under the calibration this is a topic the video chose not to cover, but the opening promises it.
Fix: either soften the promise ("set how much memory a server can hold, how much power…") or say once in 4.5 or 6.2 what
the wafer ratio means for price per gigabyte, as a sourced range.

**m18. 5.1: "pins run out first" is ambiguous, and "the other end" disorients.**
Lines: "That steps past the other end of the ladder, beyond the long shared wires." / "Idle bytes need room, not a fast
path, and pins run out first."
Problem: 4.6 ended moving toward longer wires from the HBM end, so I lost track of which end "the other end" means. "Pins
run out first" leaves me asking: before what?
Fix: "That steps past the far end of the ladder, beyond even the long shared wires." / "Idle bytes need room, not a fast
path, and a processor runs out of pins for memory channels before it runs out of uses for capacity."

**m19. On screen: Act references and "measured" on a modelled number.**
Lines: 0.1 "per die: see Act 4"; 2.7 "energy: measured in Act 3"; 3.3 "HBM: see Act 4".
Problem: These only mean something if acts are titled on screen. And 3.4's energy figures are modelled, not measured,
so the 2.7 label promises something the video doesn't deliver.
Fix: show act title cards (if they aren't already planned), and change the label to "energy: compared in Act 3".

**m20. 3.6: three acronyms in a row, and "package substrate" is undefined.**
Lines: "CAMM2, a JEDEC standard since 2023…" / "Its LPDDR version, LPCAMM2…" / "For servers, SOCAMM2…" / "…every wire so
far crosses a board or a package substrate…"
Problem: This is the most list-like moment of Act 3. "Package substrate" is new.
Fix: "…crosses a circuit board or the board inside a chip package, and those carry only so many."

### Nits

**n1. 0.1:** "a dozen dies on a base die": the narration never says what the base die is (the screen greys it out). Add
"a base die that holds no cells" or leave it to 4.3.
**n2. 2.2:** "nine tokens per second become about seven, or fewer": by ear "or fewer" sounds like a hedge. Say "about
seven, and on many sockets fewer".
**n3. 2.6:** "each core's share kept falling back to about three gigabytes per second": the bars go up and down. Say "kept
sinking back to about three".
**n4. 3.1:** "twenty-eight gigabits per second for every bit of bus width": an odd phrase for the ear. "…twenty-eight
gigabits per second per data line" reads more naturally, if accuracy allows.
**n5. 4.6:** "its base die moves to a logic process": "process" means a manufacturing process. Say "is made the way
processors are made".
**n6. 5.1, on-screen item 4:** bus turnaround ("with 50 % writes: up to a fifth less") appears silently in a scene about
serial links. It is a new concept and is never spoken; either cut it or give it three words of narration.
**n7. Whole video:** DDR (double data rate), LP (low power) and G (graphics) are never expanded. One clause in 2.1 ("DDR,
double data rate: two transfers per clock") would answer an obvious viewer question.
**n8. 2.3:** the CKD sentence plays as an aside to a list; it is fine to keep, but it could be on screen only.

## Terms used before they are explained

- "load" (2.1, explained 2.2): m2.
- "stacked dies" (2.4, explained 2.7): m6.
- "beat" (2.5, never defined in speech): m7.
- "base die" (0.1, explained 4.3): n1.
- "package substrate" (3.6, never): m20.
- "memory controller" (spoken first in 5.1, where it is defined; earlier scenes say "processor", which is fine).
- "DDR", "LPDDR", "GDDR" as names (never expanded): n7.

## Jumps in logic

- 1.3: "pace did not change" followed by GDDR being faster (m1).
- 2.2 → 2.3: data eye, then a command-wire fix (m5).
- 3.4: why memory per channel affects pJ/bit (V1).
- 3.6: a cost that isn't a cost (V2).
- 4.4: 4 pJ, then 7 pJ (m15).
- 4.6 → 5.1: which end of the ladder (m18).

## What felt like a list

- 2.3–2.4: RCD, RDIMM, CKD, LRDIMM in 80 seconds. The "first fix / second fix" framing saves it, but the CKD line is a
  side trip.
- 2.6, last line: "ten more chips, more power and price, one module per memory channel, and the full gain only with both
  ranks busy."
- 3.6: CAMM2, LPCAMM2, SOCAMM2.
- 4.5: width, height, heat, yield, density. It is announced as a list ("bounded on every side"), so it works, but it is
  five numbers in a row without a picture to hold on to. The yield line is the one I remembered.
- 6.2: the five "bought … paid in …" lines. They are meant as a recap and land well, but at the end of 32 minutes three
  might be enough. The wafer line after them is the stronger closing idea.

## What was boring

Nothing was boring for long. The energy drops twice:
- 2.3–2.5 (about two minutes of module mechanics and ECC). The ECC split in 2.5 is clever, but to a non-expert it is a
  side trip from the wire story. It is easier to care about if framed as "the rule costs check chips".
- 4.3 (1:50, the densest scene). It recovers at "Now the opening adds up", which was the most satisfying line in the
  video.

## What I wanted to know and the video didn't answer

1. Why doesn't every server use SOCAMM2 (V2)?
2. What does a gigabyte of each type cost in dollars (m17)?
3. Latency for GDDR and HBM against DDR. Only CXL gets a latency number, and the 4.4 "Nor does an HBM2 row open any
   sooner" made me want the full picture.
4. Why the HBM package height is fixed (m16).
5. Why a GDDR die costs more wafer (m10).
6. What DDR stands for (n7).
7. Couldn't the 70 GB model be split across several 32 GB graphics cards? (A curiosity; a single clause such as "on one
   card" in 3.3 would head it off.)
8. Do any CPUs use HBM? (A curiosity; the calibration makes this minor at most, and I list it only as a viewer
   question.)

## The 5 takeaways I would tell a colleague

1. Every kind of DRAM stores bits in the same one-transistor, one-capacitor cell, and rows open in about 15 ns whatever
   the type. Speed comes from doing more at once (prefetch, bursts, many banks) and from the wires out of the chip, not
   from faster cells.
2. Server DDR on DIMMs buys capacity and swappability with a shared bus. Every chip on that bus is a load that reflects
   signal, so a second module per channel costs speed, and buffers (RCD, LRDIMM, MRDIMM) are the patches.
3. GDDR gives each wire one chip, which is about 4× faster per wire, but bus width caps capacity (96 GB on the biggest
   card). LPDDR spends its short wires on energy (low voltage, a zero costs nothing, idle I/O off), about a third of
   DDR5's energy per bit. A laptop with in-package LPDDR nearly matches a 12-channel server socket on LLM token rate.
4. HBM's 200× comes from about 1,000 wires on silicon, not from a faster cell. It is not much more energy-efficient per
   bit than LPDDR and not lower latency; it wins because nothing else puts terabytes per second and hundreds of GB next
   to one processor. Its cost is the stacking: edge length, height, heat, yield, and about 3× the wafer per GB.
5. Memory-bound LLM decoding is capped at bandwidth ÷ model size tokens/s per user. Big AI racks mix tiers (HBM for
   speed, LPDDR and flash for capacity, CXL for idle bytes at about 2× latency). And HBM taking a fifth of DRAM wafers
   for under a tenth of the bits squeezes everyone else's memory supply.

(I'm not sure of takeaway 3's "a third of DDR5's energy": I couldn't tell whether it holds generally or only at equal
memory per channel. That uncertainty is V1.)

## Counts

| Severity | Count |
|---|---|
| Blocking | 0 |
| Major | 2 (V1, V2) |
| Minor | 20 (m1–m20) |
| Nit | 8 (n1–n8) |

## The 3 most important fixes

1. **V1:** state once, in 3.4 before the numbers, that every chip draws power to stay ready, so more memory behind a
   wire means more energy per delivered bit. Then make 4.4's "a twentieth of the memory behind each GB/s" say which way
   it cuts. This one principle unlocks 3.4, 4.4 and 5.1.
2. **V2:** give SOCAMM2 a cost the viewer can measure (socket capacity against DDR5 with two modules per channel, or the
   protection difference), and drop "with module-sized capacity" from its verdict.
3. **m1 + m10:** in 1.3 say that GDDR's die spends silicon on a faster path out of the array, and pay that off in 3.3's
   wafer line. This removes the apparent conflict with "same cell, different wires" and answers "why doesn't DDR do
   that?"
