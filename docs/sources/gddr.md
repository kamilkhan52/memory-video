# GDDR family: landscape notes (family code GD)

Written 2026-12-15 by the GDDR landscape agent. Fragment: `data/fragments/gddr.yaml`.
Scope: GDDR5/5X (history), GDDR6 (JESD250), GDDR6X (Micron, not JEDEC), GDDR7 (JESD239), clamshell, GPU/console/AI
configurations, energy, price, board-level mechanisms (point-to-point, termination, PAM3/PAM4, training, beachfront).

Access note: the JEDEC standards JESD250 (GDDR6) and JESD239 (GDDR7) need an account; they were **not** read. GDDR7 spec
facts come from the JEDEC press release (public), vendor documents and press. The web-search budget ran out part-way
through (shared across agents); some items below are therefore "search snippet only" and are marked.

## Sources

**S-GD-01.** JEDEC press release "JEDEC Publishes GDDR7 Graphics Memory Standard", 2024-03-05 (Arlington, VA). Reprint
on Design & Reuse: https://www.design-reuse.com/news/55819/jedec-gddr7-graphics-memory-standard.html. Access: full text
(reprint; Business Wire original https://www.businesswire.com/news/home/20240305637931/en/ returned 403). Quotes:
"JESD239 Graphics Double Data Rate (GDDR7) SGRAM"; "double the bandwidth over GDDR6, reaching up to 192 GB/s per
device"; "number of independent channels doubles from 2 in GDDR6 to 4 in GDDR7"; "Support for 16 Gbit to 32 Gbit
densities"; "on die ECC (ODECC) with real time reporting"; "Error check and Scrub"; "command address parity with command
blocking (CAPARBLK)"; PAM3 "improves the signal to noise ratio (SNR) for high frequency operation"; training uses "core
independent" LFSR patterns.

**S-GD-02.** ServeTheHome, "JEDEC published the GDDR7 spec paving the way for more memory bandwidth", 2024-03,
https://www.servethehome.com/jedec-published-the-gddr7-spec-paving-the-way-for-more-memory-bandwidth/. Access: full
text. Restates the release; adds: densities "16 Gbit to 32 Gbit, including a 2-channel mode that doubles system
capacity"; "data poison"; "Core-independent LFSR training patterns use eye masking and error counters".

**S-GD-03.** Tom's Hardware, "GDDR7 graphics memory standard published by JEDEC — next-gen graphics cards to get up to
192 GB/s of bandwidth per device", 2024-03-05,
https://www.tomshardware.com/pc-components/gpus/gddr7-graphics-memory-standard-published-by-jedec-next-gen-graphics-cards-to-get-up-to-192-gbs-of-bandwidth-per-device.
Access: full text. Quotes: "GDDR7 will use three levels of signaling (-1, 0, +1) to transmit three bits of data per two
cycles, aka PAM3 signaling"; "double the number of independent channels (four versus two in GDDR6)"; 192 GB/s per
device = 48 Gb/s per pin.

**S-GD-04.** AnandTech, "JEDEC Publishes GDDR7 Memory Spec: Next-Gen Graphics Memory Adds Faster PAM3 Signaling &
On-Die ECC", 2024-03-05, https://www.anandtech.com/show/21287 (site now redirects; archive not reachable). Access:
**search snippet only**. Snippets: "JEDEC has kept the 256-bit per channel prefetch of GDDR5 and GDDR6, making GDDR7 a
32n prefetch design"; ODECC corrects all 1-bit errors, detects all 2-bit errors, 3-bit detection 99.3 %; "the GDDR7
standard itself leaves room for even higher data rates – up to 48 Gbps/pin"; capacities "up to 64 Gbit" (via Wikipedia,
S-GD-05). Use only where marked.

**S-GD-05.** Wikipedia, "GDDR7 SDRAM" and "GDDR6 SDRAM", accessed 2026-12-15,
https://en.wikipedia.org/wiki/GDDR7_SDRAM, https://en.wikipedia.org/wiki/GDDR6_SDRAM. Access: full text (secondary;
used only for leads and for GDDR6W/console-free history). Quotes: "PAM-3 transfers three bits in two cycles"; GDDR7
"chip capacities up to 64 Gbit" (citing AnandTech); Samsung GDDR7 "will operate on 1.2V", a 1.1 V version planned;
GDDR6 "finalized specification was published by JEDEC in July 2017"; "GDDR6X consumes 15% less power per transferred bit
than GDDR6"; GDDR6X "had not been standardized by JEDEC yet"; GDDR6W (Samsung, 2022-11-29): 22 Gb/s, 64 I/O, 32 Gb per
package, FOWLP, 0.7 mm thick.

**S-GD-06.** Micron TN-ED-03 "GDDR6: The Next-Generation Graphics DRAM", Rev. A 11/17,
https://mouser.com/pdfDocs/tned03_gddr6-4.pdf. Access: full text (PDF, text extracted locally). Quotes (Table 1):
GDDR5 "Up to 8 Gb/s", GDDR5X "Up to 12 Gb/s", GDDR6 "Up to 16 Gb/s"; GDDR6 density "8Gb, 16Gb (32Gb)"; VDD/VDDQ "1.35V,
1.25V" ("initially 1.35V; 1.25V at reduced data rates"), VPP 1.8 V; channel count 1/1/2; access granularity "2 ch x 32
bytes"; burst length 8 / 16/8 / 16; package "BGA-180 14mm x 12mm 0.75mm ball pitch"; I/O width "2 ch x 16/x8"; CRC
"2x CRC-8"; VREFD "Internal per pin"; DFE "1-tap DFE". Text: "GDDR6 keeps the same 16n prefetch of GDDR5X but logically
splits the 32-bit data interface into two 16-bit channels"; "an internal array cycle time of 1ns equals a data rate of
16 Gb/s"; clamshell: "two devices are assembled on the top and bottom on the PCB in a clamshell configuration ... an
elegant way to double the density per memory channel as seen by the memory controller ... The 32-bit data bus from the
memory controller is split, with 16 bits routed point-to-point (P2P) to the top and bottom devices"; "Channel A and B
command/address pins are routed point-to-two-point (P22P) to both devices"; "VDDQ terminated signaling means that each
signal line driven LOW draws a static current of 13.5mA (1.35V / (60+40) ohm); however ... a signal line driven HIGH
draws no static current"; termination "60/40 ohms (as per GDDR5X) and 48/40 ohms"; "GDDR6 adds a so-called 1-tap
decision feedback equalization (DFE)"; "Output driver equalization function (TX EQ) has also been added"; per-pin VREFD
"step size ... 0.5% of VDDQ"; pins: "61 pins with GDDR5 ... to 74 pins with GDDR6 (2x 20 data, 2x 12 CA, 2 CK, 2x 4
WCK)"; QDR WCK mode "does not require the designer ... to route an 8 GHz WCK clock"; 16 banks (per-bank refresh "two of
the 16 banks").

