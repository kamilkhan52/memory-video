# Round 3: no-context viewer report

Reviewer: a software/electrical engineer who does not work on memory. Material: `docs/reviews/r3_viewer_copy.md` only
(narration and On screen notes; Detail lines, Claim lines and the header conventions ignored, as the viewer never sees
them). Read as if watching, at the stated pace.

Severity: **blocking** (I would stop trusting or following the video), **major** (I got lost or came away believing
two contradictory things), **minor** (a stumble I recovered from), **nit** (wording or polish).

**Counts: blocking 0, major 4, minor 13, nit 7.**

## Overall

I followed the video from start to end. The spine works: the 70 GB job with its "at most N tokens per second" counter
and the reference tick at 8.7 is the best device in the video, because every new memory gets a number I can compare.
The ladder, the "wire card" and "Remember this buffer; it comes back" (2.4 → 2.6) are good. The closing line lands.
Where I got lost, it was nearly always because two sentences in different scenes seemed to say opposite things, not
because a single term was missing.

## Where I got lost (top 5, in order of how much it hurt)

1. **1.3 → 2.1: what is a channel, and how many wires does it have?** In 0.1 "one DDR5 chip, with eight data wires".
   In 1.3 "one burst on thirty-two wires makes sixty-four bytes", and only two lines later "a channel is one set of
   command wires and the data wires they control", so the channel seems to be 32 wires. Nobody says that 32 wires are
   four 8-wire chips side by side. Then in 2.1 a server module has "sixty-four data wires plus sixteen" and "a server
   channel can take two modules", so now a channel seems to be the 64 + 16-wire module bus. Only in 2.5 do I learn that
   the 32-wire thing is a "sub-channel", a half. For three scenes I held two definitions of "channel". **Major.**
   Fix: in 1.3 say "four chips side by side, thirty-two wires" and call it what 2.5 will call it, or move the 32-wire
   atom arithmetic to 2.5 and keep 1.3 to the rule.

2. **1.3: "its pace did not change" followed by "Graphics memory does it about every nanosecond".** The thesis I had
   just been given is that the array is the same everywhere and only the wires differ. Then I hear that graphics
   memory's array hands over a batch 2.5 times as often, "with faster circuits around the array". So the inside is
   *not* the same? What do those faster circuits cost, and why doesn't DDR5 use them? This is never answered and it
   undercuts the title. **Major.** Either explain (it is the column path, not the row; it costs area/power, which
   would also explain the 1.7× wafer in 3.3) or drop the sentence.

3. **4.1 vs 4.3: are HBM's wires slow or fast?** 4.1 sets up HBM as "many slow wires" and 4.2 says "far slower than
   GDDR7". Then 4.3: "One DDR5 chip has eight data wires; one stack has a thousand and twenty-four. Each is at most one
   and a half times as fast." It took me a moment to work out that "each" means each HBM wire, and that HBM's wires are
   *faster* than DDR5's. Then "even per die answering at a time, it is two hundred and fifty-six wires against eight":
   I could not see where 256 comes from without doing 1,024 ÷ 4 dies per rank myself (the rank sentence was four lines
   earlier). The payoff of the whole opening is in this passage and it was the hardest arithmetic in the video to
   follow by ear. **Major.** Say it as a product: "a hundred and twenty-eight times the wires, each up to one and a
   half times as fast: about two hundred"; "slow" should be "slow next to GDDR7"; say "four dies answer together, so
   each die drives two hundred and fifty-six wires".

4. **3.4 vs 4.4: does closeness save energy or not?** 3.4: a DDR5 server module costs about 22 pJ/bit, "more than half
   of it spent on the wire, the register chip and the processor's end of the link". 4.4: HBM, the closest memory, is a
   third of DDR5 per bit, and then "So closeness saves only the last hop." I came away with both "the wire is most of
   the energy" and "closeness doesn't help much". I think the intended message is "HBM is no thriftier than LPDDR,
   which is already close and quiet", but that is not what the sentence says. **Major.**

5. **3.4: if the cell is the same, why is DDR5's inside energy so much higher?** On screen, DDR5 RDIMM is 21.9 pJ/bit
   with 12.2 on the wire, so about 10 is inside the chips; LPDDR5X on package is 4.6 with 1.4 on the wire, so about 3
   inside. The video's title says the cell is the same. What makes the DDR5 inside three times costlier? Also, the
   x4 bar (32.5) appears with no narration, and I didn't know why a different chip width changes energy by half
   again. **Major** (for any viewer who reads the bars; a viewer who only listens would miss it).

## Other findings by scene

- **0.1, minor.** "Two hundred times" compares one chip with a stack of about a dozen dies; it felt like an unfair
  comparison until 4.3 resolves it 20 minutes later. One clause ("we'll see later that this is not the dozen dies")
  would stop me from discounting the headline.
- **0.2, nit.** "Token" is never defined; most engineers know it, but one clause ("a token, roughly a word") costs
  nothing. KV cache as "working memory" was enough.
