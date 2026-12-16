# Fact sheet

The sourced numbers the video uses, filled in as the script is written (Phase 4). Each row: the claim as
spoken/shown, the value, tag, source id (resolved in `docs/sources/<family>.md`), and the note on scope.

Rows F1–F155 serve `docs/script.md` draft 1 (2026-12-15). Source ids beginning S-ST are defined in the study
documents (`docs/studies/s0*.md`); S04 = energy model, S05 = measuring stick, S06 = map, S01 = array timings, S02 =
efficiency simulation. **TV** in the note = to verify before the final render (story §6 list or snippet-level source).

| # | Claim (as spoken) | Value on screen | Tag | Source | Scope / note |
|---|---|---|---|---|---|
| F1 | A DRAM cell is one transistor and one capacitor; the same kind of cell in every DRAM family | "1T1C" | [analyst estimate] | S-BX-122 | SemiAnalysis: "All modern DRAM uses a 1T1C cell". Wording "same kind of cell" per S01 verdict (arrays differ in page size, banks, refresh interval, density). |
| F2 | Around the cells, the same kind of array: rows and banks | rows of 1–2 KB; 8–32 banks per channel | [vendor spec; paper] | S01 table (S-DDR-01, S-DDR-03, S-LP-06, S-LP-07, S-GD-06, S-HBM-12, S-HBM-14) | Organisation only; no speed attached here because GDDR7 and HBM3E/HBM4 have no public timing table (S01 SOFTEN). |
| F3 | A DDR5 die delivers about 8 GB/s | "DDR5 die ≈ 8 GB/s"; check "x8 DDR5-6400 die = 6.4 GB/s" | [press]; check [model] | S-XC-18 (Micron talk at Hot Chips 2026 via Tom's Hardware); S-DDR-01 for the check | **TV** (story §6). If wrong, show 6.4 GB/s (x8 × 6.4 Gb/s ÷ 8) `[model]`; the hook survives. |
| F4 | One HBM3E die delivers about 256 GB/s | "HBM3E die 256 GB/s" | [press; analyst estimate] | S-XC-18, S-HBM-19 | **TV** (story §6). Per-die share of a stack: 4 dies per rank × 256 data lines (S-HBM-15, S-HBM-19). Ratio 256 ÷ 8 = 32 spoken as "about thirty times". |
| F5 | A 70-billion-parameter model at one byte per parameter is about 70 GB | "Llama 3.3 70B, 1 byte per parameter: 70.6 GB" | [model] | S-XC-35; S05 | Weights only; FP8 precision assumed. |
| F6 | Each token reads every weight once; tokens/s ≤ bandwidth ÷ 70 GB; reading 70 GB once is the shortest time per token | formula "tokens/s ≤ bandwidth ÷ bytes read per token" | [model] | S05 (`sims/s05_stick/stick.py`), S-XC-35 | Batch of one; compute, software and interconnect ignored; KV cache adds 320 KiB per token of context. A ceiling, never a prediction. |
| F7 | Measured speeds reach about 80 % of the ceiling | "about 80 % (median of the memory-bound runs; all 43 runs below the ceiling)" | [measured, community benchmark] | S-ST05-01 (llama.cpp discussion #4167, 2023; in `docs/studies/s05_stick.md`) | Apple M1–M4 machines, 7B model; memory-bound runs (F16, Q8_0) at 54–91 % of the ceiling, median 83 % F16 and 80 % Q8_0; ceiling above every measurement. |
| F8 | About 40,000 electrons when freshly written | "≈ 40,000 electrons; 6–7 fF" | [analyst estimate] | S-BX-122, S-BX-120 | 6–7 fF is the 2024 figure; < 10 fF in D1z/D1a (S-BX-120). |
| F9 | The charge leaks through the switch and the surrounding silicon | — | [estimate] | beyond Mechanisms 3 (S-BX-124, S-BX-123 for the retention spec) | Junction, gate-induced and sub-threshold leakage; mechanism, no number. |
| F10 | DDR5 rewrites every cell within 32 ms (about 30 times a second), spread over 8,192 refresh commands, one every 3.9 µs | "8,192 refresh commands within 32 ms, one every 3.9 µs (≤ 85 °C)" | [vendor spec]; 1 ÷ 32 ms ≈ 31 per s [model] | S-DDR-01, S-BX-123 | Halved (16 ms, 1.95 µs) above 85 °C. Spoken "about eight thousand", "about every four microseconds". |
| F11 | While a refresh runs, the banks it covers cannot answer | "tRFC 295 ns (16 Gb, all-bank)" if shown | [vendor spec] | S-DDR-02, S-DDR-04 | All-bank refresh blocks the die; same-bank refresh blocks one bank per group (not used). |
| F12 | Refresh took about 8 % of bandwidth with 16 Gb dies and about 11 % with 32 Gb dies; bigger dies lose more | "8 % (16 Gb), 11 % (32 Gb) [sim]; 295 ns ÷ 3.9 µs = 7.6 %, 410 ns ÷ 3.9 µs = 10.5 % [model]" | [sim]; [model] | S02 (Ramulator 2.1 @ 38c51d4, DDR5-6400AN, streaming reads, all-bank refresh); S-DDR-01, S-DDR-02 (295 ns); S-BX-125, S-DDR-49, S-ST04-08 (410 ns) | **TV for the 32 Gb half**: the 410 ns tRFC for 24/32 Gb rests on a search snippet of a Micron datasheet (S-BX-125/S-DDR-49) and the simulator preset; JESD79-5 (2020) lists 24/32 Gb as TBD (S-BX-123). The 16 Gb figure is datasheet-backed. |
| F13 | To read, the chip first opens (activates) the row | — | [vendor spec] | S-DDR-01 (command set) | Mechanism. |
| F14 | A row is about a kilobyte in a DDR5 chip | "row (page) 1 KB" | [vendor spec] | S-DDR-01 | x4/x8; x16 is 2 KB. |
| F15 | Opening a row connects each cell to its bitline; a sense amplifier detects, amplifies and writes back | — | [estimate] | beyond Mechanisms 3; crosscut Mechanisms 1 | Reading is destructive; restore is part of the row cycle. |
| F16 | A bank is one array with its own sense amplifiers; a chip has many | "DDR5: 32 banks" | [vendor spec] | S-DDR-01 | |
| F17 | Opening a row: about 14 ns in DDR4-3200, about 16 ns in DDR5-6400, while the pins doubled | "DDR4-3200 (22-22-22) 13.75 ns; DDR5-6400 (52-52-52) 16.0 ns" | [vendor spec] | S-DDR-03, S-DDR-01 | tRCD. DDR5 B bin; the faster AN bins are about 14.4–14.5 ns (S01), still not faster than DDR4. Name the bins on screen. |
| F18 | About 18 ns in LPDDR4X, about 16 ns in HBM2 | "LPDDR4X-4267 18 ns; HBM2 16 ns (12–16)" | [vendor spec]; [paper] | S-LP-07; S-HBM-12 (model parameters, also S-ST04-07); 12 ns lower whisker S-ST01-05 | LPDDR rows are about a third slower; sources give no reason, so none is spoken (S01). No GDDR7, HBM3/3E/4 or LPDDR6 number. |
| F19 | A bank can start a new row every 45–60 ns in all of them, GDDR6 included | "tRC: DDR4 45.75, DDR5 48, LPDDR4X 60, GDDR6 ≈ 45, HBM2 45 ns" | [model] (tRAS + tRP); [vendor spec]; [paper] | S01 table; S-ST01-01 (GDDR6, citing JESD250); S-HBM-12 | LPDDR4X all-bank 63 ns. Spread of public tRC values 1.33–1.40× (S01). |
| F20 | Each read pulls many bits per pin at once (prefetch) and sends them as a burst | — | [vendor spec] | S-DDR-01, S-DDR-02, S-GD-06 | Definition. |
| F21 | In GDDR6, an array delivering once per nanosecond feeds a 16 Gb/s pin | "array cycle 1 ns → 16 Gb/s per pin (16n prefetch)" | [vendor spec] | S-GD-06 (Micron TN-ED-03: "an internal array cycle time of 1ns equals a data rate of 16 Gb/s") | |
| F22 | DDR4 fetched 8 bits per pin, DDR5 16 | "DDR4 8n, DDR5 16n" | [vendor spec] | S-DDR-03, S-DDR-01 | |
| F23 | DDR5 sub-channel: 16 beats × 32 data wires = 64 B, one cache line | "32 bits × 16 beats = 64 B" | [vendor spec]; [model] | S-DDR-02, S-DDR-31 | BL16; BL32 option for x4 not used. |
| F24 | Other families use a 32 B atom; GDDR keeps it with narrower channels: 1×32 → 2×16 → 4×8 | "LPDDR 16 × 16 = 32 B; GDDR5 32 × 8, GDDR6 2 × (16 × 16), GDDR7 4 × (8 × 32) = 32 B; HBM3 32 × 8 = 32 B" | [vendor spec]; [JEDEC via press]; [press, snippet] | S-GD-06, S-GD-01, S-GD-04 (GDDR7 32n, snippet), S-LP-06, S-HBM-13; S01 atom table | GDDR7 channel width (8 bits) inferred from 4 channels per x32 device (S-GD-01). |
| F25 | DDR5: 32 banks in 8 bank groups; back-to-back reads to different groups are fastest | "32 banks, 8 bank groups; tCCD_L ≈ 2 × tCCD_S" | [vendor spec] | S-DDR-01, S-DDR-02 | Bank group defined here. |
| F26 | A GDDR6-based compute-in-memory die moves 512 GB/s across its banks and 32 GB/s at its pins | "inside 512 GB/s (peak, all banks); at the pins 32 GB/s" | [vendor spec] | S-BX-106 (SK hynix, Hot Chips 2024, full text) | **TV** (story §6: one vendor's deck). Internal figure is "a peak during burst operations". Fallback: SemiAnalysis "a 16 Gb chip ... 4 TB/s" bank potential vs 256 GB/s HBM die I/O (S-BX-122). Used in 1.4 and 5.4. |
| F27 | A channel is one set of command wires and the data wires they control | — | [vendor spec] | ddr Mechanisms (S-DDR-19, S-DDR-31) | Definition. |
| F28 | Bandwidth = data wires × bits per second per wire ÷ 8 | formula | [model] | — | GB/s = 10⁹ B/s. |
| F29 | A DDR5 module is about 13 cm long with 288 pins | "288 pins, 133 mm" | [press] | S-DDR-10, S-DDR-12 | |
| F30 | One channel: 64 data wires plus check wires | "64 data + 16 check wires (2 × 40)" | [vendor spec] | S-DDR-19, S-DDR-31 | Server RDIMM (EC8). |
| F31 | A rank: 20 narrow (x4) or 10 wider (x8) chips on a server module | "20 × x4 or 10 × x8" | [model] | S-DDR-31, S-DDR-30 | 1R EC8 counts. |
| F32 | A module often carries two ranks; a server channel can take two modules | "up to 2 modules per channel" | [vendor spec] | S-DDR-23 (EPYC 9005 "MAX MEM (2DPC) 12/6TB"), S-DDR-27 | |
| F33 | In one large cloud, memory can be half of a server's cost | "DRAM can be 50 % of server cost (Azure)" | [paper] | S-BX-01 | Names the capacity customer (story §6 risk 6). |
| F34 | A pulse passes every slot and chip; each stub reflects part of it | — | [vendor white paper]; [estimate] | S-DDR-32; ddr Mechanisms | Mechanism; drawn schematically until S03 validates. |
| F35 | Termination absorbs what arrives | — | [vendor spec] | S-DDR-01 (DDR5 1.1 V pseudo-open-drain I/O, on-die termination) | Termination defined here. |
| F36 | An eye diagram overlays bits; the opening is the margin | — | [estimate] | — | Definition. |
| F37 | DDR4-2400 RDIMM read eye margin about 160 / 100 / under 60 mV with 1 / 2 / 3 modules per channel | "159 / 103 / 56 mV (measured; 32 GB 2Rx4 RDIMM)" | [vendor white paper, measured] | S-DDR-32 (IDT and Micron 2016) | V+ margins; V− at 3DPC is 51 mV. 3DPC RDIMM measured at 2400 although platforms limited it to 2133. |
| F38 | One current server platform runs 6,400 with one module per channel and 5,200 with two | "Xeon 6: 6,400 (1 per channel) → 5,200 MT/s (2 per channel)" | [press] | S-DDR-27 (snippet), S-DDR-25 (full text, "presumed" for 2DPC); mechanism statement S-DDR-20 | **TV**: snippet plus a "presumed". If wrong, keep AMD's statement that loading constrains the top data rate (S-DDR-20) and drop the numbers. |
| F39 | The fastest server memory runs only one module per channel | "DDR5-8000 RDIMM and MRDIMM-12800: 1 per channel" | [vendor spec]; [press] | S-DDR-25, S-DDR-20, S-DDR-28 | |
| F40 | A module has 20 or 40 chips that every command wire must reach | "10–40 chip inputs" | [model] | S-DDR-31, S-DDR-19 | 1Rx8 = 10 to 2Rx4 = 40. |
| F41 | The RCD re-times and re-drives command/address and clock; the host sees one load per module | "1 command load per module" | [vendor spec] | S-DDR-18, S-DDR-19, S-DDR-32 | RCD defined here. |
| F42 | Cost: one chip, about a clock of delay, a new RCD per speed step 4800…9600 | "RCD generations 4800, 5600, 6400, 7200, 8000, 9600 MT/s"; "about one clock [estimate]" | [vendor spec]; [estimate] | S-DDR-18 (Rambus tiers) | Latency figure is an estimate; JEDEC RCD document numbers are not shown (story §6). |
| F43 | RDIMM data wires are not buffered | — | [vendor spec] | S-DDR-32 | |
| F44 | LRDIMM data buffers at the module edge; the bus sees one buffer load | "9 data buffers; 4:1 load" | [vendor spec] | S-DDR-32 | Data buffer defined here. |
| F45 | DDR4, 3 modules per channel: LRDIMM 2,400 vs RDIMM 2,133; eye 84 vs 56 mV | "RDIMM 2,133, LRDIMM 2,400 MT/s; 56 → 84 mV" | [vendor white paper, measured] | S-DDR-32 | Bandwidth 135 vs 125 GB/s (2 sockets × 4 channels) if shown. |
| F46 | DDR5 platforms mostly dropped LRDIMM: no third slot; bigger dies and stacks | "EPYC 9004 supports RDIMM, 3DS RDIMM" | [press]; [estimate] | S-DDR-31; reasons ddr Mechanisms (estimate) | No DDR5 LRDIMM product found (S-DDR notes). |
| F47 | DDR5 splits 64 data wires into two 32-bit sub-channels, each a 64 B burst | "2 × 32 (+8) bits" | [vendor spec] | S-DDR-19, S-DDR-02, S-DDR-31 | Sub-channel defined here. |
| F48 | A PMIC on the module makes the chip voltages from 12 V | "12 V in (servers), 5 V (PCs)" | [vendor spec] | S-DDR-19, S-DDR-30, S-DDR-31 | PMIC defined here. |
| F49 | ECC: extra check bits to find and fix flipped bits | — | [estimate] | lpddr/ddr Mechanisms | Definition. |
| F50 | On-die ECC: 8 check bits per 128 data bits, fixes one flipped bit inside the die | "128 data + 8 check bits" | [vendor spec] | S-DDR-02 | SEC, 136-bit codeword; does not protect the bus or a whole chip. |
| F51 | Module ECC with x4 chips lets a server survive a failed chip | "single-device data correction on DDR5 RDIMM, x4 chips" | [vendor spec] | S-DDR-21 (AMD) | Code details not shown (story §6). AMD's claim is about its platform. |
| F52 | A quarter more DRAM for protection in DDR5 against an eighth in DDR4 | "DDR4 8/64 = 12.5 %; DDR5 16/64 = 25 %" | [model] | S-DDR-31, S-DDR-19 | EC8 (10x4). EC4 (9x4) DDR5 modules exist at 12.5 %; servers favour EC8. |
| F53 | A PC module has no RCD, so the host clock fans out to every chip | — | [estimate] | ddr notes (CUDIMM section) | Mechanism. |
| F54 | From about DDR5-6400, PC modules add a client clock driver (CKD) that re-drives only the clock | "CKD required from about DDR5-6400" | [JEDEC via press, snippet] | S-DDR-40 | **TV** (story §6). If the threshold is wrong, keep the mechanism and drop the number. Standard numbers (JESD82-531, JESD323, JESD324) not shown. |
| F55 | CAMM2, a JEDEC standard since 2023, lies flat on a compression connector, one or two channels | "CAMM2, JESD318, December 2023" | [JEDEC] | S-DDR-39, S-LP-09 | "No edge-card stubs" is mechanism [estimate]. |
| F56 | Bandwidth per core fell from about 5 GB/s (2017) to about 3 (2024) as cores went 32 → 192 | "5.3 (2017, 32 cores, 8 × DDR4-2666) → 3.2 GB/s (2024, 192 cores, 12 × DDR5-6400)" | [vendor spec] | S-DDR-20 | One maker's own table (AMD). |
| F57 | Answers: one module per channel, more channels, 16 per socket | "12 → 16 channels" | [vendor spec] | S-DDR-22, S-DDR-28 | EPYC 9006 SP7, 2026. |
| F58 | The DRAM cannot run faster, a short link to a buffer can | — | [vendor spec] | S-DDR-20 ("Running the individual memory devices slower is what keeps per-device timing margins and power in check"), S-DDR-13 | |
| F59 | MRDIMM: two ranks behind a multiplexing RCD and ten data buffers | "1 MRCD + 10 MDB per module" | [vendor spec] | S-DDR-16, S-DDR-17 | MUX defined here. |
| F60 | Two ranks at 6,400 interleaved onto 12,800; about 100 GB/s per channel, twice a 6,400 module | "2 × 6,400 → 12,800 MT/s; 102.4 vs 51.2 GB/s" | [vendor spec] | S-DDR-20, S-DDR-16 | Gen 2 MRDIMM. Gen 1 (8,800) not mentioned. |
| F61 | On one two-socket server, measured bandwidth rose from about 1,200 to 1,900 GB/s, DDR5-8000 → MRDIMM | "1,201 → 1,901 GB/s (STREAM, 2 sockets)" | [press, measured] | S-DDR-28 | Baseline is DDR5-8000 RDIMM, not 6400. |
| F62 | Price: 11 logic chips, more power, higher $/GB, one module per channel | "11 chips; 'somewhat more power'" | [vendor spec] | S-DDR-20, S-DDR-16 | No price number. |
| F63 | 3DS: dies stacked with TSVs; only the bottom die talks to the bus, one load | "up to 16-high" | [vendor spec]; [estimate] | S-DDR-01 (16H), S-DDR-36 (TSVs) | TSV defined here (first appearance). One-load mechanism is JEDEC 3DS practice, [estimate]. |
| F64 | One announced 512 GB module draws 16 W against 44 W for four 128 GB modules | "16.0 W vs 44.2 W (announced September 2026; volume 2H 2027)" | [vendor spec via press] | S-DDR-36, S-DDR-37 | Vendor test conditions; announced, not shipping. |
| F65 | More than 160 processor pins per DDR channel | "> 160 pins"; "0.8 GB/s per data pin at 6,400 MT/s" | [paper]; [model] | S-BX-17 | Data + ECC pins; avoid the 380-pin count (S-BX conflicts 2). |
| F66 | 12-channel DDR5-6400 socket: about 600 GB/s, at most about 9 tokens/s | "614 GB/s → at most 8.7 tokens/s; fits" | [vendor spec]; [model] | S-DDR-23, S-DDR-20; S05 | Capacity example 12 × 128 GB. Wire card values: 51.2 GB/s per DDR5-6400 module channel (S-DDR-20); 16–256 GB per module (S06 attach table; S-DDR-35). |
| F67 | GDDR: one chip per data wire, soldered beside the processor, no connector | — | [vendor spec] | S-GD-06 ("routed point-to-point") | |
| F68 | GDDR7 pins run 28 Gb/s in current cards against 6.4 for DDR5-6400 | "28 Gb/s (RTX 5090) vs 6.4 Gb/s" | [vendor spec] | S-GD-09, S-DDR-01 | 30 Gb/s in RTX 5080; 32 Gb/s sampling (S-GD-21). Spoken "four times" in the claim only. |
| F69 | Each pin is trained at start-up, in time and voltage | "per-pin training; per-pin VREFD" | [vendor spec]; [paper] | S-GD-06, S-GD-08, S-GD-01 | |
| F70 | Data travel with a forwarded data clock (WCK) | "forwarded data clock (WCK)" | [vendor spec] | S-GD-06 | |
| F71 | One 32-bit GDDR7 chip at 28 Gb/s delivers 112 GB/s | "32 × 28 ÷ 8 = 112 GB/s" | [model] | S-GD-01, S-GD-09 | |
| F72 | 16 chips, 512 wires, about 1,800 GB/s; nearly three times a 12-channel server socket | "512-bit → 1,792 GB/s" vs "614 GB/s" | [vendor spec] | S-GD-09, S-GD-11; F66 | 1,792 ÷ 614 = 2.9 [model]. |
| F73 | NRZ: two levels, one bit per symbol | — | [model] | — | Definition. |
| F74 | PAM4: four levels, two bits per symbol; GDDR6X (proprietary) from 2020 | "GDDR6X (Micron, not JEDEC, 2020): PAM4" | [vendor spec] | S-GD-09, S-GD-25 (snippet), S-GD-05 | |
| F75 | Same swing: PAM4 eye one third, PAM3 one half; PAM3 symbol rate one third above PAM4 | "eye: NRZ 1, PAM3 ½, PAM4 ⅓" | [model] | gddr Mechanisms | (levels − 1)⁻¹; symbol rate ratio 2 ÷ 1.5 = 1.33. |
| F76 | GDDR7 (JEDEC, 2024) uses PAM3: three bits in two symbols | "JESD239, March 2024: PAM3, 3 bits per 2 symbols" | [JEDEC via press] | S-GD-01, S-GD-03 | PAM3 defined here. NRZ mode retained at low speed. |
| F77 | At 28 Gb/s a PAM3 pin changes level about 19 billion times a second | "NRZ 28, PAM3 18.7, PAM4 14 GBd" | [model] | — | 28 ÷ 1.5. |
| F78 | On a board, noise and reflections limit more than loss, so the taller eye wins | — | [paper]; [JEDEC via press]; [vendor spec] | S-GD-08 ("relatively loss-less" channel, reflections dominate), S-GD-01 (PAM3 "improves the signal to noise ratio"), S-GD-09 | |
| F79 | One chip per wire: bus width caps the number of chips | "capacity = (bus bits ÷ 32) × (1 or 2) × chip size" | [model] | S-GD-06 | |
| F80 | Clamshell: two chips, front and back, share command wires and split the data wires; capacity doubles, bandwidth does not | — | [vendor spec] | S-GD-06, S-GD-02 | Clamshell defined here. |
| F81 | 3 GB chips on 512 bits: 32 chips, 96 GB | "16 × 2 × 3 GB = 96 GB; RTX PRO 6000, 512-bit, 1,792 GB/s" | [vendor spec]; [press, snippet]; [model] | S-GD-10, S-GD-12, S-GD-13 | 4 GB (32 Gb) GDDR7 dies would allow 128 GB; not shipping in 2026 (S-GD conflicts 8). |
| F82 | 32 GB card cannot hold the model; 96 GB card at most about 25 tokens/s | "does not fit"; "at most 25 tokens/s" | [model] | S05; S-GD-09, S-GD-10 | Ceiling 25.4 (short context). |
| F83 | LPDDR5X swings 0.5 V against 1.1 V for DDR5 | "0.5 V vs 1.1 V" | [vendor spec] | S-LP-06, S-DDR-01 | VDDQ. 0.3 V allowed with ODT off. |
| F84 | LPDDR lines terminate to ground (a 0 draws no current); DDR5 terminates to the supply (a 0 costs) | "LPDDR5X: VSS-terminated LVSTL; DDR5: POD to VDDQ" | [vendor spec] | S-LP-06, S-DDR-01; S-GD-06 (POD mechanism) | |
| F85 | Terminating the costly level: about 3 mW per wire in LPDDR5X, about 15 in DDR5 | "0.5²/88 Ω = 2.8 mW; 1.1²/82 Ω = 14.8 mW" | [model on datasheet values] | S04 (`sims/s04_energy/`), S-LP-06, S-DDR-01 | Per lane while the current-drawing level is driven; ≈ 0.12 vs 1.0 pJ/bit at 9,600 vs 6,400 MT/s. |
| F86 | Idle: one DDR5 chip's I/O about 80 mW; one LPDDR5X channel about 0.3 mW | "I/O rail standby: 80 mW vs 0.3 mW (datasheet maxima)" | [vendor spec]; [model] | S-ST04-01 (IDDQ3N 72 mA × 1.1 V), S-ST04-05 (0.6 mA × 0.5 V); S04 | Datasheet maxima; the DDR5 figure is not itemised (receivers, equalisers, clocking). |
| F87 | Narrow 16-bit channels, a separate data clock, deep sleep | "x16 channels; WCK:CK 2:1 or 4:1; self refresh ≈ 0.8 mW per GB at 25 °C (typical)" | [vendor spec]; [estimate] | S-LP-06; self refresh estimate from IDD6 (lpddr notes) | Self-refresh figure optional on screen. |
| F88 | One scope: LPDDR5X beside a processor about 5 pJ/bit, DDR5 server module about 20–30; HBM3E (4.4) more than LPDDR5X | "DDR5 RDIMM 21.9 (x8) – 32.5 (x4); LPDDR5X on package 4.6; on a module 6.5; HBM3E 7.1 pJ/bit" | [model] | S04 (`results/s04_energy/results.md`) | Reads, streaming at full load; counts DRAM + I/O + module chips + host PHY + regulator loss. Validated: LPDDR5X subsystem 4.3 vs 4.0 (Grace), 128 GB RDIMM 11.4 vs 10–11 W. Host PHY for DDR5/LPDDR5X is an estimate; DDR5 x8 vs SOCAMM (capacity-fair) ratio 3.4 (3.1–3.8). HBM3E anchored to the H200 measurement. GDDR omitted (SOFTEN). |
| F89 | Enough on-package channels reach a mid-range graphics card's bandwidth | "mid-range graphics card: 448–672 GB/s" | [vendor spec]; [press] | S-GD-11 (RTX 5060 Ti 448, RTX 5070 672), S-GD-32 (PS5 448) | |
| F90 | A laptop processor with on-package LPDDR5X reaches 546 GB/s | "546 GB/s, up to 128 GB" | [vendor spec via snippet] | S-LP-28, S-XC-32 | **TV** (snippet; story §6). Bus width and memory type are not published by the maker (LPDDR5X per press, S-LP-30): narration says "memory on the package"; show bandwidth only. |
| F91 | A server processor reaches 512 GB/s, about 16 W for the memory | "512 GB/s (120 or 240 GB); 'up to 500 GB/s in only about 16 W'" | [vendor spec] | S-LP-22, S-XC-06 | 384 GB/s at 480 GB. Whether 16 W includes the CPU-side PHY is not stated. |
| F92 | The laptop holds the model; at most about 8 tokens/s | "546 GB/s → at most 7.7 tokens/s; fits" | [model] | S05 | Inherits F90's TV. |
| F93 | On-package capacity is fixed at build; each channel needs processor edge pins | — | [estimate] | lpddr Mechanisms | |
| F94 | The flat compression connector; LPCAMM2: 128 bits of LPDDR5X on four packages | "LPCAMM2: 128-bit LPDDR5X, 4 packages; JESD318" | [vendor spec]; [JEDEC] | S-LP-08, S-LP-09 | |
| F95 | SOCAMM2, a JEDEC standard nearing completion in late 2025, up to 9.6 Gb/s per pin where signal integrity allows | "JESD328 nearing completion, October 2025; up to 9.6 Gb/s 'where platform signal integrity allows'" | [JEDEC via press] | S-LP-12 | **TV**: final publication not confirmed (story §6). SOCAMM gen 1 (NVIDIA-led, outside JEDEC) and its 694 pins are not spoken. |
| F96 | About 150 GB/s per module | "153.6 GB/s per module" | [vendor spec] | S-LP-18 | 128 bits × 9.6 Gb/s ÷ 8. |
| F97 | One server lists 768 GB raw and 720 usable | "768 GB raw, 720 GB usable" | [vendor spec] | S-LP-20 | The vendor does not describe the scheme: say "set aside", not how (story §6). |
| F98 | LPDDR6 burst: 288 bits, 256 of them data | "12 lanes × 24 beats = 288 bits; 32 overhead (mask, ECC, EDC)" | [press]; [JEDEC via press] | S-LP-04, S-LP-01 | JESD209-6, July 2025. No PAM3 in any LPDDR6 sentence (LP conflicts 1). |
| F99 | Wide I/O 2 (JEDEC, 2014): about 500 data wires at about 1 Gb/s, up to 68 GB/s per die; no volume market | "JESD229-2, 2014: up to 68 GB/s per die, ≈ 512 wires" | [JEDEC via press]; width [estimate] | S-LP-40, S-LP-41 | No volume product found in sources (S-LP notes). |
| F100 | In 2012, TSVs were estimated at 40 % or more of a stacked device's cost; heat unresolved | "TSVs ≥ 40 % of device cost (2012)" | [press] | S-LP-41 | IMEC/industry view quoted by Semiconductor Engineering. |
| F101 | First HBM, 2013: 1,024 wires × 1 Gb/s = 128 GB/s per stack; first product 2015 | "JESD235, 2013: 128 GB/s per stack; first product 2015" | [JEDEC via secondary] | S-HBM-27 | Wikipedia summary; AMD Fiji (June 2015) not named. |
| F102 | A thousand wires per stack cannot cross a circuit board | — | [vendor] | S-HBM-34 ("Thousands of traces are far more than can be supported on a standard PCB") | |
| F103 | A silicon interposer; microbumps tens of µm apart; wires µm wide, mm long | "≈ 55 µm bump pitch; ≈ 2 µm lines" | [paper, snippet]; length [estimate] | S-HBM-35; hbm notes (reach) | **TV** (story §6): spoken as "tens of micrometres", "micrometres wide"; interposer wire length has no public figure. |
| F104 | HBM3 host signals swing 0.4 V | "0.4 V" | [JEDEC] | S-HBM-02 | |
| F105 | HBM2 model: 1.21 open row + 2.24 across die and stack + 0.3 interposer ≈ 3.9 pJ/bit | "1.21 + 2.24 + 0.3 ≈ 3.9 pJ/bit" | [paper] | S-XC-01 / S-HBM-12 | NVIDIA floorplan model, not silicon. 3.92 (with ECC) vs 3.97 in the same paper; show 3.92 or "≈ 3.9". |
| F106 | HBM3E pin in a current accelerator below 8 Gb/s vs 28 for GDDR7; 1,024 per stack, 8 stacks per package | "1 TB/s per stack ÷ 1,024 = 7.8 Gb/s" | [model]; [vendor spec] | S-HBM-23, S-GD-09 | B300; parts are rated 9.2+ Gb/s. |
| F107 | A stack is memory dies on a base die | "4–16 dies + base die" | [JEDEC]; [press] | S-HBM-01, S-HBM-15 | Base die defined here. |
| F108 | Thousands of TSVs; one HBM4 part has more than 20,000 | "> 20,000 TSVs (one HBM4 part, 12.8 × 11 mm, 775 µm)" | [press] | S-HBM-15 | Count per part as reported, not per die. |
| F109 | The base die holds the processor interface, test and repair logic | — | [press] | S-HBM-15, S-HBM-14 | |
| F110 | HBM3: 16 channels, 32 pseudo-channels of 32 bits sharing commands; 32 B atom | "16 × 64-bit channels; 32 × 32-bit pseudo-channels; BL8 × 32 bits = 32 B" | [JEDEC]; [vendor spec] | S-HBM-02, S-HBM-13 | Pseudo-channel defined here. |
| F111 | A group of dies covers all channels as one rank; more dies add ranks on the same vertical wires | "4 dies per rank (one maker's HBM3/3E)" | [press] | S-HBM-15 | |
| F112 | 8-high stacks: 192 GB; 12-high: 288 GB; both 8 TB/s | "8 × 8-high: 192 GB, 8 TB/s; 8 × 12-high: 288 GB, 8 TB/s" | [vendor spec] | S-HBM-23 | B200 and B300 (NVIDIA blog). |
| F113 | HBM3E: more than 80 % of a bit's energy spent before it leaves the stack; hop ≈ 1.2 of ≈ 6–7 pJ/bit | "≈ 7.1 pJ/bit; hop ≈ 1.2 [model anchored to measurement]" | [model] | S04; S-XC-04 (measurement), S-XC-05 (host PHY 0.63 pJ/bit) | 81 % (74–88 %) at rails excluding regulator loss. Bottom-up model failed validation (−21 %); the split is modelled on top of the measurement. |
| F114 | On one accelerator, measured memory power about 250 of 700 W, about a third; 6.9 pJ/bit delivered | "H200: 248 W of 700 W (≈ 35 %); 6.9 pJ/bit at 94 % of peak" | [paper, measured]; division [model] | S-XC-04 | Stack-side "GPU memory power" averaged over three H200s, read-heavy benchmark; includes background and refresh; excludes GPU PHY as far as the paper states. |
| F115 | GPUs wait several hundred ns for memory; CPU local DDR5 about 110 ns | "GDDR6 GPU 320–370 ns (measured); HBM2e GPU ≈ 370–400 ns (from clocks); CPU DDR5 114 ns" | [paper]; [model] | S-ST01-01 (GDDR6, `docs/studies/s01_array.md`), S-XC-13 (HBM2e, clocks converted at max clock), S-XC-11 | **TV** for the HBM figure (story §6: conversion at maximum clock). The GDDR6 measurement alone supports "several hundred". |
| F116 | Stacks only on two die edges, about two per 25 mm | "≈ 2 stacks per 25 mm of edge" | [analyst estimate]; [vendor claim] | S-HBM-18, S-HBM-07 | Eliyan is an interface-IP vendor. Beachfront defined here. |
| F117 | Under 775 µm for up to 16 dies, about 45 µm per layer | "720 → 775 µm; ≈ 45 µm per layer" | [press]; [model] | S-HBM-17, S-HBM-16, S-HBM-18 | 775 ÷ 17. |
| F118 | 99 % per layer: 92 % at 8-high, 87 % at 12-high | "0.99ⁿ: 92 %, 87 %" | [analyst illustration] | S-HBM-18 | Illustration, not a reported yield. |
| F119 | One maker's HBM3 die holds about half the bits per mm² of its DDR4 die | "0.16 vs 0.296 Gb/mm²" | [analyst estimate] | S-HBM-18 | SK hynix HBM3 vs SK hynix D1z DDR4 (different nodes; as published). |
| F120 | A bit of HBM uses about three times the wafer of a bit of DDR5 | "≈ 3× wafer per bit" | [press] | S-XC-18, S-XC-19, S-XC-17 | Conflict: 4× in one report (S-XC-20, S-HBM-29); "about three times" stands (story §6). |
| F121 | HBM4 (2025): 2,048 wires, up to 8 Gb/s, 2 TB/s per stack | "JESD270-4, April 2025: 2,048 × 8 Gb/s = 2 TB/s; VDDQ down to 0.7 V" | [JEDEC] | S-HBM-01 | Vendor parts claim 10–13 Gb/s; not spoken. |
| F122 | HBM4 base die moves to a logic process | "logic process (12 nm to 4 nm class)" | [press] | S-HBM-20, S-HBM-14 | Routing a 2,048-bit base die "close to impossible" in DRAM processes (S-HBM-20). |
| F123 | SPHBM4 (2026): 512 wires, each 4× faster, serialized in the base die; organic package, longer reach, more stacks possible; no product by late 2026 | "JESD330-4, July 2026: 512 data signals, 4:1, organic substrate; reach up to 20 mm (reported)" | [JEDEC via reprint]; [press, snippet] | S-HBM-04, S-HBM-05, S-HBM-06 | **TV** (story §6): reach and pitch are snippets; product status as of 2026-12. |
| F124 | 288 GB at 8 TB/s: at most about 113 tokens/s | "at most 113 tokens/s; 4.8 TB/s, 141 GB → at most 68" | [model] | S05; S-HBM-23, S-XC-04 | |
| F125 | > 160 pins per DDR channel; 4 per serial lane; about 4× bandwidth per pin; full duplex | "4 pins per lane; ≈ 4× per pin" | [paper] | S-BX-17 | |
| F126 | DDR5 channel with half writes lost up to a fifth of its bandwidth | "DDR5-6400, 50 % writes: 82 % of peak" | [sim] | S02 (Ramulator 2.1 @ 38c51d4, no refresh) | Ramulator was 15.3 % low on mixed traffic in an earlier validation: treat as an upper bound, hence "up to". |
| F127 | CXL moves the memory controller to a device at the far end, driving ordinary DDR5 | — | [vendor spec] | S-BX-09; beyond Mechanisms | CXL controller defined here. |
| F128 | Local DDR5 about 115 ns; measured CXL expanders 215–270 ns | "114 ns; 214–271 ns" | [paper, measured] | S-BX-02, S-XC-11 | Idle latency, Intel MLC; ASIC expanders only (FPGA 394 ns excluded). |
| F129 | CXL port round trip 25 ns; IBM's OMI added under 10 ns | "25 ns; < 10 ns" | [paper]; [vendor spec] | S-BX-01 (Intel measurement cited by Pond), S-BX-20 | |
| F130 | About 30 W per expander module, around 100 pJ/bit | "27–31 W at 36 GB/s → ≈ 90–120 pJ/bit" | [vendor spec]; [model] | S-BX-09; S04 (bottom-up 86, vendor-figure 117) | One vendor's E3.S module; bottom-up controller power is a guess. |
| F131 | In one large cloud, half of VM memory was never touched | "half of VM memory untouched (median)" | [paper] | S-BX-01 | Azure. Used in 5.1 and 6.1. |
| F132 | A flash cell sits in a string of hundreds; a read senses a faint current through the string | — | [estimate] | beyond Flash mechanisms | |
| F133 | A random read from a data-centre drive takes about 70 µs, against tens of ns for DRAM | "4 KiB random read ≈ 70 µs" | [vendor spec, snippet] | S-BX-213; DRAM: S01 | |
| F134 | Writes wear the cell; flash suits read-mostly data such as saved context | "KV cache tiers: GPU HBM → CPU DRAM → local SSD" | [estimate]; [vendor spec] | beyond Flash mechanisms; S-BX-217 | |
| F135 | High Bandwidth Flash (planned): 512 GB and 1.6 TB/s per stack, first samples 2027 | "planned; samples 2027 (SanDisk, August 2026)" | [vendor target via press] | S-BX-201, S-BX-203 | **TV** (story §6). |
| F136 | SRAM: six transistors, no capacitor, no refresh, no row | "6T cell" | [estimate] | beyond SRAM mechanisms | |
| F137 | Reading SRAM costs a small fraction of reading DRAM | "45 nm: 32-bit read, 32 KB SRAM 5 pJ vs DRAM 640 pJ" | [paper] | S-BX-247 | Horowitz numbers via EIE, 45 nm era. |
| F138 | SRAM about 38 Mb/mm², a DRAM die roughly ten times denser | "SRAM macro 38.1 Mb/mm²; DRAM die ≈ 431 Mb/mm²" | [paper]; [estimate] | S-BX-243; S-BX-251 (lead) | **TV**: DRAM density is a lead (story §6); wording "roughly ten times" survives. |
| F139 | A rack of 256 SRAM chips holds 128 GB, less than one accelerator's 288 GB of HBM | "256 LPUs, 128 GB SRAM; B300 288 GB HBM3E" | [vendor spec] | S-BX-234, S-HBM-23 | **TV** (story §6); fallback is F140. |
| F140 | A wafer-sized processor holds 44 GB of SRAM | "44 GB SRAM" | [vendor spec] | S-BX-236, S-BX-238 | Second maker for balance. |
| F141 | PIM places compute units beside the banks | — | [vendor spec] | S-BX-101, S-BX-106 | PIM defined here. |
| F142 | One HBM-based PIM design: 4 Gb per compute die where a standard die held 8 Gb | "HBM-PIM die 4 Gb vs 8 Gb" | [press, snippet] | S-BX-108 | **TV** (snippet). |
| F143 | DRAM-process logic: transistors 3× slower, logic 10× less dense | "'3x slower transistors', 'logic 10 times less dense'" | [vendor] | S-BX-112 (UPMEM, Hot Chips 2019) | |
| F144 | A first JEDEC PIM standard, for LPDDR6, was nearing completion in 2026 | "LPDDR6 PIM: nearing completion (2026)" | [JEDEC via press, snippet]; [press] | S-BX-105, S-BX-104 | **TV** (story §6). |
| F145 | One rack: 72 GPUs, 36 CPUs; 20 TB HBM3E up to 576 TB/s; 17 TB LPDDR5X at 14 TB/s | "20 TB, up to 576 TB/s; 17 TB, 14 TB/s (GB300 NVL72)" | [vendor spec] | S-XC-30 | One public example, dated by the page; second example AMD MI455X 432 GB, 23.3 TB/s (announced) [press] S-HBM-25. |
| F146 | HBM read end to end about 30 times a second; LPDDR about once | "0.035 s; 1.2 s" | [model] | from F145 | 20 ÷ 576; 17 ÷ 14. |
| F147 | Flash holds saved context; some systems add SRAM accelerators | "KV cache on SSD; SRAM decode accelerators paired with GPUs" | [vendor spec] | S-BX-217, S-BX-216, S-BX-234, S-BX-235 | |
| F148 | Capacity sets how many conversations fit; bandwidth sets how fast each runs | "capacity buys batch; bandwidth buys speed per user" | [model] | S05 (batch.csv) | Batched ceilings ignore compute; remark only. |
| F149 | All DRAM types come from the same kind of wafer and fabs; a wafer used for HBM is not used for DDR5/LPDDR5X | — | [analyst estimate] | S-HBM-29, S-XC-17, crosscut Mechanisms 6 | |
| F150 | GDDR7 uses about 1.7× the wafer per GB of standard DRAM | "GDDR7 1.7×" | [analyst estimate via press] | S-XC-20 / S-GD-28 | Single report (Commercial Times via TrendForce). |
| F151 | End of 2026: HBM forecast about a fifth of DRAM wafers for under a tenth of the bits | "≈ 22 % of wafer input, ≈ 9 % of bit supply" | [analyst estimate] | S-XC-16 | Forecast made June 2026. |
| F152 | DDR4 chip spot about $1.50 (end 2024) → about $40 (Dec 2026); analysts count the wafer shift among causes | "DDR4 8 Gb spot: $1.47 (25 Dec 2024) → $40.14 (16 Dec 2026)" | [press]; cause [analyst estimate] | S-XC-22, S-XC-21; S-DDR-43 | **TV** (story §6; S06 left prices unverified). Spot, not contract. Optional sentence: cut if not verified. |
| F153 | Every type is a point on one map of GB against GB/s | map from the wire cards | [model] | S06 (`results/s06_map/`) | |
| F154 | Time to read everything once: accelerators and graphics cards a few hundredths of a second; LPDDR 0.2–1.3 s; DDR5 socket several seconds; CXL card about a minute | "HBM/GDDR 0.02–0.05 s; LPDDR on package or SOCAMM 0.2–1.3 s; DDR5/MRDIMM socket at full capacity 2.5–10 s; CXL card 40–80 s" | [model on vendor specs] | S06 systems table (S-LP-28/22/20, S-DDR-20/22/23/21, S-GD-09/10, S-HBM-22/23/25); CXL card S-BX-02, S-BX-12 | Server sockets at maximum capacity (EPYC 9005 6 TB needs 2 modules per channel at reduced speed). |
| F155 | DDR6, previewed by JEDEC in late 2026, not final: 96 data wires, shorter (74 mm) module, terminated to ground | "DDR6 preview (November 2026, not final): 96 data wires, 74 mm vs 133 mm, VSS-terminated" | [JEDEC via press] | S-DDR-09, S-DDR-10, S-DDR-11 | **TV** (story §6). The close does not rest on it. |

## Conflicts

**Orchestrator notes (2026-12-15):**
- DDR4 16 Gb tRFC1 (350 vs 550 ns): the 350 ns row was extracted from a datasheet table listing 2/4/8/16 Gb columns,
  likely an 8 Gb part's datasheet written before 16 Gb parts shipped. To my knowledge JESD79-4 gives 550 ns for 16 Gb.
  Do not use either value until a 16 Gb DDR4 datasheet is read. The story should use DDR5 refresh numbers anyway.

Collected from the family notes (Phase 1, 2026-12-15). Each lists both values, the one used and why. Resolve or
re-check before a number goes into the script.

### ddr

1. **DDR5 speed ceiling before JESD79-5C: 6400 or 6800?** GIGAZINE and Hackaday say 6800 (S-DDR-05, S-DDR-06); STH says "the
   original DDR5 spec stopped at 6.4 GT/s" (S-DDR-09). Both can be right: the 2020 edition stopped at 6400; an intermediate
   edition (5B, 2022) reached 6800. Use: "6400 in 2020, 8800 in 2024 (JESD79-5C)".
2. **DDR5 top JEDEC speed: 8800 or 9200?** JESD79-5C (2024) defines 8800 (S-DDR-05). JEDEC's 2026 DDR6 preview and the SPD
   update JESD400-5D cite 9200 (S-DDR-09, S-DDR-10, S-DDR-46). Use 9200 as the current JEDEC DDR5 RDIMM ceiling (late 2026),
   noting the device standard edition that adds it was not identified.
3. **MRDIMM gen 1 standard status.** JEDEC (July 2024) announced MRDIMM as a JEDEC module class (S-DDR-13) and press calls
   8800 "Gen1" (S-DDR-15); AMD calls Intel's 8800 modules "pre-standard" (S-DDR-20), STH calls them "technically MCR DIMMs"
   (S-DDR-48). Use: "8800 MT/s first-generation MRDIMM (developed as MCR DIMM, before the JEDEC standard was finalized)".
   AMD is a competitor of the platform that used them; treat its wording as one side.
4. **MRDIMM 12800 vs 8800 gain.** Wccftech: "45% uplift" (S-DDR-15) = 12800/8800 − 1 = 45 % on rate. Rambus/JEDEC: "twice the
   native DRAM" (S-DDR-13, S-DDR-16) refers to 12800 vs 6400. Both correct, different baselines; state the baseline.
5. **DDR6 sub-channels.** Tom's Hardware: four 24-bit sub-channels (S-DDR-12); STH: count/width not stated (S-DDR-09);
   TrendForce: "pseudo-channels" only (S-DDR-11). Use "96-bit, split into pseudo-channels (details not public)".
6. **DDR6 "4×" vs "2.35×" vs ">50 %".** Tom's 4× compares DDR6-12800 (153.6 GB/s) to launch DDR5-4800 (38.4) (S-DDR-12); STH
   2.35× compares DDR6-14400 to DDR5-9200 (S-DDR-09); JEDEC ">50 %" at introduction (S-DDR-11). Use JEDEC's and give units:
   73.6 → 153.6 GB/s per module (DDR5-9200 vs DDR6-12800) `[model]`.
7. **DDR6 module length 74 vs 73 mm.** STH uses both (S-DDR-09); HWBusters and Tom's say 74 mm (S-DDR-10, S-DDR-12). Use 74.
8. **DDR4 16 Gb tRFC: 350 vs 550 ns.** Micron's 16 Gb DDR4 datasheet: 350 ns (S-DDR-03). A wiki snippet says ~550 ns for 16 Gb
   (unsourced; JEDEC JESD79-4 table value for 16 Gb not checked). Use Micron's 350 ns with the device named.
9. **"remaining 12 banks" under REFsb.** Micron WP says 12 banks stay available on a 16 Gb x4/x8 (S-DDR-02); the datasheet's 32
   banks / 8 groups (S-DDR-01) imply 24 remain when one bank per group (8) refreshes. Probably a figure from a 16-bank
   example; use the arithmetic from the datasheet (8 of 32 blocked).
10. **1.1 V vs 1.2 V "≈20 % less power".** Lenovo (S-DDR-30). For CV²f power, (1.1/1.2)² = 0.84 → ≈16 % at equal capacitance
    and frequency `[model]`. Use "about 16 % less switching energy per transition"; do not quote 20 %.
11. **DDR5 max SDP die: 64 Gb (spec) vs 32 Gb (shipping).** Spec allows 64 Gb (S-DDR-19, S-DDR-30, S-DDR-10); shipping max
    is 32 Gb (S-DDR-35, S-DDR-38). Say which.
12. **Module power numbers differ by conditions.** 128 GB RDIMM: 10 W at DDR5-4800 (S-DDR-34) vs 11.05 W (44.2/4, Micron test
    conditions, S-DDR-36). High-capacity 15–25 W (S-DDR-35). Use ranges with conditions.

---------------------------------------------------------------------------------------------------------------------


### lpddr

1. **LPDDR6 signalling: NRZ or PAM3?** electronicsforu (S-LP-45, 2026-09-01) says "The new standard supports PAM3".
   The JEDEC release digest (S-LP-01), Keysight (S-LP-04), Synopsys (S-LP-05, S-LP-46) and the SK hynix ISSCC
   coverage (S-LP-03) do not mention PAM3; the bandwidth arithmetic in S-LP-04 (24 pins × 14.4 Gb/s × 0.889 =
   38.4 GB/s) assumes one bit per pin per UI, i.e. NRZ. **Use: NRZ (estimate)**, and do not put PAM3 in the video
   unless a primary source confirms it.
2. **LPDDR6 "doubles" bandwidth vs LPDDR5X.** True per channel only when comparing a 24-bit LPDDR6 channel at
   14.4 Gb/s with a 16-bit LPDDR5X channel at 9.6 Gb/s (S-LP-04). Per pin, payload rate rises 14.4 × 0.889 / 9.6 =
   1.33×; vendors claim +33 % to +60 % (S-LP-43, SK hynix). Use per-pin and per-channel numbers explicitly.
3. **LPDDR5X top rate.** JEDEC 2021 release: 8533 (S-LP-38). Products: 9600 (Micron data sheet, SOCAMM2), 10667
   (Samsung, MediaTek). Keysight writes "LPDDR5X's ~9.6 Gbps cap" (S-LP-04). Use: standard launched at 8533; parts
   ship at 9600 and 10667 (vendor specs).
4. **Vera bandwidth.** Press: 1.2 TB/s with 1.5 TB. NVIDIA tuning guide: 1.2 TB/s only for 256–768 GB; 1 TB/s at 1 TB
   and 1.5 TB (S-LP-20). Use NVIDIA's table.
5. **Grace bandwidth.** NVIDIA marketing "up to 500 GB/s" vs tuning guide 512 GB/s (≤ 240 GB) and 384 GB/s (480 GB)
   (S-LP-22). Use the tuning guide numbers and say which capacity.
6. **GB300 Grace capacity.** Supermicro 496 GB (4 × 128 GB SOCAMM) vs Gigabyte 480 GB (S-LP-25, S-LP-26). Both
   snippets; difference probably ECC reservation or SKU (estimate). Use "about 0.5 TB".
7. **Lunar Lake bus width.** 128-bit (Tom's Hardware, AnandTech) vs 160-bit (TechPowerUp) in search snippets; 128 data
   bits is consistent with 4 × x32 channels; 160 may count sub-channel CA or is an error. Use 128.
8. **LPCAMM2 first-laptop speed.** 7500 MT/s (Tom's) vs 7467 MT/s (iFixit) (S-LP-35/36): same grade, rounding.
9. **SOCAMM pin count.** 694 vs 649 in secondary reports (S-LP-14 and others). Use 694 with "reported".
10. **Energy per bit: 4 pJ/bit vs "one-eighth".** Micron LPCAMM2 4 pJ/bit (S-LP-08) and Grace 4 pJ/bit (S-LP-22)
    agree; NVIDIA's 1/8 vs DDR5 (S-LP-24) would imply ~32 pJ/bit for DDR5, far above DDR5 device estimates; it must
    count a whole DDR5 RDIMM subsystem at low utilisation or an older baseline. Prefer per-die measured ratios
    (S-LP-08: IDD4R 140 vs 302 mA) and say what is counted.

---


### gddr

1. **GDDR7 maximum density.** JEDEC press release: 16–32 Gb (S-GD-01/02). AnandTech/Wikipedia: up to 64 Gb (S-GD-04/05).
   Use 16–32 Gb (primary, public); note 64 Gb as reported addressing headroom, unverified.
2. **GDDR6X energy unit.** Tom's Hardware: 7.25 pJ/bit vs 7.5 for GDDR6; AnandTech labelled 7.25 per byte (S-GD-25).
   7.25 pJ/byte (0.9 pJ/bit) is implausibly low for a PCB link at 21 Gb/s; use pJ/bit, mark as vendor via press.
3. **GDDR6 energy.** 7.5 pJ/bit (Micron via press, S-GD-25) vs 5.5 pJ/bit (Spartus Table VII citing TN-ED-03, S-GD-24).
   The 5.5 figure is not in the TN-ED-03 text we read. Use 7.5 (closer to the vendor), show 5.5 as a low bound.
4. **GDDR6 JEDEC speed.** "JEDEC standard covers 12 to 14Gb/s" at 2019 (S-GD-08) vs Micron "Up to 16 Gb/s" (S-GD-06) and
   shipping 20 Gb/s (S-GD-10). Spec revisions/vendor bins; quote shipping 14–20 Gb/s.
5. **SK hynix GDDR7 mass-production timing.** 3Q24 (press release) vs Q1 2025 (TweakTown at Computex 2024); search
   snippets only. Not needed for the story.
6. **Rubin CPX memory.** NVIDIA 2025: 128 GB GDDR7 (S-GD-14). GTC 2026: CPX pulled (S-GD-16). Kuo, Sept 2026: revived
   with 168 GB HBM4 (S-GD-17, analyst, not NVIDIA). Video must say "announced with GDDR7 (Sept 2025); later pulled; an
   analyst reports a revival with HBM4" and date each.
7. **Samsung 24 Gb efficiency baseline.** Some press say +30 % vs GDDR6; Samsung's footnote says vs its 16 Gb GDDR7
   (S-GD-20). Use Samsung's own baseline.
8. **Rubin CPX 128 GB arithmetic.** 128 GB on a 512-bit bus (SemiAnalysis estimate) needs 32 x 4 GB (32 Gb dies,
   clamshell), not yet a shipping GDDR7 density in 2026; 3 GB devices would give 96 GB. Either the bus estimate or the
   die assumption is off. Flag; do not show CPX bus width as fact.


### hbm

- **HBM3E JEDEC status.** No JEDEC HBM3E document (e.g. JESD238A/B) was found. Tom's Hardware (2024) said HBM3E "still
  has not been formally published by JEDEC" (search snippet). Use: "HBM3E is a vendor speed extension of JEDEC HBM3
  (JESD238)". Some press calls HBM4 "JESD238" (an error; HBM4 is JESD270-4 [S-HBM-01]).
- **HBM4 pin rate.** JEDEC 8 Gb/s [S-HBM-01] vs vendor 10 (SK hynix), >11 (Micron), 11.7-13 (Samsung) [S-HBM-10,
  -08, -09] vs shipping Rubin 9.375 Gb/s [S-HBM-24]. Use JEDEC 8 Gb/s as the standard, show vendor claims as claims,
  and Rubin's 9.375 as what ships in the flagship product.
- **Rubin bandwidth.** 22 TB/s (GTC 2026; and 22.2 TB/s at CES 2026, TweakTown snippet) vs 19.2 TB/s shipping spec
  [S-HBM-24]. Use 19.2 TB/s (shipping, Oct 2026).
- **B300 stack count.** NVIDIA's blog body says "Eight 12-Hi stacks" but its update note mentions "12 HBM stacks"
  [S-HBM-23]. Use eight 12-high stacks: 8 x 36 GB = 288 GB and 8 x 1024 = 8,192 bits, both as published.
- **HBM2 per-stack energy.** 3.97 pJ/bit (intro) vs 3.92 pJ/bit (Section 2.1, "including ECC overhead"), same paper
  [S-HBM-12]. Use 3.9 pJ/bit spoken; show 3.92 with the breakdown. Patsnap's "HBM3E 7-9 pJ/bit" and "HBM1 35-40
  pJ/bit" are unsourced and rejected.
- **HBM3 bandwidth on SK hynix slide.** STH lists HBM3 at 717 GB/s (5.6 Gb/s) [S-HBM-15] vs JEDEC 819 GB/s [S-HBM-02].
  Both true: 717 is SK hynix's first HBM3 product bin; use 819 for the standard.
- **HBM3E vs HBM4 footprint / die size.** STH: HBM3E base 10 x 11 mm, HBM4 12.4 x 11 (also a 12.8 x 11 part)
  [S-HBM-15]; vlsi.kr: Samsung HBM3E die 11 x 11 mm and HBM4 die 12.8 x 11 mm [S-HBM-14]. Vendors differ; use "about
  11 x 11 mm growing to about 12.5-13 x 11 mm"; derived densities are uncertain by ~10 %.
- **MR-MUF vs TC-NCF thermal.** SK hynix sources say MR-MUF has better thermal performance [S-HBM-18, S-HBM-36]; SK
  hynix's own Hot Chips 2026 slide lists TC-NCF as "low thermal resistivity" and MR-MUF as "higher thermal resistivity"
  [S-HBM-15]. Context differs (material vs whole-stack result). Do not put a thermal winner on screen.
- **Package height.** 720 µm (HBM3/3E JEDEC, per S-HBM-18/-16) vs ~800 µm for 16-high HBM3E (Tom's Hardware snippet).
  Use 720 µm -> 775 µm for the JEDEC limit.
- **HBM vs DDR cost multiple.** 3x or more per GB (SemiAnalysis 2024 [S-HBM-19]) vs 2026 contract prices where
  commodity DDR5 spiked (the decode-chassis notes found DDR5 spot above HBM3E per bit in late 2026; not re-verified
  here). Use wafer-area multiple (3-4x) for the cost argument; treat price ratios as dated.


### beyond

#### CXL and serial memory

1. **CXL added latency.** Expected +70 ns for an ASIC (Intel port measurement plus expected controller, 2022,
   S-BX-01); CoaXiaL assumes +30–50 ns round trip (S-BX-17); measured devices add ~+100–157 ns over socket-local DDR5
   (214–271 ns vs 114–117 ns, S-BX-02); Meta's figure 170–250 ns vs ~100 ns (S-BX-03); Sun et al. "35% longer" to
   "3× longer" than remote-socket DDR5 (S-BX-04). **Use the measured Melody Table 1 values** (named devices anonymised,
   but measured on shipping CPUs), and say "about one extra NUMA hop, ~100–150 ns more"; quote the 25 ns port round
   trip to show that the link itself is a small part.
2. **Pins per DDR channel.** >160 (CoaXiaL, data + ECC pins driven to the CPU, S-BX-17), 250 per two DDR5 channels
   (Intel slide, snippet, S-BX-19), 380 per channel (Microchip blog, S-BX-18, which likely counts every package ball
   including power/ground). **Use ">160 signal pins"** and the 4-pins-per-lane comparison; avoid 380.
3. **Bandwidth convention.** The CXL 3.0 white paper's "256 GB/s for x16" counts both directions (S-BX-05); one
   direction is 128 GB/s. The CXL 4.0 paper's "768 GB/s in each direction" is a bundle of three x16 ports (S-BX-06).
   **Always state per direction**, and note that DDR bandwidth is shared between reads and writes.
4. **"First" CXL cloud deployment.** Astera calls the Nov 2025 Azure preview "the industry's first announced deployment"
   (S-BX-07); Microsoft calls Azure "the first cloud provider" (S-BX-13). Both are previews (private/limited), not GA
   (S-BX-15). **Say "preview since Nov 2025".**
5. **Bandwidth gains from adding CXL.** Micron +24% bandwidth per CPU (4 × CZ120 added to 12 RDIMMs, S-BX-09), SK
   hynix +30% (S-BX-10), Azure 2.3× (compares VMs that differ in more than CXL, S-BX-15). Vendor-run; use only with the
   configuration stated.
6. **Power11 OMI bandwidth.** Press gives ~1,200 GB/s per socket (IT Jungle via search snippet) vs 512 GB/s
   (Raptor wiki, snippet); not needed for the video; use POWER10's 410 GB/s from IBM's slide.

#### PIM, DRAM cell, emerging

1. **HBM-PIM PCU placement**: Tom's Hardware "each memory bank has an embedded PCU" (S-BX-108) vs TechInsights "32 processing units between even/odd bank pairs" (S-BX-117). Samsung's own "Internal memory BW x4" (S-BX-101) and its later remark that LPDDR5X-PIM gives each bank its own PIM "an advancement over HBM-PIM" (S-BX-102) support **one PCU per bank pair**. Use bank pair.
2. **HBM-PIM energy saving**: ">70 %" (launch, S-BX-108), "62 %" system power (Alveo, S-BX-107), "85 %" (HC2023, vs conventional HBM, S-BX-101), ISCA 3.2x system energy efficiency (S-BX-110). Different baselines and workloads. Use the Alveo measurement (~2.5x, -62 % system power) as the one measured customer result, and say "vendor-measured".
3. **GDDR6-AiM compute**: ISSCC title "1TFLOPS" vs HC2024 per-die table "512 GFLOPS" at 1 GHz (S-BX-106). Possibly counting convention (MAC=2 FLOP) or per-die vs per-chip. Use 512 GFLOPS with 512 GB/s internal (same deck, self-consistent at 1 FLOP/B) and footnote the ISSCC figure.
4. **LPDDR5X-PIM speedup**: 3.01x (tokens/s, headline) vs 2.28x (run time) - same experiment, different metrics (S-BX-103). Quote both with metric names.
5. **Name of JEDEC PIM spec**: Tom's "LPDDR6X-PIM" (S-BX-102) vs "LPDDR6-PIM"/"LP6-PIM" (S-BX-103, S-BX-104) and JEDEC "LPDDR6 ... Processing-in-Memory" (S-BX-105). Use "LPDDR6 PIM (in development)".
6. **PrIM speedups**: 93.0x/27.9x (13 benchmarks, abstract) vs 23.2x/10.1x (all 16) (S-BX-111). Use the all-16 averages, or name the subset.
7. **DDR4 tREFI**: the task brief said "tREFI 3.9 us in DDR4/DDR5"; DDR4 is **7.8 us** at <= 85 C (3.9 us only at 85-95 C) (S-BX-124). DDR5 is 3.9 us (S-BX-123).
8. **Cell capacitance**: 25 fF historic guideline (S-BX-131) vs <10 fF D1z/D1a (S-BX-120) vs ~6-7 fF (S-BX-122). Use "under 10 fF, about 6-7 fF in current nodes" with the 2022/2024 dates.
9. **eDRAM vs SRAM size**: IT Jungle says eDRAM "was a bit larger than standard SRAM" (S-BX-143); the common understanding (and the reason eDRAM existed) is that eDRAM is denser per bit. Not resolved with a fetched source (search budget exhausted). Do not quote IT Jungle on density; quote it only for "POWER10 L3 is SRAM".
10. **Micron 32 Gb module speed**: 8000 MT/s (announcement) vs 5600 MT/s (shipping release) (S-BX-127). Not needed for this scope.
11. **Samsung 4F2 schedule**: 2028 production (The Elec via TrendForce, S-BX-132) vs "hasn't publicly committed to any schedule" (S-BX-133). Say "reported".
12. **NVDRAM endurance**: abstract says "10yr reliability (endurance and retention)" (S-BX-141); Blocks & Files gives 10^15 cycles (S-BX-142, snippet). Use the abstract wording.
13. **UPMEM ownership**: CB Insights "acquired by Qualcomm, June 2025" (S-BX-114) with no primary source. Do not use.

#### Flash and SRAM

1. **Optane latency 305 ns vs 346 ns** (S-BX-207). 305 ns is the measured average random load latency in the body (section 1); 346 ns appears in the executive summary without method. Use 305 ns (random) and 169 ns (sequential), with DRAM 81 ns from the same platform; name the platform (Cascade Lake, 256 GB PMMs).
2. **Optane max capacity per socket 3 TB vs 6 TB** (S-BX-207). Section 1 says "A single CPU can host six Optane DC PMMs for a total of 3 TB"; section 2 says "a maximum of 6 TB". 6 × 512 GB = 3 TB, so use 3 TB per socket (the 6 TB likely counts both iMCs twice or two sockets).
3. **Optane 512 GB price $7,816 vs $8,250** (S-BX-210, snippets). Both retailer/partner listings, April 2019. Use "$5.4-7/GB for the 128 GB module", avoid quoting the 512 GB price.
4. **HBF capacity multiple 8-16x vs "up to 8x" vs "more than 14x"** (S-BX-204, S-BX-205 search summary, S-BX-201). 8-16x is SanDisk's fact-sheet wording; "more than 14x" is The Register's comparison with a 36 GB HBM4 stack. Use "512 GB per stack, about 14x a 36 GB HBM stack" with the arithmetic shown.
5. **HBF sampling 2H 2026 vs 2027** (S-BX-204/S-BX-201 vs S-BX-203). The Aug 2026 investor-day slide ("samples: 2027") supersedes. Say "planned; first inference-product samples 2027 (SanDisk, Aug 2026)".
6. **Groq 3 LPU SRAM 500 MB vs 512 MB** (S-BX-234 vs S-BX-233). NVIDIA's own page says 500 MB; Tom's says 512 MB. Use 500 MB (vendor primary); 256 × 500 MB = 128 GB matches the rack spec, 256 × 512 MB = 128 GiB also matches — so both may be the same quantity in decimal vs binary units.
7. **WSE-3 bandwidth 21 vs 21.6 PB/s** (S-BX-238/S-BX-237 vs The Register snippet). Use 21 PB/s (Cerebras' own blog).
8. **Cerebras "7,000x H100"** vs arithmetic 6,364x (21 PB/s ÷ 3.3 TB/s). Quote the two absolute numbers, not the ratio.
9. **Groq 70B chip count: 576 demo vs ~305-609 by arithmetic** (S-BX-231, S-BX-230). The 576 was a demo system size (8-9 racks), not a minimum. Use "hundreds of chips; the 2023 demo used 576".
10. **Groq gen-1 foundry**: GlobalFoundries is asserted only by a LinkedIn post; Groq's brief says only "14nm". Say "14 nm" without foundry.
11. **TSMC N2 bitcell 0.0175 µm² vs a decode-chassis note citing 0.021 for N2** (lead). S-BX-245 (Wikipedia citing TechInsights IEDM 2024 and Tom's) gives 0.0175; the 38.1 Mb/mm² macro (S-BX-243) is consistent with some shrink over the ≈31.8 Mb/mm² N3E figure. Use 0.0175 µm² as "reported", with 38.1 Mb/mm² as the paper-backed number.
12. **3 nm 38 Mb/mm² (ISSCC 2025, dual-rail FinFET) vs ≈31.8 Mb/mm² N3E (lead)**: different designs and possibly different foundry/cell; affiliation not visible. Prefer N2 38.1 (TSMC, paper) for "best macro density" and do not claim N3E = 31.8 without re-verification.
13. **d-Matrix SRAM per chiplet (256 MB vs 1 GB) and LPDDR5 vs LPDDR5X** (S-BX-239 snippets). Use only "2 GB SRAM + up to 256 GB LPDDR per card" if at all.
14. **Micron 9650 vs Samsung PM1763 "first PCIe 6.0 SSD"**: Micron mass production Feb 2026, Samsung July 2026 (S-BX-211, S-BX-212); both are fine to cite with dates; avoid "first".


### crosscut

| Topic | Values | Use | Why |
|---|---|---|---|
| HBM pJ/bit | HBM2 3.97 (S-XC-01, model, dynamic, interposer link incl.); HBM3E 6.9 measured on H200 (S-XC-04, incl. standby/refresh, 94 % utilization); HBM4 model 6.2–6.7 (S-XC-04) | Show both with scope; use 6.9 for "what an HBM3E GPU pays per bit delivered", 3.97 for "the breakdown of where it goes" | Different scope and generation; HBM3E runs at 3× the pin rate and 12-high stacks with higher background power. No vendor publishes an absolute HBM3E/HBM4 pJ/bit. |
| GDDR5 pJ/bit | 14.0 (S-XC-01, system incl. both ends) vs 8.0 for GDDR5X device (S-XC-07) | Device numbers for device comparisons; 14 for "system" | Scope differs (device vs whole interface). |
| Trade ratio | ~3× (Micron Hot Chips 2026, SEDaily, ijiwei); 4× (Commercial Times 2025-12); 2.5–2.9× implied by TrendForce shares | "about 3×, rising toward 4× for HBM4/4E" | Multiple independent ~3× sources; 4× is a single press report of "industry experts". |
| HBM per-bit premium | ~5× (Micron, Aug 2026); 5.7× (2025F) and 7.0× (2026F) implied by TrendForce revenue/bit shares (Oct 2025); but TrendForce says DDR5 64GB RDIMM revenue *per wafer* overtook HBM in 1Q26, which with a 3× trade ratio means the per-bit premium fell below ~3× in 1Q26; Dec 2026 DDR5 spot ($26–43/GB) exceeds HBM3E LTA ($12–13/GB) | State the premium as regime-dependent: ~5× in normal times, inverted on the spot market in late 2026 | HBM is sold on annual contracts negotiated a year ahead; commodity DRAM reprices quarterly (contract) or daily (spot). |
| Vera Rubin HBM4 bandwidth | 22 TB/s per GPU, 1,580 TB/s rack (US page) vs 19.2 TB/s, 1,400 TB/s (EU page, snippet) | 22 TB/s with "preliminary" | NVIDIA marks specs preliminary; US page fetched in full. |
| 1Q26 contract increase | +55–60 % (Jan forecast) vs +90–95 % (Feb revision); later reports of ~93–98 % actual (iconnect007 snippet) | +90–95 % (TrendForce revision, full text) | Most recent primary-source forecast seen. |
| HBM share of DRAM capacity 2026 | 22 % wafer input end-2026 (TrendForce) vs "about 20 % currently" (Samsung, Sep 2026) | ~20 % | Consistent within the difference of "end of year" vs "current" and capacity vs input. |

---


