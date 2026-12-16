# Review round 2: no-context viewer

**Reviewer:** a fresh agent acting as a capable software/electrical engineer who does not work on memory.
**Material:** only `docs/reviews/r2_viewer_copy.md` (narration and On-screen notes of draft 2). No other project file was
opened. I ignored footnote markers and "watched" the script: the narration as heard, the On-screen notes as what
I could catch while listening.

**Overall.** The thesis lands: the cell and array are the same, and the wire is the choice. The ladder and the
70 GB job are good devices: each family gets a "tokens per second at most" number against the server-socket tick,
and that kept me oriented. Acts 3 and 4 are the strongest. I got lost mainly where (a) a term or a reference arrives
before its explanation, (b) a scene packs five mechanisms into eight sentences, or (c) a comparison changes its
baseline without saying so. No finding is blocking: I never came away believing something false on the central
thread. But the last two scenes say two things that contradict what I was told earlier (6.1 "every rung", 6.2
"floor under every token"), and that matters at the point where I form my conclusions.

---------------------------------------------------------------------------------------------------------------------

## Findings

### Major

**V1 (major). 0.2, last lines: the turn into Act 1 is not motivated.**
"But why can't a memory chip run faster?" Nothing so far said a chip *should* run faster, or that it is slow. I had
just heard that one HBM stack gives 200 times a DDR5 chip, so memory looks fast. The KV-cache lines before it also
point somewhere else (capacity, users). I lost the thread here for a moment.
*Fix:* make the question follow from the job: "So for this job, more bandwidth means more tokens. Why not just make
the memory chip faster? The answer starts inside the cell."

**V2 (major). 1.1–1.3: terms are used before they are defined: bank, row, channel, module, die.**
- 1.1: "every row must be read and rewritten", "the banks it covers", "our simulated DDR5 channel", "sixteen-gigabit
  dies". *Row* and *bank* are defined in 1.2, *channel* in 1.4, *die* never.
- 1.3: "thirty-two data wires, half a module's bus": *module* comes in 2.1. "So as bursts grow longer, channels get
  narrower: watch for that rule." This is the rule I'm told to remember, and it depends on *channel*, which is
  defined one scene later. I couldn't hold it.
*Fix:* in 1.1, say "every row of cells" and "the part of the chip it covers" and drop "channel" ("our simulated DDR5
memory lost about eight percent"). Move the one-line definition of a channel ("a channel: one set of command wires
and the data wires they control") into 1.3, just before the narrowing rule. In 1.1 or 0.1, say once that a *die* is
one piece of silicon and a *chip* or *package* can hold one or several (this also helps V22 and 0.1).

**V3 (major). 1.3 is too dense: prefetch, burst, beats, atom, the 2.5 ns arithmetic, the narrowing rule, banks and
bank groups in eight sentences.**
I got lost at "so both arrays hand over a batch only every two and a half nanoseconds". I had to work out what it
meant: the pins doubled but the array still delivers at the same rate, so the burst doubled. The narration never
says that conclusion aloud. Bank groups ("reads that alternate groups follow fastest") are never used again and come
across as a detail from a list.
*Fix:* say the point: "DDR5's pins run twice as fast as DDR4's, so it fetches twice as many bits per pin: sixteen
instead of eight. Either way the array hands over one batch every two and a half nanoseconds, its natural pace." Cut
the bank-group clause or move it on screen only.

**V4 (major). 2.7: the MRDIMM trick raises an obvious question that is never answered, and the link is
misplaced.**
"Run the DRAM chips at a speed they meet comfortably, and run only a short buffer link on the module at twice that
speed." Why can a buffer chip drive 12,800 MT/s when the DRAM chip can't? (The answer arrives only in 5.3: logic
in a DRAM process is slow. I connected it only in hindsight.) Also, the link that runs at 12,800 is the channel to
the processor, not something "on the module". The next sentence says "onto the channel", so I was unsure which wire
is fast.
*Fix:* "Then a trick: let the DRAM chips run at a speed they meet comfortably, and put buffer chips, built in a
fast logic process, on the module to drive the channel to the processor at twice that speed. That works only with a
single module on the channel." Optionally foreshadow 5.3: "DRAM transistors are slow; logic transistors are not."

