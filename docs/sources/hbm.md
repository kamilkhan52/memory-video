# HBM family: landscape notes (family code HBM)

Compiled 2026-12-15 for the memory video (Phase 1, landscape). Public information only. Tags follow AGENTS.md.
Access levels: **full text** = page fetched and read; **reprint** = full text of a press release on a third-party site;
**search snippet only** = seen only in search-engine results (re-open before it goes on screen).

## Sources

- **S-HBM-01** JEDEC, "JEDEC and Industry Leaders Collaborate to Release JESD270-4 HBM4 Standard" (press release,
  2025-04-16), reprint at StorageNewsletter,
  https://www.storagenewsletter.com/2025/04/17/jedec-and-industry-leaders-collaborate-to-release-jesd270-4-hbm4-standard/
  (2025-04-17). Access: reprint, full text. Quotes: "With transfer speeds up to 8Gb/s across a 2048-bit interface, HBM4
  boosts total bandwidth up to 2TB/s." "HBM4 doubles the number of independent channels per stack, from 16 channels
  (HBM3) to 32 channels" "with 2 pseudo-channels per channel." "JESD270-4 supports vendor specific VDDQ (0.7V, 0.75V,
  0.8V or 0.9V) and VDDC (1.0V or 1.05V) levels" "HBM4 supports 4-high, 8-high, 12-high and 16-high DRAM stack
  configurations with 24Gb or 32Gb die densities" "providing for a higher cube density of 64GB (32Gb 16-High)."
  "HBM4 incorporates Directed Refresh Management (DRFM) for improved row-hammer mitigation" "The HBM4 interface
  definition ensures backwards compatibility with existing HBM3 controllers".
- **S-HBM-02** JEDEC, "JEDEC Publishes HBM3 Update to High Bandwidth Memory (HBM) Standard" (press release, 2022-01-27),
  reprint at Design & Reuse, https://us.design-reuse.com/news/51330/jedec-hbm3-standard.html. Access: reprint, full
  text. Quotes: "defining data rates of up to 6.4 Gb/s, equivalent to 819 GB/s per device"; "Doubling the number of
  independent channels from 8 (HBM2) to 16; with two pseudo channels per channel, HBM3 virtually supports 32
  channels"; "Supporting 4-high, 8-high and 12-high TSV stacks with provision for a future extension to a 16-high TSV
  stack"; "based on 8Gb to 32Gb per memory layer, spanning device densities from 4GB (8Gb 4-high) to 64GB (32Gb
  16-high); first generation HBM3 devices are expected to be based on a 16Gb memory layer"; "HBM3 introduces strong,
  symbol-based ECC on-die, as well as real-time error reporting and transparency"; "low-swing (0.4V) signaling on the
  host interface and a lower (1.1V) operating voltage". The standard number JESD238 is from the release title page
  and ServeTheHome's headline "JEDEC Publishes JESD238 HBM3 Spec" (search snippet).
- **S-HBM-03** JEDEC, "JEDEC Updates Groundbreaking High Bandwidth Memory (HBM) Standard" (JESD235B press release,
  2018-12-17), reprint at Design & Reuse, https://www.design-reuse.com/news/news45324.html. Access: reprint, full text.
  Quotes: "extends the per pin bandwidth to 2.4 Gbps"; "support densities up to 24 GB per device at speeds up to 307
  GB/s"; "divided into 8 independent channels on each DRAM stack"; "a 1024-bit wide device interface"; "2-high,
  4-high, 8-high, and 12-high TSV stacks of DRAM at full bandwidth"; "adds a new footprint option to accommodate the
  16 Gb-layer and 12-high configurations".
- **S-HBM-04** JEDEC, "New JEDEC SPHBM4 Standard Enables HBM4-Class Bandwidth on Organic Substrates" (press release,
  2026-07-13), reprint at 01net.it,
  https://www.01net.it/new-jedec-sphbm4-standard-enables-hbm4-class-bandwidth-on-organic-substrates/. Access: reprint,
  full text. Quotes: "JESD330-4: Standard Package High Bandwidth Memory (SPHBM4)"; "Where the HBM4 interface has 2048
  data signals ... SPHBM4 will define 512 data signals" "with 4:1 serialization to achieve the same bandwidth";
  "relaxed bump pitch required for connection to organic substrates"; "a longer supported channel length from the SoC
  to the memory"; "total memory capacity per stack capability is identical"; "a new interface base die that enables
  mounting on standard organic substrates rather than silicon substrates"; "potentially increasing the total number of
  SPHBM stacks and therefore total memory capacity". (First announced as "nearing completion" 2025-12-11, BusinessWire
  https://www.businesswire.com/news/home/20251211280454/en/, search snippet only.)
- **S-HBM-05** IgorsLab, "JEDEC standardizes SPHBM4: HBM4 bandwidth without silicon interposer",
  https://www.igorslab.de/en/jedec-standardizes-sphbm4-hbm4-bandwidth-without-silicon-interposer/ (2026-07). Access:
  search snippet only (403 on fetch; 403 again on 2026-12-15). Quote: "bump pitches greater than 90 µm and channel
  reaches up to 20 mm"; "the price for this is a significantly more complex base die". Not shown: neither the reprinted
  JEDEC release (S-HBM-04) nor S-HBM-06 gives a numeric reach or pitch.
- **S-HBM-06** XenoSpectrum, "SPHBM4 ..." https://xenospectrum.com/en/sphbm4-jedec-hbm4-standard-ai-memory-packaging/
  (2026-07-08). Access: full text. Quote: "Each SPHBM4 channel has a 16-bit DDR data bus" ... "four times faster than
  the corresponding HBM4 channel's 64-bit data bus". Re-read 2026-12-15 (TV check §6): the standard is "now
  published" as JESD330-4; no reach or pitch figure; no product: the market can judge only "until actual products from
  each company appear".
- **S-HBM-07** K. Donnelly (Eliyan), "HBM4 and SPHBM4: Scaling Memory Bandwidth for AI and HPC", Electronic Design,
  https://www.electronicdesign.com/technologies/embedded/article/55358355/eliyan-hbm4-vs-sphbm4-breaking-the-ai-memory-wall-with-next-gen-high-bandwidth-memory
  (2026-02-18). Access: full text (author is from an interface-IP vendor). Quotes: "limiting the number of stacks to
  two per 25-mm die edge"; "three memory devices can be connected along the same edge"; "most suppliers are
  transitioning to standard advanced logic processes for the base die"; "The buffer die uses very-fine-pitch
  micro-bumps".
- **S-HBM-08** Micron, "Micron in High-Volume Production of HBM4 Designed for NVIDIA Vera Rubin, PCIe Gen6 SSD and
  SOCAMM2" (press release, 2026-03-16), https://micron.gcs-web.com/node/50236. Access: full text. Quotes: "has begun
  volume shipment of its HBM4 36GB 12H in the first quarter of calendar year 2026"; "With HBM4, Micron achieves over 11
  Gb/s pin speeds, enabling a bandwidth greater than 2.8 TB/s, representing a 2.3 times bandwidth and greater than 20%
  power efficiency" (footnote: "HBM4 12H vs. HBM3E 12H at 9.2 Gbps; workload pattern 60/30/10/75"); "shipping samples
  of HBM4 48GB 16H to customers".
- **S-HBM-09** TrendForce, "Samsung Delivers First-Ever Commercial HBM4, Boosting Speeds from 11.7 Gbps to 13 Gbps"
  (2026-02-12), https://www.trendforce.com/news/2026/02/12/news-samsung-delivers-first-ever-commercial-hbm4-boosting-speeds-from-11-7%E2%80%AFgbps-to-13%E2%80%AFgbps/
  Access: full text (summary of Samsung's release; Samsung's own newsroom did not answer on 2026-12-15). Quotes:
  "steady 11.7 Gbps processing speed" "pushed further to 13 Gbps"; "roughly 46% faster than the 8 Gbps industry
  standard"; "reaching a maximum of 3.3 TB/s"; "offering 24 GB to 36 GB capacities"; "16-layer stacks will expand the
  lineup up to 48 GB"; "6th-gen 10nm-class (1c) DRAM and 4nm logic die processes"; "40% boost in power efficiency";
  "thermal resistance rises 10%"; "heat dissipation improves 30% over HBM3E"; "sampling of HBM4E is slated for the
  second half of 2026"; "custom HBM samples are set to reach customers in 2027".
