# Round 5: no-context viewer report

Reviewer: a fresh no-context viewer (a capable engineer who does not work on memory). Read only
`docs/reviews/r5_viewer_copy.md` (draft 5): the narration as heard and the On-screen labels as seen. Detail lines and
footnote markers were ignored. Date: 2026-12-16.

## Overall impression

I followed the video and would recommend it. The thread holds: the cell is the same everywhere, the wire is the
choice, and the ladder sets the order. The job counter (70 GB model, tokens per second, "keep that number") is the best
device in the video. It turns every family into one number I can compare, and it pays off at every rung. The opening
"200x" is settled in 4.3, including my immediate objection that it compares one chip with a stack of twelve. That was
satisfying.

I nearly got lost three times: the three meanings of "channel" in 1.3 to 2.1, the attribution of the energy gap in 3.4,
and the missing catch for SOCAMM2 in 3.6. Nothing would make me stop watching, and nothing misled me badly enough to
count as blocking.

## Findings

### Major

**M1. 1.3 to 2.1: "channel" changes meaning three times in about two minutes.**
- 1.3: "In DDR5, four eight-wire chips share one set of commands: a thirty-two-wire channel." Next line: "A server
  module carries two, so DDR5 calls each a sub-channel and the pair a channel."
- 1.4: "The exit, the channel, is the bottleneck."
- 2.1: "sixty-four data wires plus sixteen for error checking form one channel of two sub-channels." Then "ten chips
  with four data wires each fill one sub-channel."

**Problem.** I am given a definition and told one line later that the thing I just learned is called something else.
The "module" in that line is also not introduced until 2.1. In 2.1 a sub-channel then grows from 32 wires
(four x8 chips) to 40 wires (ten x4 chips), and nobody says why the chip width changed. The rule "longer bursts need
narrower channels" depends on knowing which unit "channel" means, so I had to rewind to follow it. The screen helps, but
by ear it is a tangle.

**Fix.** In 1.3, do not call the 32-wire group a channel first. For example: "In DDR5, four eight-wire chips share one
set of commands: thirty-two data wires that DDR5 calls a sub-channel. A server module carries two of them, and the pair
is called a channel." In 1.4, say "The exit, the wires out of the chip, is the bottleneck" instead of "the channel". In
2.1, add one clause: "server modules use narrower four-wire chips, ten per sub-channel: eight for data, two for
checking."

**M2. 3.4: I cannot tell which mechanism makes the roughly 3x energy gap.**

**Lines.** "A DDR5 server module: about twenty-two, about half of it on its wires and the chips that serve them." Two
lines later: "Moving a bit from the array to the pins costs about the same in both; much of the rest is idle power."

**Problem.** The scene gives three mechanisms: lower voltage, ground termination, and I/O that switches off when idle.
Then, at full read load, I hear that half the energy is "wires" and "much of the rest" is idle power. Idle power at
full load is counter-intuitive, and it is not said what is idle while the memory is saturated. I left unsure whether the
gap comes from the termination, the voltage or standby. "Put LPDDR5X on a module" also comes before LPDDR modules exist
in the story (3.6), right after "LPDDR runs short, soldered wires". For a moment I thought I had missed something.

**Fix.** After the 22 / 6.5 numbers, attribute the gap in one sentence and name what idles under load:
"Of the gap, the largest part is DDR5's wire: a higher voltage across termination that burns power on every zero; next
comes power the DDR5 chips and their buffer draw whether or not they are sending." Replace "much of the rest is idle
power" with that. Introduce the module case as an explicitly fair test: "To compare fairly, put LPDDR5X on a
module with as much memory per channel: about six and a half."

**M3. 3.6: SOCAMM2 is not given a spoken cost, so it seems to beat the DDR5 module on every axis.**

**Line.** "On the wire card: three times a server module, with module-sized capacity, and replaceable again."

