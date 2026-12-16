# LPDDR and low-power modules (family code LP)

Landscape notes for the memory video. Compiled 2026-12-15. Scope: LPDDR4X, LPDDR5, LPDDR5X, LPDDR6; LPCAMM2 /
CAMM2; SOCAMM and SOCAMM2; on-package LPDDR (phones, Apple M-series, NVIDIA Grace/GB200/GB300/Vera, Intel Lunar Lake,
AMD Strix Halo); ECC on LPDDR; Wide I/O 2; energy per bit and price per GB versus DDR5.

Machine-readable entries: `data/fragments/lpddr.yaml`.

Access notes. jedec.org returned HTTP 403 (bot protection) to every fetch on 2026-12-15, so no JEDEC page was read
directly; JEDEC press releases were read through reprints (EEJournal, Design & Reuse, StorageNewsletter) or seen as
search snippets. TechPowerUp and Business Wire also returned 403. Tom's Hardware article bodies were truncated by the
fetch tool, so Tom's Hardware items are "search snippet only". The fetch tool returns a model-made digest of a page;
quotes below are the exact sentences the digest reported in quotation marks, unless marked "paraphrase". The web
search budget for this session ran out near the end; the gaps that remain are listed under **Gaps**.

---

## Sources

| ID | Title / publisher | URL | Date | Access | Quote used |
|---|---|---|---|---|---|
| S-LP-01 | JEDEC press release "JEDEC Releases New LPDDR6 Standard to Enhance Mobile and AI Memory Performance" (reprint, EEJournal) | https://www.eejournal.com/industry_news/jedec-releases-new-lpddr6-standard-to-enhance-mobile-and-ai-memory-performance | 2025-07-09 (reprint 07-10) | full text | paraphrase of the release: "2 sub-channels per die, each with 12 data signal lines (DQs)"; "4 command/address (CA) signals per sub-channel"; "32-byte access granularity"; "on-the-fly burst length control supporting 32B and 64B"; "lower-voltage VDD2 ... two VDD2 supplies mandated"; "DVFSL ... lowers VDD2 at low frequencies"; "Dynamic Efficiency mode that uses a single sub-channel"; "Per Row Activation Counting (PRAC)"; "Programmable link protection and on-die error correction code (ECC)"; "Dynamic write non-target ODT (NT-ODT)" |
| S-LP-02 | Notebookcheck, "JEDEC releases LPDDR6 standard: data rates reach 14,400 MT/s" | https://www.notebookcheck.net/JEDEC-releases-LPDDR6-standard-data-rates-reach-14-400-MT-s.1055771.0.html | 2025-07-09 | search snippet only | "10,667–14,400 MT/s" |
| S-LP-03 | All About Circuits, "SK Hynix Details Low-Power DDR6 SDRAM at ISSCC 2026" (D. Benson) | https://www.allaboutcircuits.com/news/sk-hynix-details-low-power-ddr6-sdram-isscc-2026/ | 2026-02-26 | full text | "a 16-Gb LPDDR6 device fabricated with a 1c-nm process, which delivers 14.4 Gb/s/pin at 1.025 V"; "Each sub-channel has a 12-bit data bus, giving the die a 24-bit bus"; "LPDDR6 interleaves metadata within data packets"; "Operating voltage drops from 1.1 V to 1.025 V and 0.875 V"; "reduces power consumption by 20% while increasing bandwidth by 50%" (SK hynix claim); "The JDEC LPDDR6 specification (JESD209-6), published July 9, 2025" |
| S-LP-04 | Power Systems Design, "LPDDR6 Bandwidth Math: What You Gain, What You Pay, What You Measure" (A. Valim, Keysight) | https://www.powersystemsdesign.com/articles/lpddr6-bandwidth-math-what-you-gain-what-you-pay-what-you-measure/22/23664 | 2026-05-20 | full text | "During a BL24 access, the system moves 288 bits in total."; "You get 256 bits of actual user data, and the remaining 32 bits handle the overhead (including masking, ECC, and EDC)."; "That leaves LPDDR6 with an 88.9% payload efficiency."; "Up to 38.4 GBps (at 14.4 Gbps), doubling the performance of LPDDR5X-9600"; "While LPDDR5 utilized a 16-bit channel width, LPDDR6 moves to a 24-bit width, composed of two 12-bit sub-channels."; "(often described as VDD2C ~1.0 V and VDD2D ~0.875 V)" |
| S-LP-05 | Synopsys blog, "LPDDR6 vs LPDDR5X vs LPDDR5" (S. Knowlton) | https://www.synopsys.com/blogs/chip-design/lpddr6-vs-lpddr5x-lpddr5-differences.html | 2026-02-10 | full text | "Using 24-bit channels (up to 96 bits per package with 4 channels total)"; "Introduced in 2021, LPDDR5X offered increased performance (up to 10.67 Gbps)"; "providing robust error correction via Metadata, Advanced ECC, and Link ECC features" |
| S-LP-06 | Micron, Y52Q LPDDR5X SDRAM data sheet (MT62F512M32D1 / MT62F512M64D2), Rev. G | https://mm.digikey.com/Volume0/opasdata/d220001/medias/docus/8885/315b-441b-561b-y52q-sdp-ddp-lpddr5x.pdf | 2025-05 | full text (PDF read locally) | "19.2 GB/s maximum bandwidth per channel"; "Dual x16 channels/die"; "16n-bit or 32n-bit prefetch architecture"; "Bank Group (BG) mode, and 16-bank (16B) mode"; "BL = 16 or 32"; "Optional link protection (link ECC)"; "VDD1 = 1.70–1.95V; 1.80V TYP"; "VDD2H = 1.01–1.12V; 1.05V TYP"; "VDD2L = VDD2H or 0.87–0.97V; 0.90V TYP"; "VDDQ = 0.50V or 0.45V TYP; 0.30V TYP (ODT off only)"; "Interface-LVSTL 0.5/0.3"; "I/O type: Low-swing single-ended, VSS terminated"; "Programmable VSS on-die termination (ODT)"; "DVFSQ support"; "Per byte and per pin DFE support"; IDD tables (Table 16, 18) |
| S-LP-07 | Micron, LPDDR4X/LPDDR4 SDRAM data sheet (Z42M, MT53E...), Rev. I | https://mm.digikey.com/Volume0/opasdata/d220001/medias/docus/8606/z42m-embedded-lpddr4x-lpddr4.pdf | 2023-04 | full text (first pages) | "VDD1/VDD2/VDDQ: 1.80V/1.10V/0.60V or 1.10V"; "512 Meg x 32 (2 channels x 16 I/O)"; "data rate range per pin: 4266–20 Mb/s"; "16n prefetch DDR architecture"; "8 internal banks per channel"; "Up to 8.5 GB/s per die x16 channel"; "Programmable VSS (ODT) termination" |
| S-LP-08 | Micron, "LPDDR5X CAMM2" technical brief, Rev. A | https://smtnet.com/library/files/upload/lpddr5x-camm2-technical-brief.pdf | 2023-12 | full text (PDF) | "Active power up to 61% lower per 64-bit bus at the same DDR5 speed"; "Significant power savings in system standby (80%)"; "dual-stacked DDR5 SODIMM (32,808 mm3) to LPCAMM2 (11,934 mm3)"; "Energy per Bit 4pJ/bit"; "Self-Refresh Power <1mW"; "Nominal Voltage (VDD/VDDQ) 1.05V / 0.5V"; "Module Capacity 16GB, 32GB, 64GB"; "only four package placements"; Table 2: IDD x8 (mA) DDR5-5600 vs LPDDR5X-6400: IDD0 32 vs 18, IDD2N 23 vs 7, IDD4R 302 vs 140, IDD6 5.5 vs 0.8; Table 1 forecast "LPDDR5X CAMM2 7500 8500 9600 / DDR5 SODIMM 5600 6400 7200" (2024/25/26); "shorter traces (millimeters) from DRAM to the memory controller" |
| S-LP-09 | JEDEC press release "JEDEC Publishes New CAMM2 Memory Module Standard" (JESD318), reprint Design & Reuse | https://us.design-reuse.com/news/55355/jedec-camm2-memory-module-standard.html | 2023-12-05 | full text | "JESD318 CAMM2 is available for download from the JEDEC website."; (paraphrase) common connector for DDR5 and LPDDR5/5X, different pinouts, mounting intentionally different; dual-channel and single-channel CAMM2; DDR5 single-channel halves at 2.85 mm and 7.5 mm heights; LPDDR5/5X CAMM2 for notebooks "and some server segments" |
| S-LP-10 | TechSpot, "JEDEC publishes CAMM2 memory standard with capacities up to 128 GB" | https://www.techspot.com/news/101162-jeded-publishes-camm2-memory-standard-capacities-up-128.html | 2023-12 | search snippet only | "capacities from 8 GB to 128 GB" (snippet) |
| S-LP-11 | JEDEC "LPDDR5 CAMM2 Connector Performance Standard" PS-007A (Business Wire) | https://businesswire.com/news/home/20241031440182/en/JEDEC-Publishes-LPDDR5-CAMM2-Connector-Performance-Standard | 2024-10-31 | search snippet only | "JEDEC announced the publication of PS-007A LPDDR5 CAMM2 Connector Performance Standard" |
| S-LP-12 | JEDEC press release on JESD328 SOCAMM2 (reprint, StorageNewsletter) | https://www.storagenewsletter.com/2025/10/29/jedec-upcoming-standard-jesd328-socamm2-for-low-profile-lpdram-modules/ | 2025-10-20 (reprint 10-29) | full text | "the standard is forecast to support the full LPDDR5X data rate, including configurations up to 9.6Gb/s per pin where platform signal integrity allows"; "introduce a Serial Presence Detect (SPD) configuration device supporting module-level identification and telemetry"; "nearing completion of JESD328"; "Stay tuned for more updates and details when SOCAMM2 is published." Re-read 2026-12-15 (TV check §5): "nearing completion of JESD328: LPDDR5/5X Small Outline Compression Attached Memory Module (SOCAMM2) Common Standard". Final publication unconfirmed: jedec.org/standards-documents/docs/jesd328 returned 403; the Samsung SOCAMM2 page (S-LP-18) and Micron's 2026-03-16 release (https://micron.gcs-web.com/node/50236, full text: "SOCAMM2 products spanning 48GB to 256GB capacities") do not mention JEDEC status |
| S-LP-13 | JEDEC press release "JEDEC Previews LPDDR6 Roadmap Expanding LPDDR into Data Centers and Processing in Memory" (Business Wire; coverage TechPowerUp, HotHardware, Wccftech) | https://www.businesswire.com/news/home/20260422533176/en/ | 2026-04-22 | search snippet only | (snippets) LPDDR6 SOCAMM2 module standard "in development"; "up to 512 GB" module densities; LPDDR6 PIM standard "nearing completion"; narrower "x6" interface option; "flexible metadata carve-out"; JC-42.6 working on next JESD209-6 version |
| S-LP-14 | Tom's Hardware, "Nvidia's homegrown memory design is nearly complete and standardized: JEDEC says SOCAMM2 will replace the bespoke SOCAMM1 standard that Nvidia created" | https://www.tomshardware.com/pc-components/ram/nvidias-homegrown-memory-design-is-nearly-complete-and-standardized-jedec-says-socamm2-will-replace-the-bespoke-socamm1-standard-that-nvidia-created | 2025-10 | search snippet only | SOCAMM1 "developed outside JEDEC"; "694 I/O pins"; gen 1 at 8533 MT/s |
| S-LP-15 | Tom's Hardware, "Micron and SK hynix unveil LPDDR5X SOCAMM up to 128GB for AI servers" | https://www.tomshardware.com/pc-components/ram/micron-and-sk-hynix-unveil-lpddr5x-socamm-up-to-128gb-for-ai-servers | 2025-03 | search snippet only | "Nvidia had to use soldered-down LPDDR5X memory packages as no standard LPDDR5X memory modules would meet its capacity requirements"; "A SOCAMM measures 14x90mm ... and carries up to four 16-die LPDDR5X memory stacks"; initial capacity 128 GB |
| S-LP-16 | ServeTheHome, "Micron SOCAMM memory powers next-gen NVIDIA Grace GB300 servers" | https://servethehome.com/micron-socamm-memory-powers-next-gen-nvidia-grace-gb300-servers | 2025-03-24 | full text | "they are modular LPDDR5X which means they can be replaced"; "the three screws that keep each memory module in place"; "One of the challenges with the NVIDIA Grace CPU has been the memory configurations" |
| S-LP-17 | TrendForce, "SOCAMM war heats up: Micron ships 256GB SOCAMM2 samples" | https://www.trendforce.com/news/2026/03/04/news-socamm-war-heats-up-micron-ships-256gb-socamm2-samples-topping-industry-capacity/ | 2026-03-04 | full text | "the industry's first monolithic 32Gb LPDDR5X die"; 192GB SOCAMM2 sampled Oct 2025; "cutting power consumption to one-third of standard RDIMMs"; "shrinking the footprint to just one-third the size"; "SOCAMM combines four LPDDR DRAMs into a single, finger-sized substrate" (citing Hankyung/The Elec); up to 2 TB on an 8-channel CPU; verbatim: "enabling up to 2TB of LPDRAM on an 8-channel server CPU platform" and Micron "has started shipping customer samples of a 256GB SOCAMM2" (quote confirmed by round-8 accuracy reviewer's fetch, 2026-12-16) |
| S-LP-18 | Samsung Semiconductor, SOCAMM2 product page | https://semiconductor.samsung.com/dram/module/socamm2 | accessed 2026-12-15 | full text | "Each module provides up to 153.6 GB/s of bandwidth — up to 2.6× higher than DDR-based server memory"; "more than 70% better power efficiency" (both vs "conventional DDR5 based RDIMM modules"); "installed in a horizontal orientation"; "based on internal testing" |
| S-LP-19 | TrendForce, "SK hynix starts mass production of 192GB SOCAMM2 ..." | https://www.trendforce.com/news/2026/04/20/news-sk-hynix-starts-mass-production-of-192gb-socamm2-tapping-1c-dram-and-nvidia-rubin-optimization/ | 2026-04-20 | full text | "kicked off mass production of 192GB SOCAMM2 modules"; "built on its 10nm-class sixth-generation (1c) LPDDR5X"; "more than twice the bandwidth"; "over 75% improved energy efficiency compared with conventional RDIMM" |
| S-LP-20 | NVIDIA, Vera CPU performance tuning guide, "The NVIDIA Vera CPU and NVIDIA Vera Rubin" | https://docs.nvidia.com/dccpu/vera-perf-tuning-guide/vera-cpu-and-superchip.html | accessed 2026-12-15 | full text (tables partly garbled) | "Up to 1.5 TB SOCAMM"; "32x 32b channels"; "Up to 1.2 TB/s (256 GB to 768 GB LPDDR5X)"; "Up to 1 TB/s (1 TB, 1.5 TB LPDDR5X)"; "Up to ~1.1 TB/s" all-core; 16 Gb 2-rank 384 GB at 9600 MT/s = 1229 GB/s; Vera Rubin: 24 Gb 2-rank, "30x 32b", 7500 MT/s, 900 GB/s, "768 GB raw, 720 GB usable" |
| S-LP-21 | Tom's Hardware, "Hot Chips 2026: Nvidia breaks down 88-core Vera CPU ... 1.2 TB/s SOCAMM2 memory" | https://www.tomshardware.com/pc-components/cpus/hot-chips-2026-nvidia-breaks-down-88-core-vera-cpu-spatial-multithreading-benchmarked-1-2-tb-s-socamm2-memory-agentic-workloads-detailed-and-more | 2026-08 | search snippet only | eight SOCAMM2 slots, up to 1.5 TB, 1.2 TB/s; choice of LPDDR5X over RDIMM driven by power ("bandwidth per watt"), "only possible because of the serviceable SOCAMM2 design"; 9600 MT/s; eight 128-bit LPDDR5X controllers |
| S-LP-22 | NVIDIA, Grace performance tuning guide (index) | https://docs.nvidia.com/dccpu/grace-perf-tuning-guide/ | accessed 2026-12-15 | full text | "120GB, 240GB, and 480GB on-module memory options"; "Up to 384 GB/s for 480GB"; "Up to 512 GB/s for 120GB, 240GB"; "up to 960 GB of server-class LPDDR5X memory with Error Correction Code (ECC)"; "The Grace CPU LPDDR5X memory subsystem provides up to 500 GB/s of bandwidth in only about 16W"; GH200 "up to 480 GB LPDDR5X" |
| S-LP-23 | NVIDIA, Grace tuning guide, "Understanding your Grace machine" (system.html) | https://docs.nvidia.com/dccpu/grace-perf-tuning-guide/system.html | accessed 2026-12-15 | full text | dmidecode: "Type: LPDDR5"; "Total Width: 540 bits"; "Data Width: 480 bits"; "Error Correction Type: Single-bit ECC" |
| S-LP-24 | NVIDIA Technical Blog, "NVIDIA Grace CPU Superchip Architecture In Depth" | https://developer.nvidia.com/blog/nvidia-grace-cpu-superchip-architecture-in-depth | 2023-01-20 | full text | "up to 960 GB of server-class low-power DDR5X (LPDDR5X) memory with ECC"; "LPDDR5X with ECC, co-packaged"; "provides up to 53% more bandwidth" and "at one-eighth the power per gigabyte per second" vs eight-channel DDR5 "while being similar in cost"; HBM2e "at more than 3x the cost-per-gigabyte and only one-eighth the maximum capacity" |
| S-LP-25 | Supermicro ARS-511GD-NB-LCC (GB300 desktop) datasheet page | https://www.supermicro.com/en/products/system/datasheet/ars-511gd-nb-lcc | 2025–26 | search snippet only | "4x 128GB LPDDR5x SOCAMM (Total 496GB total memory per NVIDIA Grace CPU)"; NVIDIA figure "up to 496GB of LPDDR5X with 396GB/s" |
| S-LP-26 | Gigabyte NVIDIA 2026 1H product guide (GB300 NVL72) | https://www.gigabyte.com/FileUpload/Global/WebPage/1052/NVIDIA_2026_1H_V2.pdf | 2026 | search snippet only | "up to 17 TB LPDDR5X memory with Error-correction code (ECC)"; 480 GB LPDDR5X per CPU |
| S-LP-27 | Apple, Mac Studio technical specifications | https://www.apple.com/mac-studio/specs/ | accessed 2026-12-15 | full text | M5 Max "460GB/s" / "614GB/s", up to 128 GB; M5 Ultra "1.2TB/s", up to 512 GB |
| S-LP-28 | MacRumors, "Apple Announces M4 Max Chip ..." (restating Apple newsroom) | https://www.macrumors.com/2024/10/30/apple-announces-m4-max-chip/ | 2024-10-30 (accessed 2026-12-15) | full text (TV check 2026-12-15; was search snippet) | "supports up to 128GB of unified memory with up to 546GB/s of memory bandwidth"; no memory type. The 410 GB/s for the 14-core M4 Max is confirmed by Apple's tech specs (S-XC-38) |
| S-LP-29 | Apple newsroom, "Apple unveils new Mac Studio, the most powerful Mac ever" | https://apple.com/newsroom/2025/03/apple-unveils-new-mac-studio-the-most-powerful-mac-ever | 2025-03-05 | search snippet only | M3 Ultra "over 800GB/s of memory bandwidth"; up to 512 GB unified memory |
| S-LP-30 | Tom's Hardware, "Exploring Apple silicon's local AI performance ... M4 Max" | https://www.tomshardware.com/desktops/exploring-apple-silicons-local-ai-performance-with-the-mac-studio-and-m4-max-m4-max-beats-gb10-and-strix-halo-in-decode-throughput-but-memory-bandwidth-isnt-everything | 2025–26 | search snippet only | M4 Max "LPDDR5X-8533" on "512-bit" bus, marked with a question mark (Apple does not publish); M3 Ultra 819 GB/s |
| S-LP-31 | AMD, Ryzen AI Max+ 395 product page | https://www.amd.com/en/products/processors/laptop/ryzen/ai-300-series/amd-ryzen-ai-max-plus-395.html | accessed 2026-12-15 | search snippet only (page timed out) | "Memory Config 128GB, Memory Speed 8000MT/s, Memory Bandwidth 256GB/s"; 256-bit LPDDR5X; up to 96 GB assignable to graphics |
| S-LP-32 | TechPowerUp, "Intel Lunar Lake Technical Deep Dive" | https://techpowerup.com/review/intel-lunar-lake-technical-deep-dive/single-page.html | 2024-06 | search snippet only | "The presence of on-package memory lowers the memory physical-layer PHY power by 40% versus having memory chips on the motherboard or socketed as SO-DIMMs or CAMM2 modules" |
| S-LP-33 | Liliputing, "Intel Lunar Lake mobile chips ..." | https://liliputing.com/intel-lunar-lake-mobile-chips-bring-3x-boost-in-ai-50-faster-graphics-40-lower-power-consumption/ | 2024-06 | search snippet only | "saves up to 250mm² of physical space, and reduces PHY power by up to 40%"; 16 GB or 32 GB LPDDR5X-8533 |
| S-LP-34 | Tom's Hardware, "Lunar Lake's integrated memory is an expensive one-off — Intel rejects the approach for future CPUs due to margin impact" | https://www.tomshardware.com/pc-components/cpus/lunar-lakes-integrated-memory-is-an-expensive-one-off-intel-rejects-the-approach-for-future-cpus-due-to-margin-impact | 2024-11 | headline + search snippet only | headline; "volume memory will be off-package in the roadmap going forward" |
| S-LP-35 | Tom's Hardware, "Lenovo ThinkPad P1 Gen 7 is the world's first laptop to sport LPCAMM2 memory" | https://www.tomshardware.com/laptops/lenovo-thinkpad-p1-gen-7-is-the-worlds-first-laptop-to-sport-lpcamm2-memory | 2024-04 | search snippet only | "maximum supported capacity of 64GB"; "LPDDR5X memory rated at 7,500 MT/s"; "a single module uses the entire 128-bit memory bus width" |
| S-LP-36 | iFixit, ThinkPad P1 Gen 7 LPCAMM2 replacement guide | https://www.ifixit.com/Guide/Lenovo+ThinkPad+P1+Gen+7+LPCAMM2+Memory+Replacement/172267 | 2024 | search snippet only | "LPCAMM2 LPDDR5x at 7467 MT/s, up to 64 GB" |
| S-LP-37 | HotHardware, "Lenovo reveals 96GB LPCAMM2 at 9600 MT/s" / TechSpot, Samsung 96 GB LPCAMM2 | https://hothardware.com/news/lenovo-reveals-96gb-lpcamm2 | 2026-02 | search snippet only | Samsung 96 GB LPCAMM2 rated 9600 MT/s; Micron 9600 MT/s module used in Intel Panther Lake demos at CES 2026; Panther Lake supports LPDDR5X/LPCAMM2 up to 9600 MT/s (3DNews) |
| S-LP-38 | JEDEC press release, LPDDR5X / JESD209-5B (reprint Design & Reuse) | https://www.design-reuse.com/news/50372/jedec-low-power-memory-5g-ai.html | 2021-07-28 | full text | "Speed extension up to 8533 Mbps (versus up to 6400 Mbps in the previous revision)"; "Signal Integrity improvements with TX/RX equalization"; "Reliability improvements via the new Adaptive Refresh Management feature" |
| S-LP-39 | TechPowerUp / Guru3D, "JEDEC Updates Standard for Low Power Memory Devices: LPDDR5" (JESD209-5) | https://techpowerup.com/252798/jedec-updates-standard-for-low-power-memory-devices-lpddr5 | 2019-02-19 | search snippet only | 6400 MT/s, "double" LPDDR4's 3200 MT/s at its 2014 publication; "Optional Link ECC" (fragment) |
| S-LP-40 | eeNews Europe, "JEDEC reveals JESD229-2 Wide I/O 2 mobile DRAM standard" | https://www.eenewseurope.com/en/jedec-reveals-jesd229-2-wide-i-o-2-mobile-dram-standard/ | 2014-09-08 | full text | "Number of channels: 4 and 8"; 1066 and 800 Mbps; "four times the memory bandwidth (up to 68GBps)"; 8 Gb to 32 Gb; "1.1V supply voltage"; "the Wide I/O 2 die is optimized to stack on top of a system on chip (SOC)" |
| S-LP-41 | Semiconductor Engineering, "Mobile Memory Madness" (M. LaPedus) | https://semiengineering.com/mobile-memory-madness | 2012-11-15 | full text | IMEC: substrate and TSV cost "eliminates the product margins for consumer applications"; "the TSV creation process is 40% or more of the total cost for a 3D device"; Wide I/O raises AP cost from ~$28 (PoP) to ~$50 (some experts); "It's unclear how to deal with the thermal issues."; Samsung: Wide I/O-2 "50% to 60% less power than LPDDR4"; LPDDR4 "more evolutionary and safe path" |
| S-LP-42 | heise online, "Mobile HBM: super-fast DRAM for (Apple) smartphones with AI" | https://heise.de/-10386542 | 2025-05-16 | full text (German, digest) | LPW / LLW (low-power / low-latency wide I/O) stacked LPDDR in development; "could be used from 2027"; LPDDR5X-8500 x16 = 17 GB/s; Wide I/O used in PlayStation Vita; SK hynix Vertical Fan-Out stacking |
| S-LP-43 | TrendForce, "CXMT starts LPDDR6 mass production at 12800Mbps ..." | https://www.trendforce.com/news/2026/09/08/news-cxmt-starts-lpddr6-mass-production-at-12800mbps-open-to-global-customers-as-apple-ties-draw-attention/ | 2026-09-08 | full text | "officially announced mass production of LPDDR6"; "reaches a peak data rate of 12,800Mbps and operates at 10,667Mbps when paired with the SoC"; "up to 60% higher peak bandwidth and 20% lower power consumption than LPDDR5X running at 10,667Mbps" (internal test); "built on 16Gb dies"; Xiaomi 18 Fold |
| S-LP-44 | TrendForce, "Samsung's LPDDR6 passes industry-first Snapdragon validation at 10.7 Gbps" | https://www.trendforce.com/news/2026/09/23/news-samsungs-lpddr6-passes-industry-first-snapdragon-validation-at-10-7-gbps-galaxy-s27-may-split-memory-tiers/ | 2026-09-23 | full text | "the first to validate LPDDR6 on the Snapdragon 8 Elite Extreme Gen 6"; "up to 10.7 Gbps"; "improving power efficiency by as much as 21% over LPDDR5X"; 2024 shipped 10.7 Gbps LPDDR5X on Dimensity 9400 |
| S-LP-45 | electronicsforu, "CXMT ships LPDDR6 and brings PAM3 to phone memory" | https://www.electronicsforu.com/news/cxmt-ships-lpddr6-and-brings-pam3-to-phone-memory | 2026-09-01 | full text | "The new standard supports PAM3, or three-level pulse amplitude modulation." (single-source claim; see Conflicts) |
| S-LP-46 | Synopsys blog, "Delivering LPDDR6 Read/Write Eyes at 10.67 Gb/s" | https://www.synopsys.com/blogs/chip-design/delivering-lpddr6-read-write-eyes-10-6-gbps.html | 2026-01-20 | full text | "JEDEC's LPDDR6 standard defines starting data rates of 10.67 Gb/s, scaling toward 14.4 Gb/s"; "Dual-channel organization (2×24-bit)" (per PHY) |
| S-LP-47 | Wccftech, "Mobile DRAM prices expected to increase by ~100% QoQ ... as high as $21/GB" (citing SemiAnalysis, TrendForce) | https://wccftech.com/mobile-dram-prices-expected-to-increase-by-100-quarter-over-quarter-as-long-term-agreements-now-getting-signed-at-prices-as-high-as-21-gb/ | 2026-05-04 | full text | "LPDDR5 contract prices were recently hovering at around $10/GB" (SemiAnalysis); "between $19.3/GB and $19.8/GB" projected 2Q26; "TrendForce expects mobile DRAM 2Q26 pricing growth of +93-98% QoQ"; LTA "ceiling of ~$1,350 and floor of ~$500" per 64 GB |
| S-LP-48 | Tom's Hardware, "Samsung introduces SOCAMM2 LPDDR5X memory module for AI data centers" | https://www.tomshardware.com/tech-industry/samsung-introduces-socamm2-lpddr5x-memory-module-for-ai-data-centers | 2025-12 | search snippet only | "LPDDR5X is not inherently cheaper than DDR5, and SOCAMM2 adds new packaging and mechanical complexity" |
| S-LP-49 | MediaTek, Dimensity 9400 product page | https://www.mediatek.com/products/smartphones/mediatek-dimensity-9400 | 2024-10 | lead from decode-chassis envelope (full text there 2026-12-04); not re-fetched | "Memory Type LPDDR5X ... Max Memory Frequency Up to 10667 Mbps" |
| S-LP-50 | Samsung newsroom, "Samsung develops industry's fastest 10.7Gbps LPDDR5X DRAM" | https://news.samsung.com/global/samsung-develops-industrys-fastest-10-7gbps-lpddr5x-dram-optimized-for-ai-applications | 2024-04-17 | search snippet only | "Industry's Fastest 10.7Gbps LPDDR5X DRAM" |

