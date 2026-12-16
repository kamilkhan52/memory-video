# Review round 2: narrative and pacing

**Reviewer:** fresh narrative/pacing reviewer, 2026-12-15. **Input:** `docs/reviews/r2_viewer_copy.md` (draft 2, no
source markers), `docs/story.md` §3–4 (intended structure), `video/tts.py` (cue pauses). Earlier review files not read.

**Verdict.** The thread holds from first line to last: same cell, the array is the same speed, the exit is the choice,
and the ladder (shared → private → thousands of short wires → past both ends → all at once) gives every type a reason
to appear and a cost when it leaves. Act transitions are mostly strong ("a board can carry only so many wires" into HBM
is the best in the script). Timing is on target. What is weakest is the **ending** (squeezed to 2.1 min, it adds new
facts instead of paying off the system-level trade), the **seconds-to-read-all device** (it changes meaning between
0.2 and 6.2), and a few **overloaded scenes** where the strongest line is buried (1.4, 4.3, 3.6) plus an acronym-dense
stretch in Act 2.

**Counts:** Blocking 0 · Major 6 · Minor 14.

---------------------------------------------------------------------------------------------------------------------

## 1. Timing (my own count)

Method: narration lines only, whitespace-separated words (my totals match the draft's table exactly: 4,113 words, 236
cues). To check the 128 wpm budget I calibrated on the decode-chassis video, which used the same `tts.py` and voice:
24 scenes, 2,196 words, 1,033 s of audio → **128 wpm including pauses, 139 wpm of pure speech** (per-scene range
102–145 wpm incl. pauses). Pauses per scene here = 0.6 + 0.35 × (cues − 1) + 1.2 s. Because the spoken length of
acronyms (LPDDR5X = seven syllable-units, CSODIMM = four) is not in a word count, I also computed an
"acronym-weighted" estimate: acronyms expanded to spelled letters, normalised by the same expansion in the calibration
narration (1.116 there, 1.105 here, so overall the two match and the 128 wpm budget stands).

| Scene | Target | Words | Cues | Est. at 139 wpm + pauses | Acronym-weighted est. | vs target |
|---|---|---|---|---|---|---|
| 0.1 | 0:55 | 119 | 7 | 55 s | 51 s | −4 |
| 0.2 | 1:10 | 148 | 12 | 70 s | 63 s | −7 |
| 1.1 | 1:00 | 132 | 9 | 62 s | 60 s | 0 |
| 1.2 | 1:00 | 130 | 8 | 60 s | 60 s | 0 |
| 1.3 | 1:10 | 151 | 8 | 69 s | 71 s | +1 |
| 1.4 | 1:10 | 161 | 9 | 74 s | 67 s | −3 / +4 |
| 2.1 | 1:00 | 127 | 8 | 59 s | 56 s | −4 |
| 2.2 | 1:20 | 178 | 11 | 82 s | 79 s | ±2 |
| 2.3 | 0:40 | 91 | 6 | 43 s | 41 s | +2 |
| 2.4 | 0:30 | 56 | 3 | 27 s | 30 s | 0 |
| 2.5 | 0:35 | 82 | 5 | 39 s | 39 s | +4 |
| 2.6 | 1:10 | 147 | 8 | 68 s | 69 s | −1 |
| 2.7 | 1:20 | 179 | 10 | 82 s | 77 s | ±2 |
| 2.8 | 0:55 | 118 | 6 | 54 s | 54 s | −1 |
| 3.1 | 1:00 | 132 | 8 | 61 s | 63 s | +3 |
| 3.2 | 1:00 | 133 | 7 | 61 s | 63 s | +3 |
| 3.3 | 1:00 | 129 | 9 | 60 s | 60 s | 0 |
| 3.4 | 1:20 | 172 | 8 | 78 s | 83 s | +3 |
| 3.5 | 0:45 | 101 | 5 | 47 s | 45 s | +1 |
| 3.6 | 1:05 | 139 | 8 | 64 s | 71 s | **+6** |
| 4.1 | 0:45 | 94 | 5 | 44 s | 43 s | −2 |
| 4.2 | 0:50 | 117 | 6 | 54 s | 55 s | **+5** |
| 4.3 | 1:20 | 176 | 9 | 81 s | 82 s | +2 |
| 4.4 | 1:05 | 144 | 7 | 66 s | 65 s | +1 |
| 4.5 | 1:20 | 172 | 9 | 79 s | 81 s | +1 |
| 4.6 | 0:50 | 108 | 5 | 50 s | 48 s | −2 |
| 5.1 | 1:20 | 178 | 9 | 81 s | 79 s | ±1 |
| 5.2 | 0:40 | 86 | 5 | 40 s | 39 s | 0 |
| 5.3 | 1:05 | 138 | 9 | 64 s | 60 s | −5 |
| 6.1 | 1:05 | 141 | 9 | 65 s | 67 s | +2 |
| 6.2 | 1:00 | 134 | 8 | 62 s | 63 s | +3 |
| **Total** | **31:25** | **4,113** | **236** | **31.7 min** | **31.4 min** | |

