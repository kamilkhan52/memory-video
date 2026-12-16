# Beyond DRAM attach (family BX): CXL memory, serial memory, PIM, flash tiers, on-chip SRAM, emerging memory

Family code BX. Compiled 2026-12-15 for the memory video landscape phase. Work in progress; sections are filled in as
research proceeds.

## Sources

### CXL and serial memory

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
  Access: abstract (full text checked below where quoted).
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
