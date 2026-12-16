# Round 1: no-context viewer report

**Reviewer:** a capable software and electrical engineer who does not work on memory. I knew what a capacitor,
an eye diagram, termination, PAM4 and a cache line are. I did not know any of the DRAM-specific vocabulary.
**Material:** only `docs/reviews/r1_viewer_copy.md`, read as if watching: the narration, and the On screen notes as
what I would see. I ignored the Thesis, Conventions, Claim lines and the word-count table, because a viewer never sees
them. I checked no facts against sources; where I flag a number, it is because two things on screen or in the speech
disagree with each other, or because the reasoning did not hold together for me.

**Overall.** I followed most of it, and I liked it. The thread "same cell, different wires" held for me from start to
finish, and several scenes taught me something I did not know and would repeat to others: 2.2 (stubs reflect, the eye
closes as modules are added), 2.7 (MRDIMM: run the DRAM at 6,400, interleave two ranks onto a 12,800 link), 3.2 (why
three levels), 3.4 (terminating to ground makes a zero free), 4.3 (height adds capacity, not bandwidth), 6.1 (two tanks
with very different pipes) and 6.3 (the GB against GB/s map read as "time to read everything once"). The 70 GB job is
a good measuring stick and I could quote the tokens-per-second numbers afterwards.

I lost the thread in three places that matter: Act 1, where "the array is slow" and "the inside is fast, the exit is
slow" sound like opposite claims; the end, where "conversations" suddenly matter although the job never had any; and
the energy story, where LPDDR and HBM get energy numbers I could not explain from the mechanisms I was shown, and HBM
ends up costing more per bit than LPDDR with no sentence telling me why anyone still uses it.

---

## Findings

Severity: **blocking** (false, misleading or breaks the story), **major** (a viewer would get lost, or a needed step is
missing), **minor** (small clarity), **nit**.

### Act 0

**V1. 0.1, major.** "A DDR5 die in a server module delivers about eight gigabytes per second." / "That is about thirty
times more". On screen, the bar says "DDR5 die ≈ 8 GB/s" and the line directly under it says "check: one x8 DDR5-6400
die = 6.4 GB/s". 
- What is wrong: the first number of the video is contradicted by the line beneath it. 256 ÷ 6.4 is 40, not 30. In the
  first 30 seconds this makes me distrust everything that follows.
- Fix: show and say one number. Either drop the "check" line and keep "about eight" (with the source on screen), or
  say "about six and a half" and "about forty times more". If the 8 comes from a faster die than DDR5-6400, say which
  ("a DDR5-8000 die").

**V2. 0.2, minor.** "tokens per second can be at most bandwidth divided by seventy gigabytes."
- What is wrong: as an engineer who knows inference servers batch requests, my first objection was "that's per user;
  with a batch of 64 you read the weights once for 64 tokens". The screen says "batch of one" in small type, but the
  narration never does, and batching only appears at the very end, indirectly (see V18).
- Fix: add one spoken clause: "for one user at a time; serving many users at once shares each read, which comes back at
  the end."

### Act 1

**V3. 1.2 → 1.3 → 1.4, major (the one place the thesis wobbled for me).**
- 1.2 ends: "Same kind of cell, and an array of about the same speed. Every gain in bandwidth had to come from somewhere
  else." 1.3: "So the speed has to come from doing more at once." 1.4 opens: "So a die holds far more bandwidth inside
  than it can send out." and "The bottleneck is the exit."
- What is wrong: first I am told the array is the slow part, then that the inside is fast and the pins are the
  bottleneck. Both are true (one bank is slow, dozens of banks together are fast, the pins are few), but the narration
  never says the bridging sentence, so it sounds like a contradiction. The "So" at the start of 1.4 does not follow from
  1.3.
- A second problem in 1.2: the numbers shown are latencies (time to open a row, time to cycle a bank). As a viewer I
  thought: "a 1 KB row opened every 16 ns is 64 GB/s per bank, so why is row opening a bandwidth limit at all?" The
  actual limit used in 1.3 is a different one ("an array that delivers once per nanosecond"), which is introduced
  without being connected to tRCD/tRC.
