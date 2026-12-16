# Round 9: no-context viewer report

Reviewer: fresh no-context viewer, a software or electrical engineer who does not work on memory. I read only
`ops/prompts/script_review.md` and `docs/reviews/r9_viewer_copy.md` (narration and On-screen notes; I skimmed past the
Detail lines and header conventions without judging them). No other repo files, no web.

## Overall

I followed this from start to finish. The thread holds: the cell and the row are the same everywhere, rows don't get
faster, so speed comes from doing more at once, and the exit (the wires) is where the families split. Each family enters
as the answer to a problem the previous one left (sharing costs speed → give each wire one chip → a phone wants energy
instead → boards run out of wires → go to silicon → step off both ends). The job counter ties it to something I
care about, and "keep that number" works: I kept it. The ladder and the wire card earn their place. The ending lands.

I found nowhere I could not follow the next step and came away with no conclusion I think is wrong, so **no
blocking or major findings**. What remains are small places where what I see and what I hear disagree for a moment
(1.3), a distinction I had to guess at (channel against rank, 2.1), a fairness question about the third energy bar and
an ambiguous "price" sentence (3.4), and a closing point that arrives with one step missing (6.2). The densest scenes
are 1.3 and 3.4. They hold together, but they are where a tired viewer would drop out.

## Findings by severity

### Blocking
None.

### Major
None.

### Minor

**m1. 1.3: the screen says 5 ns while the voice says 2.5 ns, and "bank group" appears before it is explained.**
Line: "Either way, the array hands over one batch about every two and a half nanoseconds: DDR5 doubled the batch, not
the pace." On screen at the same moment (item 2): "same bank group: one batch per 5 ns (DDR4 and DDR5); alternating
groups: 2.5 ns …". The first number I read is 5 ns, and the voice is saying two and a half. "Bank group" is not yet
explained: item 4 says it later, and the narration never says "group". I worked out that the two agree, but only
after a beat of "wait, which is it?" during the densest scene of the act.
Fix: while this line plays, show only "DDR4-3200 and DDR5-6400: one batch per 2.5 ns [vendor spec]". Move the
same-group 5 ns label to item 4, where the groups appear. If words allow, name the groups in speech: "And a DDR5 chip
has thirty-two banks, in eight groups, that take turns: while one bank opens a row, others serve reads." (+3 words)