---

## Facts by type

Bandwidth convention: GB/s = 10^9 bytes/s. Peak bandwidth = data pins × pin rate ÷ 8.

### LPDDR4 / LPDDR4X (JESD209-4, 2014; LPDDR4X is a low-VDDQ extension)
- Organisation: **two independent x16 channels per die** ("512 Meg x 32 (2 channels x 16 I/O)"), 8 banks per channel,
  16n prefetch → 16 × 16 bit = 256 bit = 32 B per access, BL16/32 [vendor spec, S-LP-07].
- Pin rate up to 4266 Mb/s; "Up to 8.5 GB/s per die x16 channel" [vendor spec, S-LP-07].
- Voltages: VDD1 1.8 V, VDD2 1.1 V, **VDDQ 0.6 V (LPDDR4X) or 1.1 V (LPDDR4)** [vendor spec, S-LP-07]. Dropping VDDQ
  from 1.1 V to 0.6 V is the whole difference between LPDDR4 and LPDDR4X at the I/O.
- I/O: "Programmable VSS (ODT) termination" [vendor spec, S-LP-07].
- LPDDR4 published 2014 at 3200 MT/s (stated in the LPDDR5 release) [JEDEC via press, S-LP-39].

### LPDDR5 (JESD209-5, Feb 2019) and LPDDR5X (JESD209-5B, Jul 2021)
- LPDDR5: up to 6400 MT/s; optional link ECC [JEDEC via press, S-LP-39]. LPDDR5X: "optional extension" in
  JESD209-5B, "up to 8533 Mbps", TX/RX equalization, Adaptive Refresh Management [JEDEC via press, S-LP-38]. Later
  products and PHYs run 9600 and 10667 MT/s (Samsung 10.7 Gb/s part, Apr 2024 [press, S-LP-50]; MediaTek Dimensity
  9400 "up to 10667 Mbps" [vendor spec, S-LP-49]; Samsung shipped 10.7 Gb/s LPDDR5X on Dimensity 9400 in 2024
  [press, S-LP-44]). Synopsys: LPDDR5X "up to 10.67 Gbps" [vendor/IP, S-LP-05].
