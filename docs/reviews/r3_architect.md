# Round 3: memory-architect adversary review of script draft 3

Reviewer: fresh, independent (no earlier review files read). Inputs: `docs/script.md` (draft 3), `docs/fact_sheet.md`
(rows and Conflicts), `docs/sources/ddr.md`, `gddr.md`, `hbm.md`, `docs/studies/s04_energy.md`. Web search was
unavailable; where a finding rests on my recollection it says so and names the public source that would settle it.

Overall: the draft is technically sound in most places an expert would probe first (prefetch and the constant column
cadence, POD against LVSTL, RCD / data buffer / MRDIMM, EC8 overhead, clamshell, ranks in an HBM stack, "HBM is not low
latency", "closeness saves only the last hop"). No blocking finding. Three major findings, all with small fixes.

---------------------------------------------------------------------------------------------------------------------

## Major

### M1. 3.1: a GDDR7 "pin" probably does not carry 28 Gb/s
> "With no slots, stubs or second rank on the line, a GDDR7 pin carries twenty-eight gigabits per second, against six
> point four for DDR5." (also On screen 2: "28 Gb/s per pin (GDDR7, RTX 5090)"; 4.2 On screen 4 "GDDR7 28 Gb/s")

**What is wrong.** 28 Gb/s is the rate per data bit of the 32-bit (512-bit) logical bus: 1,792 GB/s × 8 ÷ 512. It is
a per-physical-pin rate only if a GDDR7 channel has 8 data wires. My recollection (not verifiable here, and the fact
sheet Conflicts section records the same unverified point) is that each GDDR7 channel carries a burst of 256 data bits
plus CRC as 176 PAM3 symbols on 10 DQ + 1 DQE pins over 16 unit intervals. If so, a physical pin carries 1.5 bits per
symbol at about 14 GBd, roughly 21 Gb/s, and GDDR7's doubling over GDDR6 comes from PAM3 (×1.5) and more signal pins
per byte (×1.375), with the symbol rate about the same as GDDR6's. The notes' own arithmetic (gddr.md Mechanisms:
"at 36 Gb/s ... PAM3 24 GBd") assumes the 8-wire case.

**Why it matters.** The draft already withholds the symbol rate and writes the card row as "512 data bits × 28 Gb/s",
which is safe. The spoken sentence and the "per pin" label are the remaining places that assert the physical reading,
and it is the headline number of the act ("the pin runs four times faster").

**Fix (survives either answer).**
- Speech: "With no slots, stubs or second rank on the line, GDDR7 moves twenty-eight gigabits per second for every bit
  of bus width, against six point four for DDR5."
- Screen: "28 Gb/s per data bit of bus width (GDDR7, RTX 5090) against 6.4 Gb/s (DDR5-6400)".
- 3.1 Claim line: "the bus runs four times faster per bit" instead of "the pin runs four times faster".
- 3.2 can stay as written (qualitative).

**What would settle it.** Any public GDDR7 ball-out or burst description: a maker's GDDR7 datasheet or product brief
(pin list: DQ and DQE per channel), the GDDR7 interface-IP or verification-IP pages of the EDA vendors, or the press
coverage of the ISSCC GDDR7 papers (2023, 2024). If they show 8 DQ per channel, this finding is void and the 18.7 GBd
figure could return.

### M2. 1.2: the pivot of the thesis is asserted, not explained
> "Opening a row is specified at about fourteen nanoseconds in DDR4. In DDR5, whose pins run twice as fast, it is
> fourteen to sixteen."

**What is wrong.** 0.2 asks "why not make the memory chip itself faster?" and promises "The answer starts inside the
cell." 1.1 then explains leakage and refresh (a tax, not a speed limit) and 1.2 shows that tRCD did not move, without
saying why. An expert will ask for the mechanism; a newcomer is left with "it just hasn't". The notes have it
(ddr.md, "Why latency did not improve": "row activation and sensing are set by bitline RC, not by the interface"),
and 1.1 already gives the charge.

**Fix.** Replace the third narration line of 1.2 by two cues (about 12 words net):
- "Opening it connects each cell to its bitline, a wire shared by hundreds of cells and far larger than the capacitor."
- "The charge moves the bitline only slightly, and a sense amplifier needs nanoseconds to detect that, amplify it and
  write it back."
Then "Opening a row ..." reads as the consequence. Tag: [estimate] on the capacitance ratio unless a sourced bitline
figure is in the notes; no number needs to be spoken.

### M3. 4.4: "above it on the package" ranks HBM over LPDDR on a measurement of unknown scope
> "That is close to LPDDR5X on a module, and above it on the package." (Claim line: "but no less than LPDDR")

**What is wrong.** The 7.1 pJ/bit bar is anchored to 248 W of nvidia-smi "GPU memory power" whose scope is not
published (F114). 248 W over six stacks is about 41 W per stack, above the 32 W per HBM3E stack projection recorded in
the notes (F163, S-HBM-21), which suggests the reported figure includes more than the stacks. The study's own
bottom-up HBM2 result is 4.5 pJ/bit (s04 results table), equal to LPDDR5X on the package (4.6), and the bottom-up
HBM3E model missed the measurement by 21 %. So the ordering "HBM above LPDDR on package" depends on the unknown scope;
"same range, not lower" does not. An HBM designer would attack exactly this sentence.

**Fix.**
- Speech: "That is in LPDDR5X's range, not below it." (replaces the quoted cue; the "a third of a DDR5 server module"
  cue before it is robust at either scope and stays.)
- Claim line: "but not less than LPDDR" → "in the same range as LPDDR".
- Screen 3: add "scope of the reported power not published" to the gauge label (it is in Detail only now), and draw the
  HBM3E bar with its HBM2 companion from the same model (4.5) or a range marker 4.5–7.1.
- "So closeness saves only the last hop" is robust (0.3 of 3.9 published; 1.2 of 6.3 modelled) and should stay.

---------------------------------------------------------------------------------------------------------------------

## Minor

### m1. 1.3: "so the pins never wait" hides the bank-group mechanism and is too strong
> "A DDR5 chip also has thirty-two banks that take turns, so the pins never wait."

Banks taking turns hides the row time (tRC); the 2.5 ns batch cadence two lines earlier holds only between bank
groups (tCCD_S); two reads in the same group wait about twice as long (F25). "Never" is false and the bank group, a
term the project brief wants explained, is on screen only. Fix: "A DDR5 chip also has thirty-two banks in eight groups;
reads that alternate between groups follow one another without a gap."

### m2. 4.4 and the HBM wire card: "eight to sixteen dies share each set of wires"
> "Eight to sixteen dies share each set of wires, and a thousand wires fit along about a centimetre ..."; card row
> "8–12 dies share the wires"

By 1.3's definition a set of wires is a channel, and by 4.3 (four dies per rank, each die driving 256 of the 1,024
wires) each wire is shared by one die per rank: two in an 8-high stack, three in 12-high, four in 16-high. The card
row is "chips per wire" and the DDR row says "up to 4 ranks per wire"; the HBM row should use the same unit. Fix,
speech: "Eight to sixteen dies sit behind each thousand wires, and those wires fit along about a centimetre of the
processor's edge." Card: "2–3 dies per wire (one per rank); 8–12 dies per stack".