**S-GD-07.** Micron (W. Spirkl), "GDDR Memory Enabling AI and High Performance Compute", NVIDIA GTC 2019 S9968,
2019-03-20, https://developer.download.nvidia.com/video/gputechconf/gtc/2019/presentation/s9968-gddr-memory-enabling-ai-and-high-performance-compute-presented-by-micron.pdf.
Access: full text (PDF). Quotes: GDDR6 "Signaling POD135"; GDDR5 "POD15 / POD135"; GDDR6 density "8Gb – 32Gb"; "GDDR6
20 Gbps Data Eye – Measured performance beyond the specification"; bandwidth table "GDDR6 16 [Gbps] 12 [comp.] 32
[lanes] 384 [bit] 768 [GB/s]" and "HBM2 2 4 1024 4096 1024"; RTX 2080 Ti "384 bit bus @14Gb/s/pin, 672GB/s"; memory
options slide: HBM "Maximum bandwidth • Complex • Costly", GDDR "High performance • High bandwidth • Cost efficient".

**S-GD-08.** T. Hollis et al. (Micron), "16Gb/s and Beyond with Single-Ended I/O in High-Performance Graphics Memory",
Signal Integrity Journal, 2019-01-01,
https://www.signalintegrityjournal.com/articles/1057-gbs-and-beyond-with-single-ended-io-in-high-performance-graphics-memory.
Access: full text. Quotes: "Presently the official GDDR6 JEDEC standard covers a range from 12 to 14Gb/s"; GDDR5X "per-pin
data rates of up to 11.4 Gb/s"; "training and calibration of the interface timing and voltage margins has become
essential"; at 16 Gb/s on the baseline channel "the received data eye is completely closed, even after equalization"
(before back-drilling); vertical eye "428.16mV and 269.65mV with and without back drilling"; channel "relatively
loss-less", so reflections from imperfect termination dominate; DBI lowers SSO noise "while lowering signaling power".

**S-GD-09.** NVIDIA, "NVIDIA RTX Blackwell GPU Architecture" whitepaper, v1.1, 2025,
https://images.nvidia.com/aem-dam/Solutions/geforce/blackwell/nvidia-rtx-blackwell-gpu-architecture.pdf. Access: full
text (8.3 MB PDF). Quotes: GB202 "a 512-bit memory interface with sixteen 32-bit memory controllers"; "The GeForce RTX
5090 ships with 28 Gbps GDDR7 memory and delivers 1.792 TB/sec peak memory bandwidth, while the GeForce RTX 5080 ships
with 30 Gbps GDDR7 memory, delivering 960 GB/sec"; "The transition from PAM4 signaling (4 levels delivering 2 bits per
cycle) in GDDR6X to PAM3 signaling (3 levels delivering 1.5 bits per cycle) in GDDR7, combined with an innovative
pin-encoding scheme, allows GDDR7 to achieve a significantly enhanced signal-to-noise ratio (SNR)"; "doubles the number
of independent channels with minimal I/O density overhead"; "ECC ... is built into the DRAM die itself and is always
enabled on GeForce RTX GPUs with GDDR7 memory. Single-bit error correction (SEC) is supported"; "EDR (Error Detection and
Replay)"; "The GeForce RTX 4080 shipped with 22.4 Gbps GDDR6X memory"; table: RTX 3090 24 GB GDDR6X 384-bit 19.5 Gbps
936 GB/s 628.4 mm2; RTX 4090 24 GB GDDR6X 384-bit 21 Gbps 1008 GB/s 608.5 mm2; RTX 5090 32 GB GDDR7 512-bit 28 Gbps
1792 GB/s, TGP 575 W, die 750 mm2; "leveraging GDDR7's fast-wakeup clocking architecture. Now the entire memory clock
tree can be gated".

**S-GD-10.** NVIDIA, "NVIDIA RTX Blackwell PRO GPU Architecture" whitepaper v1.1, 2025,
https://www.nvidia.com/content/dam/en-zz/Solutions/design-visualization/quadro-product-literature/pdf/NVIDIA-RTX-Blackwell-PRO-GPU-Architecture-v1_1.pdf.
Access: full text. Quotes: RTX PRO 6000 Blackwell Workstation and Server Editions "both ship with 96GB of 28 Gbps GDDR7
memory and delivers 1.792 TB/sec"; "The RTX PRO 6000 GPUs use the full GB202 GPU"; table: RTX 6000 Ada "48 GB GDDR6,
384-bit, 20 Gbps, 1008 GB/sec"; RTX A6000 "48 GB GDDR6 384-bit 19.5 Gbps 936 GB/sec"; RTX PRO 6000 "96 GB GDDR7
512-bit 28 Gbps 1792 GB/sec".

**S-GD-11.** NVIDIA GeForce compare page, accessed 2026-12-15,
https://www.nvidia.com/en-us/geforce/graphics-cards/compare/. Access: full text. RTX 5090 "32 GB GDDR7 512-bit 1792
GB/sec"; RTX 5080 "16 GB 256-bit 960 GB/sec"; RTX 5070 "12 GB 192-bit 672 GB/sec"; RTX 5060 Ti "16 GB / 8 GB GDDR7
128-bit 448 GB/sec"; RTX 3090 "24 GB GDDR6X 384-bit".

**S-GD-12.** NVIDIA RTX PRO 6000 Blackwell product page, accessed 2026-12-15,
https://www.nvidia.com/en-us/products/workstations/professional-desktop-gpus/rtx-pro-6000/. Access: full text. "96 GB
GDDR7 with error-correcting code (ECC)"; "1792 GB/sec"; 600 W max.

**S-GD-13.** TweakTown, "NVIDIA's new RTX PRO 6000 Blackwell PCB with double-sided 96GB GDDR7 detailed", 2025,
https://www.tweaktown.com/news/104854/nvidias-new-rtx-pro-6000-blackwell-pcb-with-double-sided-96gb-gddr7-detailed/index.html.
Access: **search snippet only**. "Each GDDR7 module is 3GB, with 16 x 2 x 3GB = 96GB in total". Consistent with
S-GD-10 (512-bit = 16 x32 positions) and S-GD-12.

