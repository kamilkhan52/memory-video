# Round 9: narrative and pacing review (draft 9)

Reviewer: fresh narrative and pacing reviewer, round 9. Read only `ops/prompts/script_review.md` and
`docs/reviews/r9_viewer_copy.md`. Rate used: 132 words per minute including cue pauses (TTS calibration), not the
brief's 128.

## Verdict

Draft 9 works as one 30-minute story. The thread, "same cell, different wires: each wire buys one thing and pays with
another", runs from the first line to the closing title, and every act ends by pulling into the next. Each memory type
enters as the answer to a problem the previous scene raised, and all but one (SPHBM4) leave with a spoken cost. The
four recurring devices (ladder, job, wire card, seconds to read all of it) each pay off more than once. The job's
peak (113 tokens per second, against the socket's 9) lands about three quarters of the way through, just before the
story turns outward. I find **no major problem**. What is left is minor: one ambiguous connective in the densest
scene (1.3), one pull line whose object is unclear when heard (3.6), a repeated and slightly conflicting set of
read-time numbers at the start of the last 90 seconds (6.1 to 6.2), the long accounting middle of 3.4, and SPHBM4's
cost being shown on screen but never said. The recommended edits save 5 words net. The optional ones bring the draft
to 4,248, under the 4,250 ceiling.

## Timing

- Narration: 4,245 words in 261 cues, about 32.2 min at 132 wpm. Six silent act cards at 2.5 s each add 15 s, so the
  video runs **about 32.4 min**, or 32:35 on the rounded scene targets. That is about 8 % over "about 30 minutes".
  It is inside the agreed 4,250-word ceiling, and I do not ask for further cuts.
- Scenes: every scene is within ±6 % of its target. The low outlier is 2.3 (−6 %), which has a silent CKD beat at its
  tail. The high outlier is 2.4 (+5 %). Neither matters.
- Shape by act: the mechanism setup (Acts 0–1) is 6.6 min, about 20 %. The three ladder acts (2–4) are 20.0 min,
  about 62 %. The two widening acts (5–6) are 5.5 min, about 17 %. The two outer ends are short and the middle is
  heavy, which suits the story. Acts 2, 3 and 4 are within 0.3 min of one another, so no rung feels short-changed.
- Peaks: the 200× hook (0:00), the ladder (about 6:00), "the data buffer … came back for bandwidth" (about 12:00), PAM3
  (about 15:00), the opening adding up and the job's peak in 4.3 (about 22–23.5 min), the SRAM rack line (about
  27:30), and the two tanks (about 29:30).
- Troughs: the middle of 1.3 (the batch, pace and graphics-pace lines), the run of fixes in 2.3–2.5 (short scenes,
  saved by "Remember this buffer"), the accounting middle of 3.4 (cues 6–13), and the five-part list in 4.5. Only 3.4
  needs action (m4). 4.5's list holds up because each item has its own moving visual: gauge, arrow, yield bar,
  wafer.
- Spoken pauses: the 1.2 s gap after each scene plus the act cards give the viewer real breaks at every act seam.
  The production note's silent beats (2.3 tail, 3.6 strip, closing title) are needed. Keep them.

## First 60 s

At 132 wpm the first minute covers lines 1–7 of 0.1, ending on "…and how fast an AI model answers." It is strong:
- The hook comes first, in under 5 s ("about two hundred times as many bytes per second"), with an unexplained gap
  the viewer wants closed.
- The question comes within 15 s (which four packages), and the thesis image comes by about 25 s (open them, same
  cell).
- Two concrete numbers (6.4 against twelve hundred) make the 200× real. "The difference is not in the cells but in
  the wires" states the thesis plainly by about 40 s.
- By 55 s the stakes are said in human terms: server cost, phone power, AI speed.
- Line 8 ("…that is why all four still exist") promises the trade-off story that 6.2 delivers.

The minute introduces no jargon except "die", which is defined in the same sentence. Nothing needs to change. One
small point: "about twelve hundred" drops its unit. That is fine by ear, because the previous line just said
"gigabytes per second", and the bar labels show it.

## Last 90 s

The last 90 s is all of 6.2 (184 words, about 84 s plus the closing-title hold). Its order is right:
1. the map;
2. what the diagonals mean;
3. the read-time bands;
4. five "bought … paid in …" lines, the spoken form of the wire cards;
5. the turn to "the same factories" and the wafer share;
6. the consequence ("the wire chosen for one machine takes bits away from every other");
7. the bookend line returning to 0.1's 200×.

The wafer turn is new information inside the last 30 s, but it works. It pays off 3.3's and 4.5's "times the wafer"
and lifts the story from engineering to the system level.