**V5 (major). 2.8 onward: the yardstick looks lowballed, right after I was shown better.**
2.7 told me the newest servers have 16 channels and MRDIMMs double per-channel bandwidth (two sockets measured at
about 1,900 GB/s, so about 950 per socket). 2.8 then sets the reference at a 12-channel DDR5-6400 socket, about 600
GB/s and 9 tokens/s. Later "nearly three times the server socket" (3.3) and "thirteen times" (4.3) are measured
against the weaker configuration. A skeptical viewer will think the reference was chosen to flatter the other
families. By my own arithmetic, a 16-channel MRDIMM socket is about 1.6 TB/s, about 23 tokens/s, which is about the
same as the 96 GB GDDR7 card.
*Fix:* say why this reference: "a common current server, twelve channels of DDR5-6400". Also put an MRDIMM socket
number on the counter once: "the newest MRDIMM sockets reach about twice that". Or draw a second tick.

**V6 (major). 4.4: "In that HBM2 model" refers to something I never heard.**
The HBM2 energy model appeared only as an on-screen label in 4.2 ("HBM2 model: interposer hop 0.3 pJ/bit").
The narration has never mentioned it. Listening, "that HBM2 model" has nothing to point to, and I thought I had
missed a sentence.
*Fix:* "A published model of HBM2 breaks a bit's energy down: a little under four picojoules in all."

**V7 (major). 4.4: the energy message is mixed, and the key comparison is only on screen.**
The narration says "Close is not the same as cheap in energy" and "HBM is not chosen for energy". From that I
concluded that HBM is energy-hungry. Only the on-screen bar says HBM3E is about 7 pJ/bit, against 22 for a DDR5
server module and 4.6–6.5 for LPDDR5X in 3.4. So HBM is about three times *better* than DDR5 per bit, and about the
same as LPDDR. The narration never says this, and a viewer who doesn't read the bar leaves with the wrong
impression.
*Fix:* add one sentence: "Counted the same way as the bars before, that is about seven picojoules per bit: a third
of a DDR5 server module, but no better than LPDDR." Then "So HBM is not chosen to save energy over LPDDR...".

**V8 (major). 6.1: "every rung of the ladder at once" is not what the example shows.**
The rack holds HBM3E and LPDDR5X, with flash behind them. It has no DDR on DIMMs (the "shared wire" rung that
Act 2 spent 7.5 minutes on) and no GDDR. CXL is in parentheses on screen. Also, I was never told *what* goes in the
17 TB LPDDR tank: the model? the conversations? "Capacity, in both tanks, sets how many the rack can hold" is the
only hint.
*Fix:* "A large AI system uses several rungs at once." Add: "The model sits in the fast tank; conversations that
don't fit spill to the slow one, then to flash." If a DDR-on-DIMM tier exists in such systems (a head node, a
storage server), name it; if not, say the shared wire's job in an AI machine is the general-purpose server around it.

**V9 (major). 6.2: "that time is the floor under every token" contradicts the 0.2 definition.**
In 0.2 the floor per token was *model bytes* ÷ bandwidth (70 GB ÷ bandwidth). In 6.2 the diagonal is *capacity* ÷
bandwidth. These are equal only when the memory is full. For an accelerator with 288 GB per GPU and a 70 GB model,
the floor is a quarter of the diagonal. I noticed this because 0.2 taught it well.
*Fix:* "If you fill the memory, with the model and with conversations, that time is the floor under every token."
Or: "the time to read everything once: how long the memory needs to use all of what it holds".

**V10 (major). Overall: spoken numbers and on-screen text too dense to follow while listening.**
Some scenes speak 8–12 numbers in about a minute: 1.1 (40,000, 32, 85, 8 %, 16 Gb, 32 Gb, 11 %), 2.2 (2,400,
160, 100, 60, 2,100, 70, 6,400, 5,200), 2.7, 3.4, 4.4. I retained the first and the last of each. Many on-screen
labels run 40–80 words with nested brackets: 1.1's bar label with the datasheet arithmetic, 1.3's per-family atom
table, 3.4's two charts with currents and ohms, 4.4's stacked bar plus gauge, 6.1's six labels. I could not read
these in the time they are on screen while also listening. The tags and source lines are fine. The sub-clauses (e.g.
"410 ns (32 Gb: simulator preset, JEDEC value as encoded)") are reference material, not video.
*Fix:* allow at most one spoken number per sentence in these scenes, and keep the rest on screen. Keep each label to
one line in the frame, and move the derivations (Ω, mW, preset notes) to the description or the script.