**S-GD-14.** NVIDIA press release "NVIDIA Unveils Rubin CPX: A New Class of GPU Designed for Massive-Context
Inference", 2025-09-09,
https://nvidianews.nvidia.com/news/nvidia-unveils-rubin-cpx-a-new-class-of-gpu-designed-for-massive-context-inference.
Access: full text. Quotes: "It features 128GB of cost-efficient GDDR7 memory to accelerate the most demanding
context-based workloads"; "up to 30 petaflops of compute with NVFP4 precision"; "Vera Rubin NVL144 CPX platform packs 8
exaflops of AI performance and 100TB of fast memory in a single rack", "1.7 petabytes per second of memory bandwidth";
"expected to be available at the end of 2026".

**S-GD-15.** SemiAnalysis, "Another Giant Leap: The Rubin CPX Specialized Accelerator & Rack", 2025-09-10,
https://newsletter.semianalysis.com/p/another-giant-leap-the-rubin-cpx-specialized-accelerator-rack. Access: full text
(free portion). Quotes: "Instead of HBM, Rubin CPX will have 128GB of GDDR7 DRAM"; "Memory speeds will likely be at
32Gbps with a 512-bit bus"; "2TB/s of memory bandwidth per Rubin CPX compared to 20.5TB/s of memory bandwidth per R200";
"Switching from using HBM to cheaper GDDR7 memory reduces the cost per GB by more than 50%"; "avoiding HBM and only have
a single reticle-sized die without any I/O chiplets means CoWoS packaging is not required"; chip "only around 800W",
"880W in total when factoring in the whole module which contains the GDDR7 memory"; prefill should be "skinny on memory
bandwidth and relatively fat on compute".

**S-GD-16.** Tom's Hardware, "Nvidia removes Rubin CPX accelerators from its roadmap — Groq 3 LPUs take center stage
as CPX is removed", 2026-03 (GTC 2026),
https://tomshardware.com/pc-components/gpus/nvidia-removes-rubin-cpx-accelerators-from-its-roadmap-groq-3-lpus-take-center-stage-as-cpx-is-removed;
with ServeTheHome GTC 2026 coverage
https://www.servethehome.com/decoding-the-future-of-inference-at-nvidia-groq-lpus-join-vera-rubin-platform-for-low-latency-inference/2/
and G. Lockwood's notes https://glennklockwood.com/garden/processors/rubin-cpx (full text: "By GTC26: Cancelled",
page dated 2026-04-01). Access: Tom's/STH **search snippet only** (body did not load). Snippet: NVIDIA VP Ian Buck: "we've
pulled CPX" to focus on LPU-based decode, "we'll be thinking about CPX more in the next generation".

**S-GD-17.** Hardware Busters, "NVIDIA revives Rubin CPX with HBM4, ditching the cheap GDDR7 that justified it",
2026-09-01,
https://hwbusters.com/news/nvidia-revives-rubin-cpx-with-hbm4-ditching-the-cheap-gddr7-that-justified-it/. Access: full
text. Quotes: "Kuo puts the revived CPX at 168 GB of HBM4, against 288 GB on a standard Rubin part"; "The GDDR7 is
gone"; "Kuo is reporting supply-chain intelligence, not an NVIDIA announcement"; "NVIDIA has said nothing publicly".
(TechPowerUp 2026-09-01 https://www.techpowerup.com/352213/ reports the same; 403.)

**S-GD-18.** Micron press release "Micron Samples Next-Gen Graphics Memory for Gaming and AI", 2024-06-04,
https://investors.micron.com/news-releases/news-release-details/micron-samples-next-gen-graphics-memory-gaming-and-ai.
Access: full text. Quotes: "32 Gb/s high-performance memory in a power-optimized design"; "1β (1-beta) DRAM"; "over 1.5
TB/s of system bandwidth" (footnote: "based on a 384-bit memory bus width"); "a greater than 50% power-efficiency
improvement compared to GDDR6" (footnote: "Burst read power-efficiency comparison between GDDR7 and GDDR6"); "the new
sleep mode reduces standby power by up to 70%"; "reduces response time by up to 20% for generative AI workloads"
(footnote: expected, from higher bandwidth).

**S-GD-19.** SK hynix press release "SK hynix Enhances Leadership in Graphics Memory With Introduction of Industry's
Best GDDR7", 2024-07-29 (via Nasdaq/PR Newswire
https://www.nasdaq.com/press-release/sk-hynix-enhances-leadership-graphics-memory-introduction-industrys-best-gddr7-2024;
Tom's Hardware https://www.tomshardware.com/pc-components/gpus/sk-hynix-announces-its-gddr7-memory-touting-60-faster-speeds-50-improved-power-efficiency).
Access: **search snippet only** (timeouts/403). Snippets: base speed 32 Gb/s, "can reach 40Gbps depending on
conditions"; "50% in power efficiency" vs previous generation, attributed to packaging that improves heat dissipation;
mass production 3Q24; ">1.5 TB" per second with a high-end GPU.

**S-GD-20.** Samsung newsroom "Samsung Develops Industry's First 24Gb GDDR7 DRAM for Next-Generation AI Computing",
2024-10-17, https://news.samsung.com/global/samsung-develops-industrys-first-24gb-gddr7-dram-for-next-generation-ai-computing;
and Samsung product page https://semiconductor.samsung.com/dram/gddr/gddr7/k4vcf325zc-sc32/. Access: newsroom **search
snippet only** (timed out); product page full text (archived notice "As of July 31, 2025, this page is no longer
available"). Snippets: 24 Gb, "up to 42.5Gbps, depending on the usage environment", 5th-generation 10 nm-class, "50%
higher cell density" in the same package, power efficiency "over 30%" better than Samsung's 16 Gb GDDR7 (footnote,
internal measurement), clock control management and "dual VDD design", commercialization early 2025. Product page:
"up to 30%" power efficiency and "11% reduction in thermal resistance" vs GDDR7 16Gb; "industry's first application of
PAM3 signaling" (Samsung claim).

**S-GD-21.** TrendForce News, "Micron Enters 3GB GDDR7 Race with Production Underway but Still Trails in Speed",
2026-04-21,
https://www.trendforce.com/news/2026/04/21/news-micron-enters-3gb-gddr7-race-with-production-underway-but-still-trails-in-speed/.
Access: full text. Quotes: Micron "24Gb (3GB) GDDR7 modules, rated at both 28 GT/s and 32 GT/s ... the faster 32 GT/s
version remains in the sampling phase"; Micron 3 GB ICs "speeds of up to 36 Gbps"; "Samsung's latest solutions push as
high as 42.5 Gbps"; "SK hynix's current lineup scales to 40 Gbps", next generation "targeting speeds of up to 48 Gbps";
"all three major memory vendors now rolling out 3GB GDDR7 chips"; "the GeForce RTX 5080 runs its memory at around 30
Gbps"; RTX 5090 "at a more conservative 28 Gbps".

**S-GD-22.** SK hynix ISSCC 2026 paper preview: TechPowerUp "SK hynix to showcase 48 Gb/s 24 Gb GDDR7 memory at ISSCC
2026", 2025-11-27, https://www.techpowerup.com/343365/; QQ News https://news.qq.com/rain/a/20251127A03LOR00. Access:
**search snippet only**. Paper title: "A 48Gb/s 24Gb GDDR7 DRAM for Mid-Range Inference AI with Symmetric 2CH-Mode
Operation, Clock-Path Optimization, and RAS Features"; 192 GB/s per device vs 112 GB/s at 28 Gb/s.

**S-GD-23.** M. O'Connor et al. (NVIDIA/UT Austin/Stanford), "Fine-Grained DRAM: Energy-Efficient DRAM for Extreme
Bandwidth Systems", MICRO-50, 2017-10, https://www.cs.utexas.edu/~skeckler/pubs/MICRO_2017_Fine_Grained_DRAM.pdf.
Access: full text. Quotes: Fig. 1a: "GDDR5 14.0pJ/bit", "HBM2 3.9pJ/bit"; "The energy to access a bit in HBM2 is
approximately 3.97 pJ/bit, and ... it consists largely of data movement energy ... and activation energy ...; the I/O
energy accounts for the small remainder"; on-die datapath "2.24 pJ/bit", interposer I/O "0.3 pJ/bit", activation "1.21
pJ/bit"; "HBM2 over off-chip GDDR5 memories have allowed modern GPUs to approach a terabyte-per-second of memory
bandwidth at comparable power to previous GPUs that provided less than half the bandwidth using GDDR5".

**S-GD-24.** C. Gao, T. Delbruck, S.-C. Liu, "Spartus: A 9.4 TOp/s FPGA-based LSTM Accelerator...", IEEE TNNLS 2022,
arXiv:2108.02297v5, https://arxiv.org/pdf/2108.02297. Access: full text. Table VII "Access Energy/Bit (pJ)": "DDR3 20.3
... GDDR6 5.5 [43] HBM2 3.9 [44]" where [43] = Micron TN-ED-03 and [44] = O'Connor 2017. (The 5.5 pJ/bit does not
appear in the TN-ED-03 Rev. A text we read; it may come from a figure or later revision. Treat as secondary.)

