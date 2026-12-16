# Round 7: narrative and pacing review (draft 7)

Reviewer: fresh narrative-and-pacing agent, round 7. Inputs: `ops/prompts/script_review.md` (brief, calibration,
section 4) and `docs/reviews/r7_viewer_copy.md` (draft 7) only. Timing uses the calibrated 132 words per minute
including cue pauses. Word counts below were recounted from the narration lines of the viewer copy (4,203 words,
255 cues, matching the draft's own total).

## Verdict

Draft 7 holds one thread from the first line to the last. "Same cell, different wires" is stated in 0.1, the
mechanism is built in Act 1 (row timing is flat, the exit is the bottleneck), and the ladder of exits carries Acts 2
to 5. Act 6 brings the whole ladder into one machine and onto one map. The last line returns to the opening's "two
hundred times". Every act ends with a pull into the next. Every memory type the brief names enters as an answer to a
stated problem and leaves with a spoken cost; the one exception is HBM4 and SPHBM4 in 4.6 (minor). The job (the 70 GB
model) is the strongest device in the script. "Nine tokens per second" works as an anchor and is called back four
times, and the climax lands at about two thirds of the runtime (4.3, ≈ 19.5 min). I found **no major problem**: no
place where a viewer cannot follow the next step, and no structural fault that needs a clear fix. What remains is
pacing polish:
- 3.4 runs 2 minutes and needs a visual reset.
- The headings and the word table still carry stale scene targets.
- Two silent screen items need held beats that the runtime estimate leaves out.
- A few lines could be cut to fund two small clarity additions.

The word ledger below goes net −14 words.

## Timing

Recounted from the narration lines, at 132 wpm including pauses:

| Act | Words | Cues | Spoken | Heading says |
|---|---|---|---|---|
| 0 | 280 | 19 | 2.1 min | 2.2 |
| 1 | 566 | 34 | 4.3 min | 4.3 |
| 2 | 875 | 51 | 6.6 min | 6.9 |
| 3 | 850 | 54 | 6.4 min | 6.2 |
| 4 | 896 | 51 | 6.8 min | 7.0 |
| 5 | 403 | 24 | 3.1 min | 3.1 |
| 6 | 333 | 22 | 2.5 min | 2.5 |
| **Total** | **4,203** | **255** | **31.8 min** | |

- **Balance is good.** The three family acts (2, 3, 4) are within 25 s of each other. The setup (Acts 0–1, 6.4 min,
  20 %) and the close (Acts 5–6, 5.6 min) are in proportion. The climax at 4.3 sits at about 61 % of the runtime.
- **Scenes against their heading targets.** Most are within ±7 s. The outliers:
  - 3.4: **2:01 against 1:40** (+21 s). It is the longest scene by 22 s, with 16 cues against a median of 8.
  - 2.3: 0:32 against 0:45. 3.5: 0:33 against 0:45.
  - 4.3: 1:39 against 1:50. 2.2: 1:06 against 1:15. 4.6: 0:53 against 1:00.

  Heading targets are stale after the triage owner's cuts, and so is the per-scene table, which is still the
  reviser's 4,277-word table (minor m1).
- **Real runtime will be about 32–32.5 min, not 31.8.** Silent screen items have no cue to ride on, and the estimate
  does not count them: the CKD vignette in 2.3, the protection strip in 3.6, and the optional 4.4 item 8. Transitions
  between scenes add more. That is "about 30 minutes" within 10 %. It does not call for cuts beyond the ledger, but no
  word should be added without a matching cut (minor m7).
- **Scene length range is 32 s to 121 s.** Nothing under 30 s feels like a stub. 2.3, 2.4 and 3.5 are short and
  carry dense screens, so each needs its screen items timed to the audio, not the reverse.

## First 60 s

The first 60 s are 0.1 up to "Those wires set what a server costs…" (0.1 runs 67 s). They work:
- The hook ("two hundred times") is concrete and visual.
- The four sources name the four rungs before the viewer knows there is a ladder.
- "same kind of cell" is shown, not just said.
- Both numbers land (6.4 and 1,200 GB/s).
- The thesis arrives at 40 s.
- The three stakes (server cost, phone power, AI speed) each have a named payoff: 2.1, 3.4, and the job counters.

The closing clause "that is why all four still exist" gives the viewer the real question to carry, which is not *why
200×* (answered at once) but *why does anything else survive*. 0.2 then defines the two numbers and the job in 60 s
and ends on a genuine question ("why not make the chip itself faster?"), which Act 1 answers. No change needed.

## Last 90 s

The last 90 s are the last line of 6.1 plus 6.2 (86 s, 13 cues). The map gives the video a synthesis image. The
diagonals line (decision I5) now says what the reader gains ("the more often each byte can be used"). The five
parallel "bought … paid in …" lines are the right recap: short, rhythmic, one per rung, matching the family colours.
The wafer line ("takes bits away from every other") is a real system-level turn rather than a repeat, and it pays off
4.5's wafer ratio. The last line closes the loop on 0.1.

The one weakness is crowding. There are three endings in 50 s (recap, wafer twist, callback), and the map bands
repeat numbers the viewer heard 30 s earlier in 6.1. The wording does not need to change. The screen should let the
five recap labels stay up through the wafer bar, so the wafer line reads as a consequence of the recap and not as a
new topic. Also, "built for bytes that wait" duplicates the recap line five cues later (nit n1).

## Recurring devices

- **The job (measuring stick): earns its place, and is the best device in the script.**
  - It is set in 0.2 and anchored in 2.1 ("keep that number").
  - It moves at each new answer: 2.2 (7), 2.6 (23), 3.3 (cannot hold / 25), 3.5 (8, "nearly the server socket's
    nine", a real surprise), 4.3 (113, the peak), 5.1 (one token every two seconds).
  - It changes form in 6.1 into time to read a whole tank.
  - Its capacity side is used as well as its bandwidth side: 3.3's 32 GB card, 5.1's module that holds the model but
    is slow, and the user count in 0.2, 5.3 and 6.1.
  - Seven spoken readings never feel like a list, because each answers the scene's question.
- **The ladder: earns its place.** It is set in 1.4 and walked aloud at every act boundary: 3.1 "Next rung", 4.1 "The
  last rung", 5.1 "far end", 5.2 "near end", 6.1 "several rungs". It is the spine that makes Act 5 feel planned
  rather than appended.
- **The wire card: earns its place, mostly as a screen device.** The spoken verdicts all use one formula, ratio to the
  DDR5 module plus a serviceability word: "twice … soldered for good", "three times … replaceable again", "twenty
  times … bonded for good". They are short and give the viewer a running score. Three of its six rows (chips per
  wire, distance, I/O supply) are never spoken, which is fine for a screen device. Its family colours feeding the
  6.2 map is the right payoff.
- **Seconds to read all: earns its place, late.** It appears only in 6.1–6.2, but the bridge "Our job timed one read
  of the model; now time one read of a whole tank" makes it feel like the job's last form, not a new device.
  Seeding it earlier is not needed.

## Entry and exit of each memory type

| Type | Enters as an answer to | Leaves with (spoken) | OK? |
|---|---|---|---|
| DDR5 on DIMMs (2.1) | capacity you can add later; server cost | loads → speed (2.2); pins, energy (2.7) | yes |
| RDIMM / RCD (2.3) | command wires carry 10–40 loads | a chip, a clock of delay, a new RCD per speed step | yes |
| UDIMM/SODIMM, CKD (2.3) | screen only | screen only | fine |
| LRDIMM (2.4) | data-wire loads | delay, power, price; DDR5 dropped it | yes |
| DDR5 module split, on-die ECC (2.5) | the atom rule of 1.3 | check chips: a quarter more instead of an eighth | yes |
| MRDIMM (2.6) | per-core bandwidth stuck near 3 GB/s | ten more chips, power, price, one module per memory channel | yes |
| 3DS (2.7) | capacity behind one load | "Stacking has a price; HBM will show it in full" (deferred, paid in 4.5) | yes |
| GDDR7 (3.1) | bandwidth over capacity | capacity cap, wafer (3.3), soldered | yes |
| PAM3 (3.2) | NRZ symbols too short | symbols faster than PAM4's | yes |
| LPDDR5X (3.4) | the phone's battery and idle memory | reach and capacity | yes |
| In-package LPDDR (3.5) | bandwidth from many private channels | capacity fixed at build, pins along the edge | yes |
| LPCAMM2 / SOCAMM2 (3.6) | 3.5's "capacity fixed the day the board is built" | one package per channel, no second module: 1.5 TB vs 6 TB | yes |
| DDR6 (3.4) | preview: borrows the ground-terminated wire | none (a preview) | fine |
| Wide I/O (4.1) | wide not fast, on mobile | TSV cost: little use | yes |
| HBM / HBM3E (4.1–4.5) | bandwidth beside large GPUs | not frugal (4.4); stacking bounded on every side; wafer; not serviceable | yes |
| **HBM4 (4.6)** | edge full: each stack must carry more | **no spoken cost** | minor m6 |
| **SPHBM4 (4.6)** | reach, more stacks | **no spoken cost** (it is the bridge to 5.1) | minor m6 |
| CXL (5.1) | idle rented bytes, pins run out first | latency, energy, not for the model | yes |
| SRAM (5.2) | no off-chip wire | density: a rack holds less than one accelerator's HBM | yes |
| PIM (5.3) | keep the bits, send arithmetic | lost bits, weak transistors; helps less with many users | yes |
| Flash (6.1) | overflow | hundreds of times slower, wears | yes |

## Findings by severity

### Major

None.

### Minor

**m1. Stale scene targets, act minutes and word table (housekeeping that affects the storyboard).** Headings still
give the pre-cut targets: 3.4 "(target 1:40)" against 2:01 spoken; 2.3 "(target 0:45)" against 0:32; 3.5 "(target
0:45)" against 0:33; 4.3 "(target 1:50)" against 1:39. Act headings also disagree: "Act 2 (6.9 min)" against 6.6
spoken, "Act 3 (6.2 min)" against 6.4. The per-scene table is the reviser's 4,277-word table ("The per-scene table
below is the reviser's (4,277)"). The storyboard will time animations from these numbers.
*Fix:* rerun `tools/split_narration.py --check` on the final draft 7 and reset every heading target, the act minutes
and the table from it at 132 wpm. Delete the 4,277 table.