**Reading.** No scene is more than ~6 s off its target; the whole is 31.4–32.1 min, inside "about 30 minutes". Timing
needs no cuts for its own sake. The acronym-heavy scenes (3.6, 3.4, 4.2, 1.3) will run a few seconds long; the
clean-prose scenes (0.2, 5.3) a few seconds short. The real pacing problem is *proportion*, not length: Acts 0–1 take
6.4 min before the first memory family (DDR) is named in earnest at about 6:25, while the ending got 2.1 min against the
3.0 min the story outline planned (Act 3 grew 5.0 → 6.2, Act 4 5.5 → 6.2). Several findings below move ~60–90 words
from Act 1 and Act 4 to Act 6 at roughly zero net length.

Long cue lines (≥ 27 words; 12–15 s each with no breath and one animation beat): 1.4 (28), 2.7 (27), 3.1 (29), 3.2
(28), 3.3 (27), **3.4 (33)**, 3.6 (27), 4.2 (27), 4.3 (30), 4.4 (30), 4.5 (30), 4.6 (28), **5.1 (31)**, 5.2 (27), 6.2
(31). See N2-17.

---------------------------------------------------------------------------------------------------------------------

## 2. Findings

### Major

**N2-01 (6.1, 6.2; device): "seconds to read it all once" changes meaning, and the closing claim about it is wrong as
said.** In 0.2 the device is *the model's* 70 GB ÷ bandwidth ("reading all seventy gigabytes once is the shortest time
a token can take"). In 6.2 the diagonals are *the memory's whole capacity* ÷ bandwidth, and the narration then says
"For our job, that time is the floor under every token." For a 288 GB accelerator holding a 70 GB model, the floor is
70 GB ÷ 8 TB/s, not 288 GB ÷ 8 TB/s; a careful viewer notices and the device loses its credibility at the moment it is
supposed to pay off. 6.1 also switches to the rate form ("read end to end about thirty times a second") while 0.2 and
6.2 use the time form.
*Fix:* one form throughout (time). 6.1: "The HBM can be read end to end in about three hundredths of a second; the
LPDDR in about a second." 6.2: replace the floor line with "Fill any of them with a model, and that time is the floor
under every token." Optionally, in 0.2, say once that the same division works for any memory: "capacity divided by
bandwidth: the time to read it all once."

**N2-02 (Act 6; ending): the last two minutes add facts instead of paying off the system-level trade.** 6.1 introduces
a rack, flash, and (on screen) HBF, SRAM decode accelerators and CXL in the cloud; 6.2 spends a line on the DDR6
preview. The viewer is never handed the whole trade in one breath, and the single strongest system-level fact in the
script, that all of these compete for the *same wafers*, is buried mid-Act 4 (4.5, last two lines). That fact is the
natural corollary of the title (same cell → same fabs) and is what the story outline (§3, point 3) reserved for the
ending.
*Fix:* (a) move the two wafer lines of 4.5 ("And it shares wafers … Every wafer that becomes HBM is one that does not
become DDR5 or LPDDR") into 6.2, after the map lines; 4.5 then ends cleanly on "about three times the wafer of
standard DRAM". (b) While the cards fly onto the map, a one-breath recap, e.g. "Shared wires bought capacity and paid
in speed and pins. One chip per wire bought speed and paid in capacity. A quiet wire bought energy and paid in reach.
Thousands of short wires bought bandwidth and paid in wafer and the freedom to replace a part. A serial link bought
capacity and paid in latency." (c) Cut or shorten the DDR6 line to make room (it is a preview item in the last 40 s,
the one place the script cannot afford a news footnote; "the next standards are more moves on this map" is enough,
with DDR6 on screen). Net cost about +60 words; fund it from N2-05, N2-06, N2-09, N2-10 (≈ −70). Act 6 grows to
about 2.6 min.

