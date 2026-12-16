# Round 3: how the decisions and findings were applied (script draft 4, 2026-12-15)

Draft 4: 4,146 narration words, 267 cues, about 32.4 min at 128 wpm (target 4,000–4,150). Scene targets reset from the
word counts (32.2 min). Scenes 2.3–2.5: 282 words, against 318 in draft 3 (−11 %). New fact rows F173, F174; no row
retired. Conflicts section has a new "Round 3" block.

## Decisions (`r3_decisions.md`)

| Id | How it was applied |
|---|---|
| F1 | 3.1 now says "GDDR7 moves twenty-eight gigabits per second for every bit of bus width"; the screen labels read "per data bit of bus width" in 3.1 and 4.2; the 3.1 Claim reads "four times faster per bit". 3.2 now says "on each data line it switches a third faster than PAM4, though still a third slower than two levels would", with relative symbol rates 1, ⅔, ½ on screen and no absolute symbol rate (F68, F75). |
| F2 | 4.4 now says "That is a third of a DDR5 server module, and in LPDDR5X's range, not below it." The gauge carries "scope of the reported power not published". A screen line reads "HBM3E: a whole stack measured at a higher rate; HBM2: a design model" (F113, F114, Conflicts). |
| F3 | 1.2 has two new cues: the bitline as "a long wire with far more capacitance than the cell", and the sense amplifier waiting for a small swing, then amplifying and restoring it. The row time follows as their consequence: "That wire and that wait, not the pins, set the time to open a row". F15 is rewritten as [estimate] from the notes (beyond Mechanisms 3–4, ddr "Why latency did not improve"). No bitline number is used. It is not TV, because it rests on mechanism notes, not a snippet. No web fetch was needed. |
| F4 | In 4.3, "four dies answer together as a rank, each driving two hundred and fifty-six of the wires". The card row reads "2–4 dies per wire (one per rank answers; 8- to 16-high)". 4.4 now says "A dozen dies sit behind each thousand wires". The per-die figure is "forty to fifty times", and the screen shows ≈ 40–49× at 7.8–9.8 Gb/s. The public 256 GB/s per die is added to Conflicts (F111, F166, F169). |
| F5 | 4.3 now says the payoff as a product: "a hundred and twenty-eight times as many … Each of those wires runs about as fast as a DDR5 pin, at most one and a half times: together, about two hundred times. Counted die for die, the stack still delivers forty to fifty times as much." 4.1 opens "many short wires, wide rather than fast" (F4). |
| F6 | The channel is defined once in 1.3: "A channel is one set of command wires and the data wires they control", then "four eight-wire chips make a thirty-two-wire channel, called a sub-channel". 2.1 says "form one channel of two sub-channels", and 2.5 explains why the split exists. The Conventions section has a "Channel" entry (F23, F27, F30). |
| F7 | 1.3 now says "Its rows open no faster; only the path out of the array is faster, at a cost in silicon" (no source states the area cost, so this is [estimate], not linked to the 1.7× wafer ratio), and "so the pins need not wait for a row to open". The rule is now derived from the atom: "The atom stays fixed, so longer bursts need narrower channels" (F21, F24, F25). |
| F8 | 3.4 now says the DDR5 module spends "more than half of it … driving its wires". A new line, "Reading the cells costs about the same in both; much of the rest is power the chips draw while they wait", comes from the S04 split (new F174, with a 3.2 vs 2.8 pJ inset). The x4 bar was not narrated, so it is removed from the screen (detail line only). 4.4 now says "So closeness saves the wire, not the work inside the memory." |
| F9 | 3.6 now says "One server shows seven hundred and sixty-eight gigabytes raw, seven hundred and twenty usable: set aside, we infer, for error protection." The screen adds "reason not stated by the maker; likely check bits [estimate]" (F97). |
| F10 | 4.3 now says "on the same eight thousand wires". 8 TB/s is drawn for the 12-high case only until the B200 figure is re-quoted (F112 stays TV, but the speech no longer depends on it). |
| F11 | 0.1 opens on the 200× line (about 8 s in) and adds "Those wires set what a server costs, how much power a phone's memory draws, and how fast an AI model answers" (new F173). In 6.2 the wafer point lands ("So the wire chosen for one machine takes bits away from every other"), DDR6 gets one dated line ("Even DDR6, a preview in late 2026, borrows LPDDR's ground-terminated wires"), and the scene closes on the two lines the decision gives. The old line with "only because" is removed, so "only" is gone (F149, F155). |
| F12 | The card is always "the wire card" (introduced in 2.7 as "a wire card, one per family"). Its spoken lines are now verdicts against the DDR5 module: 3.3 "one chip, twice a server module's bandwidth…", 3.6 "module-sized capacity again…", 4.3 "twenty times a server module's bandwidth…". In 2.6 the 2017–2024 bars come first, and the 2026 bars appear after the MRDIMM line as the answer. 3.4 now says "on a plug-in module, as we will see". Scenes 2.3–2.5 are trimmed by 11 %. |
| F13 | 1.1 now says "where each refresh takes longer". 5.1 gives the local DDR5 reference ("about a hundred and fifteen nanoseconds") as its own cue before the CXL figure. 3.6 explains SOCAMM2's bandwidth: "a hundred and twenty-eight data wires at up to nine point six gigabits per second … three times a DDR5 server module", with 128 × 9.6 ÷ 8 = 153.6 on screen (F96). |
| F14 | `ops/prompts/script_review.md`: the timing reference now reads "~128 words per minute including the narration pauses". |

