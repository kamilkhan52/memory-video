# Round 1 — Narrative and pacing review

Reviewer: fresh narrative/pacing agent, 2026-12-15. Input: `docs/reviews/r1_viewer_copy.md` (script draft 1 without
source markers), `docs/story.md` §3–4 for the intended structure, `video/tts.py` for the cue silences. The script was
not edited.

## Verdict in one paragraph

The spine works. "Same cell, different wires" is clear, the act titles are a real progression (shared wire, private
wire, thousands of short wires, past both ends, all at once), and most memory types do enter as answers to problems
and leave with a cost. The best scenes (1.2 the row that never got faster, 2.2 the echoes, 2.7 the buffer returns,
3.1 "Now remove the sharing", 3.3 the card that can't hold the model, 4.3 height adds capacity, 4.4 "close is not
cheap") are documentary quality. The weaknesses are structural, not local: (1) the video is about 4–5 minutes too long
once the real voice rate and the cue silences are counted; (2) the ladder, the organising image of the whole story, is
never said aloud, so Act 5 ("both ends") and 6.1 ("every rung of this ladder") rest on nothing; (3) the opening puzzle
(30× from the same cell) is never explicitly answered; (4) two of the three recurring devices (the wire card and
seconds-to-read-all) do not yet earn their place in the narration, and the measuring stick is quoted without
comparisons; (5) three of six act endings stop on a detail or a hedge instead of pulling into the next act.

---------------------------------------------------------------------------------------------------------------------

## 1. Timing

Counted by me: narration lines only (between **Narration** and **On screen**), whitespace words. "Spoken" expands
numerals written as digits (e.g. "1,024" ≈ 4 spoken words). Seconds at 145 wpm on spoken words.

| Scene | Target s | Words | Spoken ≈ | s at 145 wpm | Δ vs target | Cue lines | Projected s (see below) |
|---|---|---|---|---|---|---|---|
| 0.1 | 45 | 116 | 116 | 48 | +7 % | 8 | 54 |
| 0.2 | 45 | 110 | 110 | 46 | +1 % | 8 | 52 |
| 1.1 | 60 | 146 | 146 | 60 | +1 % | 10 | 68 |
| 1.2 | 60 | 161 | 161 | 67 | **+11 %** | 10 | 74 |
| 1.3 | 60 | 160 | 160 | 66 | **+10 %** | 10 | 74 |
| 1.4 | 60 | 151 | 151 | 62 | +4 % | 11 | 70 |
| 2.1 | 50 | 124 | 124 | 51 | +3 % | 8 | 58 |
| 2.2 | 70 | 181 | 181 | 75 | +7 % | 11 | 83 |
| 2.3 | 50 | 128 | 128 | 53 | +6 % | 7 | 59 |
| 2.4 | 40 | 96 | 96 | 40 | −1 % | 6 | 45 |
| 2.5 | 60 | 156 | 156 | 65 | +8 % | 8 | 72 |
| 2.6 | 40 | 94 | 97 | 40 | 0 % | 5 | 44 |
| 2.7 | 70 | 186 | 192 | 79 | **+13 %** | 10 | 85 |
| 2.8 | 40 | 108 | 110 | 46 | **+14 %** | 6 | 50 |
| 3.1 | 60 | 154 | 154 | 64 | +6 % | 9 | 71 |
| 3.2 | 60 | 157 | 163 | 67 | **+12 %** | 8 | 72 |
| 3.3 | 45 | 109 | 109 | 45 | 0 % | 8 | 51 |
| 3.4 | 60 | 164 | 164 | 68 | **+13 %** | 8 | 75 |
| 3.5 | 35 | 93 | 95 | 39 | **+12 %** | 4 | 43 |
| 3.6 | 40 | 112 | 123 | 51 | **+27 %** | 6 | 52 |
| 4.1 | 50 | 122 | 139 | 58 | **+15 %** | 7 | 57 |
| 4.2 | 60 | 149 | 149 | 62 | +3 % | 9 | 69 |
| 4.3 | 60 | 129 | 136 | 56 | −6 % | 9 | 60 |
| 4.4 | 50 | 130 | 130 | 54 | +8 % | 6 | 60 |
| 4.5 | 55 | 122 | 122 | 50 | −8 % | 7 | 57 |
| 4.6 | 50 | 115 | 131 | 54 | +8 % | 5 | 53 |
| 5.1 | 70 | 195 | 195 | 81 | **+15 %** | 10 | 89 |
| 5.2 | 40 | 100 | 107 | 44 | +11 % | 5 | 46 |
| 5.3 | 50 | 114 | 120 | 50 | −1 % | 7 | 53 |
| 5.4 | 50 | 123 | 126 | 52 | +4 % | 8 | 57 |
| 6.1 | 70 | 143 | 143 | 59 | **−15 %** | 11 | 67 |
| 6.2 | 50 | 132 | 138 | 57 | **+14 %** | 6 | 61 |
| 6.3 | 60 | 156 | 159 | 66 | +10 % | 10 | 72 |
| **Total** | **1,765 (29.4 min)** | **4,436** | **≈ 4,530** | **≈ 1,875 (31.2 min)** | **+6 %** | **261** | **≈ 2,050 (34.2 min)** |

By act at 145 wpm (spoken): Act 0 94 s / 90; Act 1 256 / 240; Act 2 449 / 420; Act 3 334 / 300; Act 4 334 / 325;
Act 5 227 / 210; Act 6 182 / 180.

**Projected runtime.** The 145 wpm budget leaves out two things that the production will add:
- *Cue silences.* `video/tts.py` inserts 0.6 s before the first line, 0.35 s between lines and 1.2 s after the last
  line of every scene: 33 × 1.8 s + 228 × 0.35 s ≈ **139 s (2.3 min)**.
- *Voice rate.* The same `tts.py` (voice marin) on the decode-chassis narration produced 2,196 words in 1,033 s with
  138 lines: **139 wpm speech-only, 128 wpm including the silences** (measured from `~/decode-chassis/video/build/audio/*.json`;
  the voice for every file there was not checked, so treat it as indicative).

At 139 wpm plus the silences the script runs about **34 min of narration** (last column), before any extra hold
time on visuals. The script's own table (30.6 min, "inside the ±5 % band") underestimates by about 3.5 min.

---------------------------------------------------------------------------------------------------------------------

## 2. Findings

Severity: **blocking** (breaks the story), **major** (viewer gets lost, device or structure fails, a needed beat is
missing), **minor**, **nit**.

### Major

**N1. Runtime is about 34 min, not 30 (whole script).** See §1. At the measured 128 wpm effective rate, 30.5 min holds
about 3,900 written words; the draft has 4,436, and the fixes below add about 150. *Fix:* set the planning rate in
the word-count table to 128 wpm effective (or 139 wpm plus 1.8 s per scene and 0.35 s per extra line), and cut to
about **4,000 words** (≈ 31.5 min, acceptable as "about 30"). The cut plan in §3 gives ≈ 450–550 words without losing
a type or a mechanism.

**N2. The ladder is never said aloud (1.4, Act 3 start, Act 5 start, 6.1).** The story is a ladder of exits (long
shared wires → short private wires → thousands of very short wires; then past both ends). The narration never states
it. The first time the viewer hears the word is 6.1, "every rung of this ladder", and Act 5's premise ("past both
ends") has no ends to go past. Without it, Acts 2–5 read as a sequence of types, not as one climb, and Act 5 in
particular feels like a catalogue. *Fix:* three sentences.
- End of 1.4, after "Every memory type that follows is a different design for that exit.": "We will climb a ladder of
  exits: long wires shared by many chips, then short private wires with one chip each, then thousands of very short
  wires inside one package. Each step up buys bandwidth and gives up capacity, or the freedom to swap a part."
- Start of Act 5 (5.1 line 1): "That is the whole ladder, from shared wires to stacked ones. Now step off both ends:
  farther than a module, and closer than a stack." Then "When pins and slots run out, memory moves behind a serial
  link."
- 6.1 line 1 then works as written.

**N3. The opening puzzle is never answered, and the opening only promises half the thesis (0.1; Act 4).** 0.1 sets up
"thirty times more, from the same kind of cell" — a good hook — but no later line says "that is the thirty times". The
answer is spread across 4.2–4.3 (slow pins, a thousand per stack, dies taking turns), and the viewer has to assemble it.
The opening also promises only "wires explain bandwidth"; the second half of the thesis, that every wire costs
something, is not heard until 1.4. And the first line ("Here are four memory chips…") and "Yet what comes out of them
differs." are flat for the first 15 s of a documentary. *Fix:*
- 0.1, replace lines 35–39 with: "Yet one of them sends out thirty times as many bytes per second as another. / A DDR5
  die on a server module delivers about eight gigabytes per second; one die in a stack of high bandwidth memory, about
  two hundred and fifty. / The difference is not in the cells; it is in the wires that bring the bits out. / And every
  choice of wire buys something, speed, capacity, battery life or the ability to swap a part, by giving something else
  up." (about the same length).
- 4.3, after "So height adds capacity, not bandwidth.": "This is the thirty times from the start: not a faster cell,
  but a thousand slow wires per stack, each only millimetres long." (Check with the accuracy reviewer that the 256 GB/s
  per-die figure is explained by this; if the per-die number is a stack share, say "one die's share of a stack".)

