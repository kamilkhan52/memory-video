# Same cell, different wires

**Script, Phase 4, draft 2 (2026-12-15), after review round 1.** Target length about 31–32 minutes: about 4,000 words of
narration, budgeted at about 128 words per minute including the narration pauses (`video/tts.py`: 0.6 s before the
first cue, 0.35 s between cues, 1.2 s after the last cue of each scene). Narration word count: see the table at the
end (spoken words, fact and (TV) markers removed; numbers are written as words, so the count is close to what the voice says).

**Thesis (one sentence).** Every kind of DRAM stores its bits in the same kind of cell, in an array of about the same
speed; DDR, LPDDR, GDDR and HBM differ in the wires that bring the bits out, and each choice of wire buys one thing
(capacity, bandwidth, energy, the ability to swap a part) by giving up another.

**Conventions.**
- Narration: one sentence per line; each line is one audio cue and one animation beat.
- `[Fn]` after a sentence points to row Fn of `docs/fact_sheet.md`. Sentences without a marker are transitions or
  restate a fact already marked.
- `(TV)` = the fact is on the "to verify" list (`docs/story.md` §6) or rests on a snippet-level source; wording is
  chosen to survive if the value changes.
- Speech rounds numbers; the On screen note gives the exact value, its tag and the source credited as text.
- **The ladder** (said aloud at the end of 1.4): the exits from the die, ordered from the long shared wire (DDR on
  DIMMs) through the short private wire (GDDR, LPDDR) to thousands of very short wires in one package (HBM). Act 5
  steps past both ends; 6.1 shows every rung in one machine.
- **The wire card** (introduced in 1.4; at most six rows): wires × rate; chips per wire; distance; I/O voltage; GB/s
  and GB per attach point; serviceable. An *attach point* is the module, chip or stack that plugs or solders in. Energy
  is not on the card; it has its own chart (3.4, 4.4). At most one spoken card line per family.
- **The job** (measuring stick, introduced in 0.2): a 70 GB language model, read once per token; "at most N tokens per
  second" is always a ceiling, for one user at a time. From 2.8 on, every reading is compared with the twelve-channel
  DDR5 server socket (about 9 tokens per second), drawn as a reference tick on each later counter.
- **Seconds to read it all once** (introduced in 0.2): capacity ÷ bandwidth, the stick turned around; it returns in
  6.1 and labels the diagonals of the final map (6.2).
- Scene ids were renumbered after review round 1 (see the old id in brackets where a scene moved); fact-sheet rows keep
  their numbers.

---------------------------------------------------------------------------------------------------------------------

## Act 0. Four chips, one cell (2.1 min)

### 0.1 Four chips, one kind of cell (target 0:55)
**Claim.** Four kinds of memory store a bit the same kind of way, yet one package delivers about two hundred times the
bandwidth of another; the difference is the wires, and each choice of wire costs something.

**Narration**

Here are four memory chips: from a server module, a phone, a graphics card and an AI accelerator.
Inside each is the same kind of cell: one transistor and one tiny capacitor holding a small charge. [F1]
Yet one of these sends out about two hundred times as many bytes per second as another.
One DDR5 chip on a server module, with eight data wires, delivers about six and a half gigabytes per second. [F3]
One stack of high bandwidth memory can deliver about twelve hundred. [F4]
The difference is not in the cells; it is in the wires that bring the bits out, and the circuits that drive them. [F3] [F4]
And each choice of wire buys something by giving something else up.

**On screen.** Four packages drawn side by side, labelled "server module (DDR5)", "phone (LPDDR5X)", "graphics card
(GDDR7)", "AI accelerator (HBM3E)". Zoom into each to the same 1T1C cell. Two bars from zero, same axis in GB/s: "one
DDR5 chip, 8 data wires × 6.4 Gb/s = 6.4 GB/s (DDR5-6400, x8) [model on vendor spec]" and "one HBM3E stack, 1,024 data
wires × 9.2–9.8 Gb/s = 1.18–1.25 TB/s (rated parts, several makers; e.g. 1,180 GB/s at 9.2 Gb/s, 1,229 at 9.6)
[vendor spec]". The DDR5 bar is a sliver; a small magnifier shows it. Source line: "Sources: Micron DDR5 datasheet; Samsung HBM3E page; SK hynix release, 2024; HBM3E
announcements summarised in public references".

### 0.2 Two numbers and one job (target 1:10)
**Claim.** Two numbers matter to the user, how much fits (GB) and how fast it comes out (GB/s), and one job shows both.

**Narration**

Two numbers describe any memory.
Capacity: how many gigabytes fit.
Bandwidth: how many gigabytes per second come out.
One job makes both concrete: a language model with seventy billion parameters, stored at one byte each, about seventy gigabytes. [F5]
To produce each new token, roughly a word, it reads every one of those bytes once. [F6]
So capacity decides whether it fits, and bandwidth sets a ceiling: for one user, at most bandwidth divided by seventy gigabytes, in tokens per second. [F6]
Turned around: reading all seventy gigabytes once is the shortest time a token can take. [F6]
Measured machines with smaller models reach about eighty percent of it. [F7]
Each conversation also keeps its own working memory, the KV cache. [F162]
Serve many at once and they share each read of the model, so more capacity means more users. [F162]
But why can't a memory chip run faster?
The answer starts inside the cell.

**On screen.** A 70 GB block ("Llama 3.3 70B, 1 byte per parameter: 70.6 GB [model]") swept left to right once per
token. A "fits?" gauge (capacity) and a "tokens per second, at most" counter. Formula line: "tokens/s ≤ bandwidth ÷
bytes read per token; one user; compute ignored [model]". Second line, the same formula turned around: "time per token
≥ 70.6 GB ÷ bandwidth = time to read it all once [model]". Validation strip: "measured: about 80 % of this ceiling
(median of the memory-bound runs, 7B models, Apple M-series machines; all 43 runs below it) [paper, measured]". A small
second block beside the model: "KV cache: 320 KiB per token of context; one 8,000-token conversation ≈ 2.7 GB [model]".
Source line: "Model config: Meta Llama 3.3 70B; measurements: llama.cpp community benchmark, 2023".

---------------------------------------------------------------------------------------------------------------------

## Act 1. Inside the die (4.3 min)

### 1.1 A charge that leaks (target 1:00)
**Claim.** A bit is a small charge that leaks, so all DRAM must be rewritten many times a second, and that costs time.

**Narration**

Zoom into that cell.
The transistor is a switch; the capacitor holds the bit as charge, about forty thousand electrons when freshly written. [F8]
That charge leaks away through the switch and the silicon around it, so every row must be read and rewritten before it fades: that is refresh. [F9]
In DDR5, every cell is rewritten within thirty-two milliseconds, and twice as often above eighty-five degrees. [F10]
While a refresh runs, the banks it covers cannot answer anything else. [F11]
Refreshing all banks at once under a full read load, our simulated DDR5 channel lost about eight percent of its bandwidth with sixteen-gigabit dies. [F12]
With the longer refresh time listed for thirty-two-gigabit dies, it lost about eleven. [F12] (TV)
Refreshing a few banks at a time wins part of it back. [F156]
Every DRAM family pays this tax.

**On screen.** A capacitor with electrons draining ("≈ 40,000 electrons stored when freshly written; 6–7 fF [analyst
estimate]"). A refresh sweep moving down the rows of an array, topping them up. Labels: "DDR5: 8,192 refresh commands
within 32 ms, one every 3.9 µs (≤ 85 °C); half the interval above 85 °C [vendor spec]". A bar of one 32-bit DDR5
sub-channel's time: "all-bank refresh, saturated reads: 8 % (16 Gb die), 11 % (32 Gb die) [sim]; datasheet arithmetic
295 ns ÷ 3.9 µs = 7.6 % and 410 ns (32 Gb: simulator preset, JEDEC value as encoded) ÷ 3.9 µs = 10.5 % [model]".
Small line: "same-bank refresh: 6–9 % more throughput in
the maker's simulation [vendor spec]". Source line: "Sources: Micron DDR5 datasheet and white paper; our simulation
(Ramulator 2)".

### 1.2 Opening a row (target 1:00)
**Claim.** Reading means opening a whole row, and that step has not become faster.

**Narration**