## Major findings

| Report, id | How applied, or why not |
|---|---|
| Accuracy M1 (PAM3 proportions) | Applied via F1 ("a third faster … a third slower"). |
| Accuracy M2 ("pins never wait") | Applied via F7: "the pins need not wait for a row to open". |
| Accuracy M3 (LPDDR set-aside reason) | Applied via F9: the numbers are spoken and the reason is marked as our inference. |
| Architect M1 (GDDR7 per pin) | Applied via F1. The unverified pin-list recollection is recorded in Conflicts (round 3). |
| Architect M2 (why rows did not get faster) | Applied via F3. |
| Architect M3 (HBM above LPDDR on package) | Applied via F2. The Claim line now reads "in the same range as LPDDR". A 4.5–7.1 range marker was not drawn; the HBM2-vs-HBM3E screen line and the Conflicts note cover the point. |
| Viewer #1 (two meanings of "channel") | Applied via F6. |
| Viewer #2 ("faster circuits" vs the title) | Applied via F7: rows open no faster; only the column path is faster, at a cost in silicon. |
| Viewer #3 (HBM wires slow or fast; where 256 comes from) | Applied via F5, F4: "wide rather than fast"; "about as fast as a DDR5 pin"; "four dies answer together … each driving two hundred and fifty-six". |
| Viewer #4 (does closeness save energy?) | Applied via F8: "driving its wires" (3.4) and "closeness saves the wire, not the work inside the memory" (4.4). |
| Viewer #5 (same cell, three times the inside energy; unexplained x4 bar) | Applied via F8: a cells-cost-the-same line (F174) and the x4 bar removed. |
| Narrative M1 (hook and stake first) | Applied via F11 (0.1 reordered; stake line F173). |
| Narrative M2 (rule asserted, not derived; button order) | Applied via F7. The banks line moved up, and the scene now ends on "The atom stays fixed, so longer bursts need narrower channels: watch for that rule." |
| Narrative M3 ("on the card" vs graphics card; list-like card lines) | Applied via F12; the job lines now say "graphics card". |
| Narrative M4 (LPDDR module before it exists) | Applied via F12: "on a plug-in module, as we will see". 3.4's last line is now "one package per channel, on a short, clean path", and the connector is 3.6's opening. |
| Narrative M5 (200× payoff hard to follow) | Applied via F5. The job line moved before "Now the opening adds up", so 4.3 ends on the payoff. |
| Narrative M6 (crowded close, DDR6 unspoken, "only") | Applied via F11. |
| Narrative M7 (2.6 "fell" vs rising bars) | Applied via F12 (bar order) and the new speech "each core's share kept sliding back to about three gigabytes per second". |
| Narrative M8 (Act 2 sag) | Partly applied: 2.3–2.5 are trimmed by 11 % (F12). On screen, the eye and the rate dial from 2.2 stay in a corner and move with each fix (RCD, LRDIMM eye 56 → 84 mV, MRDIMM 12,800). "The eye reopened" was cut from 2.4's speech for length; it stays on screen. |

## Minor findings and nits (summary)