- Fix: end 1.2 with "Once a row is open, its bytes still leave the array only about once per nanosecond, and that has
  not got faster either." Open 1.4 with "One bank is slow, but a die has dozens of banks, and working together they
  can deliver far more than the pins can carry." Then "The bottleneck is the exit" lands.

**V4. 1.3, major.** "That piece is DDR's atom: the smallest amount one request returns. The other families use a
thirty-two-byte atom. GDDR keeps it by splitting each chip into narrower channels with longer bursts: one channel of
thirty-two bits, then two of sixteen, then four of eight."
- What is wrong: I was never told why the atom matters or why anyone would work to keep it at 32 B. Without the "why",
  the GDDR channel-splitting sentence is just a list of numbers; I also could not tell which generations "then ... then"
  refers to (only the screen says GDDR5/6/7). The atom never comes back as a reason for anything later, except a
  one-line mention in 4.3.
- Fix: add "Why keep it small? A processor usually asks for one cache line; a bigger atom would move bytes nobody asked
  for, wasting bandwidth." and name the generations: "GDDR5 used one 32-bit channel per chip, GDDR6 two of sixteen,
  GDDR7 four of eight." Or, if the atom is not needed later, cut the GDDR sentence from the narration and leave it on
  screen.

**V5. 1.3, minor.** "On a DDR5 sub-channel, sixteen beats on thirty-two data wires..." and "a DDR5 chip has thirty-two
banks in eight bank groups, and back-to-back reads to different groups follow fastest."
- What is wrong: "sub-channel" is first explained in 2.5; "bank group" is never explained (why group banks, and why
  different groups are faster). The bank-group clause felt like a fact dropped in.
- Fix: "DDR5 sends data on thirty-two wires at a time, half of a module's bus (more on that later): sixteen beats make
  sixty-four bytes." For bank groups: "banks in one group share part of their wiring, so reads that alternate between
  groups can follow each other fastest", or drop bank groups from the narration.

**V6. 1.2, minor.** "about fourteen nanoseconds in DDR4-3200 and about sixteen in DDR5-6400, while the pins ran twice
as fast." What "3200" and "6400" mean (millions of transfers per second per wire) is explained only in 2.2, and MT/s
appears on screen in 1.2. Fix: move the 2.2 definition here: "DDR4-3200, where the number is millions of transfers
per second on each wire".