To read a bit, the chip must first open the row that holds it. [F13]
A row is a line of cells on one control wire, about a kilobyte of them in a DDR5 chip. [F14]
Opening it connects each cell to its bitline, where a sense amplifier detects the tiny swing, amplifies it, and writes the value back. [F15]
A bank is one such array with its own sense amplifiers, and a chip has many. [F16]
Opening a row is specified at about fourteen nanoseconds in DDR4-3200 and about sixteen in DDR5-6400. [F17]
Those names count millions of transfers per second on each data wire, so the pins ran twice as fast. [F17]
Phone, graphics and stacked memories sit in the same range. [F18] [F19]
Same kind of cell, and an array of about the same speed.

**On screen.** A row of cells dumping charge onto bitlines; a strip of sense amplifiers lighting and restoring. Two
stopwatches, DDR4 and DDR5, stopping at nearly the same place while a pin-rate dial doubles 3,200 → 6,400 MT/s
("MT/s = million transfers per second per wire"). Horizontal bars from zero, "time to open a row (tRCD), as
specified": DDR4-3200 (22-22-22) 13.75 ns [vendor spec]; DDR5-6400 (52-52-52) 16.0 ns [vendor spec]; LPDDR4X-4267
18 ns [vendor spec]; HBM2 16 ns [paper]. Second set, "time to cycle a bank (tRC)": DDR4 45.75 ns [model], DDR5 48 ns
[model], LPDDR4X 60 ns [vendor spec], GDDR6 ≈ 45 ns [paper], HBM2 45 ns [paper]. No GDDR7 or HBM3/HBM4 bars (no public
timing table). Source line: "Sources: Micron DDR4, DDR5 and LPDDR4X datasheets; O'Connor et al., MICRO 2017; Lin et
al., USENIX Security 2025 (GDDR6)".

### 1.3 Doing more at once (target 1:10)
**Claim.** Speed comes from doing more at once: many bits fetched together and sent as a burst, banks taking turns,
and a small atom that forces channels to narrow as bursts grow.

**Narration**

So the speed has to come from doing more at once.
Each read pulls many bits per pin out of the array at once, a prefetch, and sends them out one after another as a burst. [F20]
DDR4-3200 fetched eight bits per pin and DDR5-6400 sixteen, so both arrays hand over a batch only every two and a half nanoseconds. [F22]
In DDR5, sixteen beats on thirty-two data wires, half a module's bus, make sixty-four bytes, one cache line: DDR's atom, the smallest amount a request returns. [F23]
Phone, graphics and stacked memory use thirty-two bytes; atoms stay small because bigger ones would move bytes nobody asked for. [F24]
So as bursts grow longer, channels get narrower: watch for that rule. [F24]
Banks take turns too, so the pins never wait. [F25]
A DDR5 chip has thirty-two banks in eight bank groups; banks in a group share a data path, so reads that alternate groups follow fastest. [F25]

**On screen.** A slow array handing 16 bits to a fast serializer on one pin; the burst leaving as 16 beats. Labels:
"DDR4-3200: 8n prefetch → one batch per 2.5 ns; DDR5-6400: 16n → one batch per 2.5 ns [model on vendor spec]";
"GDDR6: array cycle 1 ns → 16 Gb/s per pin (16n) [vendor spec]"; "DDR5 sub-channel: 32 bits × 16 beats = 64 B
[model]". The same brick, labelled per family: DDR4 64 bits × 8 = 64 B; DDR5 32 × 16 = 64 B; LPDDR 16 × 16 = 32 B;
GDDR5 32 × 8 = 32 B, GDDR6 2 channels × (16 × 16) = 32 B each [vendor spec]; GDDR7 4 channels × (8 × 32) = 32 B each
[JEDEC via press; 32n prefetch: press, snippet]; HBM3 pseudo-channel 32 × 8 = 32 B [JEDEC]. Banks alternating in 8
groups of 4 ("DDR5: 32 banks, 8 bank groups; same group: wait about twice as long [vendor spec]"). Source line:
"Sources: Micron TN-ED-03 (GDDR6), DDR4/DDR5 datasheets and DDR5 white paper; JEDEC GDDR7 release".

### 1.4 The exit (target 1:10)
**Claim.** The banks of a die could deliver far more than its pins carry; each memory type is a different exit, and
the exits form a ladder.

**Narration**

One bank is slow, but a chip has dozens, and together they could deliver far more than its pins can carry. [F26]
One die built to compute inside the memory shows it: about five hundred gigabytes per second across its banks, thirty-two at its pins. [F26]
The exit is the bottleneck: a channel, one set of command wires and the data wires they control. [F27]
Its bandwidth is the number of data wires times the bits per second on each, divided by eight. [F28]
Every memory type that follows is a different design for that exit.
Together they form a ladder: long wires shared by many chips, then short private wires with one package each, then thousands of very short wires inside one package.
Each step buys bandwidth or energy, and gives up capacity or the freedom to swap a part.
This card keeps score per attach point: the module, chip or stack that plugs or solders in.
Start with the longest, most shared wires.

**On screen.** A die glowing with traffic across its banks; a thin stream leaving through the pins. Labels:
"inside: 512 GB/s (peak during bursts, all banks) / at the pins: 32 GB/s, one GDDR6-based compute-in-memory die
[vendor spec]". Formula: "bandwidth (GB/s) = data wires × Gb/s per wire ÷ 8". The ladder appears as three rungs:
"shared wire (DDR, DIMM)", "private wire (GDDR, LPDDR)", "thousands of short wires (HBM)". The empty wire card slides
in with six rows: "wires × rate", "chips per wire", "distance", "I/O voltage", "GB/s and GB per attach point",
"serviceable?". Source line: "Source: SK hynix, Hot Chips 2024".

---------------------------------------------------------------------------------------------------------------------

## Act 2. The shared wire: DDR and the DIMM (7.5 min)

### 2.1 The DIMM's bargain (target 1:00)
**Claim.** The DIMM's bargain is capacity you can add: many chips, several ranks and slots, on one set of wires.

**Narration**

The memory in most servers and PCs is DDR, on a plug-in module called a DIMM.
Its bargain is capacity you can add later.
A DDR5 module is a board about thirteen centimetres long with two hundred and eighty-eight pins. [F29]
On a server module, sixty-four data wires plus sixteen for error checking run to the chips, in two halves of forty. [F30]
A rank is the set of chips that answer a request together: ten chips with four data wires each fill one half. [F31]
A module often carries two ranks, and a server channel can take two modules, all on the same data wires. [F32]
That is how a server reaches terabytes.
And capacity matters there: in one large cloud, memory can be half of what a server costs. [F33]

**On screen.** A motherboard with two slots on one channel; chips light as one rank answers on one half of the module;
a second module is plugged in and its chips join the same wires. Labels: "DDR5 DIMM: 288 pins, 133 mm [press]";
"server module: 64 data + 16 check wires, two halves of 32 + 8 [vendor spec]"; "rank: 10 × x4 chips per half (20 on
the module), or 5 × x8 per half [model]"; "up to 2 modules per channel [vendor spec]". Customer line: "DRAM can be 50 %
of server cost (Microsoft Azure) [paper]". Source line: "Sources: JEDEC DDR6 preview coverage (DDR5 dimensions),
Rambus, ServeTheHome, AMD EPYC 9005 datasheet; Li et al., ASPLOS 2023".

### 2.2 Every load reflects (target 1:20)
**Claim.** Every chip and slot on a wire reflects part of the signal, so sharing costs speed.

**Narration**

A pulse travelling down the bus passes every slot, and at each slot a chip from every rank. [F34]
Each one hangs off the line as a short branch, a stub, and reflects part of the pulse back. [F34]
At the receiver, a resistor called termination absorbs what arrives. [F35]
The chips not being addressed switch in resistors of their own, on-die termination, to damp their echoes. [F35]
And DDR5 receivers subtract what is left of the bits just before; that is called equalisation. [F157]
An eye diagram overlays thousands of bits; the opening in the middle is the margin for telling one from zero. [F36]
On a DDR4-2400 server, the measured read margin was about one hundred and sixty millivolts with one module per channel. [F37]
With two modules it fell to about one hundred, and with three, under sixty. [F37]
Running slower buys some back: at twenty-one hundred, three modules kept about seventy. [F37]
So platforms slow down as modules are added: one is qualified at sixty-four hundred with one module per channel, fifty-two hundred with two. [F38]
Sharing buys capacity, and the bill is speed.