**N4. The measuring stick is quoted without comparisons, and one reading is misplaced (2.8, 3.3, 3.5, 4.6).** The
values arrive as isolated numbers: nine (2.8), twenty-five (3.3), eight (3.5), a hundred and thirteen (4.6). A viewer
cannot feel whether nine is good, and the best stick moment in the script is missed: a laptop (3.5, ≈ 8) matching a
whole twelve-channel server socket (2.8, ≈ 9). The 4.6 reading belongs to the HBM3E accelerator of 4.3, but is spoken
after HBM4 and SPHBM4, so it sounds like an HBM4 result, and it takes Act 4's final line. *Fix:*
- Make the server socket the reference from 2.8 on; draw it as a reference tick on every later counter (allowed by the
  chart rule: normalized to a named reference that is drawn).
- 3.3: "…at most about twenty-five tokens per second: three times the whole server socket, from one card."
- 3.5: "On our job, that laptop's 128 gigabytes hold the model, at most about eight tokens per second: nearly what the
  whole server socket managed."
- Move the HBM reading from 4.6 to the end of 4.3 or 4.4: "On our job, that accelerator reaches at most about a hundred
  and thirteen tokens per second, thirteen times the server socket."

**N5. In the finale the stick changes meaning without warning (6.1).** From 0.2 to 4.6, capacity means "does the model
fit". In 6.1 it becomes "how many conversations fit beside the model", a new idea (per-conversation working memory,
batching) introduced at the climax. The on-screen "batch of one" from 0.2 makes this worse. *Fix:* plant it once,
early and cheaply — in 3.3, after the 96 GB card fits the model: "And it fits with little to spare; every conversation
also needs working memory of its own beside the model." Then 6.1's "Capacity sets how many conversations fit beside
the model" is a payoff, not a new idea.