**S-GD-25.** Micron GDDR6X disclosures as reported: Tom's Hardware "Micron Reveals GDDR6X Details..." (2020-08),
https://www.tomshardware.com/news/micron-reveals-gddr6x-details-the-future-of-memory-or-a-proprietary-dram; AnandTech
"Micron Spills on GDDR6X: PAM4 Signaling For Higher Rates, Coming to NVIDIA's RTX 3090", 2020-08,
https://www.anandtech.com/show/15978; Tom's Hardware "Micron 16Gb GDDR6X With 24 Gbps May Debut Alongside Nvidia Ada"
https://www.tomshardware.com/news/micron-gddr6x-24gbps-coming. Access: **search snippet only** (bodies did not load).
Snippets: PAM4 two bits per symbol, 19–21 Gb/s, "up to 84 GB/s per chip"; Micron device energy "about 7.25 pJ/bit for
GDDR6X versus 7.5 for GDDR6" (AnandTech labelled it per byte: unit conflict); "sub-receivers" needed to read PAM4;
Micron "executing its product roadmap to produce 24 Gbps GDDR6X"; "15% better power efficiency".

**S-GD-26.** Semiconductor Engineering (E. Sperling), "DRAM Tradeoffs: Speed Vs. Energy", 2019-07-31,
https://semiengineering.com/dram-tradeoffs-speed-vs-energy. Access: full text. Graham Allan (Synopsys): HBM2E "on the
order of 60+ gigabytes per second per millimeter of die edge"; "You can only get about a sixth of that for GDDR6"; "about a
tenth of that with LPDDR5". Marc Greenberg (Cadence): "HBM is the clear winner on energy per bit". Tien Shiah (Samsung):
the highest-end GDDR configuration, ~12 chips around the GPU, is "very high-power-consuming, very real-estate-expensive".

**S-GD-27.** Semiconductor Engineering, "HBM2 Vs. GDDR6: Tradeoffs In DRAM", 2019-06-13,
https://semiengineering.com/hbm2-vs-gddr6-tradeoffs-in-dram. Access: full text. Ferro (Rambus): HBM customers "a little
bit surprised at the overall cost of the system"; "the cost of the interposer and warpage of the interposer and heat".

**S-GD-28.** TrendForce News, "AI Reportedly to Consume 20% of Global DRAM Wafer Capacity in 2026; HBM, GDDR7 Lead
Demand", 2025-12-26,
https://www.trendforce.com/news/2025/12/26/news-ai-reportedly-to-consume-20-of-global-dram-wafer-capacity-in-2026-hbm-gddr7-lead-demand/.
Access: full text (relays Commercial Times). Quote: "1GB of HBM consumes 4x the capacity of standard DRAM, while GDDR7
requires 1.7x."

