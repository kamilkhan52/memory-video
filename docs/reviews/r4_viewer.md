# Round 4: no-context viewer report (script draft 4)

Reviewer: fresh no-context viewer (a capable engineer who does not work on memory). Read only
`docs/reviews/r4_viewer_copy.md` and the brief (`ops/prompts/script_review.md` §3). Judged the narration as heard and
the On screen labels as seen. Detail lines were ignored unless the screen needed them.

## Overall

The story holds. "Same cell, different wires" is clear from the first minute, the ladder at 1.4 gives me a map, and
each family arrives as an answer to the previous family's limit. The 70 GB model job ties the acts together well:
by 3.5 I could predict a tokens-per-second number before it was said. The strongest moments: "height adds capacity,
not bandwidth" (4.3), "closeness saves the wire, not the work inside the memory" (4.4), "two tanks of nearly equal
size, with very different pipes" (6.1), and the wafer-share close (6.2). I would not stop watching anywhere. Nothing
here is blocking. The three majors are places where I got lost on a mechanism or a term, and each needs about one
sentence to fix.

## Findings

### Major

**M1. 1.3 → 2.1: "channel" and "sub-channel" collide.**
- 1.3: "A channel is one set of command wires and the data wires they control." / "In DDR5, four eight-wire chips make
  a thirty-two-wire channel, called a sub-channel."
- 2.1: "sixty-four data wires plus sixteen for error checking form one channel of two sub-channels."
- Problem: I learn that a channel is a set of command wires plus the data wires they control, and that DDR5's
  32-wire one is called a sub-channel. One scene later a channel is made of two sub-channels, so a channel holds two
  channels. After that, "per channel" (2.2, 2.6, 2.7: "twelve channels", "160 pins per channel") means the 64+16
  bus. I stopped to work out which "channel" each line meant, and the reason DDR5 says "sub" only arrives in 2.5.
- Fix: in 1.3, say the rule once and say the naming is DDR5's: "In DDR5, four eight-wire chips share one set of
  commands: a thirty-two-wire channel. A server module carries two of them, so DDR5 calls each a sub-channel and the
  pair a channel." In 2.1, keep "one channel of two sub-channels" and show both words on screen with the
  wire counts. After that, every "channel" in Act 2 means the module bus. Say that once, or label it "DDR channel" on
  screen.

**M2. 1.2 → 1.3: rows open in 14 ns, yet the array hands over a batch every 2.5 ns.**
- 1.2: "the time to open a row: about fourteen nanoseconds". 1.3: "the array hands over one batch every two and a half
  nanoseconds; its pace did not change."
