# Round 6: memory-architect adversary (script draft 6)

Reviewer: fresh, independent (no earlier review files read). Inputs: `docs/script.md` (draft 6), `docs/fact_sheet.md`
(rows checked: F11, F12, F22, F26, F58, F60, F62, F86, F88, F105, F113, F114, F118, F119, F130, F166, F169, F174,
F178, F181), `docs/studies/s04_energy.md`. No web lookups were made; items dated after mid-2026 (DDR6 preview, SPHBM4,
HBM4 shipping rates, 2026 server parts) were taken from the fact sheet and not checked independently.

## Overall

No blocking finding. The mechanisms an architect would test first are stated correctly: row time set by bitline
sensing and flat across families; prefetch and column cadence; non-target termination and DFE; RCD against data
buffer against MRDIMM multiplexing (ranks simultaneous, host link the only fast part); POD against ground
termination; clamshell (capacity, not bandwidth); HBM ranks taking turns on the same wires; unterminated low-swing
HBM I/O; CXL as a relocated controller. The framings the brief asks about are handled: "closer is better" is refuted
in 4.4 ("closeness saves the wire, not the work inside the memory"), HBM is not called low latency, "same cell" is
said as "same kind of cell", and the two-level word "channel" holds up against DDR5, clamshell GDDR, LPDDR packages
and HBM pseudo-channels.

One major finding (the SOCAMM2 verdict hides its wire count), and a set of minors, mostly places where a spoken
sentence claims slightly more than the model or the mechanism supports.

## Findings

### Major

**M1. 3.6, wire-card verdict: "On the wire card: three times a server module's bandwidth, with module-sized capacity,
and replaceable again."**
What is wrong: the 3× is per module, and the SOCAMM2 module has 128 data wires against the RDIMM's 64. In the
video's own currency (wires × rate) it is 2× the wires × 1.5× the rate. Per data wire SOCAMM2 delivers 1.2 GB/s, the
RDIMM 0.8, and the MRDIMM taught nine minutes earlier 1.6. The only spoken cost is "no second module can share the
wire".
Why it matters: this is the one verdict where a viewer leaves with a wrong ranking: "three times a DIMM, replaceable,
module-sized" reads as strictly better than every DDR5 module, and the obvious question (why does anyone still build
RDIMMs?) has no answer. The pin cost is the answer, and 3.5 already set it up ("every channel needs pins along the
processor's edge"). The 9.6 Gb/s is also conditional ("where platform signal integrity allows", screen only).
Fix (replace the verdict line, +5 words):
> "On the wire card: three times a server module's bandwidth, on twice the data wires, with module-sized capacity,
> and replaceable again."

If words are short, drop "again". On screen, add under item 3: "per data wire: SOCAMM2 1.2, RDIMM 0.8, MRDIMM 1.6
GB/s [model]".

### Minor

**m1. 3.4: "Most of the gap is the wire: DDR5's pins drive a higher voltage into termination, and its chips and the
RCD draw power busy or not."**
Two problems. (a) The colon files standby power under "the wire"; the detail line itself separates them (wire 51–54 %,
standby and RCD 32–33 %). (b) "Most" rests on 51–54 % of a model whose wire share has a band of 7.7–17.9 of 19.2–25.1
(40–71 %), with host PHY and RCD as estimates. An expert will accept "largest part", not "most".
Fix:
> "The largest part of the gap is the wire: DDR5's pins drive a higher voltage into termination."
> "Much of the rest is power its chips and the RCD draw busy or not."

(Two cues, +3 words; the second sets up the 10 %-load line that follows.)

**m2. 1.3: "Either way, the array hands over one batch every two and a half nanoseconds; its pace did not change."**
True for the chosen pair only. tCCD_S is 8 clocks in DDR5 at every grade: 3.33 ns at DDR5-4800 (slower than
DDR4-3200), 2.5 ns at 6400, 1.8 ns at 8800. The column path is a design parameter that has moved by almost 2× inside
DDR5; the next sentence (GDDR at 1 ns) says as much.
Fix: "Either way, the array hands over one batch about every two and a half nanoseconds; the pins doubled, its pace
did not." On screen add small: "DDR5-4800: 3.3 ns; DDR5-8800: 1.8 ns [model on vendor spec]".

**m3. 1.3 / 2.5: direction of causality for the DDR5 split.** 1.3 says faster pins caused 16 bits per read, and 2.5
says the 16-beat burst then forced the split. The public rationale runs at least as much the other way (two
independent half-width channels for concurrency and lighter command loading; BL16 chosen so one of them returns a
cache line). The "rule" is a fair teaching device; the spoken "so" in 1.3 states one direction as fact.
Fix (1.3): "DDR5's pins run twice as fast as DDR4's, and each read fetches sixteen bits per pin instead of eight."
Keep 2.5 as is; add to its Detail that the split also halves command loading and allows two requests in flight (the
second is already there).

**m4. 2.1: "Those ten, answering together, are a rank."** A rank on an x4 DDR5 RDIMM is 20 chips across both
half-channels (the Detail line says so). With the script's channel definition the sentence is defensible, but an
expert hears a wrong count.
Fix: "The chips that answer one command together are a rank: here, those ten."

**m5. 2.1: "Server modules use narrower chips, four data wires each".** Eight-wire RDIMMs are common, and the energy
comparison of 3.4 uses one as "a DDR5 server module".
Fix: "Large server modules use narrower chips, four data wires each".

**m6. 4.5: "Yield: dies are tested first, but one bad bond can scrap the stack".** HBM carries spare TSVs and repair
logic; 4.3 has just said the base die holds "test and repair logic". One failed via is routinely repaired; what scraps
a stack is a failure beyond the spares or a bad die found after bonding. As written the two scenes contradict.
Fix: "Yield: dies are tested first and spare vias cover single faults, but a bad bonding step can still scrap the
stack, and once mounted, the whole package with it." (+8 words; or keep the line and add on screen "spare TSVs repair
single faults [estimate]".)

**m7. 5.1: "Energy per bit rises too, around a hundred picojoules".** The reason is given honestly in the same
sentence, but picojoules per bit is the wrong yardstick for a tier defined as "bytes that wait": by construction it
has 4–7 GB behind each GB/s against 0.63 for the RDIMM. Per gigabyte held, the module is roughly 0.12–0.23 W/GB
against about 0.09 W/GB for the validated 128 GB RDIMM (11.4 W), a much smaller penalty. A viewer hears "five times
worse" for the job the tier is not meant to do.
Fix: keep the narration; add on screen beside item 6: "per GB held: ≈ 0.12–0.23 W (CXL module) against ≈ 0.09 W
(128 GB RDIMM) [model]". Verify the arithmetic against S04 before drawing.

**m8. 4.4: "Our model, calibrated to that, also puts most of it inside the stack."** The bottom-up HBM3E model failed
its validation (−21 %, S04) and the split is then laid over the measured total, whose scope is unpublished. "Also"
presents it as a second, independent confirmation of the HBM2 study; it is the HBM2 structure rescaled. The
conclusion is robust (the host PHY is 0.63 pJ/bit [vendor spec] of about 7), so only the word needs to change.
Fix: "Scaled to that measurement, the same split still puts most of it inside the stack."

**m9. 3.4 / 3.6: LPDDR's server costs beyond reach and capacity are silent.** An architect expects two: slower core
timings (the 1.2 chart shows LPDDR4X at 18 ns and 60 ns, unspoken) and weaker protection (sixteen-wire packages
cannot give whole-chip correction at one sixteenth overhead; DDR5 pays a quarter for it, as 2.5 says). The silent
strip in 3.6 shows the sixteenth without saying what it does not buy. This is a scope choice, so minor.
Fix (screen only, 3.6 item 5): add "no whole-chip correction at this overhead [estimate]". No narration change.

**m10. 6.2: "And all of these DRAMs share one cell and the same wafers."** Not the same wafers: the same fabs and
wafer starts. The dies differ (3.3: 1.7× wafer per GB; 4.5: 3×), which the script itself uses two lines later.
Fix: "And all of these DRAMs share one kind of cell and the same factories."

**m11. 1.2: "Same kind of cell, and rows that open at about the same speed."** The chart beside it spans 13.75 to
18 ns (tRCD) and 45 to 60 ns (tRC), about 30 %. "About the same" is fair against a 200× bandwidth spread, but the
low-power family is consistently the slow one and that is a design choice (lower-leakage periphery), not noise.
Fix (screen only): label the LPDDR4X bars "slower periphery, lower leakage [estimate]".

### Nit

**n1. 3.2: "GDDR7 ... chose three levels".** GDDR7 also keeps a two-level mode for low rates. Screen: "PAM3 (NRZ at
low rates)".

