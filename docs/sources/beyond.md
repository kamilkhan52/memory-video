# Beyond DRAM attach (family BX): CXL memory, serial memory, PIM, flash tiers, on-chip SRAM, emerging memory

Family code BX. Compiled 2026-12-15 for the memory video landscape phase. All sources accessed 2026-12-15 unless
stated. Source numbering: S-BX-01..27 CXL and serial memory; S-BX-101..147 processing-in-memory, DRAM cell and
emerging memory; S-BX-201..251 flash, storage-class memory and on-chip SRAM (gaps in the numbering are unused).
CXL and OpenCAPI/OMI are consortium standards, not JEDEC; they are tagged "vendor spec" with a note. Where an item
was taken from the prior decode-chassis notes and not re-read today, it says "lead" or "prior notes".
Web-search budget ran out during this session; items that could not be re-verified are marked and listed under Gaps.


## Sources

### CXL and serial memory (S-BX-01..27)

- **S-BX-01** Li, Berger, Novakovic, et al. (Microsoft Azure, CMU, UW), "Pond: CXL-Based Memory Pooling Systems for
  Cloud Platforms", ASPLOS '23. arXiv 2203.00241v4 (Oct 2022). https://arxiv.org/abs/2203.00241 ; PDF
  https://arxiv.org/pdf/2203.00241v4. Access: full text.
  - "DRAM can be 50% of server cost [16]."
  - "add 70-90ns to access latencies over same-NUMA-node DRAM with a pool size of 8-16 sockets, and add more than
    180ns for rack-scale pooling."
  - "Intel measures round-trip CXL port traversals at 25ns [63] which, when combined with expected controller-side
    latencies, leads to an end-to-end overhead of 70ns for CXL reads, compared to NUMA-local DRAM reads."
  - Figure 1 (round trip measured on Intel Sapphire Rapids): "4ns", "2ns", "19ns" (arb/mux, PHY, transaction and
    link layers), "Intel measures the round-trip port latency to be 25ns."
  - "the bandwidth of a birectional ×8-CXL port at a typical 2:1 read:write-ratio matches a DDR5-4800 channel."
  - "In clusters where 75% of CPU cores are scheduled for VMs, 6% of memory is stranded. This grows to over 10% when
    ∼85% of CPU cores are allocated to VMs." "At 95th, stranding reaches 25% during high utilization periods."
  - "Overall, the 50th percentile is 50% untouched memory."
  - "by emulating either 64ns or 140ns of memory access overheads, we find that 43% and 37% of 158 workloads are
    within 5% of the performance on same-NUMA-node DRAM when entirely allocated in pool memory."
  - "Pond reduces DRAM costs by 7% with performance within 1-5% of same-NUMA-node VM allocations."
- **S-BX-02** Liu, Hadian, Wang, Berger, Nguyen, Jian, Noh, Li (Virginia Tech, Microsoft, Samsung), "Systematic CXL
  Memory Characterization and Performance Analysis at Scale" (Melody), ASPLOS '25, doi 10.1145/3676641.3715987.
  https://people.cs.vt.edu/~jinshu/docs/papers/Melody_ASPLOS.pdf. Access: full text.
  - Table 1 (idle latency ns / bandwidth GB/s, "Local"): EMR2S' 8×DDR5 "117 236"; SPR2S 8×DDR5 "114 218";
    CXL-A "2×DDR4 128 214 24 ... ASIC, CXL 1.1×8"; CXL-B "1×DDR5 128 271 22 ... ASIC, CXL 1.1×8";
    CXL-C "2×DDR4 16 394 18 ... FPGA, CXL 1.1×8"; CXL-D "2×DDR5 756 239 52 333 14 ASIC, CXL 1.1×16".
  - "CXL-D utilizes 16× PCIe 5 lanes and 2 memory channels, providing the highest CXL bandwidth of 52GB/s."
  - "the latencies of locally-attached CXL range from ∼200-400ns, slightly exceeding NUMA latency."
  - "CXL-A and CXL-B see latency spikes from ∼350ns to ∼1.2µs, and CXL-C reaches 3µs"
  - "average latency increases by at least 60ns at 50-86% bandwidth utilization for CXL, while local/NUMA maintain
    stability at 90-95%"
  - "p99.9 and p50 latency differences of only 45ns and 61ns" (local, NUMA); "CXL-D ... p99.9-to-p50 difference of
    75ns"
  - "Our devices are CXL 2.0 capable but the CPUs only support CXL 1.1 mode."
- **S-BX-03** Maruf, Wang, Dhanotia, Weiner, et al. (Meta, U. Michigan), "TPP: Transparent Page Placement for
  CXL-Enabled Tiered-Memory", ASPLOS '23 (doi 10.1145/3582016.3582063), arXiv 2206.02878. https://arxiv.org/abs/2206.02878.
  Access: full text (arXiv v2 PDF).
  - Fig. 2 latency ladder: "Main Memory 80-140ns", "CXL-Memory 170-250ns", "NVM 300-400ns", "Disaggregated Memory
    2-4μs", "SSD 10-40μs". Fig. 4: local DRAM "~100 ns", remote socket "~180 ns", CXL "~170-250 ns", "64 GB/s per x16
    link", "38.4 GB/s per channel".
  - "55-80% of an application's allocated memory remains idle within any two minutes interval"
  - "TPP patches have been merged in the Linux v5.18 release"
  - Fig. 3 "Memory as a percentage of rack TCO and power across different hardware generations of Meta": values up to
    about 33-37% in the latest generation (figure labels read from extracted text; pairing of power vs cost per
    generation not certain; read off the figure before on-screen use).
  - "TPP makes a tiered memory system performant as an ideal baseline (<1% gap) that has all the memory in the local
    tier." "18% better than today's Linux, and 5-17% better than existing solutions including NUMA Balancing and
    AutoTiering."
- **S-BX-04** Sun, Yuan, Yu, et al. (UIUC, Intel), "Demystifying CXL Memory with Genuine CXL-Ready Systems and
  Devices", MICRO '23, arXiv 2303.15375. https://arxiv.org/abs/2303.15375. Access: abstract; latency quote via
  full text as recorded in a prior project's notes (re-check before on-screen use).
  - "CXL-A exhibits only 35% longer ld latency than DDR5R, while CXL-B and CXL-C present almost 2× and 3× longer"
    (DDR5R = remote-socket DDR5).
  - Abstract: Caption policy "improves the performance of memory-bandwidth-intensive applications by up to 24%".
- **S-BX-05** Das Sharma (Intel) and Agarwal (Microsoft), "Compute Express Link 3.0" white paper, CXL Consortium.
  https://computeexpresslink.org/wp-content/uploads/2023/12/CXL_3.0_white-paper_FINAL.pdf. Access: full text.
  - "CXL 1.0 debuted in March 2019 supporting dynamic multiplexing between ... I/O (CXL.io, based on PCIe), caching
    (CXL.cache), and memory (CXL.memory) semantics."
  - "CXL 2.0 was released in November 2020 ... support for single-level switches, support for persistent memory,
    memory pooling, and security ... compatibility with PCIe 5.0"
  - "CXL 3.0, which is based on PCIe 6.0 technology, doubles the transfer rate to 64GT/s with no additional latency
    over previous generations. This allows for aggregate raw bandwidth of up to 256GB/s for x16 width link."
  - "lightweight FEC and strong CRC ... with 256B flits on PAM-4 signaling"; "latency-optimized flit variant to
    further reduce 2-5ns of latency"
  - "Memory pooling is the ability to treat CXL-attached memory as a fungible resource that can be flexibly allocated
    and deallocated to different servers"; "memory sharing is the ability of CXL-attached memory to be coherently
    shared across hosts using hardware coherency."