### Minor

**V11 (minor). 0.1: chip against stack is not like for like, and it isn't acknowledged.** "One DDR5 chip ... one
stack of high bandwidth memory." A stack is 8–12 dies in one package. An alert viewer suspects the 200× is partly
die count. 4.3 resolves it by wire count, which actually helps the thesis. *Fix:* in 0.1 add "a stack is a dozen
chips in one package, but that is not where the difference comes from"; or in 4.3, "even per die, the stack has over
ten times the wires".

**V12 (minor). 0.2: "Measured machines with smaller models reach about eighty percent of it."** The previous sentence
is about the shortest time per token, so "80 % of it" reads as 80 % of a time. *Fix:* "...reach about eighty percent
of that ceiling in tokens per second."

**V13 (minor). 0.2: "Serve many at once and they share each read of the model, so more capacity means more users."**
This packs two ideas into one sentence. Sharing a read is about bandwidth (batching). Capacity is about the per-user
KV caches. The "so" doesn't follow. *Fix:* "Serve many at once, and one read of the model serves them all; but each
needs its own KV cache, so more capacity means more users at once."

**V14 (minor). 1.1: the refresh scene is a detour from the wire thread.** It's interesting, but "every DRAM family pays
this tax" means it doesn't distinguish anything, and the 8 % / 11 % numbers are never used again. I also wondered why
32 Gb dies have a longer refresh time; it isn't said. *Fix:* shorten to the mechanism plus one number, or say why
the bigger die costs more ("more rows to refresh per command").

**V15 (minor). 1.2: the second bar set (tRC, "time to cycle a bank") is on screen but never narrated.** *Fix:* drop it
or add half a sentence: "and about forty-five to sixty before the same bank can open another row".

**V16 (minor). 2.1 / 2.6: the same thing has three names.** The video says "chips with four data wires" (2.1), then
"four-bit chips" (2.6), and the screen says "x4". It also doesn't say why x4 chips are needed to survive a whole chip
failing. *Fix:* use "four-wire chips" throughout, and add "because each chip holds only four bits of every word, the
check bits can rebuild it".

**V17 (minor). 2.2: "one is qualified at sixty-four hundred with one module per channel".** "One" reads as "one
module". *Fix:* "one current server processor is qualified at...".

**V18 (minor). 2.3–2.5 feel like a list of acronyms.** RCD, RDIMM, UDIMM, SODIMM, CKD, CUDIMM, CSODIMM and LRDIMM all
come within about 1:45. 2.4 (CKD) in particular felt like a catalogue entry. *Fix:* keep 2.4 to one sentence, or show
CUDIMM/CSODIMM on screen only.

**V19 (minor). 2.5: "capacity came from bigger dies and stacks".** Stacks are explained in 2.8. *Fix:* "...and from
dies stacked inside one package, which we'll see in a moment."

**V20 (minor). 2.6: a PMIC drops onto the module on screen with no word in the narration.** It drew my eye and I
wondered what it had to do with ECC. *Fix:* drop it or add half a sentence.

**V21 (minor). 2.8: the wire card says "16–256 GB per module" right after the narration said one stacked module
holds 512 GB.** *Fix:* make the card say 16–512 GB, or say "up to 256 GB, 512 with stacks".

**V22 (minor). die / chip / package / stack are used loosely throughout.** For example, 0.1 calls an HBM stack a "chip",
1.4 says "a chip has dozens [of banks]" and "one die built to compute", and 3.5 says "one package of one or more
dies". *Fix:* one definition, early (see V2).

**V23 (minor). 3.3: "a gigabyte of GDDR7 is reported to take about 1.7 times the wafer".** Why is not said (bigger
I/O circuits per bit?). *Fix:* add the reason in a clause, or drop the line.

