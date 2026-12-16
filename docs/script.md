# Same cell, different wires

**Script, Phase 4, draft 10 final (2026-12-16): script review loop closed at its 10-round cap** (round 9 clean; round 10 not clean: one major, a silent 3.6 screen label, fixed here with the other round-10 fixes, `docs/reviews/r10_decisions.md`). Word budget at most 4,250 words of narration
(`r8_decisions.md`); this draft: **4,256 words in 261 cues, about 32.2 min at 132 words per minute** including the
narration pauses (calibrated from TTS on 2026-12-16: 610 words → 277 s; `video/tts.py`: 0.6 s before the first cue,
0.35 s between cues, 1.2 s after the last cue of each scene). Per-scene counts: see the table at the end (spoken words,
fact markers removed; numbers are written as words, so the count is close to what the voice says). Changes from draft 8
follow the binding round-8 decisions (`docs/reviews/r8_decisions.md`: K1, the fifteen listed speech changes, the
screen and Detail changes); how each was applied is in `docs/reviews/r8_applied.md`. Round-7 changes:
`docs/reviews/r7_applied.md`; round-6 changes: `docs/reviews/r6_applied.md`.

**Thesis (one sentence).** Every kind of DRAM stores its bits in the same kind of cell, in arrays whose rows open at
about the same speed; DDR, LPDDR, GDDR and HBM differ in the wires that bring the bits out, and each choice of wire buys
one thing (capacity, bandwidth, energy, the ability to swap a part) by giving up another.

**Conventions.**
- Narration: one sentence per line; each line is one audio cue and one animation beat. At most two spoken numbers per
  sentence where possible; the screen carries the rest.
- `[Fn]` after a sentence points to row Fn of `docs/fact_sheet.md`. Sentences without a marker are transitions or
  restate a fact already marked.
- `(TV)` = the fact is on the "to verify" list (`docs/story.md` §6) or rests on a snippet-level source; wording is
  chosen to survive if the value changes. Drafts 5 to 7 carry no `(TV)` marker: the TV check of 2026-12-16
  (`docs/reviews/tv_check_2026-12-16.md`) cleared the last six rows (decision G11).
- Speech rounds numbers; the On screen note gives the exact value, its tag and the source credited as text.
- **On screen** lists the labels in the order they appear. No more than about 20 words are readable at one time: each
  label is short, and labels replace one another. **Detail** lines (derivations, test conditions, units) are for the
  storyboard and the video description; they are not drawn unless stated.
- **Terms defined before use:** die and package (0.1), DRAM and refresh (1.1), row, bitline, sense amplifier, array and bank
  (1.2), open row, prefetch, burst, channel, cache line and atom (1.3), module and DIMM (2.1), memory channel and rank
  (2.1), load and stub (2.2), MT/s (said once in 2.2; on screen from 1.2), JEDEC (3.2, "the industry's standards body").
