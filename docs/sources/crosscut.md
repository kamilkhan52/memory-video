# Cross-cutting system numbers (family code XC)

Scope: the axes that tie all memory types together: energy per bit by distance and interface, price per GB and per
GB/s over time, DRAM market structure and the HBM wafer trade, load-to-use latency by attach, the memory wall,
beachfront (bandwidth per mm of die edge) and per-pin rates, and workload drivers (LLM decode bytes per token,
canonical systems). Family specs (pin rates, widths, module formats) are in the per-family notes; numbers here that
depend on them say so.

Compiled 2026-12-15. Every source below was fetched or seen in a search result in this session unless stated.
Arithmetic done here is tagged `[model]` with the formula; reasoning-only numbers are `[estimate]`.

Note on search budget: the session's web-search quota ran out near the end; a few items (AMD EPYC 9005 channel count,
GDDR7 and LPDDR5X absolute prices, PHY edge widths) could not be re-checked and are listed under Gaps.

---

## 1. Sources

| ID | Title / publisher | URL | Date | Access | Exact quote(s) used |
|---|---|---|---|---|---|
| S-XC-01 | M. O'Connor et al., "Fine-Grained DRAM: Energy-Efficient DRAM for Extreme Bandwidth Systems", MICRO-50 (NVIDIA / UT Austin) | https://www.cs.utexas.edu/~skeckler/pubs/MICRO_2017_Fine_Grained_DRAM.pdf | 2017-10 | full text | "The energy to access a bit in HBM2 is approximately 3.97 pJ/bit"; "switching the capacitance on this datapath requires 2.24 pJ/bit of energy on average. In contrast, transferring the data over the I/O wires on the silicon interposer requires an additional 0.3 pJ/bit"; "with the average of 1.21 pJ/bit of activation energy, each HBM2 access incurs 3.92 pJ/bit of energy (including ECC overhead)"; Table 3 "Row activation (pJ) 909 909 227 / Pre-GSA data movement (pJ/b) 1.51 1.51 0.98 / Post-GSA data movement (pJ/b)∗ 1.17 1.02 0.40 / I/O (pJ/b)∗ 0.80 0.77 0.77 (∗ at 50% activity)"; Fig. 1a labels "GDDR5 14.0pJ/bit", "HBM2 3.9pJ/bit" within "60W DRAM power budget"; "A future exascale GPU with 4 TB/s of DRAM bandwidth would dissipate upwards of 120 W of DRAM power"; "(approximately 9.9 mm)" bank-to-bump path; "This 1 TB/s, 2 pJ/bit DRAM" |
| S-XC-02 | M. Horowitz, "1.1 Computing's energy problem (and what we can do about it)", ISSCC 2014 (DOI 10.1109/ISSCC.2014.6757323) | https://www.gwern.net/doc/cs/hardware/2014-horowitz-2.pdf | 2014-02 | full text | Fig. 1.1.9 "Rough energy costs for various operations in 45nm 0.9V": "Integer Add 8bit 0.03pJ, 32bit 0.1pJ; Mult 8bit 0.2pJ, 32bit 3.1pJ; FAdd 16bit 0.4pJ, 32bit 0.9pJ; FMult 16bit 1.1pJ, 32bit 3.7pJ; Memory Cache (64bit) 8KB 10pJ, 32KB 20pJ, 1MB 100pJ; DRAM 1.3-2.6nJ" (figure font is obfuscated in the PDF; decoded by a fixed character offset); text: "The energy cost of a DRAM access (1 to 2nJ) is a couple of orders-of-magnitude higher than the cost of an internal cache access or functional operation (10pJ)"; "very energy-inefficient I/O that DRAM systems use [8], which not only takes over 20pJ/bit"; "even when the I/O is improved, the energy cost of a DRAM access will still be large (10pJ/bit, 0.6nJ/8B)" |
| S-XC-03 | S. W. Keckler, "Life After Dennard and How I Learned to Love the Picojoule", MICRO-44 keynote slides (NVIDIA 2011); companion paper Keckler, Dally et al., "GPUs and the Future of Parallel Computing", IEEE Micro 31(5), 2011 (paper itself not opened) | https://pages.cs.wisc.edu/~markhill/restricted/micro11_keckler_keynote.pdf | 2011-12 | full text (slides) | Slide "Fundamental Energy Costs" (40 nm): "64-bit DP FMA 50pJ", "DRAM Rd/Wr", "Efficient off-chip link", "20-40x energy overhead" (per-item values not cleanly attributable in the text extraction; see note); slide "Energy Shopping List": "DFMA energy 50 pJ 7.6 pJ (40 nm, 10nm)", "64b 8 KB SRAM Rd 14 pJ 2.1 pJ", "Wire energy (256 bits, 10mm) 310 pJ 174 pJ", "DRAM interface pin bandwidth 4 Gbps 50 Gbps (45 nm, 16nm)", "DRAM interface energy 20-30 pJ/bit 2 pJ/bit", "DRAM access energy 8-15 pJ/bit 2.5 pJ/bit", "Vogelsang [Micro 2010]" |
| S-XC-04 | A. Olgun et al. (ETH SAFARI), "Understanding the Power Consumption of Modern High Bandwidth Memory: Experimental Analysis and Modeling Using Real HBM2 DRAM Chips", arXiv 2610.14244 | https://arxiv.org/pdf/2610.14244 | 2026-10-09 | full text | "we measure that GPU memory (HBM3E) power is as high as 248 W on average across three real NVIDIA H200 GPUs (§6.2), approximately 35% of the GPU's 700 W power budget"; "The resulting read throughput (4.50 TB/s) matches the throughput we measure on the H200 systems (4.52 TB/s, 94% of the peak 4.8 TB/s) to within 1%"; "6.24 to 6.73 pJ/bit between 4.8 and 8.0 Gbps/pin for HBM4 at VDDC=1.05 V/VDDQ=0.9 V"; "HBM4's lower supply voltages reduce read energy per bit by 3.7%, 5.3%, and 9.5% compared to HBM3E"; "read energy per bit increases with data rate for both HBM3E and HBM4"; "IDD4R is 45.4% higher than IDD4W"; re-read 2026-12-15 (TV check §11): "We measure GPU memory power (reported by the 'nvidia-smi' tool [157]) in three NVIDIA H200 systems with identical HBM3E configurations"; "We attribute the remaining differences … to power that the measured GPU memory power includes but Ayna does not model."; "The exact HBM3E supply voltage value used in H200 is not disclosed." The paper does not say what nvidia-smi's memory power covers |
| S-XC-05 | L. James / Tom's Hardware, "HBM undergoes major architectural shakeup as TSMC and GUC detail HBM4, HBM4E and C-HBM4E 3nm base dies …" | https://www.tomshardware.com/pc-components/dram/hbm-undergoes-major-architectural-shakeup-as-tsmc-and-guc-detail-hbm4-hbm4e-and-c-hbm4e-3nm-base-dies-to-enable-2-5x-performance-boost-with-speeds-of-up-to-12-8gt-s-by-2027 | 2025-12-02 | full text | GUC comparison: HBM3E "~9.4 Gbps/pin", "1024-bit", "1.2 TB/s", "PHY size 11 mm²", "PHY power 6 W"; HBM4E "12 Gbps/pin", "2048-bit", "~3 TB/s", "15 mm²", "9 W"; HBM4 "8 GT/s official"; HBM4 "VDDQ 0.679–0.963 V (vendor-specific)"; HBM3E base die "1.1 V"; GUC: HBM4E "1.7x more efficient (including PHY and area)" |
| S-XC-06 | NVIDIA, "Grace Performance Tuning Guide" | https://docs.nvidia.com/dccpu/grace-perf-tuning-guide/ | 2024 (page undated) | full text | "The Grace CPU LPDDR5X memory subsystem provides up to 500 GB/s of bandwidth in only about 16W."; "That is one fifth the power of 12 channels of conventional DDR5 memory." |
| S-XC-07 | Micron GDDR6X device power table, as reported by Tom's Hardware / AnandTech (Micron page itself refused the fetch) | https://www.tomshardware.com/news/micron-reveals-gddr6x-details-the-future-of-memory-or-a-proprietary-dram ; https://www.anandtech.com/show/15978 | 2020-08 | search snippet only | "average device power at 7.25 pJ/bit for GDDR6X, 7.5 for GDDR6, and 8.0 for GDDR5X" (search-result summary of Micron's table) |
| S-XC-08 | D. Das Sharma (Intel / UCIe), "Universal Chiplet Interconnect Express", IEEE HIR 2023 plenary slides | https://r6.ieee.org/scv-eps/wp-content/uploads/sites/58/2023/02/D2-4-Sharma.pdf | 2023-02 | full text | "UCIe 1.0: Characteristics and Key Metrics": "Data Rate (GT/s) 4, 8, 12, 16, 24, 32"; "Width (each cluster) 16 64"; "Bump Pitch (um) 100 – 130 25 - 55"; "Channel Reach (mm) <= 25 <=2"; "B/W Shoreline (GB/s/mm) 28 – 224 165 – 1317 Conservatively estimated: AP: 45u; Standard: 110u"; "B/W Density (GB/s/mm2) 22-125 188-1350"; "Power Efficiency target (pJ/b) 0.5 0.25"; "Latency (Tx + Rx) < 2ns"; taxonomy slide: networking SerDes "20+ ns (+ >100 FEC)", load-store PCIe/CXL PHY "<10ns" |
| S-XC-09 | D. T. Melek et al., "A 0.29 pJ/b 5.27 Tb/s/mm UCIe Advanced Package Link With 2.5-D CoWoS Interposer and a 0.52 pJ/b 0.448 Tb/s/mm UCIe Standard Package Link With Organic Substrate in 3 nm FinFET", IEEE JSSC, DOI 10.1109/JSSC.2026.3651425 (listing on IEEE SSCS site) | https://sscs.ieee.org/tag/disaggregation/ | 2026-02-11 | abstract only (title) | title as given |
| S-XC-10 | IEEE 802.3df, "prli_3df_01_2211" (survey of published 112G SerDes) | https://www.ieee802.org/3/df/public/22_11/prli_3df_01_2211.pdf | 2022-11 | full text | "Process node 5nm 5nm 5nm 7nm 7nm 5nm 7nm"; "Loss [dB] 48 (LR) 50 (LR) 42 (LR) 45 (LR) 41.5 (LR) 11.5 (XSR) 7 (XSR)"; "Area/lane [mm^2] 0.461 0.49 0.372 0.531 0.92 0.264 0.228"; "Power/lane [pJ/bit] 4.63 4.5 5.62 5.91 6.51 1.55 1.71"; "Power forecast: 4~5 pJ/b" |
| S-XC-11 | J. Liu, H. Hadian, H. Xu, D. S. Berger, H. Li, "Dissecting CXL Memory Performance at Scale: Analysis, Modeling, and Optimization", arXiv 2409.14317 (Virginia Tech / Microsoft) | https://arxiv.org/pdf/2409.14317 | 2024-09-22 | full text | Table 1 (latency ns, bandwidth GB/s; local then +NUMA): "SPR2S 16×DDR5 256 114 218 191 97"; "EMR2S 16×DDR5 256 111 246 193 120"; "SKX2S 16×DDR4 192 90 52 140 32"; "CXL-A 2×DDR4 128 214 24 375 14 ASIC, CXL1.1, ×8"; "CXL-B 2×DDR5 128 271 22 473 13 ASIC, CXL1.1, ×8"; "CXL-C 2×DDR4 16 394 18 621 14 FPGA, CXL1.1, ×8"; "CXL-D 4×DDR5 768 239 52 333 14 ASIC, CXL1.1, ×16"; "214-394ns and 18-52GB/s, respectively, measured by Intel Memory Latency Checker (MLC)"; "latencies of locally-attached CXL range from ∼200-400ns, slightly exceeding cross-socket/NUMA latency"; "CXL switch … elevating latency to approximately 600ns"; "typical 1-2 socket systems, offering ∼100ns latency" |
| S-XC-12 | Y. Sun et al., "Demystifying CXL Memory with Genuine CXL-Ready Systems and Devices", MICRO 2023, arXiv 2303.15375 | https://arxiv.org/pdf/2303.15375 | 2023-03 (v. MICRO 2023) | full text | "CXL-A exhibits only 35% longer ld latency than DDR5-R, while CXL-B and CXL-C present almost 2× and 3× longer ld latency, respectively"; "PCIe 4.0: ∼40 ns [73] vs. DDR4: <1 ns" (link latency); "deliver 32 GT/s (e.g., ∼64 GB/s with 16 lanes)" |
| S-XC-13 | H. Luo et al., "Dissecting the NVIDIA Hopper Architecture through Microbenchmarking and Multiple Level Analysis", arXiv 2501.12084 | https://arxiv.org/pdf/2501.12084 | 2025-01 | full text | "access latency reflects L1 cache, around 32-33 clocks for all three devices"; "In the H800, L2 cache latency is around 264.5 to 502 clocks"; "global memory latency, is 566 clocks for A100 and 656 clocks for H800"; RTX 4090 "latency stabilizes around 571 clocks"; table "Max Clock Rate 1410 MHz 2520 MHz 1755 MHz" (A100, RTX 4090, H800) |
| S-XC-14 | C. Lam, Chips and Cheese, "Nvidia's H100: Funny L2, and Tons of Bandwidth" | https://chipsandcheese.com/p/nvidias-h100-funny-l2-and-tons-of-bandwidth | 2023-07-03 | full text | H100 PCIe "sees slightly lower latency than A100"; "the GTX 980 Ti has about 354 ns of VRAM latency"; H100 PCIe "can pull just short of 2 TB/s from VRAM" |
| S-XC-15 | A. Gholami et al., "AI and Memory Wall", arXiv 2403.14123 (IEEE Micro) | https://arxiv.org/abs/2403.14123 | 2024-03-21 | abstract + search snippets | "Over the past 20 years, peak server hardware FLOPS has been scaling at 3.0x/2yrs, outpacing the growth of DRAM and interconnect bandwidth, which have only scaled at 1.6 and 1.4 times every 2 years, respectively"; "Published in IEEE Micro Journal" |
| S-XC-16 | TrendForce press release, "Tight DRAM Supply Gives Suppliers Greater Pricing Power in HBM; HBM Contract Prices Expected to Surge Multiples Higher in 2027" | https://www.trendforce.com/presscenter/news/20260602-13074.html | 2026-06-02 | full text | "approximately 18%, 22%, and 30% of total DRAM wafer input by the end of 2025, 2026, and 2027, respectively"; "approximately 8%, 9%, and 13% of total DRAM bit supply"; "HBM wafer revenue was overtaken by DDR5 64GB RDIMM in 1Q26"; "Sharp increases in conventional DRAM prices since the second half of 2025"; "the annual pricing mechanism adopted by the three major suppliers for HBM" |
| S-XC-17 | TrendForce News (citing Reuters, ijiwei, Seoul Economic Daily), "Samsung Sees HBM Taking Nearly 30% of Industry DRAM Capacity in 2027, Up From 20% Currently" | https://www.trendforce.com/news/2026/09/29/news-samsung-sees-hbm-taking-nearly-30-of-industry-dram-capacity-in-2027-up-from-20-currently/ | 2026-09-29 | full text | "account for nearly 30% of the DRAM industry … up from about 20% currently"; "HBM consumes roughly three times as much wafer area as conventional DRAM" (ijiwei); "Blended ASP is now projected to jump 121% YoY" (TrendForce, HBM) |
| S-XC-18 | L. James / Tom's Hardware, "Micron says the silicon gap between HBM and DDR5 is widening with every generation" (Hot Chips 2026 talk by Micron's R. Sreeramaneni) | https://www.tomshardware.com/tech-industry/semiconductors/micron-says-the-silicon-gap-between-hbm-and-ddr5-is-widening-with-every-generation | 2026-08-25 | full text | HBM about "3x the wafer area of DDR5 for the same capacity", "definitely not getting better"; HBM sells for "about 5x the price of DDR5 per bit"; "An HBM4 die has 256 banks, versus 32 on a DDR5 die"; "a single HBM3E die can feed 256 GB/s, while one DDR5 die supplies about 8 GB/s"; memory "around 90% of the silicon" in a two-GPU package; conventional DRAM contract "rose 90% to 95% … in Q1 2026, then a further 58% to 63% in Q2"; compute "roughly 3x every two years, while HBM bandwidth scales under 2x" |
| S-XC-19 | Seoul Economic Daily (citing DigiTimes), "HBM4 Prices to Double Next Year as Samsung, SK hynix Keep Upper Hand" | https://en.sedaily.com/finance/2026/07/12/hbm4-prices-to-double-next-year-as-samsung-sk-hynix-keep | 2026-07-12 | full text (AI-translated) | "HBM4 prices are forecast to surge from about $2 per gigabit (Gb)" in 2H26 to "$4-5 or more" in 2027; "HBM3E prices, currently at $1.5-1.6 per Gb"; "HBM manufacturing consumes about three times more wafer production capacity than double data rate (DDR) 5"; "some suppliers' DDR5 profit margins exceeded 80% this year" |
| S-XC-20 | TrendForce News (citing Commercial Times), "AI Reportedly to Consume 20% of Global DRAM Wafer Capacity in 2026; HBM, GDDR7 Lead Demand" | https://www.trendforce.com/news/2025/12/26/news-ai-reportedly-to-consume-20-of-global-dram-wafer-capacity-in-2026-hbm-gddr7-lead-demand/ | 2025-12-26 | full text | "consumes 4x the capacity of standard DRAM" (per GB of HBM); GDDR7 "1.7x"; AI "could effectively consume nearly 20% of global DRAM supply"; "global DRAM capacity at about 40EB in 2026"; capacity growth "only 10-15%" |
| S-XC-21 | DRAMeXchange (TrendForce) home page price tables | https://www.dramexchange.com/ | 2026-12-16 11:00 GMT+8 (fetched 2026-12-15 US time) | full text | DRAM spot: "DDR5 16Gb (2Gx8) 4800/5600 66.00 37.00 52.500 -1.32%"; "DDR4 16Gb (2Gx8) 3200 98.00 39.80 68.500"; "DDR4 8Gb (1Gx8) 3200 68.00 23.70 40.143"; module spot (Dec.7 2026): "DDR5 RDIMM 32GB 4800/5600 1450.00 1280.00 1365.000 -12.78%"; "DDR4 UDIMM 16GB 3200 … 162.356" (USD; spot, not contract) |
| S-XC-22 | TrendForce News, "Memory Spot Price Update: DRAM Demand Slows amid Year-End Inventory Checks …" | https://www.trendforce.com/news/2024/12/25/insights-memory-spot-price-update-dram-demand-slows-amid-year-end-inventory-checks-as-server-rdimms-hold-strong/ | 2024-12-25 | full text | DDR4 1Gx8 3200MT/s spot "has increased by 0.55% from US$1.458 last week to US$1.466 this week" |
| S-XC-23 | TrendForce News, "Memory Spot Price Update: DDR5 Prices Up 307% Since September as Module Costs Poised to Surge" | https://www.trendforce.com/news/2025/11/19/insights-memory-spot-price-update-ddr5-prices-up-307-since-september-as-module-costs-poised-to-surge/ | 2025-11-19 | full text | "the spot price of DDR4 1Gx8 chips has experienced sequential increases reaching 158%"; "the spot price of DDR5 2Gx8 chips has experienced sequential increases reaching 307%"; DDR4 1Gx8 3200 average "US$12.179 … to US$12.757" (Nov 12 → Nov 18) |
| S-XC-24 | TrendForce press release, "Memory Price Outlook for 1Q26 Sharply Upgraded; QoQ Increases of All Product Categories to Hit Record Highs" | https://www.trendforce.com/presscenter/news/20260202-12911.html | 2026-02-02 | full text | conventional DRAM contract "from a previous estimate of 55–60% to now 90–95%"; "PC DRAM prices in 1Q26 are projected to increase by over 100% QoQ"; "server DRAM prices up by around 90% QoQ in 1Q26"; "Contract prices for LPDDR4X and LPDDR5X are both expected to surge by around 90% QoQ in 1Q26" |
| S-XC-25 | TrendForce press release, "AI Server Demand Sustains Memory Contract Price Increases in 4Q26, While Consumer-Side Pressure Persists" | https://www.trendforce.com/presscenter/news/20260930-13258.html | 2026-09-30 | search snippet only | "Conventional DRAM contract prices are projected to grow 10–15% QoQ in 4Q26"; HBM-inclusive "15% to 20%" (Guru3D write-up) |
| S-XC-26 | TrendForce press release, 3Q26 DRAM industry revenue | https://www.trendforce.com/presscenter/news/20261201-13333.html | 2026-12-01 | search snippet only | "Global DRAM industry revenue rose 24.5% QoQ to more than US$192.6 billion in the third quarter of 2026"; Samsung "37.8%", SK hynix "28.7%", Micron "20.6%" |
| S-XC-27 | EE Times Japan (Fukuda Akira column, analyst presentation; attributed in search to TrendForce, presenter surname "Wu"), "人工知能(AI)が牽引するHBM系DRAM市場" | https://eetimes.itmedia.co.jp/ee/articles/2510/24/news056_2.html | 2025-10-24 | full text (character encoding garbled in fetch; Japanese reconstructed by the fetch tool) | 2024 HBM share "販売額で19％、ビット換算出荷量で5％"; 2025 "販売額で33％、ビット算出出荷量で8％"; 2026 "販売額で41％、ビット算出出荷量で9％"; 2023 revenue share 8% |
| S-XC-28 | Gartner, "Forecast Analysis: Memory, Worldwide, 2Q26" (abstract) | https://www.gartner.com/en/documents/8042733 | 2026-06 | search snippet only (page returned 403) | "Server demand accounts for 47% revenue and 40% bits in 2026"; earlier 1Q26 edition "45% revenue and 38% bits" |
| S-XC-29 | Counterpoint Research, "Memory Price Tracker, April 2026" (overview) | https://counterpointresearch.com/de/reports/memory-price-tracker-april-2026 | 2026-04-07 (last updated 2026-12-04; accessed 2026-12-15) | full text (overview page; was search snippet only before the TV check of 2026-12-15) | "64GB RDIMM DDR5 ended at $927 in Q1, versus a $1,135 compensation price in March"; "Counterpoint expects a modest upside in Q3, leading 64GB RDIMM DDR5 up to the $1,500 mark in Q3." (the $1,500 is a projection, [analyst estimate]) |
| S-XC-30 | NVIDIA, GB300 NVL72 product page (specification table) | https://www.nvidia.com/en-us/data-center/gb300-nvl72.md | 2025–2026 | full text | "GPU memory 20 TB … Up to 576 TB/s"; "CPU memory 17 TB LPDDR5X … 14 TB/s"; "Fast Memory 37 TB"; "NVLink 130 TB/s"; 72 Blackwell Ultra GPUs, 36 Grace CPUs |
| S-XC-31 | NVIDIA, Vera Rubin NVL72 product page (specification table, "Preliminary information") | https://www.nvidia.com/en-us/data-center/vera-rubin-nvl72.md | 2026 | full text | HBM4 "20.7 TB" rack, "576 GB" superchip, "288 GB" GPU; HBM4 bandwidth "1,580 TB/s", "44 TB/s", "22 TB/s"; LPDDR5X "54 TB" rack, "1.5 TB" per Vera; NVFP4 inference "3,600 PFLOPS" rack / "50 PFLOPS" GPU; training dense "35 PFLOPS" GPU; "Preliminary information. All values are up to and subject to change." (EU page shows 19.2 TB/s per GPU, 1,400 TB/s rack: search snippet) |
| S-XC-32 | Apple Newsroom, "Apple introduces M4 Pro and M4 Max" | https://www.apple.com/newsroom/2024/10/apple-introduces-m4-pro-and-m4-max/ | 2024-10-30 (accessed 2026-12-15) | full text (TV check 2026-12-15) | "M4 Max supports up to 128GB of fast unified memory and up to 546GB/s of memory bandwidth"; "M4 Pro supports up to 64GB of fast unified memory and 273GB/s of memory bandwidth"; "M4 supports up to 32GB of unified memory and has higher memory bandwidth of 120GB/s." The page does not name the memory type or bus width |
| S-XC-33 | Snapdragon 8 Elite Gen 5: heise (2025-09-24) and Notebookcheck spec pages | https://www.heise.de/-10668204 ; https://www.notebookcheck.net/Qualcomm-Snapdragon-8-Elite-Gen-5-Processor-Benchmarks-and-Specs.1123169.0.html | 2025-09 (accessed 2026-12-15) | full text (TV check 2026-12-15) | "LPDDR5X memory at 5300 MHz, with an upper limit of 24 GB of RAM" (heise); "The quad-channel 16-bit memory controller (total 64-bit) supports LPDDR5X-5300 MHz with a maximum bandwidth of 84.8 GB/s." (Notebookcheck; the same page's spec table says "LPDDR5x 4800", an internal conflict). 84.8 GB/s = 64 bit × 10,600 MT/s ÷ 8 [model]: LPDDR5X-10600 (5300 MHz), not 10667 (which would give 85.3 GB/s) |
| S-XC-34 | NVIDIA GeForce RTX 5090 spec page and Tom's Hardware review | https://www.nvidia.com/en-us/geforce/graphics-cards/50-series/rtx-5090/ ; https://www.tomshardware.com/pc-components/gpus/nvidia-geforce-rtx-5090-review | 2025-01 | search snippet only | "32 GB GDDR7", "512-bit" (NVIDIA); "1792 GB/s", "28 Gbps" (Tom's) |
| S-XC-35 | Meta Llama 3.3 70B Instruct config (unsloth mirror of the Hugging Face config.json) | https://huggingface.co/unsloth/Llama-3.3-70B-Instruct/raw/main/config.json | fetched 2026-12-15 | full text | "head_dim": 128, "hidden_size": 8192, "num_attention_heads": 64, "num_hidden_layers": 80, "num_key_value_heads": 8, "torch_dtype": "bfloat16" |
| S-XC-36 | DeepSeek-V3 config.json (Hugging Face) and DeepSeek-V3 Technical Report, arXiv 2412.19437 | https://huggingface.co/deepseek-ai/DeepSeek-V3/raw/main/config.json ; https://arxiv.org/abs/2412.19437 | 2024-12-27 | full text | "kv_lora_rank": 512, "qk_rope_head_dim": 64, "num_hidden_layers": 61, "quant_method": "fp8"; abstract: "671B total parameters with 37B activated for each token" |
| S-XC-37 | Micron SOCAMM2 announcements (coverage: TechPowerUp 2026-03-03, StorageReview 2025-10) | https://www.techpowerup.com/346999/micron-releases-worlds-first-high-capacity-256-gb-lpdram-socamm2-for-data-center-infrastructure | 2026-03-03 | search snippet only | "about one-third the power and one-third the footprint of comparable RDIMMs" (comparison basis: one 128GB 128-bit SOCAMM2 vs two 64GB 64-bit DDR5 RDIMMs per footnote summary) |
| S-XC-38 | Apple Support, "MacBook Pro (14-inch, M4 Pro or M4 Max, 2024) - Tech Specs" | https://support.apple.com/en-us/121553 | 2024 (accessed 2026-12-15) | full text | "M4 Max with 14-core CPU and 32-core GPU (410GB/s memory bandwidth)"; "M4 Max with 16-core CPU and 40-core GPU (546GB/s memory bandwidth)". No memory type |
| S-XC-39 | NVIDIA, H200 Tensor Core GPU product page | https://www.nvidia.com/en-us/data-center/h200/ | accessed 2026-12-15 | full text | H200 SXM "141GB", "4.8TB/s", "Max Thermal Design Power (TDP) Up to 700W (configurable)" |

