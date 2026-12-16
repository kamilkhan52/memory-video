# Same cell, different wires

**Script, Phase 4, draft 3 (2026-12-15), after review round 2.** Target length about 32 minutes: 4,000–4,150
words of narration (this draft: 4,145), budgeted at about 128 words per minute including the narration pauses (`video/tts.py`: 0.6 s before
the first cue, 0.35 s between cues, 1.2 s after the last cue of each scene). Narration word count: see the table at the
end (spoken words, fact and (TV) markers removed; numbers are written as words, so the count is close to what the
voice says).

**Thesis (one sentence).** Every kind of DRAM stores its bits in the same kind of cell, in arrays whose rows open at
about the same speed; DDR, LPDDR, GDDR and HBM differ in the wires that bring the bits out, and each choice of wire buys
one thing (capacity, bandwidth, energy, the ability to swap a part) by giving up another.

**Conventions.**
- Narration: one sentence per line; each line is one audio cue and one animation beat. At most two spoken numbers per
  sentence where possible; the screen carries the rest.
- `[Fn]` after a sentence points to row Fn of `docs/fact_sheet.md`. Sentences without a marker are transitions or
  restate a fact already marked.
- `(TV)` = the fact is on the "to verify" list (`docs/story.md` §6) or rests on a snippet-level source; wording is
  chosen to survive if the value changes.
- Speech rounds numbers; the On screen note gives the exact value, its tag and the source credited as text.
- **On screen** lists the labels in the order they appear. No more than about 20 words are readable at one time: each
  label is short, and labels replace one another. **Detail** lines (derivations, test conditions, units) are for the
  storyboard and the video description; they are not drawn unless stated.
- **Terms defined before use:** die and package (0.1), DRAM and refresh (1.1), row and bank (1.2), prefetch, burst,
  atom and channel (1.3), module and DIMM (2.1), rank (2.1).
- **The ladder** (said aloud at the end of 1.4): the exits from the die, ordered from the long shared wire (DDR on
  DIMMs) through the short private wire (GDDR, LPDDR) to thousands of very short wires in one package (HBM). Act 5
  steps past both ends; 6.1 shows several rungs in one machine.
- **The wire card** (introduced aloud in 2.7, where it is first filled; at most six rows): wires × rate; chips per
  wire; distance; I/O supply (VDDQ, each value labelled as the rail it is); GB/s and GB per module, chip or stack;
  serviceable. Energy is not on the card; it has its own chart (3.4, 4.4). One spoken card line each for DDR (2.7),
  GDDR (3.3), LPDDR (3.6) and HBM (4.3).
- **The job** (measuring stick, introduced in 0.2): a 70 GB language model, read once per token; "at most N tokens per
  second" is always a ceiling, for one user at a time. The time to read **the model** once (70 GB ÷ bandwidth) is the
  floor under every token. From 2.7 on, every reading is compared with a common twelve-channel DDR5 server socket
  (about 9 tokens per second), drawn as a reference tick on each later counter; 2.7 names the newest sixteen-channel
  MRDIMM socket (about 23) once, so the comparison is fair.
- **Seconds to read the whole memory once** (capacity ÷ bandwidth; introduced in 6.1, the diagonals of the map in
  6.2): a different quantity from the time to read the model once. The two are equal only when a model fills the
  memory, and the script says so in 6.2. Always in seconds, never "times a second".
- Scene ids were renumbered after review round 2 (2.4 folded into 2.3; d2 2.5–2.8 are now 2.4–2.7); the old id is in
  brackets. Fact-sheet rows keep their numbers.

---------------------------------------------------------------------------------------------------------------------

## Act 0. Four packages, one cell (2.2 min)

### 0.1 Four packages, one kind of cell (target 0:55)
**Claim.** Four kinds of memory store a bit the same kind of way, yet one package delivers about two hundred times the
bandwidth of another; the difference is the wires, and each choice of wire costs something.

**Narration**

Here are four memory packages: from a server module, a phone, a graphics card and an AI accelerator.
Each holds one or more dies: thin pieces of silicon cut from a wafer. [F171]
Inside every die is the same kind of cell: one transistor and one tiny capacitor. [F1]
Yet one package sends out about two hundred times as many bytes per second as another.
One DDR5 chip, with eight data wires, delivers about six and a half gigabytes per second. [F3]
One stack of high bandwidth memory, about a dozen dies, can deliver about twelve hundred. [F4] [F107]
The difference is not in the cells but in the wires that bring the bits out. [F3] [F4]
And each choice of wire buys something by giving something else up.

**On screen.**
1. Four packages side by side: "server module (DDR5)", "phone (LPDDR5X)", "graphics card (GDDR7)", "AI accelerator
   (HBM3E)".
2. Each package opens to show its dies: one die in the DDR5 chip; "8–12 DRAM dies on a base die [vendor spec]" in the
   HBM3E stack. Label: "die = one piece of silicon; a package holds one or more".
3. Zoom into a die to the same 1T1C cell in all four.
4. Two bars from zero, same axis in GB/s: "one DDR5 chip: 8 wires × 6.4 Gb/s = 6.4 GB/s [model on vendor spec]" and
   "one HBM3E stack: 1,024 wires × 9.2–9.8 Gb/s = 1.18–1.25 TB/s [vendor spec; model]". The DDR5 bar is a sliver; a
   small magnifier shows it.

**Detail.** DDR5-6400, x8 chip. HBM3E: rated parts, several makers; 1,180 GB/s at 9.2 Gb/s [vendor spec], 1,229 GB/s at
9.6 Gb/s [model on vendor spec]. Source line: "Sources: Micron DDR5 datasheet; Samsung HBM3E page; SK hynix release,
2024; HBM3E announcements summarised in public references".

### 0.2 Two numbers and one job (target 1:15)
**Claim.** Two numbers matter to the user, how much fits (GB) and how fast it comes out (GB/s), and one job shows both.

**Narration**

Two numbers describe any memory.
Capacity: how many gigabytes fit.
Bandwidth: how many gigabytes per second come out.
One job makes both concrete: a language model with seventy billion parameters at one byte each, about seventy gigabytes. [F5]
To produce each new token, it reads every one of those bytes once. [F6]
So capacity decides whether it fits, and bandwidth sets a ceiling: for one user, bandwidth divided by seventy gigabytes, in tokens per second. [F6]
Measured machines with smaller models reach about eighty percent of that ceiling. [F7]
Turned around, the time to read the model once is the shortest time a token can take. [F6]
Each conversation also keeps its own working memory, the KV cache. [F162]
Serve many users at once, and one read of the model serves them all. [F162]
But each needs its own cache, so more capacity means more users. [F162]
Either way, bandwidth sets the pace: why not make the memory chip itself faster?
The answer starts inside the cell.

**On screen.**
1. A 70 GB block: "Llama 3.3 70B, 1 byte per parameter: 70.6 GB [model]", swept left to right once per token.
2. A "fits?" gauge (capacity) and a counter "tokens per second, at most".
3. Formula: "tokens/s ≤ bandwidth ÷ 70.6 GB (one user) [model]".
4. Validation strip: "measured: about 80 % of this ceiling [measured, community benchmark]".
5. Formula turned around: "time per token ≥ 70.6 GB ÷ bandwidth [model]".
6. A small second block beside the model: "KV cache: 320 KiB per token; 8,192 tokens ≈ 2.7 GB [model]".

**Detail.** Ceiling ignores compute, software and interconnect. Validation: median of the memory-bound runs, 7B models,
Apple M-series machines; all 43 runs below the ceiling. KV cache at 16-bit; weights at 8-bit. Source line: "Model
config: Meta Llama 3.3 70B; measurements: llama.cpp community benchmark, 2023".

---------------------------------------------------------------------------------------------------------------------

## Act 1. Inside the die (4.2 min)

### 1.1 A charge that leaks (target 1:00)
**Claim.** A bit is a small charge that leaks, so all DRAM must be rewritten many times a second, and that costs time.

**Narration**

Zoom into that cell.
The capacitor holds the bit as charge, about forty thousand electrons when freshly written. [F8]
That charge leaks away, so every cell must be read and rewritten before it fades: that is refresh. [F9]
It is why this memory is called DRAM: dynamic. [F9]
In DDR5, every cell is rewritten within thirty-two milliseconds, and twice as often above eighty-five degrees. [F10]
While a refresh runs, the part of the chip it covers cannot answer anything else. [F11]
Under a full read load, refreshing a whole die at once cost our simulated DDR5 memory about eight percent of its bandwidth. [F12]
With bigger dies and the longer refresh time expected for them, about eleven. [F12] (TV)
Refreshing a little at a time wins part of it back. [F156]
Every DRAM family pays this tax.

**On screen.**
1. A capacitor with electrons draining: "≈ 40,000 electrons when freshly written [analyst estimate]".
2. A refresh sweep moving down the array, topping cells up: "DDR5: all cells within 32 ms; every 16 ms above 85 °C
   [vendor spec]".
