# The story: candidate threads, test, choice, outline, studies

Phase 2 document. Written 2026-12-15 from the six family notes in `docs/sources/` (DDR, LPDDR, GDDR, HBM, beyond,
crosscut), `data/memory_types.yaml`, `sims/README.md` and the vault Plan. No web access was used for this document.

Conventions
- Source ids (`S-DDR-..`, `S-LP-..`, `S-GD-..`, `S-HBM-..`, `S-BX-..`, `S-XC-..`) point into the family notes. Every
  number below is in those notes, or is arithmetic on numbers in them (marked `[model]` with the formula).
- **TV** = "to verify": either the notes hold it only as a search snippet or a single press report, or it is added
  here from general knowledge and is not in the notes. Nothing marked TV may reach the script before it is checked.
- Speech rounds; the screen shows exact values with tag and source.

---------------------------------------------------------------------------------------------------------------------

## 0. What the material says, in one page

Read together, the six notes make the same point from six directions.

1. **The array is nearly the same everywhere, and it has not got faster.** One transistor and one capacitor holding
   about 40,000 electrons (S-BX-122). Opening a row took 13.75 ns in DDR4-3200 and takes 16.0 ns in DDR5-5600, -6400
   and -7200 (S-DDR-03, S-DDR-01). Every family delivers the same small "atom" per access: 32 bytes per channel in
   LPDDR4/5/6, GDDR5/6/7 and HBM2/3 pseudo-channels, 64 bytes per DDR5 sub-channel (S-LP-06, S-LP-04, S-GD-06,
   S-HBM-13, S-DDR-02).
2. **A die holds far more bandwidth than it lets out.** A GDDR6 die built for in-memory compute has 512 GB/s inside
   and 32 GB/s at its pins (S-BX-106). A DDR5 die supplies about 8 GB/s, an HBM3E die 256 GB/s (S-XC-18, S-HBM-19):
   a factor of 32 between two dies that store bits the same way.
3. **So the families differ in the path from the array to the processor**: how many wires, how fast each runs, how
   long they are, how many chips share each one, what voltage they swing, whether a connector or a buffer chip sits
   in the path. Each family is one set of choices on those knobs, and each choice has a price:
   - sharing a wire among chips and slots buys capacity and upgradability and costs speed (eye margin 159 → 103 →
     56 mV for 1, 2, 3 DIMMs on a channel, S-DDR-32);
   - one chip per wire buys speed per pin (28 Gb/s GDDR7 against 6.4 for DDR5, S-GD-09) and costs capacity and the
     socket;
   - a short, low-swing wire buys energy (0.5 V LPDDR5X against 1.1 V DDR5, S-LP-06, S-DDR-01) and costs reach;
   - thousands of millimetre-long wires buy bandwidth per package (1 TB/s per HBM3E stack, S-HBM-23) and cost a
     silicon interposer, stacking yield and about three times the wafer per bit (S-XC-18, S-HBM-18);
   - a serial link buys pins and reach (4 pins per lane, S-BX-17) and costs 100–150 ns and a second controller
     (S-BX-02).
4. **The price list is not monotonic, and that is the non-obvious part.** The memory closest to the processor is not
   the cheapest per bit in energy: in HBM2 only 0.3 of 3.9 pJ/bit is the hop to the GPU; 2.24 is wire inside the
   stack and 1.21 is opening the row (S-XC-01). HBM is not low latency either (about 370–400 ns pointer-chase on
   GPUs against about 110 ns for CPU-local DDR5, S-XC-13, S-XC-11). And the standards keep reversing direction:
   buffers invented for capacity came back for bandwidth (LRDIMM → MRDIMM, S-DDR-16), the wide slow bus is being
   offered narrow and fast again (SPHBM4, S-HBM-04, TV), LPDDR left the solder pad for a connector (S-LP-09, S-LP-12).

That is a story with one subject (the wire), one constant (the cell) and a reason for every variant.

---------------------------------------------------------------------------------------------------------------------

## 1. Candidate threads

### T1. "Same cell, different wires" (the exit ladder)

**Spine.** The memory cell and the array around it are nearly the same in every DRAM family and have not become
faster; a die holds many times more bandwidth than its pins let out. Every memory type is a different way to bring
the bits out: a choice of how many wires, how fast, how long, how many chips on each, at what voltage, with what in
between, and each choice buys one thing (capacity, bandwidth, energy, serviceability, cost) by giving up another.

**Acts.** (0) Four dies, one cell, a 32× difference in bandwidth. (1) Inside the die: cell, row, bank, refresh,
prefetch, the 32/64-byte atom, the 16 ns that never moved. (2) The shared wire: DDR and the DIMM, loads against
speed, and the buffers that arrive one by one. (3) The private wire: GDDR spends it on speed, LPDDR on energy, then
LPDDR gets its connector back. (4) Thousands of short wires: HBM, and what stacking costs. (5) Past both ends of the
ladder: serial links and flash outward, SRAM and in-memory compute inward. (6) One machine uses all of them; one
wafer makes all of them; the map.

**Where each type enters, what it answers, what it gives up.**

| Type | Problem it answers | What it gives up |
|---|---|---|
| DDR4/DDR5 UDIMM, SODIMM | capacity you can add later: many chips and slots on one bus | speed per pin; each load closes the eye |
| RDIMM (RCD) | too many chips on the command wires | a chip, about a clock of latency, a new RCD per speed step |
| LRDIMM (data buffer) | too many ranks and slots on the data wires (DDR4, 3 DIMMs per channel) | buffer latency, power, price; faded in DDR5 |
| DDR5 itself (sub-channels, PMIC, DFE, on-die ECC) | more requests in flight per DIMM; smaller cells that err | 25 % of the DRAM spent on ECC instead of 12.5 %; a PMIC on every module |
| CUDIMM / CSODIMM (CKD) | client clock degraded by fan-out above 6400 | a clock driver chip on a module that had none |
| DDR5 CAMM2 | the SODIMM socket's stubs and height | a new connector and board layout |
| 3DS RDIMM, tall MRDIMM | capacity without adding loads (TSV stack = one load) or without TSVs (twice the packages) | TSV cost and yield; 2U height |
| MRDIMM (MRCD + MDB) | cores outran the bus; DRAM cannot run faster, the host link can | 11 logic chips, power, price, one DIMM per channel |
| GDDR6 / 6X / 7 | bandwidth from few pins: remove every load and connector | capacity (96 GB ceiling today), upgradability, energy per bit; PAM3 circuits |
| LPDDR4X/5/5X | energy: battery first, then datacentre watts | reach, sockets, capacity per channel fixed at manufacture, no spare ECC lane |
| On-package LPDDR | bandwidth at LPDDR energy: 512–1024 bits of private channels | upgrade and repair; processor shoreline and pins |
| LPCAMM2 | a serviceable laptop without DDR5's power | connector limits the rate; four packages, one module per bus |
| SOCAMM / SOCAMM2 | server capacity and serviceability for LPDDR | 694 pins through one connector; rate "where signal integrity allows"; ECC tax |
| LPDDR6 | metadata and ECC inside the burst (288 bits = 256 + 32); higher rate | 11 % of every burst is overhead |
| Wide I/O 2 | the wide slow idea, first tried on a phone processor | failed on TSV cost and heat: sets up HBM |
| HBM2 → HBM3E | terabytes per second from one package | interposer, stacking yield, ~3× wafer per bit, capacity per stack, beachfront |
| HBM4, custom base die | wider (2048), lower voltage, logic process under the memory | PHY area, foundry dependence, cost |
| SPHBM4 | reach and stack count: 512 faster wires on an organic substrate | a serializing base die; no product yet (TV) |
| CXL memory (and OMI) | pins and slots ran out; idle and stranded bytes | 100–150 ns, a controller chip of 27–31 W per module, bandwidth per GB |
| Flash tier, High Bandwidth Flash | capacity per dollar for read-mostly data | microsecond reads, wear; HBF is planned, not shipping |
| On-chip SRAM | zero wire: highest bandwidth and lowest energy | ~11× the area per bit; a rack of it holds less than one GPU's HBM |
| PIM (HBM-PIM, AiM, LPDDR PIM) | use the inside bandwidth without bringing it out | half the bits per die, weak logic, no standard until LPDDR6 PIM |
| DDR6 (preview) | the 64-wire DIMM ran out: 96 wires, shorter module | not final (TV) |

