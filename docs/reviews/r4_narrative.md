# Review round 4: narrative and pacing

Reviewer: fresh narrative and pacing reviewer (round 4). Input: `docs/reviews/r4_viewer_copy.md` (draft 4, 4,146
words, 267 cues) and the brief in `ops/prompts/script_review.md` §4. Earlier review files not read.

## Overall verdict

The script has one thread, and it holds. "Same cell, different wires" is stated in the first 40 s, proved in Act 1,
used as the organising ladder from 1.4, and closed on the same image (the four packages, the same cell) at the end.
Every family enters as an answer to a problem and leaves with a stated cost. The recap ("Shared wires bought capacity
and paid in speed and pins...") is the strongest passage in the script. The act endings of Acts 0, 1, 3, 4 and 5 pull
well; "Both still cross a circuit board, and a board can carry only so many wires" (3.6) and "Take fewer, faster,
longer wires all the way..." (4.6) are model transitions.

There are no blocking findings. The two structural problems are:
1. **The measuring stick goes silent for about eleven minutes.** It is set up at 1:10–2:25, then not read again
   until 2.7, about 13 minutes in, after Act 1 and almost all of Act 2. Act 2 is the longest and most list-like act
   (RCD, CKD, LRDIMM, sub-channels, ECC, MRDIMM, 3DS), and it runs without the one number the viewer was told to care
   about.
2. **The last 90 seconds are overloaded.** 6.2 introduces a new quantity (seconds to read the whole memory), a new
   twist (wafer competition) and a news item (the DDR6 preview), and also has to carry the recap and the closing line.
   The ending has the right material, but there is too much of it.

Runtime is at the top of the band: 4,146 words is about 32.4 min nominal. The five acronym-heavy scenes may each run
5–10 s over, which puts the likely spoken length at about 33 min. That exceeds the 30–32 min target. A net cut of
about 80–120 words would leave room for that overrun. A cut list is at the end.

## Timing against targets

| Act | Words | Nominal min | Comment |
|---|---|---|---|
| 0 | 307 | 2.4 | Good. Hook in line 1, numbers by 0:40, stakes by 1:00. |
| 1 | 585 | 4.6 | About 7 min pass before the first family gets its own act. Trim 1.1 (see N3). |
| 2 | 875 | 6.8 | Longest act, most list-like, no job reading until its last scene (N1). |
| 3 | 808 | 6.3 | Well paced. 3.2 is the low-energy patch (fractions). |
| 4 | 839 | 6.6 | 4.3 (218 words, 14 cues) is the longest scene. It reads as two beats; consider splitting it in the storyboard. |
| 5 | 395 | 3.1 | Brisk. 5.1 puts its mechanism before its problem (N8). |
| 6 | 337 | 2.6 | Ending overloaded (N2). |

All scenes are within ±5 % of their own targets. The issue is the total, not the balance between scenes.

## Findings

### Major

**N1 (major), 0.2 → 2.7: the measuring stick is unused from about 2:25 to about 13:00, and Act 2 has no stake.**
Quoted: 2.7 "Our yardstick is a common server socket, twelve channels of DDR5." / "It is rated at about six hundred gigabytes
per second: at most about nine tokens per second on our job."
Problem: 0.2 sets up the job carefully: ceiling, validation, KV cache, many users. Its first reading then comes only in
the last scene of Act 2. Act 2 is a chain of fixes (RCD → CKD → LRDIMM → split → ECC → MRDIMM → 3DS). Each fix moves the
corner eye and the rate dial, but none of them moves the number the viewer was told matters. This is where a viewer
outside memory is most likely to drift. Scene 2.7 is also doing three jobs at once (3DS, introducing the wire card,
setting the yardstick).
Fix: set the yardstick where the server socket first appears, and let the sharing penalty and the MRDIMM gain move it.
- 2.1, after "That is how a server reaches terabytes, and every chip on those wires has a price.", add:
  "A common server socket drives twelve such channels, rated at about six hundred gigabytes per second."
  "On our job, that allows at most about nine tokens per second: keep that number."
  (On screen: move 2.7 item 3, the 8.7 counter and reference tick, here.)
- 2.2, optional and strongly recommended: after "With two, fifty-two hundred.", replace "Sharing buys capacity, and the
  bill is speed." with "Sharing buys capacity, and the bill is speed: on our job, nine tokens per second become about
  seven." ([model]: 12 × 64 bits × 5.2 GT/s ÷ 8 = 499 GB/s; ÷ 70.6 GB = 7.1. Needs a fact-sheet row.)
- 2.6, after "...against twelve hundred with its fastest standard modules.", add:
  "On our job, sixteen channels of them would allow about twenty-three tokens per second, against nine."
  (Move 2.7 item 4, the 23 tick, here.)
- 2.7: delete the three yardstick lines ("Our yardstick is...", "It is rated...", "The newest sockets..."). 2.7
  becomes 3DS → wire card → the shared wire's price.
Net: about +5 words, or about +20 with the 2.2 line. In exchange the counter moves three times inside Act 2
(9 → 7 → 23).

**N2 (major), 6.2: the last 90 s carry three new things on top of the recap.**
Quoted: "The diagonals are the time to read the whole memory once." / "If a model fills the memory, that time is also the
floor under every token." / "Even DDR6, a preview in late 2026, borrows LPDDR's ground-terminated wires." / "Two
hundred times the bandwidth, from the same kind of cell." / "The cell is the same; what you choose is the wire."
Problem: in its final 95 s the film asks the viewer to learn a new quantity, to tell it apart from the model-read
time (with a conditional sentence), to take in an analyst forecast, and to file a news item. The recap and the
wafer twist are strong. The diagonal tour partly repeats 6.1 (HBM "a thirtieth of a second", LPDDR "about a second").
The DDR6 line is a non sequitur just before the close, and it stops the momentum of "So the wire chosen for one
machine takes bits away from every other."
Fix:
- Move the DDR6 line to 3.4, straight after the termination sentence, where it pays off at once: "DDR6, previewed in
  late 2026, borrows that ground-terminated wire." (Move the DDR6 outline card with it.)
- Compress the diagonals and tie them to the tier story of 5.1 and 6.1 instead of to the "floor":
  "The diagonals are the time to read the whole memory once, like the rack's two tanks."
  "Hundredths of a second for HBM and GDDR: they hold little and touch all of it, all the time."
  "Seconds for a server socket, and over ten for one CXL card: room for bytes that sit idle."
  (These replace the four lines from "The diagonals are..." to "...that time is also the floor under every token."
  The accuracy reviewer should check the wording of the second line.)
- Merge the last two lines: "Two hundred times the bandwidth, from the same kind of cell: what you choose is the
  wire." (The script already says "share one cell" four lines earlier, so "the cell is the same" was said three times
  in about 25 s.) Keep the on-screen title "The cell is the same. The wire is the choice."