- Organisation (Micron Y52Q LPDDR5X): **dual x16 channels per die**, 16 banks (BG mode: 4 bank groups × 4 banks, or
  16-bank mode), 16n/32n prefetch, BL16/BL32, 2 KB page, "19.2 GB/s maximum bandwidth per channel" at 9600 MT/s
  [vendor spec, S-LP-06]. 16 Gb die = 2 × 8 Gb channels.
- Clocking: separate command clock CK and data clock WCK, WCK:CK = 2:1 or 4:1 [vendor spec, S-LP-06]. At 9600 Mb/s
  CK = 1200 MHz.
- Voltages: VDD1 1.8 V, VDD2H 1.05 V, VDD2L 0.9 V (or = VDD2H), **VDDQ 0.5 V (0.45 V up to 7500), 0.3 V with ODT off**
  [vendor spec, S-LP-06].
- I/O: "Interface-LVSTL 0.5/0.3", "Low-swing single-ended, VSS terminated", programmable VSS ODT, non-target ODT,
  DVFSQ, per-pin DFE [vendor spec, S-LP-06].
- Packages: 315-ball 12.4 × 15.0 mm (1 die, x32), 441-ball 14 × 14 mm, 496-ball UFBGA 0.65 mm seated height, 561-ball
  8 × 12.4 mm (2 dies, x64 = 4 channels) [vendor spec, S-LP-06].