Note on S-XC-03: on the "Fundamental Energy Costs" slide the text extraction scatters the values (50 pJ, 31 pJ, 56 pJ,
310 pJ, 1.3 nJ, 1.2 nJ, 10 nJ) so they cannot be tied to items without the slide image. The companion "Energy Shopping
List" slide is a clean table; only its values are used here.

---

## 2. Facts by axis

### 2.1 Energy per bit across distance and interface

The single most important caveat: published "pJ/bit" numbers count different things. The columns below say what each
counts. "Device" = the DRAM chip or stack only (core + its own I/O driver). "Link" = both ends of the wire (TX + RX).
"Subsystem" = DRAM + bus + host PHY (+ sometimes controller), usually at peak bandwidth.

| # | Item | pJ/bit | What is counted | Tag, source | Node / date |
|---|---|---|---|---|---|
| E1 | 64-bit read from an 8 KB SRAM | 0.16 (10 pJ / 64 b) | array read only, 45 nm, 0.9 V | [paper] S-XC-02 | 2014 |
| E2 | 64-bit read from an 8 KB SRAM | 0.22 (14 pJ / 64 b); projected 0.033 at "10nm" | array read, 40 nm | [paper] S-XC-03 | 2011 |
| E3 | 64-bit read from a 1 MB cache | 1.6 (100 pJ / 64 b) | larger array: most energy is wire inside the array | [paper] S-XC-02 | 2014 |
| E4 | On-chip wire, 256 bits over 10 mm | 1.2 per 10 mm = 0.12 pJ/bit/mm (310 pJ / 256 b / 10 mm); projected 0.068 pJ/bit/mm | wire only, 40 nm | [paper] S-XC-03, arithmetic [model] | 2011 |
| E5 | 64-bit DP FMA (reference for compute) | 50 pJ per op (40 nm); 7.6 projected | compute op | [paper] S-XC-03 | 2011 |
| E6 | DRAM access (DDR3 era, off-chip) | 20–41 (1.3–2.6 nJ / 64 b) | whole access incl. I/O, 45 nm era | [paper] S-XC-02, arithmetic [model] | 2014 |
| E7 | DRAM interface + DRAM access (DDR3 era) | interface 20–30 + access 8–15 | split: interface I/O vs core access; projected 2 + 2.5 for a future 50 Gb/s interface | [paper] S-XC-03 (citing Vogelsang MICRO 2010) | 2011 |
| E8 | GDDR5 (memory system feasible in 60 W) | 14.0 | figure label; whole DRAM access energy per bit at the system level (GPU+DRAM sides of the interface) | [paper] S-XC-01 Fig. 1a | 2017 |
| E9 | HBM2 (model) | 3.97 total = 1.21 activation (average, GPU workloads) + 2.24 on-die data movement (bank → TSV → base-die bumps, ~9.9 mm) + 0.3 interposer I/O (actual toggle rates); Table 3 at 50 % toggle: 909 pJ/activate (1 KB row), 1.51 pre-GSA + 1.17 post-GSA + 0.80 I/O | DRAM device + interposer link, not GPU-side controller | [paper] S-XC-01 | 2017 (model, 28 nm-class scaling) |
| E10 | HBM2 row activation if the whole 1 KB row is used | 0.11 (909 pJ / 8192 b) | activation only, ideal locality | [model] from S-XC-01 | — |
| E11 | FGDRAM proposal | ~2 (1.95–1.97 on workloads) | same scope as E9 | [paper] S-XC-01 | proposal |
| E12 | HBM3E on H200, measured | 6.9 (= 248 W / (4.52 TB/s × 8)) | "GPU memory power" reported by nvidia-smi, averaged over three GPUs during a read-heavy microbenchmark at 94 % of peak; includes background and refresh; scope of nvidia-smi "GPU memory power" not stated (may include rails beyond the DRAM stacks) (TV check 2026-12-15 §11; the earlier "excludes the GPU PHY" is withdrawn) | [paper] S-XC-04 measurement; division [model] | 2026 (H200, 6.4 Gb/s) |
| E13 | HBM4 read energy (model) | 6.24–6.73 for 4.8–8.0 Gb/s at VDDC 1.05 V / VDDQ 0.9 V; −3.7 % to −9.5 % vs HBM3E at 6.4 Gb/s depending on voltages | modelled stack read energy incl. standby and refresh share | [paper] S-XC-04 (model calibrated on HBM2, validated on H200) | 2026 |
| E14 | HBM host PHY (GPU side) | HBM3E 0.63 (6 W / 9.6 Tb/s); HBM4E 0.375 (9 W / 24 Tb/s) | PHY only on the host die; excludes controller and DRAM | [vendor spec] S-XC-05, arithmetic [model] | 2025 |
| E15 | GDDR6 / GDDR6X / GDDR5X device | 7.5 / 7.25 / 8.0 | DRAM device average power per bit (Micron table); excludes GPU PHY | [vendor spec] S-XC-07 (search snippet only) | 2020 |
| E16 | LPDDR5X subsystem (NVIDIA Grace) | 4.0 (16 W / (500 GB/s × 8)) | "memory subsystem" at peak; whether the CPU-side PHY/controller is included is not stated | [vendor spec] S-XC-06, arithmetic [model] | 2023–24 |
| E17 | DDR5 RDIMM subsystem, 12 channels | ~20 (5 × 16 W = 80 W over ~500 GB/s; ~22 if DDR5-4800 = 460.8 GB/s) | vendor comparison ("one fifth the power"); DIMMs incl. RCD/PMIC; host side unclear | [estimate] from S-XC-06; NVIDIA's own comparison, not a measurement | 2023–24 |
| E18 | UCIe advanced package (CoWoS), 3 nm silicon | 0.29 | die-to-die link (both ends), 2.5D interposer, ≤2 mm | [paper] S-XC-09 (title) | 2026 |
| E19 | UCIe standard package (organic), 3 nm silicon | 0.52 | die-to-die link, organic substrate, ≤25 mm | [paper] S-XC-09 (title) | 2026 |
| E20 | UCIe targets | 0.25 (advanced) / 0.5 (standard) | spec target | [press/standard body] S-XC-08 (UCIe is a consortium spec, not JEDEC) | 2023 |
| E21 | 112G long-reach SerDes (Ethernet-class, 42–50 dB) | 4.5–6.5 per lane (5 nm 4.5–5.6; 7 nm 5.9–6.5) | TX+RX incl. DSP, excl. FEC | [paper] S-XC-10 | 2022 |
| E22 | 112G extra-short-reach SerDes (in-package, 7–11.5 dB) | 1.55–1.71 | TX+RX | [paper] S-XC-10 | 2022 |
| E23 | CXL memory expander (host → DDR5 behind a controller) | ~15–30 (no measured public figure) | host PCIe/CXL PHY + link + device PHY (~5, like E21 at lower rate and loss) + CXL controller logic + device-side DDR5 controller/PHY + DDR5 device energy (~E17 share) | [estimate] (reasoning in note) | — |