Net: about −35 words in 6.2 and +10 in 3.4. The ending then runs recap → wafer twist → close.

### Minor

**N3 (minor), 0.2 → 1.1: the pull asks a question that the next scene does not answer.**
Quoted: 0.2 "why not make the chip itself faster?" / "The answer starts inside the cell." → 1.1 is about refresh.
Problem: the answer (rows do not open faster) arrives in 1.2. Scene 1.1 is a 55 s detour that ends on three
simulated percentages. Its link to the question (the charge is tiny) is not spoken. Acts 0 and 1 together put about
7 min ahead of the first family's act, so this is the place to save time.
Fix: signpost, then trim.
- Replace "Zoom into that cell." with "Zoom into that cell: its bit is a tiny charge, and that causes two problems."
- Cut "With bigger dies, where each refresh takes longer, about eleven." and "Refreshing a little at a time wins part of
  it back." Keep the 32 Gb / 11 % and per-bank figures in Detail or the description.
- Open 1.2 with "The second problem is reading it." in place of "To read a bit," and adjust: "The second problem is
  reading it: the chip first opens its row, in DDR5 about eight thousand cells on one control wire."
Net: about −12 words.

**N4 (minor), 1.3: the densest 90 s in the film, partly spent on a GDDR point that belongs in Act 3.**
Quoted: "Graphics memory hands one over about every nanosecond." / "Its rows open no faster; only the path out of the array
is faster, at a cost in silicon."
Problem: 1.3 defines prefetch, burst, batch cadence, bank, bank group, channel, sub-channel, cache line and atom,
and states a rule, all in 12 cues. The GDDR pair adds a forward reference that is paid off only in 3.3 ("Speed also
costs silicon").
Fix: move the pair to 3.1, after "That is graphics memory, GDDR.": "Inside, its rows open no faster; only the path from
the array to the pins is faster, handing a batch over about every nanosecond, at a cost in silicon." Set-up and
payoff (3.3) then sit in the same act. 1.3 loses 22 words and 3.1 gains about 30. Do this only if 3.1 can take it; if
runtime is tight, keep the pair in 1.3.

**N5 (minor), 2.7 → 3.1: Act 2 ends on a bill and a deferred promise rather than a pull.**
Quoted: "The shared wire's price is pins, over a hundred and sixty per channel, and energy, which the next act measures."
Problem: every other act ends with a question or a turn. This line promises energy, but 3.1 opens with speed (GDDR),
and energy only arrives four scenes later.
Fix: "The shared wire's price is pins, over a hundred and sixty per channel, and energy." / "A graphics card needs
bandwidth far more than capacity: what if each wire had just one chip?" Then 3.1 opens "Now remove the sharing."
as now. (On screen, keep "energy: measured in Act 3" as a label if wanted.)

**N6 (minor), 3.2: the cost line is a chain of fractions that a listener cannot parse.**
Quoted: "What it gives up: on each data line it switches a third faster than PAM4, though still a third slower than two
levels would."
Problem: the viewer has just heard "a third" and "half" for eye height. Two more "a third"s with opposite signs, all
inside one sentence, is the low point of Act 3.
Fix: "What it gives up: its symbols run faster than PAM4's, though slower than plain two-level signalling." The screen
already carries 1, ⅔, ½.

**N7 (minor), 3.4: the phone, one of the four packages and one of the three stakes in 0.1, is never paid off.**
Quoted: 0.1 "how much power a phone's memory draws"; 3.4 compares an LPDDR5X *module* with a DDR5 RDIMM, and Act 3 then
moves on to laptops and servers.
Fix: name the phone where the mechanism is shown. After "At a tenth of full load the gap widens, because that idle power
is paid every second.", add "That is the life of a phone's memory: mostly waiting, always on." (This is an
[estimate]; it needs a row or a softer wording, for example "That is why phones use it.") Also consider
softening "on a plug-in module, as we will see". The spoken forward reference to CAMM, before the soldered story
is finished, is a small stumble. "Our model gives LPDDR5X about six and a half, even on a plug-in module." is enough.