- Currents, one 8 Gb channel of a 2-channel die (Micron, WT grade; max values except IDD4RQ typical) [vendor spec,
  S-LP-06]:
  - IDD4R at 9600: VDD1 17 mA, VDD2H 416 mA, VDDQ 121.5 mA (typ, 5 pF load, RON 40 Ω). IDD3N (active standby):
    VDD1 2.7, VDD2H 35, VDDQ 0.6 mA.
  - Self refresh (IDD6), typical 25 °C: VDD1 0.17, VDD2H 0.42, VDD2L 0.01, VDDQ 0.03 mA → ≈ 0.77 mW per 8 Gb (1 GB)
    channel [estimate: 0.17×1.8 + 0.42×1.05 + 0.03×0.5]. At 85 °C (max): VDD1 1.2, VDD2H 7.0 mA → ≈ 9.6 mW per GB.
    "the VDDQ power rail may be turned off by the controller" in self refresh.
  - **Read energy per bit, device only ≈ 3.2 pJ/bit** [estimate: (IDD4R − IDD3N) per rail × V: VDD2H 381 mA × 1.05 V =
    400 mW, VDD1 14.3 mA × 1.8 V = 26 mW, VDDQ 121 mA × 0.5 V = 61 mW, total 487 mW ÷ (16 × 9.6 Gb/s = 153.6 Gb/s);
    uses worst-case max currents, so typical is lower; excludes controller and PHY on the host].