- **Channel** (decision H1, replacing F6 and G6): in narration a **channel** is a set of chips that share one set of
  command wires (1.3); in DDR5 it is 32 data wires (+ 8 check wires on a server module). Servers count **two** of these
  as one **memory channel** (2.1: the socket's "twelve memory channels", 2 × 40 = 80 wires); from 2.1 on the narration
  says "memory channel" for that pair and "channel" only for one set of command wires (DDR5's 32 + 8, an LPDDR x16, a
  GDDR chip's, HBM3's 16). "Sub-channel" is never spoken; the screen shows "JEDEC: sub-channel" once, in small type (2.1).
  Screen labels: "DDR5 channel: 32 + 8 wires"; "memory channel = 2 channels, 80 wires". HBM3's 32 pseudo-channels are
  spoken as "two thirty-two-wire halves" of each of its 16 channels (they share command wires). 2.5 explains why DDR5
  split the module into two channels. Every spoken "channel" of draft 6 is listed in `docs/reviews/r5_applied.md` (H1);
  draft 7 adds "two forty-wire channels" (2.5) and, in viewer r6 m8's exact text, "a third more channels" for memory
  channels (2.6, right after "sixteen memory channels").
- **The ladder** (said aloud at the end of 1.4): the exits from the die, ordered from the long shared wire (DDR on
  DIMMs) through the short private wire (GDDR, LPDDR) to thousands of very short wires in one package (HBM). Act 5
  steps past both ends; 6.1 shows several rungs in one machine.
- **The wire card** (introduced aloud in 2.7, where it is first filled; always called "the wire card"; at most six
  rows): wires × rate; chips per wire; distance; I/O supply (VDDQ, each value labelled as the rail it is; HBM's row
  shows the 1.1 V rail and the 0.4 V signal swing separately); GB/s and GB per module, chip or stack; serviceable. The
  DDR5 module row stays visible as the reference. Its spoken lines (3.3, 3.6, 4.3, and from draft 5 the CXL job line in
  5.1) are short verdicts against the DDR5 module; the screen carries the numbers. From draft 6, 3.6's verdict is
  followed by SOCAMM2's spoken cost (decision H3); from draft 7 the verdict names the wire count ("on twice the data
  wires") and the cost is said in terabytes: about 1.5 TB per processor against 6 TB for a DDR5 socket with two
  modules per memory channel (decision I1); from draft 8 (decision J1): eight SOCAMM2 modules give one processor
  about 1.5–2 TB, against 3 TB for a DDR5 socket with one module per memory channel, or 6 TB with two; from draft 9
  (viewer r8 m2) the 3.6 verdict adds "at LPDDR's energy". Energy is not on the card; it has its own chart (3.4, 4.4).
- **The job** (measuring stick, introduced in 0.2): a 70 GB language model, read once per token; "at most N tokens per
  second" is always a ceiling, for one user at a time. Decision G7: the yardstick is set where the server socket first
  appears, in 2.1 (a common DDR5 socket with twelve memory channels, rated about 600 GB/s, about 9 tokens per second: "keep that
  number"), drawn as a reference tick on every later counter. Inside Act 2 the counter moves: sharing (2.2, two modules
  per memory channel: about 7, "and on many sockets fewer"), the MRDIMM socket (2.6: about 23). Later readings: 3.3
  (25; the spoken "about level with the MRDIMM socket" is gone in draft 6, architect r5 m5: the ticks carry it), 3.5
  (8), 4.3 (113, "against the server socket's nine", the job's peak; "≈ 13×" on the tick label, decision I4), 5.1 (about
  one token every two seconds on one CXL module). The
  "floor" wording of drafts 3–4 is gone (decision G8, narrative N15): the job is said only as a ceiling.
- **Seconds to read the whole memory once** (capacity ÷ bandwidth): the job's last form (decision H4). 6.1 bridges it
  aloud ("Our job timed one read of the model; now time one read of a whole tank."); the diagonals of the map in 6.2
  "mark the time to read a whole memory once: the shorter it is, the more often each byte can be used" (decision I5).
  Always in seconds, never "times a second".
- Scene ids as in draft 3 (renumbered after review round 2; old ids in brackets). Fact-sheet rows keep their numbers.

---------------------------------------------------------------------------------------------------------------------

## Act 0. Four packages, one cell (2.1 min)

### 0.1 Four packages, one kind of cell (target 1:05)
**Claim.** Four kinds of memory store a bit the same kind of way, yet one package delivers about two hundred times the
bandwidth of another; the difference is the wires, the wires decide cost, energy and speed, and each choice of wire
costs something.

**Narration**

One of these four memory packages sends out about two hundred times as many bytes per second as another.
They come from a server module, a phone, a graphics card and an AI accelerator.
Open them up, and every memory die, a thin piece of silicon, holds the same kind of cell: one transistor and one tiny capacitor. [F171] [F1]
One DDR5 chip, with eight data wires, delivers about six point four gigabytes per second. [F3]
One stack of high bandwidth memory, a dozen dies on a base die, can deliver about twelve hundred. [F4] [F107]
The difference is not in the cells but in the wires that bring the bits out. [F3] [F4]
Those wires set what a server costs, how much power a phone's memory draws, and how fast an AI model answers. [F173]
And each choice of wire buys something by giving something else up: that is why all four still exist.

**On screen.**
1. Four packages side by side, the hook line written under them: "one sends out ≈ 200× the bytes per second of
   another [model]".
2. Labels appear on the packages: "server module (DDR5)", "phone (LPDDR5X)", "graphics card (GDDR7)", "AI accelerator
   (HBM3E)".
3. Each package opens to show its dies: one die in the DDR5 chip; "8–12 DRAM dies on a base die [JEDEC; press]" in the
   HBM3E stack. Label: "die = one piece of silicon; a package holds one or more". The view zooms into a memory die to
   the same 1T1C cell in all four (the HBM base die stays grey: it holds no cells).
4. Two bars from zero, same axis in GB/s: "one DDR5 chip: 8 wires × 6.4 Gb/s = 6.4 GB/s [model on vendor spec]" and
   "one HBM3E stack (12 dies): 1,024 wires × 9.2–9.8 Gb/s = 1.18–1.25 TB/s [vendor spec; 9.8 via secondary; model]".
   The DDR5 bar is a sliver; a small magnifier shows it. A small note under the stack bar: "per die: see Act 4".
5. Three small icons under the bars as the stake line is spoken: a server price tag, a phone battery, a token counter
   (no numbers).

**Detail.** Draft 7: the scene ends "…: that is why all four still exist" (narrative r6 m1). DDR5-6400, x8 chip. HBM3E: rated parts, several makers; 1,180 GB/s at 9.2 Gb/s [vendor spec], 1,229 GB/s at
9.6 Gb/s [model on vendor spec]. The stake line is paid off in 2.1 (server cost), 3.4 (energy) and the job counters
(AI speed). Source line: "Sources: Micron DDR5 datasheet; Samsung HBM3E page; SK hynix release, 2024; HBM3E
announcements summarised in public references".

### 0.2 Two numbers and one job (target 1:00)
**Claim.** Two numbers matter to the user, how much fits (GB) and how fast it comes out (GB/s), and one job shows both.

**Narration**

Two numbers describe any memory.
Capacity: how many gigabytes fit.
Bandwidth: how many gigabytes per second come out.
One job makes both concrete: a language model with seventy billion parameters at one byte each, about seventy gigabytes. [F5]
To produce each new token, roughly a word, it reads every one of those bytes once. [F6]
So capacity decides whether it fits, and bandwidth sets a ceiling: for one user, bandwidth divided by seventy gigabytes, in tokens per second. [F6]
Measured machines reach about sixty to eighty percent of it. [F7]
Serve many users at once, and one read of the model serves them all, but each keeps its own working memory. [F162]
So more capacity means more users. [F162]
Either way, every byte must come out of memory: why not make the chip itself faster?
The answer starts inside the cell.

**On screen.**
1. A 70 GB block: "Llama 3.3 70B, 1 byte per parameter: 70.6 GB [model]", swept left to right once per token
   ("token ≈ a word").
2. A "fits?" gauge (capacity) and a counter "tokens per second, at most".
3. Formula: "tokens/s ≤ bandwidth ÷ 70.6 GB (one user) [model]".
4. Validation strip: "measured, smaller models, processors with memory in the package: about 80 % of this ceiling
   [measured, community benchmark]"; under it, smaller: "one measured server: ≈ 60 % of its rated bandwidth [press, measured;
   model]".
5. A small second block beside the model: "working memory per user (KV cache): 320 KiB per token; 8,192 tokens ≈
   2.7 GB [model]".

**Detail.** Draft 8: "Measured machines reach about sixty to eighty percent of it" (viewer r7 m13, accuracy r7 A-m4: the
strip's server reached ≈ 60 % of rated bandwidth, the in-package machines ≈ 80 %; strip unchanged). Ceiling ignores compute, software and interconnect. Validation: median of the memory-bound runs, 7B models,
Apple M-series machines; all 43 runs below the ceiling. Server strip: the two-socket STREAM result of 2.6, 1,201 GB/s
of a rated 2,048 (DDR5-8000) and 1,901 of 3,277 (MRDIMM-12800), both ≈ 58–59 % [model on press, measured]; the
yardstick ceilings use rated bandwidth, so a server reaches less of them (architect r4 A9, on screen only). KV cache at 16-bit; weights at 8-bit. Source line: "Model
config: Meta Llama 3.3 70B; measurements: llama.cpp community benchmark, 2023".

---------------------------------------------------------------------------------------------------------------------

## Act 1. Inside the die (4.5 min)

### 1.1 A charge that leaks (target 0:45)
**Claim.** A bit is a small charge that leaks, so all DRAM must be rewritten many times a second, and that costs time.

**Narration**

Zoom into that cell: its bit is a tiny charge, and that causes two problems.
The capacitor holds a few tens of thousands of electrons when freshly written. [F8]
That charge leaks away, so every cell must be read and rewritten before it fades: that is refresh. [F9]
It is why this memory is called DRAM: dynamic. [F9]
In DDR5, every cell is rewritten within thirty-two milliseconds, and twice as often above eighty-five degrees. [F10]
Refresh commands pause the whole die; under full read load, that cost our simulated DDR5 about eight percent of its bandwidth. [F11] [F12]
Every DRAM family pays some of this tax. [F9]

**On screen.**
1. A capacitor with electrons draining: "≈ 20,000–40,000 electrons (6–7 fF cell) when freshly written [analyst
   estimate; model]".
2. A refresh sweep moving down the array, topping cells up: "DDR5: all cells within 32 ms; every 16 ms above 85 °C
   [vendor spec]".
3. A bar of one DDR5 channel's time (32 wires), refresh share shaded: "16 Gb die: 8 % [sim]"; then, unspoken, "32 Gb die,
   longer pause per command (410 ns [vendor spec]): 11 % [sim]".
4. Small line: "refreshing one bank per group: 6–9 % faster (maker's simulation) [vendor white paper]".

**Detail.** 8,192 refresh commands in 32 ms, one every 3.9 µs (≤ 85 °C); 6–7 fF cell [analyst estimate]. Electrons:
40,000 is the analyst's stored charge (6.4 fC); the charge that tells a one from the half-supply reference is about
half of it, ≈ 20,000 [model; estimate] (architect r5 m9). Simulation:
all-bank refresh, saturated reads, one 32-bit channel (JEDEC: sub-channel). Check by arithmetic: 295 ns ÷ 3.9 µs = 7.6 % [model on
vendor spec]; 410 ns (24 and 32 Gb dies, module maker's datasheet) ÷ 3.9 µs = 10.5 % [model on vendor spec]. The
maker's 6–9 % is system throughput in its own simulation and workload, not a share of the 8 % above. The 32 Gb and
per-bank lines left the narration in draft 5 (narrative r4 N3); they stay on screen and in the description. Draft 8:
"Every DRAM family pays some of this tax" (architect r7 m8: LPDDR, GDDR and HBM normally refresh per bank while other
banks work; the 8 % is the all-bank case). Refresh
returns in 4.5 (hot stacked dies refresh more often). Source line: "Sources: Micron DDR5 datasheet and white paper;
SK hynix and Advantech DDR5 datasheets; our simulation (Ramulator 2)".

### 1.2 Opening a row (target 1:05)
**Claim.** Reading means opening a whole row; a tiny charge on a large bitline sets how long that takes, so it has not
become faster.

**Narration**

The second problem is reading it: the chip first opens its row, in DDR5 about eight thousand cells that open together. [F13] [F14]
Opening it connects each cell to its bitline, a long wire with far more capacitance than the cell. [F15]
The tiny charge barely moves it, so a sense amplifier waits for that small swing, amplifies it and writes it back. [F15]
A bank is one array, a grid of these rows, with its own sense amplifiers, and a chip has many. [F16]
That wire and that wait, not the pins, set the time to open a row: about fourteen nanoseconds in DDR4. [F15] [F17]
In DDR5, whose pins run twice as fast, it is fourteen to sixteen. [F17]
And in every family we can check, graphics included, a bank waits about forty-five to sixty nanoseconds before its next row. [F19]
Same kind of cell, and rows that open at about the same speed.

**On screen.**
1. A row of cells dumping charge onto long bitlines; each bitline drawn much fatter than its cell; a small swing grows
   slowly on a trace, then a strip of sense amplifiers snaps it to full height and restores the row. "row: 1 KB (DDR5
   chips with 4 or 8 data wires) [vendor spec]"; "bitline capacitance ≫ cell capacitance [estimate]".
2. Two stopwatches, DDR4 and DDR5, stopping at nearly the same place while a pin-rate dial doubles 3,200 → 6,400 MT/s
   ("MT/s = million transfers per second per wire").
3. Bars from zero, "time to open a row (tRCD)": DDR4-3200 13.75 ns [vendor spec]; DDR5-6400 14.4 ns (faster grade)
   [JEDEC bin via simulator preset] and 16.0 ns (slower grade) [vendor spec]; LPDDR4X 18 ns [vendor spec]; HBM2
   16 ns [paper].
4. Second set, "time before a bank opens its next row (tRC)": DDR4 45.75 ns, DDR5 48 ns, LPDDR4X 60 ns [model on vendor
   spec]; GDDR6 ≈ 45 ns, HBM2 45 ns [paper].

**Detail.** Draft 8: "one array, a grid of these rows" defines "array", used again in 1.3 and 3.4 (viewer r7 n2). Draft 7: "in every family we can check" (accuracy r6 n6: GDDR7 and HBM3 onward publish no tRC). DDR4-3200 22-22-22; DDR5-6400 46-46-46 (AN, a JEDEC bin; the recorded datasheet lists only 52-52-52) and
52-52-52 (B). No GDDR7 or HBM3/HBM4 bars (no public timing table); no GDDR tRCD (only tRC is public). Bitline
mechanism: charge sharing with a bitline many times the cell's capacitance; sensing and restore are part of the row
cycle [estimate, from the notes]. Source line: "Sources: Micron DDR4, DDR5 and LPDDR4X datasheets; O'Connor et al.,
MICRO 2017; Lin et al., USENIX Security 2025 (GDDR6)".

### 1.3 Doing more at once (target 1:35)
**Claim.** Speed comes from doing more at once: an open row held in the sense amplifiers, many bits fetched from it
together and sent as a burst, banks taking turns; and because a request's size, the atom, stays fixed, longer bursts
force narrower channels (DDR5's 32-wire channels).

**Narration**

So speed has to come from doing more at once.
Once a row is open, its sense amplifiers hold all of it. [F175]
Each read takes a batch of bits per pin from that open row, a prefetch, and sends them out in turn as a burst. [F20] [F175]
DDR5's pins run twice as fast as DDR4's, and each read fetches sixteen bits per pin instead of eight. [F22]
In both, the chip hands over one batch about every two and a half nanoseconds: DDR5 doubled the batch, not the pace. [F22]
Graphics memory pays for a faster pace, one batch about every nanosecond, with extra silicon on the path out of the array. [F21]
Its rows open no faster. [F21]
And a DDR5 chip has thirty-two banks that take turns: while one bank opens a row, others serve reads. [F25] [F175]
Chips that share one set of command wires form a channel. [F27]
In DDR5, four eight-wire chips make one: thirty-two data wires. [F23] [F27]
One burst on those thirty-two wires returns sixty-four bytes, a cache line, the block a processor fetches: the atom. [F23]
Other memories mostly use thirty-two bytes; bigger atoms would move bytes nobody asked for. [F24]
The atom stays fixed, so longer bursts need narrower channels: watch for that rule. [F24]

**On screen.**
1. The open row lit in the sense-amplifier strip of 1.2: "open row: 1 KB held in the sense amplifiers"; batches peel
   off it one at a time toward a fast serializer on one pin; the burst leaves as beats.
2. "DDR4-3200: 8 bits per pin"; "DDR5-6400: 16 bits per pin"; then, as the pace line is spoken: "same bank group: one
   batch per 5 ns (DDR4 and DDR5); alternating groups: 2.5 ns at DDR4-3200 and DDR5-6400 [vendor spec]"; small, under
   it: "alternating groups, DDR5-4800: 3.3 ns; DDR5-8800: 1.8 ns [model on vendor spec; JEDEC via press]".
3. "GDDR6: one batch per 1 ns → 16 Gb/s per pin [vendor spec]"; the row-open stopwatch of 1.2 beside it, unchanged.
4. Banks lighting in turn across groups, one opening a row while another streams: "DDR5 (4- and 8-wire chips): 32 banks in 8 groups:
   reads alternate groups to keep the pins busy [vendor spec]".
5. Four x8 chips side by side; their wires merge into one band with a command wire above it: "channel = chips that
   share one set of command wires"; "DDR5 channel: 4 × 8 = 32 data wires [vendor spec]". (The second band and the
   server module's pair wait for 2.1.)
6. The atom as a brick: "DDR5: 32 wires × 16 beats = 64 B = one cache line [model]".
7. The same brick per family, one at a time: "LPDDR 16 × 16 = 32 B"; "GDDR6 16 × 16 = 32 B"; "HBM3: 32 × 8 = 32 B"
   [vendor spec; JEDEC]; "GDDR7: four channels per chip [JEDEC via press]".
8. The rule as an equation: "wires × beats = atom (fixed)".

**Detail.** Draft 9, final (triage owner, after the reviser): the spoken pace line is **reverted to draft 8's** "Either way, the array hands over one batch about every two and a half nanoseconds: DDR5 doubled the batch, not the pace." because the next line's GDDR "one batch about every nanosecond" (F21, Micron's array cycle at 16 Gb/s) is on the alternating-group basis; speaking DDR on the same-group basis (5 ns) and GDDR on the alternating one would compare different bases. The same-group 5 ns stays on screen (item 2) with item 4's bank-group reason. The reviser's text follows for the record. Draft 9 (architect r8 m1; the decision's condition is met): "From one group of banks, a new batch can leave
only about every five nanoseconds, in DDR4 and DDR5 alike: DDR5 doubled the batch, not the pace." [F22] [F25]. The pace
is now spoken on the same-bank-group cycle, tCCD_L, which is set in nanoseconds and does not follow the speed grade:
DDR4-3200 tCCD_L 5.0 ns (8 clocks) [vendor spec, S-DDR-03, as checked in S01's preset table,
`results/s01_array/preset_vs_source.csv`: source 5.0 ns, preset 5.00 ns]; DDR5 tCCD_L = max(8 clocks, 5 ns)
(`docs/studies/s01_array.md` preset check; S-DDR-04 via the S01 table, 4.99 ns at DDR5-6400 and at DDR5-4800 in
`presets_ns.csv`), so 5 ns from DDR5-4800 to DDR5-8800 [model on vendor spec]. The 2.5 ns of draft 8 is tCCD_S
(reads that alternate bank groups), set in clocks, so it follows the grade (3.3 ns at 4800, 1.8 ns at 8800); it stays on
screen (item 2), and item 4 says what bank groups are for (ddr Mechanisms: "More groups → more chances to alternate →
the pins stay busy"). GDDR's "one batch about every nanosecond" (next line, F21) is Micron's array cycle at 16 Gb/s; the notes do not say how it relates to GDDR6 bank groups (architect r9 m1), so the spoken DDR line now says "the chip", not "the array"; no GDDR6
same-group figure was added (not in the decision). Draft 8 (viewer r7 m6): "DDR5 doubled the batch, not the pace" and "Graphics memory pays for a faster pace…": the
pace is a cost choice, not a limit of the array. Same bank group: wait about twice as long (tCCD_L ≈ 2 × tCCD_S) [vendor spec]; the 2.5 ns cadence holds for
reads that alternate bank groups. GDDR5 32 × 8 = 32 B. GDDR7 per-channel pin count and access size are not stated in
the public JEDEC summary and are not shown. The faster GDDR column path: no public source states its area cost; "its die
spends extra silicon" (draft 7, viewer r6 m1) is our estimate and is not linked to the wafer ratio of 3.3 (viewer r6 m10
declined). "About every two and a half nanoseconds" (architect r6 m2): 16 bits ÷ 6.4 Gb/s = 2.5 ns at DDR5-6400 (and
8 ÷ 3.2 at DDR4-3200); across DDR5 grades 16 ÷ 4.8 = 3.3 ns to 16 ÷ 8.8 = 1.8 ns [model on vendor spec]; "the pins
doubled, its pace did not" compares DDR4-3200 with DDR5-6400 (architect r6 m3). Source line: "Sources: Micron TN-ED-03
(GDDR6), DDR4/DDR5 datasheets and DDR5 white paper; JEDEC GDDR7 and HBM3 releases".

### 1.4 The exit (target 1:05)
**Claim.** The banks of a die could deliver far more than its pins carry; each memory type is a different exit, and
the exits form a ladder.

**Narration**

One bank is slow, but a chip has many; if each had its own way out, together they could deliver far more than its pins carry. [F26]
One die built to compute inside the memory shows it: about five hundred gigabytes per second inside, thirty-two at its pins. [F26]
The exit, the wires out of the chip, is the bottleneck: their bandwidth is data wires times bits per second per wire, over eight. [F28]
Each memory type that follows is a different exit, and they form a ladder.
Long wires shared by many chips; short private wires; thousands of very short wires inside one package.
Each step buys bandwidth or energy, and gives up capacity or the freedom to swap a part.
Each rung keeps the same cell, in a die built around its exit. [F21] [F120]
Start with the longest, most shared wires.

**On screen.**
1. A die glowing with traffic across its banks, each bank with a small consumer of its own; a thin stream leaving
   through the pins: "inside: 512 GB/s (peak) / at the pins: 32 GB/s (peak) [vendor spec]".
2. Formula: "bandwidth (GB/s) = data wires × Gb/s per wire ÷ 8".
3. The ladder as three rungs: "shared wire (DDR on DIMMs)", "private wire (GDDR, LPDDR)", "thousands of short wires
   (HBM)"; under them, small: "each rung: the same cell, in a die designed around its exit [estimate]" (architect r5
   m3), now shown as the line "Each rung keeps the same cell…" is spoken (draft 9).

**Detail.** Draft 9 (narrative r8 n2): "Each rung keeps the same cell, in a die built around its exit." [F21] [F120]
reconciles "same cell" with the die costs of 3.3 (F150) and 4.5 (F119, F120); the die design around the exit is our
estimate (F21: "extra silicon on the path out of the array" [estimate]; F120: ≈ 3× wafer per GB for HBM [press]). One GDDR6-based compute-in-memory die; both figures are peaks during bursts, all banks. "If each had its
own way out": in a standard die the banks share one datapath sized to the pins; the compute die gives each bank a
local consumer (architect r5 m4) [estimate; analyst: a standard chip's pins use "only 1/16th of the underlying
potential of the banks"]. Source line: "Sources: SK hynix, Hot Chips 2024; SemiAnalysis 2024".

---------------------------------------------------------------------------------------------------------------------

## Act 2. The shared wire: DDR and the DIMM (6.7 min)

### 2.1 The DIMM's bargain (target 1:20)
**Claim.** The DIMM's bargain is capacity you can add: many chips, several ranks and slots, on one set of wires, each
chip a load; servers count two DDR5 channels as one memory channel; the job's yardstick, a socket with twelve memory
channels, is set here.

**Narration**

The memory in most servers and desktop PCs is DDR, on a plug-in module called a DIMM. [F183]
Its bargain is capacity you can add later; in one large cloud, memory can be half a server's cost. [F33]
A server module carries two thirty-two-wire channels, each with eight more wires for error checking. [F30]
Servers count the pair, eighty wires, as one memory channel. [F30]
Many server modules use narrower chips, four data wires each: ten of them fill one channel, eight for data and two for checking. [F31]
The chips that answer one command together are a rank: here, those ten. [F31]
A module often carries two ranks, and a memory channel can take two modules, all on the same data wires. [F32]
That is how a server reaches terabytes, but every chip on those wires is a load: one more input the signal has to drive. [F34]
A common server socket drives twelve such memory channels, rated at about six hundred gigabytes per second. [F66]
On our job, that allows at most about nine tokens per second: keep that number. [F66]

**On screen.**
1. Customer line: "DRAM can be 50 % of server cost (Microsoft Azure) [paper]".
2. A motherboard with two slots on one memory channel. "DDR5 DIMM: 288 pins, 133 mm [press]".
3. The 32-wire band of 1.3 gains its check wires and a twin: "DDR5 channel: 32 + 8 wires"; then the pair is boxed:
   "memory channel = 2 channels, 80 wires [vendor spec]"; small, once: "JEDEC: sub-channel".
4. Ten narrow chips fill one channel, 8 on data and 2 on check wires, and light as one rank answers: "rank: 10 four-wire
   (x4) chips per channel [model]".
5. A second module is plugged in; its chips join the same wires: "up to 2 modules per memory channel [vendor spec]".
6. Job counter: "12 memory channels (64 data wires each) × DDR5-6400: 614 GB/s (rated) → at most 8.7 tokens/s; fits [model]"; the 8.7
   becomes a reference tick drawn on every later counter.

**Detail.** Draft 9 (narrative r8 m1): "A server module carries two thirty-two-wire channels, each with eight more wires
for error checking." (the decision's exact text; "those channels" pointed back three minutes, to 1.3). Draft 8: item 6 "64 data wires each" (viewer r7 m8: 12 × 64 × 6.4 ÷ 8 = 614). Viewer r7 m7 ("two of the
thirty-two-wire channels we just built") was dropped for the word budget (first in the decisions' drop order); the
screen's 32-wire band of 1.3 (item 3) carries the referent. Draft 7: "most servers and desktop PCs" (accuracy r6 A-m8: many laptops ship soldered LPDDR5X or DDR5,
F183 [estimate]); "Many server modules use narrower chips" (accuracy r6 A-m5: x8 RDIMMs are common, and 3.4's module
is one); the rank defined by what it does (architect r6 m4, m5); "a load: one more input the signal has to drive"
(viewer r6 m2). Or 5 × x8 chips per channel; 20 x4 chips per rank on the module (a rank spans both channels; each
channel's ten answer its own requests). JEDEC's names: the 40-wire channel is a "sub-channel", the 80-wire pair a
"channel"; the narration follows the server count (decision H1). Yardstick moved here from 2.7 in
draft 5 (decision G7): 12 × 51.2 = 614 GB/s, ÷ 70.6 GB = 8.7 [model]. Source line: "Sources: JEDEC DDR6 preview
coverage (DDR5 dimensions), Rambus, ServeTheHome, AMD EPYC 9005 datasheet; Li et al., ASPLOS 2023".

### 2.2 Every load reflects (target 1:10)
**Claim.** Every load on a wire reflects part of the signal, so sharing costs speed, and the job counter drops.

**Narration**

A pulse on one data wire passes every slot, and in each slot it reaches one chip of every rank. [F34]
Each load hangs off the line as a short branch, a stub, and reflects part of the pulse back. [F34]
Resistors in every chip on the line, called on-die termination, absorb the pulse and damp its echoes. [F35]
An eye diagram overlays thousands of bits; its opening is the margin for telling one from zero. [F36]
On an older DDR4 server, the measured margin was about a hundred and sixty millivolts with one module per memory channel. [F37]
With two, it fell to about one hundred. [F37]
So one current server processor is qualified at sixty-four hundred million transfers per second with one module per memory channel. [F38]
With two, fifty-two hundred. [F38]
Sharing buys capacity, and the bill is speed: on our job, nine tokens per second become about seven, and on many sockets fewer. [F176]

**On screen.**
1. A pulse travelling down a bus with three slots; an echo returning from each slot; each chip input marked "load".
2. Resistors switching in on the idle chips and in the receiving chip; a small equaliser trimming the tail.
   (Schematic; no numbers.)
3. An eye diagram closing in three steps with a margin ruler: "159 mV (1 module) → 103 mV (2) → 56 mV (3), DDR4 at 2,400
   MT/s [vendor white paper, measured]". The eye and a rate dial (in MT/s) shrink to a corner and stay there through
   2.6: each fix moves them.
4. "at 2,133 MT/s with 3 modules: 70 mV [vendor white paper, measured]"; "MT/s = million transfers per second, one bit
   per wire each".
5. A rate dial stepping down: "Xeon 6 6700P: 6,400 MT/s with 1 module per memory channel; 5,200 MT/s with 2
   [press]"; small, under it: "select models: 8,000 MT/s at 1 module per memory channel (announced July 2026) [press]".
6. "DDR5-8000 RDIMM, MRDIMM-12800: 1 module per memory channel only [vendor spec; press]".
7. The job counter of 2.1 steps down: "12 memory channels at the 2-module rate of the processor above (5,200 MT/s):
   499 GB/s → at most 7.1 tokens/s [model]", beside the 8.7 tick.

**Detail.** Draft 8: "A pulse on one data wire … reaches one chip of every rank" (viewer r7 m12). Draft 7: "and on many sockets fewer" (viewer r6 n2). DDR4-2400, 32 GB 2Rx4 RDIMM, read eye. Select 6700P models were announced for 8,000 MT/s at one module per
channel in July 2026, for August 2026 [press]. The 7.1 applies the 6700P's two-module rate (5,200 MT/s) to the
twelve-channel yardstick socket, whose own two-module rate is not in our sources: 12 × 64 bits × 5.2 GT/s ÷ 8 =
499 GB/s, ÷ 70.6 GB = 7.1 [model]. The yardstick socket's own two-module rate may be lower (accuracy r5 A2: search
snippets only, not in our notes), hence "or fewer"; try AMD's EPYC 9005 memory population guide before the render.
Source line: "Sources: IDT and Micron, DDR4 LRDIMM white paper, 2016; Micron DDR5
datasheet; ServeTheHome 2026; Intel Xeon 6 specifications; AMD EPYC 9006 white paper".

### 2.3 One chip listens for the module (target 0:35) [absorbs d2 2.4]
**Claim.** The first fix buffers the command wires: one chip listens for the whole module; PC modules buffer only the
clock (on screen only from draft 7).

**Narration**

Command wires suffer first: every chip on a channel listens to them; without help, up to twenty loads on each wire. [F40] [F41]
The first fix, a registering clock driver, the RCD, re-times and re-drives them, so the processor sees one load per module instead of one per chip. [F41]
That is a registered module, an RDIMM.
It costs a chip, about a clock of delay, and a new RCD design for every speed step. [F42]

**On screen.**
1. One channel's command wires fanning out to its 20 chips (2 ranks of x4), then collapsing into one RCD in the middle of the module; the data wires stay
   direct from edge to chips. The corner rate dial ticks up.
2. "each command wire: 5–20 chip inputs per channel → 1 load per module, the RCD [vendor spec; count = model]".
3. "RCD generations: 4,800 … 9,600 MT/s [vendor spec]"; "delay: about one clock [estimate]".
4. Silent (draft 7: the spoken CKD line moved to screen for the word budget, viewer r6 n8): a PC module, a clock wire
   fanning to eight chips, its edges sagging; one small driver restores them. "desktop and laptop modules: no RCD;
   from 6,400 MT/s a clock driver (CKD) on the clock, the wire that reaches every chip [vendor spec; estimate]".

**Detail.** Draft 9 (architect r8 n2): "every chip on a channel listens to them; without help, up to twenty loads on each
wire" (every module with 20 chips per channel has an RCD: the count is the unregistered counterfactual). Draft 8 (decision J2, accuracy r7 A-M2, architect r7 m9): "every chip on a channel listens to them, up to twenty
loads on each wire": in DDR5 each channel has its own command wires, reaching 5 chips (1Rx8 with check chip) to 20
(2Rx4 with check chips) [model on vendor spec]; draft 7's "ten to forty" was the per-module count. Draft 7: "Command wires suffer first" (viewer r6 m5); the next
line keeps "The first fix". RCD steps 4,800, 5,600, 6,400, 7,200, 8,000, 9,600 MT/s. UDIMM (desktop) and SODIMM (laptop) have no RCD.
The CKD manages clock jitter and timing (Rambus); "the wire that reaches every chip" replaces draft 6's "the fastest
wire" (accuracy r6 A-m7: at DDR5-6400 the clock and a data wire share a 3.2 GHz fundamental) [estimate, F53]. Source line: "Sources: Rambus RCD and client clock driver pages; IDT
and Micron 2016".

### 2.4 Buffer the data too (target 0:35) [d2 2.5]
**Claim.** The second fix buffers the data wires too, for capacity, and DDR5 servers mostly stopped needing it.

**Narration**

The second fix is for the data wires, still direct, so every rank and module loads them. [F43]
A load-reduced module, the LRDIMM, buffers them too: the bus sees one buffer instead of several ranks. [F44]
With three DDR4 modules per memory channel it ran at twenty-four hundred instead of twenty-one hundred, paying in delay, power and price. [F45] [F44]
DDR5 servers mostly dropped it: bigger dies, and stacks of dies we will meet shortly, supplied the capacity instead. [F46]
Remember this buffer; it comes back.

**On screen.**
1. Nine small buffers appear along the module edge; three loaded slots run again; the corner eye reopens.
2. "3 modules per memory channel, both at 2,400 MT/s: read eye 56 → 84 mV"; on its own line, "fastest stable: RDIMM 2,133,
   LRDIMM 2,400 MT/s" [vendor white paper, measured].
3. The slots thin out to one: "AMD EPYC 9004 supported list: RDIMM, 3DS RDIMM [press]".

**Detail.** Draft 8: viewer r7 n4's spoken unit ("million transfers per second") was removed again by the triage
owner's trim (r7_decisions addendum, −4 words); the line says "twenty-four hundred instead of twenty-one hundred" and the
corner dial shows MT/s (record corrected in draft 9, accuracy r8 A-n1). Draft 7: "bigger dies, and stacks of dies we will meet shortly" (viewer r6 m6; 3DS in 2.7). Both eyes measured at 2,400 MT/s with three modules [vendor white paper, measured]. The buffer's cost in
delay, power and price is our estimate (no recorded quote). Why DDR5 dropped it is our reading of the ddr notes
[estimate]; the "third slot" reason of draft 5 is gone (accuracy r5 A4: three modules per channel mostly ended with
DDR4, while LRDIMMs stayed common in two-slot DDR4 servers). Source line: "Sources: IDT and Micron 2016; ServeTheHome
2023".

### 2.5 DDR5 rebuilds the module around the atom (target 0:55) [d2 2.6]
**Claim.** By the rule of 1.3, DDR5 split the module into two half-width channels to keep the 64-byte atom; a second
level of ECC moved inside every die, and the split doubled the cost of the module's error correction.

**Narration**

Here is that rule at work: DDR5 rebuilt the module around the atom. [F47]
DDR5's sixteen-bit batch means a burst of sixteen transfers on each wire; on DDR4's single sixty-four-wire channel that would return two cache lines. [F47]
So the module's two forty-wire channels work alone, each with its own commands, returning one line. [F47]
Server modules have long carried extra chips for error correction, ECC: check bits that find and fix flipped bits. [F49] [F51]
Inside each die, DDR5 added a second level, because smaller cells produce more single weak bits. [F50]
And the split doubles the check chips. [F52]
To survive a whole chip failing, each channel needs its own two check chips, a quarter more chips instead of an eighth. [F51] [F52]

**On screen.**
1. The rule of 1.3 returns as an equation, "wires × beats = atom (fixed)". DDR4's single 64-wire channel with a 16-beat burst:
   "64 × 16 = 128 B = two cache lines [model]"; it splits into two 32-wire channels, each with its own command wires,
   each answering one 64 B request. The corner rate dial stays still.
2. A whole x4 chip goes dark and its data are rebuilt from the others: "single-device correction on DDR5 RDIMM [vendor
   spec]".
