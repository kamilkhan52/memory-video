# Round 1, reviewer 2: memory-architect adversary

Script: `docs/script.md` draft 1 (2026-12-15). Consulted: `docs/fact_sheet.md`, `docs/sources/*.md`,
`docs/studies/s01, s02, s04`. Web search was unavailable, so where I contradict the fact sheet from my own knowledge
of the standards I say so and mark it "verify"; those items need a public source before the fix is applied.

Overall: the thesis holds up and the script is far better than the usual survey. The array-timing table, the 32-byte
atom, the eye margins against modules per channel, the energy split inside the stack and "seconds to read everything"
are things most memory talks do not have. The weak part is Act 3 (GDDR and LPDDR signalling), where several mechanisms
are named as differentiators that are not, and the energy and latency comparisons, where scope differs between the
two sides. RAS, thermal and latency are almost absent as trade-offs.

---------------------------------------------------------------------------------------------------------------------

## Blocking

### B1. GDDR7 channel width and symbol rate rest on an inference that is probably wrong (1.3, 3.1, 3.2)
Lines: 1.3 "then four of eight"; on screen "GDDR7 4 × (8 × 32) = 32 B"; 3.1 "One thirty-two-bit GDDR7 chip", "five
hundred and twelve wires"; 3.2 "At twenty-eight gigabits per second, a PAM3 pin changes level about nineteen billion
times a second instead of twenty-eight"; on screen "28 Gb/s: NRZ 28 GBd, PAM3 18.7 GBd, PAM4 14 GBd".

What is wrong: the fact sheet (F24) says the 8-bit channel width is "inferred from 4 channels per x32 device", and F77
is pure arithmetic (28 ÷ 1.5) on that inference. From my knowledge of JESD239 (verify, I could not check it offline):
a GDDR7 channel in PAM3 mode has **10 DQ plus one DQE line, 11 PAM3 wires**, and a burst is **16 unit intervals**:
11 × 16 = 176 symbols = 264 bits = 256 data bits plus 8 others. The quoted "data rate" is an NRZ-equivalent figure for
eight logical bits: at "32 Gb/s" the symbol rate is 16 GBd, the same baud as GDDR6 at 16 Gb/s. So at "28 Gb/s" the
wire changes level 14 billion times a second, not 18.7; the chip has 44 data wires, not 32; sixteen chips have 704
data wires, not 512; and the burst is 16 symbols, not 32 beats. The bandwidth numbers (112 GB/s per chip, 1,792 GB/s)
are unaffected, because the "512-bit, 28 Gb/s" convention is how the vendor computes them.

Why it matters: this is the showcase mechanism of 3.2 and it would be drawn to scale. If my recollection is right, the
actual story is better than the script's: GDDR7 did not speed the wire up at all compared with fast GDDR6; it kept the
symbol rate and bought the gain with a third level plus about a third more wires per byte.

Fix: verify against a public GDDR7 description (controller or verification IP product pages, the ISSCC 2024 GDDR7
papers) before any scene is built. If confirmed, replace:
- 1.3: "GDDR keeps it while narrowing its channels: one channel of thirty-two bits, then two of sixteen, then four
  channels of a byte each." Brick: "GDDR7: 4 channels × 256 bits per burst (11 three-level wires × 16 symbols)".
- 3.2: "GDDR7 keeps each wire switching no faster than before, sends three levels instead of two, and adds a few
  wires per byte: eleven wires carry in sixteen symbols what eight two-level wires would need thirty-two for."
- 3.1 on screen: say "512 logical bits" or give the physical wire count.
If it cannot be verified either way, cut F77 and the per-channel wire count and keep only "3 bits per 2 symbols".

### B2. The latency sentence compares two different experiments and blames the memory (4.4)
Line: "Nor is close memory quick to answer: graphics processors wait several hundred nanoseconds for their memory,
against about a hundred and ten for a server processor's DDR5."

What is wrong: 114 ns is Intel MLC idle latency on a CPU (S-XC-11). The GPU figures are a GDDR6 timing side channel
(S-ST01-01) and a pointer-chase "global memory latency" in clocks (566–656 clocks, S-XC-13) converted at the
*maximum* clock rate. Those GPU numbers measure the GPU's address translation, cache-miss path and a memory
controller built for throughput with deep queues; they are properties of the processor, not of HBM or GDDR. S01 itself
shows the device timings are alike (HBM2 tRCD 16 ns, tRC 45 ns). An expert will say the script first proves the array
is the same speed everywhere and then implies HBM is three times slower.