- **S-HBM-10** SK hynix HBM4 development complete / mass-production ready (2025-09-12). Seen via search snippets of
  Tom's Hardware, Korea Times, TrendForce
  (https://www.trendforce.com/news/2025/09/12/news-sk-hynix-finalizes-worlds-first-hbm4-mass-production-ready-eyes-nvidia-approval/).
  Access: search snippet only (The Register and Tom's Hardware bodies not readable). Snippet content: 2,048 I/O, "10
  Gbps" (above the JEDEC 8 Gbps), "more than 40%" power efficiency, "Advanced MR-MUF" and "1bnm (fifth-generation
  10nm-class)" DRAM process.
- **S-HBM-11** Korea Times, "SK hynix ships 12-high HBM4E samples to customers" (2026-06-18),
  https://www.koreatimes.co.kr/business/tech-science/20260618/sk-hynix-ships-12-high-hbm4e-samples-to-customers.
  Access: full text. Quotes: "maximum data transfer speed of 16 gigabits per second (Gbps) per pin"; "a capacity of
  48-gigabyte"; "more than 20 percent higher power efficiency compared to previous models"; "Advanced Mass
  Reflow-Molded Underfill technology"; "12-high"; "most advanced 1c-class DRAM"; "Vera Rubin Ultra platform next
  year"; HBM4 "experienced minor setbacks during the qualification process"; Vera Rubin "will be released in the third
  quarter".
- **S-HBM-12** M. O'Connor, N. Chatterjee, D. Lee, J. Wilson, A. Agrawal, S. W. Keckler, W. J. Dally, "Fine-Grained
  DRAM: Energy-Efficient DRAM for Extreme Bandwidth Systems", MICRO-50, 2017,
  https://www.cs.utexas.edu/~skeckler/pubs/MICRO_2017_Fine_Grained_DRAM.pdf. Access: full text (pages 1-4 read).
  Quotes: "The energy to access a bit in HBM2 is approximately 3.97 pJ/bit"; "switching the capacitance on this
  datapath requires 2.24 pJ/bit of energy on average. In contrast, transferring the data over the I/O wires on the
  silicon interposer requires an additional 0.3 pJ/bit"; "with the average of 1.21 pJ/bit of activation energy, each
  HBM2 access incurs 3.92 pJ/bit of energy (including ECC overhead)"; "to reach the I/O bumps that connect the HBM2
  stack to the GPU (approximately 9.9 mm)"; "systems with more than 2 TB/s won't be possible within this traditional
  power budget" (Fig. 1a: 60 W DRAM budget; HBM2 3.9 pJ/bit at 1.9 TB/s; GDDR5 14.0 pJ/bit at 536 GB/s); "high-end
  GPU cards have been limited to approximately 300W, of which no more than about 20% is budgeted to the DRAM"; "we
  consider an HBM2 stack to be operating in pseudochannel mode with sixteen 64-bit wide channels per stack rather than
  legacy mode with eight 128-bit wide channels"; "In an HBM2 channel, the 64-bit I/O interface is operated at a 1GHz
  frequency, providing 16 GB/s"; "an HBM2 bank operating at 500MHz outputs 128 bits in each internal clock"; "the 16K
  rows in an HBM2 bank are organized as 32 subarrays, each containing 512 rows"; "16 DRAM banks share a single wide
  I/O interface". Note: energies come from NVIDIA's floorplan-based model, not a silicon measurement.
- **S-HBM-13** Synopsys, "What Designers Need to Know About HBM3" (technical bulletin, c. 2022),
  https://www.synopsys.com/designware-ip/technical-bulletin/hbm3-ip-dwtb.html. Access: full text. Quotes: HBM3 is
  "divided into 16 64-bit channels"; "32 32-bit pseudo-channels"; burst length "increased to 8 beats"; "two ECC
  signals per pseudo-channel" (DM removed); "Each pseudo-channel includes two severity signals"; maximum "64 banks"
  for a 16-high stack; core 1.2 V to 1.1 V and IO "down to 400mV"; WDQS/RDQS up to "3.2 GHz", CK 1.6 GHz; "up to 32 Gb
  of density and up to 16-high stack"; "top speed of 6.4 Gbps", HBM2E "3.6 Gbps"; RFM/ARFM for row hammer.
- **S-HBM-14** vlsi.kr, "Paper deep-dive: Samsung HBM4" (review of Samsung ISSCC 2026 paper "A 36GB 3.3TB/s HBM4 DRAM
  with Per-Channel TSV RDQS Auto Calibration and Fully-Programmable MBIST"), https://www.vlsi.kr/en/paper-deepdive-hbm4-samsung-en/
  (2026-02). Access: full text of the review (the ISSCC paper itself is paywalled). Table: HBM3E die "11mm x 11mm",
  1a, 4BG x 4BA, 10.0 Gb/s measured max, 1.3 TB/s, VDDQ 1.1 V, base die DRAM process, "16 ch x 2PC x 32 I/O"; HBM4 die
  "12.8mm x 11mm", 1c, 24 Gb, 12-high, 36 GB, "2BG x 8BA (16 banks total, unchanged)", 13.0 Gb/s (11.7 sustained),
  3.3 TB/s, VDDQ 0.75 V, base die "4nm FinFET logic", "32 ch x 2PC x 32 I/O"; TSV count "quadrupled".
- **S-HBM-15** P. Kennedy, "SK hynix HBM Packaging at Hot Chips 2026", ServeTheHome (2026-08-23),
  https://www.servethehome.com/sk-hynix-hbm-packaging-at-hot-chips-2026/. Access: full text. Quotes: "a base die and a
  stack of core dies, up to 16 slices in total"; "1024 IOs across 16 channels", four slices per rank, four ranks in a
  16-high stack; bandwidth HBM2E 460, HBM3 717, HBM3E 1024, HBM4 2048 GB/s; "from a 10×11 mm base to a 12.4×11 mm
  footprint on HBM4"; a "12.8×11 mm part" with "775 um Z-height", over 20K TSVs and 16,148 base micro-bumps; TC+NCF
  "high productivity, low thermal resistivity, sensitive to warpage" vs MR+MUF "better thin-die warpage handling,
  higher thermal resistivity, narrower gap-fill window"; hybrid bonding "anneal above 200C", bump pitch "below 18 um";
  16-high in the same Z-height needed chip thickness, gap height and bump pitch cut "roughly in half"; "75 percent PDN
  improvement"; 12-high HBM4 in production, 16-high in qualification.
- **S-HBM-16** B. Moyer, "HBM4 Sticks With Microbumps, Postponing Hybrid Bonding", Semiconductor Engineering
  (2026-01-13), https://semiengineering.com/hbm4-sticks-with-microbumps-postponing-hybrid-bonding/. Access: full text.
  Content: JEDEC had capped stack height at 720 µm, "not enough for 16 layers", revised to 775 µm; die thickness
  "currently at 30 to 50μm"; microbump pitch historically ~40 µm; hybrid bonding "merely a postponement, not a
  cancellation"; quote (re-read 2026-12-15): "Microbump pitch historically has been in the range of 40µm, but with HBM4,
  that pitch will be moving closer to 10µm" (mostly about the die-to-die bumps in the stack); HBM5 expected 4,096-bit
  interface; HBM4 expected to cut energy per bit 30-40 %; "Yield will be the
  biggest problem" (UMC); one unrecoverable die defect can ruin a stack.
- **S-HBM-17** TrendForce, "JEDEC Finalizes HBM4 Standard, Potentially Easing Pressure on Hybrid Bonding Adoption"
  (2025-04-21), https://www.trendforce.com/news/2025/04/21/news-jedec-finalizes-hbm4-standard-potentially-easing-pressure-on-hybrid-bonding-adoption/.
  Access: full text. Quote: "JEDEC confirming a relaxed nominal package thickness of 775 micrometers for both 12-high
  and 16-high stacked HBM4"; "the immediate need for hybrid bonding has diminished".
- **S-HBM-18** SemiAnalysis, "Scaling the Memory Wall: The Rise and Roadmap of HBM" (2025-08-12),
  https://newsletter.semianalysis.com/p/scaling-the-memory-wall-the-rise-and-roadmap-of-hbm. Access: free introduction
  only (rest paywalled). Quotes: "SK Hynix D1z DDR4 has a bit density of 0.296 Gb/mm2, 85% more dense than their HBM3
  which is 0.16 Gb/mm2"; "The additional area required to fit these TSVs is what makes HBM die sizes larger than their
  DDR equivalent"; "contained within a 720-micron height cube (the current JEDEC standard)"; "JEDEC confirming a
  relaxation to 775 um stack height"; "Take an 8-layer stack with 99% stack yield per layer; total yield will be 92%
  ... For a 12-layer stack, this becomes 87%"; "HBM can only be limited to the 2 edges of the SOC"; "MR-MUF offers
  higher productivity and better thermal performance"; SK hynix "up to 75% lower for VPP" IR drop.
- **S-HBM-19** SemiAnalysis, "The Memory Wall: Past, Present, and Future of DRAM" (2024-09-03),
  https://newsletter.semianalysis.com/p/the-memory-wall. Access: full text (free part). Quotes: "making each HBM DRAM
  die double the size of a standard DDR die for the same capacity"; "More than 1,200 signal wires must be routed via
  TSVs in an HBM stack"; HBM "costs 3x or more per GB than standard DDR5"; "each die has 256 data lines with a peak
  throughput of 256 GB/s per die"; HBM "~50%+ of the cost of manufacturing" an H100, "~60%+" for Blackwell; "2pJ of
  energy are needed to transfer a single bit out of the chip".
- **S-HBM-20** A. Shilov, "HBM undergoes major architectural shakeup as TSMC and GUC detail HBM4, HBM4E and C-HBM4E 3nm
  base dies", Tom's Hardware (2025-12-02),
  https://www.tomshardware.com/pc-components/dram/hbm-undergoes-major-architectural-shakeup-as-tsmc-and-guc-detail-hbm4-hbm4e-and-c-hbm4e-3nm-base-dies-to-enable-2-5x-performance-boost-with-speeds-of-up-to-12-8gt-s-by-2027.
  Access: full text (partly truncated). GUC table HBM3E vs HBM4E: 1024-bit/16 ch vs 2048-bit/32 ch; 9.4 vs 12 Gbps;
  1.2 vs 3 TB/s; PHY 11 vs 15 mm²; PHY power 6 vs 9 W. HBM4 base dies on TSMC 12FFC or N5; C-HBM4E on N3P; base-die
  supply 1.1 V (HBM3E) vs 0.8-0.75 V; routing a 2048-bit base die "close to impossible" in DRAM processes; TSMC: logic
  base dies "up to two times more power efficient" than DRAM-process HBM3E base dies; C-HBM4E may hold the memory
  controller and a custom die-to-die interface.
- **S-HBM-21** C. Windeck, "15,000 watts: AI accelerator's thirst for power continues to rise rapidly", heise/c't
  (2025-06-16), https://heise.de/-10448372 (reporting the KAIST TeraLab HBM roadmap v1.7). Access: full text. Quotes:
  HBM3E 8- or 12-high stack of 24 Gb dies "already converts up to 32 watts into waste heat"; HBM4 same capacity at
  twice the speed about 43 W; 48 GB HBM4 75 W. These are KAIST projections, not vendor measurements.
- **S-HBM-22** NVIDIA, "NVIDIA Hopper Architecture In-Depth" (developer blog, 2022-03),
  https://developer.nvidia.com/blog/nvidia-hopper-architecture-in-depth/. Access: full text. Quotes: "80 GB HBM3, 5
  HBM3 stacks, 10 512-bit memory controllers"; full GH100: "6 HBM3 or HBM2e stacks, 12 512-bit memory controllers";
  "5120-bit HBM3"; bandwidth "3000 GB/sec" (preliminary; shipped H100 SXM is 3.35 TB/s per S-HBM-23).
- **S-HBM-23** NVIDIA, "Inside NVIDIA Blackwell Ultra: The Chip Powering the AI Factory Era" (developer blog,
  2025-08-22, updated 2025-09-24), https://developer.nvidia.com/blog/inside-nvidia-blackwell-ultra-the-chip-powering-the-ai-factory-era.
  Access: full text. Quotes: "With 288 GB of HBM3e per GPU, it offers 3.6x more on-package memory than H100 and 50%
  more than Blackwell"; "Eight 12-Hi stacks, 16 × 512-bit controllers (8,192-bit total width)"; "8 TB/s per GPU, 2.4x
  improvement over H100 (3.35 TB/s)"; Blackwell "192 GB HBM3E"; "two reticle-sized dies".
- **S-HBM-24** P. Kennedy, "NVIDIA Updates Rubin GPU Specs as First Production Hardware Arrives", ServeTheHome
  (2026-10-31), https://servethehome.com/nvidia-updates-rubin-gpu-specs-as-first-production-hardware-arrives. Access:
  full text. Content: 288 GB per GPU (8 x 36 GB); preliminary 22 TB/s (8 x 2048 @ 10.75 Gbps); shipping 19.2 TB/s
  (8 x 2048 @ 9.375 Gbps); NVLink 3.6 to 3.0 TB/s; "these changes apply to all shipping Rubin hardware from day one";
  "NVIDIA has not said why it revised the memory bandwidth specs down".
- **S-HBM-25** P. Kennedy, "AMD MI400 GPU at Hot Chips 2026", ServeTheHome (2026-08-24),
  https://www.servethehome.com/amd-mi400-gpu-at-hot-chips-2026/. Access: full text. Quotes: "Main memory jumps from 288
  GB of HBM3E to 432 GB of HBM4, a 1.5x capacity increase"; "12x HBM4 stacks running 432GB at 23.3 TB/s"; "CoWoS-L
  packaging, tie the whole package around the twelve HBM4 stacks".
- **S-HBM-26** Wikipedia, "AMD Instinct", https://en.wikipedia.org/wiki/AMD_Instinct (read 2026-12-15). Access: full
  text (secondary). Values: MI300X 192 GB HBM3, 5.3 TB/s; MI300A 128 GB HBM3, 5300 GB/s, 8192-bit; MI325X 256 GB,
  6000 GB/s; MI350X HBM3e 288 GB, 8 TB/s, 8192-bit; MI355X 288 GB. Used because amd.com timed out; AMD's MI355X page
  (https://www.amd.com/en/products/accelerators/instinct/mi350/mi355x.html, search snippet only) lists "288GB HBM3E"
  and "8TB/s".
- **S-HBM-27** Wikipedia, "High Bandwidth Memory", https://en.wikipedia.org/wiki/High_Bandwidth_Memory (read
  2026-12-15). Access: full text (secondary; its own spec table contradicts its text in places). Used for: JESD235
  October 2013; HBM1 1 GT/s, 128 GB/s, 4-high; first product AMD Fiji (R9 Fury X, June 2015); HBM2 JESD235A January
  2016, 2 GT/s, 256 GB/s, up to 8 dies and 8 GB; Samsung Flashbolt 3.2 GT/s 410 GB/s (2019-03-20); SK hynix HBM2E 3.6
  GT/s 460 GB/s (2019-08-12), mass production 2020-07-02; Micron HBM3E 2023-07-26 "1.2 TB/s"; HBM4 preliminary (July
  2024) 6.4 Gb/s x 2048.
- **S-HBM-28** AnandTech, "JEDEC Updates HBM2 Memory Standard To 3.2 Gbps; Samsung's Flashbolt Memory Nears Production"
  (2020-02), https://www.anandtech.com/show/15469. Access: search snippet only (site now redirects). Snippet: "A
  single stack of 3.2Gbps HBM2 will deliver 410GB/sec of bandwidth, up from 307GB/sec"; "The official wording on both
  the JEDEC's page as well as in the standard itself continue to refer to the memory as HBM2." (JESD235C.)
- **S-HBM-29** TrendForce, "AI Reportedly to Consume 20% of Global DRAM Wafer Capacity in 2026" (2025-12-26),
  https://www.trendforce.com/news/2025/12/26/news-ai-reportedly-to-consume-20-of-global-dram-wafer-capacity-in-2026-hbm-gddr7-lead-demand/.
  Access: full text (TrendForce relaying Commercial Times). Quotes: "AI could effectively consume nearly 20% of global
  DRAM supply"; "1GB of HBM consumes 4x the capacity of standard DRAM, while GDDR7 requires 1.7x".
- **S-HBM-30** Seoul Economic Daily, "HBM4 prices to double next year..." (2026-07-12),
  https://en.sedaily.com/finance/2026/07/12/hbm4-prices-to-double-next-year-as-samsung-sk-hynix-keep. Access: full
  text (citing DigiTimes and industry sources). Quotes: "HBM3E prices, currently at $1.5-1.6 per Gb"; "HBM4 prices are
  forecast to surge from about $2 per gigabit (Gb) in the second half of this year to $4-5 or more next year".
- **S-HBM-31** TechInsights, "High Bandwidth Memory package in NVIDIA HGX B300" (blog, 2026),
  https://techinsights.com/blog/high-bandwidth-memory-package-NVIDIA-HGX-B300. Access: full text (blog; the report
  itself is paywalled). Quotes: "36 GB memory capacity with 12 stacked (12Hi) 24 Gb DRAM dies on top of the logic base
  die"; Micron "D1β" core dies; "Micro Pillar Grid Array (MPGA) package"; analysed "from the CoWoS-L interposer
  interface through the 12-layer DRAM die stack".
- **S-HBM-32** Tom's Hardware, "TSMC details next-gen CoWoS roadmap: over 14-reticle packages..." (2026-04-27),
  https://www.tomshardware.com/tech-industry/semiconductors/tsmcs-details-next-gen-cowos-roadmap-over-14-reticle-packages-and-48x-leap-in-compute-power-expected-by-2029-massive-size-enables-24-hbm5e-stacks-and-additional-memory-bandwidth-jump.
  Access: full text. Quotes: current "5.5-reticle CoWoS SiPs" "supporting up to 12 HBM3E/HBM4 stacks"; 2027
  "9.5-reticle-sized interposer that supports 12 HBM5 stacks"; 2028 "14-reticle-sized interposer ... 20 HBM5 modules";
  2029 "up to 24 HBM5E stacks"; one reticle "26 mm by 33 mm (858 mm2)".
- **S-HBM-33** TSMC 3DFabric, "CoWoS", https://3dfabric.tsmc.com/english/dedicatedFoundry/technology/cowos.htm. Access:
  search snippet only (403 on fetch). Snippet: "CoWoS-S can accommodate an interposer up to 3.3X-reticle size (or
  ~2700mm2). CoWoS-L or CoWoS-R are recommended for larger than 3.3X-reticle interposer sizes."
- **S-HBM-34** Rambus, "HBM3/HBM4: everything you need to know" (blog), https://www.rambus.com/blogs/hbm3-everything-you-need-to-know/.
  Access: full text. Quotes: "Thousands of traces are far more than can be supported on a standard PCB"; HBM4
  "requires 2,048 'wires' or traces", "about 3,000" with command, address and clocks; "HBM4E doubles the data rate to
  16 Gb/s" (a Rambus controller/roadmap claim, not a JEDEC figure).
- **S-HBM-35** Fujitsu Sci. Tech. J. paper on Shinko's 2.1D organic interposer package,
  https://www.fujitsu.com/jp/documents/about/resources/publications/magazine/backnumber/vol68-1/paper04.pdf. Access:
  search snippet only (Japanese). Snippet content: HBM "bump pitch is 55 µm, and about 2,000 wires must be drawn out",
  requiring "Line/Space of 2/2 µm". On 2026-12-15 (TV check §6) the URL redirected to https://global.fujitsu/ja-JP:
  the document is gone, so these figures stay snippet-only and are not shown.
- **S-HBM-36** ECTC 2023 paper on MR-MUF vs TC-NCF thermal performance (SK hynix authors),
  https://conferences.computer.org/ectc/pdfs/ECTC2023-1NkkviSxgDnmPjptC1ysqm/349800a878/349800a878.pdf. Access: search
  snippet only. Snippet: "Using MR-MUF method, the maximum junction temperature of memory chips was reduced by 14℃
  comparing that of HBM using TC-NCF method at the same DRAM operation condition."
- **S-HBM-37** TrendForce, "HBM4 battle begins: memory stacking challenges remain; hybrid bonding as the key
  breakthrough" (2024-06-07), https://www.trendforce.com/news/2024/06/07/news-the-hbm4-battle-begins-memory-stacking-challenges-remain-hybrid-bonding-as-the-key-breakthrough/.
  Access: search snippet only. Snippets: "MR-MUF heats and interconnects all the vertically stacked chips in HBM
  products at once, which makes it more efficient than TC-NCF which applies a film-type material after each chip is
  stacked"; SK hynix: hybrid bonding "could potentially allow stacking of more than 20 layers without exceeding 775
  micrometers". TrendForce 2026-01-13 (https://www.trendforce.com/news/2026/01/13/news-sk-hynix-may-stick-with-mr-muf-for-hbm4-16,
  search snippet): SK hynix "evaluated adopting fluxless bonding for HBM4 16-high but ultimately opted to retain its
  existing advanced MR-MUF process".