Reading the table as a distance ladder (order of magnitude, for the video): on-chip SRAM ~0.1–1 pJ/bit; on-chip wire
~0.1 pJ/bit per mm; die-to-die in a package ~0.3–0.5; HBM stack + PHY ~4–7 (device dominated by internal data movement,
not the link); LPDDR5X subsystem ~4; GDDR6/6X device alone ~7–7.5; DDR5 RDIMM subsystem ~20; CXL far memory ~15–30
(estimate); DDR3-era DRAM ~20–40.

### 2.2 Price per GB and per GB/s over time

All prices are USD. Chip spot prices convert to $/GB as (price per chip) / (chip capacity in GB): 8 Gb = 1 GB; 16 Gb = 2 GB.

| # | Item | Date | Price | $/GB | Tag, source |
|---|---|---|---|---|---|
| P1 | DDR4 8Gb (1Gx8) 3200 spot | 2024-12-25 | $1.466 / chip | 1.47 | [press] S-XC-22 |
| P2 | DDR4 8Gb (1Gx8) 3200 spot | 2025-11-18 | $12.757 / chip | 12.8 | [press] S-XC-23 |
| P3 | DDR4 8Gb (1Gx8) 3200 spot | 2026-12-16 | $40.143 / chip (session avg) | 40.1 | [press] S-XC-21 |
| P4 | DDR5 16Gb (2Gx8) spot | 2025-09 → 2025-11-19 | +307 % | — | [press] S-XC-23 |
| P5 | DDR5 16Gb (2Gx8) spot | 2026-12-16 | $52.50 / chip (session avg; range $37–66) | 26.3 | [press] S-XC-21 |
| P6 | DDR5 RDIMM 32GB 4800/5600 module spot | 2026-12-07 | $1,365 | 42.7 | [press] S-XC-21 |
| P7 | DDR5 64GB RDIMM contract | 1Q26 | $927 | 14.5 | [analyst estimate] S-XC-29 (snippet) |
| P8 | DDR5 64GB RDIMM contract (projection) | 3Q26 | ~$1,500 | ~23 | [analyst estimate] S-XC-29 (snippet) |
| P9 | HBM3E (contract, annual) | 2026-07 | $1.5–1.6 / Gb | 12–12.8 | [press] S-XC-19 (DigiTimes via SEDaily) |
| P10 | HBM4 (contract) | 2H26 | ~$2 / Gb | ~16 | [press] S-XC-19 |
| P11 | HBM4 (contract, forecast) | 2027 | $4–5+ / Gb | 32–40+ | [press] S-XC-19 |
| P12 | Conventional DRAM contract QoQ | 1Q26 | +90–95 % (revised from +55–60 %); PC DRAM >+100 %, server ~+90 %, LPDDR4X/5X ~+90 % | — | [analyst estimate] S-XC-24 |
| P13 | Conventional DRAM contract QoQ | 2Q26 | +58–63 % | — | [press] S-XC-18 (citing TrendForce) |
| P14 | Conventional DRAM contract QoQ | 4Q26 | +10–15 % (incl. HBM +15–20 %) | — | [analyst estimate] S-XC-25 (snippet) |
| P15 | HBM blended ASP | 2027 vs 2026 | +121 % YoY | — | [analyst estimate] S-XC-17 |
| P16 | HBM premium per bit vs DDR5 | 2026-08 | "about 5x" | — | [press] S-XC-18 (Micron speaker at Hot Chips 2026) |
| P17 | HBM premium per bit vs all non-HBM DRAM, implied by revenue and bit shares | 2024 / 2025F / 2026F | 4.5× / 5.7× / 7.0× | — | [model] from S-XC-27: (rev share / bit share)_HBM ÷ (rev share / bit share)_non-HBM, e.g. 2025: (33/8)/(67/92) = 5.7 |