- **1.1, minor.** "With bigger dies and the longer refresh time expected for them, about eleven." I read "longer
  refresh time" as the 32 ms interval getting longer, which would make refresh cheaper, not costlier. It must mean each
  refresh takes longer. Also refresh never comes back in the story; it explains the "D" in DRAM and then is a dead
  end (fine if kept short).
- **1.2, minor.** The thesis rests on "rows open at about the same speed", but I am never told *why* they don't get
  faster (bitline length/capacitance, tiny charge, sense time?). One sentence of mechanism would make the whole story
  feel inevitable rather than observed. Also "and so does the time before a bank can open its next row" sits "in the
  same range" — but that range is 45–60 ns, not 14–16; say "is also about the same across families".
- **1.3, nit.** "sends them out in a row as a burst" right after "row" was defined as a line of cells. Use
  "one after another".
- **1.3, nit.** "cache line" used without a word of definition ("the block a processor fetches at once").
- **2.2, minor.** Five mechanisms (stub, reflection, termination, on-die termination, equalisation, eye diagram) in
  six sentences. The eye numbers then carry it, but the mechanism sentences went by too fast. Also "at twenty-one
  hundred" and "qualified at sixty-four hundred" have no spoken unit; I had to infer MT/s from the screen.
- **2.3, nit.** "PC modules have no RCD, so at higher speeds the clock is the first to need help": why the clock and
  not the command wires? Unexplained step.
- **2.5, minor.** "Each four-wire chip holds only four bits of a word, so the check bits can rebuild a whole failed
  chip." The "so" is a leap; I accepted it on faith. "Because no chip holds more bits of a word than the code can
  repair" or similar.
- **2.6, minor.** Narration says bandwidth per core "fell from about five to about three", but the bars I am watching
  go 5.3, 3.2, 4.8, 3.2, 4.0, 6.4: up and down, ending higher than it started. The narration and chart disagree.
- **3.4, minor.** "Same bars at 10 % load: ×5, ×4, ×2" — ×5 of what? I guessed "pJ/bit is five times higher than at
  full load", but the label alone does not say so.
- **3.6, minor.** SOCAMM2 delivers "about a hundred and fifty GB/s per module", three times a DDR5 server module
  (51 GB/s) — that's a striking number with no explanation (how wide is it?). Also four names (CAMM2, LPCAMM2,
  SOCAMM2, LPDDR6) in four sentences; "Its LPDDR version" implies a non-LPDDR CAMM2 that is never mentioned.
- **4.3, minor.** "Each returning a thirty-two-byte atom: the narrowing rule again." The rule I was told in 1.3 is
  "as bursts grow longer, channels get narrower". HBM's burst is eight beats, *shorter* than DDR5's sixteen, so this
  doesn't look like the same rule. What I think is meant is "a wide bus is split so each request stays small".
- **4.4, minor.** The HBM2 design study gives "a little under four" pJ/bit; our HBM3E figure is "about seven". So the
  newer memory costs nearly twice as much per bit? No reason given (different scope? includes the processor end and
  regulators?). One clause would settle it.
- **5.1, minor.** Latency appears for the first time here (115 ns vs 200+ ns) after 25 minutes about bandwidth. I had
  no frame for whether 100 ns extra matters, or what the other families' latencies are (4.4 only says HBM rows don't
  open sooner). Also the on-screen "DDR5-6400 with 50 % writes: up to a fifth less" is never connected aloud to "it
  never stops to turn around"; I only connected it on a second read.
- **6.1, minor.** The rack's LPDDR belongs to the CPUs; how do the GPUs reach it, and at what bandwidth? "Conversations
  can move to the LPDDR" made me wonder whether 14 TB/s is actually what the GPUs see.
- **6.2, nit.** The DDR6 card appears on screen ("96 data wires, terminated to ground") but is never spoken. "Terminated
  to ground" is a nice echo of LPDDR in 3.4 and deserves one sentence, or drop it.
- **Throughout, nit.** On-screen terms never explained: "fast bin / slow bin" (1.2), "STREAM" (2.6), "TDP" (4.4),
  "E3.S" (5.1), "CUDIMM / CSODIMM" (2.3). Not blocking; each one makes me feel I'm missing something.

## Terms used before being explained

| Term | First used | Explained |
|---|---|---|
| channel | 1.3 ("thirty-two wires" one line before the definition) | 1.3, then changes meaning in 2.1, sub-channel in 2.5 |
| cache line | 1.3 | never |
| token | 0.2 | never |
| MT/s (spoken as bare "sixty-four hundred") | 2.2 narration | on screen only, in 1.2 |
| error correction / check bits | 2.1 ("sixteen for error checking") | 2.5 (acceptable; 2.1 says enough) |
| vias through silicon | 4.1 | defined in 2.7 as TSV; fine, but 4.1 should reuse "TSVs" |
| logic process | 4.6 | never (fine for an EE) |
| SPHBM4 | 4.6 | name never expanded |

## Jumps in logic