**V24 (minor). 3.4: "the buffer chip" in "termination, always-on I/O, the buffer chip".** An RDIMM has an RCD, not a
data buffer, and 2.5 taught me that the "buffer" is the LRDIMM data buffer. *Fix:* "the register chip (the RCD)".

**V25 (minor). 3.6: three names in three sentences (CAMM2, LPCAMM2, SOCAMM2), and an ECC question left open.** 720 of
768 GB usable is 1/16 set aside, against a quarter more chips for DDR5 in 2.6. Is that the same protection (survives
a chip) or weaker? A viewer comparing server memories wants to know. *Fix:* one clause: "this corrects bit errors,
not a whole failed chip" (if true), or say what it protects.

**V26 (minor). 0.1 and 4.2 disagree on how fast an HBM3E stack is.** In 0.1 one stack gives "about twelve hundred"
GB/s. In 4.2 a pin "runs below eight gigabits per second", which is about 1,000 GB/s. The on-screen note explains
it (rated against used), but the narration doesn't. *Fix:* "rated near ten, run below eight in a current
accelerator."

**V27 (minor). 4.3: "thirty-two narrow pseudo-channels"** is the only explanation of a pseudo-channel. *Fix:* "thirty-two
independent channels of thirty-two wires, called pseudo-channels".

**V28 (minor). 4.6: "an ordinary organic package" is not explained aloud.** 4.2's narration said only "circuit board"
and "slab of silicon". *Fix:* "an ordinary package substrate, the kind of fibreglass-like board a chip sits on,
without the silicon slab".

**V29 (minor). 5.1: "moves the memory controller to the far end" is the first mention of a memory controller.**
Also, the on-screen read/write turnaround result (82 %) is the reason "runs both ways at once" matters, and it isn't
narrated. *Fix:* "the memory controller, the circuit in the processor that issues all those commands"; add "a DDR bus
loses time each time it turns from reading to writing; a serial link doesn't have to".

**V30 (minor). 5.2: "SRAM buys speed and pays in area" leaves out the energy point made two sentences earlier.**
The screen also uses unexplained product jargon ("LPX rack", "LPUs", "B300"). *Fix:* "SRAM buys speed and energy
per access, and pays in area"; on screen, write "a rack of SRAM-only inference chips".

**V31 (minor). 4.1: the Wide I/O 2 history is the slowest minute.** It's interesting, but it adds a fourth standard
name before HBM appears. *Fix:* keep it to one sentence: "A phone version, Wide I/O, stacked DRAM on the processor
but cost too much."

### Nit

**V32 (nit). 1.4: "This card keeps score per attach point"** only works if I'm looking at the screen. Fine for
video, but "this score card" would help a listener.

**V33 (nit). 2.7: "eleven logic chips per module"**: say "one register and ten buffers" so I don't have to add.

**V34 (nit). 4.5: the five bounds (width, height, heat, yield, density)** are a list, but a well-signposted one; it
worked for me. Only "beachfront" needed its inline gloss, which it has.

---------------------------------------------------------------------------------------------------------------------

## Where I got lost (top 5)
1. **1.3**, "so both arrays hand over a batch only every two and a half nanoseconds", plus "channels get narrower"
   before I knew what a channel is (V2, V3).
2. **4.4**, "In that HBM2 model": I thought I had missed a sentence (V6). Then "not chosen for energy" made me
   think HBM was worse than DDR5, which the on-screen bars contradict (V7).
3. **2.7**, the MRDIMM: which link is fast, and why buffer chips can run at twice the DRAM's rate (V4).
4. **6.2**, "that time is the floor under every token": this contradicts what 0.2 taught me (V9).
5. **0.2 → 1.1**, "But why can't a memory chip run faster?": the question arrives unmotivated, right after KV-cache
   lines about capacity (V1, V13).

## Terms used before they were explained
bank, row (1.1; defined 1.2) · channel (1.1, 1.3; defined 1.4) · module (1.3; defined 2.1) · die (from 1.1; never) ·
beat (1.3, only implicit) · stacks (2.5; defined 2.8) · HBM2 model (4.4; never narrated) · memory controller (5.1) ·
organic package (4.6) · pseudo-channel (4.3, barely) · on screen: tRCD/tRC, PHY, PMIC, x4/x8, LPX/LPU.