Price per GB/s (one example of each attach, [model]):
- HBM3E stack in a B300-class GPU: 288 GB and 8 TB/s over 8 stacks (S-XC-30: 20 TB and 576 TB/s over 72 GPUs) = 36 GB
  and 1 TB/s per stack; at $12–12.8/GB (P9) a stack is ~$430–460, i.e. **~$0.45 per GB/s** and $12/GB.
- DDR5 64 GB RDIMM at DDR5-6400 in its own channel: 51.2 GB/s (64 data bits × 6.4 Gb/s / 8). At $927 (P7) that is
  **~$18 per GB/s**; at the Dec 2026 module spot of $42.7/GB (P6) ≈ $2,730 → **~$53 per GB/s**.
- So per GB, HBM3E LTA pricing in late 2026 is *below* DDR5 spot (12 vs 26–43 $/GB), and per GB/s HBM is ~40–120×
  cheaper. In the pre-surge normal (DDR4/DDR5 ≈ $1.5–3/GB, P1, P4 baseline) HBM was ~5× DDR5 per bit (P16, P17).

### 2.3 DRAM market structure

| # | Item | Value | Tag, source |
|---|---|---|---|
| M1 | HBM share of DRAM revenue | 2023 8 %; 2024 19 %; 2025F 33 %; 2026F 41 % | [analyst estimate] S-XC-27 (forecast made Oct 2025, before the 2026 commodity surge) |
| M2 | HBM share of DRAM bits | 2024 5 %; 2025F 8 %; 2026F 9 % | [analyst estimate] S-XC-27 |
| M3 | HBM share of DRAM wafer input (top-3 suppliers) | end-2025 18 %; end-2026 22 %; end-2027 30 % | [analyst estimate] S-XC-16 |
| M4 | HBM share of DRAM bit supply (same forecast) | 8 % / 9 % / 13 % | [analyst estimate] S-XC-16 |
| M5 | HBM share of industry DRAM capacity (Samsung exec) | ~20 % (Sep 2026) → nearly 30 % (2027) | [press] S-XC-17 (Reuters via TrendForce) |
| M6 | AI (HBM + GDDR7, wafer-equivalent) share of DRAM supply | nearly 20 % in 2026; global DRAM capacity ~40 EB in 2026, growing 10–15 %/yr | [press] S-XC-20 (Commercial Times) |
| M7 | Trade ratio: wafer per GB, HBM vs standard DRAM | ~3× (HBM3E era; Micron at Hot Chips 2026; SEDaily; ijiwei); 4× (Commercial Times, 2025-12); GDDR7 1.7× | [press] S-XC-18, S-XC-19, S-XC-17, S-XC-20 |
| M8 | Trade ratio implied by TrendForce wafer vs bit shares | 2025: 2.5×; 2026: 2.85×; 2027: 2.9× ((wafer/bit)_HBM ÷ (wafer/bit)_rest, e.g. (22/9)/(78/91)) | [model] from S-XC-16 |
| M9 | Revenue per wafer | "HBM wafer revenue was overtaken by DDR5 64GB RDIMM in 1Q26" | [analyst estimate] S-XC-16 |
| M10 | Server share of DRAM 2026 | 40 % of bits, 47 % of revenue | [analyst estimate] S-XC-28 (snippet) |
| M11 | DRAM industry revenue 3Q26 | > $192.6 B in the quarter (+24.5 % QoQ); Samsung 37.8 %, SK hynix 28.7 %, Micron 20.6 % | [analyst estimate] S-XC-26 (snippet) |
| M12 | Per-die bandwidth | HBM3E die "256 GB/s" vs DDR5 die "about 8 GB/s"; HBM4 die 256 banks vs DDR5 32 | [press] S-XC-18 |