**Awkward fits.** Optane and the emerging cells (MRAM, FeRAM, IGZO, 3D DRAM) change the cell, not the wire: they fall
outside the spine and are dropped, apart from perhaps one closing sentence. Flash is a different cell too; it fits only as
"the far end of the ladder" and must stay short. Consoles and unified memory are colour, not structure.

**Studies that carry it.** (a) Same array: core timings and access atom per family from datasheets and the simulator
presets. (b) Delivered bandwidth as a fraction of pins × rate under access patterns. (c) Loads against speed: a
channel model checked against the measured eye margins. (d) Energy per bit on one scope for every family. (e) The
map: capacity and bandwidth per attach point, with dated prices. *Make or break:* if core timings across families
differ by much more than about 2×, the "same cell" hook must soften to "same kind of cell"; if a consistent-scope
energy comparison shows overlapping bands, the energy claims shrink to the published figures with their scopes.

**Biggest risk.** Over-simplifying into "closer is better". It is false (HBM energy, HBM latency) and an architect
would object at once. The outline uses the counter-examples as scenes instead of hiding them. Second risk: Act 2 (the
DIMM family) carries eight module types and can turn into a list; it is written as one chain of cause and effect.

### T2. "One model, six machines" (a workload through systems)

**Spine.** Take one job, generating text from a 70 GB language model, which must read every weight once per token,
and try to run it on a phone, a laptop, a desktop graphics card, a server, an AI accelerator and an AI rack. Each
machine picked its memory for a reason, and the job shows what that choice can and cannot do.

**Acts.** Phone (LPDDR, PoP) → laptop (LPCAMM2, on-package) → graphics card (GDDR7) → server (RDIMM, MRDIMM, CXL) →
accelerator (HBM) → rack (HBM + SOCAMM + flash + SRAM).

**Types.** LPDDR, on-package, GDDR, HBM, SOCAMM enter naturally. RDIMM enters as "the server", but RCD, LRDIMM, CKD,
MRDIMM, 3DS and CAMM2 have no reason to appear: a language model does not explain why a buffer exists. CXL answers
idle memory in clouds, not this job. DDR6, SPHBM4, PIM fit poorly.

**Studies.** Token ceiling = bandwidth ÷ bytes per token per system `[model]`; capacity fit; batch and KV-cache
effects. *Break:* if measured token rates sit far below the ceiling for reasons other than memory, the measuring
stick misleads.

**Biggest risk.** It is a tour of products (and of a few vendors' products), the mechanisms come second, and half of
the requested module types have no motivation. It also dates quickly.

### T3. "The triangle" (capacity, bandwidth, cost and power)

**Spine.** No memory gives capacity, bandwidth and low cost per bit together; every type sits at a corner or on an
edge, and modules and buffers slide it along an edge.

**Acts.** Define the axes → place DDR → pull toward bandwidth (GDDR, HBM) → pull toward energy (LPDDR) → pull toward
capacity (RDIMM, 3DS, CXL, flash) → tiers.

**Types.** All can be placed. But placement is not explanation: the triangle says where a type sits, not why.

**Studies.** The Pareto map in real units. *Break:* none; it always produces a chart.

**Biggest risk.** Static. There is no "and then"; thirty minutes of a chart filling with dots is a list of products
with coordinates. Good as the final frame of another story, weak as the story.

### T4. "Every generation had a problem" (history as design pressure)

**Spine.** Follow DRAM interfaces through time: each generation hit a wall (pins, signal integrity, power, density,
refresh) and answered with one trick, and today's zoo is the fossil record of those tricks.

**Acts.** SDRAM → DDR → DDR2/3 (fly-by, ODT) → DDR4 → DDR5 → branches (GDDR, LPDDR, HBM) → present.

**Types.** DDR generations and the module buffers fit well. GDDR, LPDDR and HBM are parallel lines, not successive
steps, so the timeline forks three times and loses its single line.

**Studies.** Few simulations apply; mostly datasheet history. The notes contain almost no pre-DDR4 material (all of
it would be TV).

**Biggest risk.** Unsourced history, and the viewer learns chronology rather than trade-offs.

### T5. "Anatomy of one rack" (dissection)

**Spine.** Open one 2026 AI rack and count the memories in it: HBM beside the GPUs, LPDDR modules beside the CPUs,
DDR5 in the storage and head nodes, flash for the KV cache, SRAM in the decode accelerator. Ask of each: why this one
here?

**Acts.** The rack → the GPU package (HBM) → the CPU board (SOCAMM) → the storage shelf (DDR5, CXL, flash) → the
decode chips (SRAM) → why not one memory for all.

**Types.** HBM, SOCAMM, DDR5 RDIMM, flash, SRAM fit. GDDR, LPCAMM2, CUDIMM, client memory in general, and the DIMM
buffers do not.

**Studies.** Tier sizing model: bytes per token, capacity per tier, $ per GB and per GB/s.

**Biggest risk.** It rests on one vendor's rack and on the least settled facts in the notes (preliminary spec pages,
snippet-level numbers). The contract asks for evenhandedness and for a spine that survives a wrong 2026 fact.

### T6. "One wafer, five products" (the economics)

**Spine.** A DRAM fab can turn the same wafer into DDR5, LPDDR5X, GDDR7 or HBM; a gigabyte of HBM uses about three
times the wafer of a gigabyte of DDR5, so the memory AI wants raises the price of the memory everything else uses.

**Acts.** The 2026 price surge → the trade ratio → why HBM uses more wafer (TSVs, stacking yield) → what each product
does with its wafer → who pays.

**Types.** Enters each as a way to spend a wafer; mechanisms (buffers, signalling, channels) have no place.

**Studies.** Wafer and price arithmetic only.

**Biggest risk.** Its headline facts are the weakest in the notes (spot prices, analyst estimates, one-year-old
contract quotes), and price ratios inverted within 2026. Strong as a closing consequence, unsafe as a spine.

---------------------------------------------------------------------------------------------------------------------

## 2. The test