- **S-HBM-38** Siemens EDA blog, "HBM3E/HBM4 IC design guide" (2026-04-24),
  https://blogs.sw.siemens.com/semiconductor-packaging/2026/04/24/hbm3e-hbm4-ic-design-guide/. Access: full text.
  Quote: HBM3E power delivery uses "all-around power TSVs, 6X increase in TSV count" (SK hynix HBM3E).
- **S-HBM-39** Wccftech / Micron, Micron HBM3E announcements. Micron HBM3E product page
  (https://www.micron.com/products/memory/hbm/hbm3e) was rejected on 2026-12-15; values via S-HBM-27 (Micron
  2023-07-26: 9.2+ Gb/s, 24 GB 8-high, 1.2 TB/s) and S-HBM-31 ("up to 30% lower power consumption" compared with
  competing devices, Micron's claim). Access: secondary.
- **S-HBM-40** Samsung Semiconductor, HBM3E "Shinebolt" product page,
  https://semiconductor.samsung.com/dram/hbm/hbm3e-shinebolt/ (accessed 2026-12-15). Access: full text (the page carries
  the notice "As of July 31, 2025, this page is no longer available", but it was still served). Quote: "Its 12-layer
  stack offers up to 1,180GB/s bandwidth at 9.2Gbps".
- **S-HBM-41** SK hynix newsroom, "SK hynix Begins Volume Production of the World's First 12-Layer HBM3E" (2024-09-26),
  https://news.skhynix.com/sk-hynix-begins-volume-production-of-the-world-first-12-layer-hbm3e/ (accessed 2026-12-15).
  Access: full text. Quotes: "increased the speed of memory operations to 9.6 Gbps"; "the world's first 12-layer HBM3E
  product with 36GB". 9.6 × 1,024 ÷ 8 = 1,229 GB/s per stack [model].