**On screen.** A pulse travelling down a bus with three slots; an echo returning from each slot; resistors switching in
on the idle chips; termination at the end absorbing the remainder; a small equaliser at the receiver trimming the
tail. An eye diagram closing in three steps with a margin ruler: "read eye margin, DDR4-2400, 32 GB 2Rx4 RDIMM,
measured: 159 mV (1 per channel), 103 mV (2), 56 mV (3); at 2,133 with 3 per channel: 70 mV [vendor spec, measured]".
A rate dial stepping down: "Xeon 6 6700P: qualified at 6,400 MT/s with one module per channel, 5,200 with two
(8,000 with one on select models, announced July 2026) [press]". Line: "DDR5-8000 RDIMM and MRDIMM-12800: one module
per channel only [vendor spec]". The pulse and
eye are schematic; only the measured margins carry numbers. Source line: "Sources: IDT and Micron, DDR4 LRDIMM white
paper, 2016; Micron DDR5 datasheet; ServeTheHome 2026; Intel Xeon 6 specifications; AMD EPYC 9006 white
paper".

### 2.3 One chip listens for the module (target 0:40)
**Claim.** The first fix buffers the command wires: one chip listens for the whole module.

**Narration**

The first fix starts with the command wires.
On a module with twenty or forty chips, every command, address and clock wire must reach every chip. [F40]
A registering clock driver, the RCD, takes those wires from the processor, re-times them, and drives them out again to the chips. [F41]
The processor now sees one load per module on its command wires instead of tens. [F41]
That is a registered module, an RDIMM.
In exchange it adds one more chip, about a clock of delay, and a new RCD design for every speed step. [F42]

**On screen.** Command wires fanning out to 20 chips, then collapsing into one RCD in the middle of the module; the
data wires stay direct from edge to chips. Labels: "host sees 1 command load per module instead of 10–40 chip inputs
[vendor spec; count = model]"; "RCD generations: 4800, 5600, 6400, 7200, 8000, 9600 MT/s [vendor spec]"; "latency:
about one clock [estimate]". Source line: "Sources: Rambus product pages and blog; IDT and Micron 2016".

### 2.4 PCs: a driver for the clock (target 0:30) [was 2.6]
**Claim.** PC modules have no RCD, so at higher speed the clock fails first and gets its own driver.

**Narration**

PC modules, desktop UDIMMs and laptop SODIMMs, have no RCD, so the processor's clock fans out to every chip, and at higher speed it fails first. [F53]
From around sixty-four hundred they add a clock driver, the CKD, which re-drives only the clock: one more chip, for one wire. [F54]
Those are the clocked modules, CUDIMM and CSODIMM.

**On screen.** A clock wire fanning to eight chips, its edges sagging; one small driver chip restores them; command and
data wires stay direct. Labels: "UDIMM (desktop), SODIMM (laptop): no RCD [vendor spec]"; "client clock driver (CKD):
standard on client modules at 6,400 MT/s and above [vendor spec]". Source line: "Sources: Rambus client clock driver
pages; JEDEC press releases (2024), as reprinted".

### 2.5 Buffer the data too (target 0:35) [was 2.4]
**Claim.** The second fix buffers the data wires too, for capacity, and DDR5 servers mostly stopped needing it.

**Narration**

The data wires are still direct, so every rank and every module loads them. [F43]
A load-reduced module, the LRDIMM, buffers them too, at the module's edge, so the bus sees one buffer instead of several ranks. [F44]
With three DDR4 modules per channel, it ran at twenty-four hundred instead of twenty-one hundred, paying with delay, power and cost. [F45] [F44]
DDR5 servers mostly stopped needing it: the third slot went away, and capacity came from bigger dies and stacks. [F46]
Remember this buffer; it comes back.

**On screen.** Nine small buffers appear along the module edge; three loaded slots run again; then the slots thin out
to one. Labels: "3 modules per channel: RDIMM 2,133 MT/s, LRDIMM 2,400 MT/s; read eye at 2,400: 56 → 84 mV
[vendor spec, measured]"; "AMD EPYC 9004 supported list: RDIMM, 3DS RDIMM [press]". Source line: "Sources: IDT and
Micron 2016; ServeTheHome 2023".

### 2.6 DDR5 rebuilds the module around the atom (target 1:10) [was 2.5]
**Claim.** DDR5 split the module into two half-width sub-channels to keep the 64-byte atom; the split doubled the cost
of module error correction, and a second level of ECC moved inside every die.

**Narration**

DDR5 then rebuilt the module around the atom.
Fetching sixteen bits per pin, sixty-four wires would return a hundred and twenty-eight bytes, two cache lines at once. [F47]
So DDR5 split them into two independent sub-channels of thirty-two, each returning sixty-four bytes, with two requests in flight at once. [F47]
The split cost something in error correction, ECC: extra check bits that find and fix flipped bits. [F49]
Server modules have long carried extra chips for it; with four-bit chips, a server survives a whole chip failing. [F51]
But each half needs its own: eight check bits per thirty-two data bits instead of per sixty-four, a quarter more chips instead of an eighth. [F52]
Inside each die, DDR5 added a second level, because smaller cells produce more single weak bits: eight check bits for every hundred and twenty-eight. [F50]
Counting both levels, a server module stores about a third more bits than data. [F52]