- Micron measured (1-beta DDR5 x8 at 5600 vs LPDDR5X x8 at 6400, per die, mA): IDD0 32 vs 18; IDD2N 23 vs 7; IDD4R
  302 vs 140; IDD6 5.5 vs 0.8 [vendor spec, S-LP-08]. Energy per read bit ≈ 7.4 pJ/bit (DDR5: 302 mA × 1.1 V ÷
  44.8 Gb/s) vs ≈ 2.9 pJ/bit (LPDDR5X: 140 mA × 1.05 V ÷ 51.2 Gb/s) [estimate; assumes the quoted currents are on the
  main 1.1 V / 1.05 V rail, which the brief does not state].
- Die density at the same node is the same as DDR5 (≈ 0.43–0.45 Gb/mm² at D1b) [lead from decode-chassis envelope,
  TechInsights FMS 2025 slide; not re-verified here]. The LPDDR cost penalty is not in the die.
- Micron 1-gamma LPDDR5X 16 GB sampling; 32 Gb monolithic LPDDR5X die (Micron, 2026) [press, S-LP-17].

### LPDDR6 (JESD209-6, published 2025-07-09)
- Channel: **24-bit per die = two 12-bit sub-channels**, 4 CA pins per sub-channel; sub-channels share CK and RESET
  [JEDEC via press, S-LP-01; press, S-LP-03, S-LP-04]. Synopsys: "up to 96 bits per package with 4 channels"
  [S-LP-05].
- Burst: **BL24** on a 12-bit sub-channel = 288 bits = 256 data + 32 overhead bits (mask, ECC, EDC) → 32 B access,
  88.9 % payload efficiency [press, S-LP-04]. On-the-fly 32 B and 64 B bursts [JEDEC via press, S-LP-01]. Metadata
  travels inside the burst instead of on separate pins (LPDDR5 used DMI pins) [press, S-LP-03].
- Pin rates: 10,667–14,400 MT/s [press, S-LP-02; S-LP-46]. Bandwidth per 24-bit channel at 14.4 Gb/s: 43.2 GB/s raw,
  38.4 GB/s payload (×0.889) — "doubling ... LPDDR5X-9600" (19.2 GB/s per x16 channel) [press, S-LP-04; arithmetic].
  Note the doubling compares a 24-bit channel with a 16-bit one at a 50 % higher pin rate.
- Voltages: two VDD2 rails, VDD2C ≈ 1.0–1.025 V and VDD2D ≈ 0.875 V [press, S-LP-03, S-LP-04]. VDDQ not found.
- Power features: DVFSL (lower VDD2 at low frequency), Dynamic Efficiency mode (one sub-channel's I/O serves both
  sub-channels, "up to ~1/2 bandwidth" trade), partial self refresh, active refresh, alternating clock command inputs,
  dynamic write NT-ODT [JEDEC via press, S-LP-01; press, S-LP-04].
- RAS: on-die ECC, programmable link protection, CA parity, error scrubbing, MBIST, PRAC (row-hammer), carve-out
  meta mode, ALERT pin with fault registers [JEDEC via press, S-LP-01, S-LP-04].
- Densities: 4 Gb to 64 Gb per x24 channel device (FoneArena summary of the release) [press, search snippet only].
- SK hynix ISSCC 2026: 16 Gb, 1c node, 14.4 Gb/s/pin at 1.025 V; claims −20 % power, +50 % bandwidth vs LPDDR5X
  [paper via press, S-LP-03].
- Status (late 2026): CXMT announced mass production (16 Gb dies, 16 GB in 1,295-ball FBGA, 10,667 MT/s in Xiaomi
  18 Fold, 12,800 peak) [press, S-LP-43]; Samsung 16 GB validated on Snapdragon 8 Elite Extreme Gen 6 at up to
  10.7 Gb/s, −21 % power claim (Sep 2026) [press, S-LP-44]; SK hynix mass production planned 2H 2026 [press,
  S-LP-43]. No independent confirmation of LPDDR6 in a shipping handset was found by 2026-09 [press, S-LP-45].