**V7. 1.1, minor.** "While a refresh runs, the banks it covers cannot answer anything else." and "one DDR5 channel":
bank is defined in 1.2, channel in 1.4. Inferable, but a one-line forward definition would help ("banks, the separate
arrays inside a chip"). Also 0.1 says "rows and banks of cells" without saying what a bank is.

**V8. 1.4, minor.** The example of "inside bandwidth" is a special compute-in-memory die. I wondered whether an ordinary
DRAM die has the same 16:1 gap or whether this is a special part. Fix: one clause: "an ordinary die has a similar gap;
this one is built to use it."

### Act 2

**V9. 2.1, minor.** "twenty narrow chips or ten wider ones." I could not see why 20 or 10 until I worked out 80 bits ÷ 4
or ÷ 8 myself; "x4"/"x8" on screen is not explained until 2.5 ("narrow four-bit chips"). Fix: "twenty chips with four
data wires each, or ten with eight."

**V10. 2.5, minor (felt like a list).** Three changes in one minute: sub-channels, PMIC, two-level ECC. The PMIC
sentence is not tied to wires or to any later point; on-die ECC is described but not motivated.
- Fix: tie the PMIC to the theme ("a clean supply right beside the chips, so the faster pins see less noise" if that is
  the reason) or drop it from the narration. Motivate on-die ECC: why did DDR5 need it when DDR4 did not? Also say why
  only four-bit chips allow surviving a whole chip failure. "a quarter more DRAM goes to protection" left me unsure
  whether the on-die 8-per-128 is included in that quarter; say "on the module, a quarter more chips go to
  protection".
- Also: "So two requests can be in flight on one module at once." I wondered why that is better than banks taking
  turns on one 64-bit bus. One clause on the benefit would help.

**V11. 2.6, minor (acronym list).** "These are the CUDIMM and the CSODIMM." UDIMM and SODIMM were never introduced, so
the C-prefix means nothing. Fix: "On desktop modules, UDIMMs, and laptop modules, SODIMMs, ... the versions with a clock
driver are called CUDIMM and CSODIMM." The CAMM2 sentence was clear.

**V12. 2.7, major.** "Then a trick: the DRAM cannot run faster, but a short link to a buffer on the module can."
- What is wrong: two scenes earlier the RCD went to 9,600 MT/s and on the screen of this very scene there are DDR5-8000
  modules. So the DRAM evidently can run faster than 6,400. I was confused about what the actual limit is (the chips?
  the loaded multi-rank bus?).
- Fix: "Then a trick: the bus to many chips is hard to push faster, but a short link from the processor to one buffer
  on the module can run twice as fast." Also say the measured comparison is against DDR5-8000, not 6,400, so the 1.6×
  gain does not look like it falls short of the promised 2×.

**V13. 2.7 / 2.8, minor.** "sixteen per socket in the newest servers" then the job uses "a twelve-channel DDR5-6400
socket". I wondered why the job does not use the 16-channel one. Fix: one clause ("a current twelve-channel socket").

**V14. 2.8, nit.** "One announced 512-gigabyte module draws sixteen watts, against forty-four for four modules of 128
gigabytes." Say why (one set of module chips instead of four? one load?). Otherwise it is an orphan number.

### Act 3

**V15. 3.2, major (for any EE in the audience).** "On a circuit board, noise and reflections limit the link more than
loss does, so the taller eye was worth more than the slower symbol."
- What is wrong: if loss is not the limit and the tallest eye wins, NRZ has the tallest eye of all. The scene never says
  why GDDR7 left NRZ in the first place (circuit speed at 28 GBd? loss at 14 GHz Nyquist? power?). As stated, the
  argument proves NRZ should have been kept.
- Fix: state both sides: "Two levels at twenty-eight billion symbols a second would need [reason]; four levels halve
  the rate but leave a third of the eye. Three levels sit in between: ..." Then the final sentence explains PAM3 over
  PAM4, which is what it actually argues.

**V16. 3.4, major.** "our model puts LPDDR5X beside a processor at about five picojoules per delivered bit, and a DDR5
server module at about twenty to thirty."
- What is wrong: the mechanisms I was given (3 mW vs 15 mW per wire for termination; idle I/O power) explain a couple
  of picojoules per bit, not a 4–6× gap of 15–25 pJ. So the headline number felt unexplained, and I could not tell
  what dominates DDR5's cost: the RCD and module chips, the regulator, activating more chips per access with x4 parts,
  or the host PHY. The screen lists the scope but not the split.
- Fix: show both as stacked bars with the same parts (DRAM core, I/O, module chips, host PHY, regulator) and say the
  biggest difference in one sentence ("most of the gap is ...").
- Also minor: "the I/O of one DDR5 chip ... eighty milliwatts doing nothing, an LPDDR5X channel about a third of a
  milliwatt" compares a chip with a channel. Use the same unit on both sides.

**V17. 3.5, minor.** "A laptop processor with its memory on the package reaches five hundred and forty-six gigabytes per
second, and a server processor reaches five hundred and twelve". I wanted the width (how many 16-bit channels make
546 GB/s?) since the whole video is about wires. Also the screen calls the server case "LPDDR5X on module with the CPU"
while the narration groups it with "on the processor's package"; I could not tell whether the server memory is on the
package or on a module. And a striking fact went unsaid: the laptop reaches about the same tokens per second as a
twelve-channel server socket (8 vs 9). Saying that out loud would land well.

**V18. 3.6, minor.** "Servers also need error correction, and an LPDDR channel has no spare chip for it: one server
lists 768 gigabytes raw and 720 usable."
- What is wrong: the step from "no spare chip" to "one sixteenth of capacity disappears" is missing: the check bits
  must then live inside the data chips. Also: "SOCAMM2, a JEDEC standard nearing completion in late 2025": the video is
  dated December 2026, so I did not know whether it is a standard now. And what is the difference between LPCAMM2 and
  SOCAMM2 beyond "laptop" and "server"?
- Fix: "so the check bits are stored in the data chips themselves, which costs a sixteenth of the capacity: 768
  gigabytes raw, 720 usable." Give SOCAMM2's status as of the video date.

### Act 4

**V19. 4.3, minor.** "sixteen independent channels, each split into two thirty-two-bit pseudo-channels that share
commands but work independently." "Share commands" and "work independently" read as a contradiction. Fix: "that share
the command wires but each carry out their own reads and writes."