**Problem.** Every family so far left with a price. Here I am told SOCAMM2 is three times the bandwidth, has the same
capacity, is replaceable, and (from 3.4) uses a third of the energy. The obvious question is why every server does not
switch. The video's own rule (each choice buys something and gives something up) breaks here. "One package per
channel" appears only on screen.

**Fix.** Add a spoken catch before the transition, for example: "The catch is still the private wire: one package per
channel, close to the processor, so a socket cannot add capacity by adding modules to a channel as DIMMs do." Use
whatever cost the sources support (reach, slots per processor, error protection). If the 720-of-768 protection point is
relevant, one spoken clause is enough.

### Minor

- **m1. 1.2. Line:** "a bank waits forty-five to sixty nanoseconds before its next row."
  - **Problem:** Opening a row was just 14 ns. Nothing says what fills the other 30 to 45 ns.
  - **Fix:** "...before its next row, because the row must be written back and the bitlines reset first."
- **m2. 1.3. Line:** "Graphics memory hands one over about every nanosecond, with rows no faster: only its path out of
  the array is faster."
  - **Problem:** The obvious question is why DDR5 does not do the same. 3.3 later says a gigabyte of GDDR7 takes 1.7x
    the wafer "though the report gives no breakdown". I wanted these two points linked, or at least an honest "that
    faster path costs silicon".
  - **Fix:** Append "at a cost in silicon" to the 1.3 line, if the sourcing allows it as an estimate.
- **m3. 1.3. Line:** "Other memories mostly use thirty-two bytes; bigger atoms would move bytes nobody asked for."
  - **Problem:** You just said the processor fetches 64-byte lines. Why do the others use 32? I assume GPUs fetch
    smaller pieces, but that is not said.
  - **Fix:** "Graphics and AI processors often fetch thirty-two bytes at a time, so their memories use that..."
- **m4. 2.3. Line:** "PC modules have no RCD; from about sixty-four hundred, their clock ... gets its own driver: the
  CKD."
  - **Problem:** Nobody says why PCs skip the RCD (fewer chips? one rank? cost?). The CKD is named and never used
    again, so it feels like a list item.
  - **Fix:** "PC modules, with fewer chips, skip the RCD; at the fastest speeds only their clock gets a driver." Drop
    the acronym from speech and keep "CKD" on screen.
- **m5. 2.5. Line:** "to keep whole-chip protection, each sub-channel needs its own, a quarter more chips instead of an
  eighth."
  - **Problem:** I do not know why a sub-channel needs eight check wires rather than four. "Whole-chip protection" is
    only visible on screen.
  - **Fix:** "Rebuilding a whole dead chip takes two check chips per request; with two sub-channels, the module needs
    four instead of two."
- **m6. 2.6. Lines:** "about a hundred gigabytes per second, twice a sixty-four-hundred module", then "Measured ...
  about nineteen hundred ... against twelve hundred."
  - **Problem:** I heard "twice", then measured numbers that are 1.6x. The reason (the baseline is faster DDR5-8000
    modules) is not spoken.
  - **Fix:** "...against twelve hundred with its fastest standard modules, which already run at eight thousand."
- **m7. 2.7 and 5.1. Lines:** "in pins, over a hundred and sixty per channel"; "Recall: a DDR channel needs over a
  hundred and sixty pins."
  - **Problem:** A channel is 80 data and check wires. What are the other 80-plus pins?
  - **Fix:** "...over a hundred and sixty per channel, once commands, clocks and grounds are counted."
- **m8. 3.2, 3.6, 4.1, 4.6. Lines:** "a JEDEC standard since 2024", and so on.
  - **Problem:** JEDEC is never introduced. I can guess from context.
  - **Fix:** At first use: "GDDR7, standardised in 2024 by JEDEC, the industry's memory standards body, ..."
- **m9. 3.3 and 4.5. Wafer ratios for HBM disagree between scenes.**
  - **Problem:** The 3.3 wafer strip shows "HBM 4x". 4.5 says aloud "about three times" (with "one report: 4x" on
    screen). Seeing 4x first and hearing 3x later made me doubt both.
  - **Fix:** Drop the HBM figure from the 3.3 strip, or show "HBM ≈ 3-4x" there.