- **S-HBM-42** NVIDIA, DGX B200 product page, https://www.nvidia.com/en-us/data-center/dgx-b200/ (accessed
  2026-12-16). Access: full text (TV check 2026-12-16 §2). Quotes: "8x NVIDIA Blackwell GPUs"; GPU memory "1,440 GB total,
  64 TB/s HBM3e bandwidth". 64 ÷ 8 = 8 TB/s and 1,440 ÷ 8 = 180 GB per GPU [model]. NVIDIA's HGX page
  (https://www.nvidia.com/en-us/data-center/hgx/) lists HGX B200 "Total Memory | 1.4 TB" and no bandwidth.
- **S-HBM-43** NVIDIA, GB200 NVL72 product page, https://www.nvidia.com/en-us/data-center/gb200-nvl72/ (accessed
  2026-12-16). Access: full text (TV check 2026-12-16 §2). Quotes: superchip "1 Grace CPU | 2 Blackwell GPU"; "GPU Memory
  | Bandwidth": "372 GB HBM3E | 16 TB/s"; rack "13.4 TB HBM3E | 576 TB/s". 16 ÷ 2 = 8 TB/s and 372 ÷ 2 = 186 GB per GPU;
  576 ÷ 72 = 8 TB/s per GPU [model]. No NVIDIA page fetched on 2026-12-16 states "192 GB" for B200; the 192 GB of S-HBM-23
  is the stack capacity (8 × 24 GB); shipping systems expose 180–186 GB per GPU.