Applied:
- Accuracy: m1 (memory die), m2 (refresh label and tag), m3 (fast-bin tag), m4 (no GDDR tRCD claim), m5 (GDDR7 brick
  without a byte count), m6 (LRDIMM cost [estimate]), m7 ("a little delay" removed), m8 (GDDR7 VDDQ tag), m9 (3.6
  opener without a causal claim), m10 ("Mobile chips"), m11 (F10), m12–m13 (F4), m14 (HBM card row "I/O drive 0.4 V
  (VDDQ 1.1 V)"), m15 ("three tenths of a picojoule"), m16 (bar labels by kind), m17 ("≥ 82 %"), m18 (CXL "DDR4- and
  DDR5-backed"), m19 (socket band at one module per channel, 2.5–5 s), m20 (no "only").
- Accuracy nits: all fifteen (n4: the column-path explanation is tagged [estimate] in F21; n5: "a chip has many").
- Architect: m2 (F4), m3 (no "only"), m4 ("different process nodes" on screen), m6 ("GDDR7: no public energy figure"
  on the energy chart), m7 (3DS: "Stacking has a price, which comes back later"), m8 ("with its own commands"), m9
  (heat → "hot cells must be refreshed more often").
- Architect nits: n1 ("narrow pseudo-channels"; command sharing in the detail line), n2, n3 (via narrative m7), n4
  ("almost like a private wire"), n5 ("lower-voltage transistors", as in the notes), n7 (one name for on-die
  termination).
- Viewer: 1.1 (F13), 1.2 (mechanism via F3; tRC range spoken), 2.5 ("holds so little of a word that…"), 2.6 (F12),
  3.4 (10 % chart "against full load"), 3.6 (F13; LPDDR6 moved to the screen), 4.3 (the rule as "a request still
  returns a thirty-two-byte atom"), 4.4 (HBM2 vs HBM3E screen line), 5.1 (F13), 6.2 (DDR6 spoken). Nits: token
  ("roughly a word"), "in turn" instead of "in a row", cache line defined, TSVs reused in 4.1, SPHBM4 glossed on
  screen, on-screen jargon glossed ("faster/slower speed bin", "STREAM (a standard bandwidth test)", "power limit",
  "drive-bay (E3.S)", "clock driver on desktop and laptop modules").
- Narrative: m3 (the cost line moved up in 2.1 and the scene now ends on a pull; "two halves" was replaced by
  sub-channels per F6), m4 ("Meanwhile" bridge), m5 (F1), m6 ("about level with the newest MRDIMM sockets"), m7, m8
  (LPDDR6 to the screen; the set-aside line on its own), m9 (Wide I/O 2 to the screen), m10 (provenance clauses
  merged), m11 (5.1 restart removed), m12 (3.2 "What it gives up", 3.5 "In exchange"), m15 (CKD "one chip"; 3DS cost),
  m16 ("every byte must come out of memory"). Nits: n2, n3 ("up to a dozen dies"), n1 (some "about"s dropped where
  the line was rewritten).

Not applied, with reason:
- Architect m5 (LPDDR idle: stops its clocks, pays a wake-up delay): the notes give no exit timing or wake-up cost, so
  this stays unsourced; the idle sentence is unchanged.
- Architect m10 and viewer (row hammer): out of scope (declined in rounds 2 and 3).
- Architect n6: nothing to change (both node names were already on screen).
- Viewer 0.1 ("the dozen dies are not the reason" clause): over the word budget; 4.3 resolves it with "Counted die for
  die …".
- Viewer 2.2 (spoken MT/s units; five mechanisms in six sentences): over the word budget; MT/s is defined on screen in
  1.2. Viewer 2.3 nit (why the clock first): not sourced beyond "the clock is the first to need help".
- Viewer 6.1 (how the GPUs reach the CPU's LPDDR, and at what bandwidth): no recorded source for the chip-to-chip link
  bandwidth; not added.
- Viewer wishes for $/GB and side-by-side latency: declined in the r3 decisions (storyboard phase; S06 price part).
- Narrative m1 (move 11 % and per-bank refresh to the screen): the 11 % line stays (decision F13 rewords it), and the
  per-bank line stays (round-1 D8). Refresh now pays off in 4.5 (architect m9).
- Narrative m2 (link GDDR's faster column circuits to the 1.7× wafer): declined per round-2 E7 and F7; there is no
  source for that cause.
- Narrative m13–m14 (TTS fragments, pronunciation, timing the dense scenes from audio): production work for Phase 5
  (E13). The script's word-count note names the five dense scenes to time first.
- Narrative m15 (a cost for the HBM4 logic base die): still no sourced cost statement (as in round 2).
- Narrative n4 ("the narrowing rule at work" in 2.5): cut for length after first being added. 2.5 opens "rebuilt the
  module around the atom", and 1.3's screen equation carries the rule.