**m2. 3.4 is twice the median scene and needs a visual reset (no word change).** 16 cues and 2:01. After the three
bars ("twenty-two … six and a half … under five"), four analytic cues follow in a row ("Reading bits out…", "The
largest part of the gap…", "Much of the rest…", "At a tenth of full load…"). Energy dips there, on the video's
most important energy chart.
*Fix:* split 3.4 in the storyboard into two scenes at "Every chip also draws power just to stay ready…":
- **3.4a "Spent on energy"** (5 cues, ≈ 40 s): the phone's problem, half a volt, the ground-terminated zero, idle
  I/O.
- **3.4b "Counting it fairly"** (11 cues, ≈ 80 s): the principle, three bars, the decomposition, tenth load, DDR6,
  the price.

Give 3.4b a clean chart build so the decomposition cues each light one segment, as item 5 already plans. Narration
is unchanged.

**m3. 3.4: the phone's problem is set up aloud but paid off only by a silent outline.** The scene opens on "a small
battery, and memory that waits most of the time". The payoff, "At a tenth of full load the gap widens, because that
idle power is paid every second", does not say that this is the phone's case. The phone outline appears silently
(decision I3). A viewer who misses the outline loses the link between the scene's first and last argument.
*Fix (+5 words):* "At a tenth of full load, closer to a phone's day, the gap widens, because that idle power is paid
every second." This stays at the "estimate" level of the scene's first line and adds no number.

**m4. 4.4: "Scaled to that measurement, the same split still puts most of it inside the stack." is the weakest line
in Act 4's energy argument.** It is a hedge that restates the previous cue's point; the HBM2 split is already spoken.
It also sits between the 250 W measurement and the 7 pJ figure it leads to, and so delays the number the viewer is
waiting for.
*Fix (−15 words):* cut the line. Keep "inside the stack: ≈ 81 % [model, calibrated to the measurement]" on screen
(item 4). The spoken chain becomes: HBM2 split → 250 W measured → "Counted the way we counted DDR5 and LPDDR … about
seven picojoules per bit."

**m5. 4.4: "And that is with only a twentieth as much memory waiting behind each gigabyte per second."** The point
(from 3.4's principle) is that HBM *should* have an advantage here and still is no lower than LPDDR5X. "And that is
with" leaves the direction to the viewer.
*Fix (+1 word):* "And that is despite having only a twentieth as much memory waiting behind each gigabyte per second."

**m6. 4.6: HBM4 and SPHBM4 leave without a spoken cost.** The story rule is that each type enters as an answer and
leaves with its cost. HBM4 enters well ("With the edge full, each stack must carry more"), but its only consequence
line is a benefit ("room to route that many wires"). SPHBM4's cost is unspoken too. The scene is the bridge to 5.1,
so this is minor.
*Fix:* if the fact sheet has a sourced HBM4 cost (for example a foundry-made logic base die costing more than a
DRAM-process one, or the bump/TSV count doubling), add one clause to the base-die line, ≤ 8 words. An example to
check against sources: "…room to route that many wires, at a higher price per stack." If nothing is sourced, leave
the narration and add a Detail line saying HBM4 inherits 4.5's costs.

**m7. Silent screen items need held beats, and the runtime estimate omits them.** 2.3 item 4 (the CKD vignette,
moved to screen in draft 7) has no cue: at 0:32, with four screen items, it would either flash past or eat into 2.4's
first cue. The same applies to 3.6 item 5 (protection strip) and the optional 4.4 item 8.
*Fix:* in the storyboard, give each silent item an explicit hold, 3–4 s after the scene's last cue (≈ +10–12 s
total), and add that to the runtime line. Drop 4.4 item 8 if the full render runs over 32.5 min.

**m8. Act 2's middle: 2.5 interrupts the buffer arc (optional move).**
- 2.4 ends "Remember this buffer; it comes back." The next scene (2.5, 50 s) turns to the atom rule and ECC.
- Then 2.6 opens "Meanwhile…" and the buffer returns.
- 2.3, 2.4 and 2.5 also form a two-minute run of short "fix" scenes, the likeliest energy dip in Act 2.
- And 2.1 already says "A server module carries two of those channels" without the why.

*Option:* move 2.5 to directly after 2.1. Its "why" then sits next to the "what", and 2.2 → 2.3 → 2.4 → 2.6 becomes
one unbroken load-and-buffer arc ending in "The data buffer, invented for capacity, came back for bandwidth." The
move is word-neutral; drop "The corner rate dial stays still" from 2.5 item 1, because the dial first appears in 2.2.
The cost: 2.1's "keep that number" is followed by 50 s before 2.2 moves the counter. Adopt only if the storyboard
pass finds the 2.3–2.5 run sagging; the current order is followable.

### Nit

**n1. 6.2: "Seconds for a server socket, over ten for a CXL card, built for bytes that wait."** "Bytes that wait" is
already said twice in 5.1, and the recap line five cues later says "A serial link bought room for idle bytes".
*Fix (−5 words):* "Seconds for a server socket, over ten for a CXL card."

**n2. 3.6 opener: "LPDDR was specified for that short, clean path to a soldered package, with no connector."** "that"
points back past 3.5 to 3.4's last line, 35 s earlier.
*Fix (0 words):* "LPDDR was specified for a short, clean path to a soldered package, with no connector."

**n3. 6.2 crowding (screen only).** Keep the five recap labels on screen while the wafer bar builds, so "the wire
chosen for one machine takes bits away from every other" reads as the recap's consequence. No word change.

**n4. 2.1 term load (screen only).** Ten cues introduce DIMM, the memory channel pair, x4 chips, rank, two modules
and load, plus the yardstick. Build the screen strictly in spoken order, one label per cue, and hold the "memory
channel = 2 channels, 80 wires" box through the rank cue. No word change.

## Word ledger

| Item | Scene | Change | Words |
|---|---|---|---|
| m3 | 3.4 | add "closer to a phone's day," | +5 |
| m5 | 4.4 | "with" → "despite having" | +1 |
| m4 | 4.4 | cut "Scaled to that measurement, the same split still puts most of it inside the stack." | −15 |
| n1 | 6.2 | cut "built for bytes that wait" | −5 |
| n2 | 3.6 | "that" → "a" | 0 |
| m2, m7, m8, n3, n4 | — | storyboard / order only | 0 |
| **Net, without m6** | | | **−14 → 4,189 words, ≈ 31.7 min** |
| m6 (conditional, only if sourced) | 4.6 | one cost clause | ≤ +8 → ≤ 4,197 words |

Both totals are inside the 4,100–4,210 budget.

## Counts

- Blocking: 0
- Major: 0
- Minor: 8 (m1–m8)
- Nit: 4 (n1–n4)

## The three most important fixes

1. **m2 + m7: storyboard 3.4 as two scenes and give the silent items held beats.** The longest scene gets a visual
   reset. The runtime then counts the screen-only content (≈ 32.3 min real).
2. **m1: reset the scene targets, act minutes and the per-scene table from the final draft-7 count.** The storyboard
   times every animation from these numbers, and 3.4 is off by 21 s.
3. **m4 + m3 + m5: tighten the energy argument.** Cut 4.4's hedged "scaled split" line (−15), say aloud that the
   tenth-load case is the phone's (+5), and make 4.4's "twentieth" line say "despite" (+1). Net −9 words, and the
   3.4 → 4.4 energy thread reads in one direction.
