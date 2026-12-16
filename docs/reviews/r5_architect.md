# Round 5: memory-architect adversary (script draft 5)

Reviewer: fresh, 2026-12-16. Inputs read: `docs/script.md` (draft 5), selected rows of `docs/fact_sheet.md`,
`docs/studies/s04_energy.md`, `s03_channel.md` (head). Nothing in `docs/reviews/` was read. No web lookups were
needed; mechanism statements below marked "(needs a source)" rest on my own knowledge and must be sourced before use.

## Overall

No blocking finding. The script handles the three traps I was told to look for:

- **"Closer is better"**: 4.4 says it outright ("closeness saves the wire, not the work inside the memory") and backs
  it with the 0.3-of-3.9 pJ split. 3.4 qualifies the in-package LPDDR number with "with less memory".
- **"HBM is low latency"**: 4.4 "Nor does an HBM2 row open any sooner", plus the tRCD bars. Correct and sufficient.
- **"Same cell"**: worded "same kind of cell" throughout, with LPDDR's 18 ns tRCD shown rather than hidden.

The mechanisms I checked are right at the level stated: POD against ground termination and which level draws current
(3.4), RCD against data buffer against MRDIMM multiplexing (2.3, 2.4, 2.6), DDR5 sub-channels and the 12.5 % → 25 %
chipkill cost (2.5), clamshell (3.3), PAM3 against PAM4 eye fractions and symbol rates (3.2), 3DS single load (2.7),
HBM3 pseudo-channels and ranks of four dies (4.3), unterminated low-swing HBM I/O (4.2), tCCD cadence of 2.5 ns in
both DDR4-3200 and DDR5-6400 (1.3), refresh duty 295 ns ÷ 3.9 µs (1.1).

One sentence is wrong as worded (M1). The rest are refinements.

**What an expert would learn.** (1) The atom rule, wires × beats = fixed request size, tying DDR5 sub-channels to
HBM3 pseudo-channels; I have not seen it put this way and it is correct. (2) The data buffer's second life: capacity
in LRDIMM, bandwidth in MRDIMM. (3) HBM3E running at 7.8 Gb/s in an 8-stack accelerator against a 9.2–9.8 rating. (4)
The 200× decomposed honestly on three bases (per stack, per answering die, per die of the stack). (5) CXL latency
with the DRAM's own 32–48 ns separated out. (6) Seconds-to-read-everything as the diagonal of the capacity/bandwidth
map. (7) Processing in memory suiting batch-of-one reads.

**Where it is weakest.** Scene 3.4 and 4.4 (energy): the numbers are a model on datasheet currents set beside one
measurement of unknown scope, and parts with 20× different capacity per unit of bandwidth are compared per bit.
Second: protection (ECC, chipkill) is told for DDR5 only; for every other rung it is a silent label. Third: the job
ceiling compares rated CPU-socket bandwidth with GPU bandwidth as if equally reachable.

---------------------------------------------------------------------------------------------------------------------

## Major

### M1. Scene 3.4: "from the array to the pins" includes the output driver, where the two differ most
> "Moving a bit from the array to the pins costs about the same in both; much of the rest is idle power. [F174]"

**Wrong:** the 3.2 against 2.8 pJ/bit behind this line is the core-rail column read only (IDD4R − IDD3N on VDD /
VDD2H). "To the pins" is heard as including the pin driver, and the study's own figures for that are 3.7 pJ (DDR5,
VDDQ) against 0.4 (LPDDR5X): device read energy 6.9 against 3.2 pJ per bit (S04 cross-check). So from array to pins
DDR5 costs about twice as much, and the driver at the pins is the largest single part of the gap (I/O rail and
termination, 42 %). The fact-sheet wording of F174 ("reading the cells costs about the same") is correct; the
narration and the inset label ("array to pins, per bit (core rail)") drifted from it.

**Why it matters:** this is the one sentence that tells the viewer where "same cell" ends and "different wire"
begins, and it puts the boundary in the wrong place.

**Fix (same length):**
> "Fetching a bit from the array costs about the same in both; the rest is driving the wire, and power drawn while
> waiting."

Inset label: "inside the chip, array to output driver, per bit (core rail): DDR5 3.2, LPDDR5X 2.8 pJ"; optionally add
"output driver (I/O rail): 3.7 against 0.4 pJ [model on datasheet values]", which makes the scene's point in two bars.

---------------------------------------------------------------------------------------------------------------------

## Minor

### m1. Scene 4.4: the per-bit comparison drops the capacity qualifier that 3.4 taught
> "That is roughly a third of our DDR5 figure, and no lower than LPDDR5X. [F113]"

3.4 established that memory held per channel drives energy per bit ("with less memory, under five"). The HBM3E point
has about 0.03 GB behind each GB/s (141 GB at 4.8 TB/s); the DDR5 x8 RDIMM bar has 0.63 and the LPDDR5X module 0.83
(S04). HBM's standby is amortised over twenty times more traffic per gigabyte, so "a third of DDR5" flatters it, and
"no lower than LPDDR5X" understates the point the scene is making. The DDR5 bar is also a datasheet-maximum model and
the HBM bar a measurement (footnoted on screen, not spoken).