- **S-BX-06** Benavides and Wagh, "Introducing Compute Express Link (CXL) 4.0 ...", CXL Consortium white paper,
  Nov 2025. https://computeexpresslink.org/wp-content/uploads/2025/11/CXL_4.0-White-Paper_FINAL.pdf. Access: full
  text. Release date from the Business Wire release of 2025-11-18 (search snippet only:
  https://www.businesswire.com/news/home/20251118275848/en/).
  - "Building on the foundation of PCIe 7.0, CXL 4.0 ... doubles the data rate to 128 GT/s and introduces ...
    Bundled Ports"; "preserving PAM4 signaling, Flit-based structure with FEC and CRC from CXL 3.0"
  - "support for up to four retimers"; "native x2 width"
  - Fig. 1 caption: "Assuming a x16 link at 128 GT/s, the figure depicts 768 GB/s BW in each direction" (a bundle of
    three x16 ports; i.e. 256 GB/s per x16 per direction).
- **S-BX-07** Astera Labs press release, "Astera Labs' Leo CXL Smart Memory Controllers on Microsoft Azure M-series
  Virtual Machines Overcome the Memory Wall", 2025-11-18, via Investing.com
  https://www.investing.com/news/company-news/astera-labs-powers-microsofts-first-cxl-memory-expansion-for-azure-93CH-4366344.
  Access: full text (press summary).
  - "the industry's first announced deployment of Compute Express Link (CXL) memory expansion technology"
  - "support CXL 2.0 with up to 2TB of memory capacity per controller"; "scale server memory capacity by more than
    1.5 times"; described as a preview for customer evaluation.
- **S-BX-08** SemiAnalysis, "CXL Enables Microsoft Azure To Cut Server Capital Expenditures By Hundreds Of Millions
  Of Dollars", 2022-07-07. https://newsletter.semianalysis.com/p/cxl-enables-microsoft-azure-to-cut. Access: public
  part (summarises Pond). [analyst]
  - "a first-generation memory disaggregation can reduce the amount of needed DRAM by 9-10%." "overall reduction of
    4-5% in cloud server cost."
- **S-BX-09** StorageReview, "Micron Launch CXL Expansion Module Portfolio" (CZ120), 2023-08-09.
  https://www.storagereview.com/news/micron-launch-cxl-expansion-module-portfolio. Access: full text. [vendor spec via press]
  - "E3.S 2T form factor"; "uses PCIe Gen5 x8 interface"; "support[s] the CXL 2.0 Type 3 standard"
  - "capable of running up to 36GB/s memory read/write bandwidth"; power (typical) "27W / 31W"; capacities 128 GB and
    256 GB; "24 percent greater memory read/write bandwidth per CPU than servers using RDIMM memory alone"; Micron
    "announces sample availability". The 36 GB/s is measured "with 2:1 read/write ratio" on MLC (search snippet of the
    Micron release, https://www.nasdaq.com/press-release/micron-launches-memory-expansion-module-portfolio-to-accelerate-cxl-2.0-adoption-2023).
- **S-BX-10** SK hynix newsroom, "SK hynix Completes Customer Validation of CXL-based DDR5", 2025-04-23.
  https://news.skhynix.com/sk-hynix-completes-customer-validation-of-cxl-based-ddr5/. Access: full text.
  - 96 GB CMM-DDR5: 50% capacity increase in a server; "process 36GB/s"; "a 30% improvement in bandwidth"; 128 GB
    version "equipped with 32Gb DDR5 DRAM using the 1bnm process", in validation with another customer.
- **S-BX-11** Samsung Semiconductor, CMM-D product page (accessed 2026-12-15).
  https://semiconductor.samsung.com/cxl-memory/cmm-d/. Access: full text.
  - MD220: CXL 2.0, PCIe 5.0, 128/256 GB, DDR5 up to 6.4 Gbps, EDSFF E3.S 2T. MD310: CXL 3.2, PCIe 6.0, 256 GB,
    DDR5 up to 7.2 Gbps, E3.S 2T, "delivering up to 72 GB/s of bandwidth between servers and memory".
- **S-BX-12** Marvell press release, "Marvell Introduces Breakthrough Structera CXL Product Line ...", 2024-07-30.
  https://investor.marvell.com/_assets/_bc710563fb402b67d23d1ee89c2f36d9/marvell/news/2024-07-30_Marvell_Introduces_Breakthrough_Structera_CXL_133.pdf.
  Access: full text.
  - "Structera X CXL memory-expansion controller family is the first to support up to 12 DDR4 memory modules,
    enabling module recycling to reduce e-waste"; "support up to three DDR4 dual in-line memory modules (DIMMs) per
    channel (3DPC)"; "Using "free" DDR4 DIMMs to expand the capacity in these servers reduces capex by thousands of
    dollars per general-purpose server".
  - "The Structera A accelerators integrate 16 Arm Neoverse V2 cores"; "Structera A 2504 ... supports up to 200
    GB/sec memory bandwidth and 4TB of memory capacity"; "first to support four memory channels, integrate inline
    compression and use 5nm manufacturing processes".
  - "data center operators add extra servers to get higher memory bandwidth and higher memory capacity. The compute
    capabilities from the added processors are typically not utilized".
- **S-BX-13** Microsoft Tech Community (SAP on Azure blog), "Azure Mv4 at Ignite 2026: Advancing Performance,
  Scalability, and TCO with CXL", 2026-12-13.
  https://techcommunity.microsoft.com/blog/sapapplications/azure-mv4-at-ignite-2026-advancing-performance-scalability-and-tco-with-cxl/4573907.
  Access: full text.
  - "Azure is the first cloud provider to introduce CXL-enabled memory expansion in cloud virtual machines"
  - "Launching in private preview at Ignite 2026, Mv4 with CXL is designed for large in-memory databases"
  - "With up to 8 TB of memory and 304 vCPUs"
  - "Intel Flat Memory Mode transparently manages data placement between DRAM and CXL memory at cache-line
    granularity in hardware."
  - "Even with half of the DRAM replaced by CXL memory, performance remained within approximately 4%."
- **S-BX-14** Microsoft Tech Community, "Azure delivers the first cloud VM with Intel Xeon 6 and CXL memory - now in
  Private Preview", 2025-11-18 (updated 2025-11-20).
  https://techcommunity.microsoft.com/blog/sapapplications/azure-delivers-the-first-cloud-vm-with-intel-xeon-6-and-cxl-memory---now-in-priv/4470067.
  Access: full text. "Microsoft is delighted to announce private preview of CXL technology on Azure M-series family of
  VMs"; "CXL Flat Memory Mode is a unique Intel Xeon 6 capability".
- **S-BX-15** Xenospectrum, Azure/Intel Mv4 CXL article, 2026-11-18. https://xenospectrum.com/en/azure-intel-emib-xeon-agreement/.
  Access: full text. [press] Notes the 2.3x claims compare VMs that differ in memory, vCPUs and generation, "so
  neither figure isolates the effect of CXL alone"; Mv4 with CXL "in limited preview".
- **S-BX-16** Yang, Hu, Li, et al. (Alibaba), "Beluga: A CXL-Based Memory Architecture for Scalable and Efficient LLM
  KVCache Management", SIGMOD '26, arXiv 2511.20172 (Nov 2025). https://arxiv.org/abs/2511.20172. Access: abstract
  (pool details via full-text reading recorded in prior project notes, not re-read here).
  - "an 89.6% reduction in Time-To-First-Token (TTFT)"; "7.35x throughput improvement in the vLLM inference engine
    compared to RDMA-based solutions".
  - Prior notes (full text): XConn CXL 2.0 switch, 16 servers, 8 TB DDR5 in 32 × 256 GB devices, ~22.5 GB/s per
    device, ~750 ns per 64 B through the switch, GPU access 26 GB/s via the CPU root complex. Re-check before use.
- **S-BX-17** Cho, Saxena, Qureshi, Daglis (Georgia Tech), "A Case for CXL-Centric Server Processors" (CoaXiaL),
  arXiv 2305.05033 (May 2023). https://ar5iv.labs.arxiv.org/html/2305.05033. Access: full text.
  - DDR channel "requires more than 160 processor pins to account for data and ECC bits"; PCIe "Each lane requires
    just four processor pins: two each for transmitting and receiving data."; "4× higher bandwidth per pin compared
    to DDR at a modest latency overhead"; assumes "a 30ns roundtrip CXL interface latency" (and 50 ns pessimistic);
    "improves the performance of manycore throughput-oriented servers by 1.52×"; "PCIe 5.0's interface power is
    ∼0.2W per lane."
- **S-BX-18** Danesh (Microchip), "The Benefits of Serial-Attached Memory with Compute Express Link", CXL Consortium
  blog, 2020-05-25. https://computeexpresslink.org/blog/the-benefits-of-serial-attached-memory-with-compute-express-link-2349/.
  Access: full text. [vendor] "with DDR4 and DDR5 having 380 pins per channel"; x8/x16 CXL at 32/64 GB/s vs "a DDR5
  interface with 380 pins providing 32GB/s"; "CXL memory controllers can be designed to support different memory
  types, such as DDR4, DDR5".
- **S-BX-19** Intel, "Enabling Compute Express Link (CXL)", Memory Fabric Forum Q1 slides (SlideShare).
  https://www.slideshare.net/slideshow/q1-memory-fabric-forum-intel-enabling-compute-express-link-cxl/266312298.
  Access: search snippet only. "66 pins for 1 x16 CXL link vs 250 pins for 2x DDR5 channel" (paraphrase in snippet).
- **S-BX-20** Starke et al. (IBM), "IBM POWER10", Hot Chips 32, Aug 2020.
  https://www.hc32.hotchips.org/assets/program/conference/day1/HotChips2020_Server_Processors_IBM_Starke_POWER10_v33.pdf.
  Access: full text (slides).
  - "16 x8 at up to 32 GT/s (1 TB/s)"; "Technology agnostic support: near/main/storage tiers"; "Minimal (< 10ns
    latency) add vs DDR direct attach"; "6x bandwidth / mm2 compared to DDR4"; "410 GB/s peak bandwidth (MicroChip DDR4
    buffer)"; concept slide "OMI-attached GDDR DIMMs (Up to 800 GB/s sustained)" (capability, "do not imply system
    product offerings").
- **S-BX-21** OpenCAPI Consortium, "OpenCAPI 32 Gbps Physical Signaling Specification" v1.0, 2020-11-16, Appendix A
  (IBM POWER10). https://computeexpresslink.org/wp-content/uploads/2024/02/OpenCAPI-4.0-32G_PHY_Signal_Spec_1.0_16NOV2020.pdf.
  Access: full text.
  - "The overall link efficiency is targeted around 5 - 6 pJ/b at 32 Gbps (1TX + 1RX + PLL)."
  - "POWER10 link latency: PHY-to-TX driver output; 17 UI. RX-sampler-to-PHY interface: 17 UI." (1 UI = 31.25 ps)
  - "Data rate 32.0 Gbps for JEDEC Applications".
- **S-BX-22** Microchip, "SMC 1000 8x25G: Smart Memory Controller" product brief (DS00003152B).
  https://ww1.microchip.com/downloads/en/DeviceDoc/00003152B.pdf. Access: full text.
  - "enables CPUs ... to utilize four times the memory channels of parallel attached DRAM within the same package
    footprint compared to DDR4"; "narrow 8-lane differential ... 25 Gbps interface and bridges to memory via a wide
    72-bit DDR4 3200 interface"; "virtually identical bandwidth and latency performance to comparable LRDIMM
    products"; "combines data and address into one unified chip compared to LRDIMM which utilizes an RCD buffer and
    separate data buffers"; "84-pin DDR4 1U differential DIMM (DDIMM)"; capacities "from 16 GB to 128 GB" (1U) and
    "beyond 256 GB" (2U); "17 mm x 17 mm package"; diagram "Up to 22.5 GB/s".
- **S-BX-23** ServeTheHome, "IBM's Power11 Processor Architecture at Hot Chips 2025", 2025-08-25.
  https://www.servethehome.com/ibms-power11-processor-architecture-at-hot-chips-2025/. Access: full text.
  - "These OMI buffers add 6 to 8 nanoseconds of latency, according to IBM."; "one chip has up to 32 DDR ports of
    DDR5 memory"; IBM goal ">1TB/second of memory bandwidth".
- **S-BX-24** IT Jungle, "IBM Preserves Memory Investments Across Power10 And Power11", 2025-05-21.
  https://www.itjungle.com/2025/05/21/ibm-preserves-memory-investments-across-power10-and-power11/. Access: full text.
  - Starke: "the Power11 is compatible with the DDR4"; Odyssey (DDR5) D-DIMMs "deliver 4 TB of capacity per Power10
    socket" and "8 TB per socket on those future CPUs"; same Explorer/Odyssey D-DIMMs used in Power Systems and System z
    (authors' inference).
- **S-BX-25** CXL Consortium and OpenCAPI Consortium, "Sign Letter of Intent to Transfer OpenCAPI Specifications to
  CXL", GlobeNewswire, 2022-08-01.
  https://globenewswire.com/news-release/2022/08/01/2489825/0/en/CXL-Consortium-and-OpenCAPI-Consortium-Sign-Letter-of-Intent-to-Transfer-OpenCAPI-Specifications-to-CXL.html.
  Access: search snippet only. All OpenCAPI assets "including trademarks, logo and specifications will be assigned to
  CXL Consortium"; OMI is described as "a serial attached near memory interface".
- **S-BX-26** TrendForce News, "Samsung Reportedly Targets 2026 CXL 3.2 Mass Production; SK hynix Advances New AI Memory
  Architecture", 2026-07-21.
  https://www.trendforce.com/news/2026/07/21/news-samsung-reportedly-targets-2026-cxl-3-2-mass-production-sk-hynix-advances-new-ai-memory-architecture/.
  Access: search snippet only. [press] Samsung targets 2026 mass production of CXL 3.2 products (CMM-D 3.0); SK hynix
  in supply discussions without a disclosed timeline; CPUs, switches, controllers and software must all support CXL.
- **S-BX-27** TechPowerUp, "CXL Consortium Announces Compute Express Link 3.2 Specification Release", 2024-12-06.
  https://www.techpowerup.com/329581/cxl-consortium-announces-compute-express-link-3-2-specification-release.
  Access: search snippet only. CXL 3.2 announced 2024-12-03; focus on memory device management and security (Trusted
  Security Protocol); backward compatible.

### Processing-in-memory (S-BX-101..117)

- **S-BX-101** Samsung, "Hot Chips 2023: PIM/PNM for transformer-based AI" (HC35, deck `23_HC35_PIM_PNM_Samsung_final.pdf`),
  https://hc2023.hotchips.org/assets/program/conference/day1/PIM/23_HC35_PIM_PNM_Samsung_final.pdf, 2023-08. Access: full text (PDF 4.9 MB, text extracted).
  Quotes: "Capacity : 24GB (4 cubes)" / "PIM performance : 4.9 TFLOPS" / "GPU performance : 184.6 TFLOPS (FP16)" /
  "Installed 96 AMD MI100 GPUs fabricated with HBM-PIM" / "Total PIM performance : 471.9 TFLOPS" / "Total memory capacity : 2.25TB" /
  "Experimental setup: GPT-J (6B, 32 input tokens), single AMD MI100-PIM GPU" / "About 2x greater system energy efficiency compared to the GPU with a normal HBM" /
  "PIM can reduce energy by 85% compared with conventional HBMs" / "GEMV accounts for 82.3% of total computation time (GPU)" / "Internal memory BW x4" /
  LPDDR-PIM: "Peak internal bandwidth: 102.4 GB/s" / "Using Bank-level parallelism, 8x bandwidth of the base LPDDR product" /
  "Peak performance: 102.4 GFLOPS/s (FP16), 204.8 GOPS/s (INT8)" / "PIM Unit is placed between every 1 bank (maximum performance) or 2 banks (moderate area overhead)" /
  "PIM Unit: 256-bit SIMD FPU and registers (~640 bytes per PIM block)" / "End-to-end inference on AI application (simulation-based)" / "Perf. gain: 4.51x 2.85x 4.47x" [RNNT, Transformer, GPT2] /
  "Energy reduction: -72.5% -58.5% -70.6%" / baseline power split "17.9% (DRAM cell to IOSA), 31.3% (IOSA to IO), 31.1% (PHY), and 19.7% (core)" vs PIM "85.3% (DRAM cell to PIM block), 14.6% (core)" /
  CXL-PNM: "CXL-PNM can provide 512GB capacity and 1.1TB/s bandwidth" / "CXL-PNM gives 2.9× higher energy efficiency, only 10.8% lower throughput, compared to A-GPU" /
  "Multiple CXL-PNM can offer 4.4× higher energy efficiency and 53% higher throughput than multiple GPUs".
- **S-BX-102** Tom's Hardware (Jake Roach), "Hot Chips 2026: Samsung makes LPDDR5X smart with logic unit in memory — LPDDR5X-PIM is 3.01x faster than LPDDR5X in AI inference with 8x the bandwidth",
  https://www.tomshardware.com/pc-components/dram/hot-chips-2026-samsung-makes-lpddr5x-smart-with-logic-unit-in-memory-lpddr5x-pim-is-3-01x-faster-than-lpddr5x-in-ai-inference-with-8x-the-bandwidth, 2026-08-25. Access: full text (partly truncated).
  Quotes: "Each memory bank has its own PIM, which is an advancement over HBM-PIM" / (HBM-PIM) "Samsung had to cut banks to fit the logic" / "hopes to have an initial specification from JEDEC this year" [article says LPDDR6X-PIM; see Conflicts] / "2.28x faster than standard LPDDR5X".
- **S-BX-103** ServeTheHome (Patrick Kennedy), "Samsung LPDDR5X-PIM at Hot Chips 2026", https://www.servethehome.com/samsung-lpddr5x-pim-at-hot-chips-2026/, 2026-08-25. Access: full text.
  Quotes: "PIM bandwidth reaches 614 GB/s at the x64 9600 Mbps operating point" / "eight times the 76.8 GB/s available on the conventional DRAM side" /
  "Sixteen PIM blocks sit in the DRAM banks" / "Activations can pair with SINT4 weights for 2.4 TOPS" / "roughly 1.2 TFLOPs per package in FP8" /
  "JEDEC-standard 561-ball package with 16 GB across four dies per rank" / Llama-3.1-8B: "finished the run in 5.4 seconds against 12.3 seconds on conventional LPDDR5X" / "output climbed to 81.3 tokens per second from 27.0" /
  "moves toward a finalized JEDEC LP6-PIM specification" / "A simulator and datasheet are available on request".
- **S-BX-104** TrendForce News, "Samsung's 4nm GAIA could mark first PIM commercialization in AI PCs, mass production as early as 2027",
  https://www.trendforce.com/news/2026/08/26/news-samsungs-4nm-gaia-could-mark-first-pim-commercialization-in-ai-pcs-mass-production-as-early-as-2027/, 2026-08-26. Access: full text.
  Quotes: "could also become the first commercial application of PIM beyond the research and validation stage" / "the first JEDEC specification for next-generation LPDDR6-PIM is nearing finalization" /
  "Address Alignment Mode (AAM) allows LPDDR5X-PIM to work with existing DRAM memory controllers" / "At CES 2026, the company showcased AiMX, an AI accelerator prototype built around its GDDR6-AiM PIM chip".
- **S-BX-105** JEDEC press release, "JEDEC Previews LPDDR6 Roadmap Expanding LPDDR into Data Centers and Processing in Memory", BusinessWire,
  https://www.businesswire.com/news/home/20260422533176/en/JEDEC-Previews-LPDDR6-Roadmap-Expanding-LPDDR-into-Data-Centers-and-Processing-in-Memory, 2026-04-22.
  Access: search snippet only (BusinessWire returned 403; also syndicated at https://www.hpcwire.com/off-the-wire/jedec-previews-lpddr6-roadmap-expanding-lpddr-into-data-centers-and-processing-in-memory/ and summarized at https://www.techpowerup.com/348441/).
  Snippet content: JEDEC "nearing completion"/close to finalizing an LPDDR6 PIM standard; PIM "reduces data movement between memory and compute"; standards "subject to change". (No exact quote verified; re-fetch HPCwire copy before using a verbatim line.) On 2026-12-15 (TV check §9) BusinessWire, HPCwire and TechPowerUp returned 403; F144 now cites S-BX-104 and S-BX-103 [press] instead.
- **S-BX-106** SK hynix (Guhyun Kim et al.), "From AiM device to Heterogeneous AiMX-xPU System", Hot Chips 2024,
  https://www.hc2024.hotchips.org/assets/program/conference/day1/11_HC2024.SKhynix.GuhyunKim.rev920240822.pdf, 2024-08. Access: full text (PDF 2.2 MB, text extracted).
  Quotes: "Accelerator-in-Memory: “True All-Bank Parallelism”" / "GDDR6-AiM Specification* (per die)" "(External) Bandwidth** 32 GB/s" "Operating Speed 1 GHz" "Compute Throughput** 512 GFLOPS" "Internal Bandwidth** 512 GB/s" "Numeric Precision BF16" / "(**) Defined as a peak during burst operations" /
  "[ISSCC’22/JSSC’22] A 1ynm 1.25V 8Gb, 16Gb/s/pin GDDR6-based Accelerator-in-Memory supporting 1TFLOPS" /
  AiMX: "PCIe Gen3 x8x8 (bifurcated)" "2 FPGA*** x 16 AiM package" "Capacity 16 GB" "Bandwidth 170 GB/s (@2.67Gbps****)" "(****) 1/6 of peak data rate of GDDR6, 16Gbps (or 1TB/s)" / Extended card "Capacity 32 GB" /
  "Note: FC layers in GPU, MHA in AiMX when batch size > 1" / "(****) Estimated by in-house performance model because extended AiMX prototype cards are in bring up process" /
  LPDDR-AiM "Expected Specification": per die "Memory Density (GB) 1~2" "Organization X16" "(External) Bandwidth* 19.2 GB/s" "Numeric Precision INT4/8" "16 PU/die" "Compute Throughput** 307.2 GOPS" "Internal Bandwidth* 153.6 GB/s";
  per package "Number of Dies 4~8" "Memory Density (GB) 4~16" "Organization X64" "(External) Bandwidth* 76.8 GB/s" "Compute Throughput** 1228.8 GOPS" "Internal Bandwidth* 614.4 GB/s" "(*) Defined as a peak during burst operations (tCCDL)" /
  Design choices slide: "Power Throttling", "#Banks to MAC", "Dynamic Power Supply", "Coarse-grained Normal & PIM Interleaving".
- **S-BX-107** IEEE Spectrum (Samuel K. Moore), "Samsung Speeds AI With Processing in Memory", https://spectrum.ieee.org/samsung-ai-memory-chips-2654819023, 2021-08-30. Access: full text.
  Quotes: "system power consumption fell 62 percent" (Alveo, RNN-T) / "a nearly 2.5-fold performance gain" / DRAM chip "consumes 5.4 percent more energy than it would otherwise" /
  "executes only nine instructions, which are mostly performed by 16-bit floating point multiplier and adder units" / "the bottom four of 8 memory chips are replaced with chips containing both DRAM and compute cores" (exact quote, re-read 2026-12-15, TV check §9) /
  "It's not designed to compete with the AI accelerator but to complement it" (Nam Sung Kim) / LPDDR5-PIM simulation "about doubled" energy efficiency and performance for language nets; vision "around 10 percent" /
  HBM-PIM standard with JEDEC expected "in early 2022" (paraphrase; it did not appear as a published JEDEC standard, see Gaps).
- **S-BX-108** Tom's Hardware, "Samsung's New HBM2 Memory Has 1.2 TFLOPS of Embedded Processing Power", https://www.tomshardware.com/news/samsung-hbm2-hbm-pim-memory-tflops, 2021-02.
  **Re-read 2026-12-16 (TV check 2026-12-16 §5): full text** (P. Alcorn, published 2021-02-17; HTML fetched with curl, article text extracted locally; WebFetch shows only the navigation). Quotes: "Naturally, making room for the PCU units reduces memory capacity — each PCU-equipped memory die has half the capacity (4Gb) per die compared to a standard 8Gb HBM2 die."; "To help defray that issue, Samsung employs 6GB stacks by combining four 4Gb die with PCUs with four 8Gb dies without PCUs (as opposed to an 8GB stack with normal HBM2)." Consistent with S-BX-109 (4 × 4 Gb + 4 × 8 Gb = 48 Gb = 6 GB) and ServeTheHome 2021-08-23 (https://www.servethehome.com/samsung-hbm2-pim-and-aquabolt-xl-at-hot-chips-33/: "the four bottom DRAM dies were replaced with PIM-DRAM dies in an 8-die stack"). The access note below predates this re-read.
  Access: search snippet only (page body truncated on fetch; body again not served on 2026-12-15, two tries, TV check §9; the 4 Gb / 8 Gb figures are no longer shown). Snippets: "each memory bank has an embedded Programmable Computing Unit (PCU) that runs at 300 MHz, for a total of 32 PCUs per die";
  "Each PCU-equipped memory die has half the capacity (4Gb) per die compared to a standard 8Gb HBM2 die"; "Samsung employs 6GB stacks by combining four 4Gb die with PCUs with four 8Gb dies without PCUs" (snippet from earlier lead); Samsung claim "twice the system performance while reducing energy consumption by more than 70%".
- **S-BX-109** Samsung ISSCC 2021 paper 25.4, "A 20nm 6GB Function-In-Memory DRAM, Based on HBM2 with a 1.2TFLOPS Programmable Computing Unit Using Bank-Level Parallelism, for Machine Learning Applications" (Kwon/Lee/Sohn et al.).
  Access: title/abstract only via search (aminer listing https://www.aminer.org/pub/6567ab27939a5f4082b89f51/a-nm-gb-function-in-memory-dram-based-on-hbm-with-a). Snippet: "16-wide SIMD engine in the memory banks"; no controller or command-protocol change.
- **S-BX-110** S. Lee et al. (Samsung), "Hardware Architecture and Software Stack for PIM Based on Commercial DRAM Technology: Industrial Product", ISCA 2021, https://ieeexplore.ieee.org/document/9499894, 2021-06.
  Access: abstract only. Abstract numbers: memory-bound NN kernels "11.2×", applications "3.5×"; "reduces the energy per bit transfer by 3.5x"; system energy efficiency "3.2×"; "20nm DRAM technology"; unmodified commercial processor.
- **S-BX-111** J. Gómez-Luna, I. El Hajj, I. Fernandez, C. Giannoula, G. F. Oliveira, O. Mutlu, "Benchmarking a New Paradigm: An Experimental Analysis of a Real Processing-in-Memory Architecture" (PrIM), arXiv 2105.03814 v7 (IEEE Access 2022), https://arxiv.org/abs/2105.03814, 2021-05 / rev. 2022-05. Access: full text.
  Quotes: "system with 20 UPMEM modules can contain up to 2,560 DPUs" / "a real UPMEM-based PIM system that contains 2,556 DPUs, and a total of 159.75 GB MRAM" /
  "Each DPU has exclusive access to (1) a 64-MB DRAM bank" / "a 24-KB instruction memory" / "a 64-KB scratchpad memory" / "the DPUs run at 350 MHz in our 2,556-DPU setup and at 267 MHz in the 640-DPU system" /
  "the maximum possible MRAM-WRAM bandwidth per DPU in our setup is 700 MB/s" / "the maximum aggregated bandwidth for the 2,556 DPUs is 1.7 TB/s" /
  "DPUs do not natively support 32- and 64-bit multiplication and division, and floating point operations" / "The UPMEM PIM architecture is fundamentally compute bound" /
  "saturate the compute throughput with an operational intensity as low as 0.25 operations/byte" / "the 2,556-DPU and the 640-DPU systems are 23.2× and 10.1× faster, respectively, than a modern Intel Xeon CPU, averaged across the entire set of 16 PrIM benchmarks" /
  abstract: "outperform a modern CPU (by 93.0× and 27.9×, on average, respectively) for 13 of the PrIM benchmarks" / "faster than a modern GPU (by 2.54×, on average) for 10 PrIM benchmarks" /
  "The 640-DPU system is 1.64× more energy efficient than the CPU, averaged across the entire set of 16 PrIM benchmarks, and 5.23× more energy efficient for 12" / workloads suited: "(1) memory-bound workloads with (2) simple or no arithmetic operations and (3) little or no inter-DPU communication" / BFS, NW pay "the huge overhead of inter-DPU synchronization via the host CPU".
- **S-BX-112** F. Devaux (UPMEM), "The true Processing In Memory accelerator", Hot Chips 31, https://old.hotchips.org/hc31/HC31_1.4_UPMEM.FabriceDevaux.v2_1.pdf, 2019-08. Access: full text (PDF 1 MB, text extracted).
  Quotes: "4Gb DDR4 2400 DRAM + 8 DPUs @500MHz" / "Single die, standard 2x nm DRAM process" / "~1cm2 die – ~1,2W" / "PIM server: Typically with 128GB DRAM/2048 DPUs" / "2TB/s DRAM-DPU BW for 128GB+2048 DPUs config" /
  energy table: "DRAM to processor ... pJ ~150 ~3000*" (64-bit operand, PIM vs. conventional) / "Operation pJ ~20 ~10*" / "Server consumption W ~700W ~300W" [sic, as on slide; columns PIM vs x86 — the slide's column assignment is ambiguous, do not quote] /
  "3x slower transistors than same node digital" / "Logic 10 times less dense vs. ASIC process" / "3 metals only for routing (vs. 10+), pitch x4 larger" / "Wafers 2x cheaper vs. ASIC" / "14 pipe stages needed to reach 500 MHz" / "Beside supporting only 8x8 single cycle multiplies" / speed-ups "x25 faster ... DNA mapping" (marked "simulations" in footnote).
- **S-BX-113** Duplex (S. Yun et al.), arXiv 2409.01141, https://arxiv.org/html/2409.01141, 2024-09. Access: full text (verified in decode-chassis lead, 2026-12-04; not re-fetched today).
  Quote: "even when the compute-to-memory-bandwidth ratio is one, processing units already occupy 27% and between 20% and 25% of the DRAM die area" [HBM-PIM and AiM respectively, citing the ISSCC papers].
- **S-BX-114** CB Insights company profile, "Upmem", https://www.cbinsights.com/company/upmem. Access: search snippet only. Snippet: acquired by Qualcomm, 2025-06-11. Single aggregator; no Qualcomm or UPMEM press release found. Treat as UNCONFIRMED; do not put in video.
- **S-BX-115** Semidynamics / Embedded Computing Design, "Semidynamics' RISC-V Technology Powers UPMEM's Next-Gen AI Processing-in-Memory Chips", https://embeddedcomputing.com/technology/storage/semidynamics-risc-v-technology-powers-upmems-next-gen-ai-processing-in-memory-chips, 2024-12. Access: search snippet only. Snippet: UPMEM selected Semidynamics RISC-V IP "for its next generation of LPDDR5X Processing in Memory device".
- **S-BX-116** SK hynix newsroom, "SK hynix showcases next-generation AI memory innovations at CES 2026", https://news.skhynix.com/sk-hynix-showcases-next-generation-ai-memory-innovations-at-ces-2026/, 2026-01; and "SK hynix showcases full-stack AI memory portfolio at 2025 OCP Global Summit", https://news.skhynix.com/sk-hynix-showcases-full-stack-ai-memory-portfolio-at-2025-ocp-global-summit/, 2025-10. Access: search snippet only.
  Snippets: AiMX card prototype with GDDR6-AiM "specialized for large language models"; OCP 2025 demo "a server equipped with four AiMX cards and two NVIDIA H100 GPUs".

- **S-BX-117** TechInsights, "Samsung Demos In-Memory Processing" (Hot Chips 2021 brief), https://techinsights.com/ja/node/34791, 2021-10-12. Access: full text (fetched 2026-12-15, TV check §9; was search snippet only).
  Quotes: "To create Aquabolt-XL, Samsung replaced the bottom four die with special PIM-DRAM, leaving the rest of the stack unmodified."; earlier snippet: "The PIM-DRAM inserts 32 processing units between even/odd bank pairs, enabling bank-level parallelism". No die capacity given.

### DRAM cell, refresh, scaling, emerging memory (S-BX-120..147)

- **S-BX-120** J. Choe (TechInsights), "DRAM Scaling Trend and Beyond", EE Times Asia, https://www.eetasia.com/express/dram-scaling-trend-and-beyond/, 2022-06-21. Access: full text.
  Quotes: "D1z and D1a cell capacitances are now lower than 10 fF/cell" / "cell capacitance may will be further decreased more down to 6 or 5 fF/cell for D1c generation" /
  "Micron had been kept 0.75 ~ 0.85 for many years, however for their D1z, the shrink factor increased to 0.92" / "Especially for D1z generation, they're more than 0.92, which means it's getting harder to shrink DRAM cells" /
  "SF on DRAM cell may will keep over 0.9 for a while on the next three generations, D1a, D1b, and D1c, for 6F2 BCAT 1T+1C integration" / "The high-k dielectric layer thickness was shrunk as well down to 7 or 6 nm" /
  capacitance above 7 fF/cell "will require materials with a higher dielectric constant (k > 50)" / "10 nm may will be the last node for 6F2 DRAM cell" / new approaches "around 2028 or later" e.g. 2T0C IGZO.
- **S-BX-121** TechInsights blog, "Samsung 18 nm DRAM cell integration: QPT and higher uniformed capacitor high-k dielectrics", https://techinsights.com/about-techinsights/overview/blog/samsung-18-nm-dram-cell-integration-qpt-and-higher-uniformed-capacitor-high-k-dielectrics/, 2017-06-14. Access: search snippet only.
  Snippet: about "7.4 fF/cell" (1.2 V, 300 K) for a ZrO-based honeycomb capacitor, EOT about 1.06 nm (snippet paraphrase; verify before verbatim use).
- **S-BX-122** D. Patel, J. Koch et al. (SemiAnalysis), "The Memory Wall: Past, Present, and Future of DRAM", https://newsletter.semianalysis.com/p/the-memory-wall, 2024-09-03. Access: full text (free part; 3D DRAM section paywalled).
  Quotes: "All modern DRAM uses a 1T1C cell, denoting 1 transistor and 1 capacitor" / "The 1T1C cell was invented in 1967 at IBM by Dr. Robert Dennard" / "about 40,000 electrons when freshly written" /
  capacitance about 6-7 fF and aspect ratio approaching 100:1 (paraphrase of article) / "as often as every ~32 milliseconds" / "refreshes can still come to 10%+ of total DRAM power draw" /
  "That translates to just over 100x density increase every decade" (historic) and about 2x in the last decade (paraphrase) / "Even the addition of EUV in Samsung's 1z and SK Hynix's 1a nodes did not significantly increase density" /
  "a 4F2 cell is only 2/3rds the size of a 6F2 cell" / "offering a theoretical 30% density increase" / "The key enabler for 4F2 cells is the vertical channel transistor" /
  "Each HBM die has 256 data lines and 256 GB/s peak throughput" (lead quote) / "This bottleneck can utilize only 1/16th of the underlying potential of the banks" / "With 32 banks per 16Gb chip the full potential of one chip is 4TB/s".
- **S-BX-123** JEDEC JESD79-5 DDR5 SDRAM (2020 edition), third-party copy https://raw.githubusercontent.com/RAMGuide/TheRamGuide-WIP-/main/DDR5%20Spec%20JESD79-5.pdf (9.5 MB). Access: full text (third-party copy of a JEDEC standard that is free from jedec.org after registration; we did not register).
  Quotes (Table 281): REFab Normal tREFI1 "3.9" us (0-85 C), "1.95" us (85-95 C); FGR "1.95"/"0.975" us; REFsb "1.95/n" us; "n is the number of banks in a bank group (e.g., 8G: n=2; 16G: n=4)" /
  "Future densities such as 24Gb or 32Gb could require different tREFI requirements" / Table 282: tRFC1(min) "195" (8Gb) "295" (16Gb) ns; tRFC2 "130"/"160"; tRFCsb "115"/"130" ns (24/32 Gb TBD in this edition).
- **S-BX-124** Micron, "8Gb: x4, x8, x16 DDR4 SDRAM" datasheet (MT40A2G4 etc.), copy at https://classes.engineering.wustl.edu/cse362/images/0/0c/8Gb_DDR4_SDRAM.pdf. Access: full text (vendor datasheet restating JEDEC JESD79-4 timing).
  Quotes: "64ms, 8192-cycle refresh up to 85°C" / "32ms, 8192-cycle refresh at >85°C to 95°C" / "This allows for a tREFI of 7.8125μs (the use of "7.8μs" is truncated from 7.8125μs)" /
  Table 51: tREFI(base) "7.8" us for 2/4/8/16 Gb; tRFC1 "160 260 350 550" ns for 2Gb/4Gb/8Gb/16Gb; "16 internal banks (x4, x8): 4 groups of 4 banks each" / "8n-bit prefetch architecture".
- **S-BX-125** Avnet-hosted Micron DDR5 SDRAM core datasheet, https://www.avnet.com/wcm/connect/dacdfea7-999f-4ee0-b514-6f9e0bf68c6d/ddr5-sdram-core.pdf?MOD=AJPERES, 2024. Access: search snippet only (from decode-chassis lead, not re-fetched).
  Snippet: "Table 183: Refresh Granularity tRFC1 and tRFC2 ... 410 ns ... 24Gb and 32Gb".
- **S-BX-126** Samsung Newsroom, "Samsung Electronics Unveils Industry's First and Highest-Capacity 12nm-Class 32Gb DDR5 DRAM, Ideal for the AI Era", https://news.samsung.com/global/samsung-electronics-unveils-industrys-first-and-highest-capacity-12nm-class-32gb-ddr5-dram-ideal-for-the-ai-era, 2023-09-01. Access: search snippet only.
  Snippets: "industry's first 32-gigabit (Gb) DDR5 DRAM using 12 nanometer (nm)-class process technology"; twice the capacity of 16Gb in the same package size; "128GB DRAM module production without the TSV process"; power "reduced by 10%" vs 128GB modules with 16Gb DRAM; mass production by end of 2023; up to 1 TB modules.
- **S-BX-127** AnandTech, "Micron Introduces 128 GB DDR5-8000 RDIMMs with Monolithic 32 Gb Die", https://www.anandtech.com/show/21129, 2023-11. Access: search snippet only.
  Snippets: monolithic 32Gb die on 1β; "more than 45% higher bit density" and "up to 24% higher energy efficiency" vs 3DS TSV products (vendor claims); mass production of 32Gb ICs 1H 2024; module shipped 2024 (Micron release, May 2024).
- **S-BX-128** SK hynix newsroom, "SK hynix becomes the industry's first to ship 24Gb DDR5 samples", https://news.skhynix.com/sk-hynix-becomes-the-industrys-first-to-ship-24gb-ddr5-samples/, 2021-12-15. Access: search snippet only.
  Snippets: first 24Gb DDR5 samples, 1anm EUV process; "up to 33%" higher speed and "25%" lower power (vendor); enables 48 GB and 96 GB modules.
- **S-BX-129** Tom's Hardware / TechPowerUp, "SK hynix develops industry's first 1c (6th-gen 10nm-class) DDR5", https://techpowerup.com/326051/sk-hynix-develops-industrys-first-1c-10nm-class-ddr5-memory, 2024-08-29. Access: search snippet only.
  Snippets: first 16Gb DDR5 on 1c; 8 Gbps; about 11 % faster and 9 % better energy efficiency than 1b (vendor); new material in certain EUV steps; mass production 2024, volume 2025.
- **S-BX-130** Micron press release, "Micron Announces Shipment of 1γ (1-gamma) DRAM ...", via TechPowerUp https://www.techpowerup.com/333111/micron-announces-shipment-of-1g-1-gamma-dram-companys-first-euv-memory-node, 2025-02-25. Access: search snippet only.
  Snippets: "first in the industry to ship samples of its 1γ (1-gamma), sixth-generation (10nm-class) DRAM node-based DDR5"; "greater than 30% more bits-per-wafer" vs 1β; 20 % lower power; first Micron node using EUV, combined with DUV multi-patterning.
- **S-BX-131** USPTO patent US 8,644,054 (background section), https://image-ppubs.uspto.gov/dirsearch-public/print/downloadPdf/8644054. Access: search snippet only. Snippet: 25 fF/cell described as a "generally accepted" minimum design guideline (historic).

- **S-BX-132** TrendForce News (citing The Elec), "Samsung reportedly produces sub-10nm 10a DRAM working die using 4F square and VCT, targets 2028 production", https://www.trendforce.com/news/2026/04/24/news-samsung-reportedly-produces-sub-10nm-10a-dram-working-die-using-4f-square-and-vct-targets-2028-production/, 2026-04-24. Access: full text.
  Quotes: "confirmed a working die during device characterization testing" / "plans to complete development of 10a DRAM using this structure in 2026" / quality tests 2027, mass production 2028 (paraphrase) / "from 10d onward, it plans to transition to 3D DRAM" /
  IGZO channel "helps reduce leakage current in highly scaled cells and improve data retention" / 4F2 "could increase cell density by around 30–50% within the same die area" / SK hynix "reportedly planning to apply 4F square and VCT technologies at the 10b node rather than 10a".
- **S-BX-133** Bits&Chips, "The great DRAM divide: different paths to denser memory", https://bits-chips.com/article/the-great-dram-divide-different-paths-to-denser-memory/, 2026. Access: search snippet only (fetch timed out).
  Snippets: Samsung presented "a 16 Gb memory chip combining vertical channel transistors with wafer-to-wafer hybrid bonding" (ISSCC 2026); Samsung "hasn't publicly committed to any schedule"; extra process steps "may offset the density advantage"; Micron reportedly skips 4F2 for continued scaling then 3D; vertical channels bring floating-body and leakage issues.
- **S-BX-134** TrendForce News (citing Business Korea), "SK hynix's 5-layer 3D DRAM yield reportedly hits 56.1%", https://www.trendforce.com/news/2024/06/24/news-sk-hynixs-5-layer-3d-dram-yield-reportedly-hits-56-1/, 2024-06-24. Access: search snippet only.
  Snippets: VLSI 2024; "manufacturing yield of its 5-layer stacked 3D DRAM has reached 56.1%"; 3D DRAM "exhibits unstable performance characteristics"; "stacking 32 to 192 layers of memory cells is necessary for widespread use".
- **S-BX-135** R. Loo et al. (imec, Ghent Univ.), "Epitaxial growth of up to 120x {Si0.8Ge0.2/Si} bilayers in view of three dimensional dynamic random access memory applications", J. Appl. Phys. 138, 055702, summary at https://semiengineering.com/epitaxial-growth-of-up-to-120-si-sige-bilayers-in-view-of-3d-dram-applications-imec-ghent-univ/, 2025-08-07. Access: abstract only.
  Quotes: "up to 120 pairs (241 sub-layers)" / "{65 nm Si/10 nm Si0.8Ge0.2}" / "300 mm Si wafers" / "misfit dislocations are formed near the rim of the wafer".
- **S-BX-136** NEO Semiconductor 3D X-DRAM launch coverage, Tom's Hardware "3D X-DRAM Roadmap: 1Tb Die Density by 2030", https://www.tomshardware.com/news/3d-x-dram-roadmap-1tb-die-density-by-2030, and Blocks & Files https://blocksandfiles.com/2023/05/03/neo-semiconductor-3d-x-dram/, 2023-05. Access: search snippet only.
  Snippets: company estimate "128 Gb density with 230 layers" ("8 times today's DRAM density"); floating-body 1T0C cell; later NEO announcements of 1T1C and 3T0C IGZO variants (PR Newswire, no numbers seen). No silicon results seen. Company claims only.
- **S-BX-137** imec, "Capacitor-less IGZO-based DRAM cell with excellent retention, endurance and gate length scaling" ("Towards high-density 3D DRAM"), https://www.imec-int.com/en/articles/capacitor-less-igzo-based-dram-cell-excellent-retention-endurance-and-gate-length-scaling, 2021-12-11. Access: full text.
  Quotes: "a first 2T0C IGZO-based DRAM cell with >400s retention time could be demonstrated" (IEDM 2020) / IEDM 2021 ">10^3 s retention and unlimited (>10^11) endurance" (exponents garbled on page; paper title confirms) / gate length "an unprecedented 14nm, while still preserving >100s retention" /
  "IGZO-TFTs are known for their very low off-current" / BEOL processing lets the cell move "under the memory array" and stack, "providing a path towards high-density 3D DRAM" / PBTI lifetime "from about 20 days to about one year".
- **S-BX-138** imec press release (IEDM 2020), via EEJournal https://www.eejournal.com/industry_news/imec-demonstrates-capacitor-less-igzo-based-dram-cell-with-400s-retention-time/, 2020-12-15. Access: search snippet only.
  Snippet: "retention time >400s thanks to an extremely low (extracted) off-current of 3x10-19A/µm"; 45 nm gate length; 300 mm wafers. Also imec article snippet: later sidewall-leakage suppression gave ">4.5 hours" retention (year/venue not given).
- **S-BX-139** Kioxia press release, "Kioxia Develops OCTRAM Oxide-Semiconductor Channel Transistor DRAM Technology", https://www.kioxia.com/en-jp/about/news/2024/20241210-1.html, 2024-12-10 (IEDM 2024, S. Fujii et al., with Nanya Technology). Access: full text.
  Quotes: "a cylinder-shaped InGaZnO vertical transistor" / "a new type of 4F2 DRAM" / "a high ON current of over 15μA/cell (1.5 x 10-5 A/cell)" / "an ultra-low OFF current below 1aA/cell (1.0 x 10-18 A/cell)" / "expected to realize a low power DRAM".
  Additional from search snippets of the same release (Kioxia tech topic page https://kioxia.com/en-jp/rd/technology/topics/topics-77.html): "long retention over 100 second"; leakage below 1 aA "because of its large bandgap"; capacitor-first process; "fully suppresses row hammer interference, because the active region isn't shared with adjacent cells"; immunity to floating-body effect.
- **S-BX-140** P. Clarke, "IEDM: Micron to present DRAM-like non-volatile memory for AI", eeNews Europe, https://www.eenewseurope.com/en/iedm-micron-to-present-dram-like-non-volatile-memory-for-ai/, 2023-10-05. Access: full text.
  Quotes: paper title "NVDRAM: A 32Gbit Dual Layer 3D Stacked Non-Volatile Ferroelectric Memory..." / "the world's first dual-layer, high-performance, 32Gbit stackable and nonvolatile ferroelectric memory technology" / "a 5.7nm ferroelectric capacitor as the charge retention device" / "within the 1T1C architecture of a traditional DRAM" / "dual-gated polycrystalline silicon transistors" / "on a 48nm pitch" / retention surpassing "the retention performance of NAND flash memory".
- **S-BX-141** N. Ramaswamy et al. (Micron), "NVDRAM: A 32Gb Dual Layer 3D Stacked Non-volatile Ferroelectric Memory with Near-DRAM Performance for Demanding AI Workloads", IEDM 2023 paper 15.7, 2023-12. Access: abstract only (via library-catalogue search snippet).
  Snippets: "two memory layers with a 4F² architecture and 48nm pitch" fabricated above CMOS; "full package yield from -40°C to 95°C"; "10yr reliability (endurance and retention)"; LPDDR5 command protocol; "bit density of 0.45Gb/mm²", higher than the company's 1β planar DRAM.
- **S-BX-142** Blocks & Files, "Micron NVDRAM may never become a product", https://www.blocksandfiles.com/flash/2024/01/09/micron-nvdram-may-never-become-a-product/1602216, 2024-01-09; and "Ferroelectric RAM update and Micron", 2024-01-05. Access: search snippet only (site redirects to a paywall proxy).
  Snippets: endurance reported as 10^15 cycles; retention >10 years; analysts split on whether it will be commercialised.
- **S-BX-143** T. P. Morgan, "Drilling down into the Power10 chip architecture", IT Jungle, https://www.itjungle.com/2020/08/24/drilling-down-into-the-power10-chip-architecture/, 2020-08-24. Access: full text.
  Quotes: "That L3 cache is not etched with IBM's own embedded DRAM (eDRAM) technology" / with the 7 nm shrink "IBM could use faster SRAM for L3 cache and not bust the transistor budget or the thermal envelope" / "a maximum of 120 MB of L3 cache per Power10 chip" / eDRAM "was a bit larger than standard SRAM but which had much lower power draw per bit cell than SRAM" [density part contested, see Conflicts]. POWER9 14 nm GlobalFoundries.
- **S-BX-144** IBM (W. Starke), "IBM POWER10", Hot Chips 32 slides, https://hc32.hotchips.org/assets/program/conference/day1/HotChips2020_Server_Processors_IBM_Starke_POWER10_v33.pdf, 2020-08. Access: search snippet only. Snippet: roadmap lists "eDRAM L3 Cache" for POWER9 (14 nm).
- **S-BX-145** Crystalwell (Intel 128 MB eDRAM L4): AnandTech "Intel Iris Pro 5200 Graphics Review" https://anandtech.com/print/6993/intel-iris-pro-5200-graphics-review-core-i74950hq-tested (2013-06) and AnandTech Broadwell / Skylake-R pieces https://anandtech.com/show/10281 (2016); PC Watch (H. Goto) https://pc.watch.impress.co.jp/docs/column/kaigai/20140310_638791.html (2014-03). Access: search snippet only (AnandTech fetch timed out; WikiChip refused connection).
  Snippets: "a true 128MB L4$" usable by the CPU cores, not only graphics; "260mm2 + 77mm2 for GT3 and Crystalwell" (eDRAM die about 77 mm2); PC Watch: about "102.4GB/sec" class bandwidth from one eDRAM chip; used with Haswell (2013), Broadwell (2015), Skylake-R (2016).
- **S-BX-146** K. Heyman, "MRAM Getting More Attention At Smallest Nodes", Semiconductor Engineering, https://semiengineering.com/mram-getting-more-attention-at-smallest-nodes, 2023-08-10. Access: full text.
  Quotes: "this May NXP and TSMC announced the first 16nm finFET eMRAM for automotive" / "up to 1 million update cycles" / "There is no more embedded flash in advanced nodes, all the foundries have stopped developing it" / "The transition period was 22nm and 28nm, depending on the foundry" / "eFlash is reaching its limit to scale below 28nm" / write voltage "will damage the MgO tunnel barrier over time" / DRAM round trip "like 35 nanoseconds or 50 nanoseconds".
- **S-BX-147** Yole Group, "Emerging Non-Volatile Memory 2024" report page, https://www.yolegroup.com/product/report/emerging-non-volatile-memory-2024, 2024. Access: search snippet only.
  Snippets: TSMC producing eMRAM at 22 nm and eRRAM at 40/28/22 nm, entering pre-production of 16 nm FinFET eMRAM; Samsung developing 14 nm FinFET eMRAM and announced 8 nm (2026) and 5 nm (2027) eMRAM plans (Oct 2023 plan). Also search snippet (source page not pinned): TSMC 16 nm eMRAM "one million cycles with 20-year retention at 150°C" — do not use until pinned to a page.

### Flash and storage-class memory (S-BX-201..221)

- **S-BX-201** T. Mann, "GPUs could explode to multiple TB with new storage-inspired memory tech", The Register, 2026-07-30. https://assets.theregister.com/2026/07/30/202619/ (full text). Quotes: "capacities up to 256 Gb per die"; "16 in the case of Sandisk's first-gen modules"; "512 GB per 16-high module"; "read bandwidths up to 1.6 TB/s"; "push bandwidth to over 2 TB/s and eventually 3.2 TB/s"; "already hitting 2.5 TB/s per 12-high stack" (HBM4); "access latencies measured in microseconds"; "doesn't expect the modules to come at a power or price premium over HBM"; "3.12 TB of memory across two stacks of HBM and six stacks of HBF"; NAND "has a finite write endurance" (no number). Re-read 2026-12-15 (TV check §7): "the first samples should go out later this year" (i.e. late 2026); the first AI inference devices are expected "early next year".
- **S-BX-202** StorageReview, "High Bandwidth Flash gets its first open spec: 512GB stacks and up to 3.0TB/s", 2026-08-04. https://www.storagereview.com/news/high-bandwidth-flash-gets-its-first-open-spec-512gb-stacks-and-up-to-3-0tb-s (full text). Quotes: "8-high and 16-high NAND configurations"; "up to 512GB per stack"; "three performance grades spanning 0.4TB/s to 3.0TB/s"; "connected over the UCIe standard"; "Google and Tenstorrent joined the consortium during the standardization process"; workstream formed February 2026, spec via OCP ~6 months later. No latency/endurance/power given; figures vendor-stated, untested.
- **S-BX-203** B. Beeler, StorageReview, "Sandisk tapes out its first HBF memory die, targets 2027 for inference product samples", 2026-08-18. https://www.storagereview.com/news/sandisk-tapes-out-its-first-hbf-memory-die-targets-2027-for-inference-product-samples (full text). Quotes: "Sandisk has taped out the first High Bandwidth Flash memory die"; "first HBF inference product samples: coming soon, 2027"; earlier "the first HBF samples were targeted for the second half of calendar 2026"; "targets 512GB per stack, built from sixteen 256Gb die, at 1.6TB/s of read bandwidth"; "up to 8 to 16 times the capacity of HBM at a similar cost"; gen 2 "more than 2TB/s and up to 1TB per stack at 0.8 times the first generation's power"; gen 3 "past 3.2TB/s and up to 1.5TB per stack at 0.64 times the power"; simulation "landing within 2.2% of unlimited-capacity HBM" (Llama 3.1 405B); still needs "thermal and endurance qualification"; spec "released ... through the Open Compute Project" on 2026-08-03.
- **S-BX-204** Blocks & Files, "Sandisk and SK hynix working to standardize High Bandwidth Flash", 2025-08-07. https://www.blocksandfiles.com/ai-ml/2025/08/07/sandisk-and-sk-hynix-working-to-standardize-high-bandwidth-flash/1587711 (full text). Quotes: "have signed a Memorandum of Understanding (MoU)"; "targeted to offer comparable bandwidth to HBM while delivering up to 8-16x the capacity of HBM at a similar cost"; "first samples of its HBF memory in the second half of calendar 2026"; AI inference device samples "to be available in early 2027"; "The HBM3E generation provides up to 1.2 TBps bandwidth and 48 GB of capacity"; TSV-connected stacked NAND layers on a base.
- **S-BX-205** TechPowerUp, "Sandisk develops HBM killer: High-Bandwidth Flash (HBF) allows 4 TB of VRAM for AI GPUs", 2025-02-13. https://techpowerup.com/332516/... (search snippet only; fetch 403). Snippet: stack of "16 BiCS8 dies" with a logic layer, "8 to 16 times greater capacity per stack than current HBM". HotHardware (https://hothardware.com/news/sandisk-hbf-memory, search snippet only): logic layer "enables massively-parallel access to the flash memory sub-arrays"; latency "significantly higher than HBM"; NAND "wears out over time".
- **S-BX-206** Search-summary only, Samsung HBF: DigiTimes 2025-10-07 (https://www.digitimes.com/news/a20251007PD233.html) and TrendForce 2025-11-11 (https://www.trendforce.com/news/2025/11/11/news-sk-hynix-samsung-and-sandisk-bet-on-hbf-the-next-battleground-in-memory-sector/): Samsung in "early-stage concept design" of HBF, no specs or schedule. TrendForce 2026-08-05 (https://www.trendforce.com/news/2026/08/05/news-samsung-expected-to-showcase-zhbm-at-fms-2026-a-next-gen-3d-memory-architecture-with-4x-bandwidth/): Samsung to show "zHBM" at FMS 2026 (search snippet only).
- **S-BX-207** J. Izraelevitz, J. Yang, L. Zhang, et al. (UCSD NVSL), "Basic Performance Measurements of the Intel Optane DC Persistent Memory Module", arXiv:1903.05714 v3, 2019-08-09. https://arxiv.org/abs/1903.05714 (full text, PDF). Quotes: "Optane DC PMMs currently come in three capacities: 128 GB, 256 GB, and 512 GB"; "random loads take 305 ns compared to 81 ns for DRAM accesses on the same platform"; "For sequential loads, latencies are 169 ns"; "higher latency (346 ns) than DRAM" (executive summary); "For a single Optane DC PMM, its max read bandwidth is 6.6 GB/s, whereas its max write bandwidth is 2.3 GB/s"; six PMMs "bandwidth peaks at 39.4 GB/s" read, "saturation at 13.9 GB/s" write; "256 B is Optane DC's internal block size"; "DDR-T interface ... shares a mechanical and electrical interface with DDR4 but uses a different protocol that allows for variable latencies"; "a CPU socket can support a total of six Optane DC PMMs, for a maximum of 6 TB" (section 2; section 1 says "3 TB" per CPU, see Conflicts); write-to-ADR latency "94 ns for Optane DC compared to 86 ns for DRAM"; Memory mode uses DRAM as "a direct-mapped cache for the Optane DC PMM".
- **S-BX-208** C. Robinson, ServeTheHome, "Intel Optane $559M Impairment with Q2 2022 Wind Down", 2022-07-28. https://www.servethehome.com/intel-optane-559m-impairment-with-q2-2022-wind-down/ (full text). Quotes: "In the earnings release, it showed up as a $559M inventory impairment"; Optane was "Intel only and a bit strange"; "Micron left Optane for CXL memory since that allows relatively arbitrary media to be used"; "CXL's time has come". Corroborated by Intel 10-Q for quarter ended 2022-07-02 (https://www.sec.gov/Archives/edgar/data/50863/000005086322000030/intc-20220702.htm, search snippet only: wind-down initiated in Q2 2022, $559M inventory impairment in cost of sales).
- **S-BX-209** C. Sliwa, TechTarget SearchStorage, "Micron ceases 3D XPoint development to focus on CXL products", 2021-03-17. https://www.techtarget.com/searchstorage/news/252497992/Micron-ceases-3D-XPoint-development-to-focus-on-CXL-products (full text). Quotes: Micron will "immediately cease development of 3D XPoint memory"; reason "insufficient market validation"; manufacturing "not wind down until it completes industry commitments over the next several quarters"; Micron bought Intel's Lehi interest in 2019; Gartner: "puts Intel as a true single-source"; Handy: "both companies have been losing money"; market "has grown significantly more slowly than Intel and Micron had hoped". Fab sale: TechTarget 252503484 / Tom's Hardware (search snippets only, 2021-06/07): TI pays "$900 million" cash for Lehi fab; Micron impairment about "$435 million"; TI will not make 3D XPoint there.

- **S-BX-210** Optane PMem pricing, April 2019: AnandTech "Pricing of Intel's Optane DC Persistent Memory Modules Leaks: From $6.57 Per GB" (https://www.anandtech.com/show/14180) and Tom's Hardware "Intel Optane DIMM Pricing: $695 for 128GB, $2595 for 256GB, $7816 for 512GB (Update)" (https://www.tomshardware.com/news/intel-optane-dimm-pricing-performance,39007.html), 2019-04 (search snippets only; AnandTech now redirects). Snippets: 128 GB pre-order $842 ($6.57/GB) to $893 ($6.97/GB); Colfax 128 GB ~$695, 256 GB $2,595, 512 GB $8,250 (headline says $7,816); "the highest-capacity 128GB ECC DDR4 sticks are roughly $4,500 apiece"; DIMMs work "only with Intel second-generation Xeon Scalable Cascade Lake processors".
- **S-BX-211** StorageReview, "Micron 9650 NVMe SSD enters mass production as first PCIe Gen6 enterprise SSD", 2026-02-13. https://www.storagereview.com/news/micron-9650-nvme-ssd-enters-mass-production-as-first-pcie-gen6-enterprise-ssd (full text). Quotes: "up to 28,000MB/s sequential read speeds and 14,000MB/s sequential writes"; random read 5.4-5.5 million IOPS; capacities PRO 7.68-30.72 TB, MAX 6.4-25.6 TB; "Maximum of 25 W"; E1.S and E3.S; "Both models use G9 TLC NAND".
- **S-BX-212** StorageReview, "Samsung PM1763 PCIe Gen6 SSD enters mass production with 28.4 GB/s reads", 2026-07-08. https://www.storagereview.com/news/samsung-pm1763-pcie-gen6-ssd-enters-mass-production-with-28-4-gb-s-reads (full text). Quotes: "Up to 28,400 MB/s" read; "Up to 21,000 MB/s" write; "Up to 6,800,000 IOPS" random read; "Samsung 9th-generation V-NAND"; 4-16 TB class at launch. (IgorsLAB, search snippet: write 21,900 MB/s; see Conflicts.) Kioxia CM10 (StorageReview, search snippet only): first Kioxia PCIe 6.0 enterprise SSD "aimed at NVIDIA CMX KV cache"; Kioxia gives only "up to ~92% higher sequential read" vs PCIe 5.0. Tom's Hardware (search snippet): PCIe 6.0 x4 "tops out around 30.25 GB/s".
- **S-BX-213** SanDisk SN861 NVMe SSD datasheet (PCIe Gen5 x4), search snippet only (https://www.sandisk.com/en-ap/products/ssd/enterprise-ssd/sandisk-sn861-nvme-ssd.sku=0TS2572): "Read Latency (µS) 70 ... Average random latency at 4KiB, QD=1" (projected). Seagate Nytro 5550 datasheet (search snippet only, https://www.seagate.com/content/dam/seagate/migrated-assets/www-content/datasheets/pdfs/nytro-5550-5350-ssd-DS2099-1-2204US-en_US.pdf): "Average Read Latency (μs), 4KB QD1 75". PCIe 5.0 sequential read reference: S-BX-204 ("SK hynix PCIe Gen 5 SSD can provide up to 14 GBps sequential read bandwidth").
- **S-BX-214** TrendForce, "Memory Spot Price Update: 512Gb TLC NAND wafer spot prices tumble 20.46% amid inventory sell-offs", 2026-12-09. https://www.trendforce.com/news/2026/12/09/insights-memory-spot-price-update-512gb-tlc-nand-wafer-spot-prices-tumble-20-46-amid-inventory-sell-offs/ (full text). Quotes: 512Gb TLC wafer "average quotations arriving at US$10.069" (Dec 7); DDR4 1Gx8 3200 chip spot "from US$41.57 last week (Dec. 2) to US$40.80 this week (Dec. 8)"; DDR5 spot "experienced minor corrections" (no number).
- **S-BX-215** TrendForce, "Memory Spot Price Update: NAND spot-contract price gap exceeds 20% amid weak demand", 2026-11-18. https://www.trendforce.com/news/2026-11-18/insights-memory-spot-price-update-nand-spot-contract-price-gap-exceeds-20-amid-weak-demand/ (full text). Quotes: 512Gb TLC wafer "US$14.238" (Nov 9); gap "between spot and contract prices to over 20%". Earlier 2025 normal (decode-chassis lead, TrendForce 2025-03-12, full text there): "Spot prices of 512Gb TLC wafers ... arriving at US$2.500" (lead, not re-fetched). DDR5 16Gb spot ~$56-58/chip Dec 2026 (DRAMeXchange 2026-12-04 via decode-chassis lead: session average 57.833; DDRWatcher $56.17 Dec 9, search snippet only).
- **S-BX-216** NVIDIA Technical Blog, "Introducing NVIDIA BlueField-4-powered Inference Context Memory Storage Platform for the next frontier of AI", 2026-03-16 (page date as fetched; platform first announced at CES, January 2026 per NVIDIA newsroom, search snippet). https://developer.nvidia.com/blog/introducing-nvidia-bluefield-4-powered-inference-context-memory-storage-platform-for-the-next-frontier-of-ai (full text). Quotes/content: G1 GPU HBM "hot, latency-critical KV used in active generation"; G2 system RAM; G3 local SSDs; G3.5 CMX, Ethernet-attached flash tier "optimized specifically for KV cache"; G4 shared storage, millisecond-level; "up to 5x higher sustained tokens per second"; "up to 5x more power efficient than general-purpose storage"; "petabytes of shared capacity per GPU pod"; KV is "transient and recomputable" so durability overhead adds cost.
- **S-BX-217** NVIDIA Dynamo docs, "KVBM Design" v1.3.0. https://docs.nvidia.com/dynamo/v1.3.0/design-docs/component-design/kvbm-design (full text). Quotes: G1 "GPU-resident KV block pool"; G2 "CPU pinned-memory KV block pool"; G3 "Local SSD NVMe-backed KV block pool"; G4 "Remote or cloud-backed KV block storage"; GDS used "when available" for Disk→Device reads; host block "onboarded" into GPU memory before use. No performance numbers.
- **S-BX-218** DeepSeek 3FS README. https://github.com/deepseek-ai/3FS (full text). Quotes: "180 storage nodes, each equipped with 2×200Gbps InfiniBand NICs and sixteen 14TiB NVMe SSDs"; "aggregate read throughput reached approximately 6.6 TiB/s with background traffic from training jobs"; KVCache "peak throughput reaching up to 40 GiB/s"; "a cost-effective alternative to DRAM-based caching, offering high throughput and significantly larger capacity".
- **S-BX-219** Kioxia news, XL-FLASH gen 3 prototype, 2026-11-25. https://www.kioxia.com/en-jp/business/news/2026/20261125-1.html (full text). Quotes: "an average read latency of 3 microseconds—less than one-tenth of BiCS FLASH generation 8 TLC products"; "higher write endurance than typical NAND flash memory" (no number); "approximately 70% higher bit density than XL-FLASH generation 2"; "Samples for functional evaluation are scheduled to ship to select customers in March 2027"; "a new memory tier that bridges the gap in performance, capacity and cost between storage and DRAM"; CXL memory expansion listed as application.
- **S-BX-220** Kioxia XL-FLASH product page. https://kioxia.com/en-jp/business/memory/xlflash.html (full text). Quotes: "a read latency of less than 5 microseconds"; "128 gigabit (Gb) die for SLC / 256 gigabit (Gb) die for MLC"; "16-plane architecture"; "a 4kB page size".
- **S-BX-221** Samsung Z-NAND: AnandTech, "The Samsung 983 ZET (Z-NAND) SSD Review: What Is Z-NAND?", 2019-02 (https://www.anandtech.com/show/13951/the-samsung-983-zet-znand-ssd-review/2, search snippet only): Z-NAND tR 3 µs vs 45-60 µs TLC; 2 KB / 4 KB pages; 64 Gb 48-layer SLC die. Tom's Hardware SZ985 (https://www.tomshardware.com/uk/news/samsung-z-nand-sz985-intel-optane,35956.html, search snippet only): random read latency 12-20 µs vs 10 µs Optane SSD. ISSCC 2018 (dblp https://dblp.org/rec/conf/isscc/CheongYWHKLCKKY18.html, abstract only, from decode-chassis lead): "15us ultra-low-latency SSD using high-speed 3D NAND flash with 3us read time". Tom's Hardware 2025-08 (search snippet only): revived Z-NAND targets "up to 15x" performance of conventional NAND, GPU-initiated direct storage (GIDS).

### On-chip SRAM (S-BX-230..251)

- **S-BX-230** Groq, "GroqChip Processor Product Brief v1.7", 2024-08 (https://groq.com/wp-content/uploads/2024/08/GroqChip™-Processor-Product-Brief-v1.7.pdf; search snippet only, direct fetch returned 404). Snippet: "Process Node 14nm"; "Memory 230 MB SRAM per chip Up to 80 TB/s on-die memory bandwidth"; up to 750 TOPS INT8 / 188 TFLOPS FP16 at 900 MHz; 16 RealScale chip-to-chip links. Groq architecture page (https://groq.com/architecture, search snippet only): on-chip SRAM bandwidth "upwards of 80 terabytes/second, while GPU off-chip HBM clocks in at about eight terabytes/second". Wikipedia "Groq" (https://en.wikipedia.org/wiki/Groq, full text; page flagged as possibly LLM-written) citing Abts et al. ISCA 2022: "25×29 mm 14nm chip operating at a nominal clock frequency of 900 MHz"; LPU v2 "will be manufactured on Samsung's 4nm process node" (2023-08). Foundry of gen-1 (GlobalFoundries) found only in a LinkedIn post (search snippet): treat as unverified.
- **S-BX-231** The Next Platform, "Groq says it can deploy 1 million AI inference chips in two years", 2023-11-27 (https://www.nextplatform.com/2023/11/27/groq-says-it-can-deploy-1-million-ai-inference-chips-in-two-years/, search snippet only). Snippet: Groq "linked together 576 of its GroqChips and ran inference against the LLaMA 2 model ... 70 billion parameters"; "576 GroqChips in nine racks"; demo "above 300 tokens per second". SemiAnalysis "Groq inference tokenomics" (https://newsletter.semianalysis.com/p/groq-inference-tokenomics-speed-but, search snippet only): Mixtral on "8 racks of 9 servers each with 8 chips per server ... 576 chips".
- **S-BX-232** TechCrunch, "Nvidia acquires AI chip challenger Groq for $20B, report says", 2025-12-24. https://techcrunch.com/2025/12/24/nvidia-acquires-ai-chip-challenger-groq-for-20b-report-says/ (full text). Quotes: "Nvidia has struck a non-exclusive licensing agreement with AI chip competitor Groq"; "CNBC reported that Nvidia is acquiring assets from Groq for $20 billion"; Nvidia: "this is not an acquisition of the company"; "Nvidia will hire Groq founder Jonathan Ross, president Sunny Madra, and other employees". (Wikipedia S-BX-230: Groq "would continue to operate as an independent company"; May 2026 Groq "raising $650 million" for its inference cloud.)
- **S-BX-233** L. James, Tom's Hardware, "Nvidia's $20 billion Groq deal produces its first chip", 2026-03-19. https://www.tomshardware.com/tech-industry/semiconductors/nvidias-20-billion-groq-deal-produces-its-first-chip (full text). Content: Groq 3 LPU (LP30), 512 MB SRAM per die, 150 TB/s; Rubin GPU 288 GB HBM4 at 22 TB/s; LPX rack 256 LPUs, 128 GB SRAM, 40 PB/s; Samsung 4 nm; decode-phase co-processor with Rubin GPUs doing prefill, split by Dynamo; ship Q3 2026; deal "struck on Christmas Eve 2025"; Rasgon: "the fiction of competition alive"; NVIDIA claim 35x throughput per MW vs Blackwell NVL72 for trillion-parameter models, $45 per million tokens target.
- **S-BX-234** NVIDIA, "NVIDIA Groq 3 LPX" product page (https://nvidia.com/en-us/data-center/lpx, full text, accessed 2026-12-15). Quotes: "Each LPU accelerator delivers 500 megabytes (MB) of SRAM"; "150 terabytes per second (TB/s) of SRAM bandwidth"; "2.5 TB/s scale-up bandwidth"; "Each LPX rack features 256 interconnected LPU accelerators"; "LPX delivers 128 GB of SRAM"; "40 petabytes per second (PB/s) of SRAM bandwidth per rack"; "640 TB/s of scale-up bandwidth across the LPX rack"; "Rubin GPUs and LPUs boost decode by jointly computing every layer of the AI model for every output token". Re-read 2026-12-15 (TV check §8): "In one LPX rack, 256 LPU chips come together"; 256 × 500 MB = 128 GB, consistent.
- **S-BX-235** NVIDIA newsroom, "NVIDIA Groq 3 LPX Now in Full Production With World-Class Speed for Agentic AI", 2026-08-24. https://nvidianews.nvidia.com/news/nvidia-groq-3-lpx-now-in-full-production-with-world-class-speed-for-agentic-ai (full text). Quotes: "is now in full production"; "purpose-built to extend Vera Rubin's interactivity"; Gemma 4 31B at 100k context "delivered a record 3,400 output tokens per second" (Artificial Analysis); Nebius "the first AI cloud to adopt".
- **S-BX-236** Cerebras press release, "Cerebras announces third generation wafer scale engine", 2024-03-13. https://www.cerebras.ai/press-release/cerebras-announces-third-generation-wafer-scale-engine (full text). Quotes: "4 trillion transistors"; "900,000 AI optimized compute cores"; "125 petaflops of peak AI performance"; "44GB on-chip SRAM"; "5nm TSMC process"; "External memory: 1.5TB, 12TB, or 1.2PB"; "Trains AI models up to 24 trillion parameters".
- **S-BX-237** ComputerBase, "Cerebras CS-3 mit WSE-3 ...", 2024-03-13. https://www.computerbase.de/2024-03/cerebras-cs-3-mit-wse-3-ai-beschleuniger-in-wafergroesse-hat-4-billionen-transistoren/ (full text). Quotes: "Die WSE-3 ist 46.225 mm² groß"; "44 GB SRAM ... mit einer Bandbreite von 21 Petabyte/s"; "in TSMC N5 gefertigte". ServeTheHome 2024-03-13 (https://www.servethehome.com/cerebras-wse-3-ai-chip-launched-56x-larger-than-nvidia-h100-vertiv-supermicro-hpe-qualcomm/, full text): "46225mm2 of silicon in TSMC 5nm". The Register (search snippet) gives 21.6 PB/s; see Conflicts.
- **S-BX-238** J. Wang, Cerebras blog, "Introducing Cerebras Inference: AI at Instant Speed", 2024-08-27. https://www.cerebras.ai/blog/introducing-cerebras-inference-ai-at-instant-speed (full text). Quotes: "21 petabytes/s of aggregate memory bandwidth"; "44GB of SRAM on a single chip"; models split at layer boundaries, 70B fits on "as few as four systems"; "the original 16-bit weights released by Meta"; H100 "3.3 TB/s"; "7,000x that of an H100"; "450 tokens per second" for Llama 3.1 70B. Cerebras weight streaming (training): blog https://cerebras.ai/blog/linear-scaling-made-possible-with-weight-streaming and arXiv 2409.00287 (search snippets only): weights "stored in MemoryX and streamed onto the CS-2 systems" one layer at a time; MemoryX "DRAM and flash memory"; "up to 2.4 Petabytes", up to 120 trillion parameters (2021 CS-2 launch).
- **S-BX-239** d-Matrix Corsair, Hot Chips 2025 (slides https://hc2025.hotchips.org/assets/program/conference/day2/24_dMatrix_Bhoja_final.pdf; ServeTheHome https://www.servethehome.com/d-matrix-corsair-in-memory-computing-for-ai-inference-at-hot-chips-2025/; The Register 2025-09-08 https://theregister.com/2025/09/08/dmatrix_jetstream_nic) — search snippets only. Snippets: PCIe card with "2GB of SRAM performance memory" at ~150 TB/s and "up to 256GB" LPDDR5(X) "capacity memory" at 400 GB/s; 2400 TFLOPS MXINT8. Tom's Hardware (Hot Chips 2026, search snippet): successor "Raptor" stacks accelerator on custom DRAM, "100 TB/s per card".
- **S-BX-240** Chips and Cheese, "AMD's 9800X3D: 2nd generation V-Cache", 2024-11-06. https://chipsandcheese.com/p/amds-9800x3d-2nd-generation-v-cache (full text). Quotes: AMD "has moved the SRAM die down beneath the compute CCD"; "64MB of SRAM"; V-Cache "adds the same 4 cycles of latency to a L3 hit"; "AMD has gotten rid of the two support silicon dies"; SRAM die carries "additional power distribution under the CPU cores"; "the 9800X3D has nearly the same bandwidth as the 9950X".
- **S-BX-241** AMD ISSCC 2022 paper 26.4, "3D V-Cache: The Implementation of a Hybrid-Bonded 64MB Stacked Cache for a 7nm x86-64 CPU" (slides mirror https://www.slideshare.net/slideshow/3d-vcache/251610597, search snippet only): TSMC SoIC hybrid bonding, copper bond pads, "9 µm" minimum TSV pitch, 32 B/cycle per core, "over 2 TB/s", "+4 cycles". Tom's Hardware "AMD Shares New Second-Gen 3D V-Cache Chiplet Details, up to 2.5 TB/s" (https://www.tomshardware.com/news/amd-shares-new-second-gen-3d-v-cache-chiplet-details-up-to-25-tbs; headline full text, body not retrieved): "up to 2.5 TB/s" (2nd gen, 7950X3D era, 2023). AnandTech 2021-06 headline (https://www.anandtech.com/show/16725, search snippet): "AMD Demonstrates Stacked 3D V-Cache Technology: 192 MB at 2 TB/sec".

- **S-BX-242** Wikipedia, "Epyc" (https://en.wikipedia.org/wiki/Epyc, full text, first 100k chars). Quotes: Milan-X "launched on March 21, 2022", 768 MB L3 (text; table shows 800 MB for 7773X, likely L3+L2); Genoa-X "up to 1152 MB of L3 cache", EPYC 9684X launched 2023-06-13. Secondary source; AMD product pages timed out.
- **S-BX-243** ISSCC 2025 paper 29.1 (TSMC; Masina et al.), "A 38.1Mb/mm2 SRAM in a 2nm-CMOS-Nanosheet Technology for High-Density and Energy-Efficient Compute", via ISSCC knowledge base https://isscc-kb.pages.dev/papers/isscc2025-291.html (abstract only, truncated). Quote: title density "38.1Mb/mm2"; "Design-technology co-optimization (DTCO) becomes essential to achieving further area scaling at the chip level". Re-fetched 2026-12-15 (TV check §8), abstract only: "A 38.1Mb/mm2 SRAM in a 2nm-CMOS-Nanosheet Technology…"; whether 38.1 Mb/mm² is a bitcell or a macro figure is not stated.
- **S-BX-244** ISSCC 2025 paper (Intel; Dave et al.), "A 0.021μm2 High-Density SRAM in Intel-18A-RibbonFET Technology with PowerVia-Backside Power Delivery", https://isscc-kb.pages.dev/papers/isscc2025-292.html (abstract only). Quote: bitcell "0.021μm2". Also ISSCC 2025 "A 38Mb/mm2 380/540mV Dual-Rail SRAM in 3nm-FinFET Technology" (Pilo, Barth et al.; affiliation not shown) https://isscc-kb.pages.dev/papers/isscc2025-294.html (title only); and ISSCC 2026 "A 350mV Single-Rail SRAM Using a Custom-Logic-Bitcell in 2nm-CMOS-Nanosheet Technology" at 21.04 Mb/mm2 (https://isscc-kb.pages.dev/categories/memory.html, title only).
- **S-BX-245** Wikipedia, "3 nm process" (https://en.wikipedia.org/wiki/3_nm_process, full text). Quote: "SRAM cell area is 0.0199 μm2 for N3 and 0.021 μm2 for N3E (same as in N5)"; Intel 3: 0.024 µm². Cites Scotten Jones, SemiWiki "IEDM 2022 – TSMC 3nm" (2023-02-01) and WikiChip Fuse "IEDM 2022: Did We Just Witness The Death Of SRAM?" (2022-12-14) — both not fetchable (403 / connection refused). Wikipedia "2 nm process" (https://en.wikipedia.org/wiki/2_nm_process, full text): SRAM bit-cell TSMC N2 "0.0175" µm² (cited to TechInsights IEDM 2024 and Tom's Hardware 2024-10-31 "SRAM scaling isn't dead after all — TSMC's 2nm process tech claims major improvements"), Intel 18A 0.021, Samsung SF2 0.02.
- **S-BX-246** D. James, TechInsights blog, "TSMC Reveals 3nm Process Details" (https://www.techinsights.com/blog/tsmc-reveals-3nm-process-details, public summary, full article paywalled; date not shown). Quotes: "SRAM cells are no smaller in N3E than in N5"; "N3 reduces CPP by 6nm compared with N5"; FinFET "a ceiling has been reached"; DTCO such as FinFlex recovers density "not for SRAM".
- **S-BX-247** S. Han, X. Liu, H. Mao, J. Pu, A. Pedram, M. Horowitz, W. Dally, "EIE: Efficient Inference Engine on Compressed Deep Neural Network", ISCA 2016, arXiv:1602.01528 (full text, PDF). Table I (45 nm, from Horowitz ISSCC 2014): "32 bit int ADD 0.1 pJ"; "32 bit float MULT 3.7"; "32 bit 32KB SRAM 5 [pJ]"; "32 bit DRAM 640 [pJ]"; text: "The energy cost per fetch ranges from 5pJ for 32b coefficients in on-chip SRAM to 640pJ for 32b coefficients in off-chip LPDDR2 DRAM"; table caption fragment "... ARITHMETIC AND 128 X MORE THAN SRAM".
- **S-BX-248** V. Sze, Y.-H. Chen, T.-J. Yang, J. Emer, "Efficient Processing of Deep Neural Networks: A Tutorial and Survey", Proc. IEEE 2017, arXiv:1703.09039 (full text, PDF). Fig. 22 "Memory hierarchy and data movement energy" (from Eyeriss, 65 nm): normalized energy per access relative to a MAC: RF (0.5-1.0 kB) "1×", PE-to-PE "2×", "100 – 500 kB Buffer ... 6×", "DRAM ... 200×"; text: DRAM "consumes two orders of magnitude higher energy per access than a small on-chip memory of a few kilobytes".
- **S-BX-249** CSET via TechSpot, "Analysts believe that a single TSMC 5nm wafer costs $17,000", 2020-09-20. https://cset.georgetown.edu/article/analysts-believe-that-a-single-tsmc-5nm-wafer-costs-17000/ (full text). Quotes: "a single 300 mm wafer built on the 5nm node costs approximately $16,988"; 7 nm "$9,346".
- **S-BX-250** Silicon Analysts, "How Much Does a TSMC 3nm Chip Cost to Make?", updated 2026-08. https://siliconanalysts.com/guide/tsmc-3nm-cost (full text). Quotes: N3 "driving wafer costs to approximately $20,000 on average"; price range N3 "$17,000 – $22,000", N5 "$16,000 – $21,300"; "Sources: TrendForce, Morgan Stanley, CSET. Prices reflect high-volume contracts." (Page is internally inconsistent: table ~8% over N5, FAQ "only ~5% higher".)
- **S-BX-252** Seagate, "Nytro 5550/5350" (Nytro 5050 series) data sheet, DS2099.1-2204US (© 2022), https://www.seagate.com/content/dam/seagate/migrated-assets/www-content/datasheets/pdfs/nytro-5550-5350-ssd-DS2099-1-2204US-en_US.pdf, accessed 2026-12-16. Access: full text (TV check 2026-12-16 §6; previously a snippet under S-BX-213). Quotes: "Average Read Latency (μs), 4KB QD1 75", the same for every model listed (Nytro 5550H/5550M/5350, "PCIe® Gen4 ×4 NVMe"); "Average Write Latency (μs), 4KB QD1 12". Ratio [model]: 75 µs ÷ 0.114 µs (local DDR5 load, S-BX-02) ≈ 660×.
- **S-BX-253** TechInsights, "Samsung K4K6E165YE D1b 16Gb LPDDR5X Process Analysis", public summary page, https://techinsights.com/ja/node/59204 (no date shown), accessed 2026-12-16. Access: public summary (the full report needs registration; the quoted sentences are on the public page; TV check 2026-12-16 §4). Quotes: "The K3KL5L50EM-BGCZ package features eight D1b 16 Gb LPDDR5X dies with 446.67 Mb/mm2 bit density."; "The K4K6E165YE die was manufactured by D1b nm generation with high-k metal gate (HKMG) for periphery transistors." 16,384 Mb ÷ 446.67 = 36.7 mm² implied die area [model], consistent with the S-BX-251 lead (37.98 mm²). An LPDDR5X die, not DDR5; whether "bit density" is whole-die is not stated, though it matches a whole-die figure. [analyst estimate]
- **S-BX-254** TechInsights (J. Choe), "Industry-leading DDR5 Technology: Micron vs. Samsung vs. SK Hynix", https://www.techinsights.com/blog/industry-leading-ddr5-technology (no date shown; images dated 2022-03), accessed 2026-12-16. Access: full text (TV check 2026-12-16 §4). Table 1, "Bit Density (Die)", 16 Gb DDR5 dies: "0.241 Gb/mm2" (Micron D1z), "0.217 Gb/mm2" (Samsung D1y), "0.213 Gb/mm2" (SK Hynix D1y). For scale only (older nodes). [analyst estimate]
- **S-BX-251** (lead, not re-fetched; FMS slides returned 403 on 2026-12-15, TV check §8, so 431 Mb/mm² is not shown; the screen uses S-HBM-18's 0.296 Gb/mm² instead; decode-chassis tech_envelope.yaml) DRAM density: TechInsights J. Choe, FMS 2025 DRAM-304 slides (https://files.futurememorystorage.com/proceedings/2025/20250807_DRAM-304-1_Jeongdong-Choe_Short-version.pdf#page=7), "Die size 37.98 mm²" for a 16 Gb 1b DRAM die (full text per lead) → 0.431 Gb/mm² = 431 Mb/mm² [estimate]. DRAM wafer cost ~$8.7k [estimate in lead: industry revenue × (1 − gross margin) × ~24 Tb/wafer]; DDR5 16 Gb spot session average $57.833/chip on 2026-12-04 (DRAMeXchange, full text per lead).

## Facts by type

### CXL Type-3 memory (memory expanders, pools)

Standard: CXL Consortium specifications (not JEDEC). The DRAM behind the controller is ordinary JEDEC DDR4/DDR5
(JESD79-4/-5); the E3.S module follows the SNIA EDSFF form factor (SFF-TA-1008, not re-read here).

| Item | Value | Tag | Src |
|---|---|---|---|
| CXL 1.0 | March 2019; three protocols CXL.io (PCIe-based), CXL.cache, CXL.mem, multiplexed on the PCIe PHY | vendor spec (CXL Consortium) | S-BX-05 |
| CXL 2.0 | Nov 2020; PCIe 5.0 (32 GT/s NRZ); single-level switching, memory pooling, persistent memory, security | vendor spec (CXL Consortium) | S-BX-05 |
| CXL 3.0 | Aug 2022; PCIe 6.0, 64 GT/s PAM4, 256 B flits, lightweight FEC + strong CRC, "no additional latency"; latency-optimised flit saves 2–5 ns; memory sharing (hardware-coherent across hosts), multi-level switching, fabrics | vendor spec | S-BX-05 |
| CXL 3.2 | Dec 2024 (device management, security/TSP) | press (search snippet) | S-BX-27 |
| CXL 4.0 | Nov 2025; PCIe 7.0, 128 GT/s PAM4, bundled ports, native x2, up to four retimers | vendor spec | S-BX-06 |
| Raw link bandwidth per direction | x8 Gen5: 32 GB/s; x16 Gen5: 64 GB/s; x16 Gen6: 128 GB/s; x16 Gen7/CXL 4.0: 256 GB/s (lanes × GT/s ÷ 8, before flit/CRC/FEC overhead) | estimate (arithmetic; CXL 3.0 paper states 256 GB/s aggregate both directions for x16 Gen6) | S-BX-05, S-BX-06 |
| Measured read bandwidth, x16 Gen5, 2 × DDR5 channels | 52 GB/s (81% of 64 GB/s raw) | paper | S-BX-02 |
| Measured read bandwidth, x8 Gen5, 1–2 channels | 18–24 GB/s; peak with read/write mix 21–32 GB/s | paper | S-BX-02 |
| Vendor bandwidth, x8 E3.S module, 2:1 R:W | 36 GB/s (exceeds 32 GB/s one-way raw because the link is full duplex) | vendor spec | S-BX-09, S-BX-10 |
| Vendor bandwidth, CXL 3.2 PCIe 6 E3.S module | up to 72 GB/s | vendor spec | S-BX-11 |
| Idle load-to-use latency, local DDR5 (Xeon SPR/EMR) | 111–117 ns | paper | S-BX-02 |
| Idle latency, direct-attached CXL ASIC expanders | 214 ns (DDR4), 239 ns (DDR5, x16), 271 ns (DDR5, x8); FPGA 394 ns | paper | S-BX-02 |
| → added latency vs socket-local DDR5 | ~+100 to +157 ns for ASICs (214−114, 239−117, 271−114) | estimate (arithmetic on S-BX-02 Table 1) | S-BX-02 |
| Remote-socket DDR5 (one NUMA hop) | 191–212 ns | paper | S-BX-02 |
| Expected ASIC overhead (Intel/Microsoft, 2022) | +70 ns (25 ns round-trip port, rest controller); +70–90 ns for 8–16-socket pools; >180 ns rack-scale | paper | S-BX-01 |
| Meta's working figure | CXL ~170–250 ns vs local ~100 ns, remote socket ~180 ns | paper | S-BX-03 |
| Loaded/tail | CXL latency spikes ~350 ns → ~1.2 µs near saturation on two devices; ≥60 ns rise at 50–86% utilisation (local DRAM stable to 90–95%); p99.9−p50 75 ns on best device vs 45 ns local | paper | S-BX-02 |
| Switched pool | ~600 ns (CXL + switch, Melody Fig. 1); ~750 ns per 64 B in Alibaba's XConn pool (prior notes) | paper | S-BX-02, S-BX-16 |
| E3.S 2T module capacity | 96, 128, 256 GB | vendor spec | S-BX-09..11 |
| E3.S module power | 27 W / 31 W typical (128/256 GB, x8 Gen5) | vendor spec | S-BX-09 |
| Add-in card controller | 4 × DDR4/DDR5 channels, up to 3 DIMMs per channel (12 DDR4 DIMMs); 4 TB; dual-host | vendor spec | S-BX-12 |
| Controller with cores (near-memory compute) | 16 Arm Neoverse V2 cores, 4 DDR5-6400 channels, 200 GB/s memory bandwidth, 5 nm | vendor spec | S-BX-12 |
| Controller capacity (Astera Leo, CXL 2.0) | up to 2 TB per controller; >1.5× server memory | vendor spec (press release) | S-BX-07 |
| Stranded memory at Azure | 6% at 75% cores scheduled; >10% at ~85%; up to 25% at p95, outliers 30% | paper | S-BX-01 |
| Untouched VM memory, Azure median | 50% | paper | S-BX-01 |
| Cold memory, Meta | 55–80% of allocated memory idle in any 2-minute interval | paper | S-BX-03 |
| DRAM share of server cost | "can be 50%" (Azure) | paper | S-BX-01 |
| Pooling saving | 7% DRAM cost at 1–5% performance (Pond, 16-socket pool); 9–10% less DRAM → 4–5% server cost (first-gen estimate) | paper / analyst | S-BX-01, S-BX-08 |
| Workload sensitivity | with +64 ns / +140 ns emulated, 43% / 37% of 158 workloads within 5% of local | paper | S-BX-01 |
| Tiering | TPP in Linux v5.18; within 1% of all-local when 20% of memory is local (Meta workloads) | paper | S-BX-03 |
| Hardware tiering | Intel Xeon 6 Flat Memory Mode, cache-line granularity; Azure: half the DRAM replaced by CXL memory, performance within ~4% (vendor-run test) | vendor spec | S-BX-13 |
| Deployment status | Azure M-series private preview Nov 2025 (first public cloud CXL); Mv4 with CXL (Xeon 6, up to 8 TB, 304 vCPUs) private preview at Ignite, Nov 2026; no GA as of 2026-12-13 | vendor spec | S-BX-13, S-BX-14, S-BX-07 |
| Vendor modules | Micron CZ120 sampling Aug 2023; SK hynix 96 GB validated Apr 2025, 128 GB (32 Gb 1b DDR5) in validation; Samsung CMM-D MD220 (CXL 2.0) and MD310 (CXL 3.2, PCIe 6) listed; Samsung targets CXL 3.2 mass production 2026 | vendor spec / press | S-BX-09..11, S-BX-26 |
| Pins | DDR channel >160 CPU pins (data + ECC) for 38.4 GB/s (DDR5-4800, shared R/W); PCIe lane 4 pins; ≈4× bandwidth per pin | paper | S-BX-17 |
| Serial PHY energy | 5–6 pJ/bit target at 32 Gb/s (1 TX + 1 RX + PLL), IBM POWER10 OMI/OpenCAPI PHY; PCIe 5.0 ~0.2 W per lane | vendor spec / paper | S-BX-21, S-BX-17 |

### OMI (Open Memory Interface) and DDIMMs: serial-memory precedent

| Item | Value | Tag | Src |
|---|---|---|---|
| POWER10 memory | 16 × x8 OMI at up to 32 GT/s ("1 TB/s" raw, both directions); 410 GB/s peak DDR4 bandwidth via Microchip DDR4 buffer | vendor spec | S-BX-20 |
| Latency adder | "< 10 ns" vs DDR direct attach (POWER10); "6 to 8 nanoseconds" (Power11, IBM via STH) | vendor spec / press | S-BX-20, S-BX-23 |
| Bandwidth density | "6x bandwidth / mm2 compared to DDR4"; Microchip: "four times the memory channels ... within the same package footprint" | vendor spec | S-BX-20, S-BX-22 |
| PHY | 32 Gb/s NRZ differential, 5–6 pJ/bit (TX+RX+PLL), 17 UI each way through the PHY (~0.53 ns) | vendor spec | S-BX-21 |
| Buffer | Microchip SMC 1000 8x25G: x8 OMI at 25.6 Gb/s → one 72-bit DDR4-3200 channel; single chip replaces LRDIMM RCD + data buffers; 17 × 17 mm | vendor spec | S-BX-22 |
| DDIMM | 84-pin differential DIMM; 16–128 GB (1U), >256 GB (2U) | vendor spec | S-BX-22 |
| Power11 (2025) | DDR5 OMI D-DIMMs ("Odyssey"), up to 32 DDR5 ports per chip; DDR4 D-DIMMs from Power10 still plug in | press | S-BX-23, S-BX-24 |
| Standard | OpenCAPI/OMI assets moved to the CXL Consortium (letter of intent Aug 2022) | press (snippet) | S-BX-25 |

### Processing-in-memory

#### A1. Samsung HBM-PIM (Aquabolt-XL; ISSCC 2021 "FIMDRAM")
| Fact | Value | Tag | Source |
|---|---|---|---|
| Process | 20 nm DRAM | paper (abstract) | S-BX-109, S-BX-110 |
| Stack | 6 GB: 4 PIM dies of 4 Gb + 4 standard dies of 8 Gb (8-high HBM2) | press (restating ISSCC) | S-BX-108, S-BX-107, S-BX-117 |
| PIM die capacity vs standard | 4 Gb vs 8 Gb (half) | press | S-BX-108 |
| Stack capacity cost | 6 GB vs 8 GB for an all-standard 8-high 8 Gb stack = 25 % fewer bits | estimate (arithmetic from S-BX-108) | S-BX-108 |
| Processing units | 32 PCUs per PIM die, placed between even/odd bank pairs | press | S-BX-108 (count), S-BX-117 (placement) |
| PCU | 16-wide FP16 SIMD; "only nine instructions" | paper abstract / press | S-BX-109, S-BX-107 |
| PCU clock | 300 MHz | press | S-BX-108 |
| Peak compute | 1.2 TFLOPS per 6 GB device (title); check 32 x 16 lanes x 2 FLOP x 0.3 GHz = 307 GFLOPS per PIM die x 4 = 1.23 TFLOPS | paper title + estimate (arithmetic) | S-BX-109 |
| Internal vs external bandwidth | "Internal memory BW x4" | vendor spec | S-BX-101 |
| Die area for PIM units | about 27 % of DRAM die | paper (Duplex, citing ISSCC) | S-BX-113 |
| Extra DRAM energy from PIM | +5.4 % chip energy | press (Samsung via Spectrum) | S-BX-107 |
| Launch claims (Feb 2021) | ">2x" system performance, ">70 %" lower energy vs HBM2 | vendor claim via press | S-BX-108 |
| Xilinx Alveo (Virtex UltraScale+) customer test, RNN-T | ~2.5x performance; system power -62 % | vendor claim via press | S-BX-107 |
| ISCA 2021 system results | kernels 11.2x, applications 3.5x; energy per bit transferred 3.5x lower; system energy efficiency 3.2x | paper (abstract) | S-BX-110 |
| AMD MI100-PIM cluster | 96 MI100 with HBM-PIM; per GPU 24 GB (4 stacks), PIM 4.9 TFLOPS vs GPU 184.6 TFLOPS FP16; cluster 2.25 TB, 471.9 PIM TFLOPS | vendor spec (Hot Chips) | S-BX-101 |
| GPT-J 6B on one MI100-PIM | ~2x energy efficiency (2.24x shown), >2x speed (2.16x/2.33x shown) | vendor claim | S-BX-101 |
| Controller compatibility | works with JEDEC-standard HBM2 controllers; drop-in | vendor claim via press | S-BX-107, S-BX-109 |
| Note | PIM compute 4.9 TFLOPS is 2.7 % of the host GPU's 184.6 TFLOPS: PIM is a GEMV/bandwidth engine, not a FLOPS engine | estimate (arithmetic) | S-BX-101 |

#### A2. SK hynix GDDR6-AiM and AiMX
| Fact | Value | Tag | Source |
|---|---|---|---|
| Device | 1y-nm, 1.25 V, 8 Gb, 16 Gb/s/pin GDDR6-based AiM (ISSCC 2022) | paper title | S-BX-106 |
| Per-die external bandwidth | 32 GB/s | vendor spec | S-BX-106 |
| Per-die internal bandwidth | 512 GB/s ("peak during burst operations") = 16x external | vendor spec | S-BX-106 |
| Per-die compute | 512 GFLOPS BF16 at 1 GHz (HC2024 table); ISSCC title says "1TFLOPS" | vendor spec / paper title | S-BX-106 (see Conflicts) |
| Die area for PIM units | 20-25 % of die | paper (Duplex, citing ISSCC) | S-BX-113 |
| AiMX card (2023) | 2 Xilinx VU9P FPGAs x 16 AiM packages, 16 GB, 170 GB/s at 2.67 Gb/s (1/6 of GDDR6 16 Gb/s), PCIe Gen3 x8x8, FHFL | vendor spec | S-BX-106 |
| Extended AiMX (2024) | 32 GB, still 170 GB/s; H100 comparison "Estimated by in-house performance model" (cards in bring-up) | vendor spec | S-BX-106 |
| Workload split | "FC layers in GPU, MHA in AiMX when batch size > 1" | vendor | S-BX-106 |
| LPDDR-AiM (proposal, "Expected Specification", Aug 2024) | per die 1-2 GB, x16, 9.6 Gb/s, 19.2 GB/s external, 153.6 GB/s internal (8x), 16 PU/die, 307.2 GOPS INT8; per package 4-8 dies, 4-16 GB, x64, 76.8 GB/s external, 614.4 GB/s internal, 1228.8 GOPS | vendor spec (planned) | S-BX-106 |
| Status 2025-2026 | AiMX demo at OCP Summit Oct 2025 (4 AiMX cards + 2 H100); AiMX prototype shown at CES 2026; AiM/AiMX shown at AI Infra Summit Sept 2026. No volume product announced. | press / vendor newsroom | S-BX-116, S-BX-104 |
| Power design choices named by SK hynix | "Power Throttling", "#Banks to MAC", "Dynamic Power Supply" | vendor | S-BX-106 |

#### A3. Samsung LPDDR5-PIM (2023 concept) and LPDDR5X-PIM (2026)
| Fact | Value | Tag | Source |
|---|---|---|---|
| LPDDR5-PIM (Hot Chips 2023) internal bandwidth | 102.4 GB/s peak, "8x bandwidth of the base LPDDR product" | vendor spec | S-BX-101 |
| LPDDR5-PIM compute | 102.4 GFLOPS FP16, 204.8 GOPS INT8 | vendor spec | S-BX-101 |
| PIM unit | 256-bit SIMD FPU, ~640 B registers per block; one per bank (max perf) or per 2 banks ("moderate area overhead") | vendor spec | S-BX-101 |
| LPDDR5-PIM gains | simulation only: 4.51x / 2.85x / 4.47x (RNN-T / Transformer / GPT-2); energy -72.5 % / -58.5 % / -70.6 % | vendor (simulation) | S-BX-101 |
| Where the energy goes (simulation) | baseline: 17.9 % cell-to-IOSA, 31.3 % IOSA-to-IO, 31.1 % PHY, 19.7 % core; PIM 8x: 85.3 % cell-to-PIM block, 14.6 % core | vendor (simulation) | S-BX-101 |
| LPDDR5X-PIM (Hot Chips 2026, Aug 2026) | 16 GB, four dies per rank, JEDEC 561-ball package; x64 at 9,600 Mb/s; external 76.8 GB/s; PIM bandwidth 614 GB/s (8x) | vendor spec via press | S-BX-103 |
| LPDDR5X-PIM compute | 2.4 TOPS (INT activations x SINT4 weights); ~1.2 TFLOPS FP8 per package | vendor spec via press | S-BX-103 |
| LPDDR5X-PIM organisation | "Sixteen PIM blocks sit in the DRAM banks"; each bank has its own PIM (vs HBM-PIM where banks were cut) | vendor via press | S-BX-103, S-BX-102 |
| Controller compatibility | Address Align Mode lets a conventional controller drive PIM; single-bank vs multi-bank modes | vendor via press | S-BX-103, S-BX-104 |
| Llama-3.1-8B demo (edge SoC, 320-token context, SINT4 weights) | run time 5.4 s vs 12.3 s (2.28x); 81.3 vs 27.0 tokens/s (3.01x) | vendor claim via press | S-BX-103, S-BX-104 |
| Commercial path | Samsung GAIA AI-PC accelerator (Samsung 4 nm) could be first commercial PIM use; mass production "as early as" 2027 (reported, Aug 2026) | press (planned) | S-BX-104 |
| CXL-PNM (concept, 2023) | 512 GB, 1.1 TB/s; compute in the CXL controller (near-memory, not in-DRAM); 8-device vs GPU: 4.4x energy efficiency, +53 % throughput (vendor claim) | vendor | S-BX-101 |

#### A4. UPMEM (DDR4 DIMMs with DPUs on the DRAM die)
| Fact | Value | Tag | Source |
|---|---|---|---|
| Chip | 4 Gb DDR4-2400 die + 8 DPUs, standard 2x-nm DRAM process, ~1 cm2, ~1.2 W | vendor (Hot Chips 2019) | S-BX-112 |
| DIMM | 8 GB + 128 DPUs (16 PIM chips) | vendor | S-BX-112 |
| System | 20 DIMMs = up to 2,560 DPUs; tested 2,556 DPUs, 159.75 GB | paper | S-BX-111 |
| Per-DPU memory | 64 MB DRAM bank (MRAM) + 64 KB SRAM scratchpad (WRAM) + 24 KB IRAM | paper | S-BX-111 |
| Clock | design 500 MHz (14-stage pipeline); shipped 350 MHz (2,556-DPU system), 267 MHz (640-DPU system) | vendor / paper | S-BX-112, S-BX-111 |
| Bandwidth | 700 MB/s per DPU at 350 MHz; 1.7 TB/s aggregate for 2,556 DPUs | paper | S-BX-111 |
| Energy (vendor, 2019) | ~150 pJ to move a 64-bit operand DRAM-to-DPU vs ~3,000 pJ to a host CPU; ~20 pJ per DPU operation vs ~10 pJ in a logic process | vendor | S-BX-112 |
| ISA limits | native 8x8 multiply only; no native 32/64-bit multiply/divide or floating point (emulated) | vendor / paper | S-BX-112, S-BX-111 |
| PrIM results (16 benchmarks) | 23.2x (2,556 DPUs) and 10.1x (640 DPUs) faster than an Intel Xeon, average over all 16; 2.54x faster than a Titan V GPU on 10 of 16; 640-DPU system 1.64x more energy-efficient than CPU (all 16), 5.23x (12 of 16) | paper | S-BX-111 |
| What benefits | memory-bound, simple integer arithmetic, little inter-DPU communication (vector add, select, unique, binary search, histogram, reduction, scan, transpose); loses on BFS, Needleman-Wunsch (sync through host), SpMV (floating point) | paper | S-BX-111 |
| Status 2024-2026 | Dec 2024: chose Semidynamics RISC-V IP for a next-gen LPDDR5X PIM device; CB Insights lists UPMEM as acquired by Qualcomm (June 2025) - UNCONFIRMED single aggregator | press / analyst database | S-BX-115, S-BX-114 |

#### A5. Standardisation
| Fact | Value | Tag | Source |
|---|---|---|---|
| HBM-PIM | Samsung expected a JEDEC HBM-PIM standard "in early 2022" (2021 statement); no published JEDEC HBM-PIM standard found as of 2026-12 | press / gap | S-BX-107 |
| LPDDR6 PIM | JEDEC press release 2026-04-22 previews an LPDDR6 PIM standard as part of the LPDDR6 roadmap, close to completion | JEDEC (via public summary) | S-BX-105 |
| Status Aug 2026 | "the first JEDEC specification for next-generation LPDDR6-PIM is nearing finalization"; Samsung slide: "moves toward a finalized JEDEC LP6-PIM specification" | press | S-BX-104, S-BX-103 |
| Base standard | JESD209-6 LPDDR6 published July 2025 | JEDEC (via public summary) | S-BX-105 (search snippet) |

### DRAM cell basics and emerging memory

#### B1. DRAM cell and refresh
| Fact | Value | Tag | Source |
|---|---|---|---|
| Cell | 1 transistor + 1 capacitor (1T1C), invented 1967 at IBM (Dennard) | press/analyst | S-BX-122 |
| Charge stored | about 40,000 electrons when freshly written (~6.4 fC) | analyst | S-BX-122 |
| Capacitance, D1z/D1a | below 10 fF/cell | analyst (TechInsights) | S-BX-120 |
| Capacitance, D1c (projected 2022) | may fall to 6 or 5 fF; makers want to stay above 6-7 fF | analyst | S-BX-120 |
| Capacitance today (2024) | about 6-7 fF; capacitor aspect ratio approaching 100:1 | analyst | S-BX-122 |
| Historic guideline | 25 fF/cell "generally accepted" minimum | patent background (historic) | S-BX-131 |
| Consistency check | 40,000 e = 6.4 fC; at 6-7 fF that is ~1 V of stored signal before sharing with the bitline | estimate (arithmetic) | S-BX-122 |
| DDR4 refresh | 8,192 REF commands per 64 ms at <= 85 C (tREFI 7.8 us); 32 ms / 3.9 us at 85-95 C | vendor datasheet restating JEDEC | S-BX-124 |
| DDR4 tRFC1 by density | 2 Gb 160 ns; 4 Gb 260; 8 Gb 350; 16 Gb 550 ns | vendor datasheet | S-BX-124 |
| DDR5 refresh | tREFI 3.9 us at 0-85 C (1.95 us 85-95 C); same-bank REFsb 1.95/n us | JEDEC (third-party copy of JESD79-5) | S-BX-123 |
| DDR5 window | 8,192 x 3.9 us = 32 ms (derived; SemiAnalysis "every ~32 milliseconds") | estimate (arithmetic) + analyst | S-BX-123, S-BX-122 |
| DDR5 tRFC1 | 8 Gb 195 ns; 16 Gb 295 ns; 24/32 Gb 410 ns; REFsb 115-130 ns | JEDEC / vendor datasheet | S-BX-123, S-BX-125 |
| Refresh time tax (tRFC/tREFI, all-bank, <=85 C) | DDR4: 2 Gb 2.1 %, 4 Gb 3.3 %, 8 Gb 4.5 %, 16 Gb 7.1 %. DDR5: 8 Gb 5.0 %, 16 Gb 7.6 %, 24/32 Gb 10.5 % | estimate (arithmetic from S-BX-123/24/25) | — |
| Refresh power | "refreshes can still come to 10%+ of total DRAM power draw" | analyst | S-BX-122 |

#### B2. Nodes, EUV, density
| Fact | Value | Tag | Source |
|---|---|---|---|
| Node names | 10 nm class: 1x, 1y, 1z, then 1a (1-alpha), 1b (1-beta), 1c (1-gamma). Micron calls 1-gamma its "sixth-generation (10nm-class)" node; SK hynix calls 1c the "sixth generation of the 10nm process"; Samsung calls its 32 Gb part "12nm-class" | vendor | S-BX-130, S-BX-129, S-BX-126 |
| EUV adoption | Samsung from 1z, SK hynix from 1a (SemiAnalysis); SK hynix 24 Gb DDR5 on "1anm EUV" (2021); Micron first EUV at 1-gamma (samples Feb 2025), still combined with DUV multipatterning; SK hynix 1c uses "a new material in certain EUV steps" | analyst / vendor | S-BX-122, S-BX-128, S-BX-130, S-BX-129 |
| Shrink factor per node | Micron 0.75-0.85 for years, 0.92 at D1z; >0.9 expected for D1a/b/c | analyst (TechInsights) | S-BX-120 |
| Density per decade | historic "just over 100x density increase every decade"; last decade about 2x | analyst | S-BX-122 |
| Per-node gains (recent) | Micron 1-gamma vs 1-beta: ">30% more bits-per-wafer", 20 % lower power; SK hynix 1c vs 1b: ~11 % faster, ~9 % better energy efficiency | vendor | S-BX-130, S-BX-129 |
| DDR5 die densities | 16 Gb: mainstream DDR5 die (2020-); 24 Gb: first samples SK hynix 2021-12-15 (1a EUV), enabling 48/96 GB modules; 32 Gb: Samsung announced 2023-09-01 (12nm-class, mass production end-2023; 128 GB RDIMM without TSV, -10 % power); Micron monolithic 32 Gb on 1-beta, 128 GB RDIMM announced 2023-11, shipped 2024 | vendor / press | S-BX-128, S-BX-126, S-BX-127 |
| 6F2 limit | "10 nm may will be the last node for 6F2 DRAM cell" (2022 view) | analyst | S-BX-120 |

#### B3. 3D DRAM and 4F2 vertical-channel transistor (VCT)
| Fact | Value | Tag | Source |
|---|---|---|---|
| 4F2 vs 6F2 | 4F2 cell is 2/3 the area of 6F2 (theoretical ~30 % density gain); enabled by vertical channel transistor | analyst | S-BX-122 |
| Samsung 4F2 VCT | 16 Gb chip with VCT + wafer-to-wafer hybrid bonding (cell array and periphery on separate wafers) at ISSCC 2026; working 10a die Mar 2026 (reported); development 2026, qual 2027, mass production 2028 (reported, not committed by Samsung); IGZO channel being evaluated; 3D DRAM from the 10d node | press (reported) | S-BX-132, S-BX-133 |
| SK hynix | 4F2/VCT at 10b (reported); 5-layer 3D DRAM 56.1 % yield on a test wafer (VLSI 2024); says 32-192 layers needed for wide use; 3D DRAM around 2030 (press) | press | S-BX-132, S-BX-134 |
| Micron | reportedly skips 4F2, continues 6F2 scaling then goes to 3D | press (reported) | S-BX-133 |
| imec | epitaxial stacks of up to 120 Si/SiGe bilayers (65 nm Si / 10 nm Si0.8Ge0.2) on 300 mm wafers for 3D DRAM; misfit dislocations at the wafer rim | paper (abstract) | S-BX-135 |
| NEO 3D X-DRAM | company estimate 128 Gb with 230 layers (2023), 1 Tb by mid-2030s; no silicon results seen | vendor claim | S-BX-136 |

#### B4. Oxide-semiconductor (IGZO) DRAM
| Fact | Value | Tag | Source |
|---|---|---|---|
| imec 2T0C (IEDM 2020) | retention >400 s; extracted off-current 3x10^-19 A/um; 45 nm gate length; 300 mm | paper via press release | S-BX-137, S-BX-138 |
| imec 2T0C (IEDM 2021) | retention >1,000 s; endurance >10^11 cycles; 14 nm gate length with >100 s retention | paper via imec article | S-BX-137 |
| imec later | >4.5 h retention with sidewall-leakage suppression (venue/year not given) | vendor (imec) | S-BX-138 snippet |
| Kioxia + Nanya OCTRAM (IEDM 2024) | 4F2 DRAM with vertical IGZO transistor on top of capacitor; ON >15 uA/cell; OFF <1 aA/cell (1e-18 A); retention >100 s; no floating body; row hammer suppressed | vendor | S-BX-139 |
| Required leakage, silicon cell (estimate) | 6 fF, allow 0.1 V droop in 64 ms -> worst-cell leakage must be < ~10 fA; IGZO <1 aA is ~10,000x lower, giving >100 s | estimate (arithmetic: I = C dV / t) | — |

#### B5. Ferroelectric (Micron NVDRAM)
| Fact | Value | Tag | Source |
|---|---|---|---|
| Device | 32 Gb, two stacked memory layers, 1T1C with 5.7 nm ferroelectric capacitor, dual-gated polysilicon transistors, 4F2 at 48 nm pitch, built above CMOS | paper (abstract) / press | S-BX-141, S-BX-140 |
| Density | 0.45 Gb/mm2, higher than the company's 1-beta planar DRAM | paper (abstract snippet) | S-BX-141 |
| Reliability | full package yield -40 to 95 C; 10-year endurance and retention; endurance 10^15 cycles (secondary) | paper abstract / press | S-BX-141, S-BX-142 |
| Interface | LPDDR5 command protocol | paper (abstract snippet) | S-BX-141 |
| Status | research demonstration; analysts doubt it becomes a product (Jan 2024); no follow-up product found | press | S-BX-142 |

#### B6. eDRAM and MRAM
| Fact | Value | Tag | Source |
|---|---|---|---|
| IBM POWER9 | eDRAM L3 cache, 14 nm (GlobalFoundries) | vendor slide / press | S-BX-144, S-BX-143 |
| IBM POWER10 | 7 nm (Samsung), L3 is SRAM not eDRAM, up to 120 MB per chip; reason: the shrink let IBM use faster SRAM within transistor and thermal budget | press (IBM quote) | S-BX-143 |
| Intel Crystalwell | 128 MB eDRAM L4 on a separate ~77 mm2 die in package (Haswell 2013, Broadwell 2015, Skylake-R 2016); ~102 GB/s class bandwidth | press | S-BX-145 |
| eFlash end | no embedded flash below 28/22 nm; foundries stopped developing it | press (expert quote) | S-BX-146 |
| eMRAM | NXP + TSMC first 16 nm FinFET eMRAM for automotive (2023), up to 1 million update cycles; TSMC 22 nm eMRAM in production, 16 nm pre-production (2024); Samsung 14 nm eMRAM, 8 nm planned 2026, 5 nm 2027 (Oct 2023 plan) | press / analyst | S-BX-146, S-BX-147 |
| MRAM limits as cache | write voltage wears the MgO barrier; density about 2x SRAM would be needed to matter | press (IBM expert) | S-BX-146 |

### Flash in the memory hierarchy

#### A1. High Bandwidth Flash (HBF)
| Fact | Value | Tag | Source |
|---|---|---|---|
| Announced | SanDisk investor day, February 2025 (press 2025-02-13) | press | S-BX-205 |
| First-gen die capacity | 256 Gb per die | vendor spec via press (2026-07/08) | S-BX-201, S-BX-203 |
| Dies per stack (gen 1) | 16 (16-high) | vendor spec via press | S-BX-201, S-BX-203 |
| Capacity per stack (gen 1) | 512 GB | vendor spec via press | S-BX-201, S-BX-202, S-BX-203 |
| Read bandwidth per stack (gen 1) | up to 1.6 TB/s | vendor target via press | S-BX-201, S-BX-203 |
| Gen 2 / gen 3 targets | >2 TB/s, up to 1 TB/stack, 0.8x gen-1 power / >3.2 TB/s, up to 1.5 TB/stack, 0.64x power | vendor roadmap via press (2026-08-18) | S-BX-203 |
| Bandwidth per die (gen 1) | ≈100 GB/s (1.6 TB/s ÷ 16) | estimate (arithmetic) | S-BX-203 |
| Positioning | "comparable bandwidth to HBM" with "8-16x the capacity of HBM at a similar cost"; no power or price premium expected | vendor claim via press | S-BX-204, S-BX-203, S-BX-201 |
| Capacity vs HBM | 512 GB vs 36 GB 12-high HBM4 ≈ 14x (The Register: "more than 14 times") | press / estimate | S-BX-201 |
| Example package | 2 HBM + 6 HBF stacks = 3.12 TB per accelerator | vendor example via press | S-BX-201 |
| Latency | "microseconds" (vs tens of ns for DRAM); no number published | press | S-BX-201 |
| Endurance | not published; "finite write endurance"; still needs "thermal and endurance qualification" | press | S-BX-201, S-BX-203 |
| SanDisk–SK hynix MoU to standardise | announced August 2025 (press 2025-08-07) | press | S-BX-204 |
| OCP workstream | formed February 2026 | press | S-BX-202 |
| First open spec (OCP) | published 2026-08-03/04: 8-high and 16-high, up to 512 GB/stack, three bandwidth grades 0.4-3.0 TB/s, UCIe host interface | vendor spec via press | S-BX-202, S-BX-203 |
| Other members | Google and Tenstorrent joined during standardisation | press | S-BX-202 |
| Schedule | Aug 2025 plan: samples 2H 2026, inference devices early 2027. Aug 2026: die taped out; "first HBF inference product samples: 2027". No sampling reported as of 2026-12-15 (search) | press | S-BX-204, S-BX-203 |
| Samsung | early concept design (Oct 2025); showed "zHBM" (not HBF) at FMS 2026 | press, search snippet only | S-BX-206 |
| Kioxia | no HBF product found; pursues XL-FLASH gen 3 (3 µs) and high-IOPS SSDs instead | vendor spec | S-BX-219 |

#### A2. Intel Optane / 3D XPoint (storage-class memory)
| Fact | Value | Tag | Source |
|---|---|---|---|
| PMem DIMM capacities | 128, 256, 512 GB | paper | S-BX-207 |
| Interface | DDR-T: DDR4 mechanical/electrical, different protocol allowing variable latency; 72-bit bus, 64 B transfers | paper | S-BX-207 |
| Internal access granularity | 256 B ("XPLine"); smaller writes cause write amplification | paper | S-BX-207 |
| Platform | Cascade Lake Xeon only at launch (April 2019); up to 6 PMMs per socket | paper / press | S-BX-207, S-BX-210 |
| Random load latency | 305 ns (DRAM 81 ns same platform) ≈ 3.8x DRAM | paper (measured) | S-BX-207 |
| Sequential load latency | 169 ns | paper (measured) | S-BX-207 |
| Headline latency in summary | 346 ns | paper | S-BX-207 (see Conflicts) |
| Bandwidth per DIMM | 6.6 GB/s read, 2.3 GB/s write (max) | paper (measured) | S-BX-207 |
| Bandwidth 6 DIMMs | 39.4 GB/s read, 13.9 GB/s write | paper (measured) | S-BX-207 |
| Compare: one DDR4-2666 channel peak | 21.3 GB/s (2666 MT/s × 8 B) | estimate (arithmetic) | — |
| Memory mode | DRAM DIMM as direct-mapped cache in front of Optane (64 B blocks) | paper | S-BX-207 |
| Launch price (Apr 2019) | 128 GB ≈ $695-893 ($5.4-7.0/GB); 256 GB ≈ $2,595; 512 GB ≈ $7,816-8,250; 128 GB DDR4 RDIMM then ≈ $4,500 | press, search snippet only | S-BX-210 |
| Micron exit | 2021-03-16/17: "immediately cease development of 3D XPoint"; "insufficient market validation" | press (Micron statement) | S-BX-209 |
| Lehi fab | sold to Texas Instruments for $900M cash (2021); Micron impairment ≈ $435M; TI not making XPoint | press, search snippet only | S-BX-209 |
| Intel exit | wind-down announced with Q2 2022 results (2022-07-28); $559M inventory impairment | press; Intel 10-Q (snippet) | S-BX-208 |
| Optane SSD launch | 2017 (P4800X) | lead, not verified in this session | — |

#### A3. SSD bandwidth, latency, price
| Fact | Value | Tag | Source |
|---|---|---|---|
| PCIe 5.0 x4 enterprise SSD seq read | ~14 GB/s (SK hynix Gen5 example) | press | S-BX-204 |
| PCIe 6.0 x4 link ceiling | ≈30.25 GB/s raw | press, search snippet | S-BX-212 |
| Micron 9650 (PCIe 6.0, mass production Feb 2026) | 28 GB/s read, 14 GB/s write, 5.4-5.5 M random-read IOPS, ≤25 W, G9 TLC | vendor spec via press | S-BX-211 |
| Samsung PM1763 (PCIe 6.0, mass production July 2026) | 28.4 GB/s read, 21 GB/s write, 6.8 M random-read IOPS, V9 V-NAND | vendor spec via press | S-BX-212 |
| Kioxia CM10 (PCIe 6.0) | "~92% higher sequential read" than PCIe 5.0, aimed at NVIDIA CMX KV cache | vendor, search snippet | S-BX-212 |
| Enterprise TLC SSD 4 KiB QD1 random read latency | 70 µs (SanDisk SN861 Gen5, projected); 75 µs (Seagate Nytro 5550) | vendor spec, search snippet | S-BX-213 |
| Low-latency SLC: XL-FLASH gen 1/2 | read < 5 µs, 128 Gb SLC die, 16 planes, 4 KB page | vendor spec | S-BX-220 |
| XL-FLASH gen 3 (prototype) | 3 µs average read, <1/10 of BiCS8 TLC; samples planned March 2027 (announced 2026-11-25) | vendor spec | S-BX-219 |
| Z-NAND gen 1 | tR 3 µs vs 45-60 µs TLC; drive random read 12-20 µs vs ~10 µs Optane SSD | press, search snippet | S-BX-221 |
| NAND price (Dec 2026) | 512 Gb TLC wafer spot $10.069 (Dec 7) → ≈$0.16/GB; $14.238 (Nov 9) → $0.22/GB; Mar 2025 $2.50 → $0.039/GB | analyst (TrendForce) + estimate (÷64 GB) | S-BX-214, S-BX-215 |
| DRAM price (Dec 2026) | DDR5 16 Gb spot ≈ $56-58/chip → ≈ $28-29/GB; DDR4 8 Gb spot $40.80 (Dec 8) → ≈$41/GB | analyst (DRAMeXchange/TrendForce) + estimate | S-BX-214, S-BX-251 |
| DRAM vs NAND per GB (Dec 2026 spot) | ≈ 180x (28.9 / 0.157); both are spike-regime prices, NAND spot falling fast (−20% in one week) | estimate | S-BX-214, S-BX-251 |

Caution: these are raw-component spot prices (NAND wafers are untested, unpackaged). Enterprise SSD contract prices rose >50% in 1Q26 and 20-25% in 3Q26 (TrendForce, search snippet only). Date every price on screen.

#### A4. NAND as a capacity tier for AI inference (KV cache)
| Fact | Value | Tag | Source |
|---|---|---|---|
| NVIDIA Dynamo KVBM tiers | G1 GPU HBM, G2 pinned host DRAM, G3 local NVMe SSD, G4 remote storage; blocks are "onboarded" back to GPU before use; GDS "when available" | vendor spec | S-BX-217 |
| NVIDIA CMX (Inference Context Memory Storage, BlueField-4) | "G3.5" Ethernet-attached flash tier for KV cache; announced CES Jan 2026; claims up to 5x tokens/s and 5x power efficiency vs general-purpose storage; "petabytes of shared capacity per GPU pod" | vendor claim | S-BX-216 |
| Rationale | KV cache is "transient and recomputable" so storage durability overheads are wasted | vendor | S-BX-216 |
| DeepSeek 3FS | 180 nodes × 16 × 14 TiB NVMe, 2×200 Gb/s IB each; ≈6.6 TiB/s aggregate read; KVCache peak 40 GiB/s; "a cost-effective alternative to DRAM-based caching" | vendor (open-source project) | S-BX-218 |
| Mooncake (FAST 2025), LMCache (2025) | DRAM+SSD KV pools; LMCache up to 15x throughput on multi-round QA | paper (lead, not re-fetched) | lead src 14-15 |
| No production system reads NAND inside a decode step | KV on SSD is reloaded during prefill/turn reuse | estimate from S-BX-216/S-BX-217 + lead | — |

### On-chip SRAM

#### B1. Groq LPU and NVIDIA Groq 3 LPX
| Fact | Value | Tag | Source |
|---|---|---|---|
| GroqChip gen 1 SRAM | 230 MB per chip | vendor spec (search snippet of brief) | S-BX-230 |
| On-die SRAM bandwidth | up to 80 TB/s | vendor spec | S-BX-230 |
| Process / die | 14 nm, 25 × 29 mm (725 mm²), 900 MHz | vendor/paper via Wikipedia | S-BX-230 |
| Effective SRAM density | 230 MB × 8 / 725 mm² ≈ 2.5 Mb/mm² (whole die, with logic) | estimate | S-BX-230 |
| Foundry gen 1 | GlobalFoundries (LinkedIn only; unverified) | — | S-BX-230 |
| Llama 2 70B demo (Nov 2023) | 576 GroqChips in 8-9 racks, >300 tokens/s | press, search snippet | S-BX-231 |
| Chips needed by arithmetic | 70B × 2 B (FP16) = 140 GB / 0.23 GB ≈ 609 chips; at 8-bit ≈ 305 chips | estimate | S-BX-230 |
| NVIDIA–Groq deal | 2025-12-24: non-exclusive licence + hiring of Ross, Madra and others; ~$20B (CNBC); not an acquisition of the company; Groq stays independent | press | S-BX-232 |
| Groq 3 LPU (LP30) | 500 MB SRAM (NVIDIA page) / 512 MB (Tom's), 150 TB/s SRAM bandwidth, 2.5 TB/s scale-up, Samsung 4 nm | vendor spec / press | S-BX-234, S-BX-233 |
| Groq 3 LPX rack | 256 LPUs, 128 GB SRAM, 40 PB/s SRAM bandwidth, 640 TB/s scale-up | vendor spec | S-BX-234 |
| Status | "in full production" (2026-08-24); Nebius first cloud | vendor | S-BX-235 |
| Role | decode accelerator paired with Rubin GPUs (Rubin: 288 GB HBM4, 22 TB/s per GPU); NVIDIA: "jointly computing every layer ... for every output token" | vendor / press | S-BX-234, S-BX-233 |
| Contrast | one LPX rack's SRAM (128 GB) < one Rubin GPU's HBM (288 GB); rack SRAM bandwidth 40 PB/s vs ~1.6 PB/s for 72 Rubin GPUs (72 × 22 TB/s) | estimate (arithmetic) | S-BX-233, S-BX-234 |

#### B2. Cerebras WSE-3
| Fact | Value | Tag | Source |
|---|---|---|---|
| On-chip SRAM | 44 GB | vendor spec | S-BX-236 |
| Memory bandwidth | 21 PB/s | vendor spec | S-BX-238, S-BX-237 |
| Transistors / cores / process | 4 trillion / 900,000 / TSMC 5 nm | vendor spec | S-BX-236 |
| Area | 46,225 mm² | press | S-BX-237 |
| Effective SRAM density | 44 GB × 8 / 46,225 mm² ≈ 7.6 Mb/mm² (with logic) | estimate | S-BX-236, S-BX-237 |
| Wafer cost per GB of SRAM | $16,988-18,500 per N5 wafer / 44 GB ≈ $390-420/GB (silicon only, shared with compute; excludes yield loss, packaging, system) | estimate | S-BX-249, S-BX-250 |
| Models > 44 GB, inference | split at layer boundaries across systems; Llama 3.1 70B (16-bit, ~140 GB) on "as few as four systems"; 450 tok/s at launch | vendor | S-BX-238 |
| Models > 44 GB, training | weight streaming: weights in external MemoryX (DRAM + flash), streamed layer by layer; external memory 1.5 TB / 12 TB / 1.2 PB options | vendor | S-BX-236, S-BX-238 |
| Bandwidth claim | "7,000x that of an H100" (21 PB/s vs 3.3 TB/s = 6,364x by arithmetic) | vendor claim | S-BX-238 |

#### B3. d-Matrix Corsair (brief)
| Fact | Value | Tag | Source |
|---|---|---|---|
| Performance memory | 2 GB SRAM per card, ~150 TB/s (digital in-memory compute) | vendor via press, search snippet | S-BX-239 |
| Capacity memory | up to 256 GB LPDDR5(X) per card at ~400 GB/s | vendor via press, search snippet | S-BX-239 |
| Successor | Raptor: accelerator stacked on custom DRAM, ~100 TB/s per card (Hot Chips 2026) | press, search snippet | S-BX-239 |

#### B4. AMD 3D V-Cache
| Fact | Value | Tag | Source |
|---|---|---|---|
| Stacked SRAM die | 64 MB L3 per CCD added | vendor/paper | S-BX-240, S-BX-241 |
| Bonding | TSMC SoIC hybrid bonding (Cu-Cu, no microbumps), TSVs, 9 µm min TSV pitch (gen 1) | paper, search snippet | S-BX-241 |
| Bandwidth | >2 TB/s (gen 1, 2021-22); up to 2.5 TB/s (gen 2, 2023) | vendor via press | S-BX-241 |
| Latency penalty | +4 cycles on an L3 hit | paper / press (measured) | S-BX-240, S-BX-241 |
| Gen 3 (9800X3D, Nov 2024) | SRAM die moved under the CCD; support silicon removed; SRAM die carries power delivery to cores | press (analysis) | S-BX-240 |
| Server | Milan-X 768 MB L3 (Mar 2022); Genoa-X 9684X 1,152 MB L3 per socket (Jun 2023) | secondary (Wikipedia) | S-BX-242 |

#### B5. SRAM density scaling
| Fact | Value | Tag | Source |
|---|---|---|---|
| TSMC N5 HD bitcell | 0.021 µm² | secondary (Wikipedia citing SemiWiki/WikiChip IEDM 2022) | S-BX-245 |
| TSMC N3 (N3B) / N3E bitcell | 0.0199 / 0.021 µm² (N3E = N5) | secondary | S-BX-245, S-BX-246 |
| TSMC N2 bitcell | 0.0175 µm² (reported) | secondary (TechInsights / Tom's via Wikipedia) | S-BX-245 |
| Intel 18A bitcell | 0.021 µm² | paper (ISSCC 2025) | S-BX-244 |
| TSMC N2 SRAM macro density | 38.1 Mb/mm² | paper (ISSCC 2025) | S-BX-243 |
| 3 nm FinFET dual-rail SRAM | 38 Mb/mm² | paper (ISSCC 2025, title only) | S-BX-244 |
| N3E/N5 macro density | ≈31.8 Mb/mm² | lead (Tom's Hardware, search snippet in decode-chassis); not re-verified | — |
| DRAM die density (1b, 16 Gb) | ≈431 Mb/mm² (die level incl. periphery) | estimate from lead | S-BX-251 |
| Area for 1 GB of SRAM at 38.1 Mb/mm² | ≈210 mm² of macro (8,000 Mb ÷ 38.1) vs ≈19 mm² of DRAM die | estimate | S-BX-243, S-BX-251 |
| FinFET limits | "SRAM cells are no smaller in N3E than in N5"; CPP only 6 nm smaller N3 vs N5 | analyst (TechInsights) | S-BX-246 |

#### B6. SRAM vs DRAM cost per GB (tagged arithmetic, [estimate])
1. 300 mm wafer area = π × 150² = 70,686 mm²; assume 90% usable (edge, scribe) = 63,600 mm² [estimate].
2. Ideal pure-SRAM wafer at 38 Mb/mm² (N3 FinFET, S-BX-244; N2 38.1, S-BX-243): 63,600 × 38 Mb = 2.42 Tb ≈ **300 GB per wafer**; at N5/N3E 31.8 Mb/mm² (lead) ≈ 253 GB.
3. Wafer price: N3 ≈ $20,000 [analyst estimate, S-BX-250]; N5 ≈ $16,988-18,500 [analyst estimate, S-BX-249, S-BX-250].
4. → **≈ $66/GB (N3) to $73/GB (N5)** for SRAM silicon in the best case: 100% yield, macros only, no I/O, no logic, no test or packaging. This is a floor.
5. Real SRAM products: Cerebras 44 GB per N5 wafer → ≈ $390-420/GB of wafer cost (shared with compute) [estimate]; Groq gen 1: ~80 good-ish 725 mm² dies per wafer × 230 MB ≈ 18 GB of SRAM per 14 nm wafer [estimate, no 14 nm wafer price found].
6. DRAM: ~3 TB of good bits per 1b-node wafer (≈1,450-1,500 good 16 Gb dies, lead estimate S-BX-251); manufacturing cost ≈ $8.7k/wafer [estimate, lead] → ≈ **$3/GB cost**. Spot price Dec 2026 ≈ $28-29/GB (DDR5 16 Gb) in a price spike; pre-2025 normal ≈ $3/GB [lead].
7. → SRAM costs **≈ 20-25x DRAM per bit at the wafer-cost level in the ideal case**, and ≈ 100-150x when SRAM shares a die with logic as it does in real chips [estimate]. Density alone gives ≈ 11x (431 vs 38 Mb/mm²); the logic wafer costs ≈ 2x a DRAM wafer [estimate].
8. Tension: in the Dec 2026 spike, DRAM's *price* per GB ($29) is only ~2x SRAM's ideal *cost* per GB ($66). Comparing price to cost is not apples to apples; do not put this on screen without that caveat.

#### B7. Energy per access
| Fact | Value | Tag | Source |
|---|---|---|---|
| 45 nm, 32-bit read from 32 KB SRAM | 5 pJ (≈0.16 pJ/bit) | paper (Horowitz numbers via EIE Table I) | S-BX-247 |
| 45 nm era, 32-bit read from off-chip LPDDR2 DRAM | 640 pJ (20 pJ/bit), 128x SRAM | paper | S-BX-247 |
| 32-bit int add / float mult, 45 nm | 0.1 pJ / 3.7 pJ | paper | S-BX-247 |
| Normalized access energy (65 nm Eyeriss) | RF 1x, neighbour PE 2x, 100-500 kB buffer 6x, DRAM 200x (relative to one MAC) | paper | S-BX-248 |
| Horowitz ISSCC 2014 "8 KB 10 pJ, 32 KB 20 pJ, 1 MB 100 pJ (64-bit)", "DRAM 1.3-2.6 nJ (64-bit)" | not verified this session (primary not reachable); EIE's Table I is the verified version | lead | — |
| Groq: on-chip SRAM ≈ 0.3 pJ/bit | vendor claim, search snippet only (decode-chassis lead; PDF now 404) | lead | — |
| HBM ≈ 3-4 pJ/bit (HBM2 3.97 pJ/bit per lead) | not verified this session | lead | — |

## Mechanisms

### Why a serial link for memory (CXL, OMI)

- **The pin problem.** A DDR channel is a wide, single-ended, source-synchronous parallel bus: 64 data bits plus 8 or
  16 ECC bits, strobes, command/address, clocks and control, so more than 160 CPU package pins per channel [S-BX-17]
  (vendor slides quote 250 pins for two DDR5 channels or 380 per channel counting differently [S-BX-18, S-BX-19]).
  It is half duplex: the same DQ wires carry reads and writes, with turnaround bubbles between them. A PCIe/CXL lane
  is two differential pairs (one each way, 4 pins) at 32 GT/s (Gen5) or 64 GT/s (Gen6, PAM4), and both directions run
  at once. Result: about 4× the bandwidth per CPU pin [S-BX-17]; an x8 CXL port at a typical 2:1 read:write mix
  roughly matches a DDR5-4800 channel [S-BX-01]. IBM made the same argument for OMI in 2020: "6x bandwidth / mm2
  compared to DDR4" of die edge [S-BX-20].
- **Reach and media independence.** The fast signalling on the CPU side ends at a buffer/controller; the slow, wide DDR
  bus is confined to a short hop next to the DRAM (on the DIMM for OMI DDIMMs, on the module or card for CXL). Because
  the host speaks a protocol, not DDR timing, the device chooses the memory: DDR4 behind a DDR5 server [S-BX-12], or
  DDR5 behind a Power10 that was designed with DDR4 [S-BX-24]. The CPU no longer has to support every DRAM
  generation, and modules can live in front-panel E3.S drive bays rather than next to the socket.
- **What it costs.** (1) Latency: serialising a request into flits, CRC (and FEC at Gen6), the PHY, the wire, the
  device's link layer, then a full memory controller, then the same path back. Intel measured the CXL port round
  trip at 25 ns; with an ASIC controller the expected total was +70 ns [S-BX-01]; measured parts add ~100–160 ns
  over socket-local DDR5 (Table 1 of [S-BX-02]), which is about the cost of one extra NUMA hop. OMI, a lean
  memory-only protocol with a tiny buffer, kept the adder below 10 ns [S-BX-20, S-BX-23]: the CXL penalty is mostly
  protocol and controller design, not physics. (2) Energy: a 32 Gb/s SerDes costs ~5–6 pJ/bit for TX + RX + PLL
  [S-BX-21], on top of the DDR interface on the far side, so every bit is driven twice. (3) Power and cost of the
  controller chip itself: 27–31 W for a 128–256 GB E3.S module [S-BX-09]. (4) Bandwidth per GB: an x8 module gives
  ~36 GB/s for 256 GB (0.14 GB/s per GB) vs ~38–51 GB/s for one 64–96 GB RDIMM on its own DDR5-4800/6400 channel [estimate, arithmetic]; CXL adds
  capacity faster than bandwidth.

### What the CXL memory controller (Type-3 device) does

- The host's address decoder (HDM decoder) maps a physical address range to the CXL port. A last-level-cache miss to
  that range becomes a CXL.mem request (M2S Req, or RwD for a write with data) packed into a flit (68 B flits on
  PCIe 5; 256 B flits with FEC on PCIe 6) [S-BX-01 Fig. 1, S-BX-05].
- The device's PHY and link layer check CRC and retry on error; its transaction layer hands the request to an
  ordinary DDR4/DDR5 memory controller: scheduling across banks, refresh, ECC (SECDED/SDDC), patrol scrub, post-package
  repair, temperature monitoring [S-BX-09 lists SECDED, SDDC, PPR]. In other words, the memory controller moves off
  the CPU and onto the device. Some controllers add inline compression and encryption, or general-purpose cores
  (near-memory compute) [S-BX-12].
- To the OS the memory appears as a CPU-less NUMA node. Software decides which pages live there (Linux TPP: demote
  cold pages, promote hot ones; in Linux since v5.18 [S-BX-03]), or hardware does it at cache-line granularity
  (Intel Xeon 6 Flat Memory Mode, used by Azure Mv4 [S-BX-13]).
- Type 1/2/3: Type 1 = accelerator with cache, no host-managed memory (CXL.io + .cache); Type 2 = accelerator with its
  own memory (all three); Type 3 = memory expander (CXL.io + CXL.mem) [S-BX-05 describes the three usages; device
  type numbering as used in S-BX-02 "type-3 memory expanders"].

### Pooling, sharing, tiering

- **Expansion** (CXL 1.1/2.0): one host, one device; more GB per socket than its DDR channels allow.
- **Pooling** (CXL 2.0): a device (or a switch in front of several) is carved up and each slice is assigned to one host
  at a time; reassignable. It attacks *stranding*: memory left idle on a server whose cores are all rented
  (Azure: 6–25% stranded [S-BX-01]). Pond found 8–16-socket pools enough, adding 70–90 ns [S-BX-01].
- **Sharing** (CXL 3.0): the same region visible to several hosts at once with hardware coherency [S-BX-05].
- **Tiering**: fast local DDR for hot pages, slower CXL for cold ones. Works because 55–80% of allocated memory is
  idle over minutes at Meta [S-BX-03] and half of VM memory is untouched at Azure [S-BX-01].

### OMI history (serial memory precedent)

- IBM's earlier POWER8/9 already used a buffered memory (Centaur buffer-on-board, SerDes to the buffer; mentioned in
  S-BX-17 related work). POWER10 (2021 systems) standardised the idea as OpenCAPI OMI: x8 lanes at 25.6–32 Gb/s to a
  buffer on each DDIMM, which drives one 72-bit DDR4 channel; a single buffer chip replaces the RCD + data buffers of
  an LRDIMM [S-BX-22]. Power11 (2025) keeps OMI with DDR5 DDIMMs [S-BX-23, S-BX-24]. In Aug 2022 OpenCAPI and OMI were
  folded into the CXL Consortium [S-BX-25]. OMI showed that serial memory can be nearly free in latency (<10 ns);
  it stayed an IBM-only product, while CXL gained the whole x86/Arm ecosystem but runs memory through a general
  protocol stack with ~10× OMI's latency adder.

### Processing-in-memory, DRAM cell, emerging memory

1. **Why PIM wins internal bandwidth.** A DRAM die has many banks (16-32 in DDR5/GDDR6/LPDDR5). Each activated bank's sense amplifiers hold a whole row (1-2 KB), and each bank can deliver a column burst every tCCD_L. The die's external I/O (x16 GDDR6 at 16 Gb/s = 32 GB/s; x16 LPDDR5X at 9.6 Gb/s = 19.2 GB/s) can carry only one bank's burst at a time. If every bank feeds its own MAC unit in lockstep ("all-bank" mode), the die's useful bandwidth becomes (banks x burst / tCCD), 4-16x the pins: HBM-PIM 4x (one unit per bank pair), LPDDR5-PIM/LPDDR5X-PIM 8x, GDDR6-AiM 16x (S-BX-101, S-BX-103, S-BX-106). SemiAnalysis puts a 16 Gb die's bank potential at ~4 TB/s vs 256 GB/s per HBM die I/O, i.e. 1/16 (S-BX-122). The data never crosses the global I/O bus, the PHY or the board, which is where most of the energy goes (Samsung's LPDDR5 baseline: 62 % of DRAM-side power in IOSA-to-IO and PHY, S-BX-101).
2. **Why it is limited in practice.** (a) Activations are power-limited: tFAW allows only four activates per window, so all-bank lockstep needs special modes and power throttling (SK hynix lists "Power Throttling", "Dynamic Power Supply", S-BX-106); vendors quote internal bandwidth as "peak during burst operations". (b) Area comes out of bits: HBM-PIM die 4 Gb instead of 8 Gb; PIM units ~20-27 % of die (S-BX-108, S-BX-113). (c) Logic on a DRAM process is poor: "3x slower transistors", "Logic 10 times less dense", "3 metals only for routing (vs. 10+)" (S-BX-112), so PIM clocks are 0.27-1 GHz and units do only MACs/simple ops (HBM-PIM nine instructions; UPMEM 8x8 multiply only). (d) Compute per byte is ~1 FLOP/B, fine for GEMV (batch-1 decode, attention) but not for batched GEMM, so FC layers stay on the GPU (S-BX-106). (e) Data layout: each PIM unit sees only its bank, so matrices must be laid out bank-by-bank (UPMEM needs whole 64-bit words in one bank, S-BX-111); inter-bank or inter-DPU communication goes through the host (S-BX-111). (f) Host must switch the device between memory mode and PIM mode; normal accesses and PIM work interleave coarsely (S-BX-106, S-BX-103). (g) No standard until the LPDDR6 PIM work (2026), so every product needed its own controller/SDK.
3. **Why a 1T1C cell needs refresh.** The bit is charge on a ~6-10 fF capacitor behind an access transistor. Junction leakage, gate-induced drain leakage and sub-threshold leakage through the off transistor drain it in milliseconds to seconds, with a long tail of weak cells. Reading is also destructive (charge sharing with a bitline many times larger), so the sense amplifier restores the row. JEDEC guarantees data for 64 ms (DDR4) or 32 ms (DDR5) at <= 85 C, and halves it at higher temperature because leakage rises steeply with temperature (S-BX-124, S-BX-123). Every REF command blocks a bank (all-bank: whole die) for tRFC; denser dies refresh more rows per command, so tRFC grows (DDR4 8 Gb 350 ns -> 16 Gb 550 ns; DDR5 16 Gb 295 ns -> 32 Gb 410 ns).
4. **Why the capacitor stops scaling.** Sensing needs a minimum charge relative to bitline capacitance and noise, so capacitance cannot fall with area. Makers kept ~6-10 fF by making capacitors taller (aspect ratio ~100:1, S-BX-122) and dielectrics thinner and higher-k (6-7 nm; k>50 materials needed, S-BX-120). Taller pillars lean and etch less reliably; thinner dielectrics leak. Hence shrink factor >0.9 per node and ~2x density in a decade (S-BX-120, S-BX-122).
5. **Why 4F2/VCT and 3D DRAM are hard.** 4F2 needs the transistor channel vertical under the capacitor and buried bitlines; vertical silicon channels float (floating body) and leak; periphery no longer fits under/next to the array, hence periphery on a separate wafer joined by hybrid bonding (S-BX-132, S-BX-133). 3D DRAM lays cells horizontally and stacks layers, like 3D NAND, but each layer needs a crystalline (or oxide) transistor and a capacitor, so stacks start from Si/SiGe epitaxial superlattices that dislocate as they get thicker (S-BX-135); SK hynix reports 5 layers at 56 % test yield and says 32-192 layers are needed (S-BX-134).
6. **Why IGZO gives long retention.** InGaZnO is a wide-bandgap oxide semiconductor (Kioxia: "large bandgap", S-BX-139; the ~3 eV vs 1.1 eV for Si figure is textbook knowledge, not sourced here - tag [estimate] or add a source), so thermally generated carriers and band-to-band leakage are tiny; the transistor is junctionless (no p-n junction leakage, no floating body). Off-current <1 aA/cell (Kioxia) vs the ~fA scale a silicon cell must meet (B4 estimate) gives retention >100 s, so refresh could become rare, or the capacitor could be replaced by the gate of a second transistor (2T0C). Cost: lower ON current/mobility than silicon (Kioxia 15 uA/cell), and reliability (PBTI lifetime, S-BX-137) still being worked. IGZO can be deposited at back-end temperatures, so it can be stacked (S-BX-137).
7. **Why eDRAM faded (partly [estimate]; only the IBM quote is sourced).** An eDRAM cell needs a deep-trench or stacked capacitor in a logic process (extra masks) and refresh; its density advantage over SRAM shrinks when logic nodes move to FinFET/GAA where trench capacitors are costly. IBM dropped it at 7 nm (S-BX-143). Today large on-package caches are SRAM chiplets (outside this scope).

### Flash and SRAM

**Why a NAND read takes microseconds, a DRAM read tens of nanoseconds.** A DRAM cell is one transistor and one capacitor on a short bitline; opening a row dumps each capacitor's charge onto its bitline and a sense amplifier resolves it in ~10-15 ns. A NAND cell stores charge in a trap layer of a transistor that sits in a series string of hundreds of cells (one per layer in 3D NAND). To read one cell the chip charges long wordline plates (large RC), puts a pass voltage on every other cell in the string, precharges the bitline and waits for the tiny string current (through hundreds of series transistors) to discharge it or not. Multi-bit cells need several such senses at different reference voltages (TLC distinguishes 8 levels), so TLC tR is ~40-60 µs (lead: ISSCC 2021 table 40-56 µs) and SLC one sense. Then the page (4-16 KB) crosses a narrow 8-bit channel to the controller, LDPC error correction runs, and the NVMe/PCIe stack adds more: ~70 µs at the drive (S-BX-213). Low-latency SLC (XL-FLASH, Z-NAND) cuts tR to 3-5 µs by storing one bit per cell and splitting the die into many small planes (16 in XL-FLASH) with shorter wordlines and bitlines (S-BX-219, S-BX-220, S-BX-221). HBF takes the same idea further: many independent sub-arrays read in parallel behind a logic die, so bandwidth comes from parallelism, not from latency (S-BX-205).

**Why endurance keeps flash out of main memory.** Programming and erasing push electrons through a thin tunnel oxide with high fields (~20 V class); every cycle leaves damage and trapped charge, so a cell survives ~10^3 P/E cycles (TLC) to ~10^5 (SLC) (lead values; vendor figures not public for HBF/XL-FLASH, S-BX-219 says only "higher"). Writes are page-sized, erases block-sized (MBs), so updates are out-of-place with garbage collection and write amplification. Reads also disturb neighbours (read-disturb), forcing periodic block refresh. DRAM has no practical write limit. A memory that a CPU writes at GB/s would wear out a flash device in days to months; hence flash only works as a read-mostly tier (weights, KV for reuse) [estimate].

**Why Optane sat in an awkward middle.** It was ~4x slower than DRAM on random reads (305 vs 81 ns) and gave ~6.6 GB/s read and 2.3 GB/s write per DIMM (S-BX-207) against ~21 GB/s peak for a DDR4-2666 channel, yet it cost far more per GB than NAND (~$5-7/GB at launch, S-BX-210, vs NAND well under $0.5/GB [estimate]). It was cheaper per GB than DRAM mainly against the largest 128 GB DDR4 RDIMMs (S-BX-210). In Memory Mode the system still needed DRAM as a cache (S-BX-207), so you paid for both; in App Direct mode software had to be rewritten for persistence. It worked only with Intel Xeons over a proprietary DDR-T protocol (S-BX-207, S-BX-210), and after Micron's exit it had one supplier (S-BX-209). Volume never reached the scale where cost falls ("both companies have been losing money", S-BX-209). CXL then offered a media-agnostic way to attach memory to any CPU (S-BX-208, S-BX-209).

**Why SRAM bitcells stopped shrinking.** The high-density 6T cell (two cross-coupled inverters plus two access transistors) is already the minimum: in FinFET nodes each transistor is one fin, and its footprint is set by the contacted gate pitch (poly pitch) and the metal pitch of the wordline/bitline wiring. Those pitches have nearly stalled (N3 CPP only 6 nm smaller than N5, S-BX-246), and logic's recent gains come from design-technology co-optimization (fewer routing tracks, FinFlex, diffusion breaks) that a minimal SRAM cell cannot use (S-BX-246: "not for SRAM"). The cell must also read without flipping and write reliably at low voltage across billions of cells; random variation in tiny transistors raises the minimum operating voltage (Vmin), so cells cannot be made weaker or smaller without assist circuits. Result: 0.021 µm² at N5, N3E and Intel 18A (S-BX-244, S-BX-245). Nanosheet (GAA) transistors at N2 allow some shrink again (0.0175 µm² reported, 38.1 Mb/mm² macros) (S-BX-243, S-BX-245).

**Why SRAM costs 20-100x more per bit than DRAM.** Six transistors in a logic process versus one transistor and one capacitor in a process tuned for density: ≈38 Mb/mm² SRAM macro vs ≈431 Mb/mm² DRAM die (≈11x) (S-BX-243, S-BX-251). A leading-edge logic wafer (~$17-20k, S-BX-249, S-BX-250) costs more than a DRAM wafer (more metal layers, more EUV) [estimate]. And on-chip SRAM competes with compute for a reticle-limited die (~858 mm²), so every MB of SRAM displaces logic [estimate].

**Why on-chip SRAM is faster and cheaper in energy per bit.** Energy per bit is mostly C·V² of the wires the bit travels. An on-chip SRAM read drives a short local bitline and a few mm of on-die wire at low swing; an off-chip DRAM read must activate a whole row inside the DRAM (sensing and restoring kilobits of cells), then drive the bit through I/O drivers, package, board traces or interposer and a terminated receiver. Hence ~0.16 pJ/bit (32 KB SRAM) vs ~20 pJ/bit (LPDDR2) at 45 nm, 128x (S-BX-247), and 6x vs 200x a MAC in Eyeriss (S-BX-248). Latency: no row activation, no precharge, no off-chip flight time; an L3 hit is tens of cycles. Bandwidth: thousands of banks read in parallel next to the compute (80 TB/s Groq gen 1, 150 TB/s per LP30, 21 PB/s WSE-3) (S-BX-230, S-BX-234, S-BX-238). Larger SRAMs cost more per access because the wire to reach a bank grows (S-BX-248: 100-500 kB buffer 6x a register file).

## Conflicts

### CXL and serial memory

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

### PIM, DRAM cell, emerging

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

### Flash and SRAM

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

## Story hooks

### The ten strongest (cross-scope)

1. **The link is not the slow part.** CXL's port round trip is 25 ns and IBM's OMI buffer adds 6–10 ns, yet shipping
   CXL expanders add ~100–150 ns over local DDR5 (S-BX-01, S-BX-20, S-BX-23, S-BX-02). Serial attach can be nearly free
   in latency; the cost is protocol and a second memory controller.
2. **A quarter of the pins, full duplex.** A DDR5 channel needs >160 CPU pins for bandwidth shared between reads and
   writes; an x8 CXL port uses 32 pins and carries 32 GB/s each way at once (S-BX-17, S-BX-01).
3. **Memory is half the server's cost, and half of it sits idle.** DRAM "can be 50% of server cost"; the median VM
   leaves 50% of its memory untouched; 55–80% of memory is idle in any two-minute window (S-BX-01, S-BX-03). CXL
   expansion, pooling and tiering are answers to idle bytes, not slow bytes.
4. **The die hides 16× its own bandwidth.** A GDDR6-AiM die has 512 GB/s inside and 32 GB/s at its pins (S-BX-106);
   every memory type is a different answer to how much of the inside bandwidth to bring out, and at what cost.
5. **Compute displaces bits.** Samsung's HBM-PIM die holds 4 Gb where a normal die holds 8 Gb (S-BX-108); logic built
   in a DRAM process is "3x slower" and "10 times less dense" with 3 metal layers (S-BX-112). That, plus no standard
   until LPDDR6-PIM (nearing completion 2026), is why PIM stayed niche.
6. **The SRAM rack has less memory than one GPU.** NVIDIA Groq 3 LPX: 256 chips, 128 GB of SRAM at 40 PB/s, versus 288
   GB of HBM4 at 22 TB/s on a single Rubin GPU (S-BX-233, S-BX-234). SRAM buys bandwidth; HBM buys capacity.
7. **The SRAM cell stopped shrinking.** 0.021 µm² at TSMC N5, N3E and Intel 18A (S-BX-244, S-BX-245); ~38 Mb/mm² SRAM
   vs ~430 Mb/mm² DRAM die, so SRAM costs roughly 20–25× DRAM per bit even in the ideal case (estimate, S-BX-243,
   S-BX-251).
8. **Optane: too slow for DRAM's job, too expensive for flash's.** 305 ns vs 81 ns random reads, 2.3 GB/s writes per
   DIMM, Intel-only, $559M write-off in 2022 (S-BX-207, S-BX-208). Micron left it "to focus on CXL" (S-BX-209):
   the open serial attach outlived the new medium.
9. **Flash returns next to HBM.** High Bandwidth Flash stacks sixteen 256 Gb NAND dies: 512 GB and 1.6 TB/s per stack
   (planned; samples 2027), but microsecond reads and finite writes, so a read-mostly shelf for weights (S-BX-201,
   S-BX-203).
10. **A DRAM bit is ~40,000 electrons, and density has stalled.** ~6–7 fF capacitors 100× taller than wide, refreshed
    every 32 ms in DDR5; ~100× density per decade historically, ~2× in the last (S-BX-120, S-BX-122, S-BX-123). Changing the
    transistor (IGZO leaks <1 aA, retention >100 s, S-BX-139) or going vertical/3D is where the next step lies.

### CXL and serial memory (more)

- **The link is not the slow part.** Intel measured the CXL port round trip at 25 ns (S-BX-01) and IBM's OMI buffer adds
  6–10 ns (S-BX-20, S-BX-23), yet shipping CXL expanders add ~100–150 ns (S-BX-02). Serial memory can be nearly free in
  latency; CXL's cost comes from a general-purpose protocol and a full second memory controller.
- **A quarter of the pins, full duplex.** One DDR5 channel needs >160 CPU pins for ~38–51 GB/s shared between reads and
  writes; 32 pins of PCIe 5 (x8) carry 32 GB/s each way at once (S-BX-17, S-BX-01). That is why an x8 module rated at
  36 GB/s beats the link's 32 GB/s one-way number (S-BX-09).
- **Memory is the expensive part of a server.** DRAM "can be 50% of server cost" at Azure (S-BX-01) and roughly a third of rack
  cost and power in Meta's latest generation (read off a figure, S-BX-03); yet half of VM memory is never touched (S-BX-01) and 55–80% is idle in any
  two-minute window (S-BX-03). CXL is an answer to idle bytes, not to slow bytes.
- **Old DIMMs, new servers.** A CXL card can hold 12 recycled DDR4 DIMMs behind a DDR5 server (S-BX-12), and Power10's
  DDR4 DDIMMs still plug into Power11 (S-BX-24): putting the memory controller on the far side of a serial link frees
  the CPU from the DRAM generation.
- **Capacity grows faster than bandwidth.** A 256 GB E3.S module gives ~36 GB/s (0.14 GB/s per GB); Alibaba's 8 TB CXL
  pool gives ~22.5 GB/s per 256 GB device (S-BX-16). CXL is a capacity tier; bandwidth-hungry AI decode stays on HBM.
- **Six years from spec to preview.** CXL 1.0 in March 2019 (S-BX-05); first public cloud preview Nov 2025, still
  preview in Dec 2026 (S-BX-13, S-BX-14): ecosystem (CPU, OS tiering, controllers, validation) gates a memory type more
  than physics.

### PIM, DRAM cell, emerging (agent list)

1. **The die hides 16x its own bandwidth.** A GDDR6-AiM die has 512 GB/s inside and 32 GB/s at its pins (S-BX-106); SemiAnalysis: HBM I/O uses ~1/16 of bank potential (S-BX-122). Every memory type in the video is a different answer to how much of that inside bandwidth to bring out, and at what cost in pins, power and distance.
2. **PIM costs bits.** Samsung's HBM-PIM die holds 4 Gb where a normal die holds 8 Gb (S-BX-108): the compute literally displaces memory. In a business that sells bits, that is why PIM stays niche.
3. **Two rivals, one number.** SK hynix's 2024 LPDDR-AiM proposal (614.4 GB/s internal, 76.8 GB/s external per x64 package) and Samsung's 2026 LPDDR5X-PIM (614 GB/s vs 76.8 GB/s) land on the same 8x (S-BX-106, S-BX-103): the ratio is set by the LPDDR bank structure, not by the vendor.
4. **PIM went from the most exotic memory (HBM, 2021) to the cheapest-per-pin (LPDDR, 2026) and into a JEDEC standard (LPDDR6 PIM, nearing completion 2026)** - standardisation, not performance, is the adoption gate (S-BX-107 promised an HBM-PIM standard for 2022 that never appeared).
5. **Logic in a DRAM fab is 10x less dense and 3x slower**, with 3 metal layers instead of 10+ (S-BX-112): UPMEM needed a 14-stage pipeline to reach 500 MHz and shipped at 350 MHz with no native 32-bit multiply. The same process that makes cheap bits makes bad logic - which is why HBM4 moves logic into a separate base die made in a logic process (source this from the HBM notes, not from this file).
6. **A DRAM bit is ~40,000 electrons** on a ~6-7 fF capacitor 100x taller than wide (S-BX-122), and it leaks away in milliseconds: DDR5 must refresh every cell every 32 ms. The refresh "tax" on time grows with density: ~4.5 % of time for an 8 Gb DDR4 die to ~10.5 % for a 32 Gb DDR5 die (arithmetic, S-BX-123/24/25).
7. **Density stalled.** ~100x per decade historically, ~2x in the last decade (S-BX-122); each node now shrinks the cell by <10 % (S-BX-120). That is why capacity growth now comes from stacking (TSV stacks, HBM, 3D DRAM) rather than shrinking.
8. **Change the transistor, not the capacitor.** An IGZO transistor leaks <1 attoampere (Kioxia, S-BX-139) - roughly 10,000x below what a silicon cell must meet - giving retention >100 s instead of 64 ms, and opening a path to 3D-stacked and capacitorless DRAM (S-BX-137). Samsung's reported 4F2 work evaluates IGZO channels (S-BX-132).

### Flash and SRAM (agent list)

1. **The SRAM rack has less memory than one GPU.** An NVIDIA Groq 3 LPX rack holds 256 chips and 128 GB of SRAM, less than half the 288 GB of HBM4 on a single Rubin GPU, yet it reads it at 40 PB/s, about 25x what 72 Rubin GPUs get from HBM (72 × 22 TB/s ≈ 1.6 PB/s). NVIDIA paid ~$20B (reported) for the licence and the team, and pairs the two: HBM for capacity, SRAM for speed (S-BX-233, S-BX-234, S-BX-232).
2. **The SRAM cell stopped shrinking.** N5, N3E and Intel 18A all use a 0.021 µm² high-density cell; logic kept shrinking, memory did not (S-BX-244, S-BX-245, S-BX-246). Every new AI chip that "adds SRAM" pays for it in area at roughly constant cost per bit.
3. **A whole wafer holds 44 GB.** Cerebras' 46,225 mm² wafer-sized chip has 44 GB of SRAM, about the capacity of one 2023 HBM3E stack (48 GB, S-BX-204), and still splits a 70B model across four wafers (S-BX-236, S-BX-238).
4. **Optane: the memory that was too slow for DRAM's job and too expensive for flash's.** 305 ns vs 81 ns, 2.3 GB/s writes per DIMM, Intel-only, $559M write-off (S-BX-207, S-BX-208). A tier between DRAM and NAND needs a cost per bit closer to NAND than to DRAM, plus an open attach (CXL), to survive.
5. **Flash returns as HBM's neighbour.** HBF stacks sixteen 256 Gb NAND dies like HBM stacks DRAM: 512 GB at 1.6 TB/s per stack, but read latency in microseconds and finite writes, so it is a read-mostly shelf for weights next to HBM, not a replacement (S-BX-201, S-BX-203). The trade is the same as Optane's (capacity for latency and endurance), but with NAND's cost per bit.
6. **Price spike flips the ratios.** In Dec 2026 DRAM spot is ≈$29/GB and NAND wafer spot ≈$0.16/GB (≈180x), and NAND wafer spot fell 20% in one week (S-BX-214). All $/GB statements in the video need a date.
7. **The KV cache gets its own tier.** NVIDIA added a "G3.5" flash tier for KV cache because KV is "transient and recomputable" and storage durability is wasted on it (S-BX-216); DeepSeek uses 3FS on NVMe as "a cost-effective alternative to DRAM-based caching" (S-BX-218). The memory hierarchy now has SRAM → HBM → DRAM → flash tiers inside an inference system.
8. **Energy hierarchy: same bit, 128x the energy.** Fetching 32 bits from a 32 KB SRAM cost 5 pJ at 45 nm; from LPDDR2 DRAM, 640 pJ (S-BX-247). Data movement, not arithmetic, sets the power budget (a 32-bit float multiply is 3.7 pJ).

## Gaps

### CXL and serial memory

- No public price for CXL modules or controllers, so the $/GB of CXL memory and the DDR4-reuse saving cannot be
  quantified beyond Marvell's "thousands of dollars per server" (S-BX-12) and Pond's 7% DRAM saving (S-BX-01).
- No public measured latency for a CXL 3.x/PCIe 6 device or for Samsung's 72 GB/s MD310 module; Melody's devices are
  anonymised CXL 1.1.
- No measured PCIe 6 SerDes pJ/bit found in an accessible source; the 5–6 pJ/bit figure is IBM's 32 Gb/s OMI target.
- Meta production CXL deployment status: TPP is upstream, but no public statement of fleet-wide CXL deployment found.
- AMD EPYC CXL support details (lanes, version) and the EDSFF E3.S mechanical spec (SFF-TA-1008) were not re-read
  (AMD white paper timed out; SNIA document is behind a members link).
- Whether the OMI DDIMM form factor is a published JEDEC standard was not confirmed; the OpenCAPI PHY spec only says
  "32.0 Gbps for JEDEC Applications" (S-BX-21).
- Astera Leo 2 (CXL 3.x, PCIe 6) and Marvell Structera X 3506 (6 channels, CXL 3.2) are leads from prior project notes;
  their vendor pages refused automated fetches, so they are not used.
- Web-search budget for this session was exhausted part way through; remaining leads are listed in each sub-section.

### PIM, DRAM cell, emerging

- ISSCC primary papers (HBM-PIM 2021, GDDR6-AiM 2022) are paywalled: the 300 MHz clock, PCU count and 27 %/20-25 % area figures rest on press and on Duplex's citation (S-BX-108, S-BX-113). No public die-area or bank count for AiM.
- No per-MAC energy for HBM-PIM, AiM or LPDDR5X-PIM is public; LPDDR5X-PIM power, area, process and clock were not stated in the Hot Chips 2026 coverage (S-BX-103).
- JEDEC press release text (2026-04-22) not fetched (BusinessWire/HPCwire/TechPowerUp returned 403); only search summaries. The JEDEC LPDDR6 PIM document itself is not public.
- UPMEM's 2025-2026 status not confirmed by a primary source.
- SK hynix LPDDR-AiM: only the 2024 "Expected Specification"; no later product found.
- DDR5 24/32 Gb tRFC (410 ns) rests on a search snippet of a vendor datasheet (S-BX-125); the 2020 JESD79-5 edition lists 24/32 Gb as TBD.
- No authoritative per-node cell size, capacitor height or capacitance table (TechInsights reports paywalled); capacitance figures are analyst statements.
- Samsung VS-DRAM: no English primary source found; Samsung's 4F2 schedule is reported, not announced. ISSCC 2026 Samsung 4F2 paper: no metrics fetched.
- NVDRAM full paper not public; 10^15 endurance only from secondary press.
- Search budget for this session was exhausted before: (a) a fetched source for IBM eDRAM vs SRAM cell density and POWER7/8/9 eDRAM capacities, (b) AnandTech's Crystalwell bandwidth/latency (the oft-quoted 50 GB/s each direction was not verified), (c) a pinned source for TSMC 16 nm eMRAM 20-year/150 C retention, (d) 2024-2026 imec IGZO IEDM papers. Follow-up worker should fill these.

### Flash and SRAM

- HBF read latency (number), endurance (P/E), power per stack, page size, planes per die, interface width: none published (S-BX-202, S-BX-203). Kioxia has no announced HBF; Samsung only "concept" (search snippet).
- WebSearch budget ran out mid-session; the following were not re-verified and remain leads: Optane SSD 2017 launch date; Horowitz ISSCC 2014 primary table (used EIE's reproduction instead); N3E 31.8 Mb/mm² macro density; HBM energy per bit (3-4 pJ/bit); Groq 0.3 pJ/bit SRAM claim (PDF now 404); Genoa-X/Milan-X from AMD primary pages (timed out; Wikipedia used); Tom's Hardware articles on SRAM scaling (body not retrievable); WikiChip (server refused).
- No public wafer price for TSMC N2 or for 14 nm; no public DRAM wafer cost (only estimates). No public price for XL-FLASH, Z-NAND or HBF.
- No public absolute pJ/bit for SRAM reads at N5/N3/N2 in large arrays (only relative figures and vendor claims).
- Groq 3 LPU die area not published, so SRAM density per die cannot be computed.
- Optane 3D XPoint cell physics: Intel never fully disclosed (widely reported as phase-change with an ovonic threshold switch selector; not sourced here — avoid on screen or source separately).
- NVIDIA CMX: no latency or per-GPU capacity figures; performance claims are vendor-only.
- Enterprise SSD contract $/GB (TrendForce reports paywalled); only spot wafer prices and retail examples are public.