Scores 1 (poor) to 5 (strong) against the five criteria in the brief.

| Thread | (a) every type earns a place | (b) one line a newcomer follows | (c) expert learns something | (d) sources and runnable sims | (e) holds 30 min, no product list | Sum |
|---|---|---|---|---|---|---|
| T1 Same cell, different wires | 5 | 4 | 5 | 4 | 4 | 22 |
| T2 One model, six machines | 2 | 5 | 3 | 4 | 3 | 17 |
| T3 The triangle | 4 | 2 | 3 | 4 | 2 | 15 |
| T4 History | 4 | 3 | 3 | 2 | 3 | 15 |
| T5 Anatomy of one rack | 3 | 4 | 4 | 3 | 4 | 18 |
| T6 One wafer, five products | 2 | 3 | 5 | 1 | 3 | 14 |

Weaknesses, stated plainly.

- **T1 (b) is 4, not 5.** The actor changes between acts: a server processor in Act 2, a graphics processor and a
  phone in Act 3, an AI accelerator in Act 4. A ladder of mechanisms can feel abstract to a newcomer. It needs one
  concrete measuring stick carried through every act, which T2 supplies.
- **T1 (d) is 4.** The energy comparison rests on numbers of different scope (device, link, subsystem); the
  shoreline numbers are mostly estimates (S-XC B5–B9); the channel model is ours and illustrative.
- **T1 (e) is 4.** Act 2 has the most types per minute.
- **T2** is the easiest to follow and the worst at explaining the module types Kamil listed by name (RDIMM, MRDIMM).
- **T5 and T6** contain the most striking material and the least safe facts.
- **T3** is a chart, **T4** is a chronology; both are useful as single scenes.

---------------------------------------------------------------------------------------------------------------------

## 3. The choice

**T1, "Same cell, different wires", as the spine**, with three borrowed elements, each confined to a defined role:

1. **From T2, a measuring stick, not a plot.** One job appears at the start and returns once per act: a 70 GB model
   (Llama 3.3 70B at one byte per parameter, S-XC-35) that must be read once for every token it generates. Capacity
   decides whether it fits; bandwidth sets a ceiling on tokens per second (bandwidth ÷ 70 GB, `[model]`, batch of
   one). It turns GB and GB/s into something a newcomer can feel, and it lets each act end on a comparable number.
   It is stated as a ceiling, and Act 2 also names the other customer (cloud servers, where memory is up to half the
   server cost and half of it sits untouched, S-BX-01), so the video does not imply all memory exists for AI.
2. **From T5, the synthesis scene.** After the ladder is built, one AI rack is shown using every rung at once, as a
   public example with dated figures, labelled as one example. The story does not depend on it: if its numbers
   change, the scene changes and the spine does not.
3. **From T6 and T3, the ending.** One scene on the wafer trade (the robust part: about 3× wafer per bit, several
   independent sources) and a final map of every type in real units.

**Rationale.**

- *It is what the evidence says.* Section 0 is not a framing laid over the notes; four family notes arrived at it
  independently in their "Story hooks" (S-DDR hook 1 and 10, S-LP hook 2 and 3, S-GD hook 1 and 7, S-HBM hook 2 and
  3, S-BX hook 4).
- *Every requested type has a cause.* The table in T1 has a problem and a cost for each of DDR, GDDR, LPDDR,
  LPCAMM2, SOCAMM, HBM, UDIMM/SODIMM, RDIMM, MRDIMM and the ones Kamil did not name. No other thread explains the
  buffers.
- *The mechanisms are the story.* The story rules ask for channel, rank, bank group, burst, prefetch, refresh,
  termination, PAM3, ECC, RCD, data buffer, MUX, CKD, TSV, base die, interposer and CXL controller at the moment
  the viewer needs them. In T1 each is the answer to the problem of its scene (index in section 4).
- *An expert gets real surprises:* most of HBM's energy never leaves the stack; HBM is not low latency; the row-open
  time has not moved in two generations; DDR5 pays twice DDR4's ECC overhead; more dies in a stack add no bandwidth;
  a rack of SRAM holds less than one GPU's HBM; the CXL link is not the slow part (25 ns port round trip, under 10 ns
  for OMI, yet 100–150 ns in shipped expanders).
- *It survives a wrong 2026 fact.* The spine stands on datasheets, JEDEC summaries and papers (S-DDR-01/02/03/32,
  S-LP-06/08, S-GD-06, S-HBM-01/02/12, S-XC-01/04/11, S-BX-01/02). The late-2026 items (price inversion, Rubin
  figures, DDR6 preview, SPHBM4, the Rubin CPX reversal) each sit in a single sentence or a single scene that can be
  cut without a hole (section 6 lists them).
- *It is not a vendor story.* Products appear as examples of a mechanism, from many makers, and the HBM example of
  record is a shipped, measured part (S-XC-04) rather than a preliminary one.

**The one-sentence version for the script:** *the cell is the same; what you choose is the wire.*

---------------------------------------------------------------------------------------------------------------------

## 4. The outline

About 29.5 minutes, 33 scenes, about 4,300 words. Each scene has one claim. "Stick" marks the return of the
measuring stick. A persistent on-screen element, the **wire card**, shows for the current memory type: wires ×
rate, chips per wire, length, swing, and the four outcomes in real units (GB/s per attach, GB per attach, pJ/bit with
scope, serviceable or not). The card fills in as the act proceeds, and the cards are collected into the final map.

### Act 0. Four chips, one cell (1.5 min)

| # | Min | Claim | Types | Mechanism, terms defined | Key numbers (source) | Visual |
|---|---|---|---|---|---|---|
| 0.1 | 0:45 | Four kinds of memory store a bit the same way, yet one die delivers 32 times the bandwidth of another. | DDR5, LPDDR5X, GDDR7, HBM (named only) | — | DDR5 die about 8 GB/s, HBM3E die 256 GB/s (S-XC-18, S-HBM-19) | Four dies from a server stick, a phone, a graphics card and an accelerator; zoom into each to the same cell; two bars grow, 8 and 256 GB/s. |
| 0.2 | 0:45 | Two numbers matter to the user: how much fits (GB) and how fast it comes out (GB/s); one job shows both. | — | capacity, bandwidth; the 70 GB job | 70 GB of weights read once per token (S-XC-35; `[model]`) | A 70 GB block swept once per token; a tokens-per-second counter that depends only on GB/s; a "fits?" gauge. |

### Act 1. Inside the die (4.0 min)