**n2. 4.5: "one maker's HBM3 die held about half the bits per area of a standard die of a different generation."**
Hard to parse by ear, and the hedge removes most of the content. Consider: "one maker's HBM3 die held about half the
bits per area of its standard die, though on a different process."

**n3. 2.2: "Resistors in every chip on the line ... absorb the pulse".** Target and non-target chips use different
values and the non-target ones do most of the damping; fine as spoken, the screen note (item 2) already separates
"idle chips" and "receiving chip".

**n4. 4.3: "Each runs at most about one and a half times as fast as a DDR5 pin".** Against DDR5-6400 only; the screen
label should say "DDR5-6400 pin" so the ratio is not read against 8,000 or MRDIMM host rates.

## What an expert would learn

- Row-open time is flat from DDR4 to HBM2 while pin rates span 30×, and the column cadence (2.5 ns DDR, 1 ns GDDR) is
  where families differ inside the die.
- The 114 ns local-DDR5 load latency contains only 32–48 ns of DRAM (5.1); most CXL latency discussions skip this.
- HBM's energy is spent mostly inside the stack, with a validated common-scope comparison against DDR5 and LPDDR5X,
  and capacity per GB/s shown beside each bar.
- The per-die reading of the 200× (40–50× while a rank answers, about 15× shared), and "height adds capacity, not
  bandwidth".
- The data buffer's two lives (LRDIMM for capacity, MRDIMM for bandwidth), and seconds-to-read-all as one axis for
  every tier.

## Where it is weakest

- **3.4** carries the most model-dependent statements in the densest scene; the headline pair (22 against 6.5) is
  validated, the spoken decomposition is not as firm as "most" implies (m1).
- **3.6** is the only scene whose verdict flatters its subject (M1) and whose real server costs stay on a silent
  strip (m9).
- **4.4** puts three energy figures of three scopes (design study, measurement of unknown scope, datasheet-maxima
  model) in under a minute; the screen footnotes are doing essential work and must stay readable.

## Counts

| Severity | Count |
|---|---|
| Blocking | 0 |
| Major | 1 |
| Minor | 11 |
| Nit | 4 |

## The 3 most important fixes

1. **3.6 (M1):** say the wire count in the SOCAMM2 verdict: "three times a server module's bandwidth, on twice the
   data wires".
2. **3.4 (m1):** split "Most of the gap is the wire: ... and its chips and the RCD draw power busy or not" into
   "The largest part of the gap is the wire ..." and "Much of the rest is power its chips and the RCD draw busy or
   not."
3. **4.5 (m6):** reconcile "one bad bond can scrap the stack" with the repair logic named in 4.3 (spare vias cover
   single faults).