- Array pace "did not change", yet graphics memory's array is 2.5× faster (1.3). (Top 5, #2.)
- HBM "slow wires" vs HBM pins 1.5× DDR5's (4.1–4.3). (Top 5, #3.)
- "Most DDR5 energy is the wire" vs "closeness saves only the last hop" (3.4, 4.4). (Top 5, #4.)
- Same cell, three times the inside energy (3.4). (Top 5, #5.)
- Bandwidth per core "fell" while the chart rises at the end (2.6).
- Rows don't get faster, stated but not explained (1.2).

## What I would conclude: 5 takeaways I'd tell a colleague

1. **All DRAM is the same cell.** DDR, LPDDR, GDDR and HBM all use a one-transistor, one-capacitor cell, and a row
   opens in roughly 14–18 ns in all of them. What differs is the interface: bandwidth = data wires × Gb/s per wire ÷ 8.
   An HBM stack sends out about 200× what one DDR5 chip does because it has 128× the wires.
2. **DDR DIMMs trade speed for capacity and serviceability.** Many chips and slots share one long bus; every load
   reflects, so more modules per channel means a lower speed (e.g. 6,400 MT/s at one module, 5,200 at two). Buffers
   fix it piece by piece: RCD for commands, LRDIMM for data, and MRDIMM, which multiplexes two ranks to double the
   channel rate (~100 GB/s per module, but only one module per channel).
3. **GDDR and LPDDR give each wire one chip.** GDDR spends that on speed (28 Gb/s per pin with PAM3; ~1.8 TB/s on a
   512-bit card) and is capped in capacity (~96 GB). LPDDR spends it on energy (0.5 V I/O, ground-terminated, idle I/O
   off: roughly a third of a DDR5 server module's pJ/bit) and was soldered until CAMM2/SOCAMM2 modules.
4. **HBM puts a thousand-plus short wires on silicon next to the processor.** TB/s per stack and hundreds of GB per
   package, but not lower energy per bit than LPDDR and no faster rows; it costs ~3× the wafer per GB, stacking yield,
   package height and edge space, and can't be replaced. HBM is forecast to use ~a fifth of DRAM wafers for under a
   tenth of the bits.
5. **For LLM decoding, tokens/s ≤ bandwidth ÷ model size.** A 70 GB model: ~9 tok/s on a 12-channel DDR5 server,
   ~8 on a top laptop, ~25 on a 96 GB workstation card, ~113 on an 8-stack HBM accelerator. Big systems use several
   tiers at once (SRAM, HBM, LPDDR, flash), and CXL puts idle capacity behind a serial link at roughly double the
   latency.

## What felt like a list

- **2.3–2.4**: RCD, RDIMM, CKD, CUDIMM, CSODIMM, LRDIMM in about 90 seconds. The mechanism is clear, but the names
  pile up, and LRDIMM ends with a modest gain (2,133 → 2,400) and "servers stopped needing it", so it feels like a
  required stop rather than a step in the story — saved only by "it comes back".
- **3.6**: CAMM2, LPCAMM2, SOCAMM2, LPDDR6 metadata, server ECC set-aside, in five sentences.
- **4.5**: width, height, heat, yield, density, wafer: an explicit five-item list. It works because each has a number,
  but it is a list.
- **4.1**: Wide I/O 2011, HBM 2013, Wide I/O 2 2014 — a dated history.
- **6.2** recap of five buys/pays: intended as a list, and it works as a summary.

## What was boring

- **4.1** (history of Wide I/O) — the only scene where nothing is explained; the 40 % TSV cost is the one useful fact.
- **2.4** (LRDIMM), for the reason above.
- **1.1** second half: the 8 % vs 11 % simulation and the per-bank refresh line go nowhere in the story.
- Act 2 as a whole (7+ minutes) is the longest act and the one where a non-memory viewer's attention would sag around
  2.3–2.5; Acts 3 and 4 are more lively.

Not boring: 2.2 (eye closing), 2.6 (MRDIMM), 3.2 (PAM3 — as an EE I enjoyed it), 3.5 (laptop ≈ server socket), 5.2
(a rack of SRAM chips holding less than one accelerator), 6.1 (two tanks, different pipes).

## What I wanted to know and was not told

- Why row opening hasn't sped up in decades (the physical reason).
- Price per GB in dollars for each family. The video gives wafer ratios (1.7×, 3×) but never $/GB, and cost is half
  of the "tradeoff" I came for.
- Latency of each family side by side (HBM vs GDDR vs DDR vs LPDDR), and whether it matters for the job at all.
- Why GDDR7 needs 1.7× the wafer per GB, and why an HBM die has half the density (the inside differs after all?).
- Bandwidth per mm of processor edge for each family; the beachfront argument in 4.4/4.5 would be decisive with it.
- Why not ring a GPU with LPDDR or GDDR in clamshell instead of HBM, in numbers (partly answered: 1.8 TB/s, 96 GB).
- How the GPUs in the rack reach the CPUs' LPDDR, and at what bandwidth.
- When many users are batched, at what point the job stops being bandwidth-bound (0.2 opens this; only 5.3 touches it).
- What DDR6 changes (shown on screen, never discussed).