Why it matters: the goal (correctly) is to break the "close means fast to answer" myth, but the evidence offered is
not about the memory, and the HBM half is a (TV) conversion.

Fix: make the claim the one the sources support. "Nor does close memory answer sooner: the row still takes about
fifteen nanoseconds to open, as in every other family. Wide wires buy bandwidth, not a quicker first byte." On screen
the tRCD bars from 1.2 return. If the GPU measurements are kept, show them in small type as "whole-GPU access time,
measured (includes the GPU's own controller)" and never beside the CPU figure as a like-for-like bar.

---------------------------------------------------------------------------------------------------------------------

## Major

### M1. The DDR-against-GDDR mechanisms named in 3.1 are not differences (3.1)
Lines: "Each pin is trained when the system starts: the processor searches for the centre of that pin's eye, in time
and in voltage, wire by wire." / "The data travel with their own forwarded clock, so clock and data see the same path."

What is wrong: DDR5 does both. DDR data have travelled with a strobe (DQS) per nibble or byte since DDR1, which is a
forwarded clock in exactly the sense used here; DDR5 trains per-bit delay and reference voltage and even trains
equaliser taps (the project's own notes list DFE, S-DDR-01). An expert hears two features presented as the reason
GDDR is fast that the previous act's memory also has. What actually differs: one load and a few centimetres of
soldered trace (already said), a higher I/O supply and stronger, hotter transceivers with equalisation at both ends,
a free-running data clock rather than a per-burst strobe, and a link that is allowed to make errors because every
burst carries a checksum and can be replayed (S-GD-06/07: "2x CRC-8", EDC; gddr.md line 364 "link CRC with replay").

Fix: replace the two sentences with "The transceivers at both ends are built to spend power on that speed: they
pre-shape each pulse and cancel the echo of the previous bit. And every burst carries a checksum, so a bit that still
arrives wrong is caught and sent again." This also defines equalisation, which 4.2 uses undefined ("no heavy
equalization").

### M2. GDDR's price is told only as capacity (3.1–3.3)
Line: 3.3 "The price is capacity."

Missing: energy and cost. GDDR6 is the most expensive link per bit in the project's own notes (7.5 pJ/bit device,
S-GD-25, against LPDDR5X about 4), GDDR7 takes about 1.7 times the wafer per gigabyte (F150, used only in 6.2), and
chips are small (2–3 GB) because the die spends area on I/O. S04 softened GDDR so there is no model number, but the
wire card has a pJ/bit row and it will be visibly empty for exactly one family.

Fix: one sentence in 3.3: "It is also the hungriest wire here per bit, and the die gives area to its transceivers, so
a gigabyte of it uses more silicon." Card: "≈ 7.5 pJ/bit (GDDR6 device, vendor via press); GDDR7: no public figure".

### M3. "Swing" is the supply rail, not the swing (3.4, 4.2, wire card)
Lines: "Its signals swing half a volt, against one point one volts for DDR5." / 4.2 "HBM3 signals swing only four
tenths of a volt." / wire card row "swing".

What is wrong: 0.5 V, 1.1 V and 0.4 V are the I/O supplies (VDDQ, VDDQL). A terminated line does not swing rail to
rail: with the script's own resistances (F85) DDR5's low level sits at about 1.1 × 34 ÷ 82, a swing near 0.6 V, and a
ground-terminated LPDDR5X line swings roughly 0.2–0.25 V. Drawing "two waveforms to scale, 1.1 V and 0.5 V" is wrong
as a picture.

Fix: say "runs its wires from a half-volt supply, against 1.1 volts for DDR5" and rename the card row "I/O supply
(V)"; or compute and show the terminated swings as `[model]` beside the rails. Same for 4.2: "from a 0.4-volt supply".

### M4. The headline energy comparison is not the capacity-fair pair the study chose (3.4)
Line: "our model puts LPDDR5X beside a processor at about five picojoules per delivered bit, and a DDR5 server module
at about twenty to thirty."

What is wrong: S04 says "DDR5 x8 against SOCAMM is the capacity-fair comparison" (21.9 against 6.5, ratio 3.4,
3.1–3.8). The narration instead pairs a 64 GB two-rank x4 RDIMM (32.5) with 4 GB of on-package LPDDR per channel
(4.6), which is seven times, and much of that gap is the background power of sixteen times more gigabytes per channel,
not the wire. The host PHY, RCD and regulator terms are all estimates (S04 caveats 2, 3). An expert will ask "at what
capacity?" before anything else. Also the number is for 100 % load only; servers spend most of their life far below
it, where S04 found the bit costs 2–5 times more and standby dominates, which is the stronger point for LPDDR.

Fix: "Counting the same things for both and holding about the same gigabytes per lane, our model puts LPDDR5X on a
module at about six and a half picojoules per delivered bit and a DDR5 server module at about twenty-two. At a tenth
of full load, both cost several times more, and standby decides." Keep the 4.6 and 32.5 bars on screen with their
capacities written under them.

### M5. MRDIMM: the ranks do not take turns, and two costs are missing (2.7)
Line: "Each rank runs at sixty-four hundred, the two take turns, and the buffers interleave their bursts onto the
channel at twelve thousand eight hundred."

What is wrong: the point of the design is that both ranks work **at the same time**; only the host side of the wire
is time-shared. The project's own note quotes "simultaneous retrieval of 128 bytes of data from both ranks"
(ddr.md line 241). "Take turns" describes an ordinary two-rank RDIMM, which is exactly what MRDIMM is not. "Cannot
run faster" two lines earlier is also too strong: the same scene cites DDR5-8000 RDIMMs.

Missing costs an expert expects: the doubling only appears when both ranks have work (the host must spread traffic
over both); the MRCD and buffers add latency; the host link is one module per channel with no upgrade path.

Fix: "Then a trick: pushing forty chips faster is hard, but a short link to a buffer on the module is easier. ...
Both ranks work at the same time, each at sixty-four hundred, and the buffers weave their data together onto the
channel at twelve thousand eight hundred." Price line: add "and the gain only when both ranks have work".

### M6. ECC scene: wrong history, missing reason for the 25 %, on-die ECC oversold (2.5)
Lines: "And it added error correction, ECC, at two levels" / "fixes a single flipped bit before the data leave the
chip" / "a quarter more DRAM goes to protection, against an eighth in DDR4."

What is wrong or missing:
1. Module ECC is decades old; DDR5 added the on-die level. "Added ECC at two levels" contradicts the scene's own last
   line about DDR4.
2. The scene gives the 25 % without the mechanism, which is the story's own theme. DDR4 corrected a failed x4 chip
   with two spare chips across a 64-bit channel (18 chips, 12.5 %). DDR5 halved the channel to 32 bits, each half
   needs its own two spare chips, so the same protection costs twice the share. The split that bought two requests in
   flight is what doubled the ECC bill: a wire choice with a cost, exactly the thesis.
3. On-die ECC exists because shrinking cells leak unevenly and single weak bits became routine; it is a yield and
   scaling measure, invisible to the host, and it cannot fix two bits in one word (it can even turn two wrong bits
   into three). Presenting it as a reliability gift is what vendors' marketing does.
4. The total is understated: 136/128 inside the die times 80/64 on the module is about 33 % more cells than data.

Fix: "Error correction, ECC, means extra check bits that let flipped bits be found and fixed. Server modules have long
carried extra chips for it; with narrow four-bit chips, a server can survive the failure of an entire chip. DDR5 adds
a second level inside each die: eight check bits per hundred and twenty-eight, fixing the single weak bits that
smaller cells produce. The cost: each half-width sub-channel needs its own two check chips, so a quarter more DRAM
goes to protection against an eighth in DDR4, about a third counting both levels."

### M7. Termination and equalisation: the mechanisms that make a shared bus work at all are missing (2.2)
Line: "At the receiver, a resistor called termination absorbs what arrives."

What is missing: on a multi-drop bus the chips that are *not* being addressed also switch in termination to damp their
own stubs (on-die termination, different values per rank and per direction); this is the main reason two modules per
channel works. And DDR5 is the first DDR whose chips cancel echoes in the receiver (DFE, S-DDR-01; ddr.md line 605),
which is how a socketed, multi-load bus reached 4,800 and beyond. The script lists ODT in its own review brief and has
the DFE note in its sources; neither is spoken.

Fix (two sentences, after the termination line): "The chips that are not being addressed switch in resistors of their
own, to damp their echoes. And from DDR5 on, each receiver subtracts the echo of the bits just before: equalisation."

### M8. Refresh "takes eight percent" is the all-bank worst case presented as the rule (1.1)
Lines: "In our simulation of one DDR5 channel, refresh took about eight percent of the bandwidth..." / "Every DRAM
family pays this tax."

What is wrong: 8 % is tRFC ÷ tREFI for all-bank refresh under a saturated read stream. DDR5 has same-bank refresh
with fine granularity so the other banks keep working, LPDDR and HBM refresh per bank, and controllers may postpone
refreshes into idle gaps. S02 could not simulate same-bank refresh ("unknown command") and its own fallback says
S-DDR-02 gives back 6–9 %. So a real DDR5 server loses far less than 8 % of bandwidth; what it cannot avoid is the
refresh *energy* and the occasional latency spike. An expert also expects the temperature rule, which matters later:
above 85 °C the interval halves, and HBM stacks beside a 700 W processor live there.

Fix: "If a controller refreshed all banks at once under a full read stream, that would cost about eight percent of
the bandwidth with sixteen-gigabit dies and eleven with thirty-two; refreshing a few banks at a time while the others
work wins most of it back. The energy cannot be won back, and above eighty-five degrees every cell must be rewritten
twice as often." Screen label: "all-bank refresh, saturated reads [sim]".

### M9. "A third of the accelerator's power" is a peak-traffic figure against a power budget (4.4)
Lines: claim "it is now a third of the accelerator's power"; narration "On one accelerator, measured memory power
averaged about two hundred and fifty of its seven hundred watts, about a third."

What is wrong: the source says "as high as 248 W on average across three real NVIDIA H200 GPUs", under a read
microbenchmark at 94 % of peak bandwidth, and 700 W is the "power budget", not a measured total (S-XC-04). "Averaged"
reads as typical operation. S04 caveat 6 adds that the figure may include regulator loss or the PHY.

Fix: "On one accelerator, reading memory at nearly full bandwidth, measured memory power reached about two hundred and
fifty watts, about a third of its seven-hundred-watt budget." Claim line: "can reach a third".

### M10. "Bounded on every side" omits heat and the cost of a part that cannot be reworked (4.5)
Lines: the four bounds (width, height, yield, density); "Yield: one bad die can scrap a whole stack".

Missing: (1) thermal. Every added die is another bond layer between the lower dies and the lid, the stack sits beside
the hottest chip in the system, and DRAM retention halves with temperature (ties back to M8); the notes have this
(hbm.md "Thermal limits of tall stacks", S-HBM-36). (2) Rework. A DIMM that fails is pulled; a stack that fails after
it is bonded to the interposer takes the processor and the other seven stacks with it, which is why the base die
carries test and repair logic (4.3 mentions the logic but not why). This is the "serviceable?" row of the wire card
at its most expensive, and the script never cashes it in.
Wording: dies are tested before stacking; the compounding loss is per *bond*, so "one bad die" should be "one bad
joint among thousands".

Fix: add "Heat: every die added is another layer between the lower dies and the cooler, beside the hottest chip in the
machine." and in 4.3 after the base-die line: "Repair matters here: once a stack is bonded beside the processor,
neither can be replaced." Yield: "one bad joint can scrap a whole stack".

### M11. Protection against errors is a trade-off the wire card does not carry
Scenes: 2.5 (DDR5 only), 3.6 (one LPDDR line), none for GDDR and HBM.

What is missing: each exit protects data differently and that is a wire consequence: DDR5 RDIMM corrects a whole
failed chip because a channel has spare chips; LPDDR has no spare chip, so the host sets capacity aside (3.6) until
LPDDR6 puts check bits in the burst; GDDR protects the link with a checksum and replay; HBM3 makes on-die symbol ECC
mandatory and reports severity per read on dedicated pins, with two ECC pins per pseudo-channel for the host
(hbm.md "ECC and RAS"). An expert will notice that reliability, the reason servers stay on DIMMs, is absent from the
score card.

Fix: add a card row "protection" (DDR5 RDIMM: survives a failed chip; LPDDR5X: capacity set aside by the host;
GDDR7: link checksum and replay, on-die ECC; HBM3E: on-die ECC, reported per read) and one sentence in 4.3: "With no
spare chip to lean on, every HBM3 die corrects its own errors and reports each one to the processor."

### M12. The hook's per-die figure holds only while that die's rank is selected, and contradicts 4.3 (0.1)
Lines: "One die inside a stack of high bandwidth memory delivers about two hundred and fifty." / "The difference is
not in the cells; it is in the wires that bring the bits out." against 4.3 "more dies add more ranks taking turns on
the same vertical wires. So height adds capacity, not bandwidth."

What is wrong: 256 GB/s is a quarter of one rank's 1,024 lines. In a 12-high stack each die is selected a third of the
time at best, so a die *delivers* about 85 GB/s on average (1 TB/s ÷ 12). The DDR5 figure has the mirror problem on a
two-rank module, and "about eight" is above the script's own arithmetic check of 6.4. The ratio survives (256 lines
against 8 at similar rates), but the sentence should say what it is. Second, the difference is not only wires: the
HBM die is a different die, with four channels' worth of banks and datapaths and half the bit density (4.5). Saying
so here costs five words and removes the expert's first objection.