**On screen.** The 64-wire bus splits into two 32-wire halves, each answering one 64 B request; each half gains its
own 8 check wires. A whole x4 chip goes dark and its data are rebuilt from the others ("single-device data correction
on DDR5 RDIMM [vendor spec]; needs x4 chips [estimate]"). One bit flips inside a die and is fixed there ("on-die ECC:
128 data + 8 check bits, single-bit correction; invisible to the host [vendor spec]"). Bars from zero, "check chips per
data chip on a server module": DDR4 8/64 = 12.5 %; DDR5 8/32 = 25 % [model]; "both levels: 136/128 × 80/64 = 1.33
[model]". A PMIC drops onto the module, labelled only: "power management chip on the module: 12 V in (servers)
[vendor spec]". Source line: "Sources: Micron DDR5 white paper; Rambus; ServeTheHome; AMD EPYC 9006 white paper".

### 2.7 The buffer returns (target 1:20)
**Claim.** Core counts outran the bus; the answer was fewer DIMMs per wire, more channels, and then two ranks working
at once behind buffers that drive a short, fast link.

**Narration**

In servers, cores multiplied faster than memory channels.
In one maker's table, bandwidth per core fell from about five gigabytes per second to about three, as cores per socket grew sixfold. [F56]
The first answers were more channels, sixteen per socket in the newest servers. [F57]
Then a trick: run the DRAM chips at a speed they meet comfortably, and run only a short buffer link on the module at twice that speed. [F58]
A multiplexed-rank module, the MRDIMM, puts two ranks behind a multiplexing RCD and ten data buffers. [F59]
Both ranks work at the same time, each at sixty-four hundred. [F60]
The buffers weave their data together onto the channel at twelve thousand eight hundred: about a hundred gigabytes per second, twice a standard module. [F60]
Against the fastest standard modules, at eight thousand, one two-socket server measured about nineteen hundred gigabytes per second instead of twelve hundred. [F61]
The data buffer, invented for capacity, came back for bandwidth.
In exchange: eleven logic chips per module, more power and price, one module per channel, and the full gain only when both ranks have work. [F62]

**On screen.** Cores multiplying on a die while per-core bars shrink: "GB/s per core: 5.3 (2017, 32 cores, 8 × DDR4-2666)
→ 3.2 (2024, 192 cores, 12 × DDR5-6400) [vendor spec]". Channel count 12 → 16. Two ranks fetch at the same time; ten
small buffers interleave their data onto a wire running twice as fast: "2 ranks × 6,400 MT/s, simultaneously → host
link 12,800 MT/s; 102.4 GB/s per channel against 51.2 [vendor spec]"; "1 MRCD + 10 MDB per module [vendor spec]".
Measured bars: "STREAM, 2 sockets: 1,201 GB/s (DDR5-8000 RDIMM) → 1,901 GB/s (MRDIMM-12800) [press, measured]".
Source line: "Sources: AMD EPYC 9006 white papers; Rambus; Tom's Hardware 2024; StorageReview, November 2026".

### 2.8 Capacity behind one load (target 0:55)
**Claim.** The largest modules stack dies behind one load; the shared wire's score is capacity and serviceability, its
price pins and energy, and its job reading becomes the yardstick.

**Narration**

The largest modules get their capacity by stacking dies behind a single load.
In a stacked package, called 3DS, several DRAM dies are joined by through-silicon vias, or TSVs: copper columns running through each thinned die. [F63]
Only the bottom die talks to the bus, so the whole stack counts as one load, and one stacked module holds five hundred and twelve gigabytes. [F63] [F64]
On the card: fifty gigabytes per second, hundreds of gigabytes, and replaceable. [F66]
On our job, a current twelve-channel socket of DDR5-6400 delivers about six hundred gigabytes per second: at most about nine tokens per second. [F66]
Its price is pins, over a hundred and sixty per channel on the processor, and energy, which the next act measures. [F65]

**On screen.** Dies stacking inside one package; TSVs light; the bus sees one load. Labels: "512 GB 3DS RDIMM:
introduced 2021 (one maker); another maker announced one in September 2026 at 16.0 W against 44.2 W for 4 × 128 GB
(maker's test conditions; volume 2H 2027) [vendor spec via press]"; "> 160 processor pins per DDR channel [paper]";
"0.8 GB/s per data pin at 6,400 MT/s [model]". Wire card for DDR5 RDIMM completes: "64 + 16 wires × 6.4 Gb/s at 1
module per channel (2 per channel at a lower rate); up to 4 ranks per wire, more with stacks; board traces +
connector; I/O 1.1 V; 51.2 GB/s and 16–256 GB per module; serviceable: yes" [vendor spec; model]. Job counter: "12 × DDR5-6400: 614 GB/s →
at most 8.7 tokens/s; fits [model]"; the 8.7 becomes a reference tick drawn on every later counter. Source line:
"Sources: Tom's Hardware and StorageReview, September 2026; Cho et al., 2023; AMD EPYC 9005 datasheet".

---------------------------------------------------------------------------------------------------------------------

## Act 3. The private wire: GDDR and LPDDR (6.2 min)

### 3.1 One chip per wire (target 1:00)
**Claim.** Give every wire exactly one chip, solder it beside the processor, spend power on the transceivers, and the
pin runs four times faster.

**Narration**

Now remove the sharing.
Give every data wire exactly one chip, solder it next to the processor, and remove the connector. [F67]
That is graphics memory, GDDR.
With no slots, stubs or second rank on the line, a pin runs much faster: twenty-eight gigabits per second in today's GDDR7 cards, against six point four for DDR5-6400. [F68]
The transceivers at both ends spend power on that speed: they pre-shape each pulse and cancel the echo of the bits before. [F158]
And every burst carries a checksum, so a bit that still arrives wrong is caught and sent again. [F159]
One thirty-two-bit GDDR7 chip at that rate delivers a hundred and twelve gigabytes per second. [F71]
A large graphics processor rings itself with sixteen of them: five hundred and twelve wires and about eighteen hundred gigabytes per second. [F72]

**On screen.** The DIMM bus dissolves; sixteen chips ring a processor, each on its own short traces; the eye opens
wide. Labels: "28 Gb/s per pin (GDDR7, RTX 5090) against 6.4 Gb/s (DDR5-6400) [vendor spec]"; "transmit and receive
equalisation at both ends (GDDR6: TX EQ, 1-tap DFE) [vendor spec]"; "checksum on every burst, error detection and
replay (GDDR6: 2 × CRC-8; GDDR7: EDR) [vendor spec]"; "one x32 chip: 32 × 28 ÷ 8 = 112 GB/s [model]"; "16 × 32-bit =
512 wires → 1,792 GB/s [vendor spec]" beside "server socket 614 GB/s". Wire card for GDDR7 fills: "512 × 28 Gb/s; 1
chip per wire; a few cm of board trace [estimate]; I/O 1.35 V for GDDR6 (GDDR7 value not public); 112 GB/s and 2–3 GB per chip; soldered, not serviceable" [vendor spec; model]. Source line: "Sources: NVIDIA RTX
Blackwell whitepaper; Micron TN-ED-03; JEDEC GDDR7 release".

### 3.2 Three levels (target 1:00)
**Claim.** Past a certain rate two levels need too many symbols per second; four levels shrink the eye too much; three
is the compromise.

**Narration**

Ordinary signalling, called NRZ, uses two levels and carries one bit per symbol. [F73]
At twenty-eight gigabits per second that means twenty-eight billion symbols a second, and loss and circuit speed get harder as symbols get faster. [F160]
Four levels, called PAM4, carry two bits per symbol and halve the symbol rate; a proprietary GDDR6X used them from 2020. [F74]
But with the same total swing, four levels leave each decision only a third of it. [F75]
GDDR7, a JEDEC standard since 2024, chose three levels: PAM3, three bits in every two symbols. [F76]
Each decision gets half the swing instead of a third, at the price of a symbol rate a third higher than PAM4's: about nineteen billion symbols a second. [F75] [F77]
On a circuit board, noise and reflections hurt more than loss, so the taller eye won. [F78]

**On screen.** One wire, three waveforms stacked: two, three and four levels. Eye heights drawn to scale against the
same swing: NRZ 1, PAM3 ½, PAM4 ⅓ [model]. A symbol clock for the same 28 Gb/s: "NRZ 28 GBd, PAM3 28 ÷ 1.5 = 18.7
GBd, PAM4 14 GBd [model]". Labels: "GDDR6X (one maker, not a JEDEC standard, 2020): PAM4 [vendor spec]"; "GDDR7,
JESD239, March 2024: PAM3, 3 bits per 2 symbols [JEDEC via press]". Source line: "Sources: JEDEC GDDR7 release; NVIDIA
RTX Blackwell whitepaper; Hollis et al., Signal Integrity Journal 2019".

### 3.3 The price is capacity, and silicon (target 1:00)
**Claim.** The price is capacity: one chip per wire means the bus width caps how much memory there can be; speed also
costs silicon and power.

**Narration**

The price is capacity.
One chip per wire means the width of the bus caps the number of chips. [F79]
Clamshell mode stretches the cap: two chips, on the front and back of the board, share one channel's command wires and take half its data wires each. [F80]
Capacity doubles, and bandwidth does not. [F80]
With three-gigabyte chips on a five-hundred-and-twelve-bit bus, that tops out at ninety-six gigabytes. [F81]
On our job, a thirty-two-gigabyte graphics card cannot hold the model at all. [F82]
A ninety-six-gigabyte workstation card can: at most about twenty-five tokens per second, nearly three times the server socket. [F82]
None of it can be upgraded: every chip is soldered down.
Speed also costs silicon: a gigabyte of GDDR7 is reported to take about one point seven times the wafer of standard DRAM. [F150]

**On screen.** The board flips to show chips on the back; a capacity bar stops at 96 GB. Formula: "capacity =
(bus bits ÷ 32) × 2 (clamshell) × chip size = 16 × 2 × 3 GB = 96 GB [model]"; "RTX PRO 6000: 96 GB, 512-bit, 1,792
GB/s [vendor spec]". The 70 GB block fails to fit in a 32 GB card, fits in the 96 GB card; job counter "at most 25
tokens/s [model]" beside the server-socket tick at 8.7. A wafer strip: "wafer per GB against standard DRAM: GDDR7 ≈
1.7× [analyst estimate via press]"; "GDDR6 device ≈ 7.5 pJ/bit [vendor via press]; no public GDDR7 figure". Source
line: "Sources: Micron TN-ED-03 (clamshell); NVIDIA RTX Blackwell PRO whitepaper; TrendForce via press".

### 3.4 LPDDR spends the wire on energy (target 1:20)
**Claim.** LPDDR takes short, soldered wires and spends them on energy: a low I/O voltage, a zero that costs nothing,
and I/O that switches off when idle.

**Narration**

Phone memory, LPDDR, also runs short, soldered wires, each channel to one package of one or more dies, and spends them on energy instead of speed. [F83]
Its I/O runs on half a volt, against one point one volts for DDR5. [F83]
Its lines are terminated to ground, so a zero draws no current; DDR5 terminates to the supply, where the zero is the costly level. [F84]
And a DDR5 chip keeps its I/O circuits powered while idle, where an idle LPDDR channel nearly switches off. [F86]
Counted the same way, at about the same gigabytes per channel, our model gives LPDDR5X on a module about six and a half picojoules per bit, and a DDR5 server module about twenty-two. [F88]
More than half of DDR5's twenty-two goes to the wire: termination, always-on I/O, the buffer chip and the processor's end of the link. [F88]
At a tenth of full load the gap widens, because idle power is paid every second. [F88]
The price is reach: a wire this quiet has little margin for long traces or a socket.

**On screen.** Two I/O supply rails to scale, "VDDQ 1.1 V (DDR5) / 0.5 V (LPDDR5X) [vendor spec]". Current arrows
flowing only on the costly level: "DDR5 (terminated to VDDQ): a 0 draws current, 1.1² V² / 82 Ω = 14.8 mW per wire;
LPDDR5X (terminated to ground): a 1 draws current, 0.5² V² / 88 Ω = 2.8 mW [model on datasheet values]". Idle strip:
"I/O rail standby: 80 mW per DDR5 chip; 0.3 mW per LPDDR5X channel (datasheet maxima) [vendor spec]". Energy bars
from zero, title "energy per delivered bit, reads, full load; DRAM + module chips + host PHY + regulators [model:
datasheet currents + estimated host PHY, RCD, regulator]": DDR5 RDIMM x8 (32 GB) 21.9, of which wire-related 12.2;
DDR5 RDIMM x4 (64 GB) 32.5; LPDDR5X on a module (16 GB per channel) 6.5; LPDDR5X on package (4 GB per channel) 4.6,
of which wire-related 1.4 pJ/bit. Bracket: "about the same GB per channel: 21.9 against 6.5". Second chart, the same
bars at 10 % load: "×5 (DDR5 RDIMM), ×4 (LPDDR5X module), ×2 (LPDDR5X on package) [model]". Source line: "Sources:
Micron DDR5 and LPDDR5X datasheets; our energy model (DRAMPower equations)".

### 3.5 Many private channels (target 0:45)
**Claim.** With enough private channels around the processor, phone memory reaches graphics-card bandwidth, and the
capacity is fixed when the board is built.

**Narration**

Put enough of these private channels around a processor, and phone memory reaches the bandwidth of a mid-range graphics card. [F89]
A laptop processor with its memory on the package reaches about five hundred and fifty gigabytes per second. [F90]
A server processor with LPDDR soldered beside it reaches about five hundred, in about sixteen watts for the memory. [F91]
On our job, that laptop's hundred and twenty-eight gigabytes hold the model, at most about eight tokens per second: nearly the whole server socket's nine. [F92]
The price: capacity fixed the day the board is built, and pins along the processor's edge for every channel. [F93]

**On screen.** Memory packages slide onto the processor package; channel count ticks upward; no socket anywhere.
Labels: "laptop SoC, memory on package (LPDDR5X per press): up to 546 GB/s (16-core M4 Max;
the 14-core version 410 GB/s), up to 128 GB [vendor spec]"; "server
CPU, LPDDR5X soldered on the CPU module: 512 GB/s at 120 or 240 GB; 'up to 500 GB/s in only about 16 W' [vendor
spec]"; reference tick "mid-range graphics card: 448–672 GB/s [vendor spec]". Job counter: "546 GB/s → at most 7.7
tokens/s; fits [model]" beside the server-socket tick at 8.7. Source line: "Sources: Apple newsroom 2024 and MacBook Pro
tech specs; NVIDIA Grace tuning guide; NVIDIA GeForce specifications; Sony PS5 specifications".

