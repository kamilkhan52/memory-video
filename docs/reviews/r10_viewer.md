# Round 10: no-context viewer report

Reviewer: fresh no-context viewer (capable engineer, not in memory). Input: `ops/prompts/script_review.md` (brief, section 3)
and `docs/reviews/r10_viewer_copy.md` (narration and On-screen notes only; Detail lines and header conventions skimmed, not
judged). Calibration applied strictly: major only where I could not follow the next step or would leave with a wrong
conclusion.

## Overall

I followed it from start to finish. The thread works: the opening question (two hundred times the bandwidth, same cell)
is answered on screen in 4.3, and every family arrives as a fix for the previous one's problem (shared wire, then the
private wire, then thousands of short wires, then off both ends). The recurring devices help. "Keep that number" (nine
tokens per second) gave me something to hold, and the wire card gave me a fixed reference row. The densest stretches are
1.3 (prefetch, burst, banks, channel, atom and the rule in about ninety seconds) and 3.4 (the energy accounting). I kept
up with both, but only just, and in 1.3 one screen label briefly contradicted what I heard. I found nothing that sent me
away with a wrong conclusion. What I did find: a few spots where a sentence leans on an unstated comparison (5.1
"first", 4.2 "cannot cross a circuit board"), one closing number that the screen undercuts (6.2 "over ten for a CXL
card"), and a short run of names and acronyms in 3.6 that feels like a list.

## Findings by severity

### Blocking
None.

### Major
None.

### Minor

**m1. 1.3, screen item 2 during "In both, the chip hands over one batch about every two and a half nanoseconds: DDR5
doubled the batch, not the pace."**
Problem: as I hear "two and a half nanoseconds", the first label I read is "same bank group: one batch per 5 ns (DDR4
and DDR5)". Bank groups have not been introduced yet; banks taking turns comes three cues later (item 4). For a moment
the screen says 5 and the voice says 2.5, and I have no way to tell which applies. The "alternating groups: 2.5 ns"
label comes second, so the number I hear sits on the label I reach last.
Fix: on this cue show only "one batch per 2.5 ns at DDR4-3200 and DDR5-6400 (reads that alternate bank groups)". Move
"same bank group: one batch per 5 ns" to item 4, where banks taking turns is spoken. That is where it explains why reads
alternate groups.

**m2. 4.2, "A thousand wires per stack cannot cross a circuit board."**
Problem: two scenes earlier a 512-bit GDDR7 bus did cross a board, so I asked: why can't a thousand? The real reason is
density: eight stacks of 1,024 wires leaving a few millimetres of edge. That only arrives later, on the screen (µm line
widths) and in 4.4's "about a centimetre".
Fix: "A thousand wires from each small stack, eight stacks to a processor, cannot cross a circuit board: its traces are
far too coarse."