- **S-HBM-44** T. Zoschke et al. (Fraunhofer IZM), "Key Technologies and Design Aspects for Wafer Level Packaging of
  High Performance Computing Modules", ECTC 2024, DOI 10.1109/ECTC51529.2024.00340. Author copy on Fraunhofer Publica,
  https://publica-rest.fraunhofer.de/server/api/core/bitstreams/ff933e31-6eba-4947-ac78-1a8c2391a22a/content (accessed
  2026-12-16). Access: full text (open, no login; TV check 2026-12-16 §3). Quotes: "An appropriate starting point to
  fulfil the electrical specifications of HBM2e turned out to be an interposer with four redistribution layers and a
  line / space density of 4 μm."; "Corresponding configuration for inorganic RDLs with minimal L/S and metal thickness
  of 1 μm and a dielectric layer height of 2 μm"; "a polymer/Cu RDL with 4 μm L/S and proper signal / ground
  configuration enables the required line density between the HBM and ASIC"; "a further increase of the polymer/copper
  RDL density to 3 μm L/S is envisioned as the next technology scaling step"; Figure 8 caption "TSV interposer signal
  routing for ~1700 signal line HBM2e data bus to ASIC"; "copper pillar bumps onto their IOs with minimum pitch of
  55 μm". A research module (HBM2e beside research chiplets; silicon interposer in a 65 nm process), not a CoWoS
  product: supports "interposer wiring" a few micrometres wide, never "CoWoS wiring".
- **S-HBM-45** JLCPCB, "PCB Capabilities", https://jlcpcb.com/capabilities/pcb-capabilities (accessed 2026-12-16).
  Access: full text (TV check 2026-12-16 §3). Quotes: "Multilayer: 0.09 / 0.09 mm (3.5 / 3.5 mil). 3 mil is acceptable
  in BGA fan-outs."; "1- and 2-layer: 0.10 / 0.10 mm (4 / 4 mil)". A board fabricator's minimum trace/space;
  impedance-controlled memory traces are usually wider [estimate]. Ratio [model]: 90 µm ÷ 1 µm = 90×; ÷ 4 µm ≈ 22×.

## Facts by type

Derived numbers (marked *derived*) are arithmetic on the cited values: bandwidth per stack = data width x pin rate / 8.

### Generation table (per stack)

| Gen | JEDEC doc (date) | Data width, channels | Pin rate Gb/s | GB/s per stack | Heights | Die Gb | GB per stack |
|---|---|---|---|---|---|---|---|
| HBM (HBM1) | JESD235 (Oct 2013) [JEDEC via S-HBM-27] | 1024 b, 8 ch x 128 b [S-HBM-03 for 8 ch] | 1.0 | 128 | 4-high (shipped) | 2 | 1 (shipped, Fiji) |
| HBM2 | JESD235A (Jan 2016) [JEDEC via S-HBM-27, snippet] | 1024 b, 8 ch x 128 b, or 16 pseudo-ch x 64 b | 2.0 | 256 | 2/4/8 | 8 | 4-8 |
| HBM2 (rev B) | JESD235B (Dec 2018) [S-HBM-03] | same | 2.4 | 307 | 2/4/8/12 | 16 (new footprint) | up to 24 |
| HBM2E | JESD235C (c. Feb 2020) [S-HBM-28 snippet]; name "HBM2E" is informal | same | 3.2 (JEDEC); 3.6 (SK hynix) [S-HBM-27] | 410; 460 | 4/8 (12 spec) | 16 | 8-16 |
| HBM3 | JESD238 (Jan 2022) [S-HBM-02] | 1024 b, 16 ch x 64 b, 32 pseudo-ch x 32 b [S-HBM-13] | 6.4 | 819 | 4/8/12 (+16 provision) | 8-32 (first gen 16) | 4-64 spec; 16-24 shipped |
| HBM3E | none found: vendor extension of JESD238 (see Conflicts) | as HBM3 | 9.2-9.8 vendor; 10.0 measured (Samsung ISSCC) | 1180-1280 | 8, 12 (16 sampled) | 24 | 24, 36 (48 at 16-high) |
| HBM4 | JESD270-4 (Apr 2025) [S-HBM-01] | 2048 b, 32 ch, 64 pseudo-ch x 32 b [S-HBM-01, S-HBM-14] | up to 8 (JEDEC); 9.4-11.7 shipped/claimed; 13 headroom | 2048 (JEDEC); 2.4-3.3 TB/s vendor | 4/8/12/16 | 24 or 32 | 24-64 spec; 36 volume; 48 sampled |
| HBM4E | not found published (2026-12) | 2048 b | 12 (GUC/TSMC); 16 (SK hynix samples, Rambus) | ~3,000-4,100 *derived* | 12 sampled, 16 planned | 24-32 | 48 (12-high samples) |
| SPHBM4 | JESD330-4 (Jul 2026) [S-HBM-04] | 512 signals, 4:1 serialization; 16-bit channels vs 64-bit [S-HBM-06] | ~4x HBM4 per pin (implied) | same as HBM4 (design intent) | as HBM4 | as HBM4 | as HBM4 |

### HBM (first generation), JESD235
- JEDEC JESD235 adopted October 2013 [JEDEC, via S-HBM-27]. 1024-bit interface, 1 Gb/s per pin, 128 GB/s per stack
  [JEDEC via S-HBM-27]. 4-high stacks of 2 Gb dies, 1 GB per stack in the first product (AMD Radeon R9 Fury X,
  "Fiji", June 2015, four stacks, 4 GB, 512 GB/s) [press, S-HBM-27; the 4 x 128 = 512 GB/s is *derived*].