3. A bar of one DDR5 sub-channel's time, refresh share shaded: "16 Gb die: 8 % [sim]"; then "32 Gb die: 11 % [sim]".
4. Small line: "refreshing one bank per group: 6–9 % more throughput (maker's simulation) [vendor spec]".

**Detail.** 8,192 refresh commands in 32 ms, one every 3.9 µs (≤ 85 °C); 6–7 fF cell [analyst estimate]. Simulation:
all-bank refresh, saturated reads, one 32-bit sub-channel. Check by arithmetic: 295 ns ÷ 3.9 µs = 7.6 % [model on
vendor spec]; 410 ns (simulator preset) ÷ 3.9 µs = 10.5 % [model]. Source line: "Sources: Micron DDR5 datasheet and
white paper; our simulation (Ramulator 2)".

### 1.2 Opening a row (target 1:00)
**Claim.** Reading means opening a whole row, and that step has not become faster.

**Narration**

To read a bit, the chip must first open the row that holds it. [F13]
A row is a line of cells on one control wire: about eight thousand bits in a DDR5 chip. [F14]
Opening it connects each cell to its bitline, where a sense amplifier detects the tiny swing, amplifies it, and writes it back. [F15]
A bank is one such array with its own sense amplifiers, and a chip has many. [F16]
Opening a row is specified at about fourteen nanoseconds in DDR4. [F17]
In DDR5, whose pins run twice as fast, it is fourteen to sixteen. [F17]
Phone, graphics and stacked memories sit in the same range, and so does the time before a bank can open its next row. [F18] [F19]
Same kind of cell, and rows that open at about the same speed.

**On screen.**
1. A row of cells dumping charge onto bitlines; a strip of sense amplifiers lighting and restoring. "row: 1 KB (DDR5
   x4/x8) [vendor spec]".
2. Two stopwatches, DDR4 and DDR5, stopping at nearly the same place while a pin-rate dial doubles 3,200 → 6,400 MT/s
   ("MT/s = million transfers per second per wire").
3. Bars from zero, "time to open a row (tRCD)": DDR4-3200 13.75 ns; DDR5-6400 14.4 ns (fast bin) and 16.0 ns (slow
   bin); LPDDR4X 18 ns [vendor spec]; HBM2 16 ns [paper].
4. Second set, "time before a bank opens its next row (tRC)": DDR4 45.75 ns, DDR5 48 ns [model]; LPDDR4X 60 ns [vendor
   spec]; GDDR6 ≈ 45 ns, HBM2 45 ns [paper].

**Detail.** DDR4-3200 22-22-22; DDR5-6400 46-46-46 (AN) and 52-52-52 (B). No GDDR7 or HBM3/HBM4 bars (no public timing
table). Source line: "Sources: Micron DDR4, DDR5 and LPDDR4X datasheets; O'Connor et al., MICRO 2017; Lin et al.,
USENIX Security 2025 (GDDR6)".

### 1.3 Doing more at once (target 1:15)
**Claim.** Speed comes from doing more at once: many bits fetched together and sent as a burst, banks taking turns,
and a small atom that forces channels to narrow as bursts grow.

**Narration**

So the speed has to come from doing more at once.
Each read pulls many bits per pin from the array at once, a prefetch, and sends them out in a row as a burst. [F20]
DDR5's pins run twice as fast as DDR4's, so it fetches twice as many bits per pin: sixteen instead of eight. [F22]
Either way, the array hands over one batch every two and a half nanoseconds; its pace did not change. [F22]
Graphics memory does it about every nanosecond, with faster circuits around the array. [F21]
In DDR5, one burst on thirty-two wires makes sixty-four bytes, one cache line: the atom, the smallest amount a request returns. [F23]
Other memories mostly use thirty-two bytes; bigger atoms would move bytes nobody asked for. [F24]
A channel is one set of command wires and the data wires they control. [F27]
So as bursts grow longer, channels get narrower: watch for that rule. [F24]
A DDR5 chip also has thirty-two banks that take turns, so the pins never wait. [F25]

**On screen.**
1. A slow array handing a batch to a fast serializer on one pin; the burst leaving as beats.
2. "DDR4-3200: 8 bits per pin → one batch per 2.5 ns"; "DDR5-6400: 16 bits per pin → one batch per 2.5 ns [model on
   vendor spec]".
3. "GDDR6: one batch per 1 ns → 16 Gb/s per pin [vendor spec]".
4. The atom as a brick: "DDR5: 32 wires × 16 beats = 64 B [model]".
5. The same brick per family, one at a time: "LPDDR 16 × 16 = 32 B"; "GDDR6 16 × 16 = 32 B"; "GDDR7: four channels;
   32 B per access"; "HBM3: 32 × 8 = 32 B" [vendor spec; JEDEC].
6. Banks lighting in turn across groups: "DDR5 (x4/x8): 32 banks in 8 groups [vendor spec]".

**Detail.** Same bank group: wait about twice as long (tCCD_L ≈ 2 × tCCD_S) [vendor spec]. GDDR5 32 × 8 = 32 B.
GDDR7 per-channel pin count is not stated in the public JEDEC summary and is not shown. Source line: "Sources: Micron
TN-ED-03 (GDDR6), DDR4/DDR5 datasheets and DDR5 white paper; JEDEC GDDR7 and HBM3 releases".

### 1.4 The exit (target 1:00)
**Claim.** The banks of a die could deliver far more than its pins carry; each memory type is a different exit, and
the exits form a ladder.

**Narration**

One bank is slow, but a chip has dozens, and together they could deliver far more than its pins carry. [F26]
One die built to compute inside the memory shows it: about five hundred gigabytes per second inside, thirty-two at its pins. [F26]
The exit, the channel, is the bottleneck: its bandwidth is the number of data wires times the bits per second on each, divided by eight. [F27] [F28]
Each memory type that follows is a different exit, and they form a ladder.
Long wires shared by many chips; short private wires; thousands of very short wires inside one package.
Each step buys bandwidth or energy, and gives up capacity or the freedom to swap a part.
Start with the longest, most shared wires: the ones in nearly every server and PC.

**On screen.**
1. A die glowing with traffic across its banks; a thin stream leaving through the pins: "inside: 512 GB/s / at the
   pins: 32 GB/s [vendor spec]".
2. Formula: "bandwidth (GB/s) = data wires × Gb/s per wire ÷ 8".
3. The ladder as three rungs: "shared wire (DDR on DIMMs)", "private wire (GDDR, LPDDR)", "thousands of short wires
   (HBM)".

**Detail.** One GDDR6-based compute-in-memory die; both figures are peaks during bursts, all banks. Source line:
"Source: SK hynix, Hot Chips 2024".

---------------------------------------------------------------------------------------------------------------------

## Act 2. The shared wire: DDR and the DIMM (7.2 min)

### 2.1 The DIMM's bargain (target 0:55)
**Claim.** The DIMM's bargain is capacity you can add: many chips, several ranks and slots, on one set of wires.

**Narration**

The memory in most servers and PCs is DDR, on a plug-in module called a DIMM.
Its bargain is capacity you can add later.
A DDR5 module is a board about thirteen centimetres long with two hundred and eighty-eight pins. [F29]
On a server module, sixty-four data wires plus sixteen for error checking run to the chips, in two halves. [F30]
A rank is the set of chips that answer a request together: ten chips with four data wires each fill one half. [F31]
A module often carries two ranks, and a server channel can take two modules, all on the same data wires. [F32]
That is how a server reaches terabytes.
And in one large cloud, memory can be half of what a server costs. [F33]

**On screen.**
1. A motherboard with two slots on one channel. "DDR5 DIMM: 288 pins, 133 mm [press]".
2. "server module: 64 data + 16 check wires, two halves of 32 + 8 [vendor spec]".
3. Chips light as one rank answers on one half: "rank: 10 four-wire (x4) chips per half [model]".
4. A second module is plugged in; its chips join the same wires: "up to 2 modules per channel [vendor spec]".
5. Customer line: "DRAM can be 50 % of server cost (Microsoft Azure) [paper]".

**Detail.** Or 5 × x8 chips per half; 20 x4 chips per rank on the module. Source line: "Sources: JEDEC DDR6 preview
coverage (DDR5 dimensions), Rambus, ServeTheHome, AMD EPYC 9005 datasheet; Li et al., ASPLOS 2023".

### 2.2 Every load reflects (target 1:15)
**Claim.** Every chip and slot on a wire reflects part of the signal, so sharing costs speed.

**Narration**

A pulse travelling down the bus passes every slot, and at each slot a chip from every rank. [F34]
Each hangs off the line as a short branch, a stub, and reflects part of the pulse back. [F34]
Inside the receiving chip, a resistor called termination absorbs what arrives. [F35]
Chips not being addressed switch in resistors of their own, on-die termination, to damp their echoes. [F35]
And DDR5 receivers subtract what is left of the bits just before: equalisation. [F157]
An eye diagram overlays thousands of bits; its opening is the margin for telling one from zero. [F36]
On an older DDR4 server, the measured margin was about one hundred and sixty millivolts with one module per channel. [F37]
With two, it fell to about one hundred. [F37]
With three, under sixty. [F37]
Running slower buys some back: at twenty-one hundred, it recovered to about seventy. [F37]
So one current server processor is qualified at sixty-four hundred with one module per channel. [F38]
With two, fifty-two hundred. [F38]
Sharing buys capacity, and the bill is speed.