### 3.6 A connector after all (target 1:05)
**Claim.** A low-voltage wire had little margin for a connector; a flat compression connector gave LPDDR a module,
first for laptops, then for servers, and servers then had to find room for error correction.

**Narration**

A half-volt wire has little margin for a connector, so LPDDR was soldered down.
A flat module changed that: CAMM2, a JEDEC standard since 2023, is pressed onto pads, with short paths and no edge-card stubs. [F55]
Its LPDDR version, LPCAMM2, brought LPDDR5X to laptop modules. [F94]
For servers, SOCAMM2 runs up to nine point six gigabits per pin: about a hundred and fifty gigabytes per second per module. [F95] [F96]
Servers also need error correction; with no spare chip, capacity is set aside: one server lists seven hundred and sixty-eight gigabytes raw, seven hundred and twenty usable. [F97]
LPDDR6 makes room inside the burst: of every two hundred and eighty-eight bits, thirty-two carry check bits and other metadata. [F98]
Shared wires bought capacity; private wires bought speed or thrift.
Both still cross a circuit board, and a board can carry only so many wires.

**On screen.** A SODIMM socket morphs into a flat pad array with a module screwed down on top ("CAMM2, JESD318,
December 2023: one or two channels per module [JEDEC]"); a laptop module ("LPCAMM2: 128-bit LPDDR5X, 4 packages
[vendor spec]"); a second, longer module beside a server processor ("SOCAMM2: up to 9.6 Gb/s 'where platform signal
integrity allows'; JESD328 nearing completion, October 2025 [JEDEC via press]"; "153.6 GB/s per module [vendor
spec]"). One sixteenth of a capacity bar shaded "set aside": "768 GB raw, 720 GB usable [vendor spec]". A burst drawn as
12 lanes × 24 beats = 288 bits, 32 of them shaded "mask, ECC, EDC": "LPDDR6 (JESD209-6, July 2025) [press]". Wire card
for LPDDR5X fills: "x16 channels × 8.5–9.6 Gb/s; 1 package per wire (one or more dies); mm (on package) to a few cm (module);
I/O 0.5 V; 4 GB per channel on package, 16 GB per channel on a module; serviceable: on a module only" [vendor spec; distance = estimate]. Source line:
"Sources: JEDEC releases (reprinted); Micron LPCAMM2 brief; Samsung SOCAMM2 page; NVIDIA Vera tuning guide; Keysight
via Power Systems Design".

---------------------------------------------------------------------------------------------------------------------

## Act 4. Thousands of short wires: HBM (6.2 min)

### 4.1 Wide and slow (target 0:45)
**Claim.** The other way to get bandwidth is many slow wires; it failed on cost in phones, then succeeded beside a
graphics processor.

**Narration**

There is a third way to get bandwidth: many slow wires.
First, for phones, Wide I/O 2, a JEDEC standard from 2014, was designed to stack a DRAM die on the processor, with about five hundred wires. [F99]
It found no volume market; the vias through silicon were then estimated at forty percent or more of a stacked device's cost. [F99] [F100]
The idea succeeded instead beside a large graphics processor, where bandwidth mattered more than cost. [F101]
The first high bandwidth memory, HBM, in 2013, used a thousand and twenty-four wires at one gigabit per second each. [F101]