- 8 independent 128-bit channels per stack (the channel count is stated for JESD235B in S-HBM-03 and is unchanged from
  HBM1 to HBM2E; the Wikipedia text's "four channels" is wrong or refers to a single die).

### HBM2 / HBM2E, JESD235A/B/C
- JESD235A (January 2016): 2 Gb/s, 256 GB/s per stack, up to 8-high and 8 GB; adds pseudo-channel mode [JEDEC via
  S-HBM-27; pseudo channel described in the TechPowerUp repost of the release, search snippet only]. Pseudo-channel
  mode splits each 128-bit channel into two 64-bit pseudo-channels that share the command/address bus, BL4, so each
  access moves 64 b x 4 = 32 B [JEDEC, via search snippet of JESD235A summary; consistent with S-HBM-12].
- JESD235B (2018-12-17): 2.4 Gb/s per pin, 307 GB/s, up to 24 GB per stack, 2/4/8/12-high, new footprint for 16 Gb
  layers and 12-high [JEDEC, S-HBM-03].
- JESD235C (early 2020): 3.2 Gb/s, 410 GB/s per stack; JEDEC still calls it HBM2 [JEDEC via S-HBM-28, snippet]. Samsung
  "Flashbolt" 3.2 Gb/s, 16 GB 8-high (2019); SK hynix HBM2E 3.6 Gb/s, 460 GB/s, 16 GB 8-high, mass production July
  2020 [vendor spec via S-HBM-27].
- Energy: HBM2 3.92-3.97 pJ/bit total: 1.21 activation + 2.24 on-die data movement (bank to I/O bumps, about 9.9 mm
  of wire) + 0.3 over the interposer [paper (NVIDIA model), S-HBM-12]. At 256 GB/s that is about 8 W per stack
  *derived*.
- Used in: NVIDIA P100 (2016), V100, A100 (5120-bit HBM2/HBM2E, 1.56-2 TB/s) [S-HBM-22 Table 3 for A100 5120-bit and
  1555 GB/s]; AMD MI250X (8 stacks, 128 GB, 3.2 TB/s) [S-HBM-26].

### HBM3, JESD238
- Published 2022-01-27. Up to 6.4 Gb/s = 819 GB/s per stack; channels doubled from 8 to 16 (64-bit each), two
  pseudo-channels each = 32 pseudo-channels of 32 bits; 4/8/12-high with a provision for 16-high; 8-32 Gb per layer,
  4 GB to 64 GB; first parts on 16 Gb layers; "strong, symbol-based ECC on-die, as well as real-time error reporting";
  0.4 V low-swing host-interface signalling and 1.1 V core [JEDEC, S-HBM-02].
- Pseudo-channel narrowed to 32 bits with BL8, keeping the 32 B access atom; DM pin removed, two ECC pins per
  pseudo-channel instead (host-side ECC), two "severity" pins report the on-die ECC outcome per read; RFM/ARFM refresh
  management for row hammer; up to 64 banks for 16-high; data strobes up to 3.2 GHz, CK 1.6 GHz [vendor spec
  (IP vendor reading of the standard), S-HBM-13].
- Shipped: SK hynix HBM3 for H100 (June 2022), 16 and 24 GB [press, S-HBM-27]. H100 SXM5: 80 GB in 5 active HBM3 stacks
  (6 sites on the GH100 die), 10 x 512-bit controllers = 5120 bits, 3.35 TB/s shipped [vendor spec, S-HBM-22,
  S-HBM-23]. Per stack 3.35/5 = 670 GB/s = 5.2 Gb/s per pin *derived* (below the 6.4 Gb/s spec). MI300X: 192 GB HBM3,
  5.3 TB/s, 8 stacks (8192-bit, as MI300A) [S-HBM-26], i.e. 24 GB (12-high x 16 Gb) and 5.2 Gb/s per pin *derived*.
- Density: SK hynix HBM3 die 0.16 Gb/mm² vs SK hynix D1z DDR4 0.296 Gb/mm² [analyst estimate, S-HBM-18].

### HBM3E (no separate JEDEC document found)
- Vendor parts: Micron (announced 2023-07-26) >9.2 Gb/s, 24 GB 8-high, 1.2 TB/s [vendor spec via S-HBM-27]; SK hynix
  9.6 Gb/s 36 GB 12-high (mass production Sept 2024) [vendor spec, S-HBM-41, full text 2026-12-15]; Samsung 12-high
  "up to 1,180GB/s bandwidth at 9.2Gbps" [vendor spec, S-HBM-40, full text 2026-12-15]; Samsung "Shinebolt" up to 9.8
  Gb/s [vendor spec via S-HBM-27]. Samsung ISSCC data: HBM3E die 11 x 11 mm on 1a, 4 bank groups x 4 banks per
  pseudo-channel, 10.0 Gb/s measured max, 1.3 TB/s, VDDQ 1.1 V, base die in DRAM process [paper via S-HBM-14].
- 12-high x 24 Gb = 36 GB; 8-high x 24 Gb = 24 GB. Micron's B300 stacks: 12 x 24 Gb D1β dies on a logic base die,
  MPGA package, on CoWoS-L [press/teardown, S-HBM-31].
- SK hynix HBM3E: "all-around power TSVs", 6x the TSV count [vendor claim via S-HBM-38], IR drop up to 75 % lower for
  VPP [S-HBM-18].
- Power: up to 32 W per 8- or 12-high 24 Gb-die stack [estimate by KAIST TeraLab, S-HBM-21]. 32 W / (1.2 TB/s x 8)
  = 3.3 pJ/bit *derived estimate* (if the 32 W is at full bandwidth; it is an "up to" figure).
- Host PHY (GUC, HBM3E 9.4 Gb/s): 11 mm², 6 W for 1.2 TB/s = 0.63 pJ/bit on the SoC side *derived* [vendor spec,
  S-HBM-20].
- Products: B200 192 GB HBM3E, 8 TB/s (8 stacks x 24 GB, 8-high) [vendor spec, S-HBM-23; stack count *derived*: 8192
  bits / 1024]; B300 288 GB = eight 12-high stacks, 16 x 512-bit controllers, 8 TB/s [vendor spec, S-HBM-23]: 1 TB/s
  per stack = 7.8 Gb/s per pin *derived*, below the parts' rated 9.2+ Gb/s. MI325X 256 GB, 6 TB/s; MI350X/MI355X 288
  GB HBM3E, 8 TB/s, 8192-bit [S-HBM-26].

### HBM4, JESD270-4
- Published 2025-04-16. Up to 8 Gb/s across 2048 bits = 2 TB/s; 32 channels x 2 pseudo-channels; 4/8/12/16-high; 24
  or 32 Gb dies; up to 64 GB (32 Gb x 16-high); VDDQ 0.7/0.75/0.8/0.9 V and VDDC 1.0/1.05 V (vendor-selectable);
  Directed Refresh Management (DRFM) for row hammer; backward compatible with HBM3 controllers [JEDEC, S-HBM-01].
- Nominal package thickness relaxed to 775 µm for 12- and 16-high (from 720 µm) [press, S-HBM-17, S-HBM-16,
  S-HBM-18].
- Footprint grew from about 10 x 11 mm (HBM3E) to 12.4 x 11 mm (HBM4) [S-HBM-15]; an SK hynix HBM4 part: 12.8 x 11 mm,
  775 µm Z-height, over 20,000 TSVs, 16,148 microbumps on the base die [press report of Hot Chips 2026, S-HBM-15].
- Samsung HBM4 (ISSCC 2026): core die 12.8 x 11 mm on 1c, 24 Gb, 12-high 36 GB, 2 bank groups x 8 banks per
  pseudo-channel (16 banks, unchanged), 32 ch x 2 PC x 32 I/O, 11.7 Gb/s sustained, 13 Gb/s max, 3.3 TB/s, VDDQ 0.75
  V, base die 4 nm logic (Samsung Foundry) [paper via S-HBM-14]. 24 Gb / 140.8 mm² = 0.17 Gb/mm² *derived*.
- Vendor status (as of 2026-12): Samsung began mass-production shipments 2026-02-12 (11.7 Gb/s, 3.3 TB/s max, 24-36
  GB, 1c DRAM + 4 nm logic base die, 40 % better power efficiency, 16-high 48 GB planned) [vendor claim via S-HBM-09].
  Micron: volume shipments of HBM4 36 GB 12-high in Q1 2026, >11 Gb/s, >2.8 TB/s, >20 % better power efficiency than
  HBM3E 12-high at 9.2 Gb/s; 48 GB 16-high samples shipped [vendor spec, S-HBM-08]. SK hynix: development complete
  and mass-production ready 2025-09-12, 10 Gb/s, >40 % efficiency, Advanced MR-MUF, 1b DRAM [vendor claim, S-HBM-10,
  snippet]; 12-high in mass production and 16-high in qualification (Hot Chips, Aug 2026) [S-HBM-15].
- Base die: HBM4 base dies on TSMC 12FFC or N5 (SK hynix, Micron with TSMC) or Samsung 4 nm; base-die supply 0.8-0.75
  V vs 1.1 V on HBM3E; TSMC claims logic base dies up to 2x more power-efficient than DRAM-process base dies [press,
  S-HBM-20, S-HBM-14].
- Host PHY: 15 mm² vs 11 mm² for HBM3E; 9 W for 3 TB/s (HBM4E, 12 Gb/s) = 0.375 pJ/bit *derived* [vendor spec (GUC),
  S-HBM-20].
- Power per stack: about 43 W for an HBM4 stack at twice the HBM3E speed; 75 W at 48 GB [estimate, KAIST via
  S-HBM-21]. 43 W / (2.0-2.4 TB/s x 8) = 2.2-2.7 pJ/bit *derived estimate*.
- Products: NVIDIA Rubin 288 GB HBM4 = 8 x 36 GB; announced 22 TB/s (10.75 Gb/s), shipping spec 19.2 TB/s (9.375
  Gb/s), i.e. 2.4 TB/s per stack [press, S-HBM-24]. AMD MI455X: 432 GB HBM4 in 12 stacks (36 GB each), 23.3 TB/s
  (1.94 TB/s per stack = 7.6 Gb/s *derived*), CoWoS-L [press, S-HBM-25].

### HBM4E and custom base dies (announced / sampling)
- No published JEDEC HBM4E document found (gap). SK hynix shipped 12-high 48 GB HBM4E samples at 16 Gb/s per pin
  (2026-06-18), 1c DRAM, Advanced MR-MUF, >20 % better power efficiency, for Vera Rubin Ultra in 2027 [press, S-HBM-11].
  At 2048 bits that would be 4.1 TB/s *derived* (not a vendor-stated figure). Samsung: HBM4E sampling 2H 2026, custom
  HBM samples 2027 [S-HBM-09].
- GUC/TSMC: HBM4E at 12 Gb/s, 3 TB/s; custom "C-HBM4E" base die on TSMC N3P (2027) may hold the memory controller,
  a custom die-to-die interface and customer logic, cutting processor-to-stack trace count [press, S-HBM-20]. Rambus
  quotes 16 Gb/s for HBM4E controllers [vendor claim, S-HBM-34].

### SPHBM4, JESD330-4 (published 2026-07-13)
- Same HBM4 DRAM core dies on a new interface base die that mounts on a standard organic substrate; 512 data signals
  instead of 2048, 4:1 serialization for the same bandwidth; same per-stack capacity; longer SoC-to-memory channel,
  "potentially increasing the total number of SPHBM stacks" [JEDEC, S-HBM-04]. Each channel is a 16-bit DDR bus
  running 4x faster than the corresponding 64-bit HBM4 channel [press, S-HBM-06]. Bump pitch > 90 µm and reach up to
  20 mm [press, S-HBM-05, snippet only]. Eliyan: two HBM stacks per 25 mm of die edge on silicon, three with SPHBM4
  [vendor claim, S-HBM-07]. No SPHBM4 product announced as of 2026-12 (gap).

### Packaging: silicon interposer (CoWoS) and bridges
- Silicon interposer: HBM's ~2,000 data wires plus command/address (about 3,000 total for HBM4) cannot be routed on a
  PCB [S-HBM-34]; at a 55 µm bump pitch about 2,000 wires must escape, needing about 2/2 µm line/space [paper,
  S-HBM-35, snippet], which only a silicon interposer or silicon bridge (or a fine-line RDL interposer) provides.
- CoWoS-S interposers up to 3.3x reticle (~2,700 mm²) [vendor spec, S-HBM-33 snippet]; CoWoS-L (silicon bridges in an
  RDL/organic interposer) at 5.5x reticle with up to 12 HBM3E/HBM4 stacks in production (2026); 9.5x reticle with 12
  HBM5 (2027); >14x with up to 24 HBM5E (2029 plan); one reticle = 26 x 33 mm = 858 mm² [press, S-HBM-32].
- Microbumps: core-to-core historically ~40 µm pitch [S-HBM-16]; hybrid bonding < 18 µm [S-HBM-15]; SPHBM4 > 90 µm to
  the organic substrate [S-HBM-05].
- Beachfront: HBM stacks can only sit along two edges of the SoC [S-HBM-18]; two stacks per 25 mm of die edge [S-HBM-07].
  Products: H100 one die, 6 sites (5 used); B200/B300 two reticle dies, 8 stacks; MI355X 8 stacks; Rubin 8 stacks;
  MI455X 12 stacks on CoWoS-L [S-HBM-22, -23, -24, -25].
- Reach: HBM sits immediately adjacent to the processor [S-HBM-07]; interposer wire length is a few mm
  [estimate: the stack abuts the SoC with a ~1 mm gap and PHY bumps sit near the facing edges; no public figure found].
  SPHBM4 allows up to 20 mm on organic substrate [S-HBM-05].
- EMIB (Intel's embedded silicon bridge in an organic substrate) is the other way to give HBM a silicon path without a
  full interposer; no number fetched in this session (gap).

### Cost and supply
- HBM costs "3x or more per GB" than DDR5 (2024) [analyst estimate, S-HBM-19].
- HBM3E $1.5-1.6 per Gb = $12-13 per GB (mid-2026 contract); HBM4 about $2 per Gb ($16/GB) in 2H 2026, forecast $4-5
  per Gb in 2027 [press citing DigiTimes, S-HBM-30]. A 36 GB HBM3E stack is therefore ~$430-460 *derived*.
- 1 GB of HBM uses about 4x the wafer capacity of standard DRAM (GDDR7 1.7x); AI to take nearly 20 % of DRAM supply
  in 2026 [analyst estimate via TrendForce/Commercial Times, S-HBM-29].
- Why: HBM die about 2x the area of a DDR die of the same capacity, from TSV area [analyst estimate, S-HBM-19,
  S-HBM-18]; stacking yield compounds per layer: 99 % per layer gives 92 % for 8-high, 87 % for 12-high [analyst
  illustration, S-HBM-18].
- HBM is "~50%+" of H100 manufacturing cost and "~60%+" for Blackwell [analyst estimate, S-HBM-19].

## Mechanisms

**1. Why HBM is wide and slow.** A DRAM array delivers data at a few hundred MHz per bank no matter how fast the pins
run (HBM2: a bank at 500 MHz emits 128 bits per internal clock [S-HBM-12]). The interface can be made fast and narrow
(GDDR: tens of Gb/s per pin over a few cm of PCB, which needs termination, equalization and a strong driver) or slow
and wide (HBM: 1024 or 2048 pins at 1-11 Gb/s). HBM can afford thousands of pins only because the wires are a few mm
long on silicon: short enough to be driven without heavy equalization and, in HBM3, with only 0.4 V swing [S-HBM-02].
In NVIDIA's HBM2 model the interposer hop costs only 0.3 pJ/bit of 3.9 pJ/bit [S-HBM-12]. The price is packaging: such
wire density (about 2/2 µm line/space at a 55 µm bump pitch [S-HBM-35]) exists only on silicon (interposer or bridge),
and the stack must sit next to the processor.

**2. The stack: core dies, TSVs, base die.** An HBM "cube" is 4-16 DRAM core dies on a base (logic/buffer) die,
connected vertically by through-silicon vias (TSVs): copper columns etched through each thinned die and joined by
microbumps between dies [S-HBM-27, S-HBM-15]. Data, command, clock and power all go through TSVs; SK hynix HBM3E
added power TSVs "all-around" (6x the count) to cut IR drop [S-HBM-38], and an HBM4 die has over 20,000 TSVs
[S-HBM-15]. The base die holds the PHY that talks to the processor across the interposer, the TSV interface to the
core dies, test (MBIST) and repair logic; the core dies hold the arrays. Through HBM3E the base die was built in a DRAM
process; HBM4 moved it to logic processes (TSMC 12FFC/N5, Samsung 4 nm) because routing a 2048-bit interface was
"close to impossible" in DRAM metal stacks and because logic transistors run at lower voltage [S-HBM-20, S-HBM-14].
With a foundry base die, a customer can put its own logic there (controller, die-to-die link, cache): "custom HBM"
(C-HBM4E, N3P, 2027) [S-HBM-20].

**3. Channels, ranks and why more dies add capacity, not bandwidth.** HBM3 splits its 1024 data lines into 16
independent 64-bit channels, each further split into two 32-bit pseudo-channels that share command/address but run
independently (BL8 x 32 bit = 32 B per access) [S-HBM-02, S-HBM-13]. HBM4 doubles to 32 channels / 64
pseudo-channels over 2048 lines [S-HBM-01]. Each core die drives only part of the interface: in SK hynix's HBM3/3E a
group of four dies forms a rank that covers all 16 channels (each die 4 channels = 256 data lines, 256 GB/s per die
[S-HBM-19]); a 16-high stack is four ranks [S-HBM-15]. Adding dies adds ranks that take turns on the same TSV data
lines, so capacity rises and bandwidth per stack does not: B200 (8-high, 192 GB) and B300 (12-high, 288 GB) both have
8 TB/s [S-HBM-23]. Bandwidth per stack rises only with width (HBM4) or pin rate.

**4. Bank-level parallelism.** Each pseudo-channel has 16 banks (HBM3E 4 bank groups x 4 banks; Samsung HBM4 2 x 8)
[S-HBM-14], so an HBM4 stack has 64 x 16 = 1024 banks per rank *derived*. Many independent pseudo-channels let a GPU
keep many rows open at once; a single HBM2 bank can only serve every tCCD_L, so consecutive accesses alternate bank
groups [S-HBM-12].

**5. Where HBM's energy goes.** HBM2, 3.92 pJ/bit: activation 1.21, moving data on the DRAM die from the bank to the
centre stripe, down the TSVs and across the base die to the bumps (~9.9 mm) 2.24, interposer I/O 0.3 [paper,
S-HBM-12]. Most energy is spent inside the stack, not on the wire to the GPU. HBM4 cuts VDDQ from 1.1 V to as low as
0.7 V [S-HBM-01, S-HBM-14] and moves the base die to logic; vendors claim 20-40 % better efficiency than HBM3E
[S-HBM-08, S-HBM-09, S-HBM-10]. At accelerator scale: 8 TB/s x 8 bit x ~3.3 pJ/bit = ~210 W of HBM power on a B300-class
part *estimate* (KAIST-derived pJ/bit; no vendor figure).

**6. Height, thinning and bonding.** The stack must fit a fixed package height so that it is level with the processor
die under one heat spreader: 720 µm through HBM3E, 775 µm for HBM4 12- and 16-high [S-HBM-18, S-HBM-17]. 16 core dies
plus a base die in 775 µm leaves about 45 µm per layer including the bond gap *derived*; dies are 30-50 µm thick
[S-HBM-16]. Going from 12 to 16 dies at the same height meant halving die thickness, gap and bump pitch [S-HBM-15].
Bonding: TC-NCF (thermo-compression with a non-conductive film, die by die; Samsung, Micron) vs MR-MUF (mass reflow of
the whole stack, then a moulded underfill; SK hynix) [S-HBM-37]; hybrid bonding (direct Cu-Cu and oxide-oxide, no
bumps, pitch < 18 µm) allows thicker dies or more layers in the same height [S-HBM-15] but was postponed beyond HBM4
when JEDEC relaxed the height [S-HBM-16, S-HBM-17].

**7. Thermal limits of tall stacks.** Heat from the base die and lower core dies must pass up through every bond layer
to the lid; underfill and bond gaps have low conductivity, so each extra die adds thermal resistance. Vendors compete
on it: MR-MUF lowered peak junction temperature 14 °C vs TC-NCF in an SK hynix test [S-HBM-36]; Samsung claims HBM4
thermal resistance 10 % better and heat dissipation 30 % better than HBM3E [S-HBM-09]. KAIST projects 32 W per HBM3E
stack and 43-75 W per HBM4 stack [S-HBM-21]. DRAM refresh rate is doubled above 85 °C (general JEDEC DRAM practice; not sourced in this note), so a
hot stack also loses bandwidth to refresh.

**8. Why capacity per stack is limited.** Capacity = height x die density. Height is capped by the package thickness,
thinning, warpage and stack yield (one bad die can scrap the stack; 0.99^n yields 92 % at 8-high and 87 % at 12-high
[S-HBM-18, S-HBM-16]). Die density is lower than DDR at the same node because TSVs, the wide datapath and repair take
area: HBM3 0.16 Gb/mm² vs D1z DDR4 0.296 [S-HBM-18]; Samsung HBM4 0.17 Gb/mm² *derived* [S-HBM-14]. Footprint is fixed
by JEDEC (it grew only from ~10 x 11 to ~12.4 x 11 mm for HBM4 [S-HBM-15]). And the number of stacks per processor is
capped by beachfront (below).

**9. Beachfront and the interposer size.** Each stack needs a PHY on the processor edge and a few-mm silicon path. A
processor die offers only two usable edges for HBM [S-HBM-18], about two stacks per 25 mm [S-HBM-07]; hence H100's six
sites, two-die B200/B300 with eight stacks, and twelve stacks on MI455X with a 5.5-reticle CoWoS-L [S-HBM-32,
S-HBM-25]. Bandwidth growth therefore comes from wider stacks (HBM4: 2048 bits, PHY 15 vs 11 mm² [S-HBM-20]) and bigger
interposers (3.3x reticle CoWoS-S to 5.5x and 9.5x CoWoS-L [S-HBM-33, S-HBM-32]). SPHBM4 attacks the same limit from
the other side: 512 faster pins on an organic substrate, longer reach (20 mm), so more stacks fit [S-HBM-04,
S-HBM-05, S-HBM-07]; it moves complexity into the base die (SerDes-like 4:1 PHY) [S-HBM-05].

**10. ECC and RAS.** HBM3 made on-die ECC mandatory (symbol-based) and exports per-read severity (no error /
corrected / uncorrected class) on two pins per pseudo-channel; it removed data masking and gave the host two ECC pins
per pseudo-channel for its own end-to-end code [S-HBM-02, S-HBM-13]. HBM3 added refresh management (RFM/ARFM) and
HBM4 directed refresh management (DRFM) against row hammer [S-HBM-13, S-HBM-01]. Because a stack is soldered next to
the processor, a failing stack cannot be swapped: RAS matters more than on a DIMM.

**11. Cost and wafer use.** HBM needs ~3-4x the wafer area per GB of DDR (bigger die, TSV process steps, stacking
yield, known-good-die test) [S-HBM-29, S-HBM-19]; it sells at $12-16/GB in 2026 contracts [S-HBM-30] and is 50-60 % of
an AI GPU's manufacturing cost [S-HBM-19]. Every GB of HBM made displaces ~3-4 GB of DDR/LPDDR output.

## Conflicts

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

## Story hooks

1. **More dies, same bandwidth.** B200 to B300 went from 8-high to 12-high stacks: 192 GB to 288 GB, still 8 TB/s
   [S-HBM-23]. In a stack, dies share the same TSV data lines in ranks; height buys capacity, only width or pin rate
   buys bandwidth.
2. **Slow pins win.** HBM3E pins run ~8-10 Gb/s and the B300 drives them at only ~7.8 Gb/s *derived*, a quarter of a
   GDDR7 pin, yet one stack delivers 1 TB/s because it has 1024 of them on mm-long silicon wires costing ~0.3 pJ/bit
   [S-HBM-12]. The interposer, not the DRAM, is what makes HBM possible.
3. **Most of HBM's energy never leaves the stack.** In HBM2, 2.24 of 3.92 pJ/bit is wire inside the DRAM (bank to
   bump), 1.21 is opening the row, only 0.3 is the trip to the GPU [S-HBM-12].
4. **The beachfront wall.** A processor die has room for about two stacks per 25 mm of edge [S-HBM-07]. That is why
   HBM4 doubled the width (2048 bits) instead of adding stacks, why interposers grew to 5.5x and 9.5x reticle
   [S-HBM-32], and why SPHBM4 narrows the bus to 512 faster pins to leave silicon for an organic substrate and 20 mm of
   reach [S-HBM-04, S-HBM-05].
5. **The 55 µm question: 720 -> 775 µm.** Sixteen DRAM dies plus a logic die must fit in under 0.8 mm, about 45 µm per
   layer *derived*; JEDEC relaxed the limit by 55 µm so that vendors could keep microbumps and postpone hybrid bonding
   [S-HBM-17, S-HBM-16].
6. **HBM eats wafers.** A GB of HBM takes ~4x the wafer of standard DRAM [S-HBM-29]; its die is ~2x the area per bit
   (TSVs) [S-HBM-19]; AI takes nearly 20 % of DRAM supply in 2026 [S-HBM-29]. Memory is 50-60 % of an AI GPU's cost
   [S-HBM-19].
7. **The memory die gets a logic die.** HBM4's base die is made by a logic foundry (TSMC N12/N5, Samsung 4 nm), and
   custom base dies (2027) put customer logic inside the memory stack [S-HBM-20, S-HBM-09]: the boundary between memory
   and processor is moving.
8. **Announced vs shipped.** Rubin was announced at 22 TB/s and ships at 19.2 TB/s (9.375 Gb/s) [S-HBM-24], while
   vendors claim 11-13 Gb/s parts [S-HBM-08, -09]: the system, not the DRAM datasheet, sets the pin rate.
9. **Yield compounds.** 99 % per layer is 92 % at 8-high and 87 % at 12-high [S-HBM-18]; a single bad die scraps the
   whole stack and the processor it is bonded next to cannot be reworked easily.
10. **The 2 TB/s power wall of 2017.** NVIDIA's 2017 analysis said >2 TB/s would not fit in a 60 W DRAM budget at HBM2
    energy [S-HBM-12]; a 2026 GPU moves 8-19 TB/s, so HBM power is now ~200-400 W *estimate* and DRAM power, not
    DRAM bandwidth, is the design limit.

## Gaps

- No public absolute pJ/bit or W per stack for HBM3, HBM3E or HBM4 from a vendor or JEDEC; only relative claims
  (20-40 %) and KAIST projections (32 W, 43 W). The HBM2 model figure (NVIDIA, 2017) is the only full breakdown.
- JESD238 and JESD270-4 full text need a JEDEC login; channel/pin details come from press releases and IP-vendor
  bulletins. Exact HBM4 pseudo-channel width/burst taken from the Samsung ISSCC review (32 I/O per PC).
- No JEDEC HBM4E publication found (as of 2026-12-15; web search budget ran out before a final check).
- TSV counts per generation: only "over 20K" (SK hynix HBM4) and relative (6x HBM3E, 4x HBM4 per Samsung) found; no
  HBM2/HBM3 absolute count from a primary source.
- Interposer wire length (mm) for HBM channels: no public figure found; "a few mm" is an estimate.
- AMD MI300X stack count and stack height: inferred from 8192-bit (MI300A) and 192 GB; amd.com did not answer.
- EMIB/bridge-based HBM attach (Intel) numbers not fetched.
- SPHBM4: bump pitch (>90 µm) and 20 mm reach only from search snippets; no products announced.
- HBM die-area numbers for SK hynix/Micron HBM3E/HBM4 (only Samsung via the ISSCC review).
- Thermal: no public junction-temperature limit or W per stack from vendors.