**N6. The wire card does not earn its place in the narration (1.4 onward; 6.3).** It is introduced with "The card on
the right keeps score." and never mentioned again in narration; it fills silently in 2.8, 3.1, 3.6, 4.2 and 5.1, with
eight rows of text that a viewer cannot read while listening to the narration. In 6.3 the cards "fly onto one chart",
but the narration does not say so, so the device closes without anyone noticing. *Fix:* (a) cut the visible card to the
four outcomes (GB/s, GB, pJ/bit, swappable?) and keep the four design knobs as small icons; (b) at the end of each
family, one spoken ledger line, e.g. 2.8: "On the card, the shared wire scores: about fifty gigabytes per second a
module, up to hundreds of gigabytes, twenty to thirty picojoules a bit, and you can replace it." Same for GDDR7 (3.3),
LPDDR5X (3.6), HBM3E (4.4), CXL (5.1); (c) 6.3 line 1: "Put every card on one map: gigabytes against gigabytes per
second." This is also where the "each choice buys one thing and gives up another" thesis gets said in units, once per
act, instead of as scattered "The price is…" lines (see N13).

**N7. Act endings do not pull (end of Acts 0, 3, 4, 5).**
- Act 0 ends "This job comes back at every step that follows." and Act 1 opens by repeating 0.1's cell definition. No
  question carries the viewer into the die. *Fix:* end 0.2 with "But first: why can't a memory chip simply run faster?
  The answer starts inside the cell."
- Act 3 ends on "LPDDR6 carries it inside the burst: 288 bits, of which 256 are data." — a detail, then a hard cut to
  "There is a third way". *Fix:* close 3.6 with "Shared wires bought capacity; private wires bought speed or thrift.
  Both still cross a circuit board, and a board can carry only so many wires."