**On screen.**
1. A pulse travelling down a bus with three slots; an echo returning from each slot.
2. Resistors switching in on the idle chips; termination in the receiving chip absorbing the rest; a small equaliser
   trimming the tail. (Schematic; no numbers.)
3. An eye diagram closing in three steps with a margin ruler: "159 mV (1 module) → 103 mV (2) → 56 mV (3) [vendor white
   paper, measured]".
4. "at 2,133 MT/s with 3 modules: 70 mV [vendor white paper, measured]".
5. A rate dial stepping down: "Xeon 6 6700P: 6,400 MT/s with 1 module per channel; 5,200 with 2 [press]".
6. "DDR5-8000 RDIMM, MRDIMM-12800: 1 module per channel only [vendor spec]".

**Detail.** DDR4-2400, 32 GB 2Rx4 RDIMM, read eye. Select 6700P models were announced for 8,000 MT/s at one module per
channel in July 2026 [press]. Source line: "Sources: IDT and Micron, DDR4 LRDIMM white paper, 2016; Micron DDR5
datasheet; ServeTheHome 2026; Intel Xeon 6 specifications; AMD EPYC 9006 white paper".

### 2.3 One chip listens for the module (target 0:55) [absorbs d2 2.4]
**Claim.** The first fix buffers the command wires: one chip listens for the whole module; PC modules buffer only the
clock.

**Narration**

The first fix starts with the command wires.
On a module with twenty or forty chips, each command, address and clock wire must reach many chips. [F40]
A registering clock driver, the RCD, takes those wires from the processor, re-times them and drives them out again. [F41]
The processor now sees one load per module instead of tens. [F41]
That is a registered module, an RDIMM.
In exchange it adds one more chip, about a clock of delay, and a new RCD design for every speed step. [F42]
PC modules have no RCD, so at higher speeds the clock is the first to need help. [F53]
From about sixty-four hundred, they add a driver for the clock alone, the CKD. [F54]

**On screen.**
1. Command wires fanning out to 20 chips, then collapsing into one RCD in the middle of the module; the data wires stay
   direct from edge to chips.
2. "host sees 1 command load per module, not 10–40 chip inputs [vendor spec; count = model]".
3. "RCD generations: 4,800 … 9,600 MT/s [vendor spec]"; "delay: about one clock [estimate]".
4. A PC module: a clock wire fanning to eight chips, its edges sagging; one small driver restores them. "CUDIMM
   (desktop), CSODIMM (laptop): clock driver at 6,400 MT/s and above [vendor spec]".

**Detail.** RCD steps 4,800, 5,600, 6,400, 7,200, 8,000, 9,600 MT/s. UDIMM (desktop) and SODIMM (laptop) have no RCD.
The CKD manages clock jitter and timing (Rambus). Source line: "Sources: Rambus RCD and client clock driver pages; IDT
and Micron 2016".

### 2.4 Buffer the data too (target 0:40) [d2 2.5]
**Claim.** The second fix buffers the data wires too, for capacity, and DDR5 servers mostly stopped needing it.

**Narration**

The data wires are still direct, so every rank and module loads them. [F43]
A load-reduced module, the LRDIMM, buffers them too, so the bus sees one buffer instead of several ranks. [F44]
With three DDR4 modules per channel, it ran at twenty-four hundred instead of twenty-one hundred, at a cost in delay, power and price. [F45] [F44]
DDR5 servers mostly stopped needing it: the third slot went away, and capacity came from bigger dies and from stacked dies, coming shortly. [F46]
Remember this buffer; it comes back.

**On screen.**
1. Nine small buffers appear along the module edge; three loaded slots run again.
2. "3 modules per channel: RDIMM 2,133, LRDIMM 2,400 MT/s [vendor white paper, measured]".
3. The slots thin out to one: "AMD EPYC 9004 supported list: RDIMM, 3DS RDIMM [press]".

**Detail.** Read eye at 2,400 MT/s with three modules: 56 → 84 mV [vendor white paper, measured]. Source line:
"Sources: IDT and Micron 2016; ServeTheHome 2023".

### 2.5 DDR5 rebuilds the module around the atom (target 0:55) [d2 2.6]
**Claim.** DDR5 split the module into two half-width sub-channels to keep the 64-byte atom; the split doubled the cost
of module error correction, and a second level of ECC moved inside every die.

**Narration**

DDR5 then rebuilt the module around the atom.
A sixteen-beat burst on the whole module would return two cache lines at once. [F47]
So DDR5 split the module's wires into two independent halves, called sub-channels, each returning one sixty-four-byte line. [F47]
The split cost something in error correction, ECC: extra check bits that find and fix flipped bits. [F49]
Server modules have long carried extra chips for it. [F51]
Each four-wire chip holds only four bits of a word, so the check bits can rebuild a whole failed chip. [F51]
But each half now needs its own check bits: a quarter more chips instead of an eighth. [F52]
Inside each die, DDR5 added a second level of ECC, because smaller cells produce more single weak bits. [F50]

**On screen.**
1. The 64-wire bus splits into two 32-wire halves, each answering one 64 B request.
2. A whole x4 chip goes dark and its data are rebuilt from the others: "single-device correction on DDR5 RDIMM [vendor
   spec]".
3. Each half gains its own 8 check wires. Bars from zero, "check chips per data chip": "DDR4 8/64 = 12.5 %; DDR5 8/32 =
   25 % [model]".
4. One bit flips inside a die and is fixed there: "on-die ECC: 8 check bits per 128; not reported per read [vendor
   spec]".
5. "both levels: about a third more bits than data [model]".

**Detail.** Single-device correction needs x4 chips [estimate]. Both levels: 136/128 × 80/64 = 1.33 [model]. On-die ECC
is single-bit correction; DDR5 error-check-and-scrub reports counts, not each correction. Source line: "Sources:
Micron DDR5 white paper; Rambus; ServeTheHome; AMD EPYC 9006 white paper".

### 2.6 The buffer returns (target 1:25) [d2 2.7]
**Claim.** Core counts outran the bus; the answer was more channels, and then two ranks working at once behind buffers
that are the only load on a fast channel.

**Narration**

In servers, bandwidth per core fell, in one maker's table, from about five gigabytes per second to about three. [F56]
The first answer was more channels: sixteen per socket in the newest servers. [F57]
Then a trick: run the DRAM chips at a speed they meet comfortably, and only the channel to the module's buffers at twice that speed. [F58]
A multiplexed-rank module, the MRDIMM, puts two ranks behind a multiplexing RCD and ten data buffers. [F59]
The buffers are the only load on that channel, so it can run fast, like a private wire. [F58]
Both ranks work at the same time, each at sixty-four hundred. [F60]
The buffers weave their data together at twelve thousand eight hundred: about a hundred gigabytes per second, twice a standard module. [F60]
One two-socket server measured about nineteen hundred gigabytes per second with them. [F61]
With standard modules at eight thousand, the fastest it supports: twelve hundred. [F61]
The data buffer, invented for capacity, came back for bandwidth.
In exchange: ten more chips, a little delay, more power and price, and one module per channel. [F62]
The full gain needs both ranks busy. [F62]

**On screen.**
1. Bars from zero, "GB/s per core (one maker's table)": 2017 5.3; 2019 3.2; 2022 4.8; 2024 3.2; 2026 4.0 (RDIMM) and
   6.4 (MRDIMM) [vendor spec]. The bars grow one by one.
2. Channel count 12 → 16.
3. Two ranks fetch at the same time; ten small buffers interleave their data onto a channel running twice as fast:
   "2 ranks × 6,400 MT/s → 12,800 MT/s to the processor [vendor spec]".
4. "102.4 GB/s per channel, against 51.2 [vendor spec]".
5. Measured bars: "STREAM, 2 sockets: 1,201 GB/s (DDR5-8000 RDIMM) → 1,901 GB/s (MRDIMM-12800) [press, measured]".

**Detail.** 2017: 32 cores, 8 × DDR4-2666; 2024: 192 cores, 12 × DDR5-6400; 2026: 256 cores, 16 channels. 1 MRCD + 10
MDB per module [vendor spec]. Source line: "Sources: AMD EPYC 9006 white papers; Rambus; Tom's Hardware 2024;
StorageReview, November 2026".

### 2.7 Capacity behind one load, and the score (target 1:10) [d2 2.8]
**Claim.** The largest modules stack dies behind one load; the shared wire's score is capacity and serviceability, its
price pins and energy, and its job reading becomes the yardstick.

**Narration**