3. One bit flips inside a die and is fixed there: "on-die ECC: 8 check bits per 128; not reported per read [vendor
   spec]".
4. Each channel gains its own 8 check wires. Bars from zero, "check bits per data bit": "DDR4 8/64 = 12.5 %;
   DDR5 8/32 = 25 % [model]"; a small label: "9x4 modules (9 chips per channel, 32 + 4 wires): 12.5 %, weaker correction [vendor spec;
   model]".
5. "both levels: about a third more bits than data [model]".

**Detail.** Draft 9 (architect r8 n1, viewer r8 m3): "DDR5's sixteen-bit batch means a burst of sixteen transfers on each
wire; on DDR4's single sixty-four-wire channel that would return two cache lines." ("batch" as in 1.3: the internal
prefetch depth is an implementation choice, F22; the 64-wire channel named as the counterfactual, DDR4's module width,
S-DDR-31). Draft 8: "to survive a whole chip failing, each channel needs its own two check chips" (viewer r7 m5). Draft 7: "DDR5's sixteen-bit prefetch means a burst of sixteen transfers on each wire" ties the burst to
1.3 (viewer r6 m7); "two forty-wire channels" (viewer r6 m4); screen "9x4 modules (9 chips per channel, 32 + 4
wires)" (accuracy r6 A-m6: S-DDR-31 "In 9x4 DIMMs, each channel consists of 36 bits, 32 data bits plus 4 ECC bits").
Single-device correction needs x4 chips [estimate]. Both levels: 136/128 × 80/64 = 1.33 [model]. On-die ECC
is single-bit correction; DDR5 error-check-and-scrub reports counts, not each correction. "Doubles the check chips":
DDR4 x4 RDIMM, 2 check chips per 16 data chips; DDR5, 2 per channel, 4 per 16 data chips [model on vendor spec]. The
split also halves the load on each set of command wires (each reaches half the module's chips) and allows two requests
in flight per module (architect r6 m3) [estimate]. Draft 6 opens on the 1.3 rule and ends on the cost (narrative r5
N4). Source line: "Sources: Micron DDR5 white paper; Rambus; ServeTheHome; AMD EPYC 9006 white paper".

### 2.6 The buffer returns (target 1:20) [d2 2.7]
**Claim.** Core counts outran the bus; the answer was more memory channels, and then two ranks working at once behind
buffers that are the only load on fast wires.

**Narration**

Meanwhile, cores multiplied faster than bandwidth: each core's share kept falling back to about three gigabytes per second. [F56]
The first answer was more memory channels: sixteen per socket in the newest servers. [F57]
Then a trick: run the DRAM chips at a comfortable speed, and only the wires to the module's buffers at twice that. [F58]
A multiplexed-rank module, the MRDIMM, puts two ranks behind a multiplexing RCD and ten data buffers. [F59]
The buffers are the only load on those wires, so they can run fast, almost like a private wire. [F58]
Both ranks work at the same time, each at sixty-four hundred. [F60]
The buffers weave their data together at twelve thousand eight hundred: about a hundred gigabytes per second, twice a sixty-four-hundred module. [F60]
On our job, sixteen memory channels of them, a third more channels at twice the rate, would allow about twenty-three tokens per second, against nine. [F167]
The data buffer, invented for capacity, came back for bandwidth.
In exchange: ten more chips, more power and price, and one module per memory channel. [F62]

**On screen.**
1. Bars from zero, "GB/s per core (one maker's table)", growing one by one with their core counts: 2017 5.3; 2019 3.2;
   2022 4.8; 2024 3.2 [vendor spec]. The 2026 slots stay empty.
2. Memory channels per socket 12 → 16 (2026) [vendor spec].
3. Two ranks fetch at the same time; ten small buffers interleave their data onto wires running twice as fast:
   "2 ranks × 6,400 MT/s → 12,800 MT/s to the processor [vendor spec]". The corner rate dial jumps to 12,800. Small,
   as the cost line is spoken (draft 7, moved from speech): "full gain only with both ranks busy [estimate]".
4. "102.4 GB/s per memory channel, against 51.2 [vendor spec]". Now the 2026 bars fill in as the answer: "2026: 4.0 (RDIMM),
   6.4 (MRDIMM) [vendor spec]".
5. Measured bars: "STREAM (a standard bandwidth test), 2 sockets: 1,201 GB/s (DDR5-8000 RDIMM) → 1,901 GB/s
   (MRDIMM-12800) [press, measured]".
6. The job counter climbs past the 8.7 tick: "16 memory channels × MRDIMM-12800: 1,638 GB/s → at most 23 tokens/s
   [model]"; a second, lighter tick stays at 23.

**Detail.** Draft 7: "a third more channels at twice the rate" (viewer r6 m8: 16 ÷ 12 = 1.33; 102.4 ÷ 51.2 = 2.0;
1,638 ÷ 614 = 2.7 [model]); "12 → 16 (2026) [vendor spec]" (accuracy r6 n5, S-DDR-22); "and the full gain only with
both ranks busy" moved to screen (item 3) for the word budget (r6_decisions cut list). The spoken measured line (1,901 against 1,201 GB/s) left the narration in draft 6 for the word budget
(narrative r5 N3); the measured bars stay on screen (item 5), which also removes the heard "twice" against a measured
1.6× (viewer r5 m6). "Twice a sixty-four-hundred module": 102.4 ÷ 51.2 = 2.0; against the same platform's DDR5-8000 RDIMM
(64 GB/s) it is 1.6, which the measured bars show (1,901 ÷ 1,201 = 1.58) [model]. 2017: 32 cores, 8 × DDR4-2666; 2024: 192 cores, 12 × DDR5-6400; 2026: 256 cores, 16 channels. 1 MRCD + 10
MDB per module [vendor spec]. Unloaded latency: "broadly comparable to RDIMM" (AMD), so no delay is claimed. Source
line: "Sources: AMD EPYC 9006 white papers; Rambus; Tom's Hardware 2024; StorageReview, November 2026".

### 2.7 Capacity behind one load, and the score (target 0:55) [d2 2.8]
**Claim.** The largest modules stack dies behind one load, at a price in stacking; the shared wire's score is capacity
and serviceability, and it pays in speed, pins and energy; a graphics card wants the opposite trade.

**Narration**

The largest modules stack dies: in a package called 3DS, they are joined by through-silicon vias, or TSVs, copper columns through each thinned die. [F63]
Only the bottom die talks to the bus, so each stack is one load, and one module can hold five hundred and twelve gigabytes. [F63] [F64]
Stacking has a price; HBM will show it in full. [F63] [F100]
Now keep score on a wire card, one per family.
For a DDR5 server module, the reference: about fifty gigabytes per second, tens to hundreds of gigabytes, and replaceable. [F66]
The shared wire pays in speed, in pins, over a hundred and sixty per memory channel, and in energy. [F37] [F65]
A graphics card needs bandwidth far more than capacity: what if each wire had just one chip?

**On screen.**
1. Dies stacking inside one package; TSVs light; the bus sees one load. "512 GB 3DS RDIMM: introduced 2021; a second
   maker announced one, September 2026 [press]".
2. The wire card slides in and fills for DDR5 RDIMM, row by row: "2 channels × 32 data wires (+ 8 check) × 6.4 Gb/s"; "2 ranks per wire (4 with
   2 modules, at a lower rate)"; "board traces + connector"; "I/O supply (VDDQ) 1.1 V"; "51.2 GB/s; 16–256 GB per
   module (512 with stacks)"; "serviceable: yes" [vendor spec; model]. This row stays as the reference on every later
   card.
3. "> 160 processor pins per memory channel, for its 80 data and check wires and the signals that serve them
   [paper]"; a small label "energy: compared in Act 3".

**Detail.** Draft 8: card row "2 channels × 32 data wires (+ 8 check) × 6.4 Gb/s" (viewer r7 m8: 2 × 32 × 6.4 ÷ 8 = 51.2, the
1.4 formula on data wires). Draft 7: label "energy: compared in Act 3" (viewer r6 m19). Pins: the source says a DDR channel "requires more than 160 processor pins to account for data and ECC
bits" and does not itemise them; that strobes, clocks and commands make up the rest beyond the 80 wires is our reading
[estimate] (viewer r5: 160 pins vs 80 wires). 1 module per memory channel at the full rate (2 at a lower rate); more ranks with stacks (3DS logical
ranks behind one load). 0.8 GB/s per data pin at 6,400 MT/s [model]. Second maker's 512 GB module: volume planned 2H
2027 [press]. Stacking's price (TSV area and cost, stacking yield) is shown in 4.1 and 4.5 [estimate for 3DS; press
for TSV cost]. The yardstick lines moved to 2.1, 2.2 and 2.6 (decision G7). The closing question is framing
[estimate]. Source line: "Sources: Tom's Hardware and StorageReview, September 2026; AMD EPYC 9005 datasheet and 9006
white paper; Cho et al., 2023".

---------------------------------------------------------------------------------------------------------------------

## Act 3. The private wire: GDDR and LPDDR (6.8 min)

### 3.1 One chip per wire (target 0:50)
**Claim.** Give every wire exactly one chip, solder it beside the processor, spend power on the transceivers, and the
bus runs four times faster per bit.

**Narration**

Next rung: remove the sharing.
Give every data wire exactly one chip, solder it next to the processor, and remove the connector. [F67]
That is graphics memory, GDDR.
With no slots, stubs or second rank, GDDR7 moves twenty-eight gigabits per second for every bit of bus width, against six point four for DDR5. [F68]
The transceivers at both ends spend power on that speed: they pre-shape each pulse and cancel the echo of the bits before. [F158]
One thirty-two-bit chip at that rate delivers a hundred and twelve gigabytes per second. [F71]
A large graphics processor rings itself with sixteen of them, a bus five hundred and twelve bits wide. [F72]
Together: about eighteen hundred gigabytes per second. [F72]

**On screen.**
1. The DIMM bus dissolves; sixteen chips ring a processor, each on its own short traces; the eye opens wide.
2. "28 Gb/s per data bit of bus width (GDDR7, RTX 5090) against 6.4 Gb/s (DDR5-6400) [vendor spec]".
3. "equalisation at both ends [vendor spec; host side estimate]"; "checksum and replay on each burst [vendor spec]".
4. "one 32-bit chip: 32 × 28 ÷ 8 = 112 GB/s [model]".
5. "512-bit bus → 1,792 GB/s [vendor spec]" beside "server socket 614 GB/s [model]".