### m3. 6.2 closing: "only because it chose a different wire"
> "One of the four packages ... sends out two hundred times as much as another only because it chose a different wire."

The script itself shows the die is rebuilt to feed the wire: faster circuits around the array for graphics memory
(1.3), wide datapaths and vias that halve HBM density (4.5), 1.7× and 3× wafer per gigabyte. "Only" invites the
objection the rest of the script has already answered. Fix: drop "only" ("... because it chose a different wire, and
paid for it in silicon").

### m4. 4.5 density: the cause is attributed while the nodes differ
> "Density: vias and wide datapaths take area; one maker's HBM3 die held about half the bits per area of its DDR4 die."

F119 notes the two dies are on different nodes ("as published"). The halving then cannot be assigned to vias and
datapaths alone. Fix: "Density: vias and wide datapaths take area; one maker's HBM3 die held about half the bits per
area of a standard die of its own." and name both nodes on screen, or add "(different process nodes)" to the label.

### m5. 3.4: LPDDR's idle saving has a mechanism and a cost, neither stated
> "And a DDR5 chip keeps its I/O powered while idle, where an idle LPDDR channel nearly switches off."

The expert's version: DDR keeps its clocking and receivers running so that it can answer at once; LPDDR stops its
data clock between bursts and pays a wake-up delay, and its rows open a little slower (18 ns on the 1.2 chart). The
scene's stated price is "reach and capacity"; response time is the third. Fix: "... where an idle LPDDR channel stops
its clocks and nearly switches off, at the cost of a short wake-up." [estimate unless the lpddr notes carry the exit
timings]. If the notes have no source for the wake-up, keep the sentence and add the 18 ns reminder on screen.

### m6. 3.1 / 3.3: GDDR's energy price is asserted and never shown
> "The transceivers at both ends spend power on that speed"

GDDR is the only family with no energy figure, on the one rung whose stated cost is power. The study has
estimate-heavy bars (s04: GDDR7 device + PHY 9.7 pJ/bit, 8.6–11.0) that were left out. Either show one hatched bar in
3.4 labelled "estimate" beside LPDDR and DDR5, or say in 3.3 that no public GDDR7 energy figure exists. As it stands a
viewer cannot place GDDR on the energy chart that Act 4 leans on.

### m7. 2.7: 3DS enters with no cost
> "Only the bottom die talks to the bus, so each stack is one load, and one module can hold five hundred and twelve
> gigabytes."

Every other device leaves with its price. 3DS has the same costs the script later charges to HBM (vias, stacking
yield, price). One clause, pointing forward, is enough: "... at a price in vias and stacking that Act 4 comes back
to." No number needed.

### m8. 2.5: the sub-channel split is given one cause
> "A sixteen-beat burst on the whole module would return two cache lines at once. So DDR5 split the module's wires ..."

