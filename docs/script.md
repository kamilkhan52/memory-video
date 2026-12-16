# Same cell, different wires

**Script, Phase 4, draft 1 (2026-12-15).** Target length about 29.5 minutes at about 145 words per minute.
Narration word count: see the table at the end (counted without markers).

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
- The **wire card** is the persistent panel (introduced in 1.4): wires × rate, chips per wire, length, swing; GB/s per
  attach point, GB per attach point, pJ/bit with scope, serviceable or not.
- The **job** (measuring stick, introduced in 0.2): a 70 GB language model, read once per token; "at most N tokens per
  second" is always a ceiling.

---------------------------------------------------------------------------------------------------------------------

## Act 0. Four chips, one cell (1.5 min)

### 0.1 Four dies, one kind of cell (target 0:45)
**Claim.** Four kinds of memory store a bit the same kind of way, yet one die delivers about thirty times the bandwidth
of another.

**Narration**

Here are four memory chips: from a server module, a phone, a graphics card and an AI accelerator.
Inside each is the same kind of cell: one transistor and one tiny capacitor, holding a bit as a small charge. [F1]
Around them sits the same kind of array: rows and banks of cells. [F2]
Yet what comes out of them differs.
A DDR5 die in a server module delivers about eight gigabytes per second. [F3] (TV)
One die inside a stack of high bandwidth memory delivers about two hundred and fifty. [F4] (TV)
That is about thirty times more, from the same kind of cell.
The difference is not in the cells; it is in the wires that bring the bits out.

**On screen.** Four dies drawn side by side, labelled "server module (DDR5)", "phone (LPDDR5X)", "graphics card
(GDDR7)", "AI accelerator (HBM3E)". Zoom into each to the same 1T1C cell. Two bars from zero, same axis in GB/s:
"DDR5 die ≈ 8 GB/s [press]" and "HBM3E die 256 GB/s [press]". Small line under the DDR5 bar: "check: one x8 DDR5-6400
die = 6.4 GB/s [model]". Source line: "Source: Micron talk at Hot Chips 2026, as reported by Tom's Hardware;
SemiAnalysis 2024".

### 0.2 Two numbers and one job (target 0:45)
**Claim.** Two numbers matter to the user, how much fits (GB) and how fast it comes out (GB/s), and one job shows both.

**Narration**

A memory system has two numbers that matter most to whoever uses it.
Capacity: how many gigabytes fit.
Bandwidth: how many gigabytes per second come out.
One job makes both concrete: a language model with seventy billion parameters, stored at one byte each, about seventy gigabytes. [F5]
To produce each new token, roughly a word, it must read every one of those bytes once. [F6]
So capacity decides whether the model fits at all, and bandwidth sets a ceiling: tokens per second can be at most bandwidth divided by seventy gigabytes. [F6]
On real machines, measured speeds reach about eighty percent of that ceiling. [F7]
This job comes back at every step that follows.

**On screen.** A 70 GB block ("Llama 3.3 70B, 1 byte per parameter: 70.6 GB [model]") swept left to right once per
token. A "fits?" gauge (capacity) and a "tokens per second, at most" counter (bandwidth ÷ 70.6 GB). Formula line:
"tokens/s ≤ bandwidth ÷ bytes read per token [model]; batch of one; compute ignored". Validation strip: "measured:
about 80 % of this ceiling (median of the memory-bound runs; all 43 runs below it; Apple M-series machines)
[measured]". Source line:
"Model config: Meta Llama 3.3 70B; measurements: llama.cpp community benchmark, 2023".

---------------------------------------------------------------------------------------------------------------------

## Act 1. Inside the die (4.0 min)

### 1.1 A charge that leaks (target 1:00)
**Claim.** A bit is a small charge that leaks, so all DRAM must be rewritten many times a second.

**Narration**

A DRAM cell is one transistor and one capacitor. [F1]
The transistor is a switch; the capacitor holds the bit as charge, about forty thousand electrons when it is freshly written. [F8]
That charge leaks away, through the switch and the silicon around it, so the cell slowly forgets. [F9]
Every row must therefore be read and written back before its charge fades.
In DDR5, every cell is rewritten within thirty-two milliseconds, about thirty times a second. [F10]
The controller spreads this over about eight thousand refresh commands, one about every four microseconds. [F10]
While a refresh runs, the banks it covers cannot answer anything else. [F11]
In our simulation of one DDR5 channel, refresh took about eight percent of the bandwidth with sixteen-gigabit dies and about eleven percent with thirty-two-gigabit dies. [F12] (TV)
Bigger dies have more rows to refresh, so they lose more time to it. [F12]
Every DRAM family pays this tax.

**On screen.** A capacitor with electrons draining ("≈ 40,000 electrons when freshly written; 6–7 fF [analyst
estimate]"). A refresh sweep moving down the rows of an array, topping them up. Labels: "DDR5: all 8,192 refresh
commands within 32 ms, one every 3.9 µs (≤ 85 °C) [vendor spec]". A bar of one channel's time: "refresh: 8 %
(16 Gb die), 11 % (32 Gb die) [sim]; datasheet arithmetic 295 ns ÷ 3.9 µs = 7.6 % and 410 ns ÷ 3.9 µs = 10.5 %
[model]". Source line: "Sources: Micron DDR5 datasheet and white paper; JEDEC DDR5 standard; our simulation (Ramulator 2)".

### 1.2 Opening a row (target 1:00)
**Claim.** Reading means opening a whole row, and that step has not become faster.

**Narration**

To read a bit, the chip must first open the row that holds it. [F13]
A row is a line of cells on one control wire, about a kilobyte of them in a DDR5 chip. [F14]
Opening it connects each cell to its bitline, where a sense amplifier detects the tiny swing, amplifies it, and writes the value back. [F15]
Only then can bytes be read out.
A bank is one such array with its own sense amplifiers, and a chip has many. [F16]
Opening a row took about fourteen nanoseconds in DDR4-3200 and about sixteen in DDR5-6400, while the pins ran twice as fast. [F17]
The other families sit in the same range: about eighteen nanoseconds in LPDDR4X, about sixteen in HBM2. [F18]
And in every one of them, GDDR6 included, a bank can start a new row only every forty-five to sixty nanoseconds. [F19]
Same kind of cell, and an array of about the same speed.
Every gain in bandwidth had to come from somewhere else.

**On screen.** A row of cells dumping charge onto bitlines; a strip of sense amplifiers lighting and restoring. Two
stopwatches, DDR4 and DDR5, stopping at nearly the same place while a pin-rate dial doubles 3,200 → 6,400 MT/s.
Horizontal bars from zero, "time to open a row (tRCD)": DDR4-3200 (22-22-22) 13.75 ns [vendor spec]; DDR5-6400
(52-52-52) 16.0 ns [vendor spec]; LPDDR4X-4267 18 ns [vendor spec]; HBM2 16 ns, whisker 12–16 [paper]. Second set,
"time to cycle a bank (tRC)": DDR4 45.75 ns [model], DDR5 48 ns [model], LPDDR4X 60 ns [vendor spec], GDDR6 ≈ 45 ns
[paper], HBM2 45 ns [paper]. No GDDR7 or HBM3/HBM4 bars (no public timing table). Source line: "Sources: Micron DDR4,
DDR5 and LPDDR4X datasheets; O'Connor et al., MICRO 2017; Lin et al., USENIX Security 2025 (GDDR6)".