**On screen.** A DRAM die stacked on a phone processor greys out ("Wide I/O 2, JESD229-2, 2014: up to 68 GB/s per die,
≈ 512 data wires [JEDEC via press; width = estimate]"; "TSVs ≥ 40 % of device cost, 2012 [press]"). The idea moves
beside a large die; a wall of 1,024 thin wires: "HBM, JESD235, 2013: 1,024 × 1 Gb/s = 128 GB/s per stack; first
product 2015 [JEDEC via secondary source]". Source line: "Sources: eeNews Europe 2014; Semiconductor Engineering 2012;
Wikipedia summary of JESD235".

### 4.2 Silicon under both (target 0:50)
**Claim.** A thousand wires fit only on silicon and only over millimetres, which is also why they are cheap to drive.

**Narration**

A thousand wires per stack cannot cross a circuit board. [F102]
So the processor and the memory stack sit side by side on a slab of silicon, an interposer, wired like a chip's top layers. [F103]
Microbumps a few tens of micrometres apart join them to wires far finer than a circuit board's, only millimetres long. [F103] (TV)
A wire that short needs little drive and little equalisation, so HBM3 signals at only four tenths of a volt. [F104]
The pins are slow: in a current accelerator, a pin of HBM3E, the faster version of HBM3, runs below eight gigabits per second, against twenty-eight for GDDR7. [F106]
But there are a thousand of them per stack, and eight stacks in one accelerator package. [F106]

**On screen.** Cross-section: processor and stack on a silicon slab, on an organic substrate. Zoom to the interposer
wires, drawn beside one board trace (schematic, not to scale). Labels: "microbumps tens of µm apart [press]";
"thousands of interposer wires, far more than a circuit board can carry [vendor]";
"HBM3: low-swing 0.4 V signalling [JEDEC]"; "HBM2 model: interposer hop 0.3 pJ/bit [paper]"; "HBM3E in an 8-stack
accelerator: 1 TB/s per stack ÷ 1,024 pins = 7.8 Gb/s per pin (parts rated 9.2–9.8) [model]; GDDR7 28 Gb/s [vendor
spec]"; "HBM3E: vendor speed extension of HBM3 (JESD238) [JEDEC; press]". Wire card for HBM3E fills: "1,024 × 7.8–9.8
Gb/s; 1 stack per wire (dies take turns); a few mm of interposer; I/O 0.4 V signalling; 1.0–1.25 TB/s and 24–36 GB per
stack; serviceable: no" [vendor spec; model; distance = estimate]. Source line: "Sources: Rambus; Semiconductor Engineering 2026; JEDEC HBM3
release; O'Connor et al., MICRO 2017; NVIDIA Blackwell Ultra blog".

### 4.3 The stack (target 1:20)
**Claim.** A stack is memory dies on a base die joined by vertical vias; adding dies adds capacity, not bandwidth; the
two hundred times of the opening is the wire count.

**Narration**

An HBM stack is a pile of thinned memory dies on a base die, joined by thousands of TSVs. [F107] [F108]
The base die holds the interface plus test and repair logic, which matter: once a stack is bonded beside the processor, neither can be swapped. [F109] [F161]
Every HBM3 die also corrects its own errors and reports each one. [F161]
In HBM3, the thousand and twenty-four wires form thirty-two narrow pseudo-channels, each returning the thirty-two-byte atom. [F110]
In one maker's stacks, four dies form a rank, and more dies add ranks that take turns on the same vertical wires. [F111]
So height adds capacity, not bandwidth.
One accelerator used eight-high stacks for a hundred and ninety-two gigabytes, its successor twelve-high for two hundred and eighty-eight, both at eight terabytes per second. [F112]
That is the answer to the opening: one DDR5 chip has eight data wires, one stack a thousand and twenty-four, each at most one and a half times as fast. [F3] [F4]
On our job, that accelerator reaches at most about a hundred and thirteen tokens per second, thirteen times the server socket. [F124]

**On screen.** Dies descend onto a base die; TSV columns light ("> 20,000 TSVs in one HBM4 part, 12.8 × 11 mm, 775 µm
tall [press]"). A small badge on the base die: "HBM3: on-die ECC mandatory; outcome reported on every read [JEDEC]".
The 1,024 wires split into 16 channels and 32 pseudo-channels of 32 bits ("BL8 × 32 bits = 32 B [JEDEC; vendor
spec]"). Four dies light as one rank ("4 dies per rank, one maker's HBM3/3E [press]"). Four more dies are added: the
capacity bar grows, the bandwidth bar does not: "8 stacks of 8-high: 192 GB, 8 TB/s; 8 stacks of 12-high: 288 GB, 8
TB/s [vendor spec]". The two bars of scene 0.1 return with their wires: "8 wires × 6.4 Gb/s" against "1,024 wires ×
9.2–9.8 Gb/s". Job counter: "8 TB/s, 288 GB → at most 113 tokens/s; 4.8 TB/s, 141 GB → at most 68 [model]" beside the
server-socket tick at 8.7. Source line: "Sources: ServeTheHome on SK hynix at Hot Chips 2026; JEDEC HBM3 release;
Synopsys HBM3 bulletin; NVIDIA Blackwell Ultra blog".

### 4.4 Where the energy goes (target 1:05)
**Claim.** Most of the energy of the "close" memory is spent inside the stack, not on the trip to the processor;
closeness buys neither energy nor a sooner row; HBM is chosen for bandwidth beside one chip.

**Narration**

Close is not the same as cheap in energy.
In that HBM2 model, a bit costs a little under four picojoules. [F105]
About one point two opens its row, two point two carries it through some ten millimetres of thin wire inside the stack, and three tenths take it to the processor. [F105]
On today's HBM3E, our model built on a measurement agrees: about four-fifths of the energy is spent before a bit leaves the stack. [F113]
During a memory-read benchmark on one accelerator, the memory drew about two hundred and fifty watts, about a third of the chip's seven-hundred-watt power limit. [F114]
Being close does not open a row any sooner either: the stack's array timings are those we saw earlier. [F18] [F19]
So HBM is not chosen for energy or for a quick first byte; it is chosen because nothing else puts terabytes per second beside one chip.

**On screen.** A bit's path coloured by energy: a long bright run across the die and down the vias, a short dim hop
across the interposer. Stacked bar: "HBM2 model: 1.21 (open row) + 2.24 (across die and stack, ≈ 9.9 mm) + 0.3
(interposer) = 3.75; + ECC overhead 0.17 = 3.92 pJ/bit [paper]" with the ECC segment labelled; "open row: average
over GPU workloads". Second bar: "HBM3E, same scope as the LPDDR and DDR5 bars of 3.4: ≈ 7.1 pJ/bit; hop to the
processor ≈ 1.2 of ≈ 6.3 at the rails [model anchored to measurement]". A power gauge: "H200 HBM3E, measured, read-heavy
test at 94 % of peak (average of 3 GPUs): 248 W; 700 W = the GPU's maximum TDP (configurable); 6.9 pJ/bit delivered
[paper, measured; vendor spec]". The tRCD
and tRC bars from 1.2 return with HBM2 highlighted (16 ns, 45 ns). No latency figures for GPUs or CPUs. Source line:
"Sources: O'Connor et al., MICRO 2017; Olgun et al., arXiv 2026; NVIDIA H200 page; our energy model".

### 4.5 Bounded on every side (target 1:20)
**Claim.** Stacking is bounded on every side: edge, height, heat, yield and density, and its wafer appetite takes
supply from every other DRAM.

**Narration**

Stacking is bounded on every side.
Width: stacks usually sit along only two edges of the processor die, the beachfront, because the other edges carry its other connections. [F116]
Height: the stack must fit a fixed package height, under seven hundred and seventy-five micrometres for up to sixteen dies. [F117]
Heat: every die added is another layer between the lower dies and the cooler, beside the hottest chip in the machine. [F163]
Yield: one bad layer can scrap the stack; if each were ninety-nine percent good, eight high would yield ninety-two percent, twelve high eighty-nine. [F118]
Density: vias and wide datapaths take area; one maker's HBM3 die held about half the bits per area of its DDR4 die. [F119]
Together, a gigabyte of HBM takes about three times the wafer of standard DRAM. [F120]
And it shares wafers with every other DRAM: HBM was forecast to take about a fifth of them by the end of 2026, for under a tenth of the bits. [F149] [F151]
Every wafer that becomes HBM is one that does not become DDR5 or LPDDR. [F149]

**On screen.** Stacks crowd two edges of a processor die and run out of room ("≈ 2 stacks per 25 mm of edge
[analyst estimate; interface-IP vendor]"). A height gauge at 775 µm with 16 dies plus a base die ("JEDEC limit raised
720 → 775 µm; ≈ 45 µm per layer [press; model]"). A heat arrow climbing through the bond layers to the lid (no
number). A yield bar shrinking per layer: "if each layer were 99 % good: 0.99⁸ = 92 %, 0.99¹² = 89 % [model;
illustration]". Density bars: "SK hynix HBM3 0.16 Gb/mm², SK hynix D1z DDR4 0.296 Gb/mm² [analyst estimate]". One
wafer of HBM beside three of standard DRAM for the same bits ("≈ 3× wafer per GB [press, several sources; one report
says 4×]"). A wafer-supply bar: "HBM, end of 2026 (forecast, June 2026): ≈ 22 % of DRAM wafer input, ≈ 9 % of bit
supply [analyst estimate]". Source line: "Sources: SemiAnalysis 2025; Electronic Design 2026 (Eliyan); TrendForce
2025 and 2026; Micron at Hot Chips 2026 via Tom's Hardware; Seoul Economic Daily".

### 4.6 Wider, and narrower (target 0:50)
**Claim.** The newest standard doubles the wires and moves the base die to a logic process; a sibling goes back to
fewer, faster wires to gain reach, and points out of the package.

**Narration**

The newest standard, HBM4, doubles the wires to two thousand and forty-eight, at up to eight gigabits per second: two terabytes per second per stack. [F121]
At most makers its base die moves to a logic process, where routing that many wires at lower voltage is easier. [F122]
And a sibling goes the other way: SPHBM4, a new standard, uses five hundred and twelve wires, each four times faster, behind a base die that serializes them. [F123]
That fits an ordinary organic package with longer reach, so more stacks could surround a processor. [F123]
Fewer, faster wires that reach farther: take that idea all the way, and memory leaves the package altogether.

**On screen.** The base die changes colour to "logic process (12 nm to 4 nm class), at most makers [press]"; the wires
double: "HBM4, JESD270-4, April 2025: 2,048 × 8 Gb/s = 2 TB/s per stack; 32 channels; VDDQ down to 0.7 V [JEDEC]".
Then a variant: a quarter of the wires, each four times faster, stretching farther across an organic substrate:
"SPHBM4, JESD330-4, July 2026: 512 data signals, 4:1 serialization, organic substrate, longer channel [JEDEC]; no
product announced as of December 2026". Source line: "Sources: JEDEC releases 2025 and 2026
(reprinted); Tom's Hardware on TSMC/GUC base dies".

---------------------------------------------------------------------------------------------------------------------

## Act 5. Past both ends of the ladder (3.1 min)

### 5.1 A serial link (target 1:20)
**Claim.** When pins and slots run out, memory goes behind a serial link with its own controller: capacity for bytes
that sit idle, at the price of latency and energy.

**Narration**

That is the whole ladder.
Now step past both ends, starting farther out: when pins and slots run out, memory moves behind a serial link.
A DDR channel needs more than a hundred and sixty processor pins; a serial lane needs four, carries about four times the bandwidth per pin, and runs both ways at once. [F125]
CXL, a protocol on the same lanes as PCI Express, moves the memory controller to the far end, onto a device that drives ordinary DDR5. [F127]
The price is latency: about a hundred and fifteen nanoseconds for local DDR5, over two hundred for measured CXL expanders. [F128]
The link is not the slow part: a port round trip measured twenty-five nanoseconds, and the rest is the controller and the protocol. [F129]
Energy rises too: about thirty watts per expander module, around a hundred picojoules per bit at full load. [F130]
Remember that memory can be half of a server's cost; in that same cloud, the typical virtual machine never touched half of the memory it rented. [F33] [F131]
Bytes that sit idle do not need a fast path.

**On screen.** A wide parallel bus replaced by a few fast differential pairs running to a drive bay; a controller chip
there fans out to ordinary DDR5. Labels: "> 160 pins per DDR channel; 4 pins per serial lane; ≈ 4× bandwidth per pin
[paper]"; "a DDR5 bus turns around between reads and writes: DDR5-6400 with 50 % writes delivers up to a fifth less
(82 % of peak) [sim]; the serial link runs both directions at once (the DDR5 behind the controller still turns
around)". Latency bar split into parts: "local DDR5 114 ns; CXL expanders 214–271 ns [paper, measured]; CXL port
round trip 25 ns [paper]; an earlier serial memory (IBM OMI): < 10 ns added [vendor spec]". Energy: "E3.S module
27–31 W at 36 GB/s [vendor spec] → ≈ 94–108 pJ/bit (module); ≈ 117 with the host's link end [model]". Line: "Azure:
median VM leaves 50 % of its memory untouched [paper]". Wire card for CXL fills: "x8 lanes × 32 Gb/s; DDR5 behind a
controller; tens of cm; 36 GB/s and 128–256 GB per module; serviceable: yes" [vendor spec; distance = estimate]. Source line: "Sources: Cho et al. 2023;
our simulation; Liu et al., ASPLOS 2025; Li et al., ASPLOS 2023; IBM Hot Chips 2020; Micron CZ120 via StorageReview;
CXL Consortium".

### 5.2 No off-chip wire (target 0:40) [was 5.3]
**Claim.** At the other end there is no off-chip wire at all: memory on the processor itself, fast and frugal per
access, far too large per bit.

**Narration**

At the other end there is no off-chip wire at all: memory on the processor itself.
On-chip SRAM holds a bit in six transistors and no capacitor: no refresh, and a read that does not disturb the bit, so nothing is written back. [F136]
Reading it costs a small fraction of the energy of reading DRAM. [F137]
But it is large: a leading SRAM block packs about thirty-eight megabits per square millimetre, and a DRAM die roughly ten times as many. [F138] (TV)
SRAM buys speed and pays in area.

**On screen.** A six-transistor cell beside a one-transistor cell, to scale. Labels: "45 nm: 32-bit read from 32 KB
SRAM 5 pJ, from off-chip DRAM 640 pJ [paper]"; "SRAM macro 38.1 Mb/mm² (2 nm, ISSCC 2025) [paper]; DRAM die 0.296
Gb/mm² on an older (1z) node, newer nodes denser [analyst estimate]; roughly 8–11× [estimate]"; "SRAM cells leak all
the time; the saving is per access". 256 chips' SRAM poured
into a cup smaller than one accelerator's HBM: "LPX rack: 256 LPUs, 128 GB SRAM [vendor spec]; one B300: 288 GB HBM3E
[vendor spec]"; "a second maker's wafer-scale engine: 44 GB SRAM [vendor spec]". Source line: "Sources: Han et al.,
ISCA 2016; TSMC at ISSCC 2025; SemiAnalysis 2025 (DRAM density); NVIDIA LPX page; Cerebras".

### 5.3 Compute in the memory (target 1:05) [was 5.4]
**Claim.** Or leave the bits where they are and send the arithmetic in; it costs bits and good transistors, so the
units stay small, and they suit one-user reading best.

**Narration**

Or leave the bits where they are, and bring the arithmetic to them.
Processing in memory places small compute units beside the banks, so the data never cross the narrow exit. [F141]
The compute-in-memory die from earlier works this way. [F26]
The costs are bits and transistors.
In one HBM-based design, half of its dies gave up memory for compute. [F142] (TV)
And logic in a DRAM process is weak: one designer called its transistors three times slower and its logic ten times less dense. [F143]
So the units stay small and slow: multiply-add arrays beside the banks, or a few simple processor cores per chip. [F164]
That suits our job for one user, where each byte read is used once, and helps less when many users share each read. [F164]
No single answer wins; the machines that matter most use them all at once.

**On screen.** The die from scene 1.4 returns: small multipliers appear beside each bank, and the thin exit stream is no
longer the limit; some banks of one die vanish to make room. Labels: "GDDR6-AiM: 512 GB/s used inside (peak), 32
GB/s at the pins [vendor spec]"; "HBM-PIM: the bottom four of eight dies replaced by DRAM-plus-compute dies; banks
cut to fit the logic [press]"; "DRAM-process logic: '3x
slower transistors', 'logic 10 times less dense' [vendor spec]"; two kinds of unit side by side: "multiply-add / SIMD
units per bank or bank pair (HBM-PIM, AiM) [vendor spec]" and "8 general-purpose cores at 500 MHz per 4 Gb chip (UPMEM,
2019) [vendor spec]"; "first JEDEC LPDDR6 PIM specification: nearing finalization (August 2026) [press]". Source
line: "Sources: SK hynix Hot Chips 2024; Samsung Hot Chips 2023; IEEE Spectrum 2021; Tom's Hardware 2026; UPMEM Hot
Chips 2019; TrendForce and ServeTheHome 2026".

---------------------------------------------------------------------------------------------------------------------

## Act 6. All the wires in one machine (2.1 min)

### 6.1 Every rung at once (target 1:05) [was 6.1, absorbs 5.2]
**Claim.** A large AI system uses every rung at once, buying bandwidth where it needs bandwidth and capacity where it
needs capacity, with flash behind them.

**Narration**

A large AI system uses every rung of the ladder at once.
One public example: a rack of seventy-two graphics processors and thirty-six CPUs. [F145]
It holds twenty terabytes of HBM3E with up to five hundred and seventy-six terabytes per second, and seventeen terabytes of LPDDR5X with fourteen. [F145]
Two tanks of nearly equal size, with very different pipes.
The HBM can be read end to end about thirty times a second; the LPDDR, about once. [F146]
Behind them sits flash: hundreds of times slower to answer than DRAM, and worn by every write. [F133] [F134]
So it holds what is written once and read later, such as conversations set aside. [F134] [F147]
Bandwidth sets how fast each conversation runs; capacity, in both tanks, sets how many the rack can hold at once. [F148]
So the system buys bandwidth where it needs bandwidth, and capacity where it needs capacity.

**On screen.** The ladder laid on its side as tiers of one machine: SRAM, HBM, LPDDR, (CXL), flash. Two tanks of
nearly equal size with very different pipes: "HBM3E: 20 TB, up to 576 TB/s; LPDDR5X: 17 TB, 14 TB/s (GB300 NVL72,
72 GPUs + 36 CPUs) [vendor spec]". Read-all-once clocks: "20 TB ÷ 576 TB/s = 0.035 s; 17 TB ÷ 14 TB/s = 1.2 s [model]".
Second public example in small type: "AMD MI455X (announced, Hot Chips, August 2026): 432 GB HBM4, 23.3 TB/s per GPU
[press]". Flash tier: "enterprise SSD, 4 KiB random read ≈ 70 µs [vendor spec, snippet] against ≈ 0.1 µs to load
from DRAM [paper]"; "KV cache tiers: GPU HBM → CPU DRAM → local SSD [vendor spec]"; "High Bandwidth Flash (planned):
512 GB and up to 1.6 TB/s per stack; first product samples planned for 2027 (SanDisk, as of August 2026) [vendor
target via press]"; "SRAM
decode accelerators paired with GPUs [vendor spec]"; "CXL memory in cloud VMs: private preview since November 2025 (Azure) [vendor spec]". One-line remark: "capacity buys conversations held at once;
bandwidth buys speed per conversation [model]". Source line: "Sources: NVIDIA GB300 NVL72 and LPX pages; NVIDIA Dynamo
docs; ServeTheHome on AMD MI400; SanDisk SN861 datasheet; StorageReview and The Register, 2026; Microsoft Azure blogs".