- Roadmap (JEDEC, 2026-04-22): next JESD209-6 version (data-center features, x6 narrow option, flexible metadata
  carve-out), LPDDR6 SOCAMM2 module in development, LPDDR6-PIM standard nearing completion, module capacities up to
  512 GB [JEDEC via press, S-LP-13, search snippet only].

### LPCAMM2 / CAMM2 (JESD318, published 2023-12-05)
- One standard for DDR5 and LPDDR5/5X CAMM2; common connector, different pinouts, keyed mounting; dual-channel and
  single-channel variants; free JEDEC download [JEDEC via press, S-LP-09]. Capacities 8–128 GB [press, S-LP-10].
  Connector performance standard PS-007A for LPDDR5 CAMM2 (Oct 2024) [JEDEC via press, S-LP-11].
- LPCAMM2 = **128-bit LPDDR5X** on **four packages** (one module fills the whole 128-bit client memory bus, replacing
  two SODIMMs) [vendor spec, S-LP-08; press, S-LP-35]. Compression-attached to a connector, held by screws.
- Micron brief: up to 9.6 Gb/s; 16/32/64 GB; VDD/VDDQ 1.05/0.5 V; "Energy per Bit 4pJ/bit"; volume 11,934 mm³ vs
  32,808 mm³ for dual-stacked DDR5 SODIMMs (64 % less); active power up to 61 % lower per 64-bit bus at the same speed
  (4800 MT/s, AI benchmark), 57 % (PCMark 10, Cinebench); standby −80 % [vendor spec, S-LP-08].
- First laptop: Lenovo ThinkPad P1 Gen 7 (Apr 2024), LPDDR5X-7500 (7467) LPCAMM2, up to 64 GB [press, S-LP-35,
  S-LP-36]. 2026: Crucial 8533 MT/s modules; Samsung 96 GB at 9600 MT/s pictured; Intel Panther Lake supports
  LPCAMM2 up to 9600 MT/s [press, S-LP-37].

### SOCAMM (gen 1, NVIDIA-led, not JEDEC) and SOCAMM2 (JESD328)
- SOCAMM: 14 × 90 mm, up to four 16-die LPDDR5X stacks, 128 GB initial, 694 I/O pins, 8533 MT/s, developed outside
  JEDEC for NVIDIA GB300 (Grace) [press, S-LP-14, S-LP-15]. Three screws per module, replaceable [press, S-LP-16].
- Why it exists: GB200 Grace used soldered LPDDR5X because "no standard LPDDR5X memory modules would meet its capacity
  requirements" [press, S-LP-15].
- SOCAMM2 / JESD328: JEDEC "nearing completion" (2025-10-20): full LPDDR5X rate up to 9.6 Gb/s "where platform
  signal integrity allows", SPD device for identification and telemetry, serviceable compact server form factor
  [JEDEC via press, S-LP-12]. Final publication not confirmed in sources seen (see Gaps).
- Module bandwidth: 128 bit × 9.6 Gb/s = 153.6 GB/s ("up to 153.6 GB/s", Samsung) [vendor spec, S-LP-18].
- Capacities: Micron 192 GB sampling Oct 2025; Micron 256 GB sampling Mar 2026 (32 Gb monolithic LPDDR5X die; 8
  modules = 2 TB per CPU) [press, S-LP-17]; SK hynix 192 GB mass production Apr 2026 on 1c LPDDR5X [press, S-LP-19];
  Samsung 192 GB flagship [press, S-LP-17].
- Vendor power claims vs DDR5 RDIMM: Micron "one-third" the power and footprint [S-LP-17]; Samsung ">70 % better power
  efficiency", "2.6×" bandwidth [S-LP-18]; SK hynix ">75 % improved energy efficiency", ">2×" bandwidth [S-LP-19]. All
  [vendor spec], internal tests, baselines not stated in detail.
- Price: "LPDDR5X is not inherently cheaper than DDR5, and SOCAMM2 adds new packaging and mechanical complexity"
  [press, S-LP-48].

### On-package / soldered LPDDR in products
| Product | Memory | Width | Rate | Peak BW | Capacity | Tag / src |
|---|---|---|---|---|---|---|
| NVIDIA Grace (C1) | LPDDR5X, co-packaged with CPU on the module, ECC | 480 data bits (SMBIOS "Data Width: 480 bits") | 8533 (derived) / 6400 for 480 GB (derived) | 512 GB/s (120/240 GB), 384 GB/s (480 GB) | 120/240/480 GB | vendor spec S-LP-22, S-LP-23 |
| Grace subsystem power | — | — | — | "up to 500 GB/s ... in only about 16W" → ≈ 4 pJ/bit | — | vendor spec S-LP-22; arithmetic |
| GB200 Grace | soldered LPDDR5X | — | — | — | 480 GB per Grace | press S-LP-15 |
| GB300 Grace | SOCAMM (4 × 128 GB) | — | — | 396 GB/s (NVIDIA figure) | "Total 496GB" per Grace | vendor spec S-LP-25 (snippet) |
| GB300 NVL72 rack | LPDDR5X with ECC | — | — | — | "up to 17 TB" over 36 Grace | vendor spec S-LP-26 (snippet) |
| NVIDIA Vera | 8 × SOCAMM2 | 1024 bit ("32x 32b channels") | 9600 | 1229 GB/s (384 GB); "up to 1.2 TB/s" ≤ 768 GB; "up to 1 TB/s" at 1–1.5 TB | up to 1.5 TB | vendor spec S-LP-20 |
| Vera Rubin superchip | LPDDR5X (SOCAMM2), 24 Gb dies, 2 ranks | 960 bit ("30x 32b") | 7500 | 900 GB/s | "768 GB raw, 720 GB usable" | vendor spec S-LP-20 |
| Apple M4 Max | LPDDR5X, on package | 512 bit (press inference) | 8533 (press inference) | 546 GB/s | up to 128 GB | vendor spec S-LP-28; press S-LP-30 |
| Apple M3 Ultra | LPDDR5 (two dies) | 1024 bit (estimate) | 6400 (estimate) | 819 GB/s ("over 800GB/s") | up to 512 GB | vendor spec S-LP-29; press S-LP-30 |
| Apple M5 Max / M5 Ultra | LPDDR (type not stated) | 512 / 1024 bit (estimate) | 9600 (estimate) | 614 GB/s / 1.2 TB/s | 128 / 512 GB | vendor spec S-LP-27 |
| Intel Lunar Lake | LPDDR5X-8533 on package | 128 bit (press) | 8533 | 136.5 GB/s (arithmetic) | 16 / 32 GB | press S-LP-32, S-LP-33 |
| AMD Strix Halo (Ryzen AI Max+ 395) | LPDDR5X-8000, soldered | 256 bit | 8000 | 256 GB/s | 128 GB | vendor spec S-LP-31 (snippet) |

Width/rate checks [estimate, arithmetic]: 512 × 8.533 / 8 = 546 GB/s; 1024 × 6.4 / 8 = 819 GB/s; 512 × 9.6 / 8 =
614 GB/s; 1024 × 9.6 / 8 = 1229 GB/s; 480 × 8.533 / 8 = 512 GB/s; 480 × 6.4 / 8 = 384 GB/s; 960 × 7.5 / 8 = 900 GB/s.
Apple does not publish widths or memory types; the widths are the only combination of standard bus widths and
standard LPDDR speed grades that reproduces Apple's numbers.