**m3. 4.4, "Measured on a whole, faster stack, and counted with the processor's end as we did for DDR5 and LPDDR, it
comes to about seven picojoules per bit."**
Problem: I had just heard "a little under four" for HBM2, and now hear seven. The sentence gives two reasons (whole
stack, processor's end) and also implies a third, "faster". As I heard it, a faster stack costs more per bit, which runs
against everything else I took in. The access-pattern difference (a row opened every 128 B) appears only as a small
label on the bar. I kept the seven, but I was not sure why it was nearly double.
Fix: "Measured on a whole stack, under a test that opens rows often, and counted with the processor's end as we did for
DDR5 and LPDDR, it comes to about seven picojoules per bit." If words are short, drop "faster" and keep the rest.

**m4. 5.1, "Idle bytes need room, not a fast path, and a processor runs out of memory pins first."**
Problem: "first" has no comparison: first before what? I had to rebuild the argument (capacity is capped by how many
channels the pins allow) from the next two lines.
Fix: "Idle bytes need room, not a fast path, and the room a processor can reach is capped by its memory pins."

**m5. 5.1, "A serial lane needs four, and carries about four times the bandwidth per pin." followed by "On our job, one
module would allow about one token every two seconds"**
Problem: I heard that serial pins are four times better, then saw CXL come in as the slowest thing on the job counter.
I worked out that one module gets only a few lanes, but the narration never says so. So I briefly concluded CXL is
"better per pin but slow", which sounds contradictory.
Fix: "On our job, one module on eight lanes would allow about one token every two seconds: a place for bytes that wait,
not for the model." (adds three words; the wire card already shows "x8 lanes").

**m6. 6.2, "From hundredths of a second for HBM, through seconds for a server socket, to over ten for a CXL card."**
Problem: the spoken line implies CXL is the only thing over ten seconds. Then the band label shows the DDR5 socket at
"≈ 10–12 s with 2" modules, so the screen undercuts the voice at the climax. "Card" is also new: 5.1's CXL device was a
"module" in a drive bay.
Fix: "From hundredths of a second for HBM, through seconds for a server socket, to about fifteen for a CXL expansion
card." (the band label already reads "15 s").

**m7. 3.4, "DDR6, previewed in late 2026, borrows its ground-terminated wire."**
Problem: "its" grammatically points back to the previous sentence's subject (the gap / the idle power), not to LPDDR.
DDR6 is also mentioned here for the first time and only once.
Fix: "DDR6, the next DDR, previewed in late 2026, borrows LPDDR's ground-terminated wire."

**m8. 3.4, "LPDDR5X on a module, which we meet shortly, with as much memory per channel: about six and a half."**
Problem: three cues earlier I heard that LPDDR runs "short, soldered wires". "On a module" sounds like a contradiction.
"Which we meet shortly" defers the explanation, but I spent the next two cues wondering whether I had misheard.
Fix: "LPDDR5X with as much memory per channel, as on a module we meet in a minute: about six and a half." (same words,
reordered so the comparison basis comes first and the module is plainly a forward reference).

**m9. 2.1, "The chips that answer one command together are a rank: here, those ten." / "A module often carries two
ranks, and a memory channel can take two modules, all on the same data wires."**
Problem: 1.3 defined a channel as chips that share one set of command wires. Now up to four ranks share those wires, but
only one rank answers. I wondered how a command picks its rank. It is not essential to the story, but a careful viewer
will ask.
Fix (screen only, item 4 or 5): a small label "a select wire per rank picks who answers".

**m10. 6.2, "HBM was forecast to take about a fifth of all DRAM wafers, for under a tenth of the bits." / "So the wire
chosen for one machine takes bits away from every other."**
Problem: this new idea (supply competition) arrives in the last minute, and its consequence is left abstract. "Takes
bits away" is clear only after a second listen.
Fix: "So every wafer spent on one machine's wire is a wafer no other machine gets."

### Nit

**n1. 0.1, "One stack of high bandwidth memory, a dozen dies on a base die, can deliver about twelve hundred."** One chip
compared with a twelve-die stack made me suspect the 200× was "just more dies" for 25 minutes. The screen's "per die: see
Act 4" helps. Optional spoken tag: "…can deliver about twelve hundred, and not just because it has more dies."

**n2. 2.2, "So one current server processor is qualified at sixty-four hundred million transfers per second…"**
"Qualified" is industry jargon. Fix: "…is rated for sixty-four hundred million transfers per second…"

**n3. 2.4, "it ran at twenty-four hundred instead of twenty-one hundred"** has no unit aloud. The dial carries MT/s, so
this is fine if the dial is on screen at that moment.

**n4. 2.6, "each core's share kept falling back to about three gigabytes per second."** The bars rise and fall (5.3, 3.2,
4.8, 3.2). "Kept falling back" fits, but "kept sinking back" or "kept dropping back" reads the bars more naturally.

**n5. 3.1, "GDDR7 moves twenty-eight gigabits per second for every bit of bus width"** is an odd phrase, and the
narration does not say why it is not simply "per pin". After 3.2 (PAM3) I wondered whether 28 was a symbol rate. Screen
footnote: "per data line of the 512-bit bus; bits, not symbols".

**n6. 3.6, the names CAMM2, LPCAMM2 and SOCAMM2 arrive in three consecutive cues.** I kept them apart only with the
screen. A small family tree on screen (CAMM2 → LPCAMM2 laptops / SOCAMM2 servers) would anchor them.

**n7. 5.2, "On-chip SRAM holds a bit in six transistors and no capacitor."** 5.1 just mentioned "the processor's caches".
Linking them would land SRAM instantly for a software viewer: "On-chip SRAM, what caches are made of, holds a bit in six
transistors and no capacitor."

## Terms used before they are explained

- **Bank group** (1.3, screen item 2): shown before banks taking turns (item 4) and never spoken (see m1).
- **Base die** (0.1): spoken in 0.1 and explained in 4.3. The grey die on screen in 0.1 bridges it; acceptable.
- **Equalisation** (4.2, "no heavy equalisation"): the word is first spoken here. 3.1 described the thing ("pre-shape
  each pulse and cancel the echo") without naming it. Acceptable for engineers; adding "equalisation" to the 3.1
  sentence would close the loop.
- **Compute inside the memory** (1.4, "One die built to compute inside the memory"): explained only in 5.3. It works as
  an example, but I did not know why that die had 32 GB/s at its pins when a DDR5 chip had 6.4.
- **DDR / DDR5** itself is never expanded. Fine for this audience.
- **Logic process** (4.6): spoken without definition. The screen label ("the kind processors are made on") covers it.
- **Flash** (6.1): first spoken in the last act. Fine for engineers.
- **Gb/s vs GB/s**: spoken distinctly, never contrasted. Fine.

## Jumps in logic

- **4.6 → 5.1:** "Take fewer, faster, longer wires all the way, and memory leaves the processor's board" → "That steps
  off the ladder's far end, past even the long shared wires." We were at the HBM end of the ladder, and "far end" lands
  us past the DDR end. It works on reflection (SPHBM4 moved toward fewer, faster, longer wires), but for a second I lost
  which end was "far". The screen ladder should highlight the DDR end as this line is spoken.
- **5.1:** serial pins are four times better per pin, yet CXL is the slow option (m5).
- **4.2:** a thousand wires cannot cross a board, yet 512 GDDR wires did (m2).
- **6.2:** the wafer-supply point is new in the last minute (m10).
- **3.6:** "a processor with eight SOCAMM2 modules": why eight? The narration gives pins and "no second module", but not
  why the count stops at eight rather than twelve or sixteen.

## What felt like a list

- **3.6:** CAMM2 → LPCAMM2 → SOCAMM2 in three cues (n6).
- **2.3–2.6:** RCD, RDIMM, LRDIMM, MRDIMM, MRCD and data buffers. Each answers the previous problem, so it holds, but the
  acronyms come about one every 20 s. "Remember this buffer; it comes back" was the line that turned it back into a
  story.
- **4.5:** "Width / Height / Heat / Yield / Density" is a list by design. It worked because each item is one mechanism and
  one number.
- **6.2:** the "bought … paid in …" recap is a list by design and lands well as a summary.
- **4.1:** three dated standards (2011, 2013 and the 2014 one on screen) in five cues.

## What was boring

Little. The slowest stretch for me was 2.3–2.4 (command-wire buffering, then data buffering for DDR4 three-slot servers):
historical, low stakes, and the counter does not move. 3.4 is long (2:10), but the energy result is surprising enough
(about a factor of three) to carry it. The second, tenth-load chart is where my attention dropped. 4.1 (Wide I/O history)
is short enough to pass.

## What I wanted to know

- **Latency across families.** I learned that rows open at the same speed everywhere and that CXL adds about 100 ns, but
  not what a load from HBM or GDDR costs against DDR5 as seen by the processor.
- **Price per gigabyte in dollars.** Wafer ratios (1.7×, 3×) hint at it, but I never got a $/GB for DDR5, LPDDR5X, GDDR7
  or HBM.
- **Why not more CXL lanes for bandwidth?** If pins are four times better, what stops a processor using many lanes as its
  main memory (latency? energy? controller cost?)
- **Why eight SOCAMM2 modules?** Is that a processor choice or a physical limit?
- **Reliability of SOCAMM2/LPDDR in servers.** The silent strip shows "1/16, scheme not published" against DDR5's
  survives-a-failed-chip. I wanted one spoken sentence on whether that matters.
- **What DDR6 changes beyond ground termination.** The screen shows 96 data wires, but the narration says nothing about
  them.
- **GDDR7 energy.** "No public figure" is honest, but I was curious where it would sit.
- **Writes.** The job is all reads. Does any of the trade-offs flip for write-heavy work?

## The 5 takeaways I would tell a colleague

1. Every DRAM (DDR, LPDDR, GDDR, HBM) stores bits in the same one-transistor, one-capacitor cell, and rows open in about
   15 ns with a 45–60 ns cycle in all of them. The differences are in the exit: bandwidth = data wires × rate per wire,
   and the families choose different wires.
2. DDR on DIMMs shares long wires among many chips to get capacity you can add and replace. Every load reflects, so
   sharing costs speed. Buffers (RCD, LRDIMM, now MRDIMM, which runs two ranks at once behind buffers) keep pushing that
   limit, at the cost of chips, power and one module per channel.
3. GDDR gives each wire one chip, so it runs very fast (PAM3, 28 Gb/s) but bus width caps capacity (about 96 GB).
   LPDDR spends its short wire on energy (low voltage, ground termination, idle-off) and costs about a third of DDR5's
   energy per bit. Its price is reach and capacity, which SOCAMM2 partly buys back with a flat module.
4. HBM puts about a thousand short wires per stack on silicon beside the processor, giving about 200× a DDR5 chip's
   bandwidth (and about 15× even per die). It is not dramatically lower in energy than LPDDR, because most energy is
   spent inside the stack. It pays in stacking: edge space, height, heat, yield and about 3× wafer per GB.
5. For LLM inference, bandwidth ÷ model size caps tokens per second and capacity sets how many users fit. Real AI systems
   mix tiers (HBM for speed, LPDDR and flash for room, CXL for idle bytes), and because all of these come from the same
   factories, HBM's wafer appetite squeezes every other kind of memory.

## Counts

| Severity | Count |
|---|---|
| Blocking | 0 |
| Major | 0 |
| Minor | 10 |
| Nit | 7 |

## The 3 most important fixes

1. **m6 (6.2):** say "to about fifteen for a CXL expansion card" so the closing map's spoken range matches the band
   labels, and the climax is not undercut by the DDR5 socket's 10–12 s band.
2. **m5 (5.1):** "one module on eight lanes" removes the apparent contradiction between "four times the bandwidth per
   pin" and CXL as the slowest option on the job.
3. **m1 (1.3, screen):** show the 2.5 ns label alone on the pace cue and move "same bank group: 5 ns" to the
   banks-take-turns cue, so the voice and the screen agree while the viewer is at the densest point of the video.