### 6.2 One map (target 1:00) [was 6.3]
**Claim.** Every memory type is one point on the same map, and the next standards are more moves on it: the cell is
the same, the wire is the choice.

**Narration**

Put every card on one map: gigabytes against gigabytes per second. [F153]
The diagonal lines are the time to read everything once. [F154]
Hundredths of a second for HBM and GDDR, about a second for LPDDR, seconds for a server socket, and tens of seconds for a CXL card. [F154]
For our job, that time is the floor under every token. [F6]
Even the next DDR, so far a preview, is a move on this map: more wires, terminated like LPDDR. [F155] [F84]
Under each of the four chips from the start sits the same kind of cell.
One sends out about two hundred times as much as another because it chose a different wire, and paid for that in capacity, energy, silicon or the freedom to replace it.
The cell is the same; what you choose is the wire.

**On screen.** All wire cards fly onto one chart: GB per processor (log axis) against GB/s per processor (log axis),
points coloured by family, with diagonal lines labelled "0.01 s, 0.1 s, 1 s, 10 s, 100 s to read everything once
[model]". Bands: "HBM and GDDR: 0.02–0.05 s; LPDDR on package or SOCAMM: 0.2–1.3 s; DDR5 / MRDIMM socket: 2.5 s
(MRDIMM, 1 per channel) to ≥ 10 s (6 TB at 2 per channel); CXL card: 756 GB at 52 GB/s measured = 15 s; 2–4 TB at that
rate = 40–80 s [model: capacity from controller specs, bandwidth from a measured x16 card]". DDR6 card in outline
only: "DDR6 (preview, November 2026, not final): 96 data wires, 74 mm module (DDR5: 133 mm), terminated to ground
[JEDEC via press]". The four chips of scene 0.1 return, the same cell under each, with their two bars (6.4 GB/s and
1.2 TB/s). Closing title: "The cell is the same. The wire is the choice." Source line: "Sources: the wire cards of this
video; ServeTheHome, HWBusters, TrendForce on the JEDEC DDR6 preview".