Fix: "A DDR5 die in a server module can send about six gigabytes per second. One die in a stack of high bandwidth
memory can send about two hundred and fifty. ... The difference is not in the cells; it is in the wires that bring the
bits out, and in the circuits each die needs to feed them."

---------------------------------------------------------------------------------------------------------------------

## Minor

1. **2.2** "A pulse travelling down the bus passes every slot and every chip on its way." True of command wires (they
   visit every chip); a data wire passes every slot and one chip per rank. Fix: "passes every slot, and at each slot a
   chip from every rank".
2. **1.2** tRCD values are specification bins, chosen by the vendor, and the comparison picks bins (S01 notes faster
   DDR5 bins at 14.4 ns). Say "is specified at". Also the viewer never hears the full time to first data (open row
   plus column delay, about 30 ns); one clause would support the fix in B2.
3. **4.4** On screen "1.21 + 2.24 + 0.3 ≈ 3.9": the three terms sum to 3.75. Show "3.92 including ECC overhead" or
   add the fourth term. The 1.21 for opening a row is an average over GPU workloads; with a whole row used it is 0.11
   (crosscut E10). Add "for typical graphics traffic".
4. **5.1** Energy of a capacity tier quoted in pJ/bit at full load (about 100) invites a wrong comparison with the
   bandwidth tiers; most of the 30 W is the DRAM behind the controller. Quote W per GB as well, or say "because most
   of its bits sit idle". Also the DDR5 behind the controller still turns around between reads and writes; "runs both
   ways at once" is true of the link only.