- **m10. 3.4. Line:** "The price is reach and capacity: one package per channel, on a short, clean path."
  - **Problem:** The mechanism is missing: why does half a volt with ground termination cost reach? This is the
    natural "why doesn't DDR5 just do this?" question, and the DDR6 aside hints at it without answering.
  - **Fix:** "A half-volt signal leaves little margin, so it survives only a short, clean path with one package on it."
- **m11. 4.2 and 4.3. HBM signal levels.**
  - **Lines:** Spoken "HBM3 can afford to signal at only four tenths of a volt". The card shows "I/O drive 0.4 V
    (VDDQ 1.1 V)".
  - **Problem:** The DDR5 reference row also says VDDQ 1.1 V, so on the card HBM looks like it has DDR5's supply. The
    difference between swing and supply is never explained.
  - **Fix:** Show only "signal swing 0.4 V" on the HBM card, or say "a 0.4 V swing from a 1.1 V supply".
- **m12. 4.4. Line:** "About seven picojoules per bit, counted like the bars before: whole stacks, measured at a higher
  rate, where the study modelled a bare stack."
  - **Problem:** Too much is packed into one heard sentence. I heard "under four", then "seven", and could not catch why
    the number nearly doubled.
  - **Fix:** Split it: "Counted like the bars before, whole stacks plus the processor's end, it is about seven
    picojoules per bit. The study's four was a model of the bare stack."
- **m13. 4.4. Line:** "HBM is chosen because it alone puts terabytes per second and hundreds of gigabytes beside one
  processor."
  - **Problem:** I had just heard that HBM costs about as much energy per bit as LPDDR. My next question was "why not
    many LPDDR channels?" The answer (about 420 channels against 64) is only optional and silent on screen.
  - **Fix:** Speak it: "LPDDR would need about four hundred channels for the same bandwidth; no processor has the edge
    for that."
- **m14. 4.6. Line:** "its base die moves to a logic process, with lower-voltage transistors..."
  - **Problem:** "Logic process" versus DRAM process is not explained until 5.3 ("DRAM-process logic is weak").
  - **Fix:** "...moves to a logic process, the kind used for processors, which makes faster transistors than a DRAM
    process."
- **m15. 4.6 to 5.1. Line:** "That steps past the long-wire end of the ladder."
  - **Problem:** We were just at the short-wire end (HBM, then SPHBM4). The jump to the long end disoriented me for a
    beat.
  - **Fix:** "Now jump to the other end of the ladder, past the long shared wires."
- **m16. 5.1. On-screen item 4, the bus turnaround [sim].**
  - **Problem:** It introduces a new mechanism (a DDR bus pauses to turn around, losing up to a fifth with writes) with
    no narration. It is a lot to read in a dense scene.
  - **Fix:** Cut it from the screen, or give it one spoken clause.
- **m17. 5.3. Line:** "In one HBM-based design, half the dies gave up memory for compute."
  - **Problem:** I heard that half the dies have no memory. The screen says they kept half their capacity. I also
    could not tell whether processing in memory ships in products or is research.
  - **Fix:** "...half the dies gave up half their memory for compute," plus one word of status, for example "sampled"
    or "in products", as the sources allow.
- **m18. 6.1. Line:** "The model and active conversations sit in the HBM; overflow conversations can move to the
  LPDDR, then to flash."
  - **Problem:** "Conversations" is the KV cache from 0.2, but the link is not made, so the payoff of "more capacity
    means more users" is weaker than it could be.
  - **Fix:** "The model and each active conversation's working memory, the KV cache from the start, sit in the HBM..."
- **m19. 0.1 promise against the payoff. Line:** "Those wires set what a server costs..."
  - **Problem:** Cost is paid off only as "memory can be half a server's cost" and wafer ratios. I never got a price per
    gigabyte for any family, and that was the number I most wanted for comparing them.
  - **Fix:** If a public $/GB range exists for DDR5, LPDDR5X, GDDR7 and HBM3E, put it on the 6.2 map or the wire cards.
    If not, soften the opening to "what a server's memory costs in silicon".