### Wide I/O 2 (JESD229-2, Sept 2014)
- 4- or 8-channel die, 800/1066 Mb/s, up to 68 GB/s per die (34 GB/s for the 4-channel die), 8–32 Gb, 1.1 V, 32
  banks, 4 KB / 2 KB page; die "optimized to stack on top of a system on chip" [JEDEC via press, S-LP-40].
  68 GB/s ÷ 1.066 Gb/s → 512 data bits [estimate, arithmetic].
- Original Wide I/O (JESD229, 2011) shipped in the PlayStation Vita [press, S-LP-42]. Wide I/O 2 found no volume
  product in sources seen.
- Why it stalled (2012 view): TSV cost "40% or more of the total cost for a 3D device"; AP cost ~$28 → ~$50; thermal
  unclear; known-good-die test and supply chain not ready; LPDDR4 the "evolutionary and safe path" [press, S-LP-41].
- Revival: stacked "LPW"/"LLW" wide-I/O LPDDR ("mobile HBM") in development for ~2027 phones [press, S-LP-42].

### ECC on LPDDR
- LPDDR5/5X: optional **link ECC** (protects the transfer on the wire, generated by the sender and checked by the
  receiver; not storage protection) [vendor spec, S-LP-06; JEDEC via press, S-LP-39]. The LPDDR5X data sheet lists
  no on-die ECC (none found in S-LP-06 feature list).
- LPDDR6: **on-die ECC** plus programmable link protection, metadata bits inside each burst, CA parity, scrubbing
  [JEDEC via press, S-LP-01; S-LP-04].
- Grace: "LPDDR5X memory with Error Correction Code (ECC)" [S-LP-22]; SMBIOS reports "Single-bit ECC", Data Width 480
  of Total Width 540 bits [S-LP-23]. Vera Rubin: "768 GB raw, 720 GB usable" [S-LP-20]; GB300: 4 × 128 GB = 512 GB
  installed, "496GB" listed [S-LP-25]. These suggest NVIDIA dedicates part of the LPDDR capacity/channels to check
  bits (720/768 = 30/32; 480/512 = 30/32 channels) [estimate: inference from public numbers; NVIDIA does not describe
  the scheme]. Mechanism note: an x16 LPDDR channel has no spare "9th byte" like a 72-bit DDR5 ECC DIMM, so a
  controller must either dedicate whole channels/devices to check bits or store check bits in-line in the data
  space.

### Price per GB
- LPDDR5 contract ≈ $10/GB (early 2026, SemiAnalysis), projected $19.3–19.8/GB in 2Q26; mobile DRAM +93–98 % QoQ in
  2Q26 (TrendForce) [analyst estimate via press, S-LP-47]. 2026 is a price-spike regime.
- NVIDIA (2023): Grace LPDDR5X subsystem "similar in cost" to eight-channel DDR5; HBM2e ">3x the cost-per-gigabyte"
  [vendor claim, S-LP-24].
- No like-for-like public LPDDR5X vs DDR5 $/GB series found (see Gaps). Lead (not re-verified): decode-chassis
  `memory_cost_inputs.yaml` has LPDDR5X/SOCAMM2 $13–21/GB vs DDR5 RDIMM contract $19–25/GB (2026, analyst notes).

---

## Mechanisms