**Fix:** append a clause, paid for by cutting "counted like the bars before" from the previous cue:
> "That is roughly a third of our DDR5 figure and no lower than LPDDR5X, with about a twentieth of the memory behind
> each gigabyte per second."

On screen under the HBM3E bar: "GB per GB/s: HBM3E 0.03; DDR5 RDIMM 0.63; LPDDR5X module 0.83 [model]".

### m2. Scene 4.3: why one die can feed 256 wires is never said
> "Each die that answers drives two hundred and fifty-six wires to a DDR5 chip's eight: forty to fifty times the
> bandwidth while it answers. [F166]"

Act 1 told the viewer the array's pace is fixed (one batch per 2.5 ns) and that banks together could deliver more
than the pins carry. Here a die delivers 250–314 GB/s and the script credits wire count alone. An expert asks what
changed inside the die. The answer is the payoff of 1.4: with four dies per rank over 32 pseudo-channels, each die is
eight small memories side by side, each with its own banks, command decode and datapath (256 ÷ 32 wires), running in
parallel. That is also the first place the viewer could understand why 4.5 charges "wide datapaths" as area.

**Fix (replace the cue; +9 words):**
> "Each die that answers drives two hundred and fifty-six wires, as eight small memories side by side, each with its
> own banks: forty to fifty times a DDR5 chip while it answers."

The "eight per die" is arithmetic on F110 and F111 [model]; label it so.

### m3. Scenes 1.4 / 6.2: "the wire" is also a different die
> 1.4 "Each memory type that follows is a different exit, and they form a ladder."
> 6.2 "…from the same kind of cell: what you choose is the wire."

The thesis survives, but an expert will say you cannot re-wire a DDR5 die: each family is its own die design around
the same cell (bank count and datapath width, pad or bump field, receivers and equalisers, on-die ECC, TSVs). The
script half-says so in 1.3 ("only its path out of the array is faster"), 3.3 (wafer per GB) and 4.5 (density). Say it
once, early, so the wafer ratios in 3.3, 4.5 and 6.2 read as the cost of the exit and not as a contradiction of
"same cell".

**Fix, 1.4 (+7 words):**
> "Each memory type that follows is a die built around a different exit, and the exits form a ladder."

### m4. Scene 1.4: the pins are the bottleneck only if each bank has its own way out
> "One bank is slow, but a chip has many, and together, in bursts, they could deliver far more than its pins carry.
> [F26]"

In a standard die the banks share one column datapath sized to the pins: DDR5's 16 bits per pin every 2.5 ns is
exactly the pin rate. The 512 GB/s die gets its figure by giving every bank a local consumer. As worded, a careful
viewer who remembers "one batch every two and a half nanoseconds" from 1.3 sees no surplus.

**Fix (+7 words):**
> "One bank is slow, but a chip has many, and if each had its own way out, together they could deliver far more than
> its pins carry."

### m5. Scenes 3.3 / 3.5 / 2.6: the job ceiling treats rated socket bandwidth and GPU bandwidth as equally reachable
> 3.3 "…at most about twenty-five tokens per second, about level with the newest MRDIMM sockets. [F82] [F167]"

The only spoken validation (0.2) is "about eighty percent of that ceiling", from in-package machines. The script's
own server measurement reaches 58–59 % of rated (1,901 of 3,277 GB/s), and that is on screen only. "About level"
between a GPU and a CPU socket therefore overstates the socket by roughly a third on the script's own evidence.

**Fix:** keep the ceilings, drop the equivalence:
> "The largest workstation graphics card can: at most about twenty-five tokens per second, the same ceiling as the
> newest MRDIMM sockets, which in one measurement reach about six tenths of theirs."

If the budget cannot take it, cut "about level with the newest MRDIMM sockets" and let the ticks carry it.

### m6. Scene 3.6 (or the wire card): protection is a DDR5-only story
> "On the wire card: three times a server module, with module-sized capacity, and replaceable again. [F96]"

2.5 spends a scene on what whole-chip protection costs a DIMM (a quarter more chips). When LPDDR, GDDR and HBM then
take server work, the viewer is never told what they do instead: it is one silent, optional strip in 3.6 and a badge
in 4.3. For an expert this is the trade-off most conspicuously missing from "what the private wire gives up": no
spare chip on the wire to rebuild from, so protection comes out of the memory's own bits or is done inside the die.

**Fix:** make the 3.6 strip non-optional and give it one clause (needs a source for the scheme; the 768 → 720 GB
figure is sourced, the reason is tagged estimate):
> "On the wire card: three times a server module, module-sized capacity, replaceable again; its error protection
> comes out of its own bits, not extra chips."

Alternatively add a seventh card row "protection": "check chips, 25 %" / "link checksum; on-die ECC" / "1/16 of
capacity (estimate)" / "on-die ECC, reported". Unspoken is acceptable if the row is drawn.