The largest modules get their capacity by stacking dies behind a single load.
In a stacked package, called 3DS, the dies are joined by through-silicon vias, or TSVs: copper columns through each thinned die. [F63]
Only the bottom die talks to the bus, so each stack is one load, and one module can hold five hundred and twelve gigabytes. [F63] [F64]
Now keep score on a card, one per family.
For a DDR5 server module: about fifty gigabytes per second, tens to hundreds of gigabytes, and replaceable. [F66]
Our yardstick is a common server socket, twelve channels of DDR5. [F66]
It delivers about six hundred gigabytes per second: at most about nine tokens per second on our job. [F66]
The newest sockets, with sixteen channels of MRDIMMs, would allow about twenty-three. [F167]
The shared wire's price is pins, over a hundred and sixty per channel, and energy, which the next act measures. [F65]

**On screen.**
1. Dies stacking inside one package; TSVs light; the bus sees one load. "512 GB 3DS RDIMM: introduced 2021; a second
   maker announced one, September 2026 [press]".
2. The wire card slides in and fills for DDR5 RDIMM, row by row: "64 + 16 wires × 6.4 Gb/s"; "up to 4 ranks per wire";
   "board traces + connector"; "I/O supply (VDDQ) 1.1 V"; "51.2 GB/s; 16–256 GB per module (512 with stacks)";
   "serviceable: yes" [vendor spec; model].
3. Job counter: "12 × DDR5-6400: 614 GB/s → at most 8.7 tokens/s; fits [model]"; the 8.7 becomes a reference tick drawn
   on every later counter.
4. A second, lighter tick: "16 × MRDIMM-12800: 1,638 GB/s → at most 23 tokens/s [model]".
5. "> 160 processor pins per DDR channel [paper]".

**Detail.** 1 module per channel at the full rate (2 per channel at a lower rate); more ranks with stacks. 0.8 GB/s per
data pin at 6,400 MT/s [model]. Second maker's 512 GB module: volume planned 2H 2027 [press]. Source line: "Sources:
Tom's Hardware and StorageReview, September 2026; AMD EPYC 9005 datasheet and 9006 white paper; Cho et al., 2023".

---------------------------------------------------------------------------------------------------------------------

## Act 3. The private wire: GDDR and LPDDR (6.2 min)

### 3.1 One chip per wire (target 1:00)
**Claim.** Give every wire exactly one chip, solder it beside the processor, spend power on the transceivers, and the
pin runs four times faster.

**Narration**

Now remove the sharing.
Give every data wire exactly one chip, solder it next to the processor, and remove the connector. [F67]
That is graphics memory, GDDR.
With no slots, stubs or second rank on the line, a GDDR7 pin carries twenty-eight gigabits per second, against six point four for DDR5. [F68]
The transceivers at both ends spend power on that speed: they pre-shape each pulse and cancel the echo of the bits before. [F158]
And each burst can carry a checksum, so a bit that still arrives wrong is sent again. [F159]
One thirty-two-bit chip at that rate delivers a hundred and twelve gigabytes per second. [F71]
A large graphics processor rings itself with sixteen of them, a bus five hundred and twelve bits wide. [F72]
Together: about eighteen hundred gigabytes per second. [F72]

**On screen.**
1. The DIMM bus dissolves; sixteen chips ring a processor, each on its own short traces; the eye opens wide.
2. "28 Gb/s per pin (GDDR7, RTX 5090) against 6.4 Gb/s (DDR5-6400) [vendor spec]".
3. "equalisation at both ends [vendor spec]"; "checksum and replay on each burst [vendor spec]".
4. "one 32-bit chip: 32 × 28 ÷ 8 = 112 GB/s [model]".
5. "512-bit bus → 1,792 GB/s [vendor spec]" beside "server socket 614 GB/s".

**Detail.** GDDR6: TX equalisation and 1-tap DFE; 2 × CRC-8 per burst (a mode option). GDDR7: error detection and replay
(EDR). Source line: "Sources: NVIDIA RTX Blackwell whitepaper; Micron TN-ED-03; JEDEC GDDR7 release".

### 3.2 Three levels (target 1:05)
**Claim.** Past a certain rate two levels need very short symbols; four levels shrink the eye too much; three is the
compromise.

**Narration**

Ordinary signalling, called NRZ, uses two levels: one bit per symbol. [F73]
At GDDR7's rates its symbols would be very short, and faster symbols mean more loss on the wire and faster circuits. [F160]
Four levels, called PAM4, carry two bits per symbol and halve the symbol rate; a proprietary GDDR6X used them from 2020. [F74]
But with the same total swing, four levels leave each decision only a third of it. [F75]
GDDR7, a JEDEC standard since 2024, chose three levels: PAM3, three bits in every two symbols. [F76]
Each decision gets half the swing instead of a third. [F75]
The price: fewer bits per symbol than PAM4, so it switches somewhat faster than PAM4, though far slower than two levels would. [F75]
Once the symbol rate is down, noise and reflections on a board hurt more than the remaining loss, so the taller eye won. [F78]

**On screen.**
1. One wire, three waveforms stacked: two, three and four levels.
2. Eye heights drawn to scale against the same swing: "NRZ 1, PAM3 ½, PAM4 ⅓ [model]".
3. Bits per symbol: "NRZ 1, PAM3 1.5, PAM4 2 [model]".
4. "GDDR7, JESD239, March 2024: PAM3, 3 bits per 2 symbols [JEDEC via press]".
5. "GDDR6X (one maker, not a JEDEC standard, 2020): PAM4 [vendor spec]".

**Detail.** No symbol rate is shown for GDDR7: the public JEDEC summary does not give its pin list or burst structure.
JEDEC's release gives the signal-to-noise reason for PAM3. Source line: "Sources: JEDEC GDDR7 release; NVIDIA RTX
Blackwell whitepaper; Hollis et al., Signal Integrity Journal 2019".

### 3.3 The price is capacity, and silicon (target 1:00)
**Claim.** The price is capacity: one chip per wire means the bus width caps how much memory there can be; speed also
costs silicon.

**Narration**

The private wire's price is capacity.
One chip per wire means the width of the bus caps the number of chips. [F79]
Clamshell mode stretches the cap: two chips, front and back of the board, share a channel's commands and take half its data wires each. [F80]
Capacity doubles; bandwidth does not. [F80]
With today's largest chips, a five-hundred-and-twelve-bit bus tops out at ninety-six gigabytes. [F81]
On our job, a thirty-two-gigabyte card cannot hold the model at all. [F82]
The largest workstation card can: at most about twenty-five tokens per second, nearly three times the server socket. [F82]
On the card: a hundred and twelve gigabytes per second and a few gigabytes per chip, soldered. [F71] [F81]
Speed also costs silicon: a gigabyte of GDDR7 reportedly takes about one point seven times the wafer of standard DRAM. [F150]