5. **5.3** "has no row to open": SRAM has word lines and sense amplifiers too. What it lacks is a destructive read and
   the write-back. Fix: "its read does not disturb the bit, so nothing has to be written back, and it answers in
   about a nanosecond". "Frugal" is per access; six-transistor cells leak all the time, which matters at 128 GB.
6. **3.4** Idle comparison sets one DDR5 *chip* (datasheet maximum, active standby) against one LPDDR5X *channel*.
   State both per chip or per gigabyte. The mechanism worth one clause: DDR keeps a delay-locked loop and receivers
   running to answer at once; LPDDR has no such loop, so its clock can stop.
7. **2.7** "the DRAM cannot run faster": covered in M5; if M5's rewrite is not taken, at least "is hard to run faster".
8. **4.2** "The interposer, more than the DRAM, is what makes this possible." The vias through the dies matter as
   much, and the interposer is also a cost and supply limit of its own; "as much as" is safer.
9. **2.8** "512-gigabyte module draws sixteen watts, against forty-four for four modules": the point (fewer buffers,
   regulators and active interfaces per gigabyte) is not stated, so the number floats. Add the reason or cut.
10. **Names.** UDIMM and SODIMM are never spoken ("PC modules", "the laptop socket"), although CUDIMM and CSODIMM
    are; HBM3E is used from 0.1 without ever being distinguished from HBM3 (a vendor speed extension, no JEDEC
    document, per the fact sheet conflicts). One clause each.