### 2.4 Latency by attach (load-to-use, idle unless stated)

| # | Attach | Latency | Conditions | Tag, source |
|---|---|---|---|---|
| L1 | CPU local DDR5 | 114 ns (SPR), 111 ns (EMR); 90 ns local DDR4 on Skylake | Intel MLC, 2-socket, 16 cores/socket, 2.1 GHz | [paper] S-XC-11 |
| L2 | CPU remote-socket DDR5 (+NUMA) | 191 ns (SPR), 193 ns (EMR); 140 ns DDR4 SKX | same | [paper] S-XC-11 |
| L3 | CXL 1.1 memory expander, direct attach | 214 ns (ASIC, DDR4), 239 ns (ASIC, 4×DDR5, x16), 271 ns (ASIC, DDR5), 394 ns (FPGA) | same; bandwidth 18–52 GB/s per device | [paper] S-XC-11 |
| L4 | CXL behind the remote socket | 333–621 ns | same | [paper] S-XC-11 |
| L5 | CXL through a switch | ~600 ns | cited by S-XC-11 from another study | [paper] S-XC-11 |
| L6 | CXL vs remote DDR5 (relative) | CXL-A +35 %, CXL-B ~2×, CXL-C ~3× | Intel SPR, MLC | [paper] S-XC-12 |
| L7 | GPU L1 / shared memory | 32–33 clocks (≈19 ns at 1.755 GHz) | pointer chase | [paper] S-XC-13; ns conversion [model] |
| L8 | GPU L2 (H800) | 264.5–502 clocks (≈150–290 ns at 1.755 GHz; near vs far partition) | pointer chase | [paper] S-XC-13; [model] |
| L9 | GPU HBM2e (H800 PCIe-class, A100) | 656 clocks (≈374 ns at 1.755 GHz); A100 566 clocks (≈401 ns at 1.41 GHz) | pointer chase, 64 B; conversion assumes max clock | [paper] S-XC-13; [model] |
| L10 | GPU GDDR6X (RTX 4090) | 571 clocks (≈227 ns at 2.52 GHz) | same | [paper] S-XC-13; [model] |
| L11 | GTX 980 Ti GDDR5 VRAM | ~354 ns | Chips and Cheese | [press] S-XC-14 |
| L12 | PHY latency adders | UCIe < 2 ns (TX+RX incl. adapter); PCIe/CXL PHY < 10 ns; networking SerDes 20+ ns (+ >100 ns FEC) | spec / taxonomy | [press/standard body] S-XC-08 |