- Act 4 ends on a stick number (see N4). *Fix:* end 4.6 on SPHBM4 as the pivot: "Fewer, faster wires that reach
  farther: take that idea all the way, and memory leaves the package altogether." 5.1 then follows naturally.
- Act 5 ends on a hedge: "A first JEDEC standard for it, for LPDDR6, was nearing completion in 2026." *Fix:* move the
  date to screen; end 5.4 on "So these units do simple multiply-adds, not general computing." or better, a turn into
  Act 6: "No single answer wins. The machines that matter most use them all at once."

**N8. Act 2's order splits the buffer setup from its payoff, and 2.5 is a feature list (2.4–2.7).** "Remember this
buffer; it comes back" (2.4) pays off in 2.7, but 2.5 (DDR5 module) and 2.6 (PC clock, laptop socket) sit between, and
2.6 jumps from servers to PCs and back. 2.5 lists four DDR5 features (sub-channels, PMIC, on-die ECC, module ECC)
rather than answering a problem; the sub-channel actually *is* an answer to a problem the script already set up in 1.3
(doubling the prefetch to sixteen on sixty-four wires would return 128 bytes, two cache lines). *Fix:*
- Order 2.1, 2.2, 2.3, 2.6 (CKD only: "PC modules have no RCD, so…"), 2.4, 2.5, 2.7, 2.8. Move 2.3's last sentence
  ("The data wires are not buffered…") to open 2.4, so 2.6 can sit after the RCD as its PC counterpart.