- **m20. 6.2. Line:** "So the wire chosen for one machine takes bits away from every other."
  - **Problem:** This strong new idea arrives in the last minute, and its consequence (supply, prices) is left
    implicit.
  - **Fix:** Add "...so when accelerators buy HBM, every other kind of memory gets scarcer and dearer". Do this only if
    the sources support it; otherwise keep it as is.
- **m21. Latency across families (a wish).**
  - **Problem:** Apart from row-open times and the CXL numbers, I never learned whether GDDR or HBM is faster or slower
    to answer a load than DDR5. "Nor does an HBM2 row open any sooner" half-answers it.
  - **Fix:** One spoken line in 4.4 if a public figure exists. Otherwise this stays a curiosity.
- **m22. GDDR energy (a wish).**
  - **Problem:** "GDDR7: no public energy figure" on screen is honest, but I wanted at least a qualitative placement
    after 3.1's "the transceivers at both ends spend power on that speed".
  - **Fix:** None needed if nothing is sourced. Consider "likely between" only if a source supports it.

### Nits

- **n1. 0.1:** "One DDR5 chip ... One stack ... a dozen dies". As an engineer I thought "unfair: chip against twelve
  dies". The "per die: see Act 4" label handles it. Consider saying it: "per die it is still many times; we will see
  why."
- **n2. 0.1:** "a dozen dies on a base die". "Base die" is not explained aloud until 4.3. The grey die on screen covers
  it.
- **n3. 1.2 and 5.2:** 5.2 says SRAM has "a read that does not destroy the bit". 1.2 never says plainly that a DRAM read
  drains the cell. Fix: in 1.2, "amplifies it and writes it back, because reading drained the cell".
- **n4. 2.2:** "passes every slot, and at each slot a chip from every rank". This was hard to parse by ear. Fix:
  "passes every slot, and in each slot one chip per rank."
- **n5. 2.3:** "on a module of ten to forty chips, each must reach many chips". "Each" is ambiguous. Fix: "each command
  wire must reach many chips."
- **n6. 2.6:** "each core's share kept falling back to about three". Fix: "each new generation's share fell back to
  about three."
- **n7. 3.1:** "twenty-eight gigabits per second for every bit of bus width". This is awkward when heard. "Per data
  wire" would do, if accuracy allows.
- **n8. 3.2:** "Once the symbol rate is down, a board's noise and reflections hurt more than the remaining loss, so the
  taller eye won." Fix: "Below that rate, noise and reflections matter more than loss, so the taller eye won."
- **n9. On-screen jargon used once and never explained:**
  - "faster speed bin" (1.2)
  - "x4/x8" in 1.2, before x4 is defined in 2.1
  - "pseudo-channels" (4.3)
  - "x16 channels" (3.6, 4.4)
  - "1z node", "1b node" (5.2)

  Each one stopped my reading for a moment. Replace them with plain words or drop them.

## Where I got lost (summary)

- 1.3: channel, then sub-channel, then channel again (M1).
- 3.4: "much of the rest is idle power" at full load (M2).
- 4.4: the jump from 4 to 7 pJ (m12).

## Terms used before being explained

| Term | First used | Explained |
|---|---|---|
| base die | 0.1 | 4.3 |
| server module | 1.3 | 2.1 |
| stacked dies | 2.4 | 2.7 |
| logic process | 4.6 | 5.3 |

JEDEC is never explained. "Graphics memory" appears in 1.3 before GDDR in 3.1, but 0.1's labels cover it. On-screen
jargon is listed in n9.

## Jumps in logic

- DDR4 eye measurements, then "So" a DDR5 processor's rates (2.2). This was acceptable.
- "Twice", then 1.6x measured (2.6): m6.
- No cost for SOCAMM2 (3.6): M3.
- HBM is about LPDDR in energy, so why not LPDDR (4.4): m13.
- From the short-wire end to the long-wire end (4.6 to 5.1): m15.

