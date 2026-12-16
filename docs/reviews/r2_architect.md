# Round 2: memory-architect adversary review of script draft 2

Reviewer: fresh, independent (round-1 review files not read). Date 2026-12-15. Inputs: `docs/script.md` (draft 2),
`docs/fact_sheet.md`, `docs/sources/*.md`, `docs/studies/*.md`. Web search unavailable; where a finding rests on my own
recollection of a standard rather than on the source notes, it says so and names the public source that would settle it.

Verdict: no blocking finding. Five majors, each fixable in one or two sentences. The mechanisms an expert usually
catches wrong (RCD vs data buffer, MRDIMM ranks working simultaneously, POD vs ground termination, on-die vs module
ECC, clamshell, pseudo-channels, "close is not cheap", "close is not sooner") are right.

---------------------------------------------------------------------------------------------------------------------

## Major

### M1. 4.4: "nothing else puts terabytes per second beside one chip" contradicts scene 3.1
> "So HBM is not chosen for energy or for a quick first byte; it is chosen because nothing else puts terabytes per
> second beside one chip."

Scene 3.1 has just shown sixteen GDDR7 chips delivering "about eighteen hundred gigabytes per second" beside one
graphics processor. So something else does put terabytes per second beside one chip, and the script's summary reason
for HBM is false as worded. The real reason is missing from the act: GDDR gives each wire exactly one die, so 512 wires
cap at 96 GB (3.3); HBM puts 8 to 16 dies behind each set of wires and packs about a thousand wires into a few
millimetres of die edge. HBM is the only short-wire option that also stacks capacity behind the wire, and the only one
whose wire count per millimetre of processor edge lets eight stacks fit. The script has all the pieces (3.3 cap, 4.3
ranks, 4.5 beachfront) but never puts the two families side by side.

Fix (4.4, last line): "So HBM is not chosen for energy or for a quick first byte; it is chosen because nothing else
puts this much bandwidth and this much capacity beside one chip: eight terabytes per second and nearly three hundred
gigabytes, where graphics memory stopped at about two and ninety-six." [F112, F72, F81]
Optional on screen in 4.3: "GDDR: 1 die per wire. HBM: 8–16 dies per wire (ranks)".

### M2. 3.1, 3.2, 1.3 (screen): GDDR7 physical-layer numbers are derived, not sourced, and may not survive
> "five hundred and twelve wires" (3.1); "about nineteen billion symbols a second" (3.2); screen "GDDR7 4 channels ×
> (8 × 32) = 32 B each"; "NRZ 28 GBd, PAM3 28 ÷ 1.5 = 18.7 GBd, PAM4 14 GBd".

I checked S-GD-01 as quoted in `sources/gddr.md`: it supports PAM3, "three bits over two cycles", four channels, and
the 16–32 Gb densities. It does not give the pin list, the burst length in unit intervals, or the code table;
`gddr.md` itself lists these as a gap ("JESD239 text (login): ... burst length ... PAM3 code table") and the 8-bit
channel width is a derivation (32 ÷ 4), the 32n prefetch a search snippet.

My recollection (not verified here, and I would not call it settled) is that a GDDR7 channel is not 8 physical data
wires: each channel has 10 DQ plus one DQE pin, reusing the DBI/EDC positions of GDDR6, and a 256-bit burst is carried
on those 11 pins in 16 unit intervals (10 × 16 × 1.5 = 240 bits on DQ plus 16 on DQE). If that is right, three script
statements change: (a) "512 wires" is 512 logical data bits on about 700 physical data pins; (b) the "28 Gb/s per
pin" that NVIDIA multiplies by 512 bits is a logical-bit rate, and the symbol rate is 28 ÷ 2 = 14 GBd, not 18.7; (c)
"at the price of a symbol rate a third higher than PAM4's" is then wrong for GDDR7 as built, because the extra pins,
not extra symbols, pay for the taller eye. If my recollection is wrong, the script stands.

What would settle it (all public, no login): a GDDR7 vendor product brief or technical note with the ball-out or
signal list (look for "DQ[9:0]" and "DQE"); the ISSCC 2024 GDDR7 papers (pin rate against WCK frequency); a GDDR7
verification-IP or PHY page from Cadence, Synopsys or Rambus stating symbols per burst.

Until settled, use wording that survives either answer:
- 3.1: "sixteen of them: a bus five hundred and twelve bits wide, and about eighteen hundred gigabytes per second."
  Card row: "512 data bits × 28 Gb/s".
- 3.2: replace "at the price of a symbol rate a third higher than PAM4's: about nineteen billion symbols a second" with
  "Each decision gets half the swing instead of a third, at the price of fewer bits per symbol than PAM4." Drop the
  "18.7 GBd" clock from the screen or tag it "[model: if 28 Gb/s is a per-wire rate]".