**Detail.** Draft 7: "Next rung: remove the sharing" (narrative r6 m4); item 3 tag "[vendor spec; host side estimate]"
(accuracy r6 n4, F158). The checksum line left the narration in draft 6 for the word budget (round-4 fallback list); item 3 keeps it
on screen. GDDR6: TX equalisation and 1-tap DFE; 2 × CRC-8 per burst (a mode option). GDDR7: error detection and replay
(EDR). 28 Gb/s = 1,792 GB/s × 8 ÷ 512 bits: a rate per data bit of the logical bus; the physical pin count per GDDR7
channel is not public, so no per-pin or symbol rate is claimed. Source line: "Sources: NVIDIA RTX Blackwell whitepaper;
Micron TN-ED-03; JEDEC GDDR7 release".

### 3.2 Three levels (target 1:00)
**Claim.** Past a certain rate two levels need very short symbols; four levels shrink the eye too much; three is the
compromise.

**Narration**

Speed like that strains the signal itself.
Ordinary signalling, called NRZ, uses two levels: one bit per symbol. [F73]
At GDDR7's rates its symbols would be very short, and faster symbols mean more loss on the wire and faster circuits. [F160]
Four levels, called PAM4, carry two bits per symbol and halve the symbol rate. [F74]
But with the same total swing, four levels leave each decision only a third of it. [F75]
GDDR7, standardised in 2024 by JEDEC, the industry's standards body, chose three levels: PAM3, three bits in every two symbols. [F76]
Each decision gets half the swing instead of a third. [F75]
What it gives up: its symbols run faster than PAM4's, though slower than plain two-level signalling. [F75]
At these rates, a board's noise and reflections hurt more than the extra loss, so the taller eye won. [F78]

**On screen.**
1. One wire, three waveforms stacked: two, three and four levels.
2. Eye heights drawn to scale against the same swing: "NRZ 1, PAM3 ½, PAM4 ⅓ [model]".
3. Bits per symbol: "NRZ 1, PAM3 1.5 (two symbols: 9 states carry 3 bits), PAM4 2 [model]"; symbol rate for the same
   bits, relative to NRZ: "1, ⅔, ½ [model]".
4. "GDDR7, JESD239, March 2024: PAM3 (NRZ mode kept for low rates), 3 bits per 2
   symbols [JEDEC via press]"; small: "JEDEC = the memory industry's
   standards body".
5. "GDDR6X (one maker, not a JEDEC standard, 2020): PAM4 [vendor spec]".

**Detail.** Draft 7: "At these rates, a board's noise and reflections hurt more than the extra loss" (narrative r6 m12,
viewer r6 m9: "with the symbol rate down" followed a line saying PAM3's symbols are faster than PAM4's); "NRZ mode kept
for low rates" (architect r6 n1; gddr notes: "NRZ mode retained for low speed", S-GD-01, S-GD-03). No absolute symbol rate is shown for GDDR7: the public JEDEC summary does not give its pin list or burst
structure. Relative rates per data line: PAM3 ⅔ of NRZ (a third slower), 4/3 of PAM4 (a third faster) [model]. JEDEC's
release gives the signal-to-noise reason for PAM3. Source line: "Sources: JEDEC GDDR7 release; NVIDIA RTX Blackwell
whitepaper; Hollis et al., Signal Integrity Journal 2019".

### 3.3 The price is capacity, and silicon (target 0:55)
**Claim.** The price is capacity: one chip per wire means the bus width caps how much memory there can be; speed also
costs silicon.

**Narration**

The private wire pays in capacity.
One chip per wire means the width of the bus caps the number of chips. [F79]
Clamshell mode stretches the cap: two chips, front and back, share command wires and split the data wires. [F80]
Capacity doubles; bandwidth does not. [F80]
With today's largest chips, a five-hundred-and-twelve-bit bus tops out at ninety-six gigabytes. [F81]
On our job, a thirty-two-gigabyte graphics card cannot hold the model at all. [F82]
The largest workstation graphics card can: at most about twenty-five tokens per second. [F82]
GDDR also costs silicon: a gigabyte of GDDR7 reportedly takes about one point seven times the wafer of standard DRAM. [F150]
On the wire card: one chip, twice a server module's bandwidth, a few gigabytes, soldered for good. [F71] [F81]

**On screen.**
1. The board flips to show chips on the back; a capacity bar stops at 96 GB.
2. "capacity = 16 × 2 (clamshell) × 3 GB = 96 GB [model]".
3. The 70 GB block fails to fit in a 32 GB card, fits in a 96 GB card: "RTX PRO 6000: 96 GB, 1,792 GB/s [vendor spec]".
4. Job counter "at most 25 tokens/s [model]" beside the server-socket tick at 8.7 and the MRDIMM tick at 23
   (all ticks: rated bandwidth).
5. A wafer strip: "wafer per GB against standard DRAM: GDDR7 ≈ 1.7× [analyst estimate via press]; no breakdown
   given"; a grey placeholder "HBM: see Act 4".
6. The wire card fills for GDDR7 under the DDR5 reference row: "512 data bits × 28 Gb/s"; "1 chip per wire"; "a few cm
   of board trace"; "I/O supply 1.2 V (one maker's first parts) [press via secondary]"; "112 GB/s; 2–3 GB per chip";
   "serviceable: no" [vendor spec; model; distance = estimate].

**Detail.** Capacity = (bus bits ÷ 32) × 2 × chip size; 512-bit bus. 112 ÷ 51.2 = 2.2 ("twice") [model]. Distance
[estimate]. GDDR6 I/O supply 1.35 V [vendor spec]. The report's HBM figure (4×) is shown once, in 4.5, inside the
spread "≈ 3×, one report 4×" (viewer r5 m9). The spoken "about level with the newest MRDIMM sockets" is cut (architect
r5 m5: rated socket bandwidth is reached less fully than a GPU's); the ticks carry the comparison. Source line: "Sources: Micron TN-ED-03 (clamshell); NVIDIA RTX
Blackwell PRO whitepaper; TrendForce via press".

### 3.4 LPDDR spends the wire on energy (target 2:10)
**Claim.** A phone's problem (a small battery, memory that mostly waits) is the opposite of a graphics card's; LPDDR
takes short, soldered wires and spends them on energy: a low I/O voltage, a zero that costs nothing (DDR6 borrows that
wire), and I/O that switches off when idle; every chip also draws power to stay ready, so the families are compared at
the same memory per channel; reading bits out of each chip's array costs about the same in both, the largest part of
the gap is the wire (driving bits, and I/O circuits that stay powered whether or not they are sending) and much of the
rest the power drawn busy or not; the price is reach and capacity (decisions I2, I3, J3; draft 9 wording, r8 items 6
and 7).

**Narration**

A phone's problem is the opposite of a graphics card's: a small battery, and memory that waits most of the time. [F177]
Its memory, LPDDR, also runs short, soldered wires, but spends them on energy rather than top speed. [F83]
Its I/O runs on half a volt, against one point one for DDR5. [F83]
Its lines are terminated to ground, so a zero draws no current; DDR5 terminates to the supply, where the zero is the costly level. [F84]
And a DDR5 chip keeps its I/O powered while idle, where an idle LPDDR channel nearly switches off. [F86]
Every chip also draws power just to stay ready, so the more memory sits behind a wire, the more each delivered bit pays. [F86] [F88]
So count both the same way, with the same memory per channel, including the processor's end of the wire. [F88]
A DDR5 server module: about twenty-two picojoules per bit. [F88]
LPDDR5X on a module, which we meet shortly, with as much memory per channel: about six and a half. [F88]
In the processor's package, with a quarter of the memory behind each wire, under five. [F88]
Reading bits out of each chip's array costs about the same in both. [F174]
The largest part of the gap is the wire. [F174]
DDR5's pins drive a higher voltage into termination, and their circuits stay powered whether or not they are sending. [F174] [F86]
Much of the rest is the power its chips and the RCD draw, busy or not. [F174]
At a tenth of full load, closer to a phone's day, the gap widens, because that idle power is paid every second. [F88] [F177]
DDR6, previewed in late 2026, borrows its ground-terminated wire. [F155] [F84]
LPDDR's price is reach and capacity: its standard has no buffer chips to hide extra loads behind, so one package per channel, on a short, clean path. [F168] [F93]

**On screen.**
1. Two I/O supply rails to scale: "VDDQ 1.1 V (DDR5) / 0.5 V (LPDDR5X) [vendor spec]".
2. Current arrows flowing only on the costly level: "DDR5: a 0 draws current"; "LPDDR5X: a 1 draws current, at a
   lower voltage".
3. Idle strip: "I/O rail when idle: 80 mW per DDR5 chip; 0.3 mW per LPDDR5X channel [model on datasheet maximum]";
   small, under it: "DDR5: clock circuits stay locked to answer at once; LPDDR: data clock stops between bursts
   [estimate]".
4. Energy bars from zero, in the spoken order, "pJ per delivered bit, reads, full load [model on datasheet values +
   estimates]": DDR5 RDIMM x8 21.9; then LPDDR5X module, same memory per channel, 6.5; then LPDDR5X in the package 4.6
   (wire share 1.4). Shaded on the DDR5 bar, as the narration defines it: "the wire (I/O rail, termination,
   processor's end): 10.0 of 21.9 [model]", split in two: "driving bits 7.2" and "I/O rail, standing (all 20 chips,
   both ranks) 2.8" [model]; the standing part lights on "and their circuits stay powered whether or not they are
   sending". The RCD (2.2) is its own segment
   inside the unshaded part, "chips and RCD, busy or not". A note under the chart: "GDDR7: no public energy figure".