**On screen.**
1. The board flips to show chips on the back; a capacity bar stops at 96 GB.
2. "capacity = 16 × 2 (clamshell) × 3 GB = 96 GB [model]".
3. The 70 GB block fails to fit in a 32 GB card, fits in a 96 GB card: "RTX PRO 6000: 96 GB, 1,792 GB/s [vendor spec]".
4. Job counter "at most 25 tokens/s [model]" beside the server-socket tick at 8.7.
5. The wire card fills for GDDR7: "512 data bits × 28 Gb/s"; "1 chip per wire"; "a few cm of board trace"; "I/O supply
   1.2 V (one maker's first parts) [press]"; "112 GB/s; 2–3 GB per chip"; "serviceable: no" [vendor spec; model].
6. A wafer strip: "wafer per GB against standard DRAM: GDDR7 ≈ 1.7× [analyst estimate via press]".

**Detail.** Capacity = (bus bits ÷ 32) × 2 × chip size; 512-bit bus. Distance [estimate]. GDDR6 I/O supply 1.35 V
[vendor spec]. Source line: "Sources: Micron TN-ED-03 (clamshell); NVIDIA RTX Blackwell PRO whitepaper; TrendForce via
press".

### 3.4 LPDDR spends the wire on energy (target 1:20)
**Claim.** LPDDR takes short, soldered wires and spends them on energy: a low I/O voltage, a zero that costs nothing,
and I/O that switches off when idle; the price is reach and capacity.

**Narration**

Phone memory, LPDDR, also runs short, soldered wires, one package per channel, but spends them on energy rather than top speed. [F83]
Its I/O runs on half a volt, against one point one for DDR5. [F83]
Its lines are terminated to ground, so a zero draws no current; DDR5 terminates to the supply, where the zero is the costly level. [F84]
And a DDR5 chip keeps its I/O powered while idle, where an idle LPDDR channel nearly switches off. [F86]
Count energy the same way, in picojoules per bit, at about the same gigabytes per channel. [F88]
Our model gives LPDDR5X on a module about six and a half. [F88]
A DDR5 server module: about twenty-two, more than half of it spent on the wire, the register chip and the processor's end of the link. [F88]
At a tenth of full load the gap widens, because idle power is paid every second. [F88]
The price is reach and capacity: a wire specified for a short, clean path to one package, not for long traces or slots. [F168] [F93]

**On screen.**
1. Two I/O supply rails to scale: "VDDQ 1.1 V (DDR5) / 0.5 V (LPDDR5X) [vendor spec]".
2. Current arrows flowing only on the costly level: "DDR5: a 0 draws current"; "LPDDR5X: a 1 draws current, at a
   lower voltage".
3. Idle strip: "I/O rail when idle: 80 mW per DDR5 chip; 0.3 mW per LPDDR5X channel [model on vendor spec]".
4. Energy bars from zero, "pJ per delivered bit, reads, full load [model]": DDR5 RDIMM x8 21.9; LPDDR5X module 6.5.
5. Then added: DDR5 RDIMM x4 32.5; LPDDR5X on package 4.6. Wire-related share shaded: 12.2 of 21.9; 1.4 of 4.6.
6. Second chart, the same bars at 10 % load: "×5 (DDR5 RDIMM), ×4 (LPDDR5X module), ×2 (on package) [model]".

**Detail.** Scope: DRAM + module chips + host PHY + regulators; datasheet currents plus estimated host PHY, RCD and
regulator. Capacities: DDR5 RDIMM x8 32 GB, x4 64 GB; LPDDR5X module 16 GB per channel, on package 4 GB per channel.
Termination power while the costly level is driven: 1.1² V² ÷ 82 Ω = 14.8 mW per wire (DDR5); 0.5² V² ÷ 88 Ω = 2.8 mW
(LPDDR5X) [model on datasheet values]. Idle: datasheet maxima. Source line: "Sources: Micron DDR5 and LPDDR5X
datasheets; our energy model (DRAMPower equations)".

### 3.5 Many private channels (target 0:45)
**Claim.** With enough private channels around the processor, phone memory reaches graphics-card bandwidth, and the
capacity is fixed when the board is built.

**Narration**

With enough private channels around a processor, phone memory reaches a mid-range graphics card's bandwidth. [F89]
A laptop processor with its memory in the same package reaches about five hundred and fifty gigabytes per second. [F90]
A server processor with LPDDR soldered beside it reaches about five hundred, in about sixteen watts for the memory. [F91]
On our job, that laptop holds the model and reaches at most about eight tokens per second: nearly the whole server socket's nine. [F92]
The price: capacity fixed the day the board is built, and pins along the processor's edge for every channel. [F93]

**On screen.**
1. Memory packages slide onto the processor package; channel count ticks upward; no socket anywhere.
2. "laptop processor, memory in the package: up to 546 GB/s, up to 128 GB [vendor spec]".
3. "server CPU, LPDDR5X soldered beside it: 'up to 500 GB/s in only about 16 W' [vendor spec]".
4. Reference tick "mid-range graphics card: 448–672 GB/s [vendor spec]".
5. Job counter: "546 GB/s → at most 7.7 tokens/s; fits [model]" beside the server-socket tick at 8.7.

**Detail.** Laptop: 16-core M4 Max (the 14-core version 410 GB/s); LPDDR5X and in-package placement as reported by the
press. Server CPU: 512 GB/s at 120 or 240 GB (tuning guide). Source line: "Sources: Apple newsroom 2024 and MacBook Pro
tech specs; NVIDIA Grace tuning guide; NVIDIA GeForce specifications; Sony PS5 specifications".

### 3.6 A connector after all (target 1:00)
**Claim.** A short, clean wire had no room for a connector; a flat compression connector gave LPDDR a module, first for
laptops, then for servers, and servers set capacity aside for error correction.

**Narration**

That short, clean path left no room for a connector, so LPDDR was soldered down. [F168]
A flat module changed that: CAMM2, a JEDEC standard since 2023, is pressed onto pads, with no edge-card stubs. [F55]
Its LPDDR version, LPCAMM2, brought LPDDR5X to laptop modules. [F94]
For servers, SOCAMM2 runs up to nine point six gigabits per pin: about a hundred and fifty gigabytes per second per module. [F95] [F96]
Servers also need error correction: one server sets capacity aside for it, and LPDDR6 makes room inside every burst. [F97] [F98]
On the card: tens to hundreds of gigabytes per module, replaceable only on such a module. [F96]
Shared wires bought capacity; private wires bought speed or thrift.
Both still cross a circuit board, and a board can carry only so many wires.

**On screen.**
1. A SODIMM socket morphs into a flat pad array with a module screwed down on top: "CAMM2, JESD318, December 2023
   [JEDEC]".
2. A laptop module: "LPCAMM2: 128-bit LPDDR5X, 4 packages [vendor spec]".
3. A longer module beside a server processor: "SOCAMM2: up to 9.6 Gb/s per pin; 153.6 GB/s per module [JEDEC via
   press; vendor spec]".
4. One sixteenth of a capacity bar shaded "set aside": "768 GB raw, 720 GB usable [vendor spec]".
5. A burst drawn as 12 lanes × 24 beats = 288 bits, 32 of them shaded: "LPDDR6: 32 of 288 bits for check bits and
   other metadata [press]".
6. The wire card fills for LPDDR5X: "x16 channels × 8.5–9.6 Gb/s"; "1 package per channel"; "mm to a few cm"; "I/O
   supply (VDDQ) 0.5 V"; "SOCAMM2: 153.6 GB/s, 48–256 GB per module"; "serviceable: on a module only" [vendor spec;
   distance = estimate].

**Detail.** CAMM2: one or two channels per module. SOCAMM2: 9.6 Gb/s "where platform signal integrity allows"; JESD328
nearing completion, October 2025 [JEDEC via press]. LPDDR6: JESD209-6, July 2025; the 32 bits carry mask, ECC and EDC.
On package: 4 GB per x16 channel. Source line: "Sources: JEDEC releases (reprinted); Micron LPCAMM2 brief and SOCAMM2
release; Samsung SOCAMM2 page; NVIDIA Vera tuning guide; Keysight via Power Systems Design".

---------------------------------------------------------------------------------------------------------------------

## Act 4. Thousands of short wires: HBM (6.7 min)

### 4.1 Wide and slow (target 0:45)
**Claim.** The other way to get bandwidth is many slow wires; it saw little use in phones, then succeeded beside a
graphics processor.

**Narration**

There is a third way to get bandwidth: many slow wires.
Phones tried it first: Wide I/O, a JEDEC standard from 2011, stacked a DRAM die on the processor. [F170]
It saw little use; the vias through silicon were then estimated at forty percent or more of a stacked device's cost. [F170] [F100]
The idea took hold beside large graphics processors, where bandwidth mattered more than cost. [F101]
The first high bandwidth memory, HBM, from 2013, used a thousand and twenty-four wires at one gigabit per second each. [F101]
Wide I/O 2 for phones followed in 2014 and found no volume market. [F99]

**On screen.**
1. A DRAM die stacked on a phone processor: "Wide I/O, JESD229, 2011: used in one handheld console [press]".
2. "TSVs ≥ 40 % of device cost (2012) [press]". The stack greys out.
3. The idea moves beside a large die; a wall of 1,024 thin wires: "HBM, JESD235, 2013: 1,024 × 1 Gb/s = 128 GB/s per
   stack [JEDEC via secondary source]".
4. Small, after it: "Wide I/O 2, JESD229-2, 2014: up to 68 GB/s per die; no volume product [JEDEC via press]".

**Detail.** First HBM product 2015. Wide I/O 2: ≈ 512 data wires [estimate, from 68 GB/s ÷ 1,066 Mb/s]. Source line:
"Sources: heise online 2025; Semiconductor Engineering 2012; eeNews Europe 2014; Wikipedia summary of JESD235".

### 4.2 Silicon under both (target 1:00)
**Claim.** A thousand wires fit only on silicon and only over millimetres, which is also why they are cheap to drive.

**Narration**

A thousand wires per stack cannot cross a circuit board, so processor and stack sit side by side on silicon. [F102] [F103]
Either a whole slab under both, called an interposer, or, in today's largest accelerators, small silicon bridges under the wires between them. [F103]
Either way the wires are made like a chip's top layers, far finer than a board's, and only millimetres long. [F103] (TV)
A wire that short needs no termination and no heavy equalisation, so HBM3 signals at only four tenths of a volt. [F104]
HBM3E, the faster version of HBM3, is rated near ten gigabits per second per pin; a current accelerator runs it below eight. [F4] [F106]
Far slower than GDDR7, but there are a thousand pins per stack, and eight stacks in one package. [F106]

**On screen.**
1. Cross-section: processor and stack on a full silicon interposer; then the same pair on an organic package with a
   small silicon bridge under the gap. Label: "silicon under the wires: interposer or bridge".
2. "8-stack accelerator: silicon bridges in the package [press]". Zoom to the wires beside one board trace (schematic,
   not to scale): "thousands of wires, far more than a circuit board can carry [vendor]".
3. "HBM3: low-swing 0.4 V signalling [JEDEC]".
4. "HBM3E: rated 9.2–9.8 Gb/s per pin; in an 8-stack accelerator 1 TB/s ÷ 1,024 = 7.8 Gb/s [vendor spec; model]";
   beside "GDDR7 28 Gb/s [vendor spec]".