**N8 (minor), 5.1: CXL enters as a mechanism, and its problem comes last.**
Quoted: the scene opens "That steps past one end of the ladder. / A DDR channel needs over a hundred and sixty processor
pins." and only ends "...the typical virtual machine never touched half the memory it rented. / Bytes that sit idle
do not need a fast path."
Problem: the story rule is "each type enters as an answer to a problem". Here the viewer is told that latency
doubles before being told why anyone would accept that. "One end" is also ambiguous: the act arrives from the HBM end
(4.6) and jumps to the opposite end.
Fix: reorder.
1. "That steps past the long end of the ladder, beyond even the DIMM."
2. "In the cloud where memory can be half a server's cost, the typical virtual machine never touched half the memory it
   rented."
3. "Bytes that sit idle need room, not a fast path, and pins are what run out first."
4. "A DDR channel needs over a hundred and sixty processor pins." (callback to 2.7; "Recall:" is optional)
5. Continue as now from "A serial lane needs four..." to "...around a hundred picojoules per bit at its rated
   bandwidth."
Delete the old final two lines (now lines 2–3).

**N9 (minor), 5.1: CXL is the only card with no spoken verdict and no job reading.**
Problem: the wire card is filled for CXL on screen, but nothing is said about it. The job, which would make "bytes
that sit idle" concrete, is not read either.
Fix: end 5.1 with "On our job, one such module would allow at most one token every two seconds: a place for bytes that
wait, not for the model." ([model]: 70.6 GB ÷ 36 GB/s ≈ 2 s. Needs a row.) This is the low end of the counter's range,
and it makes the tier logic of 6.1 obvious.