Mechanism note: the DRAM array part of a random access (activate + column read, tRCD + CL) is a few tens of ns in
every DRAM family; the rest of the 100–600 ns comes from the path: cache misses, on-chip network, memory controller
queues, PHY, and for CXL a serial link, a second controller and coherence checks. HBM is not lower latency than DDR5;
GPU memory paths are tuned for throughput and show 230–400 ns.

### 2.5 Memory wall

| # | Item | Value | Tag, source |
|---|---|---|---|
| W1 | Peak server FLOPS growth vs DRAM and interconnect bandwidth growth, 20 years | 3.0× / 1.6× / 1.4× every 2 years | [paper] S-XC-15 |
| W2 | Compute vs HBM bandwidth growth (vendor view) | compute ~3× per 2 years; HBM bandwidth < 2× | [press] S-XC-18 |
| W3 | Rubin GPU ratio of compute to HBM bandwidth | 35 PFLOPS dense NVFP4 / 22 TB/s ≈ 1,600 FLOP per byte (50 PFLOPS "inference" figure gives ~2,300) | [model] from S-XC-31 (preliminary) |
| W4 | Memory share of GPU power | HBM3E ~248 W of a 700 W H200 (~35 %) | [paper] S-XC-04 |
| W5 | Memory share of package silicon | "around 90% of the silicon" in a two-GPU package (~8× GPU die area) | [press] S-XC-18 |
| W6 | Bandwidth ceiling at fixed DRAM power | at 60 W of DRAM power, HBM2 at 3.9 pJ/bit allows ~1.9 TB/s; 4 TB/s would need >120 W | [paper] S-XC-01 |