**m2. 2.1: I had to guess how a rank differs from a channel.**
Lines: 1.3 "Chips that share one set of command wires form a channel." 2.1 "The chips that answer one command together
are a rank: here, those ten." Then "A module often carries two ranks … all on the same data wires." If twenty chips
share the command wires, why do only ten answer? I guessed there is some select signal, but the script never says so.
The difference between "share the command wires" and "answer one command together" is exactly what the next three
scenes depend on (loads, RCD, MRDIMM's "both ranks work at the same time").
Fix: "The chips that answer one command together are a rank: here, those ten; the other ranks hear it and stay
silent." (+8 words) Or put it on screen only: a "rank select" tick on item 4, with the second rank greyed out while
the first answers.

**m3. 3.4: the third energy bar seems to break the rule just set.**
Lines: "So count both the same way, with the same memory per channel, including the processor's end of the wire." …
"In the processor's package, with less memory behind each wire, under five." I had just been told that the comparison
is fair only at equal memory per channel, and the next bar has less. I can't tell how much of the "under five" is the
package and how much is just less memory kept awake.
Fix: "In the processor's package, with a quarter of the memory behind each wire, under five: part of that is simply less
memory kept ready." Alternatively, label the bar on screen "4 GB per channel (the module: 16 GB)".

**m4. 3.4: "The price is reach and capacity" sounds like DDR6's price.**
Lines: "DDR6, previewed in late 2026, borrows its ground-terminated wire." / "The price is reach and capacity: …".
Because the price line follows the DDR6 line straight away, I first heard it as the price DDR6 pays.
Fix: "LPDDR's price is reach and capacity: a low-voltage swing leaves little margin for echoes, so one package per
channel, on a short, clean path."

**m5. 1.2: why it takes 45–60 ns to get from one row to the next when opening one takes 14.**
Line: "And in every family we can check, graphics included, a bank waits about forty-five to sixty nanoseconds before
its next row." The previous line said a row opens in about fourteen. I didn't know what fills the remaining 30–45 ns
(reading, writing back, closing).
Fix: "And in every family we can check, graphics included, a bank needs about forty-five to sixty nanoseconds to open a
row, restore it and close it before the next."

**m6. 2.3: "Command wires suffer first", but why first?**
Line: "Command wires suffer first: every chip on a channel listens to them; without help, up to twenty loads on each
wire." The contrast that explains "first" is that a data wire reaches only one chip per rank. The screen implies it,
but the line doesn't say it.
Fix: "Command wires suffer first: every chip on a channel listens to them, while a data wire reaches one chip per rank;
without help, up to twenty loads on each command wire."

**m7. 2.5: the "And" makes on-die ECC sound like the cause of the doubled check chips.**
Lines: "Inside each die, DDR5 added a second level, because smaller cells produce more single weak bits." / "And the
split doubles the check chips." Straight after the on-die line, "And the split doubles…" sounded at first as if the new
level were what doubled them.
Fix: "Back on the module, the split doubles the check chips."

**m8. 2.6: "kept falling back" doesn't match the bars.**
Line: "Meanwhile, cores multiplied faster than bandwidth: each core's share kept falling back to about three gigabytes
per second." The bars read 5.3, 3.2, 4.8, 3.2, which go up and down; they don't show a steady fall.
Fix: "Meanwhile, cores multiplied as fast as bandwidth grew: each new generation left each core back near three
gigabytes per second."

**m9. 4.2: the voltage I hear for HBM can't be compared with LPDDR's.**
Lines: 3.4 "Its I/O runs on half a volt" (LPDDR); 4.2 "HBM3 can afford to signal at only four tenths of a volt." I
compared 0.4 with 0.5 and concluded that HBM signals at a lower voltage than LPDDR. Then HBM's wire card shows "I/O
supply (VDDQ) 1.1 V", the same as DDR5, which confused me again. One number is a swing and the other a supply, but the
narration doesn't say so.
Fix (screen only): on 4.2 item 3, "HBM3: 0.4 V signal swing (its supply: 1.1 V); LPDDR5X: swing ≈ 0.3 V on a 0.5 V
supply". Or in speech: "…so HBM3 can afford a signal swing of only four tenths of a volt."

**m10. 4.3: "that accelerator" — which one, and how fast?**
Line: "On our job, that accelerator allows at most about a hundred and thirteen tokens per second, against the server
socket's nine." The scene had just mentioned two accelerators, and the narration never says the 8 TB/s figure, so the
113 has no stated input.
Fix: "On our job, the twelve-high one, eight terabytes per second in all, allows at most about a hundred and thirteen
tokens per second, against the server socket's nine."

**m11. 4.4: the short-wire puzzle is answered, but the answer is buried under a latency clause.**
Lines: "Its rows open no sooner either: closeness saves the wire, not the work inside the memory." My question while
watching was "the wire costs 0.3 pJ, so why is the total no lower than LPDDR?" The answer ("closeness saves the wire,
not the work inside") is right, but it comes second, after a switch to latency.
Fix: "Closeness saves the wire, not the work inside the memory, and its rows open no sooner either."

**m12. 4.6: does SPHBM4 give up bandwidth?**
Line: "A sibling goes the other way: SPHBM4 uses five hundred and twelve wires, each four times faster, serialized in
the base die." I had to work out that 512 × 4 = 2,048, so the total stays the same. Without that, "goes the other way"
sounds as if it trades bandwidth for reach.
Fix: "A sibling goes the other way: SPHBM4 uses five hundred and twelve wires, each four times faster, for the same
total, serialized in the base die."

**m13. 5.1: "runs out of memory pins first": before what?**
Line: "Idle bytes need room, not a fast path, and a processor runs out of memory pins first."
Fix: "Idle bytes need room, not a fast path, but every added memory channel costs processor pins, and pins run out
first."

**m14. 5.1: where the extra hundred nanoseconds go.**
Line: "Through measured CXL expanders it waits over two hundred: the price is latency." The local 115 ns is broken down
nicely, but the extra ~100 ns is not. The screen gives one 25 ns port round trip, which leaves most of the gap
unexplained, so I couldn't tell whether the link itself is slow.
Fix (screen, if the sources support it): split the CXL bar the same way as the local one: "link ports ≈ 25 ns; the
device's controller and its own DDR5 access: the rest [paper; estimate]".

**m15. 6.2: the wafer point is one step short.**
Lines: "HBM was forecast to take about a fifth of all DRAM wafers, for under a tenth of the bits." / "So the wire
chosen for one machine takes bits away from every other." This is a new idea in the last minute. The link (an HBM
gigabyte costs about three ordinary ones in wafer, 4.5) is never restated, so the "So" moves too fast.
Fix: "Each wafer turned into HBM yields about a third of the gigabytes it would as ordinary DRAM, so the wire chosen
for one machine takes bits away from every other."

### Nit

**n1. 0.1:** "a dozen dies on a base die". The base die is not explained until 4.3. The screen's grey die helps.
Fix: "a dozen memory dies on a base die that holds no cells".

**n2. 2.4:** "it ran at twenty-four hundred instead of twenty-one hundred": no unit is spoken. The corner dial carries
it, so this is acceptable.

**n3. 3.1:** "twenty-eight gigabits per second for every bit of bus width": the hedge ("bit of bus width", not "wire")
is noticeable and never explained. Fix (screen): "per bit of bus width; GDDR7 packs 3 bits into 2 symbols (next)".

**n4. 3.2:** "symbol" is not defined for a software viewer. Fix: "Ordinary signalling, called NRZ, uses two levels:
one bit per symbol, one voltage held for one time slot."

**n5. 3.6:** "Its LPDDR version, LPCAMM2…" implies a DDR version of CAMM2 that is never mentioned. CAMM is never expanded.
Fix: "CAMM2, a JEDEC module standard since 2023 for DDR5 and LPDDR, is pressed onto pads…" (only if true; otherwise
"Its form for LPDDR, LPCAMM2, …").

**n6. 3.6:** "crosses a circuit board or the board inside a chip package": "board inside a chip package" sounds
strange. Fix: "crosses a circuit board, or the small board a chip sits on in its package".

**n7. 4.6:** "logic process" is spoken without definition (the screen defines it). That works if the label is on
screen while the line is spoken.

**n8. 5.1:** "CXL expanders": "expanders" is new. Fix: "Through measured CXL memory devices it waits over two hundred".

**n9. Throughout:** DDR, LPDDR and GDDR are never expanded ("double data rate", "low-power"). "Phone memory" and
"graphics memory" do the work. A one-time screen label "DDR = double data rate: two transfers per clock" would close
the question.

## Terms used before they are explained

| Term | First used | Explained | Note |
|---|---|---|---|
| base die | 0.1 (speech) | 4.3 | screen greys it in 0.1, which mostly covers it (n1) |
| bank group | 1.3 screen item 2 | 1.3 screen item 4; never spoken | m1 |
| error checking / check wires | 2.1 | 2.5 (ECC) | fine; reads as plain English |
| equalisation | 3.1 screen; spoken 4.2 | 3.1 "pre-shape each pulse and cancel the echo" | the viewer has to map one to the other; fine |
| symbol | 3.2 | not defined | n4 |
| logic process | 4.6 speech | 4.6 screen only | n7 |
| CXL expander | 5.1 | not defined | n8 |
| CAMM / SOCAMM / LPCAMM | 3.6 | never expanded | n5 |
| DDR / LPDDR / GDDR | 0.1 | never expanded | n9 |
| KV cache | 0.2 screen | glossed as "working memory per user" | fine |
| memory controller | 5.1 | defined there ("the circuit that issues the commands") | fine; I had wondered who sends commands since 1.3 |

Everything else was defined in time: cell, refresh, row, bitline, sense amplifier, bank, prefetch, burst, channel,
atom, DIMM, rank, load, stub, on-die termination, eye diagram, RCD, LRDIMM, MRDIMM, TSV, 3DS, clamshell, PAM3,
interposer, beachfront, SRAM, PIM.

## Jumps in logic

- **2.2:** "So one current server processor is qualified at sixty-four hundred…": the "So" leans on a DDR4 eye
  measurement to explain a DDR5 qualification. I accepted it as "same physics", but it is a jump from one generation
  to the next.
- **2.3:** "Command wires suffer first": the reason is left out (m6).
- **3.4:** "the same memory per channel", then the third bar has less (m3). The price line attaches to the wrong
  subject (m4).
- **4.4:** "the wire costs only 0.3 pJ" and "about the same as LPDDR" sit together until "closeness saves the wire"
  resolves them. The resolution comes late in the sentence (m11).
- **5.1:** pins "first" (m13). Latency rises by ~100 ns without a reason (m14).
- **6.2:** wafer share → "takes bits away from every other" skips the wafer-per-GB step (m15).

## What felt like a list

- **4.5:** "Width … Height … Heat … Yield … Density …". It is a deliberate list and the "bounded on every side" frame
  makes it work, but five headings in a row is where my attention dipped. Height ("a fixed package height … for up to
  sixteen dies") gives no reason why the height is fixed, so it reads as a fact to memorise.
- **2.3 → 2.4 → 2.6 → 2.7:** RDIMM, LRDIMM, MRDIMM, 3DS felt close to a module catalogue. The "fix #1, fix #2, the buffer
  returns" framing saves it, and "Remember this buffer; it comes back" is the best line in that stretch.
- **3.6:** CAMM2 → LPCAMM2 → SOCAMM2, three names in three lines.
- **1.2:** four timing numbers (14, 14–16, 45–60) in four lines. They are short, so this is fine.
- **6.2:** the five "bought … paid in …" lines are a list, but a recap list that works: it is the payoff, and I could
  have said each line myself by then.

## What was boring

- Nothing for long. The slowest stretches were:
  - **3.4, the middle third** ("Reading bits out of each chip's array…" to "Much of the rest…"): three accounting
    sentences in a row, against a chart I'm trying to read. I trust it, but my eyes glaze over. At 2:10 it is the
    longest scene, and it feels it.
  - **4.4, the first half:** two energy numbers from two different studies before the point is made.
  - **2.3–2.4:** short, but the most "spec-sheet" part of the video.
- The most engaging parts: 0.1–0.2 (the hook and the job), 1.4 (the 500 against 32 GB/s die), 2.2 (the closing eye),
  3.2 (PAM3 as a compromise; the clearest explanation in the video), 4.3 "Now the opening adds up", 5.2 (a rack of SRAM
  holds less than one accelerator's HBM), and 6.1 (the two tanks).

## What I wanted to know

- **Latency across families.** It is quantified only for CXL. Is a load from HBM or GDDR faster than from DDR5 for
  the processor? 4.4 says rows open no sooner, but not what the processor sees overall.
- **Money.** The opening promises "what a server costs" and shows a price tag. The video gives wafer ratios (1.7×,
  3×) and "half a server's cost", but never a $/GB for DDR5 against HBM, even as a rough range.
- **Watts, not just pJ/bit.** What does 22 against 6.5 pJ/bit mean for a socket? About 100 W against about 30 W at
  full bandwidth? A single watts label (screen only) would make the energy act stick.
- **Why the HBM package height is fixed at 775 µm** (it fits under what?).
- **Writes.** Everything is reads. Do writes change any conclusion, for example energy or the MRDIMM gain?
- **Why servers don't simply use GDDR7 for bandwidth.** It is answered implicitly by capacity (96 GB), but a single
  line linking it back to the server would close it.
- **SPHBM4's cost.** "Stronger transceivers" is on screen only. Would it land between HBM and GDDR on energy?
- **What fills the extra CXL latency** (m14).

## The 5 takeaways I would tell a colleague

1. Every DRAM (DDR, LPDDR, GDDR, HBM) stores bits in the same one-transistor, one-capacitor cell, and rows open in
   about 15 ns everywhere. The families differ in the wires that carry the bits out, and bandwidth is simply
   data wires × rate per wire ÷ 8.
2. DDR on DIMMs shares one long bus among many chips and modules. That buys capacity (terabytes per socket) and the
   ability to swap parts, and it costs speed (every load closes the eye; two modules per channel run slower), pins and
   energy. Buffers (RCD, LRDIMM, MRDIMM) keep stretching the bus; an MRDIMM doubles bandwidth by running two ranks
   at once behind buffers.
3. GDDR gives each wire one chip and runs it very fast (28 Gb/s, PAM3), but bus width caps capacity at about 96 GB.
   LPDDR spends its short wires on energy instead: a low voltage, a zero that costs nothing, and I/O that switches
   off when idle, for roughly a third of DDR5's energy per bit. Its cost is reach and capacity, partly won back by
   CAMM modules (SOCAMM2 in servers).
4. HBM puts thousands of short wires on silicon next to the processor and stacks a dozen dies behind them: about
   8 TB/s and ~300 GB per package. It is not much more frugal than LPDDR per bit, because most of the energy is spent
   inside the stack, and it is limited by edge length, height, heat, bonding yield and density, at about 3× the wafer
   per GB.
5. Real AI machines combine tiers (SRAM, HBM, LPDDR, CXL, flash), using bandwidth where it matters and capacity where
   bytes wait. "Time to read the whole memory once" is a good single figure of merit. Because all of it comes from the
   same fabs, HBM's appetite for wafers takes supply from every other kind of memory.

## Counts

| Severity | Count |
|---|---|
| Blocking | 0 |
| Major | 0 |
| Minor | 15 |
| Nit | 9 |

## The 3 most important fixes

1. **m1 (1.3):** while the pace line is spoken, show only the 2.5 ns basis, and introduce bank groups (on screen, or
   with "+ in eight groups" in speech) before the screen uses the term. This is the one place where screen and voice
   disagree, inside the densest scene.
2. **m2 (2.1):** say once that the other ranks on the shared wires "hear it and stay silent". The channel/rank
   distinction carries 2.2, 2.3 and 2.6.
3. **m3 + m4 (3.4):** qualify the in-package bar ("a quarter of the memory behind each wire") and attach the price line
   to LPDDR ("LPDDR's price is reach and capacity"). Together these keep the longest, most important energy scene from
   being misheard.
