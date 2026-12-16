# Review round 3: narrative and pacing

Reviewer: fresh narrative-and-pacing reviewer (round 3). Input: `docs/reviews/r3_viewer_copy.md` (draft 3, no source
markers), `docs/story.md` §3–4 for the intended structure, `video/tts.py` for how cues become audio. No earlier
review files read. The script was not edited.

Severity: **blocking** (breaks the story), **major** (a viewer would get lost, or the story loses force where it
matters), **minor** (wording, small clarity), **nit**.

## Verdict in brief

The thread holds from first line to last. "Same cell, different wires" is stated in 0.1, proved in Act 1 (1.2 ends
"Same kind of cell, and rows that open at about the same speed"), and every later act is one rung of the ladder.
Each act ends with a pull into the next. The 3→4 pull ("a board can carry only so many wires") and the 4→5 pull
("to the far end of a serial link") are the best in the script. Almost every memory type enters as an answer and
leaves with a cost. Three set-ups pay off well: "Remember this buffer; it comes back" (2.4 → 2.6), the
compute-in-memory die (1.4 → 5.3), and the batching remark in 0.2, which returns in 5.3 ("helps less when many users
share each read"). Timing per scene is on target. Nothing blocks.

The weaknesses sit where a documentary is judged hardest:
- The first 60 s open with an inventory and a definition before the hook, and they give no reason to care.
- The 200× payoff in 4.3 is worded so that it is hard to follow.
- The last 90 s bring in a new idea (the shared wafers) without landing it, and the line before the closing line
  overclaims.
- The wire card's spoken lines are the weakest lines in the script, and in 3.3 "on the card" collides with
  "graphics card".
- Act 2 sags for about 2.5 minutes (2.3–2.5) of module plumbing.

## Word counts and timing (my count)

I counted the narration lines of every scene: whitespace-separated words, one cue per non-empty line. My counts match
the script's table exactly (4,145 words, 267 cues). At the stated 128 wpm, which includes the `tts.py` pauses
(0.6 s lead, 0.35 s between cues, 1.2 s tail; about 2.3 min of silence in total), the narration runs **32.4 min**
against the 32.3 min of scene targets. Note that `ops/prompts/script_review.md` still says ≈145 wpm. At 145 wpm the
same text would run 28.6 min. I used the 128 wpm the brief gives, because it was measured with this `tts.py`.

| Scene | Target | Words | Cues | At 128 wpm | Δ | Acronym/number load* |
|---|---|---|---|---|---|---|
| 0.1 | 0:55 | 122 | 8 | 0:57 | +4 % | +3 % |
| 0.2 | 1:15 | 159 | 13 | 1:15 | −1 % | +1 % |
| 1.1 | 1:00 | 128 | 10 | 1:00 | 0 % | +6 % |
| 1.2 | 1:00 | 131 | 8 | 1:01 | +2 % | +7 % |
| 1.3 | 1:15 | 164 | 10 | 1:17 | +2 % | +7 % |
| 1.4 | 1:00 | 129 | 7 | 1:00 | +1 % | +1 % |
| 2.1 | 0:55 | 122 | 8 | 0:57 | +4 % | +5 % |
| 2.2 | 1:15 | 165 | 13 | 1:17 | +3 % | +4 % |
| 2.3 | 0:55 | 115 | 8 | 0:54 | −2 % | +9 % |
| 2.4 | 0:40 | 83 | 5 | 0:39 | −2 % | +10 % |
| 2.5 | 0:55 | 120 | 8 | 0:56 | +3 % | +11 % |
| 2.6 | 1:25 | 181 | 12 | 1:25 | 0 % | +3 % |
| 2.7 | 1:10 | 145 | 9 | 1:08 | −3 % | +7 % |
| 3.1 | 1:00 | 128 | 9 | 1:00 | 0 % | +8 % |
| 3.2 | 1:05 | 140 | 8 | 1:06 | +1 % | **+16 %** |
| 3.3 | 1:00 | 129 | 9 | 1:00 | +1 % | +4 % (plus a 5-word hyphenated number) |
| 3.4 | 1:20 | 168 | 9 | 1:19 | −2 % | **+15 %** |
| 3.5 | 0:45 | 95 | 5 | 0:45 | −1 % | +4 % |
| 3.6 | 1:00 | 125 | 8 | 0:59 | −2 % | **+22 %** |
| 4.1 | 0:45 | 97 | 6 | 0:45 | +1 % | +7 % |
| 4.2 | 1:00 | 123 | 6 | 0:58 | −4 % | +11 % |
| 4.3 | 1:30 | 194 | 13 | 1:31 | +1 % | +5 % (11 hyphenated numbers) |
| 4.4 | 1:30 | 191 | 11 | 1:30 | −1 % | +12 % |
| 4.5 | 1:00 | 127 | 8 | 1:00 | −1 % | +7 % |
| 4.6 | 0:55 | 114 | 6 | 0:53 | −3 % | +7 % |
| 5.1 | 1:25 | 186 | 12 | 1:27 | +3 % | +8 % |
| 5.2 | 0:45 | 94 | 6 | 0:44 | −2 % | +6 % |
| 5.3 | 1:00 | 130 | 8 | 1:01 | +2 % | +1 % |
| 6.1 | 1:05 | 142 | 9 | 1:07 | +2 % | **+18 %** |
| 6.2 | 1:35 | 198 | 15 | 1:33 | −2 % | +12 % |
| **Total** | **32:20** | **4,145** | **267** | **32:23** | **0 %** | **+8 %** |

\* My estimate of extra spoken words when acronyms are spoken letter by letter and years are read out (DDR5 = "D D
R five", LPDDR5X = 7, HBM3E = 5, a year = 2), relative to the word count. The 128 wpm rate was measured on earlier
narration whose acronym density I do not know. Whatever that density was, the scenes in bold carry about twice the
average load. They are the likeliest to run 5–10 s over their targets: 3.2, 3.4, 3.6, 6.1, and 6.2 to a lesser
degree. Hyphenated spoken numbers ("five-hundred-and-twelve-bit", "thirty-two-gigabyte") count as one word but are
spoken as up to five. 4.3 has eleven of them.

By act: 0 = 2.2 min, 1 = 4.3, 2 = 7.3, 3 = 6.1, 4 = 6.6, 5 = 3.2, 6 = 2.7. Act 2 is 22 % of the running time, the
longest act, ahead of HBM. That is defensible, because it carries most of the mechanisms, but it is where the energy
dips (see M8). The total of about 32.4 min, possibly 33–34 min after the acronym effect and visual holds, is
"about 30 minutes" only at a stretch. The cuts proposed below save about 70 words, about 35 s, while the fixes add a
little back.

## Energy curve (as a viewer would feel it)

High at 0.2 (the job) → Act 1 medium-high (the row that does not get faster is the first real surprise) → 2.1
medium → **2.2 high** (eye closing, measured millivolts) → **2.3–2.5 low** (RCD, CKD, LRDIMM, sub-channels, two
levels of ECC: about 2.5 min of module plumbing with no running stake) → **2.6 high** (the buffer returns) → 2.7
medium (bookkeeping: 3DS, card, yardstick) → **3.1 high** → 3.2 medium (signal theory) → **3.3 high** (fits /
doesn't fit) → 3.4 medium-high → **3.5 high** (a laptop nearly matches the server socket) → 3.6 low-medium (five
product names) → 4.1 medium (history, ends on a dead end) → 4.2 medium → **4.3 high** (payoff of the opening) →
**4.4 high** (the energy surprise) → 4.5 medium (a deliberate list) → 4.6 medium with a strong exit → Act 5 medium
(three alternatives in a row, the most "tour"-like act) → **6.1 high** (two tanks) → 6.2 high but crowded.

## Recurring devices: do they earn their place?

- **The job / measuring stick (tokens per second): yes, clearly.** 9 → 25 → 8 → 113 is the best way the script makes
  GB/s felt, and "a laptop reaches nearly the whole server socket's nine" is a real surprise. Missed opportunity: the
  MRDIMM socket (23) and the 96 GB GDDR7 card (25) are nearly level, and the script never says so (m6). The stick
  does not return in Act 5. That is acceptable, because 6.2 bridges it ("If a model fills the memory, that time is
  also the floor under every token").
- **The wire card: yes on screen, mostly no in speech.** It collects the families for the 6.2 map, which justifies it
  visually. Its three spoken lines (3.3, 3.6, 4.3, all "On the card: …") repeat numbers already said in the same act
  (112 GB/s in 3.1 and 3.3; "about a terabyte per second" in 0.1 and 4.3). They compare different attach units
  (module, chip, stack) without saying so, and in 3.3 they collide with "graphics card" (M3). Recommendation: say
  "wire card" every time, and make each spoken line a verdict relative to the DDR5 module reference, not a list of
  numbers. The screen carries the numbers.
- **The ladder: yes.** It is named only three times (1.4, 5.1, 6.1). It works because each act opener restates its
  rung ("Now remove the sharing", "There is a third way"). No change.
- **Seconds to read the whole memory: earns its place only in 6.2,** and only because the map's diagonals need it.
  It arrives in the last three minutes as a new quantity, next to the related "time to read the model once" from 0.2.
  The script handles the distinction correctly. Keep the set-up in 6.2 as short as it is now, or shorter (M6).
- **The narrowing rule ("watch for that rule"):** a good device. Its set-up is asserted rather than derived (M2),
  and 2.5 does not name it when it pays off (n4).
- **"The price …" refrain:** "price" appears in 9 narration lines (2.4, 2.6, 2.7, 3.2, 3.3, 3.4, 3.5, 4.5, 5.1),
  plus "In exchange" twice. It is a good refrain for the family-level costs. In 3.2 and 3.5 it starts to sound like a
  template (m12).

---------------------------------------------------------------------------------------------------------------------

## Findings

### Blocking

None.

### Major

**M1. 0.1, the first 60 s: the hook comes fourth and there is no stake.**
Lines 1–2 ("Here are four memory packages: …", "Each holds one or more dies: thin pieces of silicon cut from a
wafer.") are an inventory and a definition. The hook ("Yet one package sends out about two hundred times …") arrives
at about 20 s. Nothing in the first minute says why a viewer should care: server cost, battery life and AI speed all
arrive later (0.2, 2.1, 3.4). For a 32-minute video, the first 20 seconds are the retention decision.
*Fix:* lead with the 200× hook, fold the die definition into the cell line, and add one line of stakes:
> One of these four memory packages sends out about two hundred times as many bytes per second as another.
> They come from a server module, a phone, a graphics card and an AI accelerator.
> Open them, and each holds one or more dies: thin pieces of silicon cut from a wafer.
> Yet inside every die is the same kind of cell: one transistor and one tiny capacitor.
> One DDR5 chip, with eight data wires, delivers about six and a half gigabytes per second.
> One stack of high bandwidth memory, up to a dozen dies, can deliver about twelve hundred.
> The difference is not in the cells but in the wires that bring the bits out.
> Those wires decide what a server costs, how long a phone runs and how fast an AI model answers.
> And each choice of wire buys something by giving something else up.

This adds about 15 words. Every part of the stake line is shown later in the video: 2.1 (server cost), 3.4 (energy),
0.2 and the job counters (AI speed). If accuracy objects to "how long a phone runs", which is not measured in the
script, use "how much power a phone spends on memory". The opening on-screen order (four packages, then the bars)
can stay. Only the speech order changes.

**M2. 1.3: the narrowing rule is asserted, not derived, and the scene's button comes before its last line.**
"A channel is one set of command wires and the data wires they control. / So as bursts grow longer, channels get
narrower: watch for that rule." The "So" does not follow from the definition of a channel. It follows from the fixed
atom, and the script never says "the atom is fixed, so wires × beats is fixed". Then "A DDR5 chip also has
thirty-two banks that take turns, so the pins never wait." comes after "watch for that rule", so the scene ends on a
side fact. This rule pays off twice, in 2.5 and in 4.3 ("the narrowing rule again"), so its set-up must be clear.
*Fix:* move the banks line up, define the channel before the atom, and end on the derived rule:
> … Graphics memory does it about every nanosecond, with faster circuits around the array.
> And a DDR5 chip has thirty-two banks that take turns, so the pins never wait.
> A channel is one set of command wires and the data wires they control.
> In DDR5, one burst on thirty-two wires makes sixty-four bytes, one cache line: the atom, the smallest amount a request returns.
> Other memories mostly use thirty-two bytes; bigger atoms would move bytes nobody asked for.
> The atom stays fixed, so when bursts grow longer, channels must get narrower: watch for that rule.

The word count is unchanged to +5.

**M3. 3.3 (and the device generally): "On the card" collides with "graphics card", and the card lines are list-like.**
3.3: "On our job, a thirty-two-gigabyte card cannot hold the model at all. / The largest workstation card can: … /
On the card: a hundred and twelve gigabytes per second and a few gigabytes per chip, soldered." A viewer hears "on
the card" right after two graphics cards and reads 112 GB/s as the card's bandwidth, which they just heard was about
1.8 TB/s. The other card lines (3.6, 4.3) repeat numbers and compare a module, a chip and a stack without saying so.
*Fix:* always say "wire card" (2.7: "Now keep score on a wire card, one per family."), say "graphics card" in the job
lines, and turn the spoken card lines into verdicts against the DDR5 module, whose row stays visible as the
reference:
- 3.3: "On the wire card: one chip, twice a server module's bandwidth, a few gigabytes, soldered for good."
- 3.6: "On the wire card: a module's worth of capacity again, replaceable only with this new connector."
- 4.3: "On the wire card: about twenty times a server module's bandwidth, tens of gigabytes per stack, bonded for good."

(112 ÷ 51.2 ≈ 2.2; 1.0–1.25 TB/s ÷ 51.2 ≈ 20–24. Accuracy should confirm the wording.)

**M4. 3.4: "LPDDR5X on a module" comes before LPDDR has a module, and the same scene says the wire is not for slots.**
"Our model gives LPDDR5X on a module about six and a half." Three lines later: "a wire specified for a short, clean
path to one package, not for long traces or slots." Then 3.6 opens "so LPDDR was soldered down. A flat module
changed that." A viewer who has followed the story stumbles: which module? Wasn't LPDDR soldered?
*Fix:* make the forward reference explicit and narrow the last line:
> Our model gives LPDDR5X about six and a half, even on a plug-in module of the kind we will meet shortly.
> …
> The price is reach and capacity: a wire specified for a short, clean path to one package, not for long traces or ordinary slots.

**M5. 4.3: the payoff of the opening hook is hard to follow.**
"One DDR5 chip has eight data wires; one stack has a thousand and twenty-four. / Each is at most one and a half times
as fast. / Even per die answering at a time, it is two hundred and fifty-six wires against eight: about fifty
times." The referent of "Each" is unclear: each stack wire, or each of the two parts? The script never says that
128 × 1.5 ≈ 200, which is the actual payoff. "Even per die answering at a time" does not parse when heard once.
This is the moment the 0.1 hook resolves, and it has to land cleanly.
*Fix:*
> Now the opening adds up.
> One DDR5 chip has eight data wires; one stack has a thousand and twenty-four: a hundred and twenty-eight times as many.
> Each of those wires is also up to one and a half times as fast: together, about two hundred times.
> And it is not just more dies: counted die for die, the stack still delivers about fifty times as much.

Optionally move the job line ("On our job, that accelerator reaches at most about a hundred and thirteen tokens per
second …") before "Now the opening adds up", so that the scene, and the HBM bandwidth story, ends on the callback to
the opening.

**M6. 6.2, the last 90 s: crowded, a new idea is left hanging, and the line before the close overclaims.**
The final scene (about 93 s, the whole of the last 90 s) has to set up the map and the diagonals (5 lines), recap
five trades (5 lines, the strongest writing in the script), bring in the wafer coupling (3 lines) and close
(2 lines). Three problems:
- "Every wafer that becomes HBM does not become DDR5 or LPDDR." leaves the viewer to draw the "so what" in the last
  20 s.
- The DDR6 card (on screen, item 6) is never spoken, so it appears during the recap with no reason given.
- "One of the four packages from the start sends out two hundred times as much as another only because it chose a
  different wire." takes 24 words to say what the final line says in ten. Its "only because" contradicts the script's
  own 4.3, where part of the 200× is rate and part is stacking.

*Fix (lines 11–15 of 6.2):*
> And all of them share one cell and the same wafers.
> HBM was forecast to take about a fifth of all DRAM wafers, for under a tenth of the bits.
> So the wire chosen for one machine takes bits away from every other.
> The next standards, like DDR6, are new moves on this same map.
> Two hundred times the bandwidth, from the same cell.
> The cell is the same; what you choose is the wire.

The word count is about the same. If DDR6 is not spoken, drop it from the screen.

**M7. 2.6: the spoken problem contradicts the chart that illustrates it.**
"In servers, bandwidth per core fell, in one maker's table, from about five gigabytes per second to about three."
The bars, grown one by one, read 5.3 → 3.2 → **4.8** → 3.2 → 4.0 / **6.4**. The viewer watches the line "fell"
while the bars rise twice and end at the highest value. This is the problem statement of Act 2's climax.
*Fix:* show only 2017–2024 at first (5.3, 3.2, 4.8, 3.2, each with its core count). Say:
> In servers, each generation added cores faster than memory bandwidth: in one maker's table, bandwidth per core kept sliding back to about three gigabytes per second.

Hold the 2026 bars (4.0 RDIMM, 6.4 MRDIMM) until after "twice a standard module", so the chart shows MRDIMM answering
the problem it opened.

**M8. Act 2, 2.3–2.5: about 2.5 minutes of plumbing with no running stake.**
After the measured eye in 2.2, the RCD, CKD, LRDIMM, sub-channel and two-level ECC scenes are each sound, but the
viewer loses sight of what each fix wins. The only number in 2.3 is "one load per module". 2.4's eye reopening
(56 → 84 mV) is in Detail only.
*Fix:* make the eye and rate dial from 2.2 a persistent corner element that each fix moves: RCD (command loads
collapse), LRDIMM (put "the eye reopened" into speech: "With three DDR4 modules per channel, the eye reopened, and it
ran at twenty-four hundred instead of twenty-one hundred, …"), and later MRDIMM (the dial jumps to 12,800). Act 2
then reads as one climb toward the 2.6 climax rather than a parts catalogue. For 2.5, see m4 for the missing exit.

### Minor

**m1. 1.1: two refresh lines that never pay off.** "With bigger dies and the longer refresh time expected for them,
about eleven. / Refreshing a little at a time wins part of it back." Refresh does not return in the story. These two
lines (22 words, about 10 s) are a dead-end branch. *Fix:* keep 8 % in speech and put 11 % and per-bank refresh on
screen only.

**m2. 1.3 → 3.3: an unclaimed callback.** "Graphics memory does it about every nanosecond, with faster circuits around the
array." This raises a question (why not do that everywhere?) that 3.3 answers without linking back. *Fix:* in 3.3,
"Speed also costs silicon: those faster circuits around the array take room, and a gigabyte of GDDR7 reportedly takes
about one point seven times the wafer of standard DRAM."

**m3. 2.1: the scene ends on an aside, and "two halves" spoils the 2.5 reveal.** "And in one large cloud, memory can
be half of what a server costs." is a stake, but as the last line it does not pull into 2.2. "in two halves" / "fill
one half" pre-empts "So DDR5 split the module's wires into two independent halves", the reveal of 2.5. *Fix:* move
the cost line up after "Its bargain is capacity you can add later." Define the rank without halves ("A rank is the
set of chips that answer a request together: twenty chips with four data wires each."). End with "That is how a
server reaches terabytes, all on the same wires, and every chip on a wire has a cost." Drop "two halves of 32 + 8"
from 2.1's screen.

**m4. 2.5 → 2.6: no exit.** 2.5 ends on on-die ECC. 2.6 starts on bandwidth per core. *Fix:* first line of 2.6:
"All this kept the module reliable; it did not keep it fast enough."

**m5. 3.2: "far slower than two levels would" overstates and is clumsy.** PAM3 runs at 2/3 of the NRZ symbol rate
(a third slower) and at 4/3 of PAM4's. "The price: fewer bits per symbol than PAM4, so it switches somewhat faster
than PAM4, though far slower than two levels would." *Fix:* "The price: for the same bits it switches a third faster
than PAM4, though still a third slower than two levels."

**m6. 3.3: the stick misses its best comparison.** The viewer heard "about twenty-three" for the newest MRDIMM socket
two minutes earlier. "at most about twenty-five tokens per second, nearly three times the server socket" invites
confusion and leaves out the interesting fact: on this job, a sixteen-channel MRDIMM socket roughly matches a 96 GB
graphics card, with far more capacity. *Fix:* "… at most about twenty-five tokens per second: nearly three times the
common server socket, and about level with the newest MRDIMM sockets."

**m7. 3.4: "Count energy the same way, in picojoules per bit, at about the same gigabytes per channel."** The
viewer will not get what "at about the same gigabytes per channel" means. Scope is what matters here. *Fix:*
"Count energy the same way for both: picojoules per bit delivered, including the module's chips and the processor's
end of the wire."

**m8. 3.6: reads as a list of product names** (CAMM2, LPCAMM2, SOCAMM2, LPDDR6, plus two ECC schemes in one
sentence), and the module's own cost is not named. *Fix:* split "Servers also need error correction: …" into the
capacity set-aside alone, and move the LPDDR6 in-burst point to the screen (it is already item 5). Name the
connector's price in the SOCAMM2 line: "For servers, SOCAMM2 runs up to nine point six gigabits per pin where the
board allows: about a hundred and fifty gigabytes per second per module."

**m9. 4.1: the scene ends on a dead end.** "Wide I/O 2 for phones followed in 2014 and found no volume market."
comes after HBM's success, so the scene ends flat. *Fix:* cut it (15 words; it stays on screen as item 4), or move it
directly after "It saw little use; …", so the scene ends on HBM.

**m10. 4.4: four provenance clauses in four lines** ("A published design study … by a GPU maker", "One HBM3E
accelerator reports …", "Our model, calibrated to that measurement, …", "Counted like the bars before, …"). This is
honest but tiring. *Fix:* merge lines 3–4: "One HBM3E accelerator reports about two hundred and fifty watts of memory
power in a read-heavy test, a third of its power limit; our model, calibrated to it, also puts most of the energy
inside the stack." Also, "and above it on the package" is ambiguous. Use "and more than LPDDR5X in the processor's
package".

**m11. 4.6 → 5.1: the strong exit is followed by a restart.** 4.6 ends "… memory moves off the processor's board, to
the far end of a serial link." 5.1 then opens "That is the whole ladder. / Now step past both ends, starting farther
out: when pins and slots run out, memory moves behind a serial link." This says the same thing twice. *Fix:* open
5.1 with "That is one step past the end of the ladder; the other end comes after." and go straight to "A DDR channel
needs over a hundred and sixty processor pins." (about −12 words).

**m12. The refrain "the price" is overused** (9 lines). *Fix:* keep it for the family-level costs (2.7, 3.3, 3.4,
4.5, 5.1) and vary the others. 3.2: "What it gives up: …". 3.5: "In exchange, capacity is fixed …". 2.4 already uses
"at a cost in …", which is fine.

**m13. TTS: lines are synthesized one at a time with no context (`tts.py`: one `openrouter_line` call per line), and
on the OpenRouter engine the `SAY` pronunciation map is not applied.**
- Elliptical fragment cues will be read cold and may get odd stress: "With three, under sixty.", "With two,
  fifty-two hundred.", "Together: about eighteen hundred gigabytes per second.", "Width: …", "Height: …".
- The model pronounces the product names unaided: SOCAMM2, LPCAMM2, CAMM2, 3DS, SPHBM4, MRDIMM, LRDIMM, GDDR6X,
  PAM3/PAM4, NRZ, "I/O".
- The ≥97 % verbatim check can fail on short lines when the transcript renders "3DS" or "PAM3" differently.

*Fix:* render 2.2, 3.2, 3.6, 4.5 and 4.6 first. Join the shortest fragments to their neighbours where the beat
allows (e.g. "With three, under sixty; running slower bought some back: at twenty-one hundred, about seventy."). Add
a pronunciation note for the module and standard names before the full TTS pass.

**m14. Length risk in the dense scenes.** The acronym-heavy scenes (3.2 +16 %, 3.4 +15 %, 3.6 +22 %, 6.1 +18 %,
6.2 +12 %, against an average of +8 %) are the likeliest to overrun by 5–10 s each, and scenes 4.3 (9 on-screen
items) and 6.2 (7 items) also need holds for their builds. *Fix:* time those five scenes from audio before the
storyboard locks. Bank the cuts in m1, m9, m11 and m10 (about 60 words, about 30 s) as headroom.

**m15. Three entries without a cost.** The CKD (2.3: "they add a driver for the clock alone"), 3DS stacks (2.7) and
the HBM4 logic base die (4.6) arrive as answers but leave without saying what they give up. The story rule asks for
a cost each time. *Fix:* one clause each, from whatever the fact sheet supports (for example "one more chip on the
module" for the CKD; for 3DS, the TSV cost that 4.1 already cites; for the base die, a logic wafer under every
stack).

**m16. 0.2: "Either way, bandwidth sets the pace: why not make the memory chip itself faster?"** "Either way"
follows a line about capacity setting the number of users, so the logic wobbles. *Fix:* "Either way, every byte
must come out of memory: so why not make the memory chip itself faster?"

### Nits

**n1.** "about" appears 57 times in 4,145 narration words (once every 73 words). Speech rounding needs some of them,
but where the line already says "nearly", "roughly" or "up to", or the screen carries the exact value, drop it.
**n2.** 5.2 "But it is large" has an unclear referent (the cell? the reading?). Use "But each bit takes far more
room".
**n3.** 0.1 "about a dozen dies" while the screen says "8–12 dies". "up to a dozen" matches better (already used in
the M1 rewrite).
**n4.** 2.5 "DDR5 then rebuilt the module around the atom." is the first payoff of the rule set up in 1.3. Name it:
"DDR5 then rebuilt the module around the atom: the narrowing rule at work."
**n5.** 2.7 "…and energy, which the next act measures." is a little meta, but it works as the Act 2 exit. It could
be "…and energy, as we will see when the wire gets short."

---------------------------------------------------------------------------------------------------------------------

## Proposed cuts and moves (net)

| Change | Words |
|---|---|
| m1: 1.1, two refresh lines to the screen | −22 |
| m9: 4.1, cut the Wide I/O 2 line | −15 |
| m11: 5.1, drop the restart | −12 |
| m10: 4.4, merge provenance lines | −10 |
| M3: three card lines as verdicts | about −5 |
| M1: hook-first opening with a stake line | +15 |
| M2, M5, M6, m3, m4, m6, m7: rewrites | about +15 |
| **Net** | **about −35 words (about −15 s), plus scope for holds in 4.3 and 6.2** |

## Counts by severity

- Blocking: 0
- Major: 8 (M1–M8)
- Minor: 16 (m1–m16)
- Nit: 5 (n1–n5)

## The three most important fixes

1. **M5 + M6: land the payoff and the ending.** Make the 200× arithmetic audible in 4.3 (128 × the wires × up to
   1.5 × the rate ≈ 200, and about 50× die for die). Rebuild the last six lines of 6.2 so the wafer point lands, DDR6
   is either spoken or removed, and the close is "Two hundred times the bandwidth, from the same cell. / The cell is
   the same; what you choose is the wire."
2. **M1: open on the hook and a stake.** "One of these four memory packages sends out about two hundred times as many
   bytes per second as another" comes first, and one line says why it matters.
3. **M3 + M2: make the recurring devices clean.** Say "wire card" and turn its lines into verdicts against the DDR5
   reference (removing the clash with "graphics card"), and derive the narrowing rule from the fixed atom in 1.3 so
   that its payoffs in 2.5 and 4.3 land.

The next two, for the top-5 list: **M7** (2.6's spoken "fell" against bars that rise; reveal the 2026 bars as the
answer) and **M4** (3.4's "LPDDR5X on a module" before LPDDR has a module).