---------------------------------------------------------------------------------------------------------------------

## Word count (narration only, markers removed)

Counted 2026-12-15 on draft 2, recounted after the TV corrections, with a script (narration lines only; `[Fn]` and
`(TV)` removed; whitespace-separated words; numbers are written as words in the narration, so this is close to the
spoken count). Budget rate: 128 words per
minute including the cue pauses (measured by the narrative review, N1, on earlier narration made with the same
`tts.py`; indicative). Total **4,113 words** against a target of 4,000 (+2.8 %, inside ±3 %),
about **32.1 minutes** at 128 wpm; 236 cue lines (draft 1: 261). Scene target times sum to 31.4 min
(4,023 target words); the storyboard may move time between neighbouring scenes.

| Scene | Target time | Target words (128 wpm) | Words | Cue lines | Δ |
|---|---|---|---|---|---|
| 0.1 | 0:55 | 117 | 119 | 7 | +2 % |
| 0.2 | 1:10 | 149 | 148 | 12 | -1 % |
| 1.1 | 1:00 | 128 | 132 | 9 | +3 % |
| 1.2 | 1:00 | 128 | 130 | 8 | +2 % |
| 1.3 | 1:10 | 149 | 151 | 8 | +1 % |
| 1.4 | 1:10 | 149 | 161 | 9 | +8 % |
| 2.1 | 1:00 | 128 | 127 | 8 | -1 % |
| 2.2 | 1:20 | 171 | 178 | 11 | +4 % |
| 2.3 | 0:40 | 85 | 91 | 6 | +7 % |
| 2.4 | 0:30 | 64 | 56 | 3 | -12 % |
| 2.5 | 0:35 | 75 | 82 | 5 | +9 % |
| 2.6 | 1:10 | 149 | 147 | 8 | -1 % |
| 2.7 | 1:20 | 171 | 179 | 10 | +5 % |
| 2.8 | 0:55 | 117 | 118 | 6 | +1 % |
| 3.1 | 1:00 | 128 | 132 | 8 | +3 % |
| 3.2 | 1:00 | 128 | 133 | 7 | +4 % |
| 3.3 | 1:00 | 128 | 129 | 9 | +1 % |
| 3.4 | 1:20 | 171 | 172 | 8 | +1 % |
| 3.5 | 0:45 | 96 | 101 | 5 | +5 % |
| 3.6 | 1:05 | 139 | 139 | 8 | +0 % |
| 4.1 | 0:45 | 96 | 94 | 5 | -2 % |
| 4.2 | 0:50 | 107 | 117 | 6 | +9 % |
| 4.3 | 1:20 | 171 | 176 | 9 | +3 % |
| 4.4 | 1:05 | 139 | 144 | 7 | +4 % |
| 4.5 | 1:20 | 171 | 172 | 9 | +1 % |
| 4.6 | 0:50 | 107 | 108 | 5 | +1 % |
| 5.1 | 1:20 | 171 | 178 | 9 | +4 % |
| 5.2 | 0:40 | 85 | 86 | 5 | +1 % |
| 5.3 | 1:05 | 139 | 138 | 9 | -1 % |
| 6.1 | 1:05 | 139 | 141 | 9 | +1 % |
| 6.2 | 1:00 | 128 | 134 | 8 | +5 % |
| **Total** | **31:25** | **4,023** | **4,113** | **236** | **+2 %** |

By act:

| Act | Target min | Target words | Words | Spoken min at 128 wpm |
|---|---|---|---|---|
| Act 0 | 2.1 | 266 | 267 | 2.1 |
| Act 1 | 4.3 | 554 | 574 | 4.5 |
| Act 2 | 7.5 | 960 | 978 | 7.6 |
| Act 3 | 6.2 | 790 | 806 | 6.3 |
| Act 4 | 6.2 | 791 | 811 | 6.3 |
| Act 5 | 3.1 | 395 | 402 | 3.1 |
| Act 6 | 2.1 | 267 | 275 | 2.1 |
| Total | 31.4 | 4,023 | 4,113 | 32.1 |