- Move the CAMM2 sentence from 2.6 to 3.6, where the compression connector pays off (replacing "The flat compression
  connector changed that.").
- 2.5 opening: "DDR5 then rebuilt the module. A sixteen-bit prefetch on sixty-four wires would return 128 bytes, two
  cache lines at once. So DDR5 split the wires into two independent sub-channels of thirty-two, each returning exactly
  sixty-four bytes." (Replaces lines 254–256.)

**N9. Act 5 reads as a catalogue, and 5.1 carries three claims (5.1, 5.2).** Four types in 3.5 min, each in its own
45–80 s scene; with no ladder (N2) it is a list. 5.1 is the longest scene in the video (≈ 81 s at 145 wpm, ≈ 89 s
projected) with pins, per-pin bandwidth, duplex and the read/write turnaround simulation, the controller move, latency,
the link-is-not-the-slow-part, OMI, energy and the cloud rationale. 5.2 (flash) is the weakest link to the thesis (a
different cell, and no wire mechanism the story uses) and exists mainly for 6.1's "flash holds saved context". *Fix:*
- 5.1, cut to about 140 words: keep pins, per-pin bandwidth and "runs both ways at once" in one sentence; keep
  controller move, latency, "the link is not the slow part … the rest is controller and protocol", energy, and the
  cloud reason. Drop the OMI clause and the turnaround simulation from narration (keep both on screen). Make the cloud
  reason a callback to 2.1: "Remember that memory can be half of a server's cost; in that same cloud, half the memory
  rented to virtual machines was never touched."
- Fold 5.2 into 6.1 as two sentences: "Behind them sits flash: thousands of times slower to answer and worn by every
  write, so it holds what is written once and read often, such as saved conversation context." High Bandwidth Flash
  goes on screen only. Saves ≈ 75 words and one scene; Act 5 becomes CXL (farther), SRAM (closer), PIM (no exit at all),
  a clean three-beat.

**N10. The last 90 seconds lose energy (6.2 end, 6.3).** 6.3's middle is a spoken list of four read-all times
(726–728), then a hedged DDR6 preview ("previewed by JEDEC in late 2026 and not yet final") in the last 30 s, then the
title line. The ending does not return to the opening image in narration (it does only on screen), and the closing line
carries only half of the thesis. *Fix:* rewrite 6.3 as:
"Put every card on one map: gigabytes against gigabytes per second. / The diagonal lines are the time to read
everything once: hundredths of a second for HBM and GDDR, about a second for LPDDR, seconds for a server socket, a
minute for CXL. / For our job, that time is the floor under every token. / Even the next DDR, shown as a preview in
2026, is a move on this map: more wires, terminated like LPDDR. / Go back to the four chips from the start. / Under
each sits the same cell. One sends out thirty times as much as another because it chose a different wire, and paid
for that in capacity, energy, cost or the freedom to replace it. / The cell is the same; what you choose is the wire."
(≈ 125 words, down from 156.)

**N11. Scene 1.3 is overloaded and its "atom" never becomes a rule (1.3; 2.5, 4.3).** In about a minute: prefetch,
burst, the GDDR6 one-nanosecond example, DDR4/DDR5 prefetch, the 64-byte atom, the 32-byte atom, GDDR's channel splits
(32 → 2×16 → 4×8), banks and bank groups. This is the first real drop in energy (minute 4–5). The atom comes back only
once (4.3, "Each pseudo-channel still delivers the thirty-two-byte atom"), and 2.5's sub-channels are not tied to it.
*Fix:* replace line 131 (the GDDR split) with the rule, and pay it off in 2.5 (N8) and 4.3: "Every family keeps its
atom about this size, so as bursts get longer, channels get narrower. Watch for that rule: it explains DDR5's split
module and HBM's pseudo-channels." Put the GDDR 32 → 16 → 8 split on screen only. Saves ≈ 10 words and turns a detail
into a device.

### Minor

**N12. Repetitions that cost time.** (a) 1.1 line 77 repeats 0.1 line 33 almost verbatim (1T1C); open 1.1 with "Zoom
into that cell." (b) The 3× wafer per bit is stated in full in 4.5 (line 554) and again in 6.2 (line 706); in 6.2 say
"Remember the three times the wafer from the stack" and move on. (c) "More than a hundred and sixty processor pins per
channel" in 2.8 and 5.1; make the second a callback ("those hundred and sixty pins"). (d) The cloud figures: 2.1 "half of
what a server costs", 5.1 "half … never touched", 6.1 "most bytes sit idle" — two different halves and then "most",
which contradicts 5.1; tie 5.1 to 2.1 (N9) and change 6.1 line 689 to "…where half the bytes sit idle."

**N13. The "The price is / The cost is" formula is used about ten times** (2.2, 2.3, 2.4, 2.5, 2.7, 2.8, 3.3, 3.4,
3.5, 5.1). It matches the thesis but becomes mechanical by Act 3. Keep it at the family level (with the card ledger,
N6) and vary the rest ("In exchange…", "What it gives up…", or state the cost as a fact without a lead-in).

**N14. "DDR5-6400" is spoken from 1.2 onward, but what the number means is only explained in 2.2** ("megatransfers per
second, meaning million bits per second on each wire"). *Fix:* in 1.2, "…in DDR5-6400, whose pins each carry 6,400
million bits per second, …" and shorten 2.2 line 200 accordingly.

**N15. 1.2 adds a second timing the viewer does not need (lines 105–106).** The viewer has just learned "open a row";
the bank cycle time (45–60 ns) is a new quantity for one sentence. *Fix:* "The other families sit in the same range."
with all numbers on screen. Saves ≈ 30 words, brings 1.2 on target.

**N16. 3.2 is hard to follow at lines 365 and 367, and PAM3's cost is missing.** "Each of its eyes is half the swing,
taller than PAM4's third, at a symbol rate only a third higher than PAM4's" stacks three fractions. Line 367 says "worth
more than the slower symbol", but PAM3's symbols are *faster* than PAM4's; the trade is a taller eye against a faster
symbol. *Fix:* "Three levels leave each decision half the swing instead of a third, at the price of a symbol rate a
third higher than PAM4's. / On a circuit board, noise and reflections hurt more than loss, so the taller eye won."
State one cost of PAM3 itself (receiver complexity or encoding) if a source supports it.

**N17. 3.4 crowds four number pairs into one minute** (0.5 vs 1.1 V; 3 vs 15 mW per wire; 80 vs 0.3 mW idle; 5 vs
20–30 pJ/bit), and it does not name itself as the payoff of 2.8's "energy, which the next act measures". *Fix:* cut
line 402 (per-wire termination power; keep on screen); open line 405 with "Here is the energy bill promised for the
shared wire:".

**N18. 3.6 runs +27 % and carries two claims** (a connector for LPDDR; ECC inside the LPDDR6 burst), plus a dated
hedge. *Fix:* drop "a JEDEC standard nearing completion in late 2025" and "where signal integrity allows" from
narration (keep on screen); receive the CAMM2 sentence from 2.6 (N8); add the Act 3 pull (N7). Net about the same
length but two clean beats.

**N19. Dated hedges at the ends of scenes deflate them** (3.6, 4.6 "no product had been announced by late 2026", 5.4
"was nearing completion in 2026", 6.3 "not yet final"). Speak one word ("planned", "announced", "a preview") and put
the date on screen, per the evidence rules.

**N20. Types that leave without a cost.** 3DS (2.8: only a power advantage; the cost of stacking, price and thermal
density, is not said), CUDIMM/CSODIMM (2.6), CAMM2 (2.6/3.6), PAM3 (3.2, N16), HBM4's logic base die (4.6: a costlier
logic wafer under every stack). One clause each, if sourced.

**N21. 4.1 ends flat and runs +15 %.** "Its first product shipped in 2015." is a date, not a beat; line 466 is 41 words.
*Fix:* split 466, drop line 471, end on "The same idea then succeeded beside a large graphics processor, where cost
mattered less than bandwidth." (the reason is the point).

**N22. 6.2's price line is 40 words and the most volatile fact in the video sits in the climax.** *Fix:* "On the spot
market, one DDR4 chip went from about a dollar and a half to about forty in two years, and analysts count the shift of
wafers to HBM among the causes." Keep dates on screen. If the accuracy round weakens the attribution, cut it: 6.2
stands without it.

**N23. Seconds-to-read-all appears only at the very end (6.1, 6.3).** It is the stick turned around (time per token
≥ bytes ÷ bandwidth), so plant it in 0.2: "Put the other way: reading seventy gigabytes once is the shortest time one
token can take." Then 6.1's "read end to end about thirty times a second" and the 6.3 diagonals are callbacks.

**N24. Long sentences for one cue.** Thirteen narration lines run 30 words or more and will be long single cues with no
visual beat: 2.2 (line 200, 36 words), 2.3 (224, 30), 2.6 (279, 35), 2.7 (293, 34), 3.1 (342, 35), 3.4 (405, 30),
3.5 (424, 33), 3.6 (443, 34), 4.1 (466, 41), 4.4 (529, 36), 5.1 (595, 35), 5.2 (618, 31), 6.2 (710, 40). Split each at
its colon or semicolon.

**N25. 4.4's latency sentence is a second surprise squeezed into the last line.** "HBM is not low latency" is one of the
story's promised expert surprises; give it its own line pair and a beat on screen rather than a trailing "Nor is…".

### Nits

**N26.** Numbers are written both as digits ("128 gigabytes", "1,024 wires", "768 gigabytes raw and 720 usable",
"44 gigabytes") and as words; pick one convention for the TTS verbatim check.

**N27.** "In a 3DS package" (2.8): say "In a stacked package, called 3DS," so the viewer is not left with a letter code.

**N28.** "The card on the right keeps score" (1.4) fixes a layout before the storyboard exists; "This card keeps score"
is safer.

**N29.** 2.1 ends on the cloud-cost line, which is the right plant (N9) but currently reads as an afterthought; add
"Remember that number." only if N9's callback is adopted.

---------------------------------------------------------------------------------------------------------------------

## 3. Cut and move plan (to about 4,000 words)

| Change | Scenes | Words |
|---|---|---|
| Fold 5.2 into two sentences of 6.1; HBF on screen only (N9) | 5.2, 6.1 | −75 |
| Trim 5.1 to ≈ 140 words (N9) | 5.1 | −55 |
| Rewrite 6.3 (N10) | 6.3 | −30 |
| 1.2: one sentence for the other families (N15) | 1.2 | −30 |
| 1.3: atom rule instead of GDDR split (N11) | 1.3 | −10 |
| 1.1: drop "The controller spreads this…" (keep on screen) | 1.1 | −16 |
| 2.2: shorten line 200 once MT/s is defined in 1.2 (N14) | 2.2, 1.2 | −12 |
| 2.3: drop the speed-step list from the cost line (screen keeps it) | 2.3 | −12 |
| 2.7: shorten line 293 (one per-core pair, no years in speech) | 2.7 | −10 |
| 3.2: simplify 365/367 (N16) | 3.2 | −10 |
| 3.4: cut line 402 (N17) | 3.4 | −20 |
| 3.6: drop hedges (N18) | 3.6 | −15 |
| 4.1: split 466, drop 471 (N21) | 4.1 | −20 |
| 4.6: drop the trailing hedge; stick moves to 4.3/4.4 (N4, N19) | 4.6 | −35 |
| 5.4: date hedge to screen (N19) | 5.4 | −15 |
| 6.2: shorten the price line; shorten the 3× restatement (N12, N22) | 6.2 | −25 |
| **Subtotal cuts** | | **≈ −390** |
| Additions: ladder (N2) +55, 0.1 trade-off line and 4.3 payoff (N3) +30, stick comparisons (N4) +25, conversation plant (N5) +20, card ledger lines (N6) +60, act pulls (N7) +45, 2.5 reframe (N8) +10, read-all plant (N23) +15 | | **≈ +260** |
| **Net** | | **≈ −130 → ≈ 4,300 words ≈ 33 min** |

That is still about 3 min long. To reach ≈ 4,000 words (≈ 31.5 min projected) take one or two of these structural
options as well:
- **Drop the card ledger lines (N6b) and keep the card visual only** (−60), relying on the 6.3 map line to close the
  device. Weakest option for the thesis.
- **Compress 4.1 to three sentences** ("Many slow wires were first tried for phones, as Wide I/O; vias through silicon
  were too costly for a phone. The idea succeeded beside a large graphics processor. The first HBM, in 2013, used 1,024
  wires at one gigabit per second: 128 gigabytes per second per stack.") (−60).
- **Merge 6.2 into a shorter beat after 4.5** (wafer share and the price line, ≈ 50 words), freeing 6.x for the rack
  and the map (−80). The wafer trade then lives where the 3× is explained, and Act 6 is two scenes.
- **Shorten 1.1** to the charge, the leak, the 32 ms and the simulated refresh tax (−40).
Taking the last three gives ≈ 4,120 words; with the ledger kept visual only, ≈ 4,060. Retarget the scene minutes to
the new counts at 128 wpm effective rather than 145 wpm.

Rebalance targets once cut: 6.1 is already short (−15 %) and absorbs 5.2; 4.3 and 4.5 run short and can take the HBM
stick reading and the 30× payoff without exceeding their targets.

---------------------------------------------------------------------------------------------------------------------

## 4. Where the energy is high and where it drops

- **High:** 0.1 (hook), 1.2 (the row that never got faster), 2.2 (echoes, the eye closing), 2.7 (the buffer returns),
  3.1 ("Now remove the sharing"), 3.3 (the 32 GB card cannot hold the model), 4.3 (height adds capacity), 4.4 (close is
  not cheap), 6.1 (two tanks, different pipes).
- **Drops:** 1.3 (dense mechanism, minute 4), 2.5–2.6 (feature list, then a detour to PCs, minutes 9–10), 3.4 (four
  number pairs), 5.2 (flash aside), 6.3 middle (spoken list and a hedge in the last minute).
- **Rhythm:** the "problem → fix → price" cadence repeats with almost the same words in every scene of Act 2; the card
  ledger (N6) and the reorder (N8) break the sameness.

## 5. Recurring devices: verdict

- **Measuring stick:** earns its place (seven appearances, one clear formula, the fit/doesn't-fit moment in 3.3 is the
  best single beat for a non-expert), but only if each reading is compared with the server socket (N4) and capacity's
  second job is planted before 6.1 (N5).
- **Wire card:** does not yet earn its place; it is silent after 1.4 and too dense to read. Either give it one spoken
  ledger line per family and four rows (N6), or demote it to the final map only.
- **Seconds-to-read-all:** good idea introduced too late; plant it in 0.2 as the stick turned around (N23), then it
  carries the final map naturally.

---------------------------------------------------------------------------------------------------------------------

## Counts by severity

- Blocking: 0
- Major: 11 (N1–N11)
- Minor: 14 (N12–N25)
- Nit: 4 (N26–N29)

## The 3 most important fixes

1. **Cut to about 4,000 words and re-budget at the measured rate** (N1, §3): about 34 min projected now, because the
   145 wpm plan ignores 2.3 min of cue silence and the voice's ≈ 139 wpm.
2. **Say the ladder aloud and answer the opening puzzle** (N2, N3, N10): one ladder sentence at the end of 1.4, one at
   the start of Act 5, a "that is the thirty times" payoff in 4.3, and an ending that returns to the four chips with
   both halves of the thesis.
3. **Make the devices work** (N4, N5, N6, N7): compare every stick reading with the server socket, plant "conversations
   need capacity too" before 6.1, give the wire card a spoken ledger line per family (or demote it), and end Acts 0, 3,
   4 and 5 with a line that pulls into the next act.