| # | Min | Claim | Types | Mechanism, terms defined | Key numbers (source) | Visual |
|---|---|---|---|---|---|---|
| 1.1 | 1:00 | A bit is a small charge that leaks, so all DRAM must be rewritten many times a second. | all DRAM | **cell** (one transistor, one capacitor), **refresh** | about 40,000 electrons; 6–7 fF (S-BX-122); every cell within 32 ms in DDR5, 8,192 refresh commands per window (S-DDR-01, S-BX-123) | Electrons draining from a capacitor; a refresh sweep topping rows up. |
| 1.2 | 1:00 | Reading means opening a whole row, and that step has not become faster in two generations. | DDR4, DDR5 | **row**, **sense amplifier**, **bank**; activate, then read | 13.75 ns (DDR4-3200), 16.0 ns (DDR5-6400 and -7200) (S-DDR-03, S-DDR-01); row of 1 KB (S-DDR-01) | A row dumps into sense amplifiers; two stopwatches, DDR4 and DDR5, stop at the same place while a pin-rate dial doubles. |
| 1.3 | 1:00 | Speed comes from doing more at once: many bits fetched together, sent as a burst, banks taking turns. | DDR, LPDDR, GDDR, HBM | **prefetch**, **burst**, **bank group**; the 32- or 64-byte atom | 8 → 16 bits per pin per access (DDR4 → DDR5); 16 × 32 bits = 64 B (S-DDR-02); GDDR 1×32 → 2×16 → 4×8, always 32 B (S-GD-06, S-GD-01); 32 banks in 8 groups (S-DDR-01) | A slow array handing 16 bits to a fast serializer; banks alternating; the same 32 B brick in four families. |
| 1.4 | 1:00 | The die holds many times the bandwidth that reaches its pins; each memory type is a different exit. | — | **channel** (a command bus and its data wires), pin rate; the wire card | 512 GB/s inside, 32 GB/s at the pins (S-BX-106); bandwidth = wires × rate ÷ 8 | A die glowing with internal traffic and a thin stream leaving; the empty wire card appears: wires, rate, chips per wire, length, swing. |

### Act 2. The shared wire: DDR and the DIMM (7.0 min)

| # | Min | Claim | Types | Mechanism, terms defined | Key numbers (source) | Visual |
|---|---|---|---|---|---|---|
| 2.1 | 0:50 | The DIMM's bargain is capacity you can add: many chips, several ranks and slots, on one set of wires. | DDR4, DDR5, UDIMM, SODIMM | **rank**; x4 and x8 chips; 64 data wires | 64-bit channel; 10 or 20 chips per rank (S-DDR-19, S-DDR-31); DDR5 DIMM 288 pins, 133 mm (S-DDR-10) | A board with two slots on one channel; chips light as a rank answers; a second DIMM is plugged in. |
| 2.2 | 1:10 | Every chip and slot on a wire reflects part of the signal, so sharing costs speed. | DDR4 RDIMM (measured) | reflections, stubs, **termination**, the eye | eye margin 159 / 103 / 56 mV for 1 / 2 / 3 DIMMs per channel (S-DDR-32); 6400 → 5200 with two DIMMs per channel (S-DDR-27) | A pulse travelling down the bus, echoing at each slot; the eye closing as DIMMs are added; the rate dial stepping down. |
| 2.3 | 0:50 | The first fix buffers the command wires: one chip listens for the whole module. | RDIMM | **RCD** (registering clock driver) | host sees one load instead of 10–40 (S-DDR-32, S-DDR-19); a new RCD per speed step, 4800 … 9600 (S-DDR-18) | Command wires fan out to 20 chips, then collapse to one RCD; data wires stay direct. |
| 2.4 | 0:40 | The second fix buffers the data wires too, for capacity, and DDR5 mostly stopped needing it. | LRDIMM | **data buffer** | 3 DIMMs per channel: 2133 → 2400 MT/s with buffers (S-DDR-32) | Nine small buffers appear at the module edge; three loaded slots run again; then the slots thin out to one. |
| 2.5 | 1:00 | DDR5 rebuilt the module: two half-width channels, its own power supply, and error correction at two levels. | DDR5 RDIMM | sub-channel, PMIC, **ECC**, **on-die ECC**, chip-kill with x4 chips | two 32-bit sub-channels, each a 64 B burst (S-DDR-02); 128 + 8 bit on-die code (S-DDR-02); system ECC 25 % of the DRAM against 12.5 % in DDR4 (`[model]`, S-DDR-31) | The 64-wire bus splits in two; a PMIC drops onto the module; one bit flips and is fixed in the die; a whole chip fails and is rebuilt from the others. |
| 2.6 | 0:40 | In PCs the first thing to fail was the clock, and the socket itself is being replaced. | CUDIMM, CSODIMM, DDR5 CAMM2 | **CKD** (clock driver); compression connector | CKD required from DDR5-6400 (S-DDR-40, TV: snippet); CAMM2 JESD318, one or two channels flat on the board (S-DDR-39) | A clock wire fanning to eight chips sags; one small driver restores it. A SODIMM socket morphs into a flat pad array. |
| 2.7 | 1:10 | Core counts outran the bus; the answer was fewer DIMMs per wire, more channels, and then two ranks multiplexed onto one fast link. | MRDIMM | **MUX** (multiplexing data buffers, MRCD) | bandwidth per core 5.3 → 3.2 GB/s (S-DDR-20); 12 → 16 channels (S-DDR-22); two ranks at 6400 → 12800, 102.4 GB/s per channel (S-DDR-20, S-DDR-16); measured 1,201 → 1,901 GB/s on two sockets (S-DDR-28) | Cores multiply while per-core bars shrink. Two ranks each send a burst; ten small buffers interleave them onto a wire running twice as fast. |
| 2.8 | 0:40 | Capacity now comes from stacking behind one load; the shared wire's price is pins and energy. Stick. | 3DS RDIMM, tall MRDIMM | **TSV** (first appearance); stacked package = one load | 256 GB tall module, 80 chips of 32 Gb (S-DDR-34); one 512 GB module 16 W against four 128 GB at 44 W (S-DDR-36); more than 160 processor pins per channel (S-BX-17); 0.8 GB/s per pin (`[model]`); server socket 614 GB/s → ceiling 8.8 tokens/s (`[model]`) | Dies stack inside one package and the bus sees one load. Wire card for DDR5 RDIMM completes. The tokens counter shows 8.8. |

### Act 3. The private wire: GDDR and LPDDR (5.0 min)