5. A small inset, two pairs, "per delivered bit": "array (core rail): DDR5 3.0 / LPDDR5X 2.1 pJ" (small: "per chip bit
   2.4 / 2.1; DDR5's check chips read too") and "output driver (I/O rail): 3.5 / 0.4 pJ [model on datasheet values]"; the second pair and the "wire" segment glow as "The largest part of the
   gap is the wire" is spoken, then the unshaded part with its RCD segment as "Much of the rest" is spoken.
6. Second chart, bars from zero in pJ per bit, each tenth-load bar beside its full-load bar: "at 10 % load / full
   load: DDR5 RDIMM 106.5 / 21.9; LPDDR5X module 26.4 / 6.5 (band 9–53: depends on idle state); in the package 9.6 /
   4.6 [model]". The phone outline appears beside the LPDDR bars on this tenth-load line (no number; decision I3).
7. A DDR6 card in outline, as spoken: "DDR6 (preview, November 2026, not final): 96 data wires, terminated to ground
   [JEDEC via press]".

**Detail.** Draft 9: "LPDDR5X on a module, which we meet shortly, with as much memory per channel: about six and a half."
(viewer r8 m1, the decision's text without "plug-in"; the module is 3.6's LPCAMM2/SOCAMM2, the S04 config "LPDDR5X
SOCAMM/LPCAMM2"); "Reading bits out of each chip's array costs about the same in both." (accuracy r8 A-m2: per chip
bit 2.4 against 2.1; the inset's large 3.0 / 2.1 is per delivered bit, and its small line says DDR5's check chips read
too); "…and their circuits stay powered whether or not they are sending." (architect r8 m2: at full load there is no
time between bursts; the standing 2.8 pJ/bit is the I/O-rail background of all 20 chips, 10 × 60.4 mW in the accessed
rank + 10 × 54.9 mW in the other, S04 io_bg). The sentence (28 words) is split at its colon into two cues, "The
largest part of the gap is the wire." / "DDR5's pins drive…" (no word changed). Tenth-load chart (architect r8 n3, AGENTS.md
"no ratio axes"): bars in pJ/bit from `results/s04_energy/results.md` (stream, nominal): DDR5 RDIMM x8 106.5 against
21.9 (corner band 62.3–162.7); LPDDR5X module 26.4 against 6.5, corner band 9.2–52.9, the widest, because the idle dies
sit between power-down and standby in the model (`docs/studies/s04_energy.md`, background row); in the package 9.6
against 4.6 (corner band 4.1–17.6) [model]. Draft 8 (decision J3, architect r7 M1): the wire line adds "and their circuits stay powered between bursts".
The DDR5 bar's wire segment (10.03 pJ/bit, S04 `energy_table.csv`, DDR5 RDIMM x8, stream, full load, nominal) splits
by mechanism: **I/O rail, standing** = S04 io_bg 2.81 = (10 chips of the accessed rank × 60.4 mW + 10 chips of the
idle rank × 54.9 mW, VDDQ background, nominal) ÷ 409.6 Gb/s delivered (2 channels × 32 data wires × 6.4 Gb/s) =
1,153 mW ÷ 409.6 Gb/s = 2.8 pJ/bit; **driving bits** = DRAM I/O rail while bursting 3.51 (2.8 pJ per chip bit × 40/32,
check chips included) + termination 1.21 + host PHY 2.50 = 7.2 pJ/bit; 2.81 + 7.22 = 10.03 [model]. The architect's
estimate (2.7–2.9 standing of the 7.5 I/O rail) agrees; the direct check 20 × 72 mA × 1.1 V × 0.75 ÷ 409.6 Gb/s =
2.9. For the spoken module pair (gap 21.85 − 6.45 = 15.40 pJ/bit), by mechanism: I/O rail standing 2.79 (18 %),
driving bits 5.70 (37 %: DRAM I/O 3.11, termination 1.09, host PHY 1.50), so the wire = 8.49 (55 %); core standby 1.94
(13 %), RCD 2.20 (14 %), core read 0.93 (6 %, mostly the check chips' read: 2.4 × 40/32 = 3.0), regulator loss 1.85 (12 %); "much of the
rest" = core 2.87 + RCD 2.20 = 5.07 of the remaining 6.92 (73 %); standing power in all (I/O 2.79 + core 1.94 + RCD
2.20) = 6.93 (45 %) [model, S04 nominal; accuracy r7 A-n2 unrounded values]. Inset per delivered bit (accuracy r7
A-m5): array 3.0 (S04 core_rdwr 3.007) against 2.1 (2.079); output driver 3.5 (3.505) against 0.4 (0.394, module);
per chip bit 2.4 / 2.1 and 2.8 / 0.3 (on package). The spoken "costs about the same" rests on the per-chip-bit
values; per delivered bit DDR5's 3.0 is 2.4 × 40/32 (its check chips read too), and the 0.9 above LPDDR5X's 2.1 is
counted in "the rest". Idle strip: datasheet maxima
(architect r7 m5, accuracy r7 A-n1). Clock label [estimate] (architect r7 m6: DDR5 keeps its delay-locked loop and
receivers running; its power-down saves little, 47 against 49 mA, F174). Viewer r7 m11 ("Its termination resistors
connect to ground…") was dropped for the word budget (third in the drop order); item 2's current arrows show it.
Other draft-8 lines: "closer to a phone's day" (narrative r7 m3, [estimate] as the scene's
first line); "a low-voltage swing" (accuracy r7 A-m1: 0.5 V is the rail; the swing is ≈ 0.27 V, F83).
Scope: DRAM + module chips + host PHY + regulators; datasheet currents plus estimated host PHY, RCD and
regulator; the tag says so (accuracy r5 A6); "datasheet values" because the LPDDR5X I/O current is a typical value,
the rest maxima (architect r5 n4). Capacities: DDR5 RDIMM x8 32 GB, 16 GB per 32-bit channel; LPDDR5X module 16 GB per
x16 channel, in the package 4 GB per channel (the module and the x8 RDIMM are the capacity-matched pair). The spoken
"DDR5 server module" is the x8 module, the capacity-matched one; the x4 RDIMM (64 GB, 32.5 pJ/bit, twice the chips)
is not drawn: it was not narrated (decision F8); it goes in the video description. Bars: S04 nominal values, every
datasheet-maximum current scaled by 0.75 to typical [estimate] (accuracy r6 A-m2; the worst-case corner is 32.6 / 10.6
/ 7.0). The wire on the DDR5 bar (draft 7, accuracy r6 A-m1): 10.0 of 21.9 = I/O rail and termination 7.5 + host PHY
2.5, including the I/O rail's idle current [model]; the RCD's 2.2 is drawn inside "chips and RCD, busy or not" (draft 6
counted it in both parts: 12.2 = 10.0 + 2.2). "Reading bits out of the array": core-rail column read only (IDD4R −
IDD3N), at the bars' basis 2.4 against 2.1 pJ per device bit, output driver on the I/O rail 2.8 against 0.3 (S04
intermediate table, nominal; accuracy r6 A-m3); at the datasheet maxima 3.2 / 2.8 and 3.7 / 0.4, device read 6.9
against 3.2. The boundary between "same" and "different" is the output driver (architect r5 M1, decision H2) [model on
datasheet values]. "Every chip also draws power just to stay ready" (decision I2, viewer r6 V1): standby current
(IDD3N, and the I/O rail's idle current, F86) is drawn per chip whether or not it is read, so the more GB sit behind
each channel, the more standby each delivered bit carries; hence the capacity-matched pair (16 GB per channel) [model,
S04]. Gap
between DDR5 x8 and LPDDR5X in the package (17.2 pJ/bit): I/O rail and termination 42 %, core standby 20 %, RCD 13 %,
regulator loss 12 %, host PHY 9 %, core read 5 % [model]; the wire = I/O rail, termination and host PHY, 51 %; "chips
and the RCD, busy or not" = core standby and RCD, 33 %. The spoken module pair's split (gap 15.40 pJ/bit) is in the
Draft 8 paragraph above (wire 55 %; decision I2 split the draft-6 line, accuracy r6 A-m4). Termination power while the costly level is driven: 1.1² V² ÷
82 Ω = 14.8 mW per wire (DDR5); 0.5² V² ÷ 88 Ω = 2.8 mW (LPDDR5X) [model on datasheet values]. Idle: datasheet maxima.
DDR6 module 74 mm (DDR5: 133 mm) [JEDEC via press]; "borrows its wire" = VSS-terminated I/O as in LPDDR5X, not
LPDDR's interface; the DDR6 line follows the tenth-load line, so the energy argument runs unbroken (narrative r5 N10).
The phone's problem (first line, decision I3, narrative r6 M1) is our reading of the lpddr notes ("deep idle is where
phones live") [estimate]; the draft-6 line "That is why phones, whose memory waits most of the time, use it" is gone
(the phone outline now appears on the tenth-load line). "A low-voltage swing leaves little margin for echoes" (viewer r6
m12; draft 8 wording) is our estimate: no source in the notes states the cause (F168).
Source line: "Sources: Micron DDR5 and LPDDR5X datasheets; our energy model (DRAMPower equations); ServeTheHome,
HWBusters, TrendForce on the JEDEC DDR6 preview".

### 3.5 Many private channels (target 0:35)
**Claim.** With enough private channels around the processor, phone memory reaches graphics-card bandwidth, and the
capacity is fixed when the board is built.

**Narration**

Can phone memory also deliver bandwidth?
With enough private channels around a processor, it reaches a mid-range graphics card's. [F89]
A laptop processor with its memory in the same package reaches about five hundred and fifty gigabytes per second. [F90]
On our job, that laptop allows at most about eight tokens per second, nearly the server socket's nine. [F92]
In exchange, capacity is fixed the day the board is built, and every channel needs pins along the processor's edge. [F93]

**On screen.**
1. Memory packages slide onto the processor package; channel count ticks upward; no socket anywhere.
2. "laptop processor, memory in the package: up to 546 GB/s, up to 128 GB [vendor spec]".
3. "server CPU, LPDDR5X soldered beside it: 'up to 500 GB/s in only about 16 W' [vendor spec]".
4. Reference tick "mid-range graphics card: 448–672 GB/s [vendor spec]".
5. Job counter: "546 GB/s → at most 7.7 tokens/s; fits [model]" beside the server-socket tick at 8.7.

**Detail.** Draft 9 (narrative r8 m4, the report's shorter form): new first cue "Can phone memory also deliver
bandwidth?", then "With enough private channels around a processor, it reaches a mid-range graphics card's." [F89]; item 1
starts on the question. Laptop: 16-core M4 Max (the 14-core version 410 GB/s); LPDDR5X and in-package placement as reported by the
press. Server CPU: 512 GB/s at 120 or 240 GB (tuning guide). Source line: "Sources: Apple newsroom 2024 and MacBook Pro
tech specs; NVIDIA Grace tuning guide; NVIDIA GeForce specifications; Sony PS5 specifications".

### 3.6 A connector after all (target 1:15)
**Claim.** LPDDR was specified for a short, clean path with no connector; a flat compression connector gave it a
module, first for laptops, then for servers, with three times a server module's bandwidth on twice the data wires,
at LPDDR's energy, still at the price of one package per channel and no second module: eight modules give one processor
about 1.5–2 TB, against 3 TB for a DDR5 socket with one module per memory channel, or 6 TB with two (decisions H3, I1,
J1); every wire so far crosses a board, and the widest ring of graphics memory stops at about 1.8 TB/s (the problem HBM
answers; draft 9).

**Narration**

LPDDR was specified for a short, clean path to a soldered package, with no connector. [F168]
A flat module changed that: CAMM2, a JEDEC standard since 2023, is pressed onto pads, with no edge-card stubs. [F55]
Its LPDDR version, LPCAMM2, brought LPDDR5X to laptop modules. [F94]
For servers, SOCAMM2 carries a hundred and twenty-eight data wires at up to nine point six gigabits per second. [F95] [F96]
On the wire card: three times a server module's bandwidth, on twice the data wires, at LPDDR's energy, and replaceable again. [F96] [F88]
What it keeps from LPDDR is the limit: one package on each channel, and no second module. [F93] [F168]
So a processor with eight SOCAMM2 modules tops out around one and a half to two terabytes. [F182]
A DDR5 socket holds three, or six with two modules per memory channel. [F182]
Shared or private, every wire so far crosses a circuit board or the board inside a chip package, and those carry only so many wires. [F102]
The widest ring of graphics memory today stops at about one point eight terabytes per second. [F169]
How do you put several times that beside one processor?

**On screen.**
1. A SODIMM socket morphs into a flat pad array with a module screwed down on top: "CAMM2, JESD318, December 2023
   [JEDEC]".
2. A laptop module: "LPCAMM2: 128-bit LPDDR5X, 4 packages [vendor spec]".
3. A longer module beside a server processor: "SOCAMM2: 128 bits × 9.6 Gb/s ÷ 8 = 153.6 GB/s per module [JEDEC via
   press; vendor spec; model]" beside "DDR5 RDIMM 51.2 GB/s"; a small line under them: "per data wire: SOCAMM2 1.2,
   RDIMM 0.8, MRDIMM 1.6 GB/s [model]"; small, as "at LPDDR's energy" is spoken, the module pair of 3.4 returns:
   "energy per bit: 6.5 against 21.9 pJ (3.4; model config 16 GB per channel, below the 192–256 GB modules' 24–32 GB)
   [model]"; and the standard's status: "JESD328, nearing completion, October 2025 [JEDEC via press]".
4. "up to 9.6 Gb/s 'where platform signal integrity allows' [JEDEC via press]"; "1 package per channel, up to 2 ranks
   in it [vendor spec]"; then two capacity bars from zero, as the limit is spoken: "8 SOCAMM2: 1.5 TB (8 × 192 GB) to
   2 TB (8 × 256 GB, sampling, March 2026) [vendor spec; press]" against "DDR5 socket, 12 memory channels: 3 TB (12 ×
   256 GB); 6 TB with 2 per memory channel, or with 512 GB stacked modules [vendor spec; model]". Under the two bars:
   "GB per data wire: SOCAMM2 1.5–2; DDR5 4 with 1 module per memory channel, 8 with 2 [model]". Both large configurations are marked as running below full rate: on the SOCAMM2 bar "at 1–1.5 TB: up to
   1 TB/s, not 1.2 [vendor spec]"; on the DDR5 bar's 6 TB tick "two modules per memory channel run slower (2.2)
   [press]".
5. Silent protection strip (no narration; drawn in every cut, architect r5 m6): a 16-wire LPDDR5X channel
   with no spare wire: "LPDDR5X: no spare check wires in a 16-wire channel; how a server protects it is not published
   [estimate]" (draft 10 final, accuracy r10 major: the 768 → 720 GB pair and the "one sixteenth" belonged to a
   different system, 30 of 32 channels, and no source calls it check bits); beside it a burst of
   12 lanes × 24 beats = 288 bits, 32 shaded: "LPDDR6: 32 of 288 bits for check bits and other metadata [press]".
   Next to the strip: "DDR5 RDIMM: 25 % check bits, survives a failed chip (2.5); SOCAMM2: scheme not published
   [vendor spec; estimate]".
6. The wire card fills for LPDDR5X under the DDR5 reference row: "16-wire channels × 8.5–9.6 Gb/s"; "1 package per
   channel (up to 2 ranks in it)";
   "mm to a few cm"; "I/O supply (VDDQ) 0.5 V"; "SOCAMM2: 153.6 GB/s, 48–256 GB per module"; "serviceable: on a module
   only" [vendor spec; distance = estimate].
7. As the last line is spoken, the GDDR7 ring of 3.1 returns at the board's edge with its ceiling: "widest ring today:
   16 GDDR7 chips, 512 bits: 1.8 TB/s [vendor spec]"; the act card follows.

**Detail.** Draft 9: verdict "…on twice the data wires, at LPDDR's energy, and replaceable again." [F96] [F88] (viewer r8
m2: the per-wire line alone made SOCAMM2 look like a worse MRDIMM; its purchase is the 3.4 energy result, the S04 module
config "LPDDR5X SOCAMM/LPCAMM2", 6.5 against 21.9 pJ/bit). New last cue "The widest ring of graphics memory today stops
at about one point eight terabytes per second." [F169] (narrative r8 m2: the ceiling HBM answers is stated before HBM;
4.4's ring line is deleted; 1,792 GB/s, RTX 5090 / RTX PRO 6000, F72). Screen (accuracy r8 A-m1, A-m3; architect r8 m3,
m8): the DDR5 bar's basis "3 TB (12 × 256 GB); 6 TB with 2 per memory channel, or with 512 GB stacked modules" (12 ×
512 GB = 6 TB at one module per channel; 512 GB 3DS RDIMMs: introduced 2021 by one maker, announced September 2026 by a
second, volume 2H 2027, S-DDR-36, S-DDR-37 "12TB per Dual-Socket Server" [press]); the SOCAMM2 bar names 1.5 TB (8 ×
192 GB, S-LP-20) and 2 TB "sampling, March 2026" (S-LP-17, TrendForce 2026-03-04, quoted: "enabling up to 2TB of
LPDRAM on an 8-channel server CPU platform"; Micron "has started shipping customer samples of a 256GB SOCAMM2"); GB per
data wire 1,536–2,048 GB ÷ 1,024 = 1.5–2.0, 3,072 ÷ 768 = 4.0, 6,144 ÷ 768 = 8.0 [model] (the capacity gap per wire,
beside item 3's bandwidth per wire); protection comparison: DDR5 RDIMM 8 check bits per 32 data (2.5, F51, F52)
against SOCAMM2's 48 GB of 768 GB set aside, scheme not published [vendor spec; estimate]. Draft 8 (decision J1, accuracy r7 A-M1, A-m6, A-n3, architect r7 m4, viewer r7 m9): 1.5 TB is one product's
configuration (NVIDIA Vera, 8 × 192 GB, S-LP-20, "Up to 1.5 TB SOCAMM"); with 256 GB SOCAMM2 modules (sampling March
2026) eight modules give 2 TB (S-LP-17, TrendForce 2026-03-04, full text; the notes record it as "up to 2 TB on an
8-channel CPU" and "8 modules = 2 TB per CPU", a paraphrase, not a quoted string) [press]. DDR5 socket: 12 memory
channels × 256 GB = 3 TB with one module each [model on vendor spec: 12 channels and "MAX MEM (2DPC) 12/6TB", S-DDR-23,
i.e. 6 TB ÷ 24 slots = 256 GB modules; 256 GB RDIMMs: S-DDR-35 "256 GB DDR5 RDIMM based on 32 Gb memory devices", and
S-DDR-21 "With 16×256GB DIMMs, AMD EPYC Server CPUs can support up to 4TB" at one module per channel]; 6 TB with two
[vendor spec]. Half of the 4× is slot count and module size (12 × 256 against 8 × 192 GB), half the second module.
Rates: Vera "Up to 1 TB/s (1 TB, 1.5 TB LPDDR5X)" against "Up to 1.2 TB/s (256 GB to 768 GB)" (S-LP-20); the EPYC
9005 two-module rate is not in the notes (ddr platform table: "lower; not in datasheet"), so the DDR5 tick uses 2.2's
measured example wording (Xeon 6700P 6,400 → 5,200 MT/s, [press]). Opener "a short, clean path" (narrative r7 n2).
Draft 7: "crosses a circuit board or the board inside a chip package" (viewer r6 m20: "package substrate"
was jargon); [F102]: a board carries only so many wires (S-HBM-34). The spoken "about a hundred and fifty gigabytes per second" left in draft 6 (the verdict says "three times a
server module's bandwidth"; 153.6 on screen) to pay for the cost line. CAMM2: one or two channels per module. SOCAMM2: 9.6 Gb/s "where platform signal integrity allows"; JESD328
nearing completion, October 2025 [JEDEC via press]. 720 ÷ 768 = 15/16 [model]; that the sixteenth holds check bits is our
inference (the maker does not describe the scheme); the spoken 768/720 line was cut in draft 5 (narrative r4 N10, viewer
r4 m11) and the numbers go to the description. LPDDR6: JESD209-6, July 2025; the 32 bits carry mask, ECC and EDC. On package:
4 GB per x16 channel. SOCAMM2's verdict and cost (draft 7, decision I1, architect r6 M1, viewer r6 V2): "on twice
the data wires" = 128 against an RDIMM's 2 × 32 = 64 data wires; per data wire 153.6 ÷ 128 = 1.2, 51.2 ÷ 64 = 0.8,
MRDIMM 102.4 ÷ 64 = 1.6 GB/s [model]; draft 6's "with module-sized capacity" is gone (it undercut the cost). "One
package on each channel" [vendor spec]; "no second module" = no second slot on the channel [estimate]. Capacity
limit (F182): see the Draft 8 paragraph above. Declined: a screen label on SOCAMM2's protection (architect r6 m9). Source line: "Sources: JEDEC
releases (reprinted); Micron LPCAMM2 brief and SOCAMM2 release; Samsung SOCAMM2 page; NVIDIA Vera tuning guide; AMD
EPYC 9005 datasheet; TrendForce, March 2026; Tom's Hardware, December 2025; Keysight via Power Systems Design".

---------------------------------------------------------------------------------------------------------------------

## Act 4. Thousands of short wires: HBM (6.5 min)

### 4.1 Wide, not fast (target 0:35)
**Claim.** The other way to get bandwidth is many short wires, wide rather than fast; it saw little use in mobile chips,
then succeeded beside large graphics processors.

**Narration**

The last rung gets bandwidth a different way: many short wires, wide rather than fast.
Mobile chips tried it first: Wide I/O, a JEDEC standard from 2011, stacked a DRAM die on the processor. [F170]
It saw little use; TSVs were then estimated at forty percent or more of a stacked device's cost. [F170] [F100]
The idea took hold beside large graphics processors, where bandwidth mattered more than cost. [F101]
High bandwidth memory, HBM, a 2013 standard, used a thousand and twenty-four wires. [F101]

**On screen.**
1. A DRAM die stacked on a mobile processor: "Wide I/O, JESD229, 2011: used in one handheld console [press]".
2. "TSVs ≥ 40 % of device cost (2012) [press]". The stack greys out. Small, beside it: "Wide I/O 2, JESD229-2, 2014:
   up to 68 GB/s per die [JEDEC via press]; no volume product found [estimate]".
3. The idea moves beside a large die; a wall of 1,024 thin wires: "HBM, JESD235, 2013: 1,024 × 1 Gb/s = 128 GB/s per
   stack [JEDEC via secondary source]".

**Detail.** First HBM product 2015. Wide I/O 2: ≈ 512 data wires [estimate, from 68 GB/s ÷ 1,066 Mb/s]; "no volume
product found" is our search result, not a JEDEC statement (accuracy r6 n3). Draft 7 opening: "The last rung gets
bandwidth a different way" (narrative r6 m4). Source line:
"Sources: heise online 2025; Semiconductor Engineering 2012; eeNews Europe 2014; Wikipedia summary of JESD235".

### 4.2 Silicon under both (target 0:55)
**Claim.** A thousand wires fit only on silicon and only over millimetres, which is also why they are cheap to drive.

**Narration**

A thousand wires per stack cannot cross a circuit board. [F102]
So processor and stack sit side by side on wiring as fine as a chip's, usually silicon. [F103]
Either a whole slab under both, an interposer, or small silicon bridges under the wires. [F103]
Either way the wires are made like a chip's top layers, far finer than a board's, and only millimetres long. [F103]
A wire that short needs no termination and no heavy equalisation, so HBM3 can afford to signal at only four tenths of a volt. [F104]
HBM3E, a faster HBM3, is rated near ten gigabits per second per pin; a current accelerator runs it below eight. [F4] [F106]
Far slower than GDDR7, but a thousand per stack, and eight stacks in one package. [F106]

**On screen.**
1. Cross-section: processor and stack on a full silicon interposer; then the same pair on an organic package with a
   small silicon bridge under the gap. Label: "silicon under the wires: interposer or bridge"; small: "or fine-line
   organic wiring [press]".
2. "8-stack accelerator: silicon bridges in the package [press]". Zoom to the wires beside one board trace (schematic,
   not to scale): "thousands of wires, far more than a circuit board can carry [vendor spec]"; "interposer wiring
   1–4 µm line/space [paper] vs board traces ≥ 90 µm [vendor spec]".
3. "HBM3: low-swing 0.4 V signalling [JEDEC]".
4. "HBM3E: rated 9.2–9.8 Gb/s per pin; in an 8-stack accelerator 1 TB/s × 8 ÷ 1,024 wires = 7.8 Gb/s [vendor spec; model]";
   beside "GDDR7 28 Gb/s per data bit [vendor spec]".

**Detail.** Draft 8 (architect r7 m7): "on wiring as fine as a chip's, usually silicon": the cause is wire pitch, not the
material; fine-line organic (RDL) interposers also carry HBM (hbm notes: CoWoS-R recommended for large interposers;
S-HBM-35 organic interposer), and 4.6's SPHBM4 needs no silicon. Item 4 arithmetic (accuracy r6 n1): 1 TB/s × 8 bits ÷ 1,024 wires = 7.8 Gb/s per wire. Microbumps tens of
µm apart [press]; a research HBM2e interposer used 55 µm bumps and about 1,700 signal
lines at 4 µm line/space, with silicon wiring down to 1 µm [paper]; a board fabricator's minimum is 90 µm [vendor
spec]. The label says "interposer wiring", never a product name. The 8-stack accelerator (B300) and a second (MI455X) are on CoWoS-L,
silicon bridges in an organic interposer [press]. HBM3E is a vendor speed extension of HBM3 (JESD238) [JEDEC; press].
Source line: "Sources: Rambus; Semiconductor Engineering 2026; JEDEC HBM3 release; TechInsights B300 teardown;
NVIDIA Blackwell Ultra blog; Fraunhofer IZM, ECTC 2024; JLCPCB capabilities".

### 4.3 The stack (target 1:45)
**Claim.** A stack is memory dies on a base die joined by vertical vias; dies work side by side in sets of four, each
serving four of the sixteen channels through its own banks, so adding dies adds capacity, not bandwidth; the two hundred times of the
opening is wire count times a modestly faster wire, and even shared over all dies it is still many times a DDR5 chip per
die (the per-answering-die basis on screen); the job reaches its peak (decision I4: fewer ratios at the climax).

**Narration**

An HBM stack is a pile of thinned memory dies on a base die, joined by thousands of TSVs. [F107] [F108]
The base die holds the interface and test and repair logic. [F109]
In HBM3, its thousand wires split into sixteen channels, each run as two thirty-two-wire halves, so a request still returns a thirty-two-byte atom. [F110]
In one maker's stacks, four dies work side by side, each serving four of the sixteen channels through its own banks. [F111] [F166] [F181]
More dies add sets of four that take turns on the same wires, so height adds capacity, not bandwidth. [F111]
One accelerator's eight stacks, each eight dies high, held a hundred and ninety-two gigabytes in all; its successor's twelve-high stacks, two hundred and eighty-eight. [F112]
Now the opening adds up.
One DDR5 chip has eight data wires; one stack has a thousand and twenty-four, a hundred and twenty-eight times as many. [F3] [F4]
Each runs at most about one and a half times as fast as a DDR5 pin: together, about two hundred times. [F4]
Even shared over all twelve dies, that is about fifteen times a DDR5 chip per die: the gain is the wider exit, not just more dies. [F166]
On the wire card: one stack, twenty times a server module's bandwidth, tens of gigabytes, bonded for good. [F106] [F112]
On our job, the successor's eight terabytes per second allow at most about a hundred and thirteen tokens per second, against the server socket's nine. [F124]

**On screen.**
1. Dies descend onto a base die; TSV columns light: "> 20,000 TSVs in one HBM4 part [press]".
2. A badge on the core dies (not the base die): "HBM3: on-die ECC with real-time error reporting [JEDEC]".
3. The 1,024 wires split into 16 channels, each in two halves of 32 wires ("pseudo-channels", sharing command wires):
   "32 bits × 8 beats = 32 B [JEDEC; vendor spec]".
4. Four dies light side by side, each serving four of the 16 channels (a quarter of the wires): "4 dies side by side, 256 wires each (one maker's
   HBM3/3E) [press; model]"; one die opens into eight small blocks, each with its own banks: "per die: 4 channels = 8
   halves × 32 wires, each with its own banks [press; paper via press; model]". Four more dies are added, a set that takes turns: the capacity bar grows,
   the bandwidth bar does not.
5. "8 stacks of 8-high: 192 GB of stacks; 8 stacks of 12-high: 288 GB; both 8 TB/s on 8,192 wires [vendor spec;
   model]".
6. The two bars of scene 0.1 return with their wires (a visual reset for the payoff): "8 wires × 6.4 Gb/s" against
   "1,024 wires × 9.2–9.8 Gb/s"; "128× the wires × 1.44–1.53× the rate of a DDR5-6400 pin ≈ 184–196× [model]".
7. Per die, two bases: "per answering die: 256 wires vs 8 ≈ 39–49×"; "per die of a 12-high stack ≈ 13–16× [model]".
8. The wire card fills for HBM3E under the DDR5 reference row: "1,024 × 7.8–9.8 Gb/s"; "dies per wire: 2–3 (8- to
   12-high; sets of 4 dies take turns); 16-high: HBM4, sampling 2026 [press]"; "a few mm on silicon"; in large type "signal swing only 0.4 V", in
   small type "I/O supply (VDDQ) 1.1 V" [paper via press; JEDEC]; "1.0–1.25 TB/s; 24–36 GB per stack"; "serviceable: no" [vendor spec; model; distance = estimate].