### m7. Scene 3.4: why DDR5 idles expensively is asserted, not explained
> "And a DDR5 chip keeps its I/O powered while idle, where an idle LPDDR channel nearly switches off. [F86]"

The story rule is mechanisms, not numbers. The mechanism (needs a source; the datasheet does not itemise IDDQ3N): a
DDR5 chip keeps its clock alignment circuit (DLL) and receivers running so it can answer at a fixed latency at any
moment; LPDDR5 has no DLL and starts its data clock (WCK) only around a burst, paying a short wake-up each time. That
is also LPDDR's unstated cost: latency after idle.

**Fix (+8 words, if a source is found; LPDDR5 datasheet WCK2CK synchronisation and a DDR5 datasheet DLL section would
do):**
> "And a DDR5 chip keeps its clock circuits and receivers running while idle, to answer at once; an idle LPDDR
> channel stops its data clock and nearly switches off."

### m8. Scene 4.5: "about half the bits per area" is spoken without the node caveat
> "Density: vias and wide datapaths take area; one maker's HBM3 die held about half the bits per area of its
> standard die. [F119]"

The label says "different process nodes"; the narration attributes the whole factor to vias and datapaths. Part of
the factor may be the node. Spoken attribution should not exceed the evidence.

**Fix:**
> "Density: vias and wide datapaths take area; one maker's HBM3 die held about half the bits per area of a standard
> die of a different generation."

### m9. Scene 1.1: "about forty thousand electrons"
> "The capacitor holds about forty thousand electrons when freshly written. [F8]"

40,000 electrons is 6.4 fC, the full 6–7 fF cell at about 1 V. A cell is written to about half the supply either
side of the plate reference, so the charge that distinguishes a one from a zero's midpoint is nearer half that. The
figure is defensible as total stored charge but is at the top of what an expert would accept.

**Fix:** "The capacitor holds a few tens of thousands of electrons when freshly written." Screen: "≈ 20,000–40,000
electrons (6–7 fF cell) [analyst estimate; model]".

---------------------------------------------------------------------------------------------------------------------

## Nits

- **n1. 1.2** "A bank is one such array with its own sense amplifiers": a bank is many sub-arrays with interleaved
  sense-amplifier strips. Acceptable; "A bank is one block of such arrays with its own sense amplifiers" is exact at
  the cost of two words.
- **n2. 2.2** Loads are described only as reflections. Each load is also capacitance that slows the edge. "…and
  reflects part of the pulse back" → "…slows the edge and reflects part of the pulse back".
- **n3. 2.5** On-die ECC is presented as pure gain. The known cost (single-bit correction can turn a double error
  into a triple the module code then sees) is beyond this audience; the on-screen "not reported per read" is enough.
  No change needed; do not strengthen the claim.
- **n4. 3.4** The bars mix worst-case maxima (DDR5 IDD table) with a "typical, reference only" LPDDR5X I/O current
  (S04, S-ST04-05 note 4). Chart tag "[model on datasheet maxima]" should read "[model on datasheet values]".
- **n5. 4.4** "Our model, calibrated to that, also puts most of it inside the stack": a model calibrated to a total
  does not confirm a split (S04 says the robust part is the small hop). Suggest: "Our model of that part puts the hop
  to the processor at about a fifth; the rest stays inside the stack."
- **n6. 4.4** "A ring of graphics memory stopped at about one point eight terabytes per second": product fact, not a
  limit. "stops today at" is safer.
- **n7. 4.5** Height: the mechanism is missing in six words: the stack must sit level with the processor under one
  cold plate. "Height: a fixed package height, level with the processor under one cooler, at most seven hundred and
  seventy-five micrometres…" if words allow.
- **n8. 4.5** "one bad bond can scrap the stack": true with "can"; stacks carry spare vias and repair (the base die's
  "test and repair logic" of 4.3). An on-screen "spare TSVs repair some" would pre-empt the objection (needs a
  source).
- **n9. 5.1** The Azure untouched-memory figure motivated pooling across servers, not a one-host expander. The
  script uses it only for "idle bytes need room", which holds; do not extend it.

---------------------------------------------------------------------------------------------------------------------

## Counts

| Severity | Count |
|---|---|
| Blocking | 0 |
| Major | 1 (M1) |
| Minor | 9 (m1–m9) |
| Nit | 9 (n1–n9) |

## The three most important fixes

1. **M1 (3.4):** replace "from the array to the pins costs about the same" with "fetching a bit from the array costs
   about the same in both; the rest is driving the wire, and power drawn while waiting"; fix the inset label.
2. **m1 (4.4):** add the capacity qualifier to the HBM energy comparison ("with about a twentieth of the memory
   behind each gigabyte per second").
3. **m2 + m3 (4.3, 1.4):** say once that each family is a die built around its exit, and that an HBM die feeds 256
   wires as eight small memories side by side; this closes the loop Act 1 opened and explains the wafer cost.