**N10 (minor), 3.6: a hedged inference takes a cue and weakens the act's ending run.**
Quoted: "One server shows seven hundred and sixty-eight gigabytes raw, seven hundred and twenty usable: set aside, we
infer, for error protection." / "On the wire card: module-sized capacity again, replaceable only on such a module."
Problem: "we infer" spoken aloud invites doubt just before the act's best transition. The wire-card verdict then
repeats the "three times" of the line before without saying it. "Replaceable only on such a module" is also
ambiguous.
Fix: cut the 768/720 line (keep the on-screen bar, or put it in the description). Merge the two bandwidth lines:
"That is about a hundred and fifty gigabytes per second." / "On the wire card: three times a server module, with
module-sized capacity, and replaceable again." Net: about −25 words.

**N11 (minor), 4.3 → 4.4: no bridge into the energy question.**
Quoted: 4.4 opens "A published design study of HBM2, by a GPU maker, puts a bit at a little under four picojoules."
Problem: after the "two hundred times" payoff, the energy scene starts cold. This is also where the film corrects the
expected misreading ("closer is cheaper"), so it deserves a set-up question.
Fix: open 4.4 with "Short wires should be cheap to drive; so is HBM the frugal choice?" (13 words). Then continue as
now. The answer, "So closeness saves the wire, not the work inside the memory", then lands as a reversal.

**N12 (minor), 4.3: the card verdict drops its unit, while the surrounding lines switch between die, stack and
package.**
Quoted: "On the wire card: twenty times a server module's bandwidth, tens of gigabytes, bonded for good."
Problem: in 4.3 alone the viewer hears per die (256 wires), per stack, per accelerator (8 stacks, 288 GB, 113 tokens),
per package (200×) and per die again (40–50×). The GDDR verdict says "one chip"; this one does not say "one stack".
Fix: "On the wire card: one stack, twenty times a server module's bandwidth, tens of gigabytes, bonded for good." In
the storyboard, consider splitting 4.3 after the job line ("Now the opening adds up." starts a new beat with the
bars of 0.1). At 1:40 it is the longest scene.

**N13 (minor), runtime: likely about 33 min spoken against a 30–32 min target.**
Problem: 4,146 words is the top of the word band. The script itself expects 5–10 s of acronym overrun in each of 3.2,
3.4, 3.6, 6.1 and 6.2.
Fix: apply the net cuts listed below, to reach about 4,030–4,070 words (about 31.5–31.8 min nominal), and then time
from audio.

**N14 (minor), 0.1: the definition of "die" interrupts the hook, and "Yet" no longer follows.**
Quoted: "Each holds one or more dies: thin pieces of silicon cut from a wafer." / "Yet inside every memory die is the same
kind of cell: one transistor and one tiny capacitor."
Problem: "Yet" contrasts with a definition, not with the 200× claim. Two lines of set-up sit between the hook and the
first number.
Fix: "Open them up, and every memory die, a thin piece of silicon, holds the same kind of cell: one transistor and one
tiny capacitor." (One line in place of two, about −8 words. Item 3 on screen still shows "a package holds one or
more".)

### Nits

**N15 (nit), 0.2 and 6.2: the "floor" concept is defined at 2:00 and used once, at 31:00.**
Quoted: "Turned around, the time to read the model once is the floor under every token."
If N2 is applied, the 6.2 floor line is gone. Cut this line too (−15 words); "ceiling" already carries the idea.

**N16 (nit), 2.3: the CKD takes two cues for a PC-only side note.**
Quoted: "PC modules have no RCD, so at higher speeds the clock is the first to need help." / "From about sixty-four
hundred, they add one chip, a driver for the clock alone: the CKD."
Fix: "PC modules have no RCD; from about sixty-four hundred they add one small chip, a driver for the clock alone: the
CKD." (about −10 words)

**N17 (nit), 2.7: a vague promise.**
Quoted: "Stacking has a price, which comes back later." Its payoff (4.5) is about HBM, not 3DS. Fix: "Stacking has a
price; HBM will show it in full."

**N18 (nit), throughout: the word "price" is used about eight times as the act-ending formula.**
These include "has a price", "The private wire's price is", "The price is reach...", "The price is in the stacking",
"the price is latency", "The shared wire's price is". It is a deliberate refrain and mostly works. Vary one or two
("the bill is", "in exchange", "what it gives up") so that the refrain is kept for the recap.