**S-GD-29.** TrendForce News, "NVIDIA's RTX 50 Super Refresh Faces Launch Uncertainty as 3GB GDDR7 Reportedly Costs 3x
More than 2GB", 2026-07-20,
https://www.trendforce.com/news/2026/07/20/news-nvidias-rtx-50-super-refresh-faces-launch-uncertainty-as-3gb-gddr7-reportedly-costs-3x-more-than-2gb/.
Access: full text (relays VideoCardz/Tom's Hardware). Quotes: "each 3GB GDDR7 chip is currently priced at around
US$60–70"; "roughly US$20 for a conventional 2GB module".

**S-GD-30.** Tom's Hardware, "GDDR6 VRAM Prices Plummet: 8GB of Memory Now Costs $27", 2023-06,
https://www.tomshardware.com/news/gddr6-vram-prices-plummet. Access: **search snippet only**. DRAMeXchange spot: 8 Gb
GDDR6 IC "$3.364", i.e. 8 GB ≈ $27; 2021–22 peak about $13 per 8 Gb IC (Wccftech). Spot is not contract.

**S-GD-31.** TrendForce press release 2026-09-30, https://www.trendforce.com/presscenter/news/20260930-13258.html
(via iconnect007 summaries). Access: **search snippet only**. "GDDR7 demand ... continues to be driven primarily by AI
chips"; "suppliers continue to scale back GDDR6 production while gradually exiting the market"; graphics DRAM supply
constrained so "GDDR6/7 prices rise alongside broader DRAM pricing". TrendForce 2026-09-24 (search snippet): Micron
reportedly ends 2 GB GDDR7.

**S-GD-32.** PlayStation 5 specifications (Sony, 2020-03-18) as tabulated by Gematsu
https://www.gematsu.com/2020/03/ps5-technical-specifications-announced and TechPowerUp GPU database
https://techpowerup.com/gpu-specs/playstation-5-gpu.c3934. Access: **search snippet only**. "16GB GDDR6/256-bit",
"448GB/s"; memory clock 1750 MHz (14 Gb/s). PS5 Pro (Tom's Hardware 2024-09
https://www.tomshardware.com/video-games/console-gaming/ps5-pro-confirmed-new-playstation-will-cost-dollar69999-on-november-5-with-larger-gpu-and-pssr-upscaling;
PCGH teardown report): 18 Gb/s, 576 GB/s, same 16 GB, plus 2 GB DDR5 for the OS (teardown) — search snippet only.

**S-GD-33.** Xbox Series X: Windows Central spec sheet https://windowscentral.com/xbox-series-x-specs; AnandTech review
https://www.anandtech.com/show/16217/the-xbox-series-x-review-ushering-in-next-gen/2; ISSCC 2021 paper 3.1 slides
(Paternoster, Microsoft) https://en.wikichip.org/w/images/5/5d/ISSCC2021_3.1_XSX_Paternoster_slides.pdf. Access: **search
snippet only**. "10 GB @ 560 GB/s, 6GB @ 336 GB/s"; AnandTech: "different channels of memory addressing different amounts
of memory by virtue of using different GDDR6 chip sizes"; ISSCC slides: "high memory interleave – 560 GB/s" / "low memory
interleave – 336 GB/s"; 320-bit bus.

**S-GD-34.** AMD Radeon RX 9070 XT (RDNA 4), launched 2025-03-06, AMD page
https://www.amd.com/en/products/graphics/desktops/radeon/9000-series/amd-radeon-rx-9070xt.html (timed out) and press
(Tom's Hardware review https://www.tomshardware.com/pc-components/gpus/amd-radeon-rx-9070-xt-review). Access: **search
snippet only**. "16GB of GDDR6"; 64 MB Infinity Cache; 357 mm2, 304 W. Bus width 256-bit and 20 Gb/s (640 GB/s) are
widely reported but were **not** confirmed in a fetched source this session.

## Facts by type

All per-device numbers are for a 32-bit (x32) device unless stated. Bandwidth = pins x Gb/s / 8.

### GDDR5 (history) — JESD212 (2009) [JEDEC, via S-GD-23 reference list]
- 8n prefetch; one 32-bit channel; 32-byte access; BL8; up to 8 Gb/s; 170-ball BGA 14x12 mm 0.8 mm pitch; VDD/VDDQ 1.5 V
  or 1.35 V; signalling POD15/POD135 [vendor spec, S-GD-06, S-GD-07].
- x16 (clamshell) mode already existed [vendor spec, S-GD-06].
- Energy: 14.0 pJ/bit (system-level DRAM access energy, NVIDIA figure) [paper, S-GD-23].
- Consoles: PS4 8 GB GDDR5 on 256-bit, 176 GB/s [press, search snippet in S-GD-32 search; not re-verified].

### GDDR5X (history) — JESD232A (2016) [JEDEC, via S-GD-23 refs]
- 16n prefetch, 64-byte access, BL16/8, up to 12 Gb/s in spec, shipped up to 11.4 Gb/s; 190-ball 0.65 mm pitch; VPP 1.8 V
  [vendor spec, S-GD-06; S-GD-08]. Micron the only supplier (not stated in a fetched source; gap).

### GDDR6 — JESD250 (published July 2017) [JEDEC via S-GD-05, S-GD-06]
- Organisation: two independent 16-bit channels per x32 device; each channel has its own CA bus; 16n prefetch; BL16;
  32 bytes per channel access; 16 banks per channel [vendor spec, S-GD-06].
- Pseudo-channel mode: 8 of 12 CA pins shared, 64-byte effective access [vendor spec, S-GD-06, S-GD-07].
- Pin rate: JEDEC range at publication 12–14 Gb/s [paper/vendor, S-GD-08]; Micron 16 Gb/s parts; 20 Gb/s in RTX 6000 Ada
  [vendor spec, S-GD-10]; Micron measured 20 Gb/s eye in 2019 [vendor, S-GD-07]. Shipping range used: 14–20 Gb/s.
- Per-device bandwidth: 56 GB/s at 14 Gb/s, 64 GB/s at 16, 80 GB/s at 20 [model: x32 x rate / 8].
- Density: 8 Gb and 16 Gb shipping; 32 Gb allowed in the spec [vendor spec, S-GD-06, S-GD-07].
- Voltage: VDD = VDDQ = 1.35 V (1.25 V at reduced rates), VPP 1.8 V [vendor spec, S-GD-06].
- Package: 180-ball FBGA 14 x 12 mm, 0.75 mm pitch [vendor spec, S-GD-06].
- I/O: POD135 single-ended, VDDQ-terminated, ODT 60/40 or 48/40 ohm; per-pin VREFD; 1-tap DFE in the DRAM receiver;
  TX EQ; DBI and CABI; 2x CRC-8 per burst (EDC pins) [vendor spec, S-GD-06, S-GD-07].
- Clocking: CK for commands, forwarded WCK for data (QDR mode with DRAM PLL, or DDR mode) [vendor spec, S-GD-06].
- Pins: 74 signals to the host in 2-channel mode (2x20 data, 2x12 CA, 2 CK, 2x4 WCK) [vendor spec, S-GD-06].
- Energy: 7.5 pJ/bit (Micron, device, via press, unit conflict) [press, S-GD-25]; 5.5 pJ/bit (secondary, S-GD-24).
- Price: spot 8 Gb IC $3.36 (≈$3.4/GB) in June 2023, peak ≈$13 per 8 Gb in 2021–22 [press, S-GD-30]. Late 2026: GDDR6 being
  phased out; prices rising with DRAM [analyst, S-GD-31].
- Used in: PS5 (16 GB, 256-bit, 14 Gb/s, 448 GB/s, unified CPU+GPU) [press, S-GD-32]; PS5 Pro (18 Gb/s, 576 GB/s)
  [press, S-GD-32]; Xbox Series X (10 devices, 320-bit, mixed 1 GB and 2 GB → 10 GB at 560 GB/s + 6 GB at 336 GB/s)
  [press/paper, S-GD-33]; RTX 6000 Ada 48 GB (384-bit, 20 Gb/s, 1008 GB/s; 24 x 2 GB clamshell [model]) [vendor spec,
  S-GD-10]; RTX A6000 48 GB 19.5 Gb/s [vendor spec, S-GD-10]; AMD RX 9070 XT 16 GB GDDR6 [press, S-GD-34].
- GDDR6W (Samsung, 2022): two dies fan-out packaged as one x64 device, 22 Gb/s, 32 Gb per package [press, S-GD-05].

### GDDR6X — not JEDEC; Micron, co-developed with NVIDIA (2020) [vendor, S-GD-09, S-GD-05]
- Signalling: PAM4, 2 bits per symbol; at 21 Gb/s the symbol rate is 10.5 GBd [model].
- Pin rate: 19–21 Gb/s at launch (RTX 3090 19.5) [vendor spec, S-GD-09]; 22.4 Gb/s in RTX 4080 [vendor spec, S-GD-09];
  24 Gb/s roadmap [press, S-GD-25].
- Per device: 84 GB/s at 21 Gb/s [press, S-GD-25; model].
- Density: 8 Gb (RTX 3090: 24 devices clamshell on 384-bit = 24 GB [model]) and 16 Gb (RTX 4090: 12 devices = 24 GB [model]).
- Energy: Micron claim 7.25 pJ/bit vs 7.5 for GDDR6, i.e. ~15 % lower per bit [press, S-GD-25] — total power higher
  because rate higher.
- Single vendor; only NVIDIA products. Superseded by GDDR7 in RTX 50 (2025) [vendor, S-GD-09].
- RAS: EDR (error detection and replay) on the link, carried into GDDR7 products [vendor spec, S-GD-09].

### GDDR7 — JESD239, published 2024-03-05 [JEDEC press, S-GD-01]
- Organisation: x32 device with four independent 8-bit channels (vs two 16-bit in GDDR6) [JEDEC press S-GD-01; channel
  width: S-GD-04 snippet, consistent with 32/4]; 32n prefetch keeps 256 bits = 32 B per channel access [press, S-GD-04
  snippet].
- Clamshell / "2-channel mode": each device uses 2 of its channels (x16) so two devices share one 32-bit controller and
  capacity doubles [JEDEC press via S-GD-02; S-GD-22 paper title "Symmetric 2CH-Mode"].
- Signalling: PAM3 (−1, 0, +1), 3 bits per 2 symbols = 1.5 bit/symbol; NRZ mode retained for low speed [JEDEC press
  S-GD-01, S-GD-03; vendor S-GD-09; Rambus controller supports "PAM3 and NRZ"].
- Pin rate: JEDEC headroom to 48 Gb/s (192 GB/s per device) [JEDEC press, S-GD-01/S-GD-03]. Shipping: 28 Gb/s (RTX 5090,
  RTX PRO 6000), 30 Gb/s (RTX 5080) [vendor spec, S-GD-09/S-GD-10]; 32 Gb/s sampling (Micron 3 GB, Apr 2026) [press,
  S-GD-21]; 36 Gb/s (Micron 3 GB rating), 40 Gb/s (SK hynix lineup), 42.5 Gb/s (Samsung 24 Gb, 2024 announcement)
  [vendor/press, S-GD-19/20/21]; 48 Gb/s 24 Gb research device (SK hynix ISSCC 2026) [paper, S-GD-22].
- Per device: 112 GB/s at 28 Gb/s, 128 at 32, 192 at 48 [model; S-GD-01].
- Density: JEDEC 16–32 Gb [JEDEC press S-GD-01]; shipping 16 Gb (2 GB) and 24 Gb (3 GB) [vendor/press, S-GD-20/21].
  Micron reportedly ending 2 GB GDDR7 (Sept 2026) [press, S-GD-31 snippet].
- RAS: on-die ECC with real-time reporting, error check and scrub, CA parity with command blocking, data poison, CRC
  [JEDEC press S-GD-01/02]; NVIDIA: always-on on-die SEC, EDR replay [vendor spec, S-GD-09].
- Training: core-independent LFSR patterns with eye masking and error counters [JEDEC press S-GD-01/02].
- Voltage: Samsung first GDDR7 1.2 V, 1.1 V version planned [press via S-GD-05]; Samsung 24 Gb uses "dual VDD"
  [vendor, S-GD-20 snippet]. JEDEC VDD/VDDQ values not read (gap).
- Energy/power claims (all relative, vendor internal): Micron >50 % better burst-read power efficiency than GDDR6, sleep
  standby −70 % [vendor spec, S-GD-18]; SK hynix +50 % vs previous generation [vendor, S-GD-19 snippet]; Samsung first
  GDDR7 +20 % [press via S-GD-05]; Samsung 24 Gb +30 % vs its 16 Gb GDDR7 [vendor, S-GD-20]. No absolute pJ/bit published.
  Estimate 5 pJ/bit device-side if Micron's ">50 %" is applied to 7.5 pJ/bit (7.5/1.5) [estimate].
- Wafer use: 1.7x standard DRAM per GB (HBM 4x) [analyst estimate, S-GD-28].
- Price (2026 spike): 2 GB ≈ $20 (≈$10/GB), 3 GB $60–70 (≈$20–23/GB) [press, S-GD-29]. Rubin CPX analysis: GDDR7 >50 %
  lower $/GB than HBM [analyst estimate, S-GD-15].
- Used in: RTX 5090 32 GB (16 x 2 GB, 512-bit, 28 Gb/s, 1792 GB/s) [vendor spec, S-GD-09/S-GD-11]; RTX 5060 Ti 16 GB on
  128-bit (8 x 2 GB clamshell [model]) [vendor spec, S-GD-11]; RTX PRO 6000 96 GB (32 x 3 GB clamshell, 512-bit, 28
  Gb/s, 1792 GB/s, ECC) [vendor spec S-GD-10/12, press S-GD-13]; Rubin CPX (announced 2025-09-09: 128 GB GDDR7, est.
  512-bit 32 Gb/s ≈ 2 TB/s; pulled from the roadmap at GTC 2026; Sept 2026 analyst report says revived with 168 GB HBM4)
  [vendor S-GD-14, analyst S-GD-15, press S-GD-16/17].

### Clamshell (configuration, applies to GDDR5/5X/6/6X/7)
- Two devices, one on each side of the PCB, share one 32-bit controller: the CA bus goes to both ("point-to-two-point"),
  each device gets 16 data bits point-to-point (GDDR6 x8 mode = each 16-bit channel drives one byte; GDDR7 2-channel
  mode). Capacity per controller doubles; bandwidth unchanged [vendor spec, S-GD-06; S-GD-02].
- Examples: RTX 3090 (24 x 1 GB GDDR6X), RTX 6000 Ada (24 x 2 GB GDDR6), RTX 5060 Ti 16 GB (8 x 2 GB), RTX PRO 6000
  (32 x 3 GB), Rubin CPX 128 GB (32 x 4 GB implied: 512-bit / 32 x 2 x 4 GB, which needs 32 Gb dies — not a shipping
  part as of 2026; or the bus/speed estimate is wrong) [model from S-GD-09/10/11/13/15].

## Mechanisms

**Why GDDR pins run 3–4x faster than DDR pins.** A GDDR device sits alone at the end of its wires: each data pin goes
point-to-point from the GPU's PHY to one DRAM ball, a few centimetres of PCB trace, no connector, no DIMM, no second rank
hanging on the line [vendor spec S-GD-06: "routed point-to-point"]. A DDR5 channel instead goes through a DIMM socket and
often to two ranks (several loads, stubs, connector discontinuity). Every load and discontinuity reflects energy and
narrows the eye; GDDR removes them, which is why it reaches 14–20 Gb/s with NRZ (GDDR6) and 28–32 Gb/s with PAM3
(GDDR7), against 4.8–8.8 Gb/s for DDR5. Remaining impairments are handled at each pin: per-pin receiver reference
(VREFD), a 1-tap DFE in the DRAM, TX equalisation, per-pin de-skew, a forwarded data clock (WCK) so data and clock see
the same path, and link CRC with replay (EDC/EDR) [vendor spec S-GD-06, S-GD-08, S-GD-09]. Training (finding the eye
centre in time and voltage per pin) "has become essential" [S-GD-08]; GDDR7 adds core-independent LFSR patterns so the
link can be trained without involving the DRAM array [S-GD-01/02]. The price: the memory must be soldered next to the
GPU on the same board, capacity cannot be upgraded, and the GPU needs one controller/PHY per device position.

**Termination and why DBI exists.** GDDR's POD (pseudo-open-drain) I/O terminates every line to VDDQ inside the
receiver. A line driven HIGH draws no static current; a line driven LOW draws ~13.5 mA (1.35 V / 100 ohm) [S-GD-06]. Data
bus inversion sends a byte inverted when that leaves fewer zeros, which saves power and reduces simultaneous-switching
noise; GDDR6 extends it to the CA bus (CABI) [S-GD-06]. ODT values are programmable (60/40, 48/40 ohm; can be weakened or
switched off at low speed to save static power) [S-GD-06].

**Prefetch and channel splitting.** The DRAM array cycles at about 1 ns; to send 16 Gb/s per pin each pin must receive
16 bits per array cycle (16n prefetch) [S-GD-06]. With 32 pins that would be 64 bytes per access — too coarse for a GPU
— so GDDR6 splits the device into two 16-bit channels, each 16n x 16 = 256 bits = 32 bytes [S-GD-06]. GDDR7 repeats the
trick: pin rate doubles again, prefetch doubles to 32n, channels shrink to 8 bits, the access stays 32 bytes [S-GD-04
snippet; S-GD-01]. Every high-bandwidth DRAM keeps a ~32-byte access atom; more channels per device also means more
independent banks working in parallel.

**Signalling: NRZ vs PAM4 vs PAM3.** Bits per symbol: NRZ 1, PAM3 log2(3) = 1.58 (GDDR7 uses 1.5: 3 bits in 2 symbols,
8 of the 9 two-symbol combinations used), PAM4 2 [S-GD-03, S-GD-09; Rambus glossary]. For a fixed bit rate the symbol
rate (and so the channel loss and the required circuit speed) falls: at 36 Gb/s NRZ needs 36 GBd, PAM3 24 GBd, PAM4 18
GBd [model]. The cost is eye height: with the same total voltage swing the eye opening is 1 (NRZ), 1/2 (PAM3, −6.0 dB) or
1/3 (PAM4, −9.5 dB) of the swing [model: (levels−1)^-1]. GDDR6X (2020) took PAM4 to reach 19–24 Gb/s at half the symbol
rate, needing multi-threshold "sub-receivers" [S-GD-25]. GDDR7 chose PAM3: the eye is 1.5x taller than PAM4 (3.5 dB
more margin) at only 1.33x the symbol rate of PAM4 for the same bit rate, which NVIDIA describes as "significantly
enhanced signal-to-noise ratio" and JEDEC as better "SNR for high frequency operation" [S-GD-01, S-GD-09]. On
single-ended, VDDQ-terminated, crosstalk- and reflection-limited package and PCB channels, SNR rather than loss is the binding
limit, which favours fewer levels. Exact JEDEC PAM3 code tables and eye masks are behind the JEDEC login (gap).

**Clamshell.** See the Facts section. The two devices hang on the same command/address wires (two loads, so CA is the
weaker link) but each data wire still has only one load, so the data rate is kept. GDDR5 called it x16 mode, GDDR6 x8
mode (one byte per channel), GDDR7 2-channel mode [S-GD-06, S-GD-02, S-GD-22]. It doubles capacity, not bandwidth, and
costs a double-sided board (cooling for the back-side devices) and twice the devices.

**Capacity ceiling.** GPU memory capacity = (bus width / 32) x (1 or 2 for clamshell) x device capacity. At the 512-bit
limit of today's largest GPU die with 3 GB devices: 16 x 2 x 3 = 96 GB (RTX PRO 6000) [model, S-GD-10/13]; with 32 Gb
(4 GB) devices, 128 GB. An HBM4 GPU reaches 288 GB (Rubin) [press, S-GD-17]. Bandwidth ceiling: 16 x 32 pins x 28–32
Gb/s = 1.8–2.0 TB/s, vs ~20 TB/s on Rubin with HBM4 [S-GD-09, S-GD-15].

**Beachfront.** Each 32-bit GDDR channel needs a PHY on the GPU die edge plus BGA escape routing on the package and PCB.
Synopsys (2019) put GDDR6 at about one sixth of HBM2E's 60+ GB/s per mm of die edge (≈10 GB/s/mm) and LPDDR5 at about a
tenth [S-GD-26]. GB202 (750 mm2) carries sixteen 32-bit controllers for 512 bits [S-GD-09]; the per-PHY edge length is
not public (estimate 3.5–5.5 mm per x32, from the decode-chassis notes, unverified). A 512-bit GDDR bus therefore needs
most of a near-reticle die's perimeter, so bus width (and so GDDR bandwidth and capacity) grows only with die size.
That is the structural reason the biggest GDDR GPUs top out at 384–512 bits [estimate].

**Energy per bit.** HBM2's 3.9 pJ/bit is mostly on-die data movement (2.24) and activation (1.21); the interposer I/O is
only 0.3 pJ/bit [S-GD-23]. GDDR pays far more in I/O: driving a terminated PCB trace at tens of Gb/s, with clocking,
equalisation and termination on both ends. Published per-bit numbers: GDDR5 14.0 pJ/bit [paper S-GD-23], GDDR6 7.5,
GDDR6X 7.25 [vendor via press, S-GD-25]; GDDR7 ~5 [estimate]. These include the DRAM device and (for O'Connor) the I/O;
whether the GPU-side PHY is included differs by source — a key caveat for any chart.

**Cost.** GDDR is a single die in an ordinary BGA, soldered on an ordinary PCB: no TSVs, no stacking, no interposer or
CoWoS [S-GD-15, S-GD-27]. Wafer per GB is 1.7x standard DRAM (bigger periphery, faster I/O, test) vs 4x for HBM
[S-GD-28]. Hence ">50 % lower $/GB than HBM" [S-GD-15].

## Conflicts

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

## Story hooks

1. **Same idea, opposite trade.** GDDR and HBM both feed GPUs. GDDR buys bandwidth with *speed per pin* (28–32 Gb/s on
   512 pins → 1.8 TB/s); HBM buys it with *width* (thousands of slow pins on an interposer). GDDR's trade costs energy
   (5–7.5 pJ/bit vs ~4 for HBM2, mostly I/O) and capacity (96 GB max) but saves the interposer and stacking.
2. **The 2025 bet that flipped.** NVIDIA announced Rubin CPX with 128 GB of "cost-efficient GDDR7" because prefill is
   compute-bound: ~2 TB/s was enough, HBM's 20 TB/s would be wasted, GDDR7 was >50 % cheaper per GB and needed no CoWoS.
   By GTC 2026 CPX was pulled; by Sept 2026 an analyst reports it revived with HBM4. A live example of the
   capacity/bandwidth/cost triangle, and of how supply (HBM4 tight, GDDR7 3 GB parts expensive) moves the answer.
3. **A memory you can't add to.** GDDR is fast *because* it is soldered next to the GPU with one load per wire. That same
   choice is why your graphics card's memory can never be upgraded, and why capacity is (bus width/32) x 2 x die size.
4. **Clamshell: doubling capacity by putting chips on the back of the board.** Each of a pair of chips takes half the data
   wires; the GPU sees one device with twice the memory and the same bandwidth. RTX PRO 6000's 96 GB is 32 chips, half of
   them on the back.
5. **Three levels, not four.** GDDR6X went to PAM4 (2 bits/symbol) to go faster; the next standard stepped *back* to PAM3
   (1.5 bits/symbol) because a taller eye (1/2 vs 1/3 of the swing) mattered more than a lower symbol rate on a noisy,
   single-ended board link.
6. **The Xbox's two-speed memory.** Series X mixes 1 GB and 2 GB GDDR6 chips on one 320-bit bus: the first 10 GB is
   striped across all ten chips (560 GB/s); the last 6 GB lives only on the six big chips (336 GB/s). Capacity and
   bandwidth are physically coupled in GDDR.
7. **Why 32 bytes survives.** Every generation doubles pin speed and prefetch, then splits the chip into narrower
   channels so each access stays 32 bytes: 1x32 (GDDR5) → 2x16 (GDDR6) → 4x8 (GDDR7).
8. **Every wire terminated, zeros cost money.** A GDDR6 line driven low burns 13.5 mA continuously; data bus inversion
   flips bytes to send fewer zeros.
9. **AI drives graphics memory.** TrendForce (Sept 2026): GDDR7 demand is now "driven primarily by AI chips"; vendors
   are exiting GDDR6; 3 GB GDDR7 chips cost ~3x a 2 GB chip, which reportedly stalled a consumer GPU refresh.
10. **Consoles chose GDDR for unified memory.** PS5 puts CPU and GPU on one 16 GB GDDR6 pool (448 GB/s) — the GPU's
    bandwidth need wins over the CPU's latency/capacity preference; PS5 Pro adds 2 GB DDR5 for the OS.

## Gaps

- JESD239/JESD250 text (login): exact GDDR7 VDD/VDDQ, burst length, bank/bank-group count, PAM3 code table, eye masks,
  ODECC code (SEC only per NVIDIA; 1-bit correct/2-bit detect per AnandTech snippet), ECS details.
- No absolute GDDR7 pJ/bit from any vendor; no GPU-side PHY pJ/bit for GDDR7; no measured GDDR7 board power split.
- GDDR PHY shoreline per x32 on a GPU die: not public (estimate only). GDDR max trace length / reach: no public number
  found (typical placement a few cm from the GPU is an estimate).
- GDDR6X MTA encoding, voltage, and Micron product-page numbers (pages did not load).
- AMD RDNA4 (RX 9070 XT) bus width/speed not confirmed from a fetched page; NVIDIA L40S / Tenstorrent GDDR6 AI
  accelerators not verified this session (search budget exhausted).
- GDDR7 contract $/GB from an analyst (only press-relayed module prices); DDR5 and HBM $/GB to be taken from those
  families' notes for comparison.
- Rubin CPX final memory configuration (NVIDIA has not confirmed the HBM4 revival).