**N2-03 (4.6 → 5.1; transition): "memory leaves the package altogether" contradicts Acts 2–3.** DDR, GDDR and LPDDR
on modules are all already outside the processor package; the line implies memory has always been in the package.
It is the hinge into Act 5, so the slip is at a high-attention moment.
*Fix:* "take that idea all the way, and memory moves off the processor's board, to the far end of a serial link." (Or
"leaves the processor's neighbourhood altogether".)

**N2-04 (2.3–2.7; energy dip): the buffer arc is interrupted and the acronym load peaks.** Between minute 9 and minute
13 the viewer hears RCD, RDIMM, UDIMM, SODIMM, CKD, CUDIMM, CSODIMM, LRDIMM, ECC, MRDIMM in quick succession. The arc
the act is built on (RCD → "Remember this buffer; it comes back" → "The buffer returns") is clean, but 2.4 (PC clock
driver) breaks it as a 30 s side trip, and 2.6 then stacks three spoken ratios ("eight per thirty-two instead of per
sixty-four, a quarter instead of an eighth", "eight for every hundred and twenty-eight", "about a third more").
*Fix:* fold 2.4 into the end of 2.3 as one line ("PC modules have no RCD; from about sixty-four hundred they add a
driver for the clock alone, the CKD.") with "CUDIMM, CSODIMM" on screen only; in 2.6 drop the spoken "eight check bits
for every hundred and twenty-eight" (keep it on screen) and keep the two ratios that make the point ("a quarter more
chips instead of an eighth"; "about a third more bits than data"). Saves ≈ 25 words and one scene boundary in the
densest stretch.

**N2-05 (4.3): the payoff of the whole first half is buried.** "That is the answer to the opening …" is the moment the
200× from 0.1 is explained, followed by the stick's biggest jump (13× the server socket). In the draft it is cue 8 of 9
in the most crowded scene (base die, test and repair, on-die ECC with reporting, pseudo-channels, ranks in a stack,
height vs bandwidth, two products, payoff, job).
*Fix:* cut "Every HBM3 die also corrects its own errors and reports each one." (keep the badge on screen; ECC is
already established in 2.6 and returns as a bar segment in 4.4). Give the payoff a clean lead-in on its own cue ("Now
the opening adds up."), then the wire arithmetic, then the job. Optionally start a new scene at the payoff so the
storyboard can return the 0.1 bars with breathing room.

**N2-06 (1.4; device load at the end of Act 1): five devices in one scene, and one term never used again.** 1.4
defines channel, gives the bandwidth formula, shows the PIM die, builds the ladder, introduces the wire card *and* the
term "attach point", and is the longest scene of Act 1 (+8 % over its word budget). "Attach point" never recurs in the
narration; the card is spoken only once more (2.8) before 6.2, so introducing it here asks the viewer to hold an empty
frame for three minutes. The act then ends on a flat line ("Start with the longest, most shared wires.").
*Fix:* drop the card line from 1.4 and introduce the card where it is first filled (2.8: "Keep score on a card, one per
family: fifty gigabytes per second per module, hundreds of gigabytes, and replaceable."). Close 1.4 with a pull that
names the stakes: "Start with the longest, most shared wires: the ones in nearly every server and PC." Then use one
short spoken "On the card" line for GDDR (3.3), LPDDR (3.6) and HBM (4.3) so the device earns the final map; each can
replace a sentence that the screen already carries.

### Minor

**N2-07 (0.1; opening hook).** The first line ("Here are four memory chips …") is an inventory, not a question; the
hook (200×) arrives at ~10 s. Consider opening on the stakes the script already has: "One AI accelerator reads its
memory more than ten times as fast as a whole server socket. Here are four memory chips …" (13× is from 4.3). The
thesis by ~40 s is good; keep it.

**N2-08 (0.1/1.1; term): "DRAM" is never introduced.** It is used 11 times from 1.1 on. One clause in 1.1 gives it for
free and motivates refresh: "This is DRAM: dynamic, because the charge has to be renewed."

**N2-09 (1.1; trim).** Refresh is required by the brief but only pays off once more (5.2, "no refresh"). Merge the two
simulation sentences ("refreshing all banks at once cost our simulated DDR5 channel about eight percent of its bandwidth
with sixteen-gigabit dies, eleven with thirty-two: bigger dies take longer to refresh") and the scene keeps its
mechanism, its number and its one surprise in ~20 fewer words. The "why it grows" clause is currently missing.

**N2-10 (1.3; scene ending).** The scene ends on bank-group detail that never returns in narration. Shorten the last
line to "A DDR5 chip has thirty-two banks, in groups that take turns fastest." Fine to keep the bank-group term on
screen. The "watch for that rule" setup is excellent; it is paid off in 2.6 and 4.3; consider also paying it off aloud
once in Act 3 (GDDR7's four 8-bit channels, LPDDR's 16-bit channels are on screen only).

**N2-11 (1.2; surprise undersold).** Row-open time went from about 14 to about 16 ns: it got slightly *slower* while
the pins doubled. Say so ("and it even got slightly slower") — it is the sharpest version of the scene's claim.

**N2-12 (0.2; logic order).** "Measured machines … reach about eighty percent of it" follows the turned-around line, so
"it" reads as the time, not the ceiling; move it directly after the ceiling line. The KV cache / sharing pair implies a
cause it doesn't state: "Serve many at once and they share each read of the model; but each brings its own cache, so
more capacity means more users."

**N2-13 (3.2; wording).** "loss and circuit speed get harder as symbols get faster" does not parse by ear. "and at
faster symbols, both the wire's loss and the circuits' speed become harder to manage."

**N2-14 (3.4; unit).** First appearance of picojoules per bit, the unit of three later comparisons (4.4, 5.1), with no
gloss. One clause: "energy per bit, in picojoules". Also split the 33-word cue (see N2-17).

**N2-15 (3.6; crowded run into the act turn).** CAMM2, LPCAMM2, SOCAMM2, ECC set-aside and LPDDR6 metadata precede the
act-closing lines ("Shared wires bought capacity; private wires bought speed or thrift …"), which are strong and get
rushed. Compress the ECC and LPDDR6 lines into one ("Servers also need error correction: SOCAMM sets capacity aside for
it, and LPDDR6 makes room inside every burst.") with the 768/720 GB and 288/32-bit figures on screen. This scene runs
the longest over its target by the acronym-weighted estimate (+6 s).

**N2-16 (4.4; dangling reference).** "In that HBM2 model" points to a model that was only on screen in 4.2, never
spoken. "In a published model of HBM2, …".

**N2-17 (all; cue length).** Fifteen cues are 27–33 words (list in §1). Each is 12–15 s of one animation beat with no
breath, against the storyboard rule of something meaningful moving every 3–4 s, and the 0.35 s inter-cue gap is the
only place the voice rests. Split at the semicolons/colons already present (3.4 and 5.1 first). Splitting adds 0.35 s
per split; ten splits cost about 4 s in total.

**N2-18 (5.2; surprise unspoken).** "A rack of SRAM holds less than one GPU's HBM" is one of the story's listed expert
surprises, but it is on screen only. Replace the abstract last line ("SRAM buys speed and pays in area.") with it: "A
whole rack of two hundred and fifty-six SRAM-based chips holds less than one accelerator's HBM."

**N2-19 (refrain).** "The price is …" is already the script's de facto refrain (2.8, 3.3, 3.4, 3.5, 5.1; "the bill is
speed" in 2.2; "In exchange" in 2.3, 2.7). Make it deliberate: every family gets exactly one "The price is" line,
including HBM (4.5 has none; e.g. open 4.5 with "The price is in the stacking, and stacking is bounded on every
side."). This also feeds the recap in N2-02.

**N2-20 (production; `tts.py` pronunciation).** The SAY table in `video/tts.py` covers DDR5, HBM3E, HBM4, GDDR7, LPDDR,
CXL, SRAM, KV, but not DDR4, DDR, DRAM, HBM2, HBM3, SPHBM4, LPDDR5X, LPDDR6 (`\bLPDDR\b` does not match inside
"LPDDR5X"), GDDR, GDDR6X, PAM3/PAM4, NRZ, RCD, CKD, ECC, TSVs, 3DS, DIMM family names, CAMM2/LPCAMM2/SOCAMM2, I/O,
PCI. Hyphenated speed grades ("DDR4-3200", "DDR5-6400", "DDR4-2400") will be read with digits the voice must guess at,
while the rest of the script writes numbers as words; this is both a pronunciation and a verbatim-check risk and makes
timing less predictable. Write them out in the narration ("DDR5 at sixty-four hundred") or extend SAY before audio.

---------------------------------------------------------------------------------------------------------------------

## 3. The recurring devices

- **The job (measuring stick): earns its place.** Spoken in 0.2, 2.8, 3.3, 3.5, 4.3, 5.3 and implicitly 6.1; always
  "at most", always one user; the reference tick at 9 makes every later number comparable (3.5's "nearly the whole
  server socket" and 4.3's "thirteen times" are the best beats it produces). Correctly absent from CXL (idle bytes).
- **Seconds to read it all once: worth keeping, currently broken at the payoff** (N2-01). Fixed, it becomes the
  natural label for the final map's diagonals.
- **The ladder: works.** Built in 1.4, closed in 5.1 ("That is the whole ladder"), used in 6.1. HBM could be named as
  the third rung once in 4.1 ("the third rung: many slow wires").
- **The wire card: under-used aloud** (N2-06). It is the device the ending depends on, but the viewer hears it once
  (2.8) between its introduction and the map.

## 4. Act ends and transitions

| Into | Line | Assessment |
|---|---|---|
| Act 1 | "But why can't a memory chip run faster? The answer starts inside the cell." | Good pull. |
| Act 2 | "Start with the longest, most shared wires." | Flat (N2-06). |
| Act 3 | "…and energy, which the next act measures." / "Now remove the sharing." | Good; energy is measured in 3.4, mid-act, acceptable. |
| Act 4 | "Both still cross a circuit board, and a board can carry only so many wires." | Best transition in the script; protect it from the clutter before it (N2-15). |
| Act 5 | "…memory leaves the package altogether." / "That is the whole ladder." | Logic slip (N2-03); the 5.1 chapter marker is good. |
| Act 6 | "No single answer wins; the machines that matter most use them all at once." | Good pull. |
| End | "The cell is the same; what you choose is the wire." | Good closing line and bookend; the minute before it needs the recap and the wafer trade (N2-02). |

## 5. Suggested word moves (net ≈ 0)

| Change | Words |
|---|---|
| 1.1 merge sim sentences (N2-09) | −20 |
| 1.3 shorten bank-group line (N2-10) | −12 |
| 1.4 drop card line, stronger pull (N2-06) | −12 |
| 2.3/2.4 merge; 2.6 drop one spoken ratio (N2-04) | −25 |
| 3.6 compress ECC/LPDDR6 (N2-15) | −15 |
| 4.3 drop on-die ECC line (N2-05) | −11 |
| 4.5 move wafer lines to 6.2 (N2-02) | −40 |
| 6.2 add wafer lines, add recap, cut DDR6 line (N2-02) | +40 +55 −18 |
| Card lines in 3.3/3.6/4.3 replacing screen-duplicating sentences (N2-06) | ≈ 0 |
| **Net** | **≈ −58 → about 4,055 words, ≈ 31.7 min** |

## 6. Top five fixes

1. **N2-02** Rebuild the ending: wafer trade moved from 4.5 into 6.2, a one-breath "bought … paid in …" recap over the
   map, DDR6 line cut to a screen label.
2. **N2-01** Make "seconds to read it all once" one quantity in one form; fix "the floor under every token" in 6.2.
3. **N2-05** Clear 4.3 so the answer to the opening (and the 13× job reading) lands on its own beat.
4. **N2-04** Fold the PC clock-driver scene into 2.3 and cut one spoken ECC ratio in 2.6, to keep the buffer arc
   continuous through the acronym-dense middle of Act 2.
5. **N2-03 + N2-06** Fix the two weak hinges: "leaves the package altogether" (4.6 → 5.1) and the inert end of Act 1,
   moving the wire card's introduction to 2.8 where it is first filled.