11. **3.2** Possible strengthening (verify): the four-level GDDR6X restricted which level changes were allowed, so it
    carried fewer than two bits per symbol in practice. If confirmed, "three beats four" is a narrower win than the
    2.0 against 1.5 on screen suggests and the argument for PAM3 is stronger.
12. **3.5 / 3.6** LPDDR's other costs are unsaid: slower row timings (18 ns, 60 ns in 1.2's own bars), 50 % of pin
    bandwidth under scattered access in S02, and no ranks to add capacity per wire. One of them belongs beside
    "the price is reach".

## Nits

1. **1.1** "about forty thousand electrons" is the full-rail charge; the signal the sense amplifier works with is
   about half of it shared onto a much larger bitline. Fine as spoken; the on-screen label could say "stored".
2. **2.4** DDR5 load-reduced modules and their data buffer are standardised and were sampled; "mostly stopped needing
   it" is fine, but do not show "no DDR5 LRDIMM exists".
3. **4.6** HBM4 also doubles the channels to 32; "doubles the wires" alone hides that the extra bandwidth arrives as
   more independent channels. Customer-specific logic in the base die is the other reason for the logic process.
4. **1.4** "holds far more bandwidth inside": the 512 GB/s is a peak with all banks bursting; "can move" not "moves".
5. Row-hammer and refresh management are absent. Acceptable for scope, but an expert will notice in 1.1 that the
   refresh tax has grown a second term.