| # | Min | Claim | Types | Mechanism, terms defined | Key numbers (source) | Visual |
|---|---|---|---|---|---|---|
| 3.1 | 1:00 | Give every wire exactly one chip, solder it beside the processor, and the pin runs four times faster. | GDDR6, GDDR7 | point-to-point; per-pin training; forwarded clock | 28 Gb/s per pin against 6.4 (S-GD-09, S-DDR-01); 112 GB/s per chip (`[model]`, S-GD-01); 16 chips, 512 wires, 1,792 GB/s (S-GD-09, S-GD-11) | The DIMM bus dissolves; sixteen chips ring a processor, each on its own short traces; the eye opens wide. |
| 3.2 | 1:00 | Past a certain rate it pays to send more than one bit per symbol, and three levels beat four. | GDDR6X, GDDR7 | NRZ, PAM4, **PAM3** | 3 bits in 2 symbols (S-GD-01, S-GD-03); eye one half of the swing for three levels, one third for four (`[model]`) | One wire, three waveforms stacked: two, three, four levels; eye heights drawn to scale; the symbol clock slowing. |
| 3.3 | 0:45 | The price is capacity: one chip per wire means the bus width caps how much memory there can be. Stick. | GDDR7, clamshell | clamshell (two chips share one port, front and back) | capacity = width ÷ 32 × 2 × chip size; 32 chips of 3 GB = 96 GB (S-GD-10, S-GD-13); 7.5 pJ/bit device, GDDR6 (S-XC-07, TV: snippet); 32 GB card: does not fit; 96 GB card: ceiling 26 tokens/s (`[model]`) | The board flips to show the chips on the back; a capacity bar stops at 96 GB; the 70 GB block fails to fit in 32, fits in 96. |
| 3.4 | 1:00 | LPDDR takes the same private wire and spends it on energy: half a volt, and a zero costs nothing. | LPDDR4X, LPDDR5, LPDDR5X | low swing, termination to ground, narrow 16-bit channels, separate data clock, deep sleep | 0.5 V against 1.1 V (S-LP-06, S-DDR-01); read current 140 against 302 mA per die, about 2.9 against 7.4 pJ/bit device (S-LP-08, `[estimate]` in the notes); self refresh about 0.77 mW per GB at 25 °C (S-LP-06, `[estimate]`) | Two waveforms to scale, 1.1 V and 0.5 V; current flowing only on ones; a phone asleep, its memory sipping. |
| 3.5 | 0:35 | With enough private channels in the package, phone memory reaches graphics-card bandwidth, and the capacity is fixed when the package is built. | on-package LPDDR | many x16 channels; shoreline | 512 bits → 546 GB/s (S-LP-28, TV: width inferred); server CPU 512 GB/s in about 16 W, 4 pJ/bit subsystem (S-LP-22, S-XC-06); ceiling 7.8 tokens/s at 546 GB/s (`[model]`) | Memory packages slide onto the processor package; channel count ticks 4 → 32; no socket anywhere. |
| 3.6 | 0:40 | A low-swing wire had no margin for a connector; a flat compression connector gave LPDDR a module, first for laptops, then for servers. | LPCAMM2, SOCAMM, SOCAMM2, LPDDR6 | compression connector; capacity by die stacking; in-burst ECC | LPCAMM2: 128 bits on four packages, JESD318 (S-LP-08, S-LP-09); SOCAMM: 14 × 90 mm, 694 pins, four 16-die stacks (S-LP-14, S-LP-15, TV: pin count); 153.6 GB/s per module (S-LP-18); 768 GB raw, 720 usable (S-LP-20); LPDDR6 burst 288 bits = 256 + 32 (S-LP-04) | A module pressed flat onto pads and screwed down; a second, longer one beside a server processor; 1/16 of its capacity shaded as check bits. |

### Act 4. Thousands of short wires: HBM (5.5 min)

| # | Min | Claim | Types | Mechanism, terms defined | Key numbers (source) | Visual |
|---|---|---|---|---|---|---|
| 4.1 | 0:50 | The other way to get bandwidth is many slow wires; it was tried on a phone and failed on cost, then succeeded beside a graphics processor. | Wide I/O 2, HBM (first generation) | wide and slow | Wide I/O 2: about 512 wires at about 1 Gb/s, 68 GB/s per die (S-LP-40); TSV 40 % or more of device cost in 2012 (S-LP-41); HBM: 1,024 wires at 1 Gb/s, 128 GB/s (S-HBM-27) | A die stacked on a phone processor greys out; the same idea moves beside a large die; a wall of 1,024 thin wires. |
| 4.2 | 1:00 | A thousand wires fit only on silicon and only over millimetres, which is also why they are cheap to drive. | HBM2, HBM3 | **interposer**, microbump | 55 µm bump pitch, about 2 µm lines (S-HBM-35, TV: snippet); 0.4 V swing (S-HBM-02); 0.3 pJ/bit for the hop (S-XC-01) | Cross-section: processor and stack on a silicon slab; zoom to wires 2 µm wide; compare with one board trace to scale. |
| 4.3 | 1:00 | A stack is memory dies on a base die joined by vertical vias; adding dies adds capacity, not bandwidth. | HBM3, HBM3E | **TSV** (now thousands), **base die**, pseudo-channel, ranks in a stack | over 20,000 TSVs per die in one HBM4 part (S-HBM-15); 16 channels, 32 pseudo-channels of 32 bits (S-HBM-02, S-HBM-13); 8-high 192 GB and 12-high 288 GB, both 8 TB/s (S-HBM-23) | Dies descend onto a base die; vias light up; four more dies are added: the capacity bar grows, the bandwidth bar does not. |
| 4.4 | 0:50 | Most of the energy of the "close" memory is spent inside the stack, not on the trip to the processor, and it is now a third of the accelerator's power. | HBM2, HBM3E | where the energy goes: open the row, cross the die, leave the stack | 1.21 + 2.24 + 0.3 = 3.9 pJ/bit (HBM2 model, S-XC-01); 248 W of 700 W measured, 6.9 pJ/bit delivered (S-XC-04, division `[model]`) | A bit's path coloured by energy: a long bright run across the die and down the vias, a short dim hop across the interposer. A power pie: one third memory. |
| 4.5 | 0:55 | Stacking is bounded on every side: die edge, height, yield and wafers. | HBM3E, HBM4 | beachfront; thinning; compounding yield | two edges, about two stacks per 25 mm (S-HBM-18, S-HBM-07); 775 µm for up to 16 dies, about 45 µm a layer (S-HBM-17, `[model]`); 0.99ⁿ: 92 % at 8, 87 % at 12 (S-HBM-18); 0.16 against 0.296 Gb/mm² (S-HBM-18); about 3× the wafer per bit (S-XC-18, S-XC-19) | Stacks crowd two edges of a die and run out of room; a height gauge at 775 µm; a yield bar shrinking per layer; one wafer of HBM beside three of DDR5 bits. |
| 4.6 | 0:50 | The newest standard doubles the wires and puts a logic chip under the memory, and a sibling goes back to fewer, faster wires to gain reach. Stick. | HBM4, HBM4E, custom base die, SPHBM4 | logic-process base die; serialization | 2,048 wires, 8 Gb/s, 2 TB/s per stack in the standard (S-HBM-01); base die at 12 nm to 4 nm class logic (S-HBM-20, S-HBM-14); SPHBM4: 512 wires, 4:1, organic substrate (S-HBM-04, TV); accelerator with 288 GB at 8 TB/s: ceiling 114 tokens/s (`[model]`, S-HBM-23) | The base die changes colour to "logic"; wires double. Then a variant: a quarter of the wires, each four times faster, stretching farther. The tokens counter jumps. |

### Act 5. Past both ends of the ladder (3.5 min)