## What felt like a list

- 2.3 to 2.5: RCD, CKD, LRDIMM, sub-channels, ECC, on-die ECC. The "first fix / second fix" framing holds it together,
  but CKD and on-die ECC feel like items ticked off.
- 3.6: CAMM2, LPCAMM2, SOCAMM2 in three consecutive lines.
- 4.5: the five bounds. This one is a list by design and works, because each bound has a mechanism.
- 6.2: the recap list works as a recap.

## What was boring

- Act 2 is the longest act (about 6.8 min) and the most "standards committee" for an outsider. Attention dipped at
  2.3's CKD sentence, at 2.5 (ECC is a detour from the wire thread except through the atom) and at 2.6's per-core
  bandwidth table.
- 3.4 is long and number-dense (13 cues). It is worth it once M2 is fixed.
- The 1.2 timing bars are fine; the "rows open at the same speed" payoff carries them.

## What I wanted to know and did not learn

- Price per GB for each family (m19).
- Load latency for GDDR and HBM against DDR5 (m21).
- Why DDR5 cannot simply copy LPDDR's wire. DDR6 hints at it (m10).
- What the faster GDDR column path costs (m2).
- Whether processing in memory ships (m17).
- Energy per bit for GDDR (m22).

## What I would tell a colleague (5 takeaways)

1. Every DRAM (DDR, LPDDR, GDDR, HBM) stores bits in the same one-transistor, one-capacitor cell. Rows open in about
   14 to 16 ns everywhere and have not got faster. All the bandwidth difference, about 200x per package, is in the
   interface: how many wires, how fast, how far.
2. DDR on DIMMs buys capacity you can add and replace, and pays in speed. Every extra chip or module on the shared bus
   reflects signal, so speed drops (9 tokens/s becomes 7). Buffer chips (RCD, LRDIMM, now MRDIMM, which multiplexes two
   ranks to double the channel rate) are the fixes.
3. GDDR gives every wire one soldered chip and runs very fast (PAM3, 28 Gb/s), but bus width caps capacity (96 GB on a
   512-bit bus). LPDDR spends short wires on energy (0.5 V, ground termination, idle-off), at about a third of a DDR5
   module's pJ/bit, and pays in reach. CAMM2 and SOCAMM2 make it a module again.
4. HBM is thousands of slow, millimetre-long wires on silicon. Taller stacks add capacity, not bandwidth. Its energy is
   mostly inside the stack, so it is about as efficient as LPDDR, not dramatically better. It wins because only it puts
   TB/s plus hundreds of GB beside one chip, and it costs about 3x the wafer per GB, plus yield, height and edge limits.
5. For LLM inference, tokens/s is at most bandwidth ÷ model size, and capacity sets how many users fit. Real AI racks
   use several tiers (HBM, LPDDR, flash, sometimes CXL for idle bytes at more than 200 ns). HBM's wafer appetite
   squeezes the supply of all other DRAM.

## Counts by severity

| Severity | Count |
|---|---|
| Blocking | 0 |
| Major | 3 (M1-M3) |
| Minor | 22 (m1-m22) |
| Nit | 9 (n1-n9) |

## The 3 most important fixes

1. **M1:** give "channel" one meaning from its first use. Name the 32-wire group a sub-channel in 1.3. Say "the wires
   out of the chip" in 1.4. Explain the 32-to-40 wires and x8-to-x4 shift in 2.1 with one clause.
2. **M2:** in 3.4, say in one sentence what makes DDR5's 22 against LPDDR's 6.5 (termination and voltage first, then
   standby that runs even under load). Replace "much of the rest is idle power". Frame the LPDDR-on-a-module case as the
   fair test.
3. **M3:** give SOCAMM2 a spoken cost in 3.6, so the "every choice pays" rule holds and viewers do not conclude it
   strictly beats the RDIMM.