### 2.6 Beachfront (bandwidth per mm of die edge) and per-pin rates

| # | Interface | Bandwidth per mm of edge | Basis | Tag |
|---|---|---|---|---|
| B1 | UCIe advanced package (spec) | 165–1,317 GB/s/mm (4–32 GT/s, 45 µm bumps) | spec KPI | [press/standard body] S-XC-08 |
| B2 | UCIe standard package (spec) | 28–224 GB/s/mm (110 µm bumps) | spec KPI | S-XC-08 |
| B3 | UCIe-A 3 nm silicon | 5.27 Tb/s/mm ≈ 660 GB/s/mm | measured (direction counting not stated in title) | [paper] S-XC-09 |
| B4 | UCIe-S 3 nm silicon | 0.448 Tb/s/mm ≈ 56 GB/s/mm | measured | [paper] S-XC-09 |
| B5 | HBM3E stack at the package level | ~110 GB/s per mm of stack edge (1.2 TB/s over an ~11 mm stack side) | stack footprint, not PHY width | [estimate]: no public PHY edge width; footprint ~11 mm assumed |
| B6 | HBM4 stack (Rubin class) | ~200–250 GB/s per mm (2–2.75 TB/s over ~11–12 mm) | same | [estimate] |
| B7 | GDDR7 (512-bit GPU) | ~20–25 GB/s/mm (1,792 GB/s over ~75–85 mm of usable die edge on a ~750 mm² die) | GPU die edge, three sides carry PHYs | [estimate] from S-XC-34; edge length not published |
| B8 | LPDDR5X | ~15–20 GB/s/mm (an x16 channel at 10.67 Gb/s = 21 GB/s over ~1–1.5 mm of PHY) | — | [estimate]; no public PHY width |
| B9 | DDR5 | ~10 GB/s/mm (one 64+16-bit channel at 6.4 Gb/s = 51 GB/s over ~4–6 mm) | — | [estimate]; weak |
| B10 | 112G SerDes | — (area 0.37–0.49 mm² per 5 nm LR lane) | per-lane area, not edge | [paper] S-XC-10 |

Per pin (data pins only) [model] from the rates shown: DDR5-6400 0.8 GB/s/pin; LPDDR5X-10667 1.33 GB/s/pin;
GDDR7 at 28 Gb/s 3.5 GB/s/pin (32 Gb/s → 4 GB/s); HBM3E at 9.6 Gb/s 1.2 GB/s/pin × 1024 pins; HBM4 at 8 Gb/s
1.0 GB/s/pin × 2048 pins (S-XC-05); UCIe at 32 GT/s 4 GB/s per lane; PCIe 6.0 (64 GT/s PAM4) 8 GB/s per lane per
direction, each lane being two differential pairs (one each way).

Pins per TB/s (data only) [model]: DDR5-6400 1,250; LPDDR5X-10667 750; GDDR7-32 250; HBM3E-9.6 833; HBM4-8 1,000.
The point: HBM does not win on pins per byte; it wins because its pins are micro-bumps on an interposer (tens of µm
pitch, ~mm reach, no termination), so thousands of them are cheap in energy and edge, while GDDR7's few fast pins
must cross a PCB.

### 2.7 Workload drivers and canonical systems

LLM decode (one token per step) [model]:
- Llama 3.3 70B (S-XC-35): KV cache per token = 2 (K,V) × 80 layers × 8 KV heads × 128 × 2 bytes (BF16) =
  **327,680 B = 320 KiB**. A 128K-token context = 40 GiB per sequence. Weights ≈ 70 GB at FP8 (≈ 1 byte per
  parameter for ~70 B parameters; BF16 ≈ 140 GB).
- Batch-1 decode reads all weights per token: on a 4.8 TB/s H200 the ceiling is ~68 tokens/s (4.8e12 / 70e9) at FP8,
  regardless of FLOPS. Batching amortizes weight reads across sequences; KV reads do not amortize. KV bytes per step
  equal weight bytes when the summed context across the batch ≈ 70 GB / 320 KiB ≈ 213k tokens (e.g. batch 26 at 8k
  context each).