## Jumps in logic
- 0.2→1.1, the motivating question (V1).
- 2.7, why the buffer can be fast when DRAM can't (V4); the answer is in 5.3.
- 2.8→3.x, the reference is weaker than the MRDIMM socket just shown (V5).
- 4.4, "not chosen for energy" against the 7 pJ/bit bar (V7).
- 6.1, "every rung" against an example with two rungs plus flash (V8).
- 6.2, the floor redefined from model size to capacity (V9).

## What felt like a list
2.3–2.5 (the RCD/CKD/LRDIMM acronym run); 3.6 (CAMM2/LPCAMM2/SOCAMM2); the per-family atom table on screen in 1.3;
the six labels of 6.1; Act 5 as "three more alternatives". The scenes are well connected, but each is a stop on a
tour.

## What was boring
1.1's refresh percentages (they don't feed the thread); 2.4 (CKD); 4.1 (the Wide I/O history). Everything else held
me. 2.2 (reflections, the eye closing as modules are added) and 3.2 (PAM3 against PAM4) are the best minutes for an
EE.

## What I wanted to know and was not told
- **$/GB** for each family. The video gives wafer multiples (GDDR7 1.7×, HBM 3×) but never a price, although cost
  drives most of the choices.
- **Latency** across the families (load-to-use). Only CXL against local DDR5 is given.
- Why server CPUs don't simply use HBM, or GDDR (there must be products or reasons).
- When a GPU maker picks GDDR over HBM (cost? capacity? volume?). Implied, never stated.
- Whether HBM's wafer appetite is what is raising DDR5/LPDDR prices (4.5 stops one step short).
- What the LPDDR tank in 6.1 actually holds.
- Whether LPDDR server ECC protects against a whole failed chip (3.6).

## What I would conclude: 5 takeaways I'd tell a colleague
1. All DRAM uses the same one-transistor, one-capacitor cell, and the array hasn't got faster: opening a row still
   takes about 15 ns. Bandwidth differences come from the exit: number of data wires × rate per wire, made possible
   by long bursts.
2. DDR on DIMMs trades speed for capacity and serviceability. Every chip and slot on the shared bus reflects signal,
   so speed drops as you add modules. Buffer chips (RCD, LRDIMM data buffers, MRDIMM multiplexing) keep it workable,
   and a socket gets about 600 GB/s (more with MRDIMMs).
3. GDDR gives each wire one soldered chip and runs it very fast (28 Gb/s, PAM3), but bus width caps capacity at about
   100 GB. LPDDR uses short soldered wires for low energy (0.5 V, ground termination: about a third of DDR5's energy
   per bit) at the cost of reach. CAMM modules make it replaceable.
4. HBM uses a thousand or more slow wires on a silicon interposer: about 1 TB/s per stack, 8 TB/s per accelerator.
   Most of its energy is spent inside the stack, and capacity is bounded by height, heat, yield and about 3× the wafer
   per GB, which takes supply from the rest of DRAM.
5. For LLM decoding, tokens/s ≤ bandwidth ÷ model bytes. Real systems mix tiers: HBM for bandwidth, LPDDR/DDR/CXL
   and flash for capacity. A good way to place any memory is the time to read all of it once (capacity ÷ bandwidth).

---------------------------------------------------------------------------------------------------------------------

## Counts by severity
| Severity | Count |
|---|---|
| Blocking | 0 |
| Major | 10 (V1–V10) |
| Minor | 21 (V11–V31) |
| Nit | 3 (V32–V34) |

## The 3 most important fixes
1. **Fix the ending's logic (V8, V9).** 6.1 should say "several rungs" and what each tank holds. 6.2 should tie the
   diagonal to the 0.2 floor correctly ("if you fill the memory..."). These scenes shape the viewer's conclusions.
2. **Say the energy comparison aloud in 4.4 and introduce the HBM2 model (V6, V7):** "about seven picojoules per bit:
   a third of a DDR5 server module, no better than LPDDR".
3. **Unload Act 1 (V2, V3, V10):** define channel before the narrowing rule, avoid bank/row/die before 1.2, say the
   point of the 2.5 ns arithmetic, and cut the spoken numbers and on-screen sub-clauses in the densest scenes.