**Detail.** Microbumps tens of µm apart [press]. The 8-stack accelerator (B300) and a second (MI455X) are on CoWoS-L,
silicon bridges in an organic interposer [press]. HBM3E is a vendor speed extension of HBM3 (JESD238) [JEDEC; press].
Source line: "Sources: Rambus; Semiconductor Engineering 2026; JEDEC HBM3 release; TechInsights B300 teardown;
NVIDIA Blackwell Ultra blog".

### 4.3 The stack (target 1:30)
**Claim.** A stack is memory dies on a base die joined by vertical vias; adding dies adds capacity, not bandwidth; the
two hundred times of the opening is the wire count.

**Narration**

An HBM stack is a pile of thinned memory dies on a base die, joined by thousands of TSVs. [F107] [F108]
The base die holds the interface and test and repair logic: once bonded, a stack cannot be swapped. [F109] [F161]
In HBM3, the wires form thirty-two narrow channels, called pseudo-channels, each returning a thirty-two-byte atom: the narrowing rule again. [F110]
In one maker's stacks, four dies form a rank, and more dies add ranks that take turns on the same wires. [F111]
So height adds capacity, not bandwidth.
One accelerator's eight-high stacks held a hundred and ninety-two gigabytes. [F112]
Its successor's twelve-high stacks hold two hundred and eighty-eight, at the same bandwidth. [F112] (TV)
On the card: about a terabyte per second and up to thirty-six gigabytes per stack, bonded for good. [F106] [F112]
Now the opening adds up.
One DDR5 chip has eight data wires; one stack has a thousand and twenty-four. [F3] [F4]
Each is at most one and a half times as fast. [F4]
Even per die answering at a time, it is two hundred and fifty-six wires against eight: about fifty times. [F166]
On our job, that accelerator reaches at most about a hundred and thirteen tokens per second, thirteen times the server socket. [F124]

**On screen.**
1. Dies descend onto a base die; TSV columns light: "> 20,000 TSVs in one HBM4 part [press]".
2. A badge on the base die: "HBM3: on-die ECC with real-time error reporting [JEDEC]".
3. The 1,024 wires split into 32 pseudo-channels of 32 bits: "32 bits × 8 beats = 32 B [JEDEC; vendor spec]".
4. Four dies light as one rank: "4 dies per rank (one maker's HBM3/3E) [press]". Four more dies are added: the
   capacity bar grows, the bandwidth bar does not.
5. "8 stacks of 8-high: 192 GB, 8 TB/s; 8 stacks of 12-high: 288 GB, 8 TB/s [vendor spec]".
6. The wire card fills for HBM3E: "1,024 × 7.8–9.8 Gb/s"; "8–12 dies share the wires"; "a few mm on silicon"; "I/O
   supply 1.1 V (0.4 V swing)"; "1.0–1.25 TB/s; 24–36 GB per stack"; "serviceable: no" [vendor spec; model; distance =
   estimate].
7. The two bars of scene 0.1 return with their wires: "8 wires × 6.4 Gb/s" against "1,024 wires × 9.2–9.8 Gb/s".
8. Per die answering: "8 wires against 256 per die: ≈ 50× [model]".
9. Job counter: "8 TB/s, 288 GB → at most 113 tokens/s [model]" beside the server-socket tick at 8.7.

**Detail.** HBM4 part: 12.8 × 11 mm, 775 µm tall. HBM3: 16 channels, 32 pseudo-channels; two error-severity signals per
pseudo-channel [vendor spec]. Second accelerator: 4.8 TB/s, 141 GB → at most 68 tokens/s [model]. Per die: 256 wires ×
9.2–9.8 Gb/s ÷ 8 = 294–314 GB/s against 6.4 GB/s = 46–49× [model]. Source line: "Sources: ServeTheHome on SK hynix at
Hot Chips 2026; JEDEC HBM3 release; Synopsys HBM3 bulletin; NVIDIA Blackwell Ultra blog".

### 4.4 Where the energy goes, and why HBM (target 1:30)
**Claim.** Most of HBM's energy is spent inside the stack, so closeness saves only the last hop; HBM costs about a third
of a DDR5 module's energy per bit but no less than LPDDR; it is chosen because it alone puts terabytes per second and
hundreds of gigabytes beside one processor.

**Narration**

A published design study of HBM2, by a GPU maker, puts a bit at a little under four picojoules. [F105]
Most of that opens the row and carries the bit through the stack; only three tenths take it to the processor. [F105]
One HBM3E accelerator reports its memory power during a read-heavy test: about two hundred and fifty watts, a third of its power limit. [F114]
Our model, calibrated to that measurement, puts most of the energy inside the stack, as in the older design. [F113]
Counted like the bars before, that is about seven picojoules per bit: a third of a DDR5 server module. [F113]
That is close to LPDDR5X on a module, and above it on the package. [F113]
Nor does an HBM2 row open any sooner than the others we saw. [F18]
So closeness saves only the last hop.
HBM is chosen because it alone puts terabytes per second and hundreds of gigabytes beside one processor. [F169]
Eight to sixteen dies share each set of wires, and a thousand wires fit along about a centimetre of the processor's edge. [F169]
A ring of graphics memory stopped at about one point eight terabytes per second and ninety-six gigabytes. [F169]

**On screen.**
1. A bit's path coloured by energy: a long bright run across the die and down the vias, a short dim hop across to the
   processor.
2. Stacked bar, "HBM2 design study (floorplan model, not silicon) [paper]": "open row 1.21 + inside the stack 2.24 +
   to the processor 0.3 + ECC 0.17 = 3.92 pJ/bit".
3. A power gauge: "H200 HBM3E: 248 W reported 'GPU memory power', read-heavy test [paper, measured]"; "700 W = the GPU's
   maximum TDP [vendor spec]".
4. "inside the stack: ≈ 81 % [model, calibrated to the measurement]".
5. The energy bars of 3.4 return with a new bar: "HBM3E ≈ 7.1 pJ/bit [model]" beside DDR5 RDIMM 21.9, LPDDR5X module
   6.5, on package 4.6.
6. The tRCD bars of 1.2 return with HBM2 highlighted (16 ns).
7. Two points: "8 HBM3E stacks: 8 TB/s, 288 GB" against "16 GDDR7 chips: 1.8 TB/s, ≤ 96 GB [vendor spec]".

**Detail.** HBM2: inside-the-stack path ≈ 9.9 mm; open-row energy is an average over GPU workloads. H200: average of 3
GPUs at 94 % of peak read bandwidth; the scope of the reported memory power is not published. 6.9 pJ/bit = 248 W ÷
(4.52 TB/s × 8) [model]; 7.1 adds host PHY and regulator loss to match the scope of 3.4 [model]; hop to the processor
≈ 1.2 of ≈ 6.3 pJ/bit at the rails [model]. Edge: ≈ 2 stacks per 25 mm [analyst estimate]. No latency figures for
GPUs or CPUs. Source line: "Sources: O'Connor et al., MICRO 2017; Olgun et al., arXiv 2026; NVIDIA H200 page;
SemiAnalysis 2025; our energy model".

### 4.5 Bounded on every side (target 1:00)
**Claim.** The price of HBM is in the stacking, and stacking is bounded on every side: edge, height, heat, yield and
density.

**Narration**

The price is in the stacking, and stacking is bounded on every side.
Width: stacks usually line only two edges of the processor, the beachfront; the others carry its other connections. [F116]
Height: a fixed package height, under seven hundred and seventy-five micrometres, for up to sixteen dies. [F117]
Heat: each added die is another layer between the lower dies and the cooler. [F163]
Yield: one bad layer can scrap the stack, and once mounted, the whole package with it. [F118] [F109]
If each layer were ninety-nine percent good, a twelve-high stack would yield only eighty-nine. [F118]
Density: vias and wide datapaths take area; one maker's HBM3 die held about half the bits per area of its DDR4 die. [F119]
Together, a gigabyte of HBM takes about three times the wafer of standard DRAM. [F120]

**On screen.**
1. Stacks crowd two edges of a processor die and run out of room: "≈ 2 stacks per 25 mm of edge [analyst estimate]".
2. A height gauge at 775 µm with 16 dies plus a base die: "JEDEC limit raised 720 → 775 µm [press]".
3. A heat arrow climbing through the bond layers to the lid (no number).
4. A yield bar shrinking per layer: "if each layer were 99 % good: 8-high 92 %, 12-high 89 % [model; illustration]".
5. Density bars: "HBM3 0.16 Gb/mm², DDR4 0.296 Gb/mm² (one maker) [analyst estimate]".
6. One wafer of HBM beside three of standard DRAM for the same bits: "≈ 3× wafer per GB [press]".

**Detail.** ≈ 45 µm per layer [model]. 0.99⁸ = 92.3 %, 0.99¹² = 88.6 %. Density: SK hynix HBM3 against SK hynix D1z
DDR4. Wafer ratio: several sources; one report says 4×. Source line: "Sources: SemiAnalysis 2025; Electronic Design
2026 (Eliyan); Micron at Hot Chips 2026 via Tom's Hardware; Seoul Economic Daily".