- Problem: I was told that opening a row is the slow, fixed step. Five lines later the array delivers a batch every
  2.5 ns, more than five times faster. The missing idea is that once a row is open, its sense amplifiers hold the
  whole row, and successive bursts read different pieces of that open row. Bank interleaving ("thirty-two banks that
  take turns") arrives later and only half answers it. Without this I could not tell which number limits what, and
  the claim "rows open at about the same speed" lost force: if the row time does not set the pace, why does it
  matter?
- Fix: one line in 1.3 before the prefetch line: "Once a row is open, its sense amplifiers hold all eight thousand
  bits, and reads take pieces of it, one batch at a time." On screen, draw the open row lit in the sense-amplifier
  strip with batches peeling off it. The bank line can then say "while one bank opens a row, others serve reads",
  which closes the loop.

**M3. 3.4: "Our model gives LPDDR5X about six and a half on a plug-in module, as we will see."**
- Problem: two sentences earlier LPDDR "runs short, soldered wires". Now its headline energy figure is for a plug-in
  module I have not met (that comes in 3.6). The sentence before it says "Count energy the same way for both", so I
  expect a like-for-like comparison and cannot tell what the like is. Then a third bar, "on package 4.6", appears
  without narration. I came away unsure which LPDDR number to remember or why the module one is the headline.
- Fix: say why the module is used: "To compare like with like, put LPDDR5X on a module of the same capacity as the
  DDR5 one; such modules exist, as we will see." Alternatively, lead with the soldered (on-package) figure and add
  the module bar in 3.6, where the module is introduced. Also narrate the 4.6 bar in a few words ("soldered in the
  package, less still"), or drop it from 3.4.

### Minor

**m1. 0.1: "One DDR5 chip ... about six point four gigabytes per second. One stack ... can deliver about twelve
hundred."** I compared one chip with a stack of up to twelve dies and thought "unfair" right away. 4.3 settles it
("counted die for die ... forty to fifty times"), but I carried that doubt for 20 minutes. Fix: add a short clause in
0.1 ("even counted die for die, it is dozens of times more; we will see why") or a small on-screen note.

**m2. 1.3: "Other memories mostly use thirty-two bytes; bigger atoms would move bytes nobody asked for."** I had just
heard that 64 B is "the block a processor fetches". Then why do other memories return 32 B? Who asks for 32? Fix: "...
graphics and AI processors often fetch smaller pieces, so other memories mostly use thirty-two bytes."

**m3. 2.2–2.6: data rates spoken without units.** "qualified at sixty-four hundred", "at twenty-one hundred, about
seventy", "twenty-four hundred instead of twenty-one hundred", "twelve thousand eight hundred". MT/s appears only as a
small screen label in 1.2. In the same video, "6.4" has also been GB/s per chip (0.1) and Gb/s per pin (3.1). Fix: say
the unit once in 2.2 ("sixty-four hundred million transfers per second, one bit per wire each") and keep "MT/s" on
screen beside every bare number in Act 2.

**m4. 2.3: "so the processor sees one load per module instead of tens."** "Load" as an electrical term is not
defined, and a software engineer may not know it. 2.2 spoke of stubs and echoes, not loads. Fix: in 2.2, say "each
chip input is a load on the wire: a stub that reflects."

**m5. 2.3: "PC modules have no RCD, so at higher speeds the clock is the first to need help."** Why the clock first?
It is not explained. Fix: "...the clock, which toggles fastest and reaches every chip, is the first to need help."

**m6. 2.3–2.6: acronym run.** RCD, RDIMM, CKD (with CUDIMM/CSODIMM on screen), LRDIMM, ECC, single-device correction,
on-die ECC, MRDIMM, multiplexing RCD, data buffers, all within about four minutes. Each one is defined, but in
sequence it feels like a catalogue. CKD is a PC aside in a server story. Fix: move the CKD line to on screen only, or
cut it to "PC modules buffer only the clock". Keep the "fix 1, fix 2, the buffer returns" framing aloud ("The second
fix ...") so the run reads as steps.

**m7. 2.7: "The shared wire's price is pins ... and energy".** In 2.2 the bill was speed ("Sharing buys capacity, and
the bill is speed"). Now it is pins and energy, and why processor pins are scarce is not said until 3.6 ("a board can
carry only so many wires") and 5.1. Fix: "Its price is speed, as we saw, and pins: over a hundred and sixty per
channel, on a processor that has only a few thousand to spare." Or give any real total if one is sourced.

**m8. 3.1: "twenty-eight gigabits per second for every bit of bus width".** It sounds like a hedge, and I did not
know why the video avoided "per wire". It also differs from "per pin" in 4.2, so the GDDR7-to-HBM comparison seems
to use different units. Fix: use "per data wire" in both places, or explain the odd wording in one clause (the
symbols carry more than one bit; see 3.2).

**m9. 3.2: "on each data line it switches a third faster than PAM4, though still a third slower than two levels
would."** "A third" has already meant a share of the swing in this scene. Two more thirds, pointing in opposite
directions, make number soup when heard. Fix: "it switches faster than PAM4 but a third slower than two levels", and
keep the three relative rates on screen.

**m10. 3.3: "a gigabyte of GDDR7 reportedly takes about one point seven times the wafer of standard DRAM."** This
gives no reason. I guess it is the faster column path from 1.3 ("at a cost in silicon"), but the production notes say
that link is not made. Fix: if no source gives a reason, say "for reasons the makers do not publish". If one does,
add a clause.

**m11. 3.6: "One server shows seven hundred and sixty-eight gigabytes raw, seven hundred and twenty usable: set aside,
we infer, for error protection."** I could not see what this line was for. Is LPDDR missing the DIMM's ECC chips? Is
it a cost? The LPDDR6 288-bit burst on screen is never narrated, and it raised a new family name with no context.
Fix: give the point ("Without the DIMM's extra check chips, LPDDR servers give up some capacity for protection: one
shows ..."), or cut the line and the LPDDR6 label.

**m12. 3.6: SOCAMM2 delivers "three times a DDR5 server module" on a replaceable module.** So why doesn't every
server switch? The scene names no cost of SOCAMM2 against the RDIMM. Fix: one clause on what it gives up, such as
capacity per module or modules per channel, or whatever the sources support.

**m13. 4.3: "four dies answer together as a rank, each driving two hundred and fifty-six of the wires."** In Act 2 a
rank was chips that answer a request together on the same wires. Here each die drives different wires, and there are
pseudo-channels too. I needed the picture to follow it. The wire-card label "2–4 dies per wire (one per rank answers;
8- to 16-high)" lost me. "Pseudo" is never explained. Fix: on the card, write "dies per wire: 2–4 (8- to 16-high;
ranks take turns)". In narration, "pseudo-channels" can simply be "thirty-two narrow channels".

**m14. 4.4: HBM2 "a little under four picojoules" and then HBM3E "about seven".** Why would the newer part cost nearly
twice as much per bit? The screen line ("a whole stack measured at a higher rate; HBM2: a design model") is too
small and too late. Fix: one spoken clause: "a measurement of a whole stack, counted like the bars before, so higher
than the design study's figure for the bare stack."

**m15. 4.4: LPDDR5X is in the same energy range as HBM.** Then why don't accelerators ring themselves with LPDDR? The
answer is in the video (edge pins in 3.5; "fit along about a centimetre" in 4.4), but the two are never joined.
Fix: "LPDDR matches it per bit, but reaching eight terabytes per second would take more channels than a processor
has edge for."

**m16. 5.1: "That steps past one end of the ladder."** The previous scene ended at HBM, the short-wire end, but the
serial link sits beyond the long-shared-wire end. Fix: "That steps past the long-wire end of the ladder."
"Never stopping to turn around between reads and writes" uses a cost the narration never explained. The 1/5 loss is
on screen only. Fix: half a sentence: "a DDR bus must pause to switch direction, which costs up to a fifth of its
bandwidth."

**m17. 5.1: "A processor waits about a hundred and fifteen nanoseconds for a load from local DDR5."** This is the first
whole-path latency in the video. Act 1 taught me that a row opens in about 15 ns, so I wondered where the other
100 ns go. I also never learned whether GDDR, LPDDR or HBM differ in latency, which is a natural question once the
"same cell, same row speed" thesis is set. Fix: one clause ("most of it in the processor's caches, network and
controller, not the DRAM"), and a single line somewhere that latency is about the same across families, or that it
is not compared here and why.

**m18. Cost in money never appears.** 0.1 promises that the wires "set what a server costs". The payoffs are memory
at half of a server's cost (2.1), GDDR7 at 1.7× wafer, HBM at 3× wafer and the wafer share. I finished without even
a rough $/GB ordering of the families. Fix: if a public $/GB comparison exists, add it as one bar set in 4.5 or 6.2.
If not, say in 4.5 that wafer per GB is the cost proxy because prices are not public.

### Nits

- **n1. Whole video:** "DDR" is never expanded. One clause would do it in 2.1 ("double data rate: it sends on both
  edges of the clock"), and it fits the bursts in 1.3.
- **n2. 2.1:** "every chip on those wires has a price". After 0.1's "what a server costs", I took "price" to mean
  money. "Has a cost in signal" or "comes at a price" would lead into 2.2 better.
- **n3. 2.6:** "each core's share kept sliding back" while the bars read 5.3, 3.2, 4.8, 3.2, a zigzag. Use "kept
  falling back to about three".
- **n4. 3.2:** PAM3 "three bits in every two symbols" against my log₂3 ≈ 1.58. A screen note "(9 states carry 8
  values)" would stop an EE wondering.
- **n5. 4.3 wire card:** "I/O drive 0.4 V (VDDQ 1.1 V)". In 3.4 I learned to compare VDDQ (1.1 V DDR5 against 0.5 V
  LPDDR), so HBM looks as costly as DDR5 here. Lead with the 0.4 V swing and make the 1.1 V rail smaller.
- **n6. 1.1 on screen 4:** "refreshing one bank per group: 6–9 % more throughput (maker's own simulation, different
  workload)" is too many words for a side label while narration runs. Shorten it.
- **n7. 6.1:** "And seventeen terabytes of LPDDR5X with fourteen." Say "fourteen terabytes per second": after "576
  terabytes per second" the bare "fourteen" is easy to mishear.
- **n8. 6.2:** "Even DDR6, a preview in late 2026, borrows LPDDR's ground-terminated wires." It lands abruptly between
  the wafer-supply point and the closing line, and opens a new topic in the last 20 s. Move it before the recap or
  cut it.

## Terms used before they were explained

| Term | First used | Explained | Note |
|---|---|---|---|
| DDR5 / DDR | 0.1 (label and speech) | 2.1 (what it is used for); never expanded | n1 |
| graphics memory | 1.3 | 3.1 (GDDR) | OK as a plain word |
| sub-channel | 1.3 | 2.1 / 2.5 | M1 |
| load (electrical) | 2.3 | never | m4 |
| stacked dies | 2.4 | 2.7 (3DS, TSV) | Minor; acceptable |
| plug-in LPDDR module | 3.4 | 3.6 | M3 |
| MT/s (spoken as bare numbers) | 2.2 | screen only, 1.2 | m3 |
| pseudo-channel | 4.3 | never | m13 |
| logic process (against DRAM process) | 4.6 | 5.3 | Minor; 5.3 explains it after the fact |
| turnaround (read/write) | 5.1 | screen only | m16 |
| KV cache | 0.2 | "working memory" | Fine for this audience |

## Jumps in logic

1. Row opens in 14 ns, but the array delivers every 2.5 ns, with no open-row idea in between (M2).
2. A channel contains two channels (M1).
3. LPDDR is soldered, yet its energy is quoted on a plug-in module (M3).
4. The shared wire's price changes from speed (2.2) to pins and energy (2.7) (m7).
5. HBM2 at 4 pJ, then HBM3E at 7 pJ (m14).
6. LPDDR is as frugal as HBM, so why not ring an accelerator with it? The video holds the answer but never joins it
   (m15).
7. Row open takes 15 ns, a load takes 115 ns (m17).

## What I would tell a colleague (5 takeaways)

1. All DRAM uses the same one-transistor-one-capacitor cell, and rows open in about 15 ns in every family. DDR,
   LPDDR, GDDR and HBM differ in the wires that carry bits off the die. Bandwidth is wires × rate ÷ 8.
2. DDR on DIMMs shares each wire among many chips and modules, which buys capacity you can add later. Every extra
   load closes the eye, so speed drops with modules per channel. Buffers (RCD, LRDIMM, now MRDIMM at 12,800 MT/s)
   are the industry's ways to put chips back on the bus without that penalty.
3. GDDR gives each wire one soldered chip and runs it very fast (28 Gb/s, PAM3), but bus width caps capacity at
   about 96 GB. LPDDR spends short wires on energy instead (0.5 V, ground-terminated, idle I/O off), at about a third
   of a DDR5 RDIMM's pJ/bit. It now comes on modules too (CAMM2, SOCAMM2).
4. HBM uses 1,024 (now 2,048) short wires on silicon. Taller stacks add capacity, not bandwidth. Its energy per bit is
   about LPDDR's, not lower: closeness saves the wire, not the array. You pay in stacking: about 3× the wafer per GB,
   plus yield, height, heat and edge limits. It eats about a fifth of all DRAM wafers for under a tenth of the bits.
5. For LLM inference, tokens/s ≤ bandwidth ÷ model size, and capacity sets how many users fit. Real AI racks mix
   tiers: HBM for speed, LPDDR next to the CPU for capacity, flash behind them, and CXL for idle bytes at about 2×
   the latency.

These match what I take to be the intended message. Nothing I would tell a colleague is wrong as far as the video
lets me judge.

## What felt like a list

- 2.3–2.6, the module-fix acronyms (m6). It is the stretch where I came closest to drifting.
- 1.2, the row-timing numbers: DDR4, DDR5, phone, stacked, then tRC for every family, read as a run of figures.
  The closing line rescues it.
- 4.5, the five bounds (width, height, heat, yield, density). It is a list by design, and it works because each
  item is one line with a mechanism. Keep it.
- 6.2, the five-line recap. A list by design; it works as a recap.
- 3.6, CAMM2, LPCAMM2 and SOCAMM2 in three consecutive sentences.

## What was boring

- 2.5, the ECC arithmetic ("a quarter more chips instead of an eighth"). It is correct and tied to the split, but
  it is the one place the story felt like bookkeeping.
- 3.2 is interesting until the ratio sentence (m9). Then it is arithmetic heard aloud.
- 3.6, the 768/720 aside (m11).

Nothing else dragged. Acts 4 and 6 were the most engaging.

## What I wanted to know and was not told

1. Rough $/GB for each family (m18).
2. Latency differences between families, and where the 115 ns goes (m17).
3. Why accelerators don't use LPDDR, given that its energy matches HBM's (m15; nearly answered).
4. What SOCAMM2 gives up against an RDIMM (m12).
5. Writes. Everything except 5.1 is about reads, and I never learned whether writes change any trade-off.
6. What "DDR" stands for (n1).

## Counts

| Severity | Count |
|---|---|
| Blocking | 0 |
| Major | 3 |
| Minor | 18 |
| Nit | 8 |

## Three most important fixes

1. **M2 (1.3):** add the open-row idea: an open row's sense amplifiers hold the whole row, and bursts read pieces of
   it. This reconciles 14 ns row opening with a batch every 2.5 ns, and it underpins the thesis.
2. **M1 (1.3/2.1):** fix the channel/sub-channel naming once, in 1.3, as DDR5's own terms. After that, "channel" in
   Act 2 always means the module bus.
3. **M3 (3.4):** say why LPDDR5X's headline energy is quoted on a module (a capacity-matched comparison), or lead with
   the soldered figure and add the module bar in 3.6.