**Weakness:** the band lines ("Hundredths of a second for HBM and GDDR, up to about a second and a half for LPDDR." /
"Seconds for a server socket, over ten for a CXL card.") come about 20 s after 6.1 has already spoken the two tanks'
read times. By ear, 6.1's LPDDR ("about a second") and 6.2's ("up to about a second and a half") sound like two answers
to the same question. Folding them into one range line (m3) gives the close about 4 s more air before the closing
title.

## Recurring devices

- **The ladder** (1.4 → 3.1 "Next rung" → 4.1 "The last rung" → 5.1 "the ladder's far end" → 5.2 "At the near end"
  → 6.1 "several rungs … at once"). It earns its place. It is the act structure said aloud, and it is what lets Act 5
  step "past both ends" without a new framing. "Each rung keeps the same cell, in a die built around its exit" (1.4)
  heads off the "but the dies differ" objection before 3.3 and 4.5 raise it. Keep it as is.
- **The job / measuring stick** (0.2 → 2.1 "keep that number" 9 → 2.2 7 → 2.6 23 → 3.3 "cannot hold the model at all" /
  25 → 3.5 8 → 4.3 113 → 5.1 one token every two seconds → 6.1 becomes read-the-whole-tank). It earns its place more
  than any other device: it turns each family's GB/s and GB into one number the viewer can carry. It shows the capacity
  cost (3.3's 32 GB card) as clearly as the bandwidth gain, and it peaks at the right moment (4.3). The spacing of
  roughly one reading every 2–4 minutes keeps it from wearing thin. 5.3's "That suits our job with one user…" is a good
  late use that ties PIM back to 0.2's many-users line. Keep it.
- **The wire card** (introduced 2.7; spoken verdicts in 3.3, 3.6, 4.3; CXL on screen only in 5.1). It earns its place.
  The fixed "On the wire card: …" form makes each family's score comparable by ear, the DDR5 reference row makes "twice",
  "three times" and "twenty times" concrete, and 6.2's five "bought / paid" lines are its summary. The only gap is that
  CXL's card is never spoken (n4). I would not pay about 16 words to fix that at this budget.
- **Seconds to read the whole memory once** (6.1 bridge → 6.2 diagonals). It earns its place, as the job's last form
  rather than a new device. 6.1's bridge line "Our job timed one read of the model; now time one read of a whole tank"
  is the right hinge, and "the shorter it is, the more often each byte can be used" says what the diagonals are for.
  It is spoken twice in a row (6.1 then 6.2), and m3 removes the second, slightly different, telling.

## Entry and exit of each memory type

| Type | Enters as the answer to | Cost said aloud | OK? |
|---|---|---|---|
| DDR on a DIMM (2.1) | capacity you can add later | speed (2.2), pins and energy (2.7) | yes |
| RDIMM / RCD (2.3) | twenty loads on each command wire | a chip, a clock of delay, a new RCD per speed step | yes |
| UDIMM, SODIMM, CKD (2.3) | screen only | screen only | fine (a deliberate cut) |
| LRDIMM (2.4) | data-wire loads at three modules per memory channel | delay, power, price; then DDR5 drops it | yes; "Remember this buffer" is a strong set-up |
| DDR5 two-channel module, on-die ECC (2.5) | the 1.3 atom rule | twice the check chips | yes |
| MRDIMM (2.6) | cores outran bandwidth | ten chips, power, price, one module per memory channel | yes; best payoff in Act 2 |
| 3DS (2.7) | capacity behind one load | "Stacking has a price; HBM will show it in full" (deferred) | yes |
| GDDR7 (3.1–3.3) | a graphics card needs bandwidth (2.7 pull) | transceiver power, capacity, wafer | yes |
| PAM3 (3.2) | symbols too short at GDDR7 rates | "What it gives up: …" | yes |
| Clamshell (3.3) | the capacity cap | "bandwidth does not" | yes |
| LPDDR (3.4) | a phone's battery and idle time | reach and capacity | yes |
| DDR6 preview (3.4) | evidence the ground-terminated wire won | none needed (a preview) | yes |
| LPDDR in the package (3.5) | "Can phone memory also deliver bandwidth?" | fixed capacity, edge pins | yes |
| CAMM2 / LPCAMM2 / SOCAMM2 (3.6) | 3.5's "capacity is fixed the day the board is built" | one package per channel, no second module, 1.5–2 TB against 3–6 TB | yes; LPCAMM2 has one line, which is enough |
| Wide I/O (4.1) | a failed first try at wide | TSV cost; "little use" | yes; a short failure story that adds energy |
| HBM (4.2–4.5) | boards carry only so many wires (3.6 pull) | wafer, edge, height, heat, yield, no replacement | yes |
| HBM4 (4.6) | "With the edge full" | stacking costs inherited (unsaid) | acceptable |
| SPHBM4 (4.6) | needing silicon under the wires; reach | **screen only** ("stronger transceivers") | m5 |
| CXL memory (5.1) | idle rented bytes; pins run out | latency, energy | yes |
| SRAM (5.2) | no off-chip wire at all | area (the rack line lands it) | yes |
| PIM (5.3) | the narrow exit of 1.4 | bits and weak transistors | yes |
| Flash (6.1) | overflow behind the tanks | hundreds of times slower, wears with writes | yes |

## Findings by severity

### Major

None. Under the round-5 calibration, nothing in draft 9 is a structural problem that needs a clear fix, and there is
no point where a viewer cannot follow the next step.

### Minor

**m1. 1.3, the densest scene: "Either way" reads as "regardless".**
Quote: "DDR5's pins run twice as fast as DDR4's, and each read fetches sixteen bits per pin instead of eight." / "Either
way, the array hands over one batch about every two and a half nanoseconds: DDR5 doubled the batch, not the pace."
- **Problem:** "Either way" is meant as "in both DDR4 and DDR5". The previous line offers no choice of ways, though, so
  by ear it sounds like "whatever the case". This lands in the 13-cue, 1:35 scene where the viewer has the least slack,
  on the line that carries the scene's key contrast (batch against pace).
- **Fix (0 words):** "In both, the array hands over one batch about every two and a half nanoseconds: DDR5 doubled the
  batch, not the pace."
- **Production:** hold the bank-group beat (screen item 4) for a full cue, so the 2.5 ns has its visual reason before
  the GDDR line.

**m2. 3.6, the pull into Act 4: "those carry only so many" has no object.**
Quote: "Shared or private, every wire so far crosses a circuit board or the board inside a chip package, and those
carry only so many."
- **Problem:** this is the act's cliffhanger, and 4.2 answers it ("A thousand wires per stack cannot cross a circuit
  board"). Heard once, though, "those" could be the wires or the boards, and "only so many" lacks its noun. The pull
  works only if the viewer hears that boards limit the **number of wires**.
- **Fix (+2 words):** "Shared or private, every wire so far crosses a circuit board or the board inside a chip
  package, and a board carries only so many wires."

**m3. 6.1 → 6.2: read times told twice, the second time slightly differently, at the start of the last 90 s.**
Quotes: 6.1 "The HBM can be read whole in about a thirtieth of a second; the LPDDR takes about a second." Then, about
20 s later, in 6.2: "Hundredths of a second for HBM and GDDR, up to about a second and a half for LPDDR." / "Seconds
for a server socket, over ten for a CXL card."
- **Problem:** the second telling repeats the first, and by ear the LPDDR figure changes, from "about a second" for the
  rack to "a second and a half" for the band. It also spends 29 words of numbers in the stretch that should belong to
  the recap and the turn. The bands are drawn and labelled on screen (6.2 items 3), so the ear needs only the range.
- **Fix (−9 words, −1 cue):** replace both lines with one: "From hundredths of a second for HBM, through seconds for a
  server socket, to over ten for a CXL card."

**m4. 3.4, the longest scene (2:10, 17 cues): six accounting cues in a row with no visual reset.**
From "Every chip also draws power just to stay ready…" through "Much of the rest is the power its chips and the RCD
draw, busy or not." the viewer hears a method caveat, three energy numbers and a three-part breakdown, all over the
same bar chart. This is the likeliest place in the video for attention to drop. Each line is needed and has been
argued over in earlier rounds, so I do not propose cutting words.
- **Fix (0 words):** in the storyboard, split 3.4 into two scenes at "So count both the same way, with the same memory
  per channel, including the processor's end of the wire.":
  - **3.4a, "Three savings"**: the rails, the current arrows, the idle strip. About 0:50.
  - **3.4b, "Counting the bill"**: the bars, the inset, the tenth-load chart, DDR6, the price. About 1:20.

  Give 3.4b a fresh visual entry: the bars grow from zero as each number is spoken. The split also lets each half be
  timed from audio, as the production note asks.

**m5. 4.6: SPHBM4 is the only type that leaves without a spoken cost.**
Quote: "That needs no silicon under the wires and reaches farther, so stacks can sit back from the processor's edge."
- **Problem:** the story rule is that each type enters with a reason and leaves with its cost. SPHBM4's cost ("faster
  wires need stronger transceivers: more I/O energy per bit [estimate]") is on screen only, so to the ear the sibling
  looks free. It also leads into "Take fewer, faster, longer wires all the way…", and Act 5 then charges CXL for that
  same trade, so naming the cost here sets up 5.1.
- **Fix (+6 words, optional; the accuracy owner should confirm that the [estimate] tag can carry speech):** "That needs
  no silicon under the wires and reaches farther, so stacks can sit back from the processor's edge, at the price of
  hungrier transceivers."

### Nit

**n1. 0.2 "Either way" again.**
Quote: "Either way, every byte must come out of memory: why not make the chip itself faster?"
- **Problem:** this follows the many-users lines. The phrase has two readings, and it comes back in 1.3 and 4.2. The
  4.2 use is correct, because it follows "Either a whole slab … or small silicon bridges".
- **Fix (+2 words):** "One user or many, every byte must come out of memory: why not make the chip itself faster?"

**n2. 4.4 "Its rows open no sooner either:" has a weak referent for "either".**
- **Problem:** the previous line answered "is it frugal?" with "same range as LPDDR5X", not with a "no".
- **Fix (0 words):** "And its rows open no sooner: closeness saves the wire, not the work inside the memory."

**n3. 2.6 → 2.7: the move from MRDIMM to 3DS is implicit.**
- **Problem:** 2.6 ends on "one module per memory channel", which is a capacity cost, and 2.7 opens "The largest
  modules stack dies". Viewers who track will make the link; the others will hear a topic jump.
- **Fix (+2 words, optional):** "For capacity, the largest modules stack dies: in a package called 3DS, …"

**n4. The CXL wire card is never spoken.**
- **Problem:** the card fills on screen in 5.1 (item 6), but the spoken "On the wire card: …" pattern from 2.7 to 4.3
  skips it.
- **Fix:** a spoken verdict would cost about 16 words, for example "On the wire card: two thirds of a server module's
  bandwidth, hundreds of gigabytes, tens of centimetres away." That is not worth it at this budget, because the job
  line already gives the verdict. No change.

**n5. Two forward references with "shortly".**
- **Problem:** 2.4 has "stacks of dies we will meet shortly" and 3.4 has "which we meet shortly". Each one is fine.
  Together they are a small verbal tic.
- **Fix:** no change needed. If a later edit touches 3.4, "which we meet next" would vary it.

## Word ledger

| Item | Scene | Δ words | Δ cues | Status |
|---|---|---|---|---|
| m1 "Either way" → "In both" | 1.3 | 0 | 0 | recommended |
| m2 "and those carry only so many" → "and a board carries only so many wires" | 3.6 | +2 | 0 | recommended |
| m3 two band lines (29 words) → one range line (20 words) | 6.2 | −9 | −1 | recommended |
| n1 "Either way," → "One user or many," | 0.2 | +2 | 0 | recommended |
| n2 "Its rows open no sooner either:" → "And its rows open no sooner:" | 4.4 | 0 | 0 | recommended |
| **Subtotal, recommended** | | **−5** | **−1** | **4,240 words, 260 cues** |
| m5 "…, at the price of hungrier transceivers" | 4.6 | +6 | 0 | optional (accuracy owner to confirm the tag) |
| n3 "For capacity," | 2.7 | +2 | 0 | optional |
| **Total with optional items** | | **+3** | **−1** | **4,248 words, 260 cues (≤ 4,250)** |
| m4 split 3.4 into 3.4a / 3.4b | 3.4 | 0 | 0 | storyboard only |
| n4 spoken CXL card (+16) | 5.1 | — | — | not recommended at this budget |

At 132 wpm, the recommended set is about 32.1 min of narration, or about 32.4 min with the act cards.

## Counts

- Blocking: 0
- Major: 0
- Minor: 5 (m1–m5)
- Nit: 5 (n1–n5)

## The three most important fixes

1. **m2:** make Act 3's cliffhanger say what the board limits: "…and a board carries only so many wires." It is the
   pull that HBM answers, and it is worth two words.
2. **m3:** fold 6.2's two read-time band lines into "From hundredths of a second for HBM, through seconds for a server
   socket, to over ten for a CXL card." This removes the by-ear conflict with 6.1's LPDDR figure and gives the closing
   recap more air (−9 words, −1 cue).
3. **m4 with m1:** fix the two attention troughs without cutting words. Split 3.4 into "Three savings" and "Counting
   the bill" with a fresh visual entry for the bars, and in 1.3 replace "Either way" with "In both" so the batch
   against pace contrast is heard as intended.