| # | Min | Claim | Types | Mechanism, terms defined | Key numbers (source) | Visual |
|---|---|---|---|---|---|---|
| 5.1 | 1:10 | When pins and slots run out, memory goes behind a serial link with its own controller: capacity for bytes that are mostly idle, at the price of latency. | CXL memory, OMI | serial lane, **CXL controller** (the memory controller moves to the far end) | more than 160 pins per DDR channel against 4 per lane (S-BX-17); local 114 ns, CXL 214–271 ns (S-BX-02, S-XC-11); port round trip 25 ns (S-BX-01); OMI under 10 ns (S-BX-20); half of VM memory untouched (S-BX-01) | A wide bus is replaced by a few fast pairs running to a drive bay; a controller chip there fans out to ordinary DIMMs; a latency bar split into link and controller. |
| 5.2 | 0:40 | Farther out still, flash holds what is read often and written rarely. | flash tier, High Bandwidth Flash (planned) | why a flash read takes microseconds; wear | reads in microseconds against tens of nanoseconds (S-BX-201); planned 512 GB and 1.6 TB/s per stack, samples 2027 (S-BX-203, TV) | A shelf behind the memory: large, slow to answer, marked "read mostly". |
| 5.3 | 0:50 | At the other end there is no wire at all: memory on the processor itself, fastest and far too large per bit. | on-chip SRAM | six-transistor cell; no refresh, no row to open | about 38 Mb/mm² against about 431 Mb/mm² (S-BX-243, S-BX-251, TV: DRAM figure is a lead); a rack of 256 chips holds 128 GB, one accelerator's HBM 288 GB (S-BX-234, S-HBM-23) | A six-transistor cell beside a one-transistor cell, to scale; 256 chips' memory poured into a cup smaller than one accelerator's. |
| 5.4 | 0:50 | Or leave the bits where they are and send the arithmetic in; it costs bits and good transistors. | PIM (HBM-PIM, GDDR6-AiM, LPDDR PIM) | compute beside each bank | 512 GB/s used inside against 32 at the pins (S-BX-106); a 4 Gb die where 8 Gb stood (S-BX-108); logic "3x slower", "10 times less dense" in a DRAM process (S-BX-112); LPDDR6 PIM standard in development (S-BX-105, TV) | The die from scene 1.4 again: small multipliers appear beside each bank and the thin exit stream is no longer the limit; half the cells vanish to make room. |

### Act 6. All the wires in one machine (3.0 min)

| # | Min | Claim | Types | Mechanism, terms defined | Key numbers (source) | Visual |
|---|---|---|---|---|---|---|
| 6.1 | 1:10 | A large AI system uses every rung at once, buying bandwidth where it needs bandwidth and capacity where it needs capacity. | HBM, LPDDR modules, DDR5, CXL, flash, SRAM | tiers; price per GB/s against price per GB | one public rack: 20 TB at 576 TB/s beside 17 TB at 14 TB/s (S-XC-30); about $0.45 per GB/s for an HBM3E stack against about $18 per GB/s for a DDR5 module in its own channel, mid-2026 and 1Q26 contract figures (`[model]`, S-XC-19, S-XC-29, TV) | The ladder laid on its side as tiers of one machine; two tanks of nearly equal size with very different pipes. |
| 6.2 | 0:50 | All of these come from the same wafers, and a bit of the widest memory uses about three bits' worth of wafer, so demand for one moves the price of all. | all DRAM | the wafer trade | about 3× (S-XC-18, S-XC-19, S-XC-17), 1.7× for GDDR7 (S-XC-20); about 9 % of bits from about 22 % of wafers (S-XC-16); optional dated line: DDR4 8 Gb spot $1.47 → $40 in two years (S-XC-22, S-XC-21, TV) | One wafer cut four ways: DDR5, LPDDR5X, GDDR7, HBM; the HBM slice yields a third of the bits. |
| 6.3 | 1:00 | Every memory type is one point on the same map, and the next standards are more moves on it: the cell is the same, the wire is the choice. | all; DDR6 (preview) | recap of the knobs | the map from the wire cards; DDR6 preview: 96 data wires, 74 mm module, termination to ground (S-DDR-09, S-DDR-10, TV) | All wire cards fly onto one chart: GB per attach against GB/s per attach, bar colour by family; the four dies of scene 0.1 return, the same cell under each. |

Minutes: 1.5 + 4.0 + 7.0 + 5.0 + 5.5 + 3.5 + 3.0 = 29.5.

### Where each term is defined

cell, refresh 1.1 · row, sense amplifier, bank 1.2 · prefetch, burst, bank group 1.3 · channel 1.4 · rank 2.1 ·
termination, eye 2.2 · RCD 2.3 · data buffer 2.4 · ECC, on-die ECC, sub-channel, PMIC 2.5 · CKD 2.6 · MUX 2.7 ·
TSV 2.8 (one stack) and 4.3 (thousands) · PAM3 3.2 · clamshell 3.3 · interposer, microbump 4.2 · base die,
pseudo-channel 4.3 · beachfront 4.5 · CXL controller 5.1.

### What is left out, and why

- Optane / 3D XPoint, MRAM, FeRAM, IGZO and 3D DRAM, eDRAM: a change of cell, not of wire. At most one closing
  sentence ("the cell itself is the next thing to change").
- UPMEM, d-Matrix, GDDR6W, GDDR5/5X history, HBM1/HBM2 product history, CXL pooling and sharing detail, Type 1/2
  devices: detail without a turn in the story.
- Consoles (unified GDDR memory, the two-speed Xbox pool): a good aside for 3.3 if the scene has room; not needed.
- The Rubin CPX reversal (announced with GDDR7, pulled, reported revived with HBM4): tempting as a live example of
  the trade, but it is the least settled fact in the notes (S-GD-14/16/17) and concerns one vendor. Left out unless
  verification makes it solid; then it is one sentence in 3.3.
- Latency by attach (S-XC 2.4) appears only in 5.1 and as one line in 4.4 ("and it is not lower latency either") if
  the HBM pointer-chase figures can be stated safely (they are converted from clock counts, `[model]`).

---------------------------------------------------------------------------------------------------------------------

## 5. Studies to preregister

Six studies. Each has a result that puts it in the video and a result that drops it. S01, S04 and S05 can change the
story and should run first.

### S01. Is the array really the same? (and are the simulator presets right?)
- **Question.** Across DDR4, DDR5, LPDDR5X, GDDR6, GDDR7 and HBM3/HBM4, how far apart are the core timings in
  nanoseconds (open a row, read a column, close a row) and the access atom in bytes?