### 1.3 Doing more at once (target 1:00)
**Claim.** Speed comes from doing more at once: many bits fetched together, sent as a burst, banks taking turns.

**Narration**

So the speed has to come from doing more at once.
Each read pulls many bits per pin out of the array together, and the pin sends them out one after another as a burst. [F20]
That is called prefetch.
In GDDR6, an array that delivers once per nanosecond hands each pin sixteen bits, so the pin can run at sixteen gigabits per second. [F21]
DDR4 fetched eight bits per pin, and DDR5 fetches sixteen. [F22]
On a DDR5 sub-channel, sixteen beats on thirty-two data wires make sixty-four bytes, one processor cache line. [F23]
That piece is DDR's atom: the smallest amount one request returns.
The other families use a thirty-two-byte atom. [F24]
GDDR keeps it by splitting each chip into narrower channels with longer bursts: one channel of thirty-two bits, then two of sixteen, then four of eight. [F24]
Banks take turns so the pins never wait: a DDR5 chip has thirty-two banks in eight bank groups, and back-to-back reads to different groups follow fastest. [F25]

**On screen.** A slow array handing 16 bits to a fast serializer on one pin; the burst leaving as 16 beats. Labels:
"GDDR6: array cycle 1 ns → 16 Gb/s per pin (16n prefetch) [vendor spec]"; "DDR4 8n, DDR5 16n [vendor spec]";
"DDR5 sub-channel: 32 bits × 16 beats = 64 B [model]". The same brick, labelled per family: DDR4 64 bits × 8 = 64 B;
DDR5 32 × 16 = 64 B; LPDDR 16 × 16 = 32 B; GDDR5 32 × 8, GDDR6 2 × (16 × 16), GDDR7 4 × (8 × 32) = 32 B each; HBM3
pseudo-channel 32 × 8 = 32 B [model on vendor/JEDEC organisation]. Banks alternating in 8 groups of 4 ("DDR5: 32 banks,
8 bank groups [vendor spec]"). Source line: "Sources: Micron TN-ED-03 (GDDR6), DDR4/DDR5 datasheets and DDR5 white paper;
JEDEC GDDR7 release".

### 1.4 The exit (target 1:00)
**Claim.** The die holds many times the bandwidth that reaches its pins; each memory type is a different exit.

**Narration**

So a die holds far more bandwidth inside than it can send out.
One example is a GDDR6-based die built to compute inside the memory: across its banks it moves five hundred and twelve gigabytes per second, and at its pins, thirty-two. [F26] (TV)
The bottleneck is the exit.
The exit is a channel: one set of command wires and the data wires they control. [F27]
Its bandwidth is the number of data wires, times the bits each wire carries per second, divided by eight. [F28]
Every memory type that follows is a different design for that exit.
How many wires, and how fast each one runs.
How long they are, and how many chips hang on each one.
How large the voltage swing is, and what sits in between.
Each choice buys something, capacity, bandwidth, energy or the ability to replace a part, and costs something else.
The card on the right keeps score.

**On screen.** A die glowing with traffic across its banks; a thin stream leaving through the pins. Labels:
"inside: 512 GB/s (peak, all banks) / at the pins: 32 GB/s, one GDDR6-based compute-in-memory die [vendor spec]".
Formula: "bandwidth (GB/s) = data wires × Gb/s per wire ÷ 8". The empty wire card slides in: rows "wires × rate",
"chips per wire", "length", "swing", "GB/s per attach", "GB per attach", "pJ/bit (scope)", "serviceable?".
Source line: "Source: SK hynix, Hot Chips 2024".

---------------------------------------------------------------------------------------------------------------------

## Act 2. The shared wire: DDR and the DIMM (7.0 min)

### 2.1 The DIMM's bargain (target 0:50)
**Claim.** The DIMM's bargain is capacity you can add: many chips, several ranks and slots, on one set of wires.

**Narration**

Start with the memory in most servers and PCs: DDR, on a plug-in module called a DIMM.
Its bargain is capacity you can add later.
A DDR5 module is a board about thirteen centimetres long with two hundred and eighty-eight pins. [F29]
Many chips on it share one channel: sixty-four data wires, plus extra wires for error checking. [F30]
A rank is the set of chips that answer one request together: on a server module, twenty narrow chips or ten wider ones. [F31]
A module often carries two ranks, and a server channel can take two modules, all on the same data wires. [F32]
That is how a server reaches terabytes.
And capacity matters there: in one large cloud, memory can be half of what a server costs. [F33]

**On screen.** A motherboard with two slots on one channel; chips light as one rank answers; a second module is
plugged in and its chips join the same wires. Labels: "DDR5 DIMM: 288 pins, 133 mm [press]"; "server channel: 64 data
+ 16 check wires (2 × 40) [vendor spec]"; "rank: 20 × x4 chips or 10 × x8 chips [model]"; "up to 2 modules per channel
[vendor spec]". Customer line: "DRAM can be 50 % of server cost (Microsoft Azure) [paper]". Source line: "Sources:
JEDEC DDR6 preview coverage (DDR5 dimensions), Rambus, ServeTheHome, AMD EPYC 9005 datasheet; Li et al., ASPLOS 2023".

### 2.2 Every load reflects (target 1:10)
**Claim.** Every chip and slot on a wire reflects part of the signal, so sharing costs speed.

**Narration**

A shared wire has a price.
A pulse travelling down the bus passes every slot and every chip on its way. [F34]
Each one hangs off the line as a short branch, a stub, and reflects part of the pulse back. [F34]
At the receiver, a resistor called termination absorbs what arrives. [F35]
The receiver still sees the sum: the clean pulse plus its echoes.
An eye diagram overlays thousands of bits; the open space in the middle is the margin for telling a one from a zero. [F36]
On a DDR4 server at twenty-four hundred megatransfers per second, meaning million bits per second on each wire, the measured read eye had about one hundred and sixty millivolts of margin with one module per channel. [F37]
With two modules it fell to about one hundred, and with three, to under sixty. [F37]
So platforms slow down as modules are added: one current server platform runs sixty-four hundred with one module per channel and fifty-two hundred with two. [F38] (TV)
And the fastest server memory today runs only one module per channel. [F39]
Sharing buys capacity, and the bill is speed.

**On screen.** A pulse travelling down a bus with three slots; an echo returning from each slot; termination at the
end absorbing the remainder. An eye diagram closing in three steps with a margin ruler: "read eye margin, DDR4-2400,
32 GB 2Rx4 RDIMM, measured: 159 mV (1 per channel), 103 mV (2), 56 mV (3) [vendor white paper]". A rate dial stepping
down: "Xeon 6: 6,400 MT/s (1 per channel) → 5,200 MT/s (2 per channel) [press]". Line: "DDR5-8000 RDIMM and
MRDIMM-12800: one module per channel only [vendor spec]". On-screen note for production: the pulse and eye are a
schematic echo of the measured margins (S03 pending: replace with the channel model's pulse and eye if it validates).
Source line: "Sources: IDT and Micron, DDR4 LRDIMM white paper, 2016; ServeTheHome 2026; AMD EPYC 9006 white paper".

### 2.3 One chip listens for the module (target 0:50)
**Claim.** The first fix buffers the command wires: one chip listens for the whole module.

**Narration**

The first fix starts with the command wires.
On a module with twenty or forty chips, every command, address and clock wire has to reach every chip. [F40]
A registering clock driver, the RCD, takes those wires from the processor, re-times them, and drives them out again to the chips. [F41]
The processor now sees one load per module on its command wires instead of tens. [F41]
That is a registered module, an RDIMM, the standard server module.
The cost is one more chip, about a clock of extra delay, and a new RCD design for every speed step from forty-eight hundred to ninety-six hundred megatransfers per second. [F42]
The data wires are not buffered: each one still runs straight to the chips, so every rank and every module still loads it. [F43]

**On screen.** Command wires fanning out to 20 chips, then collapsing into one RCD in the middle of the module; the
data wires stay direct from edge to chips. Labels: "host sees 1 command load per module instead of 10–40 chip inputs
[vendor spec; count = model]"; "RCD generations: 4800, 5600, 6400, 7200, 8000, 9600 MT/s [vendor spec]"; "latency:
about one clock [estimate]". Source line: "Sources: Rambus product pages and blog; IDT and Micron 2016".

### 2.4 Buffer the data too (target 0:40)
**Claim.** The second fix buffers the data wires too, for capacity, and DDR5 mostly stopped needing it.

**Narration**

The second fix buffers the data wires as well.
A load-reduced module, the LRDIMM, adds data buffers at the module's edge, so the bus sees one buffer instead of several ranks of chips. [F44]
In DDR4 with three modules per channel, buffered modules ran at twenty-four hundred instead of twenty-one hundred, and their eye kept more margin. [F45]
The price is the buffer's delay, power and cost on every access.
DDR5 server platforms mostly stopped needing it: the third module slot went away, and capacity came from bigger dies and stacked packages. [F46]
Remember this buffer; it comes back.

**On screen.** Nine small buffers appear along the module edge; three loaded slots run again; then the slots thin out
to one. Labels: "3 modules per channel: RDIMM 2,133 MT/s, LRDIMM 2,400 MT/s; read eye 56 → 84 mV [vendor white
paper]"; "AMD EPYC 9004 supported list: RDIMM, 3DS RDIMM [press]". Source line: "Sources: IDT and Micron 2016;
ServeTheHome 2023".

### 2.5 DDR5 rebuilds the module (target 1:00)
**Claim.** DDR5 rebuilt the module: two half-width channels, its own power supply, and error correction at two levels.

**Narration**

DDR5 rebuilt the module itself.
It split the sixty-four data wires into two independent sub-channels of thirty-two, each delivering a full sixty-four-byte burst. [F47]
So two requests can be in flight on one module at once.
It moved power regulation onto the module: a power management chip, the PMIC, makes the chips' voltages from twelve volts right beside them. [F48]
And it added error correction, ECC, at two levels: extra check bits that let flipped bits be found and fixed. [F49]
Inside each DDR5 die, on-die ECC adds eight check bits to every hundred and twenty-eight data bits and fixes a single flipped bit before the data leave the chip. [F50]
On the module, extra chips store check bits for the whole path, and with narrow four-bit chips, a server can survive the failure of an entire chip. [F51]
The cost: each thirty-two-bit sub-channel carries eight check bits, so a quarter more DRAM goes to protection, against an eighth in DDR4. [F52]

**On screen.** The 64-wire bus splits into two 32-wire halves, each with 8 check wires; a PMIC drops onto the module
("12 V in (servers), 5 V (PCs) [vendor spec]"). One bit flips inside a die and is fixed there ("on-die ECC: 128 data
+ 8 check bits [vendor spec]"). A whole chip goes dark and its data are rebuilt from the others ("single-device data
correction on DDR5 RDIMM, x4 chips [vendor spec]"). Bars from zero, "check bits per data bit": DDR4 8/64 = 12.5 %;
DDR5 16/64 = 25 % [model]. Source line: "Sources: Micron DDR5 white paper; Rambus; ServeTheHome; AMD EPYC 9006 white
paper; Lenovo Press".

### 2.6 PCs: the clock, then the socket (target 0:40)
**Claim.** In PCs the first thing to fail was the clock, and the socket itself is being replaced.

**Narration**

On PC modules, the first signal to fail at higher speed was the clock.
A PC module has no RCD, so the processor's clock fans out to every chip and arrives degraded. [F53]
From around sixty-four hundred megatransfers per second, PC modules add a clock driver, the CKD, which re-drives only the clock. [F54] (TV)
These are the CUDIMM and the CSODIMM.
The laptop socket is being replaced too: CAMM2, a JEDEC standard since 2023, is a module that lies flat and is pressed onto pads by a compression connector, with short paths and no edge-card stubs. [F55]

**On screen.** A clock wire fanning to eight chips, its edges sagging; one small driver chip restores them. Label:
"client clock driver (CKD): required from about DDR5-6400 [JEDEC via press]". A SODIMM socket morphs into a flat pad
array with a module screwed down on top: "CAMM2, JESD318, December 2023: one or two channels per module [JEDEC]".
Source line: "Sources: JEDEC press releases (2023, 2024), as reprinted".

### 2.7 The buffer returns (target 1:10)
**Claim.** Core counts outran the bus; the answer was fewer DIMMs per wire, more channels, and then two ranks
multiplexed onto one fast link.

**Narration**

In servers, cores multiplied faster than memory channels.
In one processor maker's table, bandwidth per core fell from about five gigabytes per second in 2017 to about three in 2024, as cores per socket went from thirty-two to a hundred and ninety-two. [F56]
The first answers: one module per channel, then more channels, sixteen per socket in the newest servers. [F57]
Then a trick: the DRAM cannot run faster, but a short link to a buffer on the module can. [F58]
A multiplexed-rank module, the MRDIMM, puts two ranks behind a multiplexing RCD and ten data buffers. [F59]
Each rank runs at sixty-four hundred, the two take turns, and the buffers interleave their bursts onto the channel at twelve thousand eight hundred. [F60]
That is about a hundred gigabytes per second per channel, twice a standard module at sixty-four hundred. [F60]
On one two-socket server, swapping DDR5-8000 modules for MRDIMMs raised measured bandwidth from about twelve hundred to nineteen hundred gigabytes per second. [F61]
The data buffer, invented for capacity, came back for bandwidth.
Its price: eleven logic chips per module, more power, a higher price per gigabyte, and one module per channel. [F62]

**On screen.** Cores multiplying on a die while per-core bars shrink: "GB/s per core: 5.3 (2017, 32 cores, 8 × DDR4-2666)
→ 3.2 (2024, 192 cores, 12 × DDR5-6400) [vendor spec]". Channel count 12 → 16. Two ranks each send a burst; ten small
buffers interleave them onto a wire running twice as fast: "2 ranks × 6,400 MT/s → host link 12,800 MT/s; 102.4 GB/s
per channel against 51.2 [vendor spec]"; "1 MRCD + 10 MDB per module [vendor spec]". Measured bars: "STREAM, 2 sockets:
1,201 GB/s (DDR5-8000 RDIMM) → 1,901 GB/s (MRDIMM-12800) [press, measured]". Source line: "Sources: AMD EPYC 9006 white
papers; Rambus; StorageReview, November 2026".

### 2.8 Capacity behind one load (target 0:40)
**Claim.** Capacity now comes from stacking behind one load; the shared wire's price is pins and energy.

**Narration**

Capacity now comes from stacking dies behind a single load.
In a 3DS package, several DRAM dies are stacked and joined by through-silicon vias, or TSVs: copper columns running through each thinned die. [F63]
Only the bottom die talks to the bus, so the whole stack counts as one load. [F63]
One announced 512-gigabyte module draws sixteen watts, against forty-four for four modules of 128 gigabytes. [F64]
The shared wire's price is pins, more than a hundred and sixty processor pins per channel, and energy, which the next act measures. [F65]
On our job, a twelve-channel DDR5-6400 socket delivers about six hundred gigabytes per second: at most about nine tokens per second. [F66]

**On screen.** Dies stacking inside one package; TSVs light; the bus sees one load. Labels: "512 GB 3DS RDIMM: 16.0 W
against 4 × 128 GB: 44.2 W (announced September 2026; volume 2H 2027) [vendor spec via press]"; "> 160 processor pins
per DDR channel [paper]"; "0.8 GB/s per data pin at 6,400 MT/s [model]". Wire card for DDR5 RDIMM completes: "64 + 16
wires × 6.4 Gb/s; up to 4 ranks per wire (2 modules × 2 ranks); board traces + connector; 1.1 V; 51.2 GB/s and
16–256 GB per module; serviceable: yes". Job
counter: "12 × DDR5-6400: 614 GB/s → at most 8.7 tokens/s; fits [model]". Source line: "Sources: Tom's Hardware,
September 2026; Cho et al., 2023; AMD EPYC 9005 datasheet".

---------------------------------------------------------------------------------------------------------------------

## Act 3. The private wire: GDDR and LPDDR (5.0 min)

### 3.1 One chip per wire (target 1:00)
**Claim.** Give every wire exactly one chip, solder it beside the processor, and the pin runs four times faster.

**Narration**

Now remove the sharing.
Give every data wire exactly one chip, solder that chip next to the processor, and remove the connector. [F67]
That is graphics memory, GDDR.
With no slots, no stubs and no second rank on the line, each pin can run much faster: twenty-eight gigabits per second in today's GDDR7 graphics cards, against six point four for a DDR5-6400 pin. [F68]
Each pin is trained when the system starts: the processor searches for the centre of that pin's eye, in time and in voltage, wire by wire. [F69]
The data travel with their own forwarded clock, so clock and data see the same path. [F70]
One thirty-two-bit GDDR7 chip at that rate delivers a hundred and twelve gigabytes per second. [F71]
A large graphics processor rings itself with sixteen of them: five hundred and twelve wires and about eighteen hundred gigabytes per second. [F72]
That is nearly three times a whole twelve-channel server socket, from one board. [F72]

**On screen.** The DIMM bus dissolves; sixteen chips ring a processor, each on its own short traces; the eye opens wide.
Labels: "28 Gb/s per pin (GDDR7, RTX 5090) against 6.4 Gb/s (DDR5-6400) [vendor spec]"; "per-pin training, forwarded
data clock (WCK) [vendor spec]"; "one x32 chip: 32 × 28 ÷ 8 = 112 GB/s [model]"; "16 × 32-bit = 512 wires → 1,792 GB/s
[vendor spec]" beside "server socket 614 GB/s". Wire card for GDDR7 fills: wires × rate, "1 chip per wire", "a few cm
(estimate)", soldered. Source line: "Sources: NVIDIA RTX Blackwell whitepaper; Micron TN-ED-03; JEDEC GDDR7 release".

### 3.2 Three levels (target 1:00)
**Claim.** Past a certain rate it pays to send more than one bit per symbol, and three levels beat four.

**Narration**

Past a certain speed, the wire itself becomes the limit, and it pays to carry more than one bit in each symbol.
Ordinary signalling, called NRZ, uses two levels and carries one bit per symbol. [F73]
Four levels, called PAM4, carry two bits per symbol, so the symbol rate halves; a proprietary GDDR6X used them from 2020. [F74]
But with the same total swing, four levels leave each decision only a third of it. [F75]
GDDR7, a JEDEC standard since 2024, chose three levels instead: PAM3, which carries three bits in every two symbols. [F76]
Each of its eyes is half the swing, taller than PAM4's third, at a symbol rate only a third higher than PAM4's. [F75]
At twenty-eight gigabits per second, a PAM3 pin changes level about nineteen billion times a second instead of twenty-eight. [F77]
On a circuit board, noise and reflections limit the link more than loss does, so the taller eye was worth more than the slower symbol. [F78]

**On screen.** One wire, three waveforms stacked: two, three and four levels. Eye heights drawn to scale against the
same swing: NRZ 1, PAM3 ½, PAM4 ⅓ [model]. A symbol clock slowing for the same bit rate: "28 Gb/s: NRZ 28 GBd, PAM3
18.7 GBd, PAM4 14 GBd [model]". Labels: "GDDR6X (Micron, not a JEDEC standard, 2020): PAM4 [vendor spec]"; "GDDR7,
JESD239, March 2024: PAM3, 3 bits per 2 symbols [JEDEC]". Source line: "Sources: JEDEC GDDR7 release; NVIDIA RTX
Blackwell whitepaper; Hollis et al., Signal Integrity Journal 2019".

### 3.3 The price is capacity (target 0:45)
**Claim.** The price is capacity: one chip per wire means the bus width caps how much memory there can be.

**Narration**

The price is capacity.
One chip per wire means the width of the bus caps the number of chips. [F79]
Clamshell mode stretches the cap: two chips, on the front and back of the board, share one channel's command wires and take half its data wires each. [F80]
Capacity doubles, and bandwidth does not. [F80]
With three-gigabyte chips on a five-hundred-and-twelve-bit bus, that tops out at thirty-two chips and ninety-six gigabytes. [F81]
On our job, a thirty-two-gigabyte graphics card cannot hold the model at all. [F82]
A ninety-six-gigabyte workstation card can, at most about twenty-five tokens per second. [F82]
And none of it can be upgraded later, because every chip is soldered beside the processor.

**On screen.** The board flips to show chips on the back; a capacity bar stops at 96 GB. Formula: "capacity =
(bus bits ÷ 32) × 2 (clamshell) × chip size = 16 × 2 × 3 GB = 96 GB [model]"; "RTX PRO 6000: 96 GB, 512-bit, 1,792 GB/s
[vendor spec]". The 70 GB block fails to fit in a 32 GB card, fits in the 96 GB card; job counter "at most 25 tokens/s
[model]". Source line: "Sources: Micron TN-ED-03 (clamshell); NVIDIA RTX Blackwell PRO whitepaper".

### 3.4 LPDDR spends the wire on energy (target 1:00)
**Claim.** LPDDR takes the same private wire and spends it on energy: half a volt, and a zero costs nothing.

**Narration**

Phone memory, LPDDR, takes the same private wire and spends it on energy instead of speed.
Its signals swing half a volt, against one point one volts for DDR5. [F83]
Its lines are terminated to ground, so a zero draws no current; DDR5's are terminated to the supply, so there the zero is the costly level. [F84]
Per wire, terminating the costly level takes about three milliwatts in LPDDR5X and about fifteen in DDR5. [F85]
Idle costs differ even more: the I/O of one DDR5 chip can draw about eighty milliwatts doing nothing, an LPDDR5X channel about a third of a milliwatt. [F86]
Narrow sixteen-bit channels, a separate fast clock used only for data, and deep sleep states do the rest. [F87]
Counting the same things for both, our model puts LPDDR5X beside a processor at about five picojoules per delivered bit, and a DDR5 server module at about twenty to thirty. [F88]
The price is reach: a wire this quiet has no margin for long traces or a socket.

**On screen.** Two waveforms to scale, 1.1 V and 0.5 V [vendor spec]. Current arrows flowing only on the costly level:
"DDR5 (terminated to VDDQ): a 0 draws current, 1.1² V² / 82 Ω = 14.8 mW per wire; LPDDR5X (terminated to ground): a 1
draws current, 0.5² V² / 88 Ω = 2.8 mW [model on datasheet values]". Idle bars: "I/O rail standby: DDR5 chip 80 mW,
LPDDR5X channel 0.3 mW (datasheet maxima) [vendor spec]". Energy bars from zero, title "energy per delivered bit, reads at
full load; counts DRAM + I/O + module chips + host PHY + regulator loss [model from datasheet currents]": DDR5 RDIMM
21.9 (x8) – 32.5 (x4) pJ/bit; LPDDR5X on package 4.6; LPDDR5X on a module (LPCAMM2/SOCAMM) 6.5. Optional: phone asleep,
"self refresh ≈ 0.8 mW per GB at 25 °C, typical [estimate from datasheet]". Source line: "Sources: Micron DDR5 and
LPDDR5X datasheets; our energy model (DRAMPower equations)".

### 3.5 Many private channels on the package (target 0:35)
**Claim.** With enough private channels in the package, phone memory reaches graphics-card bandwidth, and the capacity
is fixed when the package is built.

**Narration**

Put enough of these private channels on the processor's package, and phone memory reaches the bandwidth of a mid-range graphics card. [F89]
A laptop processor with its memory on the package reaches five hundred and forty-six gigabytes per second, [F90] (TV) and a server processor reaches five hundred and twelve, in about sixteen watts for the memory. [F91]
On our job, that laptop's 128 gigabytes hold the model, at most about eight tokens per second. [F92]
The price: the capacity is fixed on the day the package is built, and every channel needs pins along the processor's edge. [F93]

**On screen.** Memory packages slide onto the processor package; channel count ticks upward; no socket anywhere.
Labels: "laptop SoC, memory on package (LPDDR5X per press): 546 GB/s, up to 128 GB [vendor spec]"; "server CPU, LPDDR5X on module with the
CPU: 512 GB/s (120 or 240 GB); 'up to 500 GB/s in only about 16 W' [vendor spec]"; reference tick "mid-range graphics
card: 448–672 GB/s [vendor spec]". Job counter: "546 GB/s → at most 7.7 tokens/s; fits [model]". Source line: "Sources:
Apple newsroom 2024; NVIDIA Grace tuning guide; NVIDIA GeForce specifications; Sony PS5 specifications".

### 3.6 A connector after all (target 0:40)
**Claim.** A low-swing wire had no margin for a connector; a flat compression connector gave LPDDR a module, first for
laptops, then for servers.

**Narration**

A half-volt wire has little margin for a connector, so LPDDR was soldered down.
The flat compression connector changed that. [F94]
LPCAMM2, part of the CAMM2 standard, puts a hundred and twenty-eight bits of LPDDR5X on four packages in one laptop module. [F94]
For servers, SOCAMM2, a JEDEC standard nearing completion in late 2025, runs up to nine point six gigabits per pin where signal integrity allows: about a hundred and fifty gigabytes per second per module. [F95] (TV) [F96]
Servers also need error correction, and an LPDDR channel has no spare chip for it: one server lists 768 gigabytes raw and 720 usable. [F97]
LPDDR6 carries it inside the burst: 288 bits, of which 256 are data. [F98]

**On screen.** A module pressed flat onto pads and screwed down beside a laptop processor ("LPCAMM2: 128-bit LPDDR5X,
4 packages; JESD318 [JEDEC; vendor spec]"); a second, longer module beside a server processor ("SOCAMM2: up to 9.6 Gb/s
'where platform signal integrity allows'; JESD328 nearing completion, October 2025 [JEDEC via press]"; "153.6 GB/s per
module [vendor spec]"). One sixteenth of a capacity bar shaded "set aside": "768 GB raw, 720 GB usable [vendor spec]".
A burst drawn as 12 lanes × 24 beats = 288 bits, 32 of them shaded: "LPDDR6 (JESD209-6, July 2025) [press]". Wire card
for LPDDR5X fills (on package and on module). Source line: "Sources: JEDEC releases (reprinted); Micron LPCAMM2 brief;
Samsung SOCAMM2 page; NVIDIA Vera tuning guide; Keysight via Power Systems Design".

---------------------------------------------------------------------------------------------------------------------

## Act 4. Thousands of short wires: HBM (5.5 min)

### 4.1 Wide and slow (target 0:50)
**Claim.** The other way to get bandwidth is many slow wires; it was tried on a phone and failed on cost, then
succeeded beside a graphics processor.

**Narration**

There is a third way to get bandwidth: many slow wires.
It was first tried for phones: Wide I/O 2, a JEDEC standard from 2014, stacked a DRAM die on the phone processor with about five hundred data wires at about a gigabit per second each, up to sixty-eight gigabytes per second. [F99]
It found no volume market. [F99]
In 2012, the vias through the silicon were estimated at forty percent or more of a stacked device's cost, and the heat had no clear answer. [F100]
The same idea then succeeded beside a large graphics processor. [F101]
The first high bandwidth memory, HBM, standardized in 2013, used 1,024 wires at one gigabit per second: 128 gigabytes per second per stack. [F101]
Its first product shipped in 2015. [F101]

**On screen.** A DRAM die stacked on a phone processor greys out ("Wide I/O 2, JESD229-2, 2014: up to 68 GB/s per die,
≈ 512 data wires [JEDEC via press; width = estimate]"; "TSVs ≥ 40 % of device cost, 2012 [press]"). The idea moves
beside a large die; a wall of 1,024 thin wires: "HBM, JESD235, 2013: 1,024 × 1 Gb/s = 128 GB/s per stack; first
product 2015 [JEDEC via secondary source]". Source line: "Sources: eeNews Europe 2014; Semiconductor Engineering 2012;
Wikipedia summary of JESD235".

### 4.2 Silicon under both (target 1:00)
**Claim.** A thousand wires fit only on silicon and only over millimetres, which is also why they are cheap to drive.

**Narration**

A thousand wires per stack cannot cross a circuit board. [F102]
So the processor and the memory stack sit side by side on a slab of silicon, an interposer, wired like the top layers of a chip. [F103]
They connect to it through microbumps, tiny solder joints a few tens of micrometres apart. [F103] (TV)
The wires between them are micrometres wide and only millimetres long. [F103] (TV)
A wire that short needs little drive and no heavy equalization, so HBM3 signals swing only four tenths of a volt. [F104]
In one detailed model of HBM2, crossing the interposer cost about three tenths of a picojoule per bit. [F105]
The pins are slow: an HBM3E pin in a current accelerator runs below eight gigabits per second, against twenty-eight for GDDR7. [F106]
But there are a thousand of them per stack, and eight stacks in one accelerator package. [F106]
The interposer, more than the DRAM, is what makes this possible.

**On screen.** Cross-section: processor and stack on a silicon slab, on an organic substrate. Zoom to the interposer
wires, drawn to scale beside one board trace. Labels: "microbumps ≈ 55 µm pitch, lines ≈ 2 µm [paper, snippet]";
"HBM3 host signalling 0.4 V [JEDEC]"; "HBM2 model: interposer hop 0.3 pJ/bit [paper]"; "HBM3E in an 8-stack accelerator:
1 TB/s per stack ÷ 1,024 pins = 7.8 Gb/s per pin [model]; GDDR7 28 Gb/s [vendor spec]". Wire card for HBM3E fills.
Source line: "Sources: Rambus; Fujitsu Sci. Tech. J. (Shinko interposer); JEDEC HBM3 release; O'Connor et al., MICRO 2017;
NVIDIA Blackwell Ultra blog".

### 4.3 The stack (target 1:00)
**Claim.** A stack is memory dies on a base die joined by vertical vias; adding dies adds capacity, not bandwidth.

**Narration**

An HBM stack is a pile of memory dies on a base die. [F107]
The dies are thinned and joined by thousands of TSVs; one HBM4 part has more than twenty thousand. [F108]
The base die holds the interface to the processor, plus test and repair logic. [F109]
In HBM3, the stack's 1,024 data wires form sixteen independent channels, each split into two thirty-two-bit pseudo-channels that share commands but work independently. [F110]
Each pseudo-channel still delivers the thirty-two-byte atom. [F110]
Inside the stack, a group of dies covers all the channels as one rank, and more dies add more ranks taking turns on the same vertical wires. [F111]
So height adds capacity, not bandwidth.
One accelerator used eight-high stacks for 192 gigabytes; its successor used twelve-high stacks for 288. [F112]
Both deliver eight terabytes per second. [F112]

**On screen.** Dies descend onto a base die; TSV columns light ("> 20,000 TSVs in one HBM4 part, 12.8 × 11 mm, 775 µm
tall [press]"). The 1,024 wires split into 16 channels and 32 pseudo-channels of 32 bits ("BL8 × 32 bits = 32 B
[JEDEC; vendor spec]"). Four more dies are added: the capacity bar grows, the bandwidth bar does not: "8 stacks of
8-high: 192 GB, 8 TB/s; 8 stacks of 12-high: 288 GB, 8 TB/s [vendor spec]". Source line: "Sources: ServeTheHome on SK
hynix at Hot Chips 2026; JEDEC HBM3 release; Synopsys HBM3 bulletin; NVIDIA Blackwell Ultra blog".

### 4.4 Where the energy goes (target 0:50)
**Claim.** Most of the energy of the "close" memory is spent inside the stack, not on the trip to the processor, and
it is now a third of the accelerator's power.

**Narration**

Close is not the same as cheap in energy.
In that HBM2 model, a bit costs about four picojoules: one point two to open its row, two point two to cross the die and descend the stack, and only three tenths to reach the processor. [F105]
On today's HBM3E, our model built on a measurement gives the same picture: more than eighty percent of a bit's energy is spent before it leaves the stack. [F113]
On one accelerator, measured memory power averaged about two hundred and fifty of its seven hundred watts, about a third. [F114]
Per bit, that is more than LPDDR5X beside a processor. [F88]
Nor is close memory quick to answer: graphics processors wait several hundred nanoseconds for their memory, against about a hundred and ten for a server processor's DDR5. [F115] (TV)

**On screen.** A bit's path coloured by energy: a long bright run across the die and down the vias, a short dim hop
across the interposer. Stacked bar: "HBM2 model: 1.21 (open row) + 2.24 (across die and stack) + 0.3 (interposer) ≈ 3.9
pJ/bit [paper]". Second bar: "HBM3E, one scope with the other families: ≈ 7.1 pJ/bit; hop to the processor ≈ 1.2
[model anchored to measurement]". A power pie: "H200 HBM3E: 248 W of 700 W (≈ 35 %), 6.9 pJ/bit delivered at 94 % of
peak [paper, measured]". Latency strip: "GDDR6 GPU 320–370 ns (measured), HBM2e GPU ≈ 370–400 ns (converted from
clocks), CPU local DDR5 114 ns [paper]". Source line: "Sources: O'Connor et al., MICRO 2017; Olgun et al., arXiv 2026;
our energy model; Lin et al. 2025; Luo et al. 2025; Liu et al. 2024".

### 4.5 Bounded on every side (target 0:55)
**Claim.** Stacking is bounded on every side: die edge, height, yield and wafers.

**Narration**

Stacking is bounded on every side.
Width: stacks can sit only along two edges of the processor die, about two stacks per twenty-five millimetres of edge. [F116]
That usable edge is called the beachfront.
Height: the stack must stay level with the processor, under seven hundred and seventy-five micrometres for up to sixteen dies, about forty-five micrometres per layer. [F117]
Yield: one bad die can scrap a whole stack; at ninety-nine percent per layer, eight high yields ninety-two percent and twelve high eighty-seven. [F118]
Density: the vias and wide datapaths take area, so one maker's HBM3 die held about half the bits per square millimetre of its DDR4 die. [F119]
Together, a bit of HBM uses about three times the wafer of a bit of DDR5. [F120]

**On screen.** Stacks crowd two edges of a processor die and run out of room ("≈ 2 stacks per 25 mm of edge [vendor
claim; analyst]"). A height gauge at 775 µm with 16 dies plus a base die ("JEDEC limit raised 720 → 775 µm; ≈ 45 µm per
layer [press; model]"). A yield bar shrinking per layer ("0.99ⁿ: 92 % at 8, 87 % at 12 [analyst illustration]").
Density bars: "SK hynix HBM3 0.16 Gb/mm², SK hynix D1z DDR4 0.296 Gb/mm² [analyst]". One wafer of HBM beside three of
DDR5 for the same bits ("≈ 3× wafer per bit [press, several sources]"). Source line: "Sources: SemiAnalysis 2025;
Electronic Design 2026 (Eliyan); TrendForce 2025; Micron at Hot Chips 2026 via Tom's Hardware; Seoul Economic Daily".

### 4.6 Wider, and narrower (target 0:50)
**Claim.** The newest standard doubles the wires and puts a logic chip under the memory, and a sibling goes back to
fewer, faster wires to gain reach.

**Narration**

The newest standard, HBM4 in 2025, doubles the wires to 2,048 at up to eight gigabits per second: two terabytes per second per stack. [F121]
Its base die moves to a logic process, where routing that many wires at lower voltage is easier. [F122]
And a sibling goes the other way: SPHBM4, standardized in 2026, uses 512 wires, each four times faster, behind a base die that serializes them. [F123]
That fits an ordinary organic package with longer reach, so more stacks could surround a processor; no product had been announced by late 2026. [F123] (TV)
On our job, an accelerator with 288 gigabytes at eight terabytes per second reaches at most about a hundred and thirteen tokens per second. [F124]

**On screen.** The base die changes colour to "logic process (12 nm to 4 nm class) [press]"; the wires double: "HBM4,
JESD270-4, April 2025: 2,048 × 8 Gb/s = 2 TB/s per stack; VDDQ down to 0.7 V [JEDEC]". Then a variant: a quarter of the
wires, each four times faster, stretching farther across an organic substrate: "SPHBM4, JESD330-4, July 2026: 512 data
signals, 4:1 serialization, organic substrate [JEDEC]; reported reach up to 20 mm [press, snippet]; no product
announced as of December 2026". Job counter jumps: "8 TB/s, 288 GB → at most 113 tokens/s; 4.8 TB/s, 141 GB → at most 68
[model]". Source line: "Sources: JEDEC releases 2025 and 2026 (reprinted); Tom's Hardware on TSMC/GUC base dies;
NVIDIA; Olgun et al. 2026".

---------------------------------------------------------------------------------------------------------------------

## Act 5. Past both ends of the ladder (3.5 min)

### 5.1 A serial link (target 1:10)
**Claim.** When pins and slots run out, memory goes behind a serial link with its own controller: capacity for bytes
that are mostly idle, at the price of latency.

**Narration**

When pins and slots run out, memory moves behind a serial link.
A DDR channel needs more than a hundred and sixty processor pins; a serial lane needs four, and carries about four times the bandwidth per pin. [F125]
It also runs both ways at once, while a DDR bus must turn around between reads and writes: in our simulation, a DDR5 channel with half writes lost up to a fifth of its bandwidth. [F125] [F126]
CXL memory moves the memory controller off the processor to the far end of the link, onto a device that drives ordinary DDR5. [F127]
The price is latency: about a hundred and fifteen nanoseconds for local DDR5, and two hundred and fifteen to two hundred and seventy for measured CXL expanders. [F128]
The link is not the slow part: a port round trip measured twenty-five nanoseconds, and an earlier IBM serial memory added under ten. [F129]
The rest is controller and protocol.
Energy rises too: about thirty watts per expander module, around a hundred picojoules per bit. [F130]
So why accept it?
In one large cloud, half of the memory rented to virtual machines was never touched, and idle bytes do not need a fast path. [F131]

**On screen.** A wide parallel bus replaced by a few fast differential pairs running to a drive bay; a controller chip
there fans out to ordinary DDR5. Labels: "> 160 pins per DDR channel; 4 pins per serial lane; ≈ 4× bandwidth per pin
[paper]"; "DDR5-6400, 50 % writes: 82 % of peak [sim]; serial lane: full duplex". Latency bar split into parts: "local
DDR5 114 ns; CXL expanders 214–271 ns [paper, measured]; CXL port round trip 25 ns [paper]; IBM OMI < 10 ns added
[vendor spec]". Energy: "E3.S module 27–31 W at 36 GB/s [vendor spec] → ≈ 90–120 pJ/bit [model]". Line: "Azure: half
of VM memory untouched (median) [paper]". Wire card for CXL fills. Source line: "Sources: Cho et al. 2023; our
simulation; Liu et al., ASPLOS 2025; Li et al., ASPLOS 2023; IBM Hot Chips 2020; Micron CZ120 via StorageReview".

### 5.2 Flash (target 0:40)
**Claim.** Farther out still, flash holds what is read often and written rarely.

**Narration**

Farther out still is flash.
A flash cell stores charge in a transistor that sits in a string of hundreds, so reading one means driving long wires and sensing a faint current through the whole string. [F132]
A random read from a data-centre drive takes about seventy microseconds, against tens of nanoseconds for DRAM. [F133]
Every write wears the cell, so flash suits data written rarely and read often, such as saved conversation context. [F134]
A planned variant, High Bandwidth Flash, stacks flash dies like HBM; its maker targets 512 gigabytes and 1.6 terabytes per second per stack, with first samples in 2027. [F135] (TV)

**On screen.** A shelf behind the memory: large, slow to answer, marked "read mostly". A NAND string drawn with its
read path. Labels: "enterprise TLC SSD, 4 KiB random read ≈ 70 µs [vendor spec]"; "KV cache tiers: GPU HBM → CPU DRAM →
local SSD [vendor spec]"; "High Bandwidth Flash (planned): 512 GB and up to 1.6 TB/s per stack; first samples 2027
(SanDisk, August 2026) [vendor target via press]". Source line: "Sources: SanDisk SN861 datasheet; NVIDIA Dynamo docs;
StorageReview and The Register, 2026".

### 5.3 No wire at all (target 0:50)
**Claim.** At the other end there is no wire at all: memory on the processor itself, fastest and far too large per bit.

**Narration**

At the other end there is no wire at all: memory on the processor itself.
On-chip SRAM holds a bit in six transistors and no capacitor, so it needs no refresh and has no row to open. [F136]
It is fast and frugal: reading it costs a small fraction of the energy of reading DRAM. [F137]
But it is large: a leading SRAM block packs about thirty-eight megabits per square millimetre, and a DRAM die roughly ten times as many. [F138] (TV)
One rack of 256 SRAM-based inference chips holds 128 gigabytes, less than one accelerator's 288 gigabytes of HBM. [F139] (TV)
A processor the size of a whole wafer holds 44 gigabytes. [F140]
SRAM buys speed and pays in area.

**On screen.** A six-transistor cell beside a one-transistor cell, to scale. Labels: "45 nm: 32-bit read from 32 KB SRAM
5 pJ, from off-chip DRAM 640 pJ [paper]"; "SRAM macro 38.1 Mb/mm² (2 nm, ISSCC 2025) [paper]; DRAM die ≈ 431 Mb/mm²
(16 Gb, 1b node) [estimate]". 256 chips' SRAM poured into a cup smaller than one accelerator's HBM: "LPX rack: 256 LPUs,
128 GB SRAM [vendor spec]; one B300: 288 GB HBM3E [vendor spec]"; "wafer-scale engine: 44 GB SRAM [vendor spec]".
Source line: "Sources: Han et al., ISCA 2016; TSMC at ISSCC 2025; TechInsights (DRAM die size); NVIDIA LPX page;
Cerebras".

### 5.4 Compute in the memory (target 0:50)
**Claim.** Or leave the bits where they are and send the arithmetic in; it costs bits and good transistors.

**Narration**

Or leave the bits where they are, and bring the arithmetic to them.
Processing in memory places small compute units beside the banks, so the data never cross the narrow exit. [F141]
The GDDR6-based die from earlier works this way: its compute units see five hundred and twelve gigabytes per second, while its pins carry thirty-two. [F26] (TV)
The costs are bits and transistors.
In one HBM-based design, each compute die held four gigabits where a standard die held eight. [F142] (TV)
And logic built in a DRAM process is weak: one designer called its transistors three times slower and its logic ten times less dense. [F143]
So these units do simple multiply-adds, not general computing.
A first JEDEC standard for it, for LPDDR6, was nearing completion in 2026. [F144] (TV)

**On screen.** The die from scene 1.4 returns: small multipliers appear beside each bank, and the thin exit stream is no
longer the limit; half the cells of one die vanish to make room. Labels: "GDDR6-AiM: 512 GB/s used inside, 32 GB/s at
the pins [vendor spec]"; "HBM-PIM die: 4 Gb where 8 Gb stood [press]"; "DRAM-process logic: '3x slower transistors',
'logic 10 times less dense' [vendor]"; "LPDDR6 PIM standard: nearing completion (JEDEC, 2026) [JEDEC via press]".
Source line: "Sources: SK hynix Hot Chips 2024; Samsung via Tom's Hardware 2021; UPMEM Hot Chips 2019; JEDEC 2026".

---------------------------------------------------------------------------------------------------------------------

## Act 6. All the wires in one machine (3.0 min)

### 6.1 Every rung at once (target 1:10)
**Claim.** A large AI system uses every rung at once, buying bandwidth where it needs bandwidth and capacity where it
needs capacity.

**Narration**

A large AI system uses every rung of this ladder at once.
Take one public example: a rack of seventy-two graphics processors and thirty-six CPUs. [F145]
It holds twenty terabytes of HBM3E with up to five hundred and seventy-six terabytes per second, and seventeen terabytes of LPDDR5X with fourteen. [F145]
Two tanks of nearly equal size, with very different pipes.
The HBM can be read end to end about thirty times a second; the LPDDR, about once. [F146]
Behind them, flash holds saved context, and some systems add SRAM accelerators for the fastest replies. [F147]
For our job the split makes sense.
Capacity sets how many conversations fit beside the model. [F148]
Bandwidth sets how fast each one runs. [F148]
So the system buys bandwidth where it needs bandwidth, and capacity where it needs capacity.
The same reasoning puts CXL memory behind cloud servers, where most bytes sit idle. [F131]

**On screen.** The ladder laid on its side as tiers of one machine: SRAM, HBM, LPDDR, (CXL), flash. Two tanks of
nearly equal size with very different pipes: "HBM3E: 20 TB, up to 576 TB/s; LPDDR5X: 17 TB, 14 TB/s (GB300 NVL72,
72 GPUs + 36 CPUs) [vendor spec]". Read-all-once clocks: "20 TB ÷ 576 TB/s = 0.035 s; 17 TB ÷ 14 TB/s = 1.2 s [model]".
Second public example in small type: "AMD MI455X (announced): 432 GB HBM4, 23.3 TB/s per GPU [press]". Tier labels:
"KV cache: GPU HBM → CPU DRAM → local SSD [vendor spec]"; "SRAM decode accelerators paired with GPUs [vendor spec]".
One-line remark: "capacity buys batch; bandwidth buys speed per user [model]". Source line: "Sources: NVIDIA GB300 NVL72
and LPX pages; NVIDIA Dynamo docs; ServeTheHome on AMD MI400".

### 6.2 One wafer, four products (target 0:50)
**Claim.** All of these come from the same wafers, and a bit of the widest memory uses about three bits' worth of
wafer, so demand for one moves the price of all.

**Narration**

All of these come from the same kind of wafer, in the same factories. [F149]
A gigabyte of HBM takes about three times the wafer of a gigabyte of standard DRAM, and a gigabyte of GDDR7 about one point seven times. [F120] [F150]
By the end of 2026, HBM was forecast to take about a fifth of all DRAM wafers for under a tenth of the bits. [F151]
Every wafer that becomes HBM is a wafer that does not become DDR5 or LPDDR5X. [F149]
So demand for the widest memory moves the price of all the others.
On the spot market, a DDR4 chip that sold for about a dollar and a half at the end of 2024 sold for about forty dollars two years later; analysts count the shift of wafers to HBM among the causes. [F152] (TV)

**On screen.** One wafer cut four ways: DDR5, LPDDR5X, GDDR7, HBM; the HBM slice yields a third of the bits. Labels:
"wafer per GB against standard DRAM: HBM ≈ 3× [press, several sources; one report says 4×]; GDDR7 1.7× [analyst via
press]"; "HBM, end of 2026 (forecast): ≈ 22 % of DRAM wafer input, ≈ 9 % of bit supply [analyst estimate]". Dated price
line: "DDR4 8 Gb chip, spot: $1.47 (25 Dec 2024) → $40.14 (16 Dec 2026) [press]". Source line: "Sources: Micron at Hot
Chips 2026 via Tom's Hardware; Seoul Economic Daily; TrendForce 2025 and 2026; DRAMeXchange".

### 6.3 One map (target 1:00)
**Claim.** Every memory type is one point on the same map, and the next standards are more moves on it: the cell is
the same, the wire is the choice.

**Narration**

Every memory type ends up as a point on one map: gigabytes against gigabytes per second. [F153]
Divide one by the other and you get the time it takes to read everything once. [F154]
Accelerators and graphics cards read their whole memory in a few hundredths of a second. [F154]
LPDDR on a package or a module takes from a fifth of a second to about a second. [F154]
A fully loaded DDR5 server socket takes several seconds, and a CXL memory card about a minute. [F154]
For our job, reading seventy gigabytes once is the shortest possible time for each token. [F6]
The next standards are more moves on the same map. [F155]
DDR6, previewed by JEDEC in late 2026 and not yet final, widens the module to ninety-six data wires on a shorter board, terminated to ground like LPDDR. [F155] (TV)
Under every one of these sits the same kind of cell.
The cell is the same; what you choose is the wire.

**On screen.** All wire cards fly onto one chart: GB per processor (log axis) against GB/s per processor (log axis),
points coloured by family, with diagonal lines labelled "0.01 s, 0.1 s, 1 s, 10 s, 100 s to read everything once
[model]". Bands: "HBM and GDDR: 0.02–0.05 s; LPDDR on package or SOCAMM: 0.2–1.3 s; DDR5 / MRDIMM socket at full
capacity: 2.5–10 s; CXL add-in card (2–4 TB at 52 GB/s): 40–80 s [model on vendor specs]". DDR6 card in outline only:
"DDR6 (preview, November 2026, not final): 96 data wires, 74 mm module (DDR5: 133 mm), terminated to ground [JEDEC via
press]". The four dies of scene 0.1 return, the same cell under each. Closing title: "The cell is the same. The wire is
the choice." Source line: "Sources: the wire cards of this video; ServeTheHome, HWBusters, TrendForce on the JEDEC DDR6
preview".

---------------------------------------------------------------------------------------------------------------------

## Word count (narration only, markers removed)

Counted 2026-12-15 (fact markers and "(TV)" removed). At 145 words per minute the narration runs about 30.6 minutes;
the total is 3.2 % above the 4,300-word target, inside the ±5 % band.

| Act | Target min | Target words (145 wpm) | Words | Spoken min |
|---|---|---|---|---|
| 0 | 1.5 | 218 | 226 | 1.6 |
| 1 | 4.0 | 580 | 618 | 4.3 |
| 2 | 7.0 | 1,016 | 1,073 | 7.4 |
| 3 | 5.0 | 726 | 789 | 5.4 |
| 4 | 5.5 | 786 | 767 | 5.3 |
| 5 | 3.5 | 508 | 532 | 3.7 |
| 6 | 3.0 | 435 | 431 | 3.0 |
| Total | 29.5 | 4,269 | 4,436 | 30.6 |

Scenes more than 10 % over their target time: 1.2, 1.3, 2.7, 2.8, 3.4, 3.6, 5.1 (5.1 and 3.6 by about 15 %); 4.3,
4.5 and 6.1 run short. The storyboard can rebalance the minutes between neighbouring scenes.