True and neat, but an architect would add the second gain: two independent command streams per module (two requests
in flight; ddr.md Mechanisms says so) and half the chips on each command bus. Suggest making the existing sentence
carry it: "... into two independent halves, called sub-channels, each with its own commands and each returning one
sixty-four-byte line."

### m9. 1.1 / 4.5: heat and refresh are never connected
1.1 says refresh doubles above 85 °C; 4.5 says stacked dies are hard to cool, with no consequence. The consequence is
the one already taught: hot dies in a stack refresh more often and leak more. One clause in 4.5 gives the heat line a
mechanism without a new number: "Heat: each added die is another layer between the lower dies and the cooler, and hot
cells must be refreshed more often."

### m10. Disturbance (row hammer) is absent
An expert expects one mention where cells and scaling are discussed: smaller cells are also disturbed by repeated
opening of neighbouring rows, and recent DDR5 spends time and counters on it. It fits as a label in 1.1 or 2.5 ("on-die
ECC ... more single weak bits") only if the ddr notes carry a source; otherwise list it in `final_notes.md` as a known
omission. Not needed in speech.

---------------------------------------------------------------------------------------------------------------------

## Nits

- **n1. 4.3** "thirty-two narrow channels, called pseudo-channels": by 1.3's definition (own command wires) these are
  half-channels; pairs share command wires (hbm.md Mechanisms 3). Suggest "thirty-two narrow data lanes, called
  pseudo-channels".
- **n2. 4.3** "The base die holds the interface and test and repair logic: once bonded, a stack cannot be swapped."
  The colon implies the second follows from the first. Make it two sentences or "; and once bonded".
- **n3. 3.4** "at about the same gigabytes per channel": an LPDDR channel is 16 wires and a DDR5 sub-channel 32, so the
  phrase compares unlike things for anyone who remembers 1.3. "With the same capacity behind each set of command
  wires" is exact but long; "at matched capacity" is enough in speech, with the detail on screen.
- **n4. 2.6** "like a private wire": it still crosses a DIMM connector. "Almost like a private wire" or drop the simile.
- **n5. 4.6** "where routing that many wires is easier": sourced, but the notes give a second reason (lower-voltage,
  faster logic transistors for the interface). "where the interface logic is faster and that many wires are easier to
  route" is closer to what a designer would say.
- **n6. 5.2** screen 3 compares a 2 nm SRAM block with a die-level figure for an older DRAM node; the label says so,
  and speech says "more on newer nodes". Fine; keep the (TV) and both node names on screen.
- **n7. 2.2** "Inside the receiving chip, a resistor called termination ..." then "resistors of their own, on-die
  termination": both are on-die termination. "a resistor, called on-die termination, absorbs ..." then "Chips not
  being addressed switch theirs in too" saves words.

---------------------------------------------------------------------------------------------------------------------

## What an expert would learn

- The column cadence is constant: DDR4-3200 and DDR5-6400 both hand over one prefetch batch per 2.5 ns, and GDDR6 one
  per 1 ns. Few explainers state prefetch as "the array's pace did not change".
- The 32-byte / 64-byte atom and the "bursts lengthen, channels narrow" rule, which unifies DDR5 sub-channels, GDDR6
  and GDDR7 channels, and HBM pseudo-channels in one sentence.
- DDR5's sub-channel split doubling module ECC overhead (25 % against 12.5 %), and both levels together costing about
  a third more bits.
- The data buffer's two lives: capacity (LRDIMM), then bandwidth (MRDIMM).
- HBM per die answering: 256 wires against 8, so the opening ratio is wire count even after the "dozen dies" objection.
- Where HBM's energy goes (inside the stack, 0.3 of 3.9 pJ/bit for the hop), and that HBM is neither low-latency nor
  cheaper per bit in energy than LPDDR.
- CXL's latency is controller and protocol, not the link (25 ns port round trip).
- The read-the-whole-memory-once diagonals as a single map for all families.

## Where it is weakest

1. Act 3's physical layer for GDDR7: the script is careful everywhere except the spoken "pin" (M1), and it has no
   energy number for the family whose price is power (m6).
2. The HBM energy comparison rests on one measurement of unpublished scope; the conclusion that survives is narrower
   than the sentence spoken (M3).
3. The array act states that rows did not get faster without saying why (M2); it is the hinge of "same cell".
4. The closing "only" (m3) overstates a thesis the body qualifies well.

## Counts

| Severity | Count |
|---|---|
| Blocking | 0 |
| Major | 3 |
| Minor | 10 |
| Nit | 7 |

## The three most important fixes

1. **M1:** say "twenty-eight gigabits per second for every bit of bus width" (not "a GDDR7 pin carries"), and relabel
   the screen; settle with a public GDDR7 pin list.
2. **M3:** "in LPDDR5X's range, not below it" instead of "above it on the package"; put the scope caveat on the gauge.
3. **M2:** two cues in 1.2 on why sensing takes the same nanoseconds (tiny charge, large bitline).