- 1.3 screen: "GDDR7: 4 channels, 256 bits each = 32 B [JEDEC via press; press snippet]" without "8 × 32".

### M3. 1.2 / 1.3 / thesis: "an array of about the same speed" is true for rows, not for the column path, and the screen shows the counterexample
> 1.2: "Same kind of cell, and an array of about the same speed."
> 1.3: "DDR4-3200 fetched eight bits per pin and DDR5-6400 sixteen, so both arrays hand over a batch only every two and
> a half nanoseconds."
> 1.3 screen: "GDDR6: array cycle 1 ns → 16 Gb/s per pin (16n)".

The row timings (tRCD, tRC) are indeed the same across families. The column cadence is not: 2.5 ns for DDR4/DDR5 (5 ns
within a bank group), about 1 ns for GDDR6 by the script's own label, about 1.25 ns for an HBM3E pseudo-channel at
6.4 Gb/s (BL8). A viewer told "both arrays hand over a batch only every 2.5 ns" concludes 2.5 ns is a property of DRAM
arrays; then the screen says GDDR6 does it in 1 ns. That 2.5× is real engineering in the periphery (more and wider
data lines, faster column decode, more sense-amp strips), and it is exactly where the 1.7× wafer per GB of 3.3 and
the half density of 4.5 come from. Leaving it out makes the thesis look overstated to an expert and wastes a
connection the script could use.

Fix: 1.2 last line: "Same kind of cell, and rows that open at about the same speed." Thesis line: "in an array whose
rows open at about the same speed". 1.3, after the DDR sentence, replace nothing but add to the bank-group line or the
screen: "Graphics memory hands over a batch every nanosecond; it pays for that in circuits around the array, and so in
silicon." [S-GD-06; F150]. Then 3.3's "Speed also costs silicon" pays it off.

### M4. 4.4: the H200 figure is spoken as "the memory drew", and the four-fifths split is spoken as agreement
> "On today's HBM3E, our model built on a measurement agrees: about four-fifths of the energy is spent before a bit
> leaves the stack."
> "…the memory drew about two hundred and fifty watts, about a third of the chip's seven-hundred-watt power limit."

Three problems an expert will see. (1) The 248 W is the "GPU memory power" telemetry field; F114 and S04 caveat 6 both
say its scope is not stated and may include rails beyond the stacks. 248 W over six stacks is 41 W per stack, above the
only independent per-stack figure in the notes (up to 32 W projected per HBM3E stack, S-HBM-21), which is what one
would expect if the field includes more than the DRAM. (2) The bottom-up model failed validation against this number
(−21 %, S04), so the HBM3E bar is the measurement plus a modelled split; "our model ... agrees" presents a calibrated
quantity as independent confirmation of the HBM2 paper. (3) "Four-fifths before it leaves the stack" then inherits the
scope uncertainty: if the telemetry includes the PHY or regulator loss, the fraction moves.

Fix: "On one HBM3E accelerator, the memory power the chip reports during a read benchmark was about two hundred and
fifty watts, about a third of its seven-hundred-watt limit." and "Splitting that measurement the same way, our model
puts most of the energy inside the stack, as in the older design." Screen: "reported 'GPU memory power' (scope not
published) [paper, measured]"; "≈ 41 W per stack if all of it is the stacks [model]". "Most" survives a 20 % scope
error; "four-fifths" may not.

### M5. 0.1 and 4.3: the two-hundred-times hook compares one die with a stack of about a dozen and calls both "chips"
> "Here are four memory chips…" / "Yet one of these sends out about two hundred times as many bytes per second as
> another."

An HBM3E stack is 8 or 12 DRAM dies plus a base die; the DDR5 part is one die. An expert's first reaction, 20 seconds
in, is "that is thirteen dies against one". The point survives a fair statement: by the script's own 4.3 (four dies per
rank answer at a time) each active die drives about 256 wires against 8, so the per-die ratio is still about 50 and
still entirely wire count. But the script should say what the stack is before the expert has to.

Fix: 0.1 line 5: "One stack of high bandwidth memory, a dozen dies in one package, can deliver about twelve hundred."
4.3 payoff line: add on screen "per die answering: ≈ 256 wires against 8 [model]". Call the four objects "memory
packages" or "parts" in line 1; the screen already draws packages.

---------------------------------------------------------------------------------------------------------------------

## Minor

### m1. 4.2: the reason HBM's wire is cheap is that it has no termination at all; the script says "little drive and little equalisation"
> "A wire that short needs little drive and little equalisation, so HBM3 signals at only four tenths of a volt."