### 4.6 Wider, and narrower (target 0:55)
**Claim.** The current standard doubles the wires and moves the base die to a logic process; a sibling goes back to
fewer, faster wires to gain reach, and points off the processor's board.

**Narration**

The current standard, HBM4, doubles the wires to two thousand and forty-eight. [F121]
At up to eight gigabits per second each, that is two terabytes per second per stack. [F121]
At most makers its base die moves to a logic process, where routing that many wires is easier. [F122]
A sibling goes the other way: SPHBM4 uses five hundred and twelve wires, each four times faster, serialized in the base die. [F123]
That fits an ordinary package substrate, with no silicon under the wires, and reaches farther, so more stacks could fit around a processor. [F123]
Take fewer, faster, longer wires all the way, and memory moves off the processor's board, to the far end of a serial link.

**On screen.**
1. The wires double: "HBM4, JESD270-4, April 2025: 2,048 × 8 Gb/s = 2 TB/s per stack [JEDEC]".
2. The base die changes colour: "logic process (12 nm to 4 nm class), at most makers [press]".
3. "VDDQ 0.7–0.9 V (vendor choice), from 1.1 V in HBM3E [JEDEC; paper]".
4. A variant: a quarter of the wires, each four times faster, stretching farther across an organic substrate:
   "SPHBM4, JESD330-4, July 2026: 512 data signals, 4:1 serialization, organic substrate [JEDEC]".

**Detail.** HBM4: 32 channels. SPHBM4: longer supported channel; no product announced as of December 2026 [press].
Source line: "Sources: JEDEC releases 2025 and 2026 (reprinted); Tom's Hardware on TSMC/GUC base dies; Samsung ISSCC
HBM3E paper via press".

---------------------------------------------------------------------------------------------------------------------

## Act 5. Past both ends of the ladder (3.2 min)

### 5.1 A serial link (target 1:25)
**Claim.** When pins and slots run out, memory goes behind a serial link with its own controller: capacity for bytes
that sit idle, at the price of latency and energy.

**Narration**

That is the whole ladder.
Now step past both ends, starting farther out: when pins and slots run out, memory moves behind a serial link.
A DDR channel needs over a hundred and sixty processor pins. [F125]
A serial lane needs four, and carries about four times the bandwidth per pin. [F125]
It also runs both ways at once, so it never stops to turn around between reads and writes. [F125] [F126]
CXL, a protocol on PCI Express lanes, moves the memory controller, the circuit that issues all those commands, to the far end. [F127]
There, a device drives ordinary DDR5. [F127]
The price is latency: about a hundred and fifteen nanoseconds for local DDR5, over two hundred for measured CXL expanders. [F128]
The link is not the slow part: a port round trip measured twenty-five nanoseconds; the rest is controller and protocol. [F129]
Energy rises too: about thirty watts per module, around a hundred picojoules per bit at its rated bandwidth. [F130]
In the cloud where memory can be half a server's cost, the typical virtual machine never touched half the memory it rented. [F33] [F131]
Bytes that sit idle do not need a fast path.

**On screen.**
1. A wide parallel bus replaced by a few fast differential pairs running to a drive bay; a controller chip there fans
   out to ordinary DDR5.
2. "> 160 pins per DDR channel; 4 pins per serial lane; ≈ 4× bandwidth per pin [paper]".
3. "DDR5-6400 with 50 % writes: up to a fifth less (82 % of peak, upper bound) [sim]".
4. Latency bar split into parts: "local DDR5 114 ns; CXL expanders 214–271 ns [paper, measured]"; "CXL port round
   trip 25 ns [paper]".
5. "E3.S module: 27–31 W [vendor spec] → ≈ 94–108 pJ/bit [model]".
6. "Azure: median VM leaves 50 % of its memory untouched [paper]".
7. The wire card fills for CXL: "x8 lanes, 32 GB/s each way"; "DDR5 behind a controller"; "tens of cm"; "36 GB/s
   (reads and writes together); 128–256 GB per module"; "serviceable: yes" [vendor spec; model; distance = estimate].

**Detail.** Latencies are whole-path idle load latencies from the processor core, measured. The DDR5 behind the CXL
controller still turns around. An earlier serial memory link (IBM OMI) added < 10 ns [vendor spec]. Module energy at
36 GB/s, 2:1 reads to writes; ≈ 117 pJ/bit with the host's link end [model]. x8 PCIe 5 lanes: 8 × 32 Gb/s ÷ 8 = 32 GB/s
each way. Source line: "Sources: Cho et al. 2023; our simulation; Liu et al., ASPLOS 2025; Li et al., ASPLOS 2023;
IBM Hot Chips 2020; Micron CZ120 via StorageReview; CXL Consortium".

### 5.2 No off-chip wire (target 0:45)
**Claim.** At the other end there is no off-chip wire at all: memory on the processor itself, fast and frugal per
access, far too large per bit.

**Narration**

At the other end there is no off-chip wire at all: memory on the processor itself.
On-chip SRAM holds a bit in six transistors and no capacitor: no refresh, and a read that does not disturb the bit. [F136]
Reading it costs a small fraction of the energy of reading DRAM. [F137]
But it is large: a leading SRAM block packs about thirty-eight megabits per square millimetre. [F138]
A DRAM die packs about eight times as many, more on newer nodes. [F138] (TV)
A whole rack of two hundred and fifty-six SRAM-based chips holds less than one accelerator's HBM. [F139]

**On screen.**
1. A six-transistor cell beside a one-transistor cell, to scale.
2. "45 nm: 32-bit read from 32 KB SRAM 5 pJ, from off-chip DRAM 640 pJ [paper]".
3. "SRAM 38.1 Mb/mm² (2 nm, ISSCC 2025) [paper]; DRAM die 0.296 Gb/mm² (older 1z node) [analyst estimate]".
4. The SRAM of 256 chips poured into a cup smaller than one accelerator's HBM: "a rack of SRAM-only inference chips:
   128 GB [vendor spec]"; "one accelerator: 288 GB HBM3E [vendor spec]".

**Detail.** 296 ÷ 38.1 = 7.8× on the older node [estimate]; newer nodes are denser. SRAM cells leak all the time; the
saving is per access. A second maker's wafer-scale engine: 44 GB SRAM [vendor spec]. Source line: "Sources: Han et al.,
ISCA 2016; TSMC at ISSCC 2025; SemiAnalysis 2025 (DRAM density); NVIDIA LPX page; Cerebras".

### 5.3 Compute in the memory (target 1:00)
**Claim.** Or leave the bits where they are and send the arithmetic in; it costs bits and good transistors, so the
units stay small, and they suit one-user reading best.

**Narration**

Or leave the bits where they are, and bring the arithmetic to them.
Processing in memory places small compute units beside the banks, so the data never cross the narrow exit, as in the die from earlier. [F141] [F26]
The costs are bits and transistors.
In one HBM-based design, half the dies gave up memory for compute. [F142] (TV)
And logic in a DRAM process is weak: one designer called its transistors three times slower and its logic ten times less dense. [F143]
So the units stay small and slow: multiply-add arrays beside the banks, or a few simple cores per chip. [F164]
That suits one user, where each byte read is used once, and helps less when many users share each read. [F164]
No single answer wins; the machines that matter most use several at once.

**On screen.**
1. The die from scene 1.4 returns: small multipliers appear beside each bank, and the thin exit stream is no longer the
   limit: "512 GB/s used inside (peak), 32 GB/s at the pins [vendor spec]".
2. Some banks of one die vanish to make room: "HBM-PIM: bottom 4 of 8 dies carry compute; banks cut for the logic
   [press]".
3. "DRAM-process logic: '3x slower transistors', 'logic 10 times less dense' [vendor spec]".
4. Two kinds of unit side by side: "multiply-add units per bank or bank pair [vendor spec]" and "8 simple cores at
   500 MHz per 4 Gb chip (2019) [vendor spec]".
5. "first JEDEC LPDDR6 PIM specification: nearing finalization (August 2026) [press]".

**Detail.** Examples: HBM-PIM and GDDR6-AiM (multiply-add); UPMEM (general-purpose cores). Source line: "Sources: SK
hynix Hot Chips 2024; Samsung Hot Chips 2023; IEEE Spectrum 2021; Tom's Hardware 2026; UPMEM Hot Chips 2019; TrendForce
and ServeTheHome 2026".

---------------------------------------------------------------------------------------------------------------------

## Act 6. All the wires in one machine (2.7 min)

### 6.1 Several rungs at once (target 1:05)
**Claim.** A large AI system uses several rungs at once, buying bandwidth where it needs bandwidth and capacity where it
needs capacity, with flash behind them.

**Narration**

A large AI system uses several rungs of the ladder at once.
One public example: a rack of seventy-two graphics processors and thirty-six CPUs. [F145]
It holds twenty terabytes of HBM3E with up to five hundred and seventy-six terabytes per second. [F145]
And seventeen terabytes of LPDDR5X with fourteen. [F145]
Two tanks of nearly equal size, with very different pipes.
The HBM can be read whole in about three hundredths of a second; the LPDDR takes about a second. [F146]
The model and active conversations sit in the HBM; conversations that do not fit can move to the LPDDR, then to flash. [F134] [F147]
Flash is hundreds of times slower to answer than DRAM and worn by every write, so it holds what is written once and read later. [F133] [F134] (TV)
Bandwidth sets how fast each conversation runs; capacity, in both tanks, sets how many the rack holds at once. [F148]