9. Job counter: "8 TB/s, 288 GB → at most 113 tokens/s [model]" beside the server-socket tick at 8.7: "≈ 13× [model]".

**Detail.** Draft 9 (accuracy r8 A-m4, architect r7 m1): "rank" is no longer said for HBM, because 2.1 defines a rank as
chips answering one command together, while these four dies take separate commands: "In one maker's stacks, four dies
work side by side, each serving four of the sixteen channels through its own banks." / "More dies add sets of four that
take turns on the same wires, so height adds capacity, not bandwidth." [F111]. The source's term for the set of four
(a shared stack ID) is "rank" (S-HBM-15, hbm Mechanisms 3: "four slices per rank"); the screen says "side by side" and
"sets of 4 dies take turns". Draft 8: "four dies work side by side as one rank, each serving four of the sixteen channels" (architect r7
m1: each command reaches one die; the four share a stack ID, which the HBM3 notes call a rank; one maker's HBM3/3E,
4 channels = 256 wires per die, F181); "the gain is the wider exit, not just more dies" (viewer r7 m10); wire card
"2–3 (8- to 12-high); 16-high sampled" (accuracy r7 A-n4); the swing is the larger label (viewer r7 n6). HBM4 part: 12.8 × 11 mm, 775 µm tall. HBM3: 16 channels, 32 pseudo-channels (pairs share command wires);
two error-severity signals per pseudo-channel [vendor spec]; on-die ECC sits in the core dies that hold the cells
(accuracy r5 A7). Per die (SK hynix HBM3/3E): 4 channels = 8 pseudo-channels × 32 wires = 256 [press; model]; banks
belong to each pseudo-channel (16 per pseudo-channel in Samsung's HBM3E [paper via press]) (architect r5 m2). 16-high
HBM3E sampled; 16-high HBM4 in qualification, August 2026 [press] (accuracy r5 A8). Draft 6 order: mechanism →
capacity → payoff → per-die → wire card → job, so the scene ends on the job's peak (narrative r5 N5); 113 ÷ 8.7 = 13
[model]. Draft 7 (decision I4, narrative r6 M2, viewer r6 m13, m14): the rank and per-die organisation is one cue
("a quarter of the wires through its own banks"; 256 wires and eight halves per die stay on screen, item 4); the
capacity line says "eight stacks, each eight dies high, … in all" (192 GB is the whole package, 8 × 24 GB); only the
shared per-die basis is spoken ("about fifteen times"; 39–49× per answering die stays on screen, item 7); the job is
read against "the server socket's nine" ("≈ 13×" stays on the tick label). Ratio label "DDR5-6400 pin" (architect r6
n4). B200
8 TB/s per GPU: NVIDIA's system pages, 64 TB/s for 8 GPUs and 16 TB/s for 2 [vendor spec ÷ GPUs]; 192 GB is the stack
capacity (8 × 24 GB), systems expose 180–186 GB per GPU [vendor spec]. Second
accelerator: 4.8 TB/s, 141 GB → at most 68 tokens/s [model]. Per die: 256 wires × 7.8–9.8 Gb/s ÷ 8 = 250–314 GB/s
against 6.4 GB/s = 39–49× [model], the peak of a die while its rank answers; public per-die figure 256 GB/s (40×)
[press]. Shared over all dies: 1.0–1.25 TB/s ÷ 12 = 83–104 GB/s, ÷ 6.4 = 13–16× (8-high: 20–24×) [model]. Wire card verdict: 1.0–1.25 TB/s ÷
51.2 GB/s = 20–24× [model]. Source line: "Sources: ServeTheHome on SK hynix at Hot Chips 2026; JEDEC HBM3 release;
Synopsys HBM3 bulletin; Samsung ISSCC HBM3E paper via press; NVIDIA Blackwell Ultra blog and DGX B200 and GB200 NVL72
pages; Micron at Hot Chips 2026 via Tom's Hardware".

### 4.4 Where the energy goes, and why HBM (target 1:15)
**Claim.** Most of HBM's energy is spent inside the stack, so closeness saves the wire, not the work inside the
memory; measured on a whole, faster stack and counted with the processor's end, HBM costs roughly a third of our DDR5
module figure per bit and is in the same range as LPDDR (no ordering against LPDDR is claimed: decision J4); it is chosen because it alone puts terabytes per second and hundreds of
gigabytes beside one processor, which a ring of graphics memory cannot, and it gets there because a dozen dies sit
behind wires that fit along a centimetre of edge (the bridge into 4.5).

**Narration**

Is HBM, with its short wires, also frugal?
A published design study of HBM2, by a GPU maker, puts a bit at a little under four picojoules. [F105]
Most of that opens the row and carries the bit through the stack; only three tenths of a picojoule take it to the processor. [F105]
One HBM3E accelerator reports about two hundred and fifty watts of memory power under heavy reads. [F114]
Measured on a whole, faster stack, and counted with the processor's end as we did for DDR5 and LPDDR, it comes to about seven picojoules per bit. [F113]
That is roughly a third of our DDR5 figure, and in the same range as LPDDR5X. [F113] [F88]
Its rows open no sooner either: closeness saves the wire, not the work inside the memory. [F18] [F105] [F113]
HBM is chosen because it alone puts several terabytes per second and hundreds of gigabytes beside one processor. [F169]
HBM gets there because a dozen dies sit behind each thousand wires, and those wires fit along about a centimetre of the processor's edge. [F169]

**On screen.**
1. A bit's path coloured by energy: a long bright run across the die and down the vias, a short dim hop across to the
   processor.
2. Stacked bar, "HBM2 design study (floorplan model, not silicon) [paper]": "open row 1.21 + inside the stack 2.24 +
   to the processor 0.3 + ECC 0.17 = 3.92 pJ/bit".
3. A power gauge: "H200 HBM3E: 248 W reported 'GPU memory power', read-heavy test; scope of the reported power not
   published [paper, measured]"; "700 W = the GPU's power limit [vendor spec]".
4. "inside the stack: ≈ 81 % [model, calibrated to the measurement]".
5. The energy bars of 3.4 return with a new bar: "HBM3E ≈ 7.1 pJ/bit [model, calibrated to a measurement]" beside DDR5
   RDIMM 21.9, LPDDR5X module 6.5, in the package 4.6 [model on datasheet values + estimates]. On the HBM3E bar: "test
   opens a row every 128 B; the DDR5 and LPDDR5X bars read from open rows"; under it: "idle + refresh ≈ 38 W of 248 W
   (read from the paper's figure) [paper]". Chart footnote: "DDR5, LPDDR5X: datasheet currents, scaled to typical
   (estimate); HBM3E: measured, scope not published". One line under it, as spoken: "HBM3E: a whole GPU's stacks
   measured, at a higher rate; HBM2: a design model of the bare stack".
6. The tRCD bars of 1.2 return with HBM2 highlighted (16 ns).
7. Two points: "8 HBM3E stacks: 8 TB/s, 288 GB" against "16 GDDR7 chips: 1.8 TB/s, ≤ 96 GB [vendor spec]" (the GDDR
   point recalls 3.6's last line).

**Detail.** Draft 9: "…and in the same range as LPDDR5X." [F113] [F88] (accuracy r8 A-m5: 7.1 sits beside 6.5 and 4.6;
on S04's common streaming basis HBM3E is 5.3–6.2, between them); the ring line ("A ring of graphics memory stops today
at about one point eight terabytes per second and ninety-six gigabytes.") is deleted and its ceiling moved to 3.6's last
cue (narrative r8 m2; 96 GB was spoken in 3.3, and item 7 keeps the GDDR point); the access-pattern note sits on the
HBM3E bar (architect r8 n4); item 8 (the silent LPDDR overflow) is dropped (narrative r8 m5: it broke the bridge into
4.5; its numbers stay below for the description). Draft 8 (decision J4, architect r7 M2, viewer r7 m1, m14, narrative r7 m4, m5, accuracy r7 A-m3): the
"Scaled to that measurement…" line and the "twentieth" line are deleted; "Measured on a whole, faster stack, and counted
with the processor's end as we did for DDR5 and LPDDR"; "about the same as LPDDR5X" (no ordering claimed). Why: the
H200 trace opens a row every 128 B (S-ST04-06: "activates a random row, issues four reads to consecutive columns in
that row, and precharges"), while the DDR5 and LPDDR5X bars read from open rows; on S04's own basis HBM3E sits at
5.3–6.2 pJ/bit streaming (between the LPDDR5X module's 6.5 and the package's 4.6) and 11.1 against 9.9 and 6.4 random,
so "the same range" is all the model supports. The GB-per-GB/s labels are removed: without the spoken line they
invited the reading that a stack is cheap to keep ready, and the same paper's idle-plus-refresh figure (≈ 38–39 W for
141 GB, error bar 35–45 W, read from Fig. 22 and recorded in `docs/studies/s04_energy.md`, S-ST04-06) is ≈ 15 % of
248 W, about 1 pJ/bit at full load; that label replaces them. Values kept for the description: GB per GB/s DDR5 RDIMM
0.63, LPDDR5X module 0.83, in the package 0.21, HBM3E 0.029. Draft 7: "Scaled to that measurement, the same split…" (architect r6 m8: the split is the HBM2 study's
structure laid over the measured total, not an independent confirmation; the bottom-up HBM3E model was −21 % against
the measurement, S04); "Counted the way we counted DDR5 and LPDDR, for a whole faster stack and the processor's end"
(viewer r6 m15: says which number to keep and why the faster part is higher); the third / twentieth line split in two
(decision I2: HBM's small capacity per GB/s should favour it on idle power, yet it is still no lower than LPDDR5X);
the row-open line merged into the conclusion (narrative r6 m5); the ending reordered so the edge line leads into 4.5
(narrative r6 m7). Chart footnote "datasheet currents, scaled to typical (estimate)" (accuracy r6 A-m2: S04 applies
0.75 × the datasheet maxima; the worst-case corner is 32.6 / 10.6 / 7.0). Opening question shortened in draft 6 ("Is
HBM, with its short wires, also frugal?"). HBM2: inside-the-stack
path ≈ 9.9 mm; open-row energy is an average over GPU workloads. H200: average of 3
GPUs at 94 % of peak read bandwidth. 6.9 pJ/bit = 248 W ÷ (4.52 TB/s × 8) [model]; 7.1 adds host PHY and regulator
loss to match the scope of 3.4 [model]; hop to the processor ≈ 1.2 of ≈ 6.3 pJ/bit at the rails [model]. Capacity
behind each GB/s (architect r5 m1): H200 141 GB ÷ 4,800 GB/s = 0.029; DDR5 x8 RDIMM 0.63; LPDDR5X module 0.83 (S04);
0.029 ÷ 0.63 ≈ 1/21 → "about a twentieth" [model] (draft 7's spoken line; deleted in draft 8, J4). "Several terabytes per second" (accuracy r5 A3): the largest LPDDR
processor here reaches about 1.2 TB/s (F180), an HBM accelerator 8 TB/s. The spoken method clause is shortened
(narrative r5 N6); the full scope stays in the on-screen line under the chart. Our bottom-up
model of the same HBM3E stack gives about 5.4–6.1 pJ/bit and of HBM2 4.5, so HBM sits in LPDDR5X's range at either
scope; the ordering against LPDDR5X on package is not claimed. HBM2 design study at 2 Gb/s per pin [paper]; H200
HBM3E at about 6.25 Gb/s (4.8 TB/s ÷ 6 stacks ÷ 1,024 wires) [model on vendor spec]. LPDDR5X: 8,000 GB/s ÷ (16 × 9.6 ÷ 8 = 19.2 GB/s per x16 channel) = 417 channels [model]; the largest
LPDDR processor in our notes uses 32 × 32-bit = 64 x16 channels for about 1.2 TB/s [vendor spec]; "more than an edge
can hold" is our estimate. Edge: ≈ 2 stacks per 25 mm [analyst estimate]. No
latency figures for GPUs or CPUs. Source line: "Sources: O'Connor et al., MICRO 2017; Olgun et al., arXiv 2026; NVIDIA
H200 page; SemiAnalysis 2025; our energy model".

### 4.5 Bounded on every side (target 1:10)
**Claim.** The price of HBM is in the stacking, and stacking is bounded on every side: edge, height, heat, yield and
density.

**Narration**

The price is in the stacking, and stacking is bounded on every side.
Width: stacks usually line only two edges of the processor, the beachfront; the others carry everything else. [F116]
Height: a fixed package height, at most seven hundred and seventy-five micrometres, for up to sixteen dies. [F117]
Heat: each added die is another layer between the lower dies and the cooler, and hot cells must be refreshed more often. [F163] [F10]
Yield: dies are tested first, and repair logic fixes some faults. [F109]
But one bad bonding step can still scrap the stack. [F118]
If each bonding step were ninety-nine percent good, a twelve-high stack would yield only eighty-nine percent. [F118]
Density: vias and wide datapaths take area. [F119]
One maker's HBM3 die held about half the bits per area of its standard DDR4 die. [F119]
In all, a gigabyte of HBM takes about three times the wafer of standard DRAM. [F120]

**On screen.**
1. Stacks crowd two edges of a processor die and run out of room: "≈ 2 stacks per 25 mm of edge [analyst estimate]".
2. A height gauge at 775 µm with 16 dies plus a base die: "JEDEC limit raised 720 → 775 µm [press]".
3. A heat arrow climbing through the bond layers to the lid; the refresh sweep of 1.1 speeds up on the lower dies (no
   number).
4. A yield bar shrinking per bond: "if each bond were 99 % good: 8-high 92 %, 12-high 89 % [model; illustration]";
   small, as the bonding line is spoken: "stacks are tested before mounting; a stack that fails after mounting can take
   the processor with it [estimate]".
5. Density bars: "HBM3 0.16 Gb/mm², DDR4 0.296 Gb/mm² (one maker; DDR4 on D1z, HBM3 node not published) [analyst estimate]".
6. One wafer of HBM beside three of standard DRAM for the same bits: "≈ 3× wafer per GB (one report: 4×) [press]".

**Detail.** Draft 9 (architect r8 m4, accuracy r8 A-m6): "But one bad bonding step can still scrap the stack." [F118]; the
"once mounted, the whole package with it" half is cut, because as heard it made the bad bond scrap the package; the
after-mounting loss stays on screen (item 4). Draft 8: architect r7 m3's spoken text ("a stack that fails after mounting can take the processor with it")
was dropped for the word budget (second in the decisions' drop order); its correction is on screen (item 4): finished
stacks are tested before mounting, so a bad die-to-die bond scraps a stack, not a package. With mass reflow all layers are
joined in one step, so "per bonding step" means per joined layer [estimate]; "eighty-nine percent" (viewer r7 n7).
≈ 45 µm per layer [model]. 0.99⁸ = 92.3 %, 0.99¹² = 88.6 %. Refresh above 85 °C: twice as often (1.1)
[vendor spec]; that stacked dies run hotter is our estimate (no thermal number). Density: SK hynix HBM3 against SK
hynix D1z DDR4. Yield: the premise is the analyst's per-layer illustration; dies are tested before stacking, so the
step that compounds is bonding (architect r4 A5) [model; estimate]. Draft 7 (architect r6 m6): "repair logic fixes
some faults" (F109: the base die holds test and repair logic) so 4.3 and 4.5 no longer contradict; "spare vias" is not
said (no spare-TSV source in the hbm notes). Density (viewer r6 m16, architect r6 n2): "its standard DDR4 die, though
on a different process"; the decision's wording "an older process" was not used, because the notes name only the
DDR4's node (D1z, S-HBM-18) and not the HBM3 die's, so which is older is not sourced. The height line keeps no reason
(the hbm notes give only the 720 → 775 µm change). Wafer ratio: several sources; one report says 4×.
Source line: "Sources: Seoul Economic Daily; SemiAnalysis 2025; Electronic Design 2026 (Eliyan); Micron at Hot Chips
2026 via Tom's Hardware".

### 4.6 Wider, and narrower (target 0:55)
**Claim.** The current standard doubles the wires and moves the base die to a logic process; a sibling goes back to
fewer, faster wires to gain reach, and points off the processor's board.

**Narration**

With the edge full, each stack must carry more: the current standard, HBM4, doubles its wires to two thousand and forty-eight. [F121] [F116]
The standard set eight gigabits per second on each, two terabytes per second per stack; shipping parts already run faster. [F121]
At most makers its base die moves to a logic process, with lower-voltage transistors and room to route that many wires. [F122]
A sibling goes the other way: SPHBM4 uses five hundred and twelve wires, each four times faster, serialized in the base die. [F123]
That needs no silicon under the wires and reaches farther, so stacks can sit back from the processor's edge. [F123]
Take fewer, faster, longer wires all the way, and memory leaves the processor's board.

**On screen.**
1. The wires double: "HBM4, JESD270-4, April 2025: 2,048 × 8 Gb/s = 2 TB/s per stack [JEDEC]"; then "shipping parts,
   2026: 2.4–3.0 TB/s per stack; rated up to 3.3 [vendor spec; press]".
2. The base die changes colour: "logic process (the kind processors are made on; 12 nm to 4 nm class), at most makers
   [press]".
3. "VDDQ 0.7–0.9 V (vendor choice), from 1.1 V in HBM3E [JEDEC; paper via press]".
4. A variant: a quarter of the wires, each four times faster, stretching farther across an organic substrate:
   "SPHBM4 (Standard Package HBM4), JESD330-4, July 2026: 512 data signals, 4:1 serialization, organic substrate
   [JEDEC via reprint]"; small, under it: "faster wires need stronger transceivers: more I/O energy per bit
   [estimate]".

**Detail.** Draft 8: viewer r7 m3 ("the kind processors are made on") was dropped from speech for the word budget
(fourth in the drop order) and moved to the item 2 label. Viewer r7 m4's "so stacks need not all crowd the processor's
edge, and more could fit around it" was shortened by the triage owner's trim (r7_decisions addendum, −7 words) to "so
stacks can sit back from the processor's edge" [estimate on F123's longer supported channel] (record corrected in
draft 9, accuracy r8 A-n2). Draft 9 (architect r8 m5, narrative r8 n6): SPHBM4's cost goes on screen only, item 4
"faster wires need stronger transceivers: more I/O energy per bit [estimate]" (no public source gives a serializer
energy or delay; reasoning from 3.1 and 4.2: four times the rate on organic wiring needs the equalisation that 4.2's
short silicon wires avoid). HBM4 inherits
the stacking costs of 4.5 (narrative r7 m6 declined: no sourced cost statement). HBM4: 32 channels. Shipping HBM4 (2026): one maker "over 11 Gb/s", "greater than 2.8 TB/s" [vendor spec];
another 11.7 Gb/s steady (3.0 TB/s), "pushed further" to 13 Gb/s, 3.3 TB/s maximum [vendor spec via press] (accuracy
r6 n2: the screen reads "2.4–3.0 TB/s per stack; rated up to 3.3"); the first accelerator to ship it runs 9.375 Gb/s,
19.2 TB/s over 8 stacks = 2.4 TB/s per stack [press]. SPHBM4: "Standard Package High Bandwidth Memory" (JEDEC
release, reprinted; decision H5: the draft-5 label "serialized HBM4" was wrong); longer supported channel; no product
announced as of December 2026 [press]. "Serialized in the base die" is our reading of "a new interface base die" plus
"4:1 serialization" [estimate]. "With the edge full": the beachfront of 4.5 (F116); HBM4 is the width answer
(narrative r5 N7). Draft 7: the clause "like a processor's" after "a logic process" was cut for the word budget
(r6_decisions cut list).
Source line: "Sources: JEDEC releases 2025 and 2026 (reprinted); Micron release, March 2026; TrendForce, February 2026;
ServeTheHome, October 2026; Tom's Hardware on TSMC/GUC base dies; Samsung ISSCC HBM3E paper via press".

---------------------------------------------------------------------------------------------------------------------

## Act 5. Past both ends of the ladder (3.0 min)

### 5.1 A serial link (target 1:30)
**Claim.** Rented memory sits idle and pins run out first, so memory goes behind a serial link with its own controller:
capacity for bytes that sit idle, at the price of latency and energy.

**Narration**

That steps off the ladder's far end, past even the long shared wires.
In that same cloud, where memory can be half a server's cost, the typical virtual machine never touched half the memory it rented. [F131] [F33]
Idle bytes need room, not a fast path, and a processor runs out of memory pins first. [F125]
Recall: a DDR memory channel needs over a hundred and sixty pins. [F125]
A serial lane needs four, and carries about four times the bandwidth per pin. [F125]
CXL, a protocol on PCI Express lanes, moves the memory controller, the circuit that issues the commands, to a far-end device that drives ordinary DDR5. [F127]
A processor waits about a hundred and fifteen nanoseconds for a load from local DDR5. [F128]
Only a few tens of those are the DRAM; the rest is the processor's caches, on-chip network and controller. [F178]
Through measured CXL expanders it waits over two hundred: the price is latency. [F128]
Energy per bit rises too, around a hundred picojoules: a controller, and a lot of DRAM waiting behind a narrow link. [F130]
On our job, one module on eight lanes would allow about one token every two seconds: a place for bytes that wait, not for the model. [F179]

**On screen.**
1. First, as spoken: "Azure: median VM leaves 50 % of its memory untouched [paper]"; half of each rented memory bar
   greys out.
2. A wide parallel bus replaced by a few fast differential pairs running to a drive bay; a controller chip there fans
   out to ordinary DDR5. Small: "one device can serve several servers (pooling) [paper]".
3. "> 160 pins per DDR memory channel; 4 pins per serial lane; ≈ 4× bandwidth per pin (against DDR5-4800) [paper]".
4. Latency bar split into parts: "local DDR5 114 ns" first, with its DRAM part shaded: "DRAM itself ≈ 32–48 ns
   [model]"; the rest labelled "caches, on-chip network, controller"; then "CXL expanders 214–271 ns (DDR4- and DDR5-backed)
   [paper, measured]"; "CXL port round trip 25 ns [paper]".
5. "drive-bay (E3.S) module: 27–31 W [vendor spec] → ≈ 94–108 pJ/bit [model]".
6. The wire card fills for CXL under the DDR5 reference row: "x8 lanes, 32 GB/s each way"; "DDR5 behind a controller";
   "tens of cm"; "36 GB/s (reads and writes together); 128–256 GB per module"; "serviceable: yes" [vendor spec; model;
   distance = estimate].
7. Job counter at the bottom of its range: "70.6 GB ÷ 32–36 GB/s ≈ 2 s per token: at most ≈ 0.5 tokens/s [model]",
   beside the 8.7 tick.

**Detail.** Draft 9 (architect r8 m7; condition met): the pooling label rests on S-BX-01 (Pond, "CXL-Based Memory
Pooling Systems for Cloud Platforms": pools of 8–16 sockets, "Pond reduces DRAM costs by 7% with performance within 1-5%")
and beyond Mechanisms ("Pooling (CXL 2.0): a device … is carved up and each slice is assigned to one host") [paper].
Latencies are whole-path idle load latencies from the processor core, measured. DDR5-backed expanders:
239–271 ns; the 214 ns device is DDR4-backed. The DDR5 behind the CXL controller still turns around. An earlier serial
memory link (IBM OMI) added < 10 ns [vendor spec]. Module energy at 36 GB/s, 2:1 reads to writes; ≈ 117 pJ/bit with
the host's link end [model]; most of it is DRAM standby spread over few bits plus the controller; the link's own
SerDes is a model input of 5–6 pJ/bit [estimate]. DRAM part of the 114 ns: tRCD + CL = 32 ns (closed bank) to tRP +
tRCD + CL = 48 ns (row conflict), DDR5-6400 B bin [model on vendor spec]; the split of the rest follows the crosscut
notes [estimate]. 36 GB/s per x8 module: stated by two makers (CZ120; SK hynix CMM-DDR5, "process 36GB/s") [vendor
spec] (accuracy r5 A11). Draft 7: the silent turnaround item ("DDR5-6400 with 50 % writes: up to a fifth less (≥ 82 % of peak) [sim]") left
the screen (viewer r6 n6: a concept never spoken); it goes to the description. Draft 7 wording: "That steps off the
ladder's far end, past even the long shared wires" (narrative r6 m9, viewer r6 m18); "In that same cloud, where memory
is half a server's cost…" recalls 2.1 (narrative r6 m10, viewer r6 m3; F33); "a processor runs out of memory pins
first" (viewer r6 m18, the decision's shorter form, used for the word budget). Job: one
module holds the model (128–256 GB); 70.6 ÷ 36 = 2.0 s, ÷ 32 (reads one way) = 2.2 s [model]. x8 PCIe 5 lanes: 8 × 32 Gb/s ÷ 8 = 32 GB/s each way. Source line: "Sources: Cho et al.
2023; our simulation; Liu et al., ASPLOS 2025; Li et al., ASPLOS 2023; IBM Hot Chips 2020; Micron CZ120 via
StorageReview; SK hynix CMM-DDR5 release; CXL Consortium".

### 5.2 No off-chip wire (target 0:45)
**Claim.** At the other end there is no off-chip wire at all: memory on the processor itself, fast and frugal per
access, far too large per bit.

**Narration**

At the near end, past HBM's short wires, there is no off-chip wire at all: memory on the processor itself.
On-chip SRAM holds a bit in six transistors and no capacitor. [F136]
No refresh, and a read from a small block costs about a hundredth of the energy of an off-chip one. [F136] [F137]
But each bit takes far more room: a leading SRAM block packs about thirty-eight megabits per square millimetre. [F138]
A DRAM die packs about ten times as many. [F138]
A whole rack of two hundred and fifty-six SRAM-based chips holds less than one accelerator's HBM. [F139]

**On screen.**
1. A six-transistor cell beside a one-transistor cell, to scale.
2. "45 nm: 32-bit read from 32 KB SRAM 5 pJ, from off-chip DRAM 640 pJ [paper]" → "≈ 1/128 [model]"; small: "larger
   blocks cost more per read [estimate]".
3. "SRAM 38.1 Mb/mm² (2 nm, ISSCC 2025) [paper]"; "DRAM die: 0.30 Gb/mm² (an older generation) to 0.45 Gb/mm² (a
   recent one) [analyst estimate]" → "≈ 8–12× [model]".
4. The SRAM of 256 chips poured into a cup smaller than one accelerator's HBM: "a rack of SRAM-only inference chips:
   128 GB [vendor spec]"; "one accelerator: 288 GB HBM3E [vendor spec]".

**Detail.** Draft 9 (decision K1, architect r8 M1): "No refresh, and a read from a small block costs about a hundredth of
the energy of an off-chip one." The source is a 32 KB block; SRAM read energy grows with block size (longer bit- and
wordlines, longer wires to reach it), so the hundredth is not carried to the megabyte-scale SRAM of the next lines
[estimate]. The 640 pJ off-chip access is ≈ 20 pJ/bit (640 ÷ 32), an off-chip LPDDR2 read in the source (accuracy r9; DDR-class energy per bit, like 3.4's DDR5 bar), not
in-package LPDDR5X (4.6 pJ/bit) [model on paper] (F137). Draft 8 (viewer r7 m2): "a read that costs about a hundredth of the energy of an off-chip one": 5 ÷ 640 = 1/128
[model on paper], a small (32 KB) on-chip SRAM against an off-chip DRAM read, 45 nm era (F137); "about a hundredth"
rounds 1/128. The non-destructive read (F136) goes to the description. Draft 7: "At the near end, past HBM's short wires" (narrative r6 m9, viewer r6 m18). 296 ÷ 38.1 = 7.8× on the older node; 446.67 ÷ 38.1 = 11.7× on a 1b-class 16 Gb LPDDR5X die [model on
analyst estimate]; "about ten times" spans both. SRAM cells leak all the time; the
saving is per access. A second maker's wafer-scale engine: 44 GB SRAM [vendor spec]. Source line: "Sources: Han et al.,
ISCA 2016; TSMC at ISSCC 2025; SemiAnalysis 2025 and TechInsights (DRAM density); NVIDIA LPX page; Cerebras".

### 5.3 Compute in the memory (target 0:50)
**Claim.** Or leave the bits where they are and send the arithmetic in; it costs bits and good transistors, so the
units stay small, and they suit one-user reading best.

**Narration**

Or leave the bits where they are, and bring the arithmetic to them.
Processing in memory puts small compute units beside the banks, so most of the data never cross the narrow exit. [F141] [F26]
The costs are bits and transistors.
In one HBM-based design, half the dies gave up half their memory for compute. [F142]
And DRAM-process logic is weak: one designer called its transistors three times slower and its logic ten times less dense. [F143]
So the units stay small and slow. [F164]
That suits our job with one user, where each byte read is used once, and helps less when many users share each read. [F164]
No single answer wins; the biggest machines combine several.

**On screen.**
1. The die from scene 1.4 returns: small multipliers appear beside each bank, and the thin exit stream is no longer the
   limit: "512 GB/s used inside (peak), 32 GB/s at the pins [vendor spec]".
2. Some banks of one die vanish to make room: "HBM-PIM: bottom 4 of 8 dies carry compute, 4 Gb each instead of 8;
   banks cut for the logic [press]".
3. "DRAM-process logic: '3x slower transistors', 'logic 10 times less dense' [vendor spec]".
4. Two kinds of unit side by side: "multiply-add units per bank or bank pair [vendor spec]" and "8 simple cores at
   500 MHz per 4 Gb chip (2019) [vendor spec]".
5. "first JEDEC LPDDR6 PIM specification: nearing finalization (August 2026) [press]".

**Detail.** Draft 9 (narrative r8 n1): "So the units stay small and slow." (the two kinds of unit are named on screen,
item 4; F164). Examples: HBM-PIM and GDDR6-AiM (multiply-add); UPMEM (general-purpose cores). Draft 7: "That suits our
job with one user" (narrative r6 m11); "the biggest machines combine several" (accuracy r6 n7: no source shows PIM in
the machine of 6.1). Source line: "Sources: SK
hynix Hot Chips 2024; Samsung Hot Chips 2023; IEEE Spectrum 2021; Tom's Hardware 2021 and 2026; UPMEM Hot Chips 2019; TrendForce
and ServeTheHome 2026".

---------------------------------------------------------------------------------------------------------------------

## Act 6. All the wires in one machine (2.5 min)

### 6.1 Several rungs at once (target 1:05)
**Claim.** A large AI system uses several rungs at once, buying bandwidth where it needs bandwidth and capacity where it
needs capacity, with flash behind them.

**Narration**

One public AI rack uses several rungs of the ladder at once. [F145]
It holds twenty terabytes of HBM3E with up to five hundred and seventy-six terabytes per second. [F145]
And seventeen terabytes of LPDDR5X with fourteen terabytes per second. [F145]
Two tanks of nearly equal size, with very different pipes.
Our job timed one read of the model; now time one read of a whole tank. [F146]
The HBM can be read whole in about a thirtieth of a second; the LPDDR takes about a second. [F146]
The model and each conversation's working memory sit in the HBM; overflow can move to the LPDDR, then to flash. [F134] [F147]
Flash answers hundreds of times slower than DRAM and wears with every write: it holds what is written once and read later. [F133] [F134]
Bandwidth sets how fast each conversation runs; capacity, in both tanks, sets how many the rack holds at once. [F148]

**On screen.**
1. The ladder laid on its side as tiers of one machine: SRAM, HBM, LPDDR, (CXL), flash.
2. Two tanks of nearly equal size with very different pipes: "HBM3E: 20 TB, up to 576 TB/s"; "LPDDR5X: 17 TB, 14 TB/s"
   [vendor spec].
3. The job's clock of 0.2 ("70.6 GB ÷ bandwidth = time per token") turns into read-the-whole-memory clocks, one per
   tank: "20 TB ÷ 576 TB/s = 0.035 s"; "17 TB ÷ 14 TB/s = 1.2 s" [model].
4. Arrows between tiers: "conversation memory: GPU HBM → CPU memory → local SSD [vendor spec]".
5. Flash tier: "SSD random read ≈ 75 µs [vendor spec]; DRAM load ≈ 114 ns [paper]" → "75 µs ÷ 114 ns ≈ 660× [model]".
6. "capacity buys conversations held at once; bandwidth buys speed per conversation [model]".

**Detail.** Rack: GB300 NVL72, 72 GPUs + 36 CPUs [vendor spec]. Second public example: AMD MI455X, presented at Hot
Chips, August 2026 (announced, not shipping): 432 GB HBM4, 23.3 TB/s per GPU [press]. Optional small labels if room:
"High Bandwidth Flash (planned): 512 GB, up to 1.6 TB/s per stack; first inference-product samples planned for 2027
(SanDisk, August 2026) [vendor target via press]"; "SRAM decode accelerators paired with GPUs [vendor spec]"; "CXL
memory in cloud VMs: private preview since November 2025 (Azure) [vendor spec]". Source line: "Sources: NVIDIA GB300
NVL72 and LPX pages; NVIDIA Dynamo docs; ServeTheHome on AMD MI400; Seagate Nytro 5550 datasheet; StorageReview and The
Register, 2026; Microsoft Azure blogs".

### 6.2 One map, one cell (target 1:25)
**Claim.** Every memory is one point on the same map, whose diagonals say how often each byte can be touched; each
bought one thing and paid in another; all of them come from the same kind of cell and the same factories, so a wire
chosen for one machine takes bits from every other.

**Narration**

Put every machine on one map: gigabytes against gigabytes per second. [F153]
The diagonals mark the time to read a whole memory once: the shorter it is, the more often each byte can be used. [F154]
From hundredths of a second for HBM, through seconds for a server socket, to about fifteen for a CXL expansion card. [F154]
Shared wires bought capacity and paid in speed and pins. [F37] [F65]
One chip per wire bought speed and paid in capacity. [F81]
A low-voltage wire bought energy and paid in reach. [F88] [F168]
Thousands of short wires bought bandwidth and paid in wafer and the freedom to replace a part. [F120] [F109]
A serial link bought room for idle bytes and paid in latency. [F128]
And all of these DRAMs share one kind of cell and the same factories. [F149]
HBM was forecast to take about a fifth of all DRAM wafers, for under a tenth of the bits. [F151]
So the wire chosen for one machine takes bits away from every other. [F149] [F120]
Two hundred times the bandwidth, from the same kind of cell: what you choose is the wire.

**On screen.**
1. The family colours of the wire cards carry onto one chart of machines: GB per machine (log axis) against GB/s per
   machine (log axis), points coloured by family.
2. Diagonal lines labelled "0.01 s, 0.1 s, 1 s, 10 s to read the whole memory once [model]"; the two tanks of 6.1
   slide onto their points.
3. Bands appear one by one: "HBM and GDDR: 0.02–0.05 s"; "LPDDR: 0.2–1.5 s"; "DDR5 / MRDIMM socket: 2.5–5 s with 1 module
   (up to 256 GB) per memory channel; ≈ 10–12 s with 2, or with 512 GB modules" [model]; "one CXL add-in card: 15 s: room for bytes that sit idle" [model]. A second maker's
   accelerator is plotted in the HBM band: "MI455X (announced, August 2026): 432 GB, 23.3 TB/s [press]".
4. The recap as five short labels beside the family colours: "capacity / speed, pins"; "speed / capacity"; "energy /
   reach"; "bandwidth / wafer, replacement"; "idle capacity / latency".
5. The wafer strip of 4.5 returns ("≈ 3× wafer per GB"), then a wafer-supply bar: "HBM, end of 2026 (forecast, June 2026): ≈ 22 % of DRAM wafer input, ≈ 9 % of bits [analyst
   estimate]"; arrows from the HBM slice toward the DDR5 and LPDDR points.
6. The four packages of scene 0.1 return, the same cell under each, with their two bars (6.4 GB/s and 1.2 TB/s)
   [vendor spec; model].
   Closing title: "The cell is the same. The wire is the choice."

**Detail.** Draft 8: "built for bytes that wait" cut (narrative r7 n1; the CXL band label keeps "room for bytes that sit
idle"); the socket band label adds "≈ 12 s with 2" (accuracy r7 A-m2: 6 TB ÷ 499 GB/s = 12.0 s at the 5,200 MT/s of
2.2; at 4,000 MT/s, 6 TB ÷ 384 GB/s = 15.6 s) [model], so the CXL band is not shown as the only one over ten seconds.
Map points are per machine (socket, card, package or system), not per card row. LPDDR band (accuracy r5
A5): Vera at its largest capacity, 1,536 GB at NVIDIA's "up to 1 TB/s" for that size = 1.54 s; Grace 480 GB at 384 GB/s
= 1.25 s; M4 Max 128 GB at 546 GB/s = 0.23 s [model on vendor spec]; spoken "up to about a second and a half" (accuracy
r6 A-m9). The S06 study table now carries both corrections (Vera 2026-12-16; Grace 480 GB at 384 GB/s = 1.25 s, draft
7, accuracy r6 n8). MI455X (accuracy r6 A-m10): 432 GB ÷ 23.3 TB/s = 0.019 s, in the HBM and GDDR band [model on press,
S-HBM-25, ServeTheHome, August 2026: "12x HBM4 stacks running 432GB at 23.3 TB/s"]. Draft 7 wording: "the shorter it
is, the more often each byte can be used" (decision I5, narrative r6 M3); "built for bytes that wait" on the CXL card;
"one kind of cell and the same factories" (architect r6 m10: the dies differ, 3.3 and 4.5). DDR5 socket: 2.5 s
(MRDIMM, 1 per channel) to 5 s (12 × 256 GB RDIMM at 614 GB/s); at two modules per channel (6 TB, lower rate) it
exceeds 10 s [model]. CXL: one measured x16 add-in card, 756 GB at 52 GB/s = 15 s [model on paper, measured]. The
DDR6 line and card moved to 3.4 in draft 5 (decision G8); the floor sentence is gone. The 200× of the close is per
package (0.1, 4.3). Source line: "Sources: the wire cards of this video; ServeTheHome on AMD MI400, August 2026;
TrendForce 2025 and 2026".

---------------------------------------------------------------------------------------------------------------------

## Word count

**Final count (2026-12-16, after the round-10 fixes): 4,256 words, 261 cues, about 32.2 min at 132 wpm; round-9 hand fixes gave 4,238 / 260** (draft 9 table below; changed scenes: 1.3 ±0, 3.3 −2, 3.4 +3, 3.6 +1, 4.3 +3, 4.5 −4, 6.2 −8 words and −1 cue).


**Draft 9 count (2026-12-16): 4,245 words after the 1.3 revert (the reviser's 4,250 below; scene 1.3 is 6 words lower than its row), 261 cues, about 32.2 min at 132 wpm**, counted with `python3
tools/split_narration.py --check` (narration lines only; `[Fn]` and `(TV)` removed; whitespace-separated words; numbers
are written as words, so this is close to the spoken count). Rate: 132 words per minute including the cue pauses, as
calibrated from the first TTS pass on 2026-12-16 (610 words → 277 s). Budget: at most 4,250 words (`r8_decisions.md`):
**met exactly**, with every listed speech change applied. Scene target times are reset from these counts at 132 wpm
(rounded to 5 s) and sum to 32:20 (the rounding adds about 8 s to the spoken 32.2 min). The longest cues are 27 words
(1.3, architect r8 m1's exact text; 4.4, J4's exact text); one draft-9 sentence of 28 words (3.4, architect r8 m2) was
split at its colon into two cues, which changes no word.

Net change from draft 8 (4,233 words, 258 cues; the table of draft 8 showed the untrimmed 4,243, narrative r8 n8): +17
words, +3 cues. K1 +3; speech items 1 +5, 2 −1, 3 +2, 4 +1, 5 +3, 6 +2, 7 +4, 8 +4 (+1 cue), 9 +3, 10 −2 (3.6 +16 and
+1 cue, 4.4 −18 and −1 cue), 11 −1, 12 +1, 13 −8, 14 −12, 15 +13 (+1 cue); the 3.4 split +1 cue. Production note
(narrative r6 m13 and r8 m5, unchanged): time 3.4, 3.6, 4.3 and 6.1 from audio first; hold the silent beats (2.3 tail,
3.6 strip under the limit line, the closing title); 3.4 (2:10) stays the longest scene.

| Scene | Target time | Target words (132 wpm) | Words | Cue lines | Δ | Δ words vs draft 8 |
|---|---|---|---|---|---|---|
| 0.1 | 1:05 | 143 | 147 | 8 | +3 % | 0 |
| 0.2 | 1:00 | 132 | 135 | 11 | +2 % | 0 |
| 1.1 | 0:45 | 99 | 100 | 7 | +1 % | 0 |
| 1.2 | 1:05 | 143 | 147 | 8 | +3 % | 0 |
| 1.3 | 1:35 | 209 | 206 | 13 | -1 % | +5 |
| 1.4 | 1:05 | 143 | 139 | 8 | -3 % | +13 |
| 2.1 | 1:20 | 176 | 173 | 10 | -2 % | -1 |
| 2.2 | 1:10 | 154 | 149 | 9 | -3 % | 0 |
| 2.3 | 0:35 | 77 | 72 | 4 | -6 % | +2 |
| 2.4 | 0:35 | 77 | 81 | 5 | +5 % | 0 |
| 2.5 | 0:55 | 121 | 116 | 7 | -4 % | +1 |
| 2.6 | 1:20 | 176 | 171 | 10 | -3 % | 0 |
| 2.7 | 0:55 | 121 | 123 | 7 | +2 % | 0 |
| 3.1 | 0:50 | 110 | 113 | 8 | +3 % | 0 |
| 3.2 | 1:00 | 132 | 134 | 9 | +2 % | 0 |
| 3.3 | 0:55 | 121 | 120 | 9 | -1 % | 0 |
| 3.4 | 2:10 | 286 | 287 | 17 | 0 % | +9 |
| 3.5 | 0:35 | 77 | 76 | 5 | -1 % | +4 |
| 3.6 | 1:15 | 165 | 170 | 10 | +3 % | +19 |
| 4.1 | 0:35 | 77 | 79 | 5 | +3 % | 0 |
| 4.2 | 0:55 | 121 | 121 | 7 | 0 % | 0 |
| 4.3 | 1:45 | 231 | 229 | 12 | -1 % | -1 |
| 4.4 | 1:15 | 165 | 168 | 9 | +2 % | -17 |
| 4.5 | 1:10 | 154 | 149 | 10 | -3 % | -8 |
| 4.6 | 0:55 | 121 | 117 | 6 | -3 % | 0 |
| 5.1 | 1:30 | 198 | 194 | 11 | -2 % | 0 |
| 5.2 | 0:45 | 99 | 94 | 6 | -5 % | +3 |
| 5.3 | 0:50 | 110 | 112 | 8 | +2 % | -12 |
| 6.1 | 1:05 | 143 | 144 | 9 | +1 % | 0 |
| 6.2 | 1:25 | 187 | 184 | 13 | -2 % | 0 |
| **Total** | **32:20** | **4,268** | **4,250** | **261** | **0 %** | **+17** |

By act:

| Act | Target min | Words | Cue lines | Spoken min at 132 wpm |
|---|---|---|---|---|
| Act 0 | 2.1 | 282 | 19 | 2.1 |
| Act 1 | 4.5 | 592 | 36 | 4.5 |
| Act 2 | 6.8 | 885 | 52 | 6.7 |
| Act 3 | 6.8 | 900 | 58 | 6.8 |
| Act 4 | 6.6 | 863 | 49 | 6.5 |
| Act 5 | 3.1 | 400 | 25 | 3.0 |
| Act 6 | 2.5 | 328 | 22 | 2.5 |
| Total | 32.3 | 4,250 | 261 | 32.2 |