**N19 (nit), 5.2: SRAM has no job reading.**
Optional: after "A whole rack of two hundred and fifty-six SRAM-based chips holds less than one accelerator's HBM.", add
"Our seventy-gigabyte model alone would fill more than half of it." ([model]: 70.6 ÷ 0.5 GB per chip ≈ 141 chips. Needs
a row.)

**N20 (nit), 5.1: the 160-pin callback.**
"A DDR channel needs over a hundred and sixty processor pins" repeats 2.7 word for word. Mark it as a callback
("Recall: ..."), or shorten it to "A DDR channel needs over a hundred and sixty pins."

## Do the recurring devices earn their place?

- **The measuring stick (the job): yes, strongly. It is the film's stake, but it is under-used in the middle.**
  Readings come at 2.7 (9, 23), 3.3 (25), 3.5 (8) and 4.3 (113): five readings in about 10 minutes, then none. With
  N1 and N9 it would read across the whole range (2 s per token → 7 → 9 → 23 → 25 → 113) and would reach Act 2 and
  Act 5, where it is missing now.
- **The wire card: yes, on screen, and mainly because it pays off in 6.2 when all the cards fly onto the map.** The
  spoken verdicts are fine as short refrains ("one chip, twice a server module..., soldered for good"). Fix the
  missing unit (N12), the weak 3.6 verdict (N10) and the silent CXL card (N9).
- **Seconds to read the whole memory: only if it does work that nothing else does.** It does when it is read as
  "how often each byte can be touched", which links 5.1 (idle bytes) and 6.1 (tanks and pipes) to the map. As
  written, it is a late new quantity that needs a disclaimer sentence to tell it apart from the model-read time. N2
  turns it into the first kind.

## First 60 s and last 90 s

- **First 60 s:** strong. A counter-intuitive claim in line 1, the reveal ("the same kind of cell") by about 0:25,
  two real numbers by 0:40, and three concrete stakes by 0:55. The only speed bump is the die definition (N14).
- **Last 90 s:** the right ingredients (map, recap, wafer twist, the image of the four packages), but too many of
  them (N2). With N2 the order is map → what the diagonals mean → recap → one cell, shared wafers → close. About
  170 words.

## Net cut list for runtime (N13)

| Change | Δ words |
|---|---|
| N2: 6.2 diagonals compressed, floor line cut, close merged; DDR6 moved to 3.4 | −35 / +10 |
| N3: 1.1 two lines cut, signposts added | −12 |
| N10: 3.6 768/720 line cut, verdict merged | −25 |
| N6: 3.2 fraction line | −8 |
| N14: 0.1 merge | −8 |
| N15: 0.2 floor line | −15 |
| N16: 2.3 CKD merge | −10 |
| N1: yardstick moved (with the 2.2 line) | +20 |
| N9: CXL job line | +20 |
| N11: 4.4 bridge | +13 |
| **Net** | **about −50** |

Skip N4 (+8) and N19 (+10) unless audio shows room. If audio still runs over 32 min, cut next in this order: 1.2
"Phone and stacked memories open rows in the same range." (the bars carry it); 5.1 "It also runs both ways at once..."
(keep it on screen); 2.5 "Each four-wire chip holds so little of a word that the check bits can rebuild a whole failed
chip." (keep the dark-chip animation). Together these are about −45 words, which brings the total to about 4,050.

## Counts

- Blocking: 0
- Major: 2 (N1, N2)
- Minor: 12 (N3–N14)
- Nit: 6 (N15–N20)

## The three most important fixes

1. **N1:** set the job's server-socket yardstick in 2.1, and let sharing (2.2: 9 → 7) and the MRDIMM (2.6: → 23)
   move it, so that Act 2's chain of fixes has a visible stake. 2.7 then shrinks to 3DS, the wire card and the price.
2. **N2:** unload the ending. Move DDR6 to 3.4, compress the diagonals into "how often each byte can be touched"
   (linking back to idle bytes and the two tanks), drop the floor sentence, and close in one line.
3. **N8 + N9:** let CXL enter as the answer to idle memory and scarce pins (problem first), and give it a spoken card
   verdict and a job reading ("one token every two seconds: a place for bytes that wait"). Together with the runtime
   cuts this lands the film at about 31.5 min.
