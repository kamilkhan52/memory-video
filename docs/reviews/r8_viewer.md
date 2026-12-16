# Round 8: no-context viewer report

Reviewer: fresh no-context viewer (capable engineer outside memory). Input: `ops/prompts/script_review.md` (brief) and
`docs/reviews/r8_viewer_copy.md` (draft 8), narration and On-screen notes only; Detail lines skimmed, not judged.

## Overall

I followed the video from start to finish without getting lost. The thread holds: same cell, rows that open no faster,
so speed has to come from doing more at once and from the exit. Each memory type then arrives as a different exit with
a cost. The job counter (tokens per second against the server socket's nine) is the best device in the video. I always
knew where I was and why the next scene came. The wire card and the ladder also work. The densest passages are the
naming in 2.1 ("channel" against "memory channel") and the energy argument in 3.4. I could follow both, with effort.

I found nothing blocking and nothing major. My findings are points where I paused or had to infer the link myself.
Three are worth fixing:
- 3.4 mentions an "LPDDR5X module" before the video says LPDDR ever went on a module.
- In 3.6 the narration never says what SOCAMM2 buys besides bandwidth, and the on-screen per-wire line makes MRDIMM
  look better.
- In 2.5, "all sixty-four wires" refers to a bus I was never shown as one channel.

Most of my fixes cost a few words. The script is at its word ceiling, so for each one I note whether it adds words.

## Findings

### Blocking
None.

### Major
None.

### Minor

**m1. 3.4, "LPDDR5X on a module with as much memory per channel: about six and a half."**
Problem: two sentences earlier I heard that LPDDR "also runs short, soldered wires". Then 3.6 opens with "LPDDR was
specified for a short, clean path to a soldered package, with no connector. A flat module changed that." So in 3.4 I
hear about an LPDDR module that, as far as the video has told me, does not exist yet. I filled the gap myself ("some
module, I guess"). When 3.6 arrived I had to go back and connect it.
Fix (+5 words): "LPDDR5X on a plug-in module, which we meet shortly, with as much memory per channel: about six and a
half."

**m2. 3.6, "On the wire card: three times a server module's bandwidth, on twice the data wires, and replaceable again."**
Problem: the screen line under it reads "per data wire: SOCAMM2 1.2, RDIMM 0.8, MRDIMM 1.6 GB/s". Two scenes earlier
the narration said MRDIMM doubles a module's bandwidth with full capacity. So from this scene alone I would conclude
that SOCAMM2 is a smaller-capacity MRDIMM, slower per wire, and I would not see why anyone builds it. The real reason
is the energy result of 3.4 (6.5 against 22 pJ/bit), but the narration never links SOCAMM2 back to it. The
"buys / pays" pattern is the video's spine, and here the main purchase goes unspoken.
Fix (+4 words): "On the wire card: three times a server module's bandwidth, on twice the data wires, at LPDDR's energy,
and replaceable again."

**m3. 2.5, "DDR5's sixteen-bit prefetch means a burst of sixteen transfers on each wire; on all sixty-four wires that
would return two cache lines."**
Problem: I was never shown a 64-wire channel. I learned the module as two 32-wire channels (2.1), and DDR4's module
width was never spoken. "All sixty-four wires" made me ask which ones and why they would ever act as one. I only
understood after a moment that this is the counterfactual "if DDR5 had kept DDR4's single wide channel".
Fix (about +3 words): "DDR5's sixteen-bit prefetch means a burst of sixteen transfers on each wire; on DDR4's single
sixty-four-wire channel, that would return two cache lines."

**m4. 3.4, "Its lines are terminated to ground, so a zero draws no current; DDR5 terminates to the supply, where the
zero is the costly level."**
Problem: an electrical engineer gets this at once. A software engineer does not know why the termination's other end
decides which level costs current. The only termination we were taught (2.2) is "resistors that absorb the pulse".
The arrows on screen help, but the spoken "so" skips the step.
Fix (+7 words): "Its termination resistors connect to ground, so driving a zero puts no voltage across them and draws
no current; DDR5's connect to the supply, where the zero is the costly level."

**m5. 5.1, "A serial lane needs four, and carries about four times the bandwidth per pin."**
Problem: this sentence sells serial links on bandwidth: four times per pin, and the processor runs out of pins first.
So I expected the next step to be "so use serial links for bandwidth". Instead the scene uses CXL only for idle bytes,
and one module gives 36 GB/s, less than one DDR5 module. The latency and energy lines do explain it, but only after I
had formed the wrong expectation.
Fix (word-neutral option, drop "about"): "A serial lane needs four, and carries four times the bandwidth per pin, but
only through an extra chip at the far end."

**m6. 5.1, "That steps off the ladder's far end, past even the long shared wires."**
Problem: at this point I am at the HBM end of the ladder: 4.6 has just talked about SPHBM4 and "fewer, faster, longer
wires". "Far end" depends on where you stand. I needed "past even the long shared wires" to work out that we had
jumped to the DDR end.
Fix (+1 word): "That steps off the ladder's other end, past even DDR's long shared wires."

**m7. 1.3, "Other memories mostly use thirty-two bytes; bigger atoms would move bytes nobody asked for."**
Problem: the sentence before defines the atom as "a cache line, the block a processor fetches", at 64 bytes. So who
asks for 32 bytes? It sounds like a contradiction: if processors fetch 64 bytes, a 32-byte atom would need two
requests. I left the scene unsure whether the atom is set by the processor or by the memory.
Fix: "Other memories mostly use thirty-two bytes, the size their processors ask for; bigger atoms would move bytes
nobody asked for."

**m8. 1.2, "And in every family we can check, graphics included, a bank waits about forty-five to sixty nanoseconds
before its next row."**
Problem: I have just learned that opening a row takes about 14 ns. A second, three- to four-times larger number then
arrives with no reason given. I wondered whether it contradicts the first or measures something else. The earlier
"writes it back" hints at it, but the link is left for me to make.
Fix (+5 words): "And in every family we can check, graphics included, a bank needs about forty-five to sixty
nanoseconds to open a row, restore it and close it before the next."

**m9. 4.5, "Height: a fixed package height, at most seven hundred and seventy-five micrometres, for up to sixteen dies."**
Problem: every other bound in this list states its consequence: edge means only two sides, heat means more refresh,
yield gives the 89 %. Height states only a limit. I did not learn what it forces: thinner dies, harder handling, no
more layers.
Fix (+7 words): "Height: a fixed package height, at most seven hundred and seventy-five micrometres, so sixteen dies must
each be thinned to tens of micrometres."

**m10. 4.4, "Most of that opens the row and carries the bit through the stack; only three tenths of a picojoule take it
to the processor."** and **"Measured on a whole, faster stack, … it comes to about seven picojoules per bit."**
Problem: two small surprises in a row. First, after 4.2 sold the short wire as cheap, I wanted one word on why moving a
bit *inside* the stack costs seven times more than the hop to the processor. The bright run on screen shows it but
does not say why. Second, 4 pJ becomes 7 pJ for a "faster" stack, and my instinct is that faster interfaces are more
efficient per bit. The on-screen scope line ("HBM2: a design model of the bare stack") answers it, but the ear does
not.
Fix (+5 words for the first): "Most of that opens the row and carries the bit about a centimetre across the die and
down the stack; only three tenths of a picojoule take it to the processor." For the second (word-neutral): "Measured on
a whole stack in a real accelerator, and counted with the processor's end…"

### Nit

**n1. 0.1, "One stack of high bandwidth memory, a dozen dies on a base die, can deliver about twelve hundred."**
My first reaction as a sceptic was "of course, it has twelve dies". The screen's "per die: see Act 4" answers this,
but the ear does not get it until 4.3. Optional: "…can deliver about twelve hundred, and not just because it has more
dies."

**n2. 0.1, "a base die".** It is not explained until 4.3. The screen's grey base die helps. It is fine as is.

**n3. 2.4, "With three DDR4 modules per memory channel it ran at twenty-four hundred instead of twenty-one hundred…"**
2.1 said "a memory channel can take two modules", so "three" surprised me. Fix: "With three DDR4 modules per memory
channel, as older servers allowed, it ran at…"

**n4. 3.1, "GDDR7 moves twenty-eight gigabits per second for every bit of bus width…"**
This is a clumsy way of saying "per wire". I noticed the dodge and wondered what was being hidden. Fix: "GDDR7 moves
twenty-eight gigabits per second on each bit of its bus, against six point four for each DDR5 wire."

**n5. 3.6, "is pressed onto pads, with no edge-card stubs."** "Edge-card" is new. Fix: "is pressed onto pads, with
no slot and no stubs."

**n6. 3.6, "A DDR5 socket holds three, or six with two modules per memory channel."** Say the unit: "A DDR5 socket
holds three terabytes, or six with two modules per memory channel."

**n7. 4.2, "A wire that short needs no termination and no heavy equalisation…"** This is the first time
"equalisation" is spoken. In 3.1 it was "pre-shape each pulse and cancel the echo". Fix: "…no termination and no heavy
pulse-shaping…"

**n8. 6.2, "A low-voltage wire bought energy and paid in reach."** 3.4 said "the price is reach and capacity". Fix:
"A low-voltage wire bought energy and paid in reach and capacity." (+2 words)

**n9. 6.2, "So the wire chosen for one machine takes bits away from every other."** This is slightly abstract for a
last-but-one line. Fix: "So every wafer spent on one machine's wire is bits no other machine gets."

## Terms used before they are explained

| Term | First heard | Explained | Comment |
|---|---|---|---|
| base die | 0.1 | 4.3 ("holds the interface and test and repair logic") | screen's grey die carries it; nit |
| DDR4 / DDR5 as generations | 0.1, 1.2 | never said aloud | obvious from context; fine |
| row | 1.2 line 1 ("opens its row") | 1.2 line 4 ("a grid of these rows") | intuitive; fine |
| "those channels" | 2.1 | 1.3, about three minutes earlier | screen's 32-wire band returns; fine |
| LPDDR "module" | 3.4 | 3.6 (CAMM2) | m1 |
| equalisation | 4.2 (spoken) | 3.1 (on screen only; spoken as "pre-shape … cancel the echo") | n7 |
| edge-card | 3.6 | never | n5 |
| logic process | 4.6 (spoken) | on screen only | the screen label is enough |
| PCI Express | 5.1 | never | fine for engineers |

## Jumps in logic

- **2.5:** the 64-wire counterfactual is not named (m3).
- **3.4 → 3.6:** the LPDDR module appears before modules exist (m1). Also, after "the same memory per channel" made
  LPDDR look equal on capacity, "the price is … capacity" needs one beat. "One package per channel" gives it, and
  only on reflection did I see that DDR5 can hang several ranks and two modules on one channel.
- **3.6:** what SOCAMM2 buys over MRDIMM goes unsaid (energy), and the per-wire screen line points the other way (m2).
- **4.4:** 4 pJ (study) to 7 pJ (measured, "faster"): which one to believe is stated, but why the second is higher is
  only on screen (m10).
- **4.6 → 5.1:** the jump from the HBM end to the DDR end ("far end") (m6).
- **5.1:** the per-pin argument favours serial links, but CXL is used only for capacity (m5).
- **6.2:** wafer share is a new idea in the last 30 seconds. It is set up by 3.3 and 4.5, so it lands, but I could
  not have predicted it.

## What felt like a list

- **4.5:** "Width … Height … Heat … Yield … Density". It is openly a list, and the label words keep it brisk. It is
  acceptable, but it is the most list-like minute of the video.
- **6.2:** the five "bought … paid" lines. This is a deliberate recap and it earns its place, but it is a list.
- **3.6:** CAMM2, LPCAMM2 and SOCAMM2 in three consecutive sentences, an acronym run.
- **Act 5 as a whole:** CXL, SRAM and processing-in-memory are three "alternatives" side by side. "Past both ends"
  frames them well, but PIM feels like a third item rather than an end.
- **3.4, first half:** half a volt, ground termination, I/O off when idle, standby power: four mechanisms in a row
  before any number arrives.

## What was boring

- **2.5:** the check-chip arithmetic ("a quarter more chips instead of an eighth"). It is correct and short, but it
  is the most inside-baseball moment, and I did not need it for the story.
- **2.3–2.4:** RCD then LRDIMM. These are necessary set-up for the MRDIMM payoff, which is good, but this is where my
  attention dipped in Act 2 (minute 10 or so).
- **4.1:** the Wide I/O history. It is short, so it is fine.
- **3.6:** the capacity comparison (1.5–2 TB against 3 and 6 TB) is a lot of numbers for one point.

Nothing dragged badly. The job counter kept pulling me back.

## What I wanted to know

All of these are curiosity about things the video chose not to cover, so each counts as minor at most:
- **Price:** dollars per GB for each family. Wafer ratios (1.7×, 3×) hint at it but never land in money.
- **Latency per family:** does HBM or GDDR answer a load faster or slower than DDR5? Latency appears only in 5.1.
- Why GPUs and phones use 32-byte atoms when the CPU line is 64 bytes (m7).
- Why a processor takes only eight SOCAMM2 modules against twelve DIMM slots. Is it pins, power, or board room?
- What GDDR7's actual symbol rate is with PAM3, given 28 Gb/s per bit.
- Why on-die ECC does not make the module's check chips unnecessary.
- How hot an HBM stack runs, and whether heat or capacity limits HBM4 first.
- What software does to decide which tier (HBM, LPDDR, flash) a conversation's memory lives in.
- Where DDR6 lands in bandwidth, beyond "96 data wires, terminated to ground".

## The 5 takeaways I would tell a colleague

1. Every DRAM uses the same one-transistor, one-capacitor cell, and rows open in about 15 ns in every family. A DDR5
   pin is twice as fast as DDR4's only because it fetches twice as many bits per read. All speed comes from
   parallelism and from the wires out of the chip: bandwidth = wires × rate ÷ 8.
2. DDR on DIMMs shares long wires among many chips. That buys capacity (terabytes per socket) and swappable parts,
   and costs speed: a second module drops the rate, for example from 6,400 to 5,200 MT/s. Buffers (RCD, LRDIMM, now
   MRDIMM at 12,800 MT/s) buy some of it back, at a cost in chips, power and one module per channel.
3. GDDR gives each wire one soldered chip: about 28 Gb/s per bit with PAM3, but capped at about 96 GB on a 512-bit
   card. LPDDR spends its short wires on energy (low voltage, ground termination, I/O that switches off). In this
   video's model it is about a third of a DDR5 module's energy per bit, paid in reach and capacity. It now comes on
   modules too (LPCAMM2, SOCAMM2).
4. HBM gets terabytes per second from thousands of short wires on silicon beside the processor. Per bit it is about
   as frugal as LPDDR, not better, because most of its energy is spent inside the stack. A gigabyte costs about three
   times the wafer, and stacks are bounded by edge, height, heat and yield.
5. For LLM inference, one user's tokens per second is at most bandwidth ÷ model size, and capacity sets how many users
   fit. Big machines therefore mix tiers: HBM for the hot model, LPDDR for overflow, flash behind, CXL for idle bytes.
   Because HBM eats DRAM wafers, choosing one wire affects the supply of all the others.

## Counts

| Severity | Count |
|---|---|
| Blocking | 0 |
| Major | 0 |
| Minor | 10 |
| Nit | 9 |

## The 3 most important fixes

1. **m2 (3.6):** say SOCAMM2's energy purchase in its wire-card verdict: "…three times a server module's bandwidth, on
   twice the data wires, at LPDDR's energy, and replaceable again." Without it, the per-wire screen line makes SOCAMM2
   look like a worse MRDIMM.
2. **m1 (3.4):** flag the LPDDR module as coming up: "LPDDR5X on a plug-in module, which we meet shortly, with as much
   memory per channel: about six and a half." This removes the clash with "short, soldered wires" and with 3.6's "a
   flat module changed that".
3. **m3 (2.5):** name the 64-wire counterfactual: "…on DDR4's single sixty-four-wire channel, that would return two
   cache lines." The viewer then sees why DDR5 split the module, instead of wondering which 64 wires.