- DeepSeek-V3 (S-XC-36): 671 B total parameters, 37 B active per token (MoE): ~37 GB read per token at FP8 for one
  sequence, but the full 671 GB must stay resident. MLA KV cache per token = (512 + 64) × 61 layers × 2 bytes ≈
  **70 KB** (≈ 4.7× smaller than Llama 70B's 320 KiB despite a far larger model).
- Consequence for memory choice: capacity (resident weights + KV for many users) and bandwidth (bytes per token) pull
  in different directions → tiers: HBM for bandwidth, LPDDR (SOCAMM) / DDR / CXL for capacity, flash for cold KV.

Canonical systems:

| System | Memory | Capacity | Bandwidth | Tag, source |
|---|---|---|---|---|
| Phone SoC (Snapdragon 8 Elite Gen 5) | LPDDR5X-10600 (5300 MHz), 4 × 16-bit | up to 24 GB | 84.8 GB/s | [press] S-XC-33 (full text; corrected from 10667, TV check 2026-12-15 §4) |
| Laptop (Apple M4 / M4 Pro / M4 Max) | LPDDR5X on package (unified) | 32 / 64 / 128 GB | 120 / 273 / 546 GB/s (546 for the 16-core M4 Max; 14-core 410) | [vendor spec] S-XC-32, S-XC-38 (full text); memory type per press, not published by the maker |
| Gaming GPU (RTX 5090) | GDDR7, 512-bit, 28 Gb/s | 32 GB | 1,792 GB/s | [vendor spec / press] S-XC-34 (snippet) |
| Server CPU socket, 12 × DDR5-6400 RDIMM | DDR5 RDIMM, 1 DIMM per channel | module-dependent (e.g. 12 × 64 GB = 768 GB) | 614 GB/s (12 × 51.2) | [model]; channel count and speed per the DDR family notes (not re-checked here) |
| NVIDIA GB300 NVL72 rack | 72 × B300 HBM3E; 36 × Grace LPDDR5X | 20 TB HBM + 17 TB LPDDR5X = 37 TB "fast memory" | 576 TB/s HBM; 14 TB/s LPDDR5X | [vendor spec] S-XC-30 |
| per B300 GPU | 8 HBM3E stacks | 288 GB | 8 TB/s | [model] from S-XC-30 (/72) |
| NVIDIA Vera Rubin NVL72 rack (preliminary, 2H26) | 72 × Rubin HBM4; 36 × Vera LPDDR5X (SOCAMM) | 20.7 TB HBM4 + 54 TB LPDDR5X | 1,580 TB/s HBM4 (22 TB/s per GPU) | [vendor spec] S-XC-31 |
| per Vera CPU | LPDDR5X SOCAMM | 1.5 TB | (1.2 TB/s per press; not on NVIDIA page fetched) | [vendor spec] S-XC-31 |

Anchor observation: in GB300 NVL72 the LPDDR5X tier holds 85 % as much capacity as the HBM tier (17 vs 20 TB) at
2.4 % of its bandwidth (14 vs 576 TB/s); in Vera Rubin NVL72 the LPDDR5X tier holds 2.6× the HBM capacity.

---

## 3. Mechanisms (cross-cutting)

1. **Where DRAM energy goes.** A DRAM access spends energy in three places: (a) activation, which precharges the
   bitlines and senses an entire row (1 KB in HBM2, 909 pJ) into the sense amplifiers, cheap per bit only if most of
   the row is used; (b) moving the selected bits from the sense amplifiers across the die to the I/O (and in HBM down
   the TSVs to the base die), which is wire capacitance × distance and was the largest term in HBM2 (2.24 of
   3.97 pJ/bit); (c) driving the bits off the chip, which depends on the channel: ~0.3 pJ/bit on a silicon interposer
   at ~1 mm, but >10 pJ/bit historically for terminated board traces (DDR3-era 20–30 pJ/bit interface). Stacking and
   interposers attacked (c); FGDRAM-style proposals attack (b); smaller rows and better locality attack (a).
2. **Why "pJ/bit" is not one number.** Background (standby), refresh and PHY bias currents are paid per second, not per
   bit. At low utilization the energy per useful bit rises; at peak it falls. HBM3E on H200 measured 6.9 pJ/bit
   including all of that at 94 % utilization, while device-only "dynamic" figures (HBM2 model 3.97) exclude standby.
   Energy per bit also rises with data rate (S-XC-04). Comparisons must name scope (device, link, subsystem), toggle
   rate (50 % vs actual data) and utilization.
3. **Distance ladder.** Wire energy grows with length (~0.1 pJ/bit/mm on chip at 40 nm). Crossing a package boundary
   adds a driver/receiver; crossing a board adds termination, equalization and often a SerDes. So each step outward
   (SRAM → die-to-die → stacked DRAM → on-package LPDDR → module DDR → CXL over PCIe) costs roughly 2–10× more per bit.
4. **Shoreline.** Off-chip bandwidth must leave through bumps near the die edge (a PHY needs its bumps and its
   high-speed circuits close to the edge facing the memory). Bandwidth per mm = (lanes per mm) × (rate per lane).
   Fine-pitch micro-bumps on an interposer (25–55 µm) allow many slow, unterminated lanes; organic substrates
   (100–130 µm) allow few; PCB-crossing interfaces need fast, equalized lanes (GDDR7 PAM3, SerDes PAM4). On a large
   GPU, two edges typically carry HBM and the other two carry die-to-die and I/O, which caps the stack count.
5. **Latency is mostly the path, not the cell.** See note under 2.4. A serial link (CXL over PCIe) adds PHY
   serialization, a controller hop and protocol checks; measured direct-attach CXL adds ~100–280 ns over local DDR5.
6. **The trade ratio.** HBM uses more wafer per bit because (i) the core dies carry TSV arrays and wider internal
   datapaths/more banks (256 vs 32), so fewer bits per mm² than a DDR5 die on the same node; (ii) stacking yield loss
   compounds across 8–16 dies plus a base die; (iii) known-good-die test and repair overhead. Reported as ~3× for
   HBM3E and ~4× for HBM4-class. When wafers are scarce, every HBM bit costs ~3 commodity bits, which is how HBM demand
   raises DDR5, LPDDR5X and even DDR4 prices.
7. **Why HBM is cheaper per GB/s despite costing more per GB.** Bandwidth per stack is ~1–3 TB/s from one package,
   while a DDR5 RDIMM gives 51 GB/s per channel. The memory you buy for bandwidth should be priced per GB/s; the memory
   you buy for capacity should be priced per GB. This is the economic logic behind HBM + LPDDR/DDR/CXL tiers.
8. **Memory wall in decode.** Each generated token must read every active weight once (per batch) and the KV cache of
   every sequence; arithmetic per byte is ~2 FLOP per weight byte per sequence at batch 1, far below the ~1,600–2,300
   FLOP/byte a Rubin-class GPU can supply. Hence bandwidth, not FLOPS, sets tokens per second for small batches.

---

## 4. Conflicts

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

## 5. Story hooks

1. **Moving a bit out of the DRAM costs more than reading it from the cells.** In HBM2, activation was 1.21 pJ/bit
   and the trip from sense amp to the base-die bumps 2.24 pJ/bit; the interposer link only 0.3. The "bandwidth
   memory" is mostly paying for wires inside the chip.
2. **A 130–260× energy ladder by distance.** 64-bit read from an 8 KB SRAM: 10 pJ; from DRAM (2014): 1.3–2.6 nJ. Today:
   ~0.3 pJ/bit die-to-die, ~4 LPDDR5X subsystem, ~7 HBM3E as measured, ~20 DDR5 RDIMM subsystem (vendor comparison).
3. **HBM is a third of a GPU's power budget.** H200's HBM3E measured at ~248 W of 700 W.
4. **The bit that costs three bits.** Every HBM bit takes ~3× the wafer of a DDR5 bit; HBM is ~9 % of DRAM bits but
   ~22 % of wafer starts and was forecast at ~41 % of revenue in 2026. That is how AI raised the price of a DDR4 stick:
   DDR4 8Gb spot went from $1.47 (Dec 2024) to $40 (Dec 2026), 27×.
5. **The great inversion (late 2026).** DDR5 spot per GB ($26–43) is now above HBM3E annual-contract per GB ($12–13),
   and DDR5 RDIMM revenue per wafer overtook HBM in 1Q26. Yet per GB/s HBM is still ~40–120× cheaper.
6. **HBM is not low latency.** GPU HBM pointer-chase latency is ~370–400 ns; CPU local DDR5 ~110 ns; CXL 214–394 ns.
   Bandwidth memories hide latency with parallelism rather than reduce it.
7. **A rack with two memories of nearly equal size.** GB300 NVL72: 20 TB HBM3E at 576 TB/s next to 17 TB LPDDR5X at
   14 TB/s. Vera Rubin NVL72 flips it: 54 TB LPDDR5X vs 20.7 TB HBM4.
8. **Compute outran memory 3.0× vs 1.6× per two years for 20 years** (Gholami); a Rubin GPU offers ~1,600–2,300 FLOP
   for every byte its HBM delivers, while decode needs ~2.
9. **The KV cache is a design choice.** Llama 70B stores 320 KiB per token of context; DeepSeek-V3 (a 10× larger model)
   stores ~70 KB thanks to latent attention. Model architecture shifts the capacity vs bandwidth balance.
10. **Shoreline sets the stack count.** An HBM stack occupies roughly 11 mm of die edge (estimate) and a GPU can spare
    about two edges for it. A die-to-die link (UCIe-A spec up to ~1.3 TB/s per mm, ~0.3 pJ/bit measured) packs
    ~5–10× more bandwidth per mm than an HBM stack's footprint (~0.1–0.25 TB/s per mm, estimate), which is one reason
    custom HBM base dies are moving toward die-to-die style interfaces.

---

## 6. Gaps

- No public absolute pJ/bit from any vendor for HBM3E, HBM4, LPDDR5X device, GDDR7, or DDR5 device; vendors publish
  relative gains only. GDDR7 energy is missing entirely (GDDR6X 7.25 is the latest device number, snippet-level).
- No measured pJ/bit for a CXL memory expander end to end (E23 is an estimate).
- No public die-edge width for HBM, GDDR7, LPDDR5X, or DDR5 PHYs (B5–B9 are estimates). An annotated die shot or a
  PHY vendor brief with dimensions would replace them.
- GDDR7 and LPDDR5X absolute contract prices ($/GB) were not found in public sources this session (only QoQ % for
  LPDDR). TrendForce/DRAMeXchange contract tables are paywalled.
- Bit/revenue share by application (mobile, PC, graphics) for 2025–2026: only the server share (Gartner snippet) was
  found; TrendForce application split is behind its paid reports.
- HBM3E/HBM4 GPU memory latency on a Blackwell or Rubin part in ns (only HBM2e Hopper/Ampere clocks found).
- AMD EPYC 9005 channel count / speed not re-verified here (web-search budget ran out); rely on the DDR family notes.
- Keckler et al. IEEE Micro 2011 paper text itself not opened; slides used.