6. **6.2** If the price sentence survives verification, add that HBM sells on yearly contracts while the chip quoted
   is a spot price (crosscut conflicts table).

---------------------------------------------------------------------------------------------------------------------

## What an expert would learn

- The row-timing table across DDR4, DDR5, LPDDR4X, GDDR6 and HBM2 on one axis (1.2). Everyone says "the array has not
  sped up"; few have seen the numbers side by side.
- The 32-byte atom traced through GDDR5, GDDR6, GDDR7 and HBM3 (1.3) as the reason channels narrow as pins speed up.
- Measured eye margin against modules per channel, with the same wire carrying 159, 103 and 56 mV (2.2).
- "The data buffer, invented for capacity, came back for bandwidth" (2.7): a good line, and correct.
- Where an HBM bit's energy goes: mostly inside the stack, a few tenths on the interposer (4.4). This is the best
  correction of "closer is cheaper" I have seen in a general-audience piece.
- Seconds to read everything once, and the rack example where two tanks of equal size differ thirtyfold in pipe (6.1,
  6.3): a useful way to place every tier, including CXL.
- The CXL latency decomposition: the link is about 25 ns of a 100–150 ns penalty (5.1).

## Where it is weakest

1. Act 3 signalling: the GDDR7 wire count and symbol rate (B1), the mechanisms offered as GDDR's advantage (M1) and
   "swing" (M3).
2. Scope of comparisons: latency (B2), energy per bit at unequal capacity and full load only (M4), memory power at
   peak traffic (M9), refresh at the worst case (M8).
3. Trade-offs told on only two axes. The card scores bandwidth, capacity, energy and serviceability; protection (M11),
   heat (M10) and what GDDR costs besides capacity (M2) are missing, and those are the ones a practitioner chooses on.

## Counts

| Severity | Count |
|---|---|
| Blocking | 2 |
| Major | 12 |
| Minor | 12 |
| Nit | 6 |

## The three most important fixes

1. **B1:** verify the GDDR7 channel (I believe 11 three-level wires and 16 symbols per burst, 14 GBd at "28 Gb/s") and
   rewrite 1.3, 3.1 and 3.2 on the verified structure, or cut the unverified wire count and symbol rate.
2. **B2 with M9 and M4:** make each comparison like for like: latency from the device timings already shown, memory
   power "at nearly full bandwidth, of its budget", energy per bit at about equal gigabytes per lane.
3. **M1 with M7:** move equalisation and non-target termination into 2.2 where the shared bus needs them, and replace
   3.1's training and forwarded-clock sentences with what GDDR really adds: power-hungry transceivers and a checked,
   replayable link.