The script made termination a theme (2.2 absorbs echoes; 3.4 termination is where DDR5's current goes). The payoff is
here and is not taken: a millimetre-scale wire is shorter than the signal's edge, so it needs no termination resistor;
the driver only charges a small capacitance, and energy goes as C·V². `crosscut.md` already has "many slow,
unterminated lanes". Fix: "A wire that short needs no termination and no equalisation: the driver only charges a tiny
capacitance, so HBM3 can signal at four tenths of a volt." (Check the "no equalisation" half against S-HBM-02; if
unsure keep "little equalisation".)

### m2. 3.4 / 3.6: "a half-volt wire has little margin for a connector, so LPDDR was soldered down" overstates the causality
LPDDR was soldered because it was specified point to point for phones, with no module standard, and the SODIMM edge
connector adds stub and length that the unbuffered, DLL-less link was never specified for. CAMM2 did not add margin; it
removed the stub and shortened the path, which the script then says. Fix (3.6): "LPDDR was specified for a few
centimetres of wire to one package, with no connector in the path, so it was soldered down." Same softening for the
last line of 3.4: "The price is reach: this wire was specified for a short, clean path, not long traces or a slot."

### m3. 3.4: LPDDR's costs other than reach are not named
The screen of 1.2 shows LPDDR4X rows at 18 ns and bank cycle at 60 ns against 16 and 48, but 3.4 never says LPDDR pays
anything in the array or in wake-up. An expert expects at least one of: slower row timings as specified; time to
restart the clocks after the I/O "nearly switches off"; capacity per channel limited to what stacks in one package.
The third is the story's own currency. Fix: add to the last line of 3.4: "…and capacity: one package per channel, no
second rank on a second slot." (No new source needed: F83, F93.)

### m4. 2.6: on-die ECC is described as pure benefit; "invisible to the host" is not quite right
> screen: "on-die ECC: 128 data + 8 check bits, single-bit correction; invisible to the host"

Two expert points. (1) A single-error-correcting code that meets two bad bits can miscorrect and create a third; this
is one reason module-level ECC had to stay strong, and it links the two levels the script presents as independent.
F50's note already says it "cannot correct two bits in one word". (2) DDR5 exposes error-check-and-scrub counters
through mode registers, so "invisible" should be "not reported per read" (contrast with HBM3 in 4.3, which the script
says reports each one; that contrast is worth keeping accurate). Source to confirm: the ECS section of the DDR5
datasheet already cited as S-DDR-01. Fix on screen: "corrects one bit per 128 inside the die; not reported per read".

### m5. Row hammer never appears
The script says "smaller cells produce more single weak bits" (2.6) and cites a GDDR6 row-hammer paper for timings, but
never mentions disturbance, the reliability cost of density that every current standard spends commands on (DDR5
RFM/PRAC, S-DDR-05/06; HBM3 RFM and HBM4 DRFM, S-HBM-13/01; LPDDR6 PRAC, lpddr notes). One on-screen line in 1.1 or 2.6
is enough: "tightly packed rows disturb their neighbours; newer standards count row activations and refresh the
victims [JEDEC via press]". Scope choice, so minor, but an expert notices its absence in a video that covers refresh
and ECC.

### m6. 3.1 wire card: "GDDR7 value not public"
`gddr.md` has "Samsung GDDR7 'will operate on 1.2V', a 1.1 V version planned" [press via S-GD-05]. Only the JEDEC text
is unread. Fix: "I/O 1.35 V (GDDR6); 1.2 V (one maker's first GDDR7 parts) [press]".

### m7. 4.5: heat costs bandwidth through refresh; the link to 1.1 is unused
1.1 says refresh doubles above 85 °C and costs 8–11 % of bandwidth. 4.5 says the stack sits beside the hottest chip but
gives heat no consequence. `hbm.md` notes the connection but marks it unsourced for HBM. If an HBM-specific public
source can be found, add: "and a hot stack must refresh twice as often". If not, leave it out; do not assert it from
DDR5.

### m8. 4.6: the logic base die's cost is missing
Every other step in the script names what is given up. For HBM4's logic-process base die the notes have it: a foundry
base die opens the door to customer-specific stacks (S-HBM-20, S-HBM-09), so stacks stop being interchangeable between
buyers, and the memory maker depends on a foundry. One clause: "…is easier, at the price of a foundry step and stacks
that can be tailored to one customer."

### m9. 2.7: MRDIMM adds delay, like every buffer before it
2.3 and 2.5 both name delay as a price of buffering; 2.7's price list (chips, power, price, one per channel, both
ranks busy) omits it. If the notes have no figure, add "a little delay" without a number, as in 2.5.