**Why the LPDDR channel is 16 bits wide (and LPDDR6's 12).** A DRAM access delivers a fixed "atom": prefetch × width.
LPDDR4 and LPDDR5 use 16n prefetch on 16 pins: 16 × 16 = 256 bits = 32 bytes per burst, half a 64-byte cache line
(S-LP-06, S-LP-07). A narrow channel moves each 32 B atom from fewer, shorter on-die data paths and opens a smaller
row (2 KB page), so activation and internal data movement energy per access stay small. A narrow channel also means
many independent channels per chip (2 per die, 4 or more per package), which a phone SoC with CPU, GPU, NPU, display
and modem clients can keep busy in parallel. LPDDR4 made this move: the LPDDR3 die had a single channel, and the
LPDDR4 die has two independent x16 channels, each with its own command/address bus (search-snippet summaries of
Synopsys/SemiEngineering LPDDR4 articles, 2016; the white paper itself needs a login, so treat as [press, snippet]).
LPDDR6 keeps the 32 B atom but splits a 24-bit channel into two 12-bit sub-channels
running BL24: 12 × 24 = 288 bits = 256 data bits + 32 bits for metadata/ECC (S-LP-04). The extra width carries the
check bits inside the burst instead of on dedicated pins.

**Why "more and narrower channels" instead of a 64-bit DIMM channel.** A DDR5 DIMM spreads one access over 8–10
chips (x8 or x4) so that capacity scales by adding chips on the same bus. LPDDR serves one access from one die on a
private x16 link. To get bandwidth you add channels, each with its own command bus; Grace, Apple and Strix Halo reach
256–1024 bits by ganging 16–64 LPDDR channels. The cost is pins and controller shoreline on the SoC, and capacity per
channel is limited to the dies in one package (S-LP-06: 1 or 2 dies per x32 package; stacks to 16 dies in SOCAMM,
S-LP-15).

**Termination, and why LPDDR can spend so little on it.** A fast edge on a wire reflects from an unmatched end and
corrupts later bits. Termination places a resistor (on-die termination, ODT) at the receiver to absorb the wave.
Termination costs static current whenever the driver holds the line against the resistor. LPDDR4/4X/5/5X use LVSTL:
a low-swing single-ended driver with termination to ground (VSS) (S-LP-06, S-LP-07). Current flows only when driving
a 1, and the swing is set by VDDQ, which LPDDR cut from 1.1 V (LPDDR4) to 0.6 V (LPDDR4X) to 0.5 V (LPDDR5/5X), with
0.3 V allowed with ODT off at lower speeds (S-LP-06). Since resistive power goes as V²/R, 0.5 V instead of 1.1 V
cuts it by about 5× for the same resistances [estimate]. DDR4/DDR5 instead use POD (pseudo-open-drain) termination
to VDDQ at 1.1–1.2 V (DDR family notes; source to be cross-checked there). The low swing is affordable only because
the link is short and point-to-point: one controller pin to one (or a few) die pads in the same package or a few
centimetres away, with no connector and no second DIMM slot hanging on the bus. Every extra load, stub or connector
adds reflections and capacitance that a 0.5 V swing cannot overcome without stronger termination and equalisation
(LPDDR5X added TX/RX equalisation and per-pin DFE to reach 8.5–10.7 Gb/s, S-LP-38, S-LP-06). So: lower power, but
short reach and few loads.

**Low-power states.** Deep idle is where phones live. LPDDR offers power-down, self refresh with partial-array self
refresh (PASR: refresh only the segments holding data), deep sleep, and lets the controller switch off VDDQ in self
refresh (S-LP-06). Micron's LPDDR5X self-refresh current is about 0.77 mW per GB at 25 °C (estimate from IDD6), and
its x8 comparison shows IDD6 0.8 mA vs 5.5 mA for DDR5 (S-LP-08). Dynamic voltage and frequency scaling: DVFSC/E-DVFSC
lowers the core rail (VDD2L 0.9 V instead of 1.05 V) and DVFSQ lowers VDDQ at low speed (S-LP-06); LPDDR6's DVFSL does
the same with two VDD2 rails (S-LP-01). The split rails (1.8 V for pumps, ~1.05/0.9 V core, 0.5 V I/O) let each
block run at the lowest voltage it needs.

**WCK clocking.** LPDDR5 separates a slow command clock CK from a fast data clock WCK (2:1 or 4:1). Commands are
infrequent and run at 1.2 GHz or less while only the data path toggles at the full rate (S-LP-06). LPDDR6 fixes the
ratio at 2:1 (S-LP-03).

**Why LPDDR was soldered, and what changed.** The low-swing, lightly terminated link works because the channel is
a short point-to-point trace. A DIMM socket adds a connector discontinuity, longer traces and stubs; LPDDR's package
also has many more balls per bit than a DIMM edge allows (315–561 balls per package, S-LP-06), and its pinout was
never defined on a module. So LPDDR was soldered: on the board, on the package (Apple, Lunar Lake, Grace), or stacked
on the SoC as package-on-package in phones (gap: PoP source). CAMM2 changed the mechanics: a compression connector
(flat pads pressed onto a land grid, no edge-card stubs) sits next to the processor, the module lies flat, and the
four packages sit close to the connector, so trace lengths stay short (Micron: "shorter traces (millimeters) from DRAM
to the memory controller", S-LP-08). JEDEC then had to define LPDDR5 CAMM2 connector performance (PS-007A, S-LP-11)
and SOCAMM2 adds "up to 9.6Gb/s ... where platform signal integrity allows" (S-LP-12): the connector is still the
limit. On-package memory keeps a 40 % PHY power advantage over board or socketed memory (Intel, S-LP-32).

**Why a module was hard for LPDDR (summary for the script).** (1) Signal integrity: the unterminated/low-swing link has
little margin for a connector. (2) Width: one LPDDR channel is x16, so a 128-bit module needs 8 channels' worth of
signals and many CA lines through one connector (694 I/O on SOCAMM, S-LP-14). (3) Capacity: LPDDR capacity comes from
die stacking inside the package (up to 16-high in SOCAMM, S-LP-15), not from adding chips on a shared bus. (4) No
standard: until JESD318 (2023) there was no LPDDR module pinout; SOCAMM (2025) was NVIDIA-specific before JESD328.

**ECC (link vs on-die vs system).** Link ECC (LPDDR5): check bits generated for each write burst and checked by the
DRAM, and vice versa for reads; protects only the wire. On-die ECC (LPDDR6, also DDR5): the DRAM stores check bits in
extra cells and corrects single-bit cell errors internally; the host normally does not see it. System (end-to-end)
ECC: the host controller stores its own check bits in DRAM so it can correct and report errors anywhere on the path;
DDR5 RDIMMs do this with extra chips on a 72/80-bit channel. LPDDR has no spare chip per access, so a server using
LPDDR (Grace) must reserve capacity or channels for check bits (see Facts; estimate). LPDDR6's 32 overhead bits per
256 data bits give room for this metadata inside each burst (S-LP-04).

**Energy per bit (what is counted).** Device read energy (core + DRAM I/O) of LPDDR5X ≈ 3 pJ/bit (estimate from
IDD, S-LP-06; Micron x8 comparison gives ≈ 2.9 vs ≈ 7.4 pJ/bit for DDR5, estimate from S-LP-08). Module/subsystem:
Micron quotes 4 pJ/bit for LPCAMM2 (S-LP-08); NVIDIA's 16 W at 500 GB/s is 4 pJ/bit for Grace's whole LPDDR5X
subsystem (S-LP-22). The vendor "one-third"/">70 %"/">75 %" SOCAMM2-vs-RDIMM claims are internal tests (S-LP-17/18/19).
NVIDIA's "one-eighth the power per GB/s" vs DDR5 (S-LP-24) is the most extreme claim and should not be used without
its context (2023, versus an unspecified DDR5 configuration).

---

## Conflicts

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

## Story hooks

1. **The same LPDDR5X die runs a phone and an 88-core server CPU.** The x16 channel designed for a battery is what
   NVIDIA put next to Grace and Vera: Vera's 1.2 TB/s comes from 64 LPDDR5X channels on eight SOCAMM2 modules
   (S-LP-20). The server world borrowed the phone's memory because the bottleneck became watts, not slots.
2. **Half a volt.** LPDDR5X signals swing 0.5 V (0.3 V with termination off) against DDR5's 1.1 V, terminated to
   ground so a 0 costs nothing (S-LP-06). That one choice is most of the power gap, and it is also why LPDDR could not
   go through a connector for 20 years.
3. **Soldered for a reason, unsoldered by a connector.** LPDDR was soldered because its link has no margin for a slot.
   CAMM2's flat compression connector (2023) and SOCAMM2 (2025) put it on a module, and the spec still says "up to
   9.6 Gb/s where platform signal integrity allows" (S-LP-12). Meanwhile, Intel measured a 40 % PHY power saving by
   moving memory onto the package (S-LP-32), then dropped the idea for cost/margin (S-LP-34): the same trade seen
   from the other side.
4. **Capacity by stacking, not by adding slots.** A DDR5 server adds DIMMs; LPDDR adds dies inside a package: four
   16-high stacks per SOCAMM (S-LP-15), 256 GB per module with 32 Gb dies (S-LP-17). Capacity per channel is fixed at
   manufacture.
5. **ECC is the server tax on phone memory.** An x16 LPDDR channel has no spare byte lane, so NVIDIA's Vera Rubin
   lists "768 GB raw, 720 GB usable" (S-LP-20): 1/16 of the memory pays for protection (estimate of mechanism).
   LPDDR6 builds the answer into the standard: 32 overhead bits ride in every 288-bit burst (S-LP-04).
6. **LPDDR6's odd number, 24.** Two 12-bit sub-channels × 24 beats = 288 bits = 256 + 32. The width was chosen so
   metadata fits in the burst without extra pins (S-LP-04).
7. **Self refresh ≈ 1 mW per GB.** A phone keeps 12–16 GB alive all night for roughly 10 mW at room temperature
   (estimate from IDD6, S-LP-06), and DDR5's self-refresh current is ~7× higher per die (S-LP-08).
8. **Apple's "unified memory" is just very many LPDDR channels.** 546 GB/s (M4 Max) and 1.2 TB/s (M5 Ultra) come out
   exactly as 512 or 1024 bits of LPDDR at standard speeds (S-LP-27, S-LP-28) — the same bandwidth class as a GPU's
   GDDR, at LPDDR power, but the capacity is fixed when the package is built.
9. **Wide I/O: the road not taken, then taken by HBM.** JEDEC's Wide I/O 2 (2014) stacked a 512-bit DRAM on the phone
   SoC with TSVs; TSV cost and heat killed it in phones (S-LP-40, S-LP-41). The same wide-and-slow idea succeeded in
   HBM next to GPUs and may return to phones as "LPW" around 2027 (S-LP-42).

---

## Gaps

- No JEDEC page could be opened (HTTP 403); all JEDEC content is via reprints or snippets. JESD209-6 VDDQ, exact
  LPDDR6 bank organisation, and whether any LPDDR6 mode uses PAM3 were not found in a primary source.
- Publication of JESD328 (SOCAMM2) as a final standard: no source seen after Oct 2025 confirms the publication date
  (the April 2026 release speaks of an LPDDR6 SOCAMM2 "in development").
- SOCAMM/SOCAMM2 mechanical dimensions beyond "14 × 90 mm" (gen 1) and module power in W: not public in sources seen.
- How NVIDIA implements ECC on LPDDR5X (dedicated channels vs in-line check bits): not public; inference only.
- Phone package-on-package (PoP) facts (stack height, ball pitch, which SoCs): no source collected (search budget
  ran out). Needs one teardown or vendor PoP source.
- Like-for-like $/GB of LPDDR5X vs DDR5 (same date, same source): not found. AMD's 2026 blog on LPDDR5X in servers
  (https://amd.com/en/blogs/2026/a-look-ahead--extending-server-energy-efficiency-with-lpddr5x-me.html) timed out
  twice; worth a retry.
- Apple memory bus widths and memory types are not published by Apple; widths here are inferred.
- Termination resistances and swing levels per speed bin for LPDDR5X (needs the general AC/DC data sheet, not read).
- Micron's "<1 mW self-refresh" in the LPCAMM2 brief does not say per die, per package or per module.