**On screen.**
1. The ladder laid on its side as tiers of one machine: SRAM, HBM, LPDDR, (CXL), flash.
2. Two tanks of nearly equal size with very different pipes: "HBM3E: 20 TB, up to 576 TB/s"; "LPDDR5X: 17 TB, 14 TB/s"
   [vendor spec].
3. Read-the-whole-memory clocks: "20 TB ÷ 576 TB/s = 0.035 s"; "17 TB ÷ 14 TB/s = 1.2 s" [model].
4. Arrows between tiers: "conversation memory: GPU HBM → CPU memory → local SSD [vendor spec]".
5. Flash tier: "SSD random read ≈ 70 µs; DRAM load ≈ 0.1 µs [vendor spec, snippet; paper]".
6. "capacity buys conversations held at once; bandwidth buys speed per conversation [model]".

**Detail.** Rack: GB300 NVL72, 72 GPUs + 36 CPUs [vendor spec]. Second public example: AMD MI455X, presented at Hot
Chips, August 2026 (announced, not shipping): 432 GB HBM4, 23.3 TB/s per GPU [press]. Optional small labels if room:
"High Bandwidth Flash (planned): 512 GB, up to 1.6 TB/s per stack; first inference-product samples planned for 2027
(SanDisk, August 2026) [vendor target via press]"; "SRAM decode accelerators paired with GPUs [vendor spec]"; "CXL
memory in cloud VMs: private preview since November 2025 (Azure) [vendor spec]". Source line: "Sources: NVIDIA GB300
NVL72 and LPX pages; NVIDIA Dynamo docs; ServeTheHome on AMD MI400; SanDisk SN861 datasheet; StorageReview and The
Register, 2026; Microsoft Azure blogs".

### 6.2 One map, one cell (target 1:35)
**Claim.** Every memory is one point on the same map; each bought one thing and paid in another; and all of them come
from the same cell and the same wafers.

**Narration**

Put every machine on one map: gigabytes against gigabytes per second. [F153]
The diagonals are the time to read the whole memory once. [F154]
Hundredths of a second for HBM and GDDR, up to about a second for LPDDR. [F154]
Seconds for a server socket, and over ten for one CXL card. [F154]
If a model fills the memory, that time is also the floor under every token. [F6] [F154]
Shared wires bought capacity and paid in speed and pins. [F37] [F65]
One chip per wire bought speed and paid in capacity. [F81]
A quiet wire bought energy and paid in reach. [F88] [F168]
Thousands of short wires bought bandwidth and paid in wafer and the freedom to replace a part. [F120] [F109]
A serial link bought room for idle bytes and paid in latency. [F128]
And all of them share one cell and the same wafers. [F149]
HBM was forecast to take about a fifth of all DRAM wafers, for under a tenth of the bits. [F151]
Every wafer that becomes HBM does not become DDR5 or LPDDR. [F149]
One of the four packages from the start sends out two hundred times as much as another only because it chose a different wire.
The cell is the same; what you choose is the wire.

**On screen.**
1. All wire cards fly onto one chart: GB per machine (log axis) against GB/s per machine (log axis), points coloured by
   family.
2. Diagonal lines labelled "0.01 s, 0.1 s, 1 s, 10 s to read the whole memory once [model]".
3. Bands appear one by one: "HBM and GDDR: 0.02–0.05 s"; "LPDDR: 0.2–1.3 s"; "DDR5 / MRDIMM socket: 2.5–10 s"; "one CXL
   add-in card: 15 s" [model].
4. The recap as five short labels beside the family colours: "capacity / speed, pins"; "speed / capacity"; "energy /
   reach"; "bandwidth / wafer, replacement"; "idle capacity / latency".
5. A wafer-supply bar: "HBM, end of 2026 (forecast, June 2026): ≈ 22 % of DRAM wafers, ≈ 9 % of bits [analyst
   estimate]".
6. DDR6 card in outline only: "DDR6 (preview, November 2026, not final): 96 data wires, terminated to ground [JEDEC via
   press]".
7. The four packages of scene 0.1 return, the same cell under each, with their two bars (6.4 GB/s and 1.2 TB/s).
   Closing title: "The cell is the same. The wire is the choice."

**Detail.** Map points are per machine (socket, card, package or system), not per card row. DDR5 socket: 2.5 s
(MRDIMM, 1 per channel) to ≥ 10 s (6 TB at 2 per channel). CXL: one measured x16 add-in card, 756 GB at 52 GB/s = 15 s
[model on paper, measured]. DDR6 module 74 mm (DDR5: 133 mm) [JEDEC via press]. Source line: "Sources: the wire cards
of this video; TrendForce 2025 and 2026; ServeTheHome, HWBusters, TrendForce on the JEDEC DDR6 preview".

---------------------------------------------------------------------------------------------------------------------

## Word count (narration only, markers removed)

Counted 2026-12-15 on draft 3 with a script (narration lines only; `[Fn]` and `(TV)` removed; whitespace-separated
words; numbers are written as words in the narration, so this is close to the spoken count; the same counter gives
4,113 words and 236 cues for draft 2). Budget rate: 128 words per minute including the cue pauses (measured by the
narrative review on earlier narration made with the same `tts.py`; indicative). Total **4,145 words** (target
4,000–4,150), about **32.4 minutes** at 128 wpm; 267 cue lines (draft 2: 236; the increase comes from
splitting long cues and sentences with more than two spoken numbers, which adds about 0.35 s per split). Scene target
times are set from the word counts (rounded to 5 s) and sum to 32.3 min. No cue line is longer than 26 words.

| Scene | Target time | Target words (128 wpm) | Words | Cue lines | Δ |
|---|---|---|---|---|---|
| 0.1 | 0:55 | 117 | 122 | 8 | +4 % |
| 0.2 | 1:15 | 160 | 159 | 13 | -1 % |
| 1.1 | 1:00 | 128 | 128 | 10 | +0 % |
| 1.2 | 1:00 | 128 | 131 | 8 | +2 % |
| 1.3 | 1:15 | 160 | 164 | 10 | +2 % |
| 1.4 | 1:00 | 128 | 129 | 7 | +1 % |
| 2.1 | 0:55 | 117 | 122 | 8 | +4 % |
| 2.2 | 1:15 | 160 | 165 | 13 | +3 % |
| 2.3 | 0:55 | 117 | 115 | 8 | -2 % |
| 2.4 | 0:40 | 85 | 83 | 5 | -2 % |
| 2.5 | 0:55 | 117 | 120 | 8 | +3 % |
| 2.6 | 1:25 | 181 | 181 | 12 | +0 % |
| 2.7 | 1:10 | 149 | 145 | 9 | -3 % |
| 3.1 | 1:00 | 128 | 128 | 9 | +0 % |
| 3.2 | 1:05 | 139 | 140 | 8 | +1 % |
| 3.3 | 1:00 | 128 | 129 | 9 | +1 % |
| 3.4 | 1:20 | 171 | 168 | 9 | -2 % |
| 3.5 | 0:45 | 96 | 95 | 5 | -1 % |
| 3.6 | 1:00 | 128 | 125 | 8 | -2 % |
| 4.1 | 0:45 | 96 | 97 | 6 | +1 % |
| 4.2 | 1:00 | 128 | 123 | 6 | -4 % |
| 4.3 | 1:30 | 192 | 194 | 13 | +1 % |
| 4.4 | 1:30 | 192 | 191 | 11 | -1 % |
| 4.5 | 1:00 | 128 | 127 | 8 | -1 % |
| 4.6 | 0:55 | 117 | 114 | 6 | -3 % |
| 5.1 | 1:25 | 181 | 186 | 12 | +3 % |
| 5.2 | 0:45 | 96 | 94 | 6 | -2 % |
| 5.3 | 1:00 | 128 | 130 | 8 | +2 % |
| 6.1 | 1:05 | 139 | 142 | 9 | +2 % |
| 6.2 | 1:35 | 203 | 198 | 15 | -2 % |
| **Total** | **32:20** | **4,137** | **4,145** | **267** | **+0 %** |

By act:

| Act | Target min | Words | Cue lines | Spoken min at 128 wpm |
|---|---|---|---|---|
| Act 0 | 2.2 | 281 | 21 | 2.2 |
| Act 1 | 4.2 | 552 | 35 | 4.3 |
| Act 2 | 7.2 | 931 | 63 | 7.3 |
| Act 3 | 6.2 | 785 | 48 | 6.1 |
| Act 4 | 6.7 | 846 | 50 | 6.6 |
| Act 5 | 3.2 | 410 | 26 | 3.2 |
| Act 6 | 2.7 | 340 | 24 | 2.7 |
| Total | 32.3 | 4,145 | 267 | 32.4 |