### m10. 4.5: yield illustration leaves out what is actually scrapped
"One bad layer can scrap the stack" understates it: after the stack is bonded to the interposer, a bad stack can scrap
the processor and the other stacks with it (the script's own 4.3 says neither can be swapped). Dies and stacks are
tested before assembly for exactly this reason. Suggest: "one bad layer can scrap the stack, and once mounted, the
package with it".

### m11. 5.1 screen: turnaround figure
"DDR5-6400 with 50 % writes delivers up to a fifth less (82 % of peak) [sim]" comes from the tool that the project's own
validation found 15 % low on mixed traffic; S02 says to treat it as an upper bound. The label says "up to", which is
right; add "(upper bound)" next to "82 % of peak" so the exact number is not read as a measurement.

---------------------------------------------------------------------------------------------------------------------

## Nits

- n1. 1.3: "Phone ... memory use thirty-two bytes": LPDDR5/5X also has a 32-beat burst (64 B) and LPDDR6 a 24-beat
  one; "typically thirty-two" or leave to the screen.
- n2. 1.1 screen: "≈ 40,000 electrons" is the full-voltage charge; the signal the sense amplifier sees is relative to a
  half-level reference, about half that. Fine as spoken ("when freshly written").
- n3. 5.1: "about a hundred and fifteen nanoseconds for local DDR5" follows a script that said a row opens in 16 ns.
  Label on screen: "from the processor core and back, whole path [paper, measured]".
- n4. 2.2: "At the receiver, a resistor called termination" then "resistors of their own, on-die termination": in DDR
  both are on-die; "inside the receiving chip, a resistor called termination" avoids implying a board resistor.
- n5. 2.4: "at higher speed it fails first" has no row saying the clock is the first to fail; "is the first to need
  help" matches what the source (CKD standardised at 6,400 and above) supports.
- n6. 3.2: "On a circuit board ... the taller eye won" cites a GDDR6-era paper for a GDDR7 decision; the JEDEC release
  gives the SNR reason directly. Fine, but credit JEDEC first on screen.

---------------------------------------------------------------------------------------------------------------------

## What an expert would learn

- **The atom rule** (1.3 → 2.6 → 4.3): burst length × channel width is held at 32 or 64 bytes, which is why DDR5 split
  into sub-channels, GDDR went 1×32 → 2×16 → 4 channels, and HBM3 has pseudo-channels. Most specialists know their own
  family's instance and not that it is one rule.
- **The data buffer's two lives**: invented for capacity (LRDIMM), dropped, and brought back for bandwidth (MRDIMM),
  with measured eye margins per modules-per-channel (159 / 103 / 56 mV) that few people have seen as numbers.
- **HBM is not the low-energy memory**: about 7 pJ/bit at subsystem scope, close to LPDDR5X on a module, with most of
  it spent inside the stack; and being close does not shorten row timings.
- **Check-bit accounting**: DDR5's sub-channel split doubles module ECC overhead, and with on-die ECC a server module
  stores about a third more bits than data.
- **Seconds to read everything once** as one axis that orders every family (0.02 s to 80 s), and the wafer trade
  ratios (3× HBM, 1.7× GDDR7) set against a fifth of wafers for under a tenth of bits.

## Where it is weakest

1. GDDR7's physical layer: the least-sourced family, with the most confident arithmetic built on it (M2).
2. The HBM3E energy story rests on one telemetry field of unknown scope and a model that failed its own validation
   (M4); the HBM2 paper carries the claim better than the "agreement" does.
3. "Same array speed" is stated more broadly than the evidence (rows) supports (M3).
4. Why an accelerator takes HBM rather than a ring of GDDR is never said in one place (M1).
5. Reliability is told family by family but disturbance (row hammer) is absent (m5).

---------------------------------------------------------------------------------------------------------------------

## Counts

| Severity | Count |
|---|---|
| Blocking | 0 |
| Major | 5 |
| Minor | 11 |
| Nit | 6 |

## The three most important fixes

1. **M1**: rewrite the last line of 4.4 so it does not contradict 3.1, and state why HBM beats GDDR beside one chip
   (dies per wire and wires per millimetre of edge: 8 TB/s with 288 GB against 1.8 TB/s with 96 GB).
2. **M2**: settle the GDDR7 pin and symbol structure from a public vendor brief or the ISSCC papers; until then say
   "512 bits wide" and drop the 18.7 GBd figure and "a third higher than PAM4's".
3. **M3**: say "rows open at about the same speed" instead of "an array of about the same speed", and use the faster
   column path of graphics memory as the reason its silicon costs more.