**V20. 4.3 against 0.1, minor.** 4.3 says dies form ranks that take turns on the same vertical wires. I then could not
reconcile the opening claim that "one die inside a stack" delivers about 250 GB/s: if 8 or 12 dies take turns on
1 TB/s, what does "one die delivers" mean? Fix: say in 4.3 how many dies make up one rank ("four dies together cover
all sixteen channels, a quarter each", if that is right), which makes the 0.1 number make sense.

**V21. 4.4, major.** "Per bit, that is more than LPDDR5X beside a processor." and "Nor is close memory quick to
answer: graphics processors wait several hundred nanoseconds".
- What is wrong: after 4.2 told me short wires are cheap, 4.4 tells me HBM costs more energy per bit than LPDDR and has
  worse latency than DDR5. My natural question, "then why does anyone use HBM?", is not answered in the scene. I could
  also leave with a wrong conclusion: that HBM itself is slow to respond, when (I suspect) much of the several hundred
  nanoseconds is the graphics processor's own caches and on-chip network. Also "two point two to cross the die and
  descend the stack": why is crossing a die so expensive compared with the interposer hop? That is the surprising
  mechanism and it is not explained.
- Fix: add "HBM is not chosen for energy or latency; it is chosen because nothing else puts terabytes per second
  beside one chip." Say what the latency includes. One clause on why the on-die path costs most ("the bit travels
  millimetres of thin on-die wire from its bank to the vias").

**V22. 4.5, minor.** "stacks can sit only along two edges of the processor die" (why not four?) and "the stack must
stay level with the processor" (why? for the shared lid and cooler?). One clause each.

**V23. 4.2, nit.** "HBM3 signals swing only four tenths of a volt": we were just told LPDDR swings half a volt, so
"only" is not very impressive. Fix: "about four tenths of a volt, like phone memory" or drop "only".

**V24. 4.1, nit.** "about five hundred data wires" while the screen says ≈ 512. Say "about five hundred and twelve" or
keep consistent rounding.

### Act 5

**V25. Act 5 as a whole, minor (felt like a list).** CXL, flash, SRAM, compute-in-memory in 3.5 minutes reads as a
tour. 5.1 is well built (problem, mechanism, cost, reason to accept). 5.2 and 5.4 lack a job line; 5.4 in particular
seems the most relevant to the job (multiply-adds over weights are exactly what decoding does), but I was not told
whether it helps. Fix: give each a one-line job verdict, or say up front "four ways past the ends of the ladder".

**V26. 5.1, minor.** "CXL memory moves the memory controller off the processor": CXL is never expanded or placed
(is it PCI Express?). Fix: "CXL, a memory protocol that runs on the same lanes as PCI Express, moves ...". Also 4.4
says local DDR5 is "about a hundred and ten" nanoseconds and 5.1 says "about a hundred and fifteen" for the same
114 ns figure; say the same number both times.

**V27. 5.2, minor.** "such as saved conversation context" and on screen "KV cache tiers". KV cache is never defined;
see V28.

**V28. 5.2 → 6.1, major (logic jump at the end).** 6.1: "Capacity sets how many conversations fit beside the model.
Bandwidth sets how fast each one runs."
- What is wrong: the job, from 0.2 on, was "read 70 GB per token", which needs exactly 70 GB of capacity. Nothing
  before 6.1 told me that each conversation has its own growing memory (the context, KV cache) or that serving many
  conversations at once shares one read of the weights. So why a rack would need 17 TB of LPDDR next to 20 TB of HBM
  was not something I could derive; I had to take it on faith. This is the payoff scene, so the jump hurts.
- Fix: in 0.2 or 5.2, one or two sentences: "Each conversation also keeps its own working memory, everything said so
  far, which grows with its length; this is called the KV cache. Serving many conversations at once shares one read
  of the model among them, so more capacity means more users per read." Then 6.1's two sentences follow.

**V29. 5.3, nit.** "At the other end there is no wire at all": SRAM on a chip still has wires. "No off-chip wire" is
more accurate and still punchy. I also wondered how a 70 GB model runs on 44 GB of wafer-scale SRAM (split across
several?). Optional clause.

### Act 6

**V30. 6.1, minor.** "uses every rung of this ladder" and the Act 5 title "Past both ends of the ladder": the ladder was
never set up in the narration. I guessed it means the families ordered from fast-small to slow-large, but I was not
told the ordering. Fix: introduce it once (end of Act 4 or start of Act 5: "Line these up from smallest and fastest to
largest and slowest, and they form a ladder") or replace "ladder" with "every kind of memory in this video".

**V31. 6.2, minor.** "a gigabyte of GDDR7 about one point seven times": no reason given (unlike HBM, where 4.5 built
the reason). And the DDR4 spot price from $1.47 to $40: I would have asked whether DDR4 being at end of life is part of
the jump. One clause.

**V32. Whole video, major (what I wanted to know).** The thesis names four things each wire buys or gives up:
capacity, bandwidth, energy, serviceability. Cost per gigabyte, which is what I would decide on in practice, never
appears for any family; GDDR7 never gets an energy-per-bit number although LPDDR, DDR5, HBM and CXL do. So the final
comparison has holes exactly where I would look. Fix: in 6.3 read out the four wire cards side by side in one sentence
each, including a $/GB (or relative cost) and pJ/bit for every family, or say plainly where no public number exists.

**V33. On-screen density, minor.** Several scenes carry more on-screen text than I could read during the narration
(1.2 has nine bars plus a source line; 2.7, 3.4 and 4.4 have long multi-clause labels). I would read the big numbers
and miss the rest. The visual round should check this.

**V34. Terms in on-screen text never explained (nit as a group):** WCK, VDDQ, PHY, MRCD/MDB, STREAM, OMI, E3.S, GBd,
"attach" (wire card "GB/s per attach", "GB per attach"), LPU. Most are harmless as labels; "attach" is on the
persistent wire card, so it should be a plain word ("per module / per package / per chip").

---

## Terms used before they were explained

| Term | First used | Explained |
|---|---|---|
| bank | 0.1 ("rows and banks"), 1.1 | 1.2 |
| channel | 1.1 | 1.4 |
| DDR4-3200 / DDR5-6400 naming, MT/s | 1.2 (speech and screen) | 2.2 |
| sub-channel | 1.3 | 2.5 |
| bank group | 1.3 | never |
| x4 / x8 chips | 2.1 (screen) | 2.5, partially |
| stacked packages (3DS) | 2.4 | 2.8 |
| UDIMM, SODIMM (and so CUDIMM, CSODIMM) | 2.6 | never |
| LPCAMM2 / SOCAMM2 (difference) | 3.6 | never |
| CXL | 5.1 | never expanded |
| KV cache / "saved conversation context" | 5.2 (screen), 6.1 | never |
| ladder | 6.1 (and Act 5 title) | never |
| "attach" on the wire card | 1.4 (screen) | never |

## Jumps in logic (summary)

1. 1.2 → 1.4: array is slow, then the inside is fast and the exit is the bottleneck (V3).
2. 1.2: latency numbers used as if they limited bandwidth (V3).
3. 2.7: "the DRAM cannot run faster" next to DDR5-8000 and 9,600 MT/s RCDs (V12).
4. 3.2: the argument for the taller eye argues for NRZ, not PAM3 (V15).
5. 3.4: termination power numbers do not account for the 5 vs 20–30 pJ/bit gap (V16).
6. 3.6: "no spare chip" to "one sixteenth of capacity lost" (V18).
7. 4.4: HBM worse than LPDDR on energy and latency, no statement of why it is used anyway (V21).
8. 6.1: conversations and capacity-for-batch appear without setup (V28).

## What felt like a list

- 1.3 last two sentences (atoms per family, banks and bank groups).
- 2.5 (sub-channels, PMIC, two kinds of ECC in one minute).
- 2.6 (CKD, CUDIMM, CSODIMM, CAMM2).
- 3.6 (LPCAMM2, SOCAMM2, ECC overhead, LPDDR6 burst: four facts, each with its own standard number and date).
- Act 5 as a whole (CXL, flash, SRAM, PIM).
- 4.5 is a list of four bounds, but it is announced as such ("bounded on every side") and each has a mechanism, so it
  worked.

## What was boring (or close to it)

- 1.2's tour of timing numbers across families: needed for the thesis, but five nanosecond numbers spoken in a row; the
  bars do the job, the narration could say "all within a few nanoseconds of each other".
- 2.3's speed steps of the RCD (on screen) and 2.4's history were fine but slow; nothing new happened until 2.7.
- 4.1's run of dates (2012, 2013, 2014, 2015).
- Number density in general: 3.4 speaks six numbers in five sentences; I retained none of them except "five versus
  twenty to thirty".

## What I wanted to know and was not told

1. Cost per gigabyte of each family (V32).
2. GDDR7 energy per bit, to complete the comparison (V32).
3. What dominates DDR5 module energy (V16).
4. Why anyone uses HBM if LPDDR is cheaper per bit in energy and DDR5 has lower latency (V21).
5. How per-conversation memory and batching change the job (V2, V28).
6. Why GDDR7 left NRZ at all (V15).
7. Why keep the atom small (V4).
8. Whether compute in memory helps the job (V25).

## What I would conclude: five takeaways I would tell a colleague

1. **Every DRAM is the same cell and an array of about the same speed** (a row opens in about 15 ns, as in DDR4);
   memory types differ in the interface, and every bandwidth gain came from doing more in parallel and from the wires
   that carry bits out.
2. **DDR DIMMs trade speed for capacity and serviceability.** Every slot and chip on a shared bus reflects, so the eye
   closes and the speed drops as modules are added; buffering chips (RCD, LRDIMM data buffers, MRDIMM multiplexing two
   ranks to double the link rate) and stacked dies (3DS) buy some of it back. A 12-channel DDR5 socket gives about
   600 GB/s: at most about 9 tokens/s on a 70 GB model.
3. **GDDR and LPDDR give each wire one soldered chip.** GDDR spends it on speed (28 Gb/s per pin with PAM3, about
   1.8 TB/s on a big graphics card) and pays in capacity (96 GB tops on a 512-bit bus); LPDDR spends it on energy
   (half-volt swing, terminated to ground, about 5 pJ/bit against 20–30 for a DDR5 server module) and now has
   compression-connector modules (LPCAMM2, SOCAMM2), at the cost of capacity fixed or limited and ECC eating into it.
4. **HBM gets terabytes per second from about a thousand slow wires per stack on a silicon interposer**, but it is not
   cheap: about three times the wafer per bit, limited by die edge, stack height and yield, more energy per bit than
   LPDDR, and its wafer appetite moves the price of all other DRAM.
5. **Real systems mix tiers and the map tells you why:** divide GB by GB/s to get "time to read everything once"
   (hundredths of a second for HBM/GDDR, about a second for LPDDR, seconds for a DDR5 socket, a minute for CXL). Put
   bandwidth where every byte is read every step, and capacity (LPDDR, CXL, flash) where bytes sit mostly idle.

(Takeaway 5's "capacity buys conversations" part I would repeat without being able to explain it; see V28.)

---

## Counts by severity

| Severity | Count | Findings |
|---|---|---|
| Blocking | 0 | |
| Major | 9 | V1, V3, V4, V12, V15, V16, V21, V28, V32 |
| Minor | 20 | V2, V5, V6, V7, V8, V9, V10, V11, V13, V17, V18, V19, V20, V22, V25, V26, V27, V30, V31, V33 |
| Nit | 5 | V14, V23, V24, V29, V34 |

(V27 is the term half of V28 and can be fixed with it.)

## The 3 most important fixes

1. **Bridge Act 1 (V3):** say that one bank is slow but dozens together are fast, so the pins are the exit and the
   bottleneck; and connect the row-open latency to the "once per nanosecond" column rate. This is the foundation of
   the thesis, and right now it sounds self-contradictory.
2. **Set up conversations and batching early (V2, V28):** two sentences in 0.2 or 5.2 on per-conversation memory and
   shared reads, so the 6.1 payoff ("capacity buys how many conversations, bandwidth how fast each runs") follows
   instead of arriving from nowhere.
3. **Make the energy story explain itself (V16, V21, V32):** a same-scope breakdown of where DDR5 and LPDDR5X energy
   goes, one sentence saying why HBM is used despite costing more per bit than LPDDR, and a complete set of wire cards
   (including GDDR7 energy and a cost per GB for each family) read out at the end.