- **Method and tool.** Datasheet and public-summary table (`data/`), compared with the Ramulator 2.1 presets at
  commit 38c51d4 on Cashew; this is also the preset check that the tool-readiness entry S00 left open (for example
  the LPDDR6 preset's 40 ns row-close time). Unloaded read latency per standard from the simulator against the
  timing formula. Only DDR4 and DDR5 timings are in the notes today; the others must be sourced (TV).
- **In the video if** row-open times across families sit within about a factor of two (scene 1.2 then shows all
  families, not only DDR4 and DDR5). **Dropped or softened if** a family is far off or cannot be sourced publicly:
  1.2 keeps only the DDR4 and DDR5 pair, and 0.1 says "the same kind of cell".
- **Compute.** Under 5 CPU-hours. **Can change the story:** yes (the hook's wording).

### S02. How much of pins × rate do you get?
- **Question.** For one channel of DDR5-6400, one LPDDR5X channel, one GDDR7 device and one HBM3 pseudo-channel:
  what fraction of the peak is delivered for streaming reads, random 64-byte reads, and read/write mixes from 100 %
  to 50 % reads; how much do refresh (all-bank against same-bank, 16 Gb against 32 Gb timing, normal against hot)
  and bank-group alternation take?
- **Method and tool.** Ramulator 2.1 latency–throughput sweeps (the self-test harness already produces them; one
  HBM3 pseudo-channel peaks at 51 GB/s on pure reads and about 40 GB/s at 50 % reads). Optional arm: an MRDIMM
  modelled as a channel at twice the rate with native device timings and one added buffer delay, to show loaded
  latency against an RDIMM.
- **Validation.** Earlier project result: within 1.6 % of measured DDR5-6400 read bandwidth and 15.3 % low on mixed
  traffic (older commit; repeat on this one). Public anchors: STREAM at 58–59 % of peak on a two-socket server
  (S-DDR-28); 94 % of peak on a read benchmark on an HBM3E accelerator (S-XC-04); refresh arithmetic 7.6 % and
  10.5 % (S-DDR-01, S-BX-123); same-bank refresh +6–9 % (S-DDR-02).
- **In the video if** a difference between standards or patterns is larger than 10 % of peak and has a mechanism we
  can draw (bus turnaround on shared read/write wires, bank groups, refresh). It would feed 1.3 (one animated bar)
  and 5.1 (a serial link is full duplex, a DDR bus is not). **Dropped if** everything is within about 5 %, or the
  differences trace to preset choices rather than the standards.
- **Compute.** About 30–60 CPU-hours on Cashew in shards. **Can change the story:** no.

### S03. Loads against speed: a channel sketch
- **Question.** Does a simple transmission-line model reproduce the ordering and rough size of the speed limits of
  the five topologies: two DIMMs per channel, one DIMM per channel, one buffer load at the module edge, a soldered
  point-to-point board trace, a millimetre-scale interposer wire?
- **Method and tool.** Our own Python model in `sims/channel/`: lossy line segments, connector and stub
  discontinuities, lumped pin capacitance, resistive termination; pulse response and worst-case eye against data
  rate. All geometry inputs (trace lengths, stub lengths, pin capacitance, loss) are assumptions to be sourced or
  bracketed (TV); results are shown as bands.
- **Validation.** Must reproduce the measured trend 159 → 103 → 56 mV (S-DDR-32) to within about 25 % at each
  step, and the 6400 → 5200 derating (S-DDR-27) within one speed step, with one parameter set.
- **In the video if** it passes validation: scene 2.2 animates the model's pulse and eye, and scenes 3.1 and 4.2
  reuse it for the private and the short wire. **Dropped if** it needs per-case tuning: 2.2 then shows only the
  measured eye margins and a schematic echo, which is enough.
- **Compute.** Minutes on the Mac. **Can change the story:** no.

### S04. Energy per bit on one scope
- **Question.** Counting the same things for every family (DRAM core, DRAM I/O, module chips, host PHY, and
  background power at a stated utilization), what is the energy per delivered bit of a DDR5 RDIMM channel, an
  LPDDR5X channel, GDDR6/GDDR7, HBM2/HBM3E, and a CXL expander; and how does it move between 100 % and 10 %
  utilization?
- **Method and tool.** DRAMPower with datasheet currents for DDR5 and LPDDR5X (S-DDR-01, S-LP-06), driven by
  traces from S02; published breakdowns for HBM2 (S-XC-01) and host PHYs (S-XC-05); module overheads from vendor
  figures (S-DDR-34, S-DDR-36, S-BX-09); our model in `tools/` with every term tagged. Ranges, not points.
- **Validation.** LPDDR5X subsystem about 4 pJ/bit (16 W at 500 GB/s, S-XC-06; 4 pJ/bit module figure, S-LP-08);
  HBM3E 6.9 pJ/bit delivered at 94 % utilization (S-XC-04); a 128 GB RDIMM at 10–11 W (S-DDR-34, S-DDR-36).
- **In the video if** the bands separate (for example DDR5 RDIMM at least twice LPDDR5X on the same scope): scenes
  3.4, 4.4 and 6.3 use one consistent bar chart. **Dropped if** the bands overlap: the video then shows only the
  published figures, each labelled with what it counts, and makes no cross-family energy ranking.
- **Compute.** Under 10 CPU-hours. **Can change the story:** yes. The notes' DDR5 subsystem figure of about 20
  pJ/bit is an estimate derived from one vendor's comparison (S-XC E17); if a careful count gives 8–10, "LPDDR for
  watts" stays true but the size of the claim in 3.4–3.6 shrinks.

### S05. The measuring stick: token ceiling and tiers
- **Question.** For the 70 GB job, what are the capacity fit and the bandwidth ceiling in tokens per second on each
  example system, and how do batching and the KV cache move the balance between bandwidth and capacity?
- **Method and tool.** Python model in `tools/`: bytes read per token = weights + KV per sequence (320 KiB per
  token of context for this model, S-XC-35); ceiling = bandwidth ÷ bytes. Systems from the notes: phone 84.8 GB/s
  and 24 GB (S-XC-33, TV); laptop 546 GB/s and 128 GB (S-XC-32, TV); server socket 614 GB/s (S-DDR-23); 16 channels
  of MRDIMM 1,638 GB/s (S-DDR-22); graphics cards 1,792 GB/s with 32 and 96 GB (S-GD-09, S-GD-10); accelerators 4.8
  and 8 TB/s (S-XC-04, S-HBM-23). Ceilings by this arithmetic: 7.8, 8.8, 23, 26, 69 and 114 tokens per second.
- **Validation.** At least two public measured single-stream decode rates for a model of known size on a system of
  known bandwidth (none is in the notes: TV). The ceiling must sit above each measurement, and within about 2× for
  memory-bound cases.
- **In the video if** validated: the stick appears in 0.2, 2.8, 3.3, 3.5 and 4.6, always worded as a ceiling.
  **Dropped if** measured rates sit far below the ceiling for reasons that are not memory: the stick is then
  replaced by plain "seconds to read 70 GB once" (70 GB ÷ bandwidth), which needs no workload claim.
- **Compute.** Minutes. **Can change the story:** yes (the choice of measuring stick, not the spine).

### S06. The map: capacity and bandwidth per attach point, with dated prices
- **Question.** Placed on one chart in real units (GB and GB/s per attach point: one DIMM channel, one soldered
  device, one module, one stack, one CXL port), do the families occupy distinct regions, and what do a GB and a
  GB/s cost in each on one stated date?
- **Method and tool.** A table built from `data/memory_types.yaml` plus dated prices (S-XC 2.2, S-GD-29, S-LP-47),
  script in `tools/`; every point tagged. Prices are shown for one date and labelled as such.
- **In the video if** the regions are distinct and the price-per-GB against price-per-GB/s contrast holds on at
  least two dates (before and during the 2026 surge). **Dropped (price part only) if** prices cannot be verified
  from full-text sources: scene 6.1 then makes the tier argument in GB and GB/s alone, and the map carries no
  prices.
- **Compute.** Minutes. **Can change the story:** no.

Not preregistered now: bandwidth per millimetre of die edge. The inputs are estimates (S-XC B5–B9); the one sourced
comparison (about 60 GB/s per mm for HBM2E, one sixth for GDDR6, one tenth for LPDDR5, S-GD-26) can be quoted in 4.5
without a study, after the source is re-read.

---------------------------------------------------------------------------------------------------------------------

## 6. Open questions and risks

### Facts the story touches that are weakly sourced (verify before the script)

| Item | Where used | Status in the notes | If it turns out wrong |
|---|---|---|---|
| DDR5 die "about 8 GB/s", HBM3E die "256 GB/s" | 0.1 (the hook) | press report of a conference talk (S-XC-18); 256 GB/s per die also in S-HBM-19 | recompute from datasheets: x8 die at 6400 = 6.4 GB/s `[model]`; hook survives |
| Row-open times outside DDR4/DDR5 | 1.2, S01 | not in the notes | 1.2 shows only DDR4 and DDR5 |
| 512 GB/s inside, 32 GB/s at the pins | 1.4, 5.4 | conference deck of one vendor (S-BX-106) | use the bank arithmetic (banks × burst ÷ column time) as `[model]` |
| CKD required from DDR5-6400; standard numbers | 2.6 | snippet (S-DDR-40) | keep the mechanism, drop the threshold |
| RCD and MRDIMM logic standard numbers | 2.3, 2.7 | partly unconfirmed (S-DDR Gaps) | do not show the numbers |
| Chip-kill reasoning for x4 | 2.5 | our arithmetic; one vendor confirms the capability (S-DDR-21) | say "can survive a failed chip", no code details |
| GDDR6 device 7.5 pJ/bit; GDDR7 has no absolute figure | 3.3 | snippet, unit conflict (S-XC-07, S-GD-25) | no GDDR energy number; say "more, mostly in the I/O" only if S04 supports it |
| LPDDR5X against DDR5 device energy (2.9 against 7.4 pJ/bit) | 3.4 | estimate from one vendor brief's currents (S-LP-08) | show the currents as published, no pJ/bit |
| Apple bus widths | 3.5 | inferred, not published | show bandwidth only |
| SOCAMM pin count 694; JESD328 publication | 3.6 | reported; final publication not confirmed (S-LP Gaps) | "SOCAMM2, a JEDEC standard in completion" with the date |
| ECC share on server LPDDR (720 of 768 GB) | 3.6 | numbers public (S-LP-20), mechanism inferred | show the two numbers, say "set aside", not how |
| LPDDR6 signalling | not used | conflict NRZ against PAM3 (S-LP Conflicts 1) | keep PAM3 out of any LPDDR6 sentence |
| Interposer line width and bump pitch | 4.2 | snippet (S-HBM-35) | say "micrometre-scale wires" |
| HBM3E measured power 248 W, 6.9 pJ/bit | 4.4 | paper, full text (S-XC-04); scope "as far as the paper states" | re-read the scope; the HBM2 breakdown stands alone |
| HBM latency 370–400 ns | optional line in 4.4 | clock counts converted at maximum clock (S-XC-13) | leave the line out |
| Wafer per bit: 3× or 4× | 4.5, 6.2 | several ~3× sources, one 4× (S-XC Conflicts) | "about three times" stands |
| SPHBM4 (JESD330-4, July 2026) | 4.6 | JEDEC via S-HBM-04; reach and pitch from snippets; no product | cut the second half of 4.6 |
| HBM4 pin rates beyond 8 Gb/s; Rubin 19.2 or 22 TB/s | not used on the spine | notes disagree with each other: HBM note says use 19.2 (shipping), crosscut says 22 (preliminary) | none: the HBM example of record is the 8 TB/s, 288 GB part (S-HBM-23) and the measured 4.8 TB/s part (S-XC-04) |
| Rubin CPX reversal | left out | announcement, removal, analyst report (S-GD-14/16/17) | none |
| HBF figures and schedule | 5.2 | vendor targets via press; samples 2027 | cut 5.2 to one sentence on flash, or cut it |
| SRAM against DRAM density (38 against 431 Mb/mm²) | 5.3 | SRAM from a paper; DRAM figure is a lead | "roughly ten times the area per bit" |
| SRAM rack figures (128 GB, 256 chips) | 5.3 | vendor page (S-BX-234) | use the 44 GB wafer-scale example (S-BX-236) |
| LPDDR6 PIM standard status | 5.4 | snippets (S-BX-105) | "being standardised" |
| Rack example (20 TB at 576 TB/s, 17 TB at 14 TB/s) | 6.1 | vendor page, full text (S-XC-30) | swap in another public system; scene survives |
| Price per GB and per GB/s; the late-2026 inversion; DDR4 spot ×27 | 6.1, 6.2 | spot tables and press; HBM contract price via one translated press report (S-XC-19); module contract via snippet (S-XC-29) | 6.1 argues in GB and GB/s only; 6.2 keeps the wafer ratio and drops prices |
| DDR6 preview (96 wires, 74 mm, ground termination) | 6.3 | JEDEC preview via press, November 2026; not a standard | cut one sentence |

### Disagreements between the notes to settle in the fact sheet
- Rubin bandwidth per GPU: 22 TB/s (S-XC Conflicts: "use 22 with preliminary") against 19.2 TB/s (S-HBM
  Conflicts: "use 19.2, shipping"). The story avoids both.
- DDR4 16 Gb refresh time: 350 ns (one vendor's part, S-DDR-03) against 550 ns (S-BX-124). Scene 1.1 uses DDR5
  figures only.
- Wafer per GB of HBM: about 3× (S-XC-18/19/17) against 4× (S-XC-20, S-HBM-29).
- "Remaining 12 banks" against 24 under same-bank refresh (S-DDR Conflicts 9): not used.

### Risks to the story itself
1. **"Closer is better" reading.** The ladder invites it and it is wrong. Scenes 4.4 (energy is inside the stack),
   4.6 (the narrow, fast variant) and 2.7 (the buffer returns) exist to break it; the architect reviewer should be
   asked to attack exactly this.
2. **"Same cell" overreach.** The arrays differ in real ways (page size, bank count, HBM's lower bit density of 0.16
   against 0.296 Gb/mm², on-die ECC). The script must say "the same kind of cell and an array of about the same
   speed", and S01 decides how strongly.
3. **Act 2 density.** Eight module types in seven minutes. If the first script draft reads as a list, cut 2.4
   (LRDIMM) to one sentence inside 2.3 and move its time to 2.7.
4. **Energy numbers of mixed scope.** Until S04 is done, no chart may put two families' pJ/bit side by side
   without naming what each counts.
5. **Vendor balance.** Several of the best public numbers come from one or two companies' documents (datasheets for
   DDR5 and LPDDR5X currents, one accelerator maker's spec pages). The script credits sources as text, draws its own
   diagrams, names products only as examples, and takes at least one example from a different maker in each act
   where the notes allow (server platforms from two makers, accelerators from two makers, LPDDR modules from three).
6. **The measuring stick implies everything is AI.** Scene 2.1 or 2.8 must name the capacity customer (cloud
   servers: memory up to half the server cost, half untouched, S-BX-01), and 5.1 depends on it.
7. **Dating.** Every price and every "sampling / announced / planned" statement carries its date on screen; the
   close (6.3) must not rest on a preview.

### What to do next (in order)
1. Preregister S01–S06 in the Studies registry; run S01, S04 and S05 first.
2. Verify the TV items that sit on the spine: 0.1, 1.4, 3.4, 4.4 (the first four rows that matter in the table
   above), then the rest.
3. Record the choice and this rationale in the Decisions file; draft `docs/fact_sheet.md` from the outline's number
   column; then the script.
