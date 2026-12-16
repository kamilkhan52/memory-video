# DDR family: DDR4, DDR5, DDR6 plans, and the DDR module zoo

Landscape notes for the memory video. Written 2026-12-15 by the DDR landscape agent.
Scope: DDR4/DDR5 SDRAM devices, DDR6 status; UDIMM, SODIMM, CUDIMM, CSODIMM, DDR5 CAMM2, RDIMM, 3DS RDIMM, LRDIMM,
MRDIMM gen 1/2/3, tall-form-factor MRDIMM; server platforms (Xeon 6, EPYC 9005/9006); refresh; power; price.
Tags follow AGENTS.md. Quotes are exact, shortened with "...". "Search snippet only" means the page was not opened;
the quote is the search engine's summary of it and must be re-verified before it goes on screen.

Research limits this session: jedec.org, BusinessWire, TechPowerUp (WebFetch), AnandTech (now redirects) and Phoronix
returned 403 or redirects, so JEDEC press releases are cited through full-text reprints (Design & Reuse, silicon.co.uk)
or press coverage. The shared web-search budget ran out near the end; a few items stayed at snippet level (listed in Gaps).

---------------------------------------------------------------------------------------------------------------------

## Sources

**S-DDR-01** Micron, "16Gb DDR5 SDRAM Addendum, Die Revision D" (MT60B4G4/2G8/1G16), Rev. F 04/2024.
https://mm.digikey.com/Volume0/opasdata/d220001/medias/docus/7969/16gb-ddr5-sdram-dierevd.pdf — full text.
Quotes: "VDD = VDDQ = 1.1V (NOM)"; "VPP= 1.8V (NOM)"; "32ms, 8192-cycle refresh up to 85°C"; "16ms, 8192-cycle refresh
at >85°C to 95°C"; "32 internal banks (x4, x8): 8 groups of 4 banks each"; "16 internal banks (x16): 4 groups of 4 banks
each"; "16n-bit prefetch architecture"; "All bank and same bank refresh"; "On-die ECC (bounded fault)"; "Decision feedback
equalization (DFE)"; "1.1V pseudo open-drain I/O"; Table 1 "Page size 1KB 1KB 2KB" (x4, x8, x16); "Chip IDs/maximum stack
height CID0-3 / 16H"; Table 2 "MT60B2G8RZ-64B:D ... 0.312ns/ 6400 MT/s ... 52-52-52 16.000 16.000 16.000" (tAA, tRCD, tRP
ns), -56B 46-45-45 at 5600, -72B 58-58-58 at 7200 ("Advance"); "This allows for a tREFI of 3.9µs in normal refresh mode";
"JEDEC specifications require the refresh rate to double when TC exceeds 85°C"; Table 8 (DDR5-6400 column, mA, worst-case
limits): "IDD4R x8 238", "IDDQ4R x8 246", "IPP4R x8 10", "IDD3N (x4/x8) 92", "IDDQ3N (x4/x8) 72", "IPP3N 8", "IDD5B x8 377".
Function matrix: "Partial array self refresh (PASR)", "Refresh Management (RFM)", "Adaptive RFM", "Directed RFM", "CS Geardown
(>= 7200 MT/s)".

**S-DDR-02** Micron white paper, R. Rooney and N. Koyle, "Micron DDR5 SDRAM: New Features", Rev. A 11/2019.
https://assets.micron.com/adobe/assets/urn:aaid:aem:5ea148c8-e3fe-489e-8489-99b1b9cdcd3c/original/as/ddr5-new-features-white-paper.pdf
— full text. Quotes: "The DDR5 standard doubles the number of bank groups while leaving the number of banks per bank group
the same"; "tCCD_L can be nearly double tCCD_S"; "default burst length increases from BL8 (seen on DDR4) to BL16";
"The default burst length increase enables a dual sub-channel for the DDR5 DIMM architecture"; "DDR5 adds a burst length
of 32 option specifically for x4-configured devices"; "once every 3.9µs in 'normal' refresh mode, with a duration of 295ns
for a 16Gb DDR5 SDRAM device"; "The REFsb duration is only 130ns for a 16Gb DDR5 SDRAM device"; "REFsb commands can only be
issued in the fine granularity refresh (FGR) mode, meaning each bank must receive a REFRESH command every 1.95µs on
average"; "simulations indicate a 6% to 9% increase in system performance throughput when using REFsb"; "REFsb reduces the
refresh impact to average idle latency from 11.2ns to 5.0ns"; "single error correction (SEC), pairing 128 data bits with 8
parity bits to form a 136-bit codeword"; "complete a full scrub of the data bits in the array within the recommended
24-hour period".

**S-DDR-03** Micron, "16Gb: x4, x8, x16 DDR4 SDRAM" (MT40A4G4/2G8/1G16), Rev. H 8/2021.
https://mm.digikey.com/Volume0/opasdata/d220001/medias/docus/8827/16gb-ddr4-sdram.pdf — full text (11.9 MB PDF, text
extracted, file deleted). Quotes: "VDD = VDDQ = 1.2V"; "64ms, 8192-cycle refresh up to 85°C"; "16 internal banks (x4, x8):
4 groups of 4 banks each"; "8 internal banks (x16): 2 groups of 4 banks each"; "8n-bit prefetch architecture";
"-062E 3200 22-22-22 13.75 13.75 13.75"; Table 2 "Page size 512B 1KB 2KB" (x4, x8, x16); Table 52 "tREFI (base) 7.8 7.8 7.8
7.8 µs" and "tRFC1 160 260 350 350 ns" (2Gb, 4Gb, 8Gb, 16Gb). The VPP line is garbled in the text extraction.

**S-DDR-04** SK hynix, "16Gb DDR5 SDRAM" datasheet H5CG44/48/46AGBDX (Rev 1.0 Jul 2022), distributor mirror.
https://atta.szlcsc.com/upload/public/pdf/source/20260310/4BFD91D0A9E0136810A4E47B630224DF.pdf — full text (13.8 MB,
deleted after extraction). Quotes: "Table 67 — tRFC parameters by device density ... tRFC1(min) 295 ... tRFC2(min) 160 ...
tRFCsb(min) 130" (16Gb); "tREFI 3.9 us" (0–85 °C), "tREFI/2 1.95 us" (85–95 °C); 3DS: "tRFC1_dlr(min) tRFC1(min)/3"
("3DS different logical rank"); "3DS specification covers up to 16Gb density. Future densities such as 24Gb or 32Gb could
require different tREFI requirements"; part-number decoder lists "24Gb", "32Gb", "64Gb" densities.

**S-DDR-05** GIGAZINE, "DDR5 memory specification update expands maximum data transfer speed to 8800Mbps and adds anti-row
hammer function", 2024-04-23. https://gigazine.net/gsc_news/en/20240423-jedec-ddr5-standard-update — full text (curl).
Quotes: "JEDEC announced the specifications for DDR5 ... in July 2020, which stated that the maximum data transfer speed
... would reach 6400 Mbps"; "On April 17, 2024, JEDEC updated the DDR5 standard, naming the DDR5 standard 'JESD79-5C'";
"increases the maximum data transfer rate from 6800Mbps to 8800Mbps"; "'Per-Row Activation Counting (PRAC)', can count the
frequency with which a memory row is activated".

**S-DDR-06** Hackaday, "New JEDEC DDR5 Memory Specification: Up To 8800 MT/s, Anti-Rowhammer Features", 2024-04-23.
https://hackaday.com/2024/04/23/new-jedec-ddr5-memory-specification-up-to-8800-mt-s-anti-rowhammer-features — full text.
Quote: "a big speed increase from the previous maximum of 6800 Mbps to 8800 Mbps, but also the deprecation of Partial Array
Self Refresh (PASR) due to security concerns".

**S-DDR-07** Tom's Hardware, "JEDEC Updates DDR5 Standard: Improved Performance and Reliability" (JESD79-5A), 2021-10-27.
https://www.tomshardware.com/news/jedec-publishes-jesd79-5a-specification — full text (curl). Quote: "JESD79-5A expands
the timing definition and transfer speed of DDR5 up to 6400 MT/s for DRAM core timings and 5600 MT/s for IO AC timings".

**S-DDR-08** JEDEC press release "JEDEC Updates JESD79-5C DDR5 SDRAM Standard ..." (BusinessWire 2024-04-17) and AnandTech
"JEDEC Extends DDR5 Memory Specification to 8800 MT/s" (show/21363). Search snippet only (both 403/redirect). Snippet:
"CL62 62-62 for A-grade devices, and CL78 77-77 for lower-end C-grade" (DDR5-8800); PRAC "precisely counts DRAM activations
on a wordline granularity".

**S-DDR-09** ServeTheHome, "JEDEC Previews DDR6 Memory Standard: 2.35x More Bandwidth, 44% Narrower DIMMs", 2026-11-20.
https://www.servethehome.com/jedec-previews-ddr6-memory-standard-2-35x-more-bandwidth-44-narrower-dimms — full text.
Quotes: "start at 12.8 GT/sec and eventually reach 14.4 GT/sec and higher"; "96-bit wide memory bus"; "pseudo-channel
architecture that splits up the individual channels"; "from 64 Gbit to 128 Gbit"; "a more compact 74mm wide DIMM for
DDR6"; "VSS-terminated I/O"; "Currently, DDR5 tops out at 9.2 GT/sec"; "full DDR6-14400 DIMM would offer 172.8GB/sec of
bandwidth, or 2.35x as much bandwidth as a DDR5-9200 DIMM".

**S-DDR-10** HWBusters, "JEDEC DDR6 preview: 12.8 GT/s at launch, a 96-bit bus and DIMMs barely half as long", 2026-11-19.
https://hwbusters.com/news/jedec-ddr6-preview-12-8-gt-s-at-launch-a-96-bit-bus-and-dimms-barely-half-as-long/ — full text.
Quotes: "widens the data interface from 64 DQ lines to 96"; "74 mm DDR6 module length against 133 mm for DDR5"; "DRAM dies of
up to 128Gb, double DDR5's 64Gb ceiling"; "reflect current JEDEC DDR6 development plans rather than a finalized standard";
"potentially including RDIMM, UDIMM, and CAMM"; the fastest DDR5 RDIMM speed JEDEC defines is "9.2 GT/s".

**S-DDR-11** TrendForce News, "JEDEC Previews Preliminary DDR6 Specs Targeting Over 50% Higher Bandwidth and 12.8 GT/s
Speeds", 2026-11-19.
https://www.trendforce.com/news/2026-11-19/news-jedec-previews-preliminary-ddr6-specs-targeting-over-50-higher-bandwidth-and-12-8-gts-speeds/
— full text. Quotes: "DDR6 RDIMMs are expected to start at 12.8 GT/s, up from DDR5's 9.2 GT/s, with a roadmap extending to
14.4 GT/s and beyond"; "expect DDR6 commercialization to begin in 2028–2029 or later" (industry sources via The Elec).

**S-DDR-12** Tom's Hardware, "DDR6 RAM shrinks by 44% while delivering 4 times more bandwidth than DDR5 ...", 2026-11-19.
https://www.tomshardware.com/pc-components/ram/ddr6-ram-shrinks-by-44-percent-while-delivering-4x-ddr5s-baseline-bandwidth-jedec-previews-12-8-gt-s-modules-with-up-to-1-terabyte-of-capacity-per-slot
— full text (curl). Quotes: "JEDEC will implement a design with four 24-bit sub-channels"; "DDR6 offers up to 153.6 GB/s of
total module bandwidth, compared to DDR5's 38.4 GB/s"; "2X the bank count"; "JEDEC has maintained the pin count ... 288
pins for DDR4 and DDR5"; "Many believe 2029 is a realistic target for commercialization".

**S-DDR-13** JEDEC press release "JEDEC Unveils Plans for DDR5 MRDIMM and LPDDR6 CAMM Standards ...", 2024-07-22, reprint.
https://www.silicon.co.uk/press-release/jedec-unveils-plans-for-ddr5-mrdimm-and-lpddr6-camm-standards-to-propel-high-performance-computing-and-ai
— full text. Quotes: "set to deliver up to twice the peak bandwidth of native DRAM"; "aims to double the bandwidth to 12.8
Gbps"; "Utilization of standard DDR5 DIMM components including DRAM, DIMM Form Factor & Pinout, SPD, PMIC, and TS";
"Efficient I/O scaling using RCD/DB logic process capability"; "Plans are underway for a Tall MRDIMM form factor"; "twice
the number of DRAM single-die packages to be mounted on the DIMM"; "maintains the same capacity, reliability, availability,
serviceability (RAS) features as JEDEC RDIMM".

**S-DDR-14** EE Times Asia, "JEDEC Releases New Memory Interface Logic and Expanded MRDIMM Roadmap", 2026-05-04.
https://www.eetasia.com/jedec-releases-new-memory-interface-logic-and-expanded-mrdimm-roadmap/ — full text up to a login
wall. Quotes: "JESD82-552 (DDR5MDB02) Multiplexed Rank Data Buffer" published; "JESD82-542 (DDR5MRCD02)" expected "in the
near future"; Gen2 module standard "nearing completion"; Gen2 raw cards targeting "12,800 MT/s"; Gen3 "in development".

**S-DDR-15** Wccftech, "JEDEC Pushes DDR5 MRDIMM Memory to 12,800 MT/s, a 45% Jump Over Gen1", 2026-05-01.
https://wccftech.com/jedec-pushes-ddr5-mrdimm-memory-to-12800-mtps-big-bandwidth-boost-for-ai-datacenters/ — full text.
Quotes: Gen1 "up to 256 GB capacities per module and 8800 MT/s speeds"; "12,800 MT/s ... marking a 45% uplift over the
initial design"; JC-45 "looking ahead to the development of the MRDIMM Gen3 standard".

**S-DDR-16** Rambus press release "Rambus Unveils Industry-First Complete Chipsets for Next-Generation DDR5 MRDIMMs and
RDIMMs", 2024-10-15.
https://www.rambus.com/rambus-unveils-industry-first-complete-chipsets-for-next-generation-ddr5-mrdimms-and-rdimms-to-deliver-breakthrough-performance-for-data-center-and-ai/
— full text. Quotes: "This allows the host memory bus to run at twice the data rate of the native DRAM devices"; "Each DDR5
MRDIMM 12800 requires one MRCD and ten MDB chips to multiplex the memory channel"; "The DDR5 RDIMM 8000 chipset includes the
Gen5 RCD, PMIC5030, Serial Presence Detect (SPD) Hub"; "support a Tall MRDIMM form factor with four ranks of DDR5 DRAMs".

**S-DDR-17** Rambus product page "DDR5 Multiplexed Registering Clock Driver (MRCD) and Multiplexed Data Buffer (MDB)".
https://www.rambus.com/memory-interface-chips/ddr5-dimm-chipset/ddr5-mrcd-and-mdb/ — full text (undated, ©2026). Quote:
"requires one MRCD and ten MDB chips"; figure caption "6 front, 4 back".

**S-DDR-18** Rambus product page "DDR5 Registering Clock Driver (DDR5 RCD)".
https://www.rambus.com/memory-interface-chips/ddr5-dimm-chipset/ddr5-rcd/ — full text (©2026). Quotes: RCD "provides
Command/Address (CA) and clocks to the DDR5 memory devices in RDIMMs"; product tiers 4800 (RCD1), 5600 (RCD2), 6400 (RCD3),
7200 (RCD4), 8000 (DR5RCD5), 9600 (DR5RCD6).

**S-DDR-19** Rambus blog "Get Ready for DDR5 DIMM Chipsets", updated 2024-07-29.
https://www.rambus.com/blogs/get-ready-for-ddr5-dimm-chipsets/ — full text. Quotes: "The RCD effectively reduces the loading
on the CA bus that the host memory controller sees"; "DDR5 DIMMs will have a 12-V power management IC (PMIC) on DIMM"; table:
DDR4 "72-bit bus (64 data + 8 ECC)" vs DDR5 "two 40-bit channels (32 data + 8 ECC each)"; "Burst chop 8 / length 16";
max DRAM die SDP "16 Gb" vs "Up to 64 Gb"; max DIMM capacity SDP "64 GB" vs "256 GB"; SPD Hub over I3C.

**S-DDR-20** AMD white paper "Scaling Memory Bandwidth on AMD EPYC 9006 Server CPUs: DDR5-8000 and MRDIMM-12800" (2026).
https://www.amd.com/content/dam/amd/en/documents/epyc-technical-docs/white-papers/scaling-memory-bandwidth-on-amd-epyc-9006-server-cpus.pdf
— full text. Quotes: table "EPYC 7001 (2017) 32 8ch RDIMM DDR4-2666 ~170 GB/s ~5.3 GB/s ... EPYC 7002/7003 (2019–21) 64 8ch
RDIMM DDR4-3200 ~205 GB/s ~3.2 GB/s ... EPYC 9004 (2022) 96 12ch RDIMM DDR5-4800 ~460 GB/s ~4.8 GB/s ... EPYC 9005 (2024)
192 12ch RDIMM DDR5-6400 ~614 GB/s ~3.2 GB/s ... EPYC 9006 (2026) 256 16ch RDIMM DDR5-8000 ~1.0 TB/s ~4.0GB/s ... 16ch
MRDIMM-12800 ~1.6 TB/s ~6.4 GB/s"; "As memory population rises (2 DIMMs per channel, higher-density modules), electrical
loading can constrain the top stable data rate — a signal-integrity limit"; "presenting 12,800 MT/s to the host by
multiplexing two ranks of ~6,400 MT/s DRAM"; "Running the individual memory devices slower is what keeps per-device timing
margins and power in check"; "an MRDIMM draws somewhat more power than a comparable RDIMM"; "JEDEC published the Gen2 MDB
logic standard (JESD82-552 / DDR5MDB02) in 2026, with the corresponding MRCD standard following"; Intel's 8800 MRDIMMs are
"a pre-standard, first-generation technology developed before the JEDEC MRDIMM standard was finalized"; TFF MRDIMM "~256 GB
with single-die devices avoiding costlier 3DS/TSV stacking ... at the cost of chassis clearance (typically 2U+)";
"DDR5-6400 provides ~51.2 GB/s ... MRDIMM-12800 (Gen2) ~102.4 GB/s"; "Unloaded, single-DIMM latency can be broadly
comparable to RDIMM"; "3DS RDIMM reaches larger per-module sizes"; MRDIMM "expected to be more costly on a $/GB basis";
SP8 "8-channel" platform supports MRDIMM-12800 "(one DIMM per channel)".

**S-DDR-21** AMD white paper "AMD EPYC 9006 Server CPUs: Architectural Leadership" (2026).
https://www.amd.com/content/dam/amd/en/documents/epyc-business-docs/white-papers/amd-epyc-9006-server-cpus-architectural-leadership.pdf
— full text (9.5 MB, deleted). Quotes: "With 16×256GB DIMMs, AMD EPYC Server CPUs can support up to 4TB of local memory
capacity per socket"; "capable of full single-device data correction on DDR5 RDIMM and MRDIMM, a level of resiliency that
low-power (LP) memory technologies cannot structurally match" (vendor claim).

**S-DDR-22** AMD "5 Reasons AMD EPYC 9006 SP7 Server CPUs for the Agentic Era" (2026-11).
https://www.amd.com/content/dam/amd/en/documents/epyc-business-docs/other/5-reasons-amd-epyc-9006-sp7-server-cpus-for-the-agentic-era.pdf
— full text. Quotes: "up to 16 channels of 12,800 MT/s MRDIMM memory, providing up to 1,638.4 GB/s of theoretical memory
bandwidth per socket. Intel Xeon 6 processors ... support up to 12 channels of 8,800 MT/s MRDIMM memory, providing up to 844.8
GB/s"; "the first CPUs to support JEDEC-standard MRDIMM memory at 12,800 MT/s, as of 11/05/2026".

**S-DDR-23** AMD EPYC 9005 Series Processor Datasheet (2024-10).
https://www.amd.com/content/dam/amd/en/documents/epyc-business-docs/datasheets/amd-epyc-9005-series-processor-datasheet.pdf
— full text. Quotes: "support for up to 12 DDR5-6400 memory channels"; per-SKU table columns "DDR5 CHANNELS/MAX MEM (2DPC)
12/6TB" and "UP TO MAX DDR5 MT/S (1DPC) 6400".

**S-DDR-24** Intel infographic "Xeon 6 vs AMD architecture" (cdrdv2 859022, 2024–25).
https://cdrdv2-public.intel.com/859022/intel-infographic-xeon-6-amd-comp-architecture.pdf — full text. Quotes: "Up to 8800
MT/s MRDIMM"; config "2x Intel Xeon 6980P ... Total Memory 1536GB (24x64GB MRDIMM 8800 MT/s"; "Intel Xeon 6 native
DRAM-only-configuration: 8TB total memory. 32 x 256GB DDR5 DIMMs".

**S-DDR-25** ServeTheHome, "Intel to Add Support for Gen 2 MRDIMMs and Faster DDR5 RDIMMs to Xeon 6 Platform", 2026-07-20.
https://www.servethehome.com/intel-to-add-support-for-gen-2-mrdimms-and-faster-ddr5-rdimms-to-xeon-6-platform/ — full text.
Quotes: "raising the limit from the chips' current cap of DDR5-6400" to DDR5-8000 for "select Xeon 6 6700P SKUs"; "solely for
1DPC operation"; 2DPC presumed at "the platform's current limit of DDR5-5200"; Xeon 6900P Gen2 MRDIMM "in Q1 2027" "without
support for higher frequencies". Re-read 2026-12-15 (TV check §1), full text: "Starting as soon as this August, Intel is
going to be enabling support for DDR5-8000 RDIMMs for select Xeon 6 6700P SKUs"; "the faster memory speeds are solely for
1DPC operation."; "Intel's blog post makes no mention of 2DPC operation (which is far harder on the memory controller), so
presumably that it staying at the platform's current limit of DDR5-5200."; "the gap between 1DPC and 2DPC is about to get
much, much wider." The "presumably" concerns only whether 2DPC stays at 5200 after the update; 5200 is the current limit.

**S-DDR-26** Wccftech, "Intel Xeon 6 Leaps To 8000 MT/s Memory Now, But The Real Payoff Waits For 8800 MT/s MRDIMM In 2027",
2026-07-20. https://wccftech.com/intel-xeon-6-leaps-to-8000-mt-s-memory-now-but-the-real-payoff-waits-for-8800-mt-s-mrdimm-in-2027/
— full text. Quotes: "RDIMM at 8000 MT/s offers a 25% increase in memory speed versus existing 6400 MT/s modules"; "2nd Gen
MRDIMMs ... 8800 MT/s speeds on the Xeon 6900P ... by Q1 2027"; roadmap "12,800 MT/s 'next year,' and 17,600 MT/s by
2029-2030" (press paraphrase of Intel).

**S-DDR-27** Search snippets on Xeon 6 memory (2024–2025): "6900P series Xeon 6 processors ... feature 12 memory channels at
up to 6400MT/s with DDR5 memory or up to 8800MT/s with MCR DIMMs" (Phoronix/heise result); Intel community thread "6400
MT/s (1DPC) / 5200 MT/s (2DPC)". Search snippet only. Agrees with S-DDR-25 (full text) for the Xeon 6 6700P.

**S-DDR-28** StorageReview, "AMD EPYC Venice SP7 Review", 2026-11-10.
https://www.storagereview.com/review/amd-epyc-venice-sp7-review — full text. Quotes: "sixteen memory channels at one DIMM
per channel"; two EPYC 9996 "sustained 1,201GB/s on DDR5-8000, 59% of the 2,048GB/s"; MRDIMM-12800 "1,901GB/s", "a 58% gain
from the memory alone"; one 9686F on MRDIMM-12800 "1,961GB/s".

**S-DDR-29** Phoronix, "MRDIMM 8800 MT/s vs. 12800 MT/s Memory Performance With AMD EPYC Venice", 2026-11-16.
https://www.phoronix.com/review/mrdimm-8800-12800-amd-epyc — search snippet only (403). Snippet: largest gains "about 26% for
HPCG", NAMD "only a small performance difference".

**S-DDR-30** Lenovo Press LP1618, "Introduction to DDR5 Memory", 2022-11-10. https://lenovopress.lenovo.com/lp1618.pdf —
full text. Quotes: "DDR5 memory uses 1.1 V compared to the 1.2 V used by DDR4. This approximately 20% decrease in power";
"RDIMMs ... will use a 12 V input to the voltage regulator, whereas UDIMMs ... will use 5 V"; "DDR5 can use densities of up
to 64 Gb DRAMs in a single-die package (SDP), where DDR4 maxes out at 16 Gb"; "DDR4 DIMMs can have capacities of up to 64 GB
(using SDP), and DDR5 SDP-based DIMMs quadruple that to 256 GB"; "10x4 and 9x4 ... In 9x4 DIMMs, each channel consists of 36
bits, 32 data bits plus 4 ECC bits ... servers will likely use only 10x4 DIMMs"; "48 GB and 96 GB DIMMs will be available".

**S-DDR-31** ServeTheHome, "Why DDR5 is Absolutely Necessary in Modern Servers (Micron)", page 2, 2023-02-10.
https://www.servethehome.com/why-ddr5-is-absolutely-necessary-in-modern-servers-micron/2/ — full text. Quotes: "DDR4 DIMMs
have a 72-bit bus"; "With DDR5, there are now two channels with a total of 80 bits. Each channel is half of that or 40 bits
with 32 bits for data and 8 bits for ECC"; "In servers, 12V power is supplied. In client systems, only 5V"; on AMD EPYC
9004: "the only two types of memory listed as supported are RDIMM and 3DS RDIMM".

**S-DDR-32** IDT and Micron white paper, D. Malech et al., "DDR4 LRDIMMs Let You Have It All", 2016.
https://renesas.com/en/document/whp/idt-ddr4-lrdimms-let-you-have-it-all — full text. Quotes: "four DRAM data loads are
further reduced down to one data buffer load"; "the nine data buffers are physically located very close to the edge
connector, reducing data transmission stub length"; measured read-eye margins, RDIMM at 2400 MT/s: "1 2400 -159 159", "2
2400 -103 103", "3 2400 -51 56" (DPC, V-, V+ in mV); LRDIMM at 2400: "1 ... -164 159", "2 ... -122 117", "3 ... -80 84";
"3DPC LRDIMM bandwidth at 2400 MT/s is 8% higher than the 3DPC RDIMM bandwidth at 2133 MT/s" (135 vs 125 GB/s); glossary
"DB Bidirectional data buffer. Performs 4:1 load and isolated DRAMs from the motherboard"; "RCD ... Buffers and re-drives
command and address to the DRAMs".

**S-DDR-33** Micron press release "Micron MRDIMM Innovations Deliver Highest Performance and Lowest Latency Main Memory ...",
2024-07-16 (EEJournal reprint).
https://www.eejournal.com/industry_news/micron-mrdimm-innovations-deliver-highest-performance-and-lowest-latency-main-memory-to-accelerate-data-center-workloads
— full text. Quotes: "Up to 39% increase in effective memory bandwidth"; "Up to 40% latency improvements compared to RDIMMs";
"from 32GB to 256GB in standard and tall form factors (TFF)"; TFF "reduces DRAM temperatures by up to 20 degrees Celsius at
the same power and airflow"; "using 32Gb DRAM die enables 256GB TFF MRDIMMs to have the same power envelope as 128GB TFF
MRDIMMs using 16Gb die"; "35% improvement in performance over similar-capacity TSV RDIMMs".

**S-DDR-34** Tom's Hardware, "Micron shows massive 256GB DDR5-8800 memory sticks — High-capacity double-height 20-watt
MCRDIMM modules", 2024-03-22.
https://www.tomshardware.com/pc-components/ddr5/micron-shows-massive-256gb-ddr5-8800-memory-sticks-high-capacity-20-watt-mcrdimm-modules-for-next-generation-servers-come-in-different-flavors
— full text (curl). Quotes: "Both 256 GB MCRDIMMs are based on monolithic 32 Gb DDR5 ICs, but the tall one places 80 DRAM
chips on both sides of the module, whereas the standard one uses 2Hi stacked packages"; "the tall module consumes around
20W ... Micron's 128GB DDR5-8000 RDIMM consumes 10W at DDR5-4800"; "simultaneous retrieval of 128 bytes of data from both
ranks".

**S-DDR-35** Tom's Hardware, "Intel-certified 256 GB DDR5 stick could cut Xeon memory power by 18% ...", 2025-12-19.
https://www.tomshardware.com/pc-components/dram/intel-certified-256-gb-ddr5-stick-could-cut-xeon-memory-power-by-18-percent-saving-millions-of-dollars-a-32w-per-socket-reduction-could-save-millions-per-hyperscale-data-center
— full text (curl). Quotes: "256 GB DDR5 RDIMM based on 32 Gb memory devices"; "A single high-capacity DDR5 memory module
can consume up to 15W or even 25W ... a fully equipped 12-channel Xeon 6 memory subsystem can draw between 180W and 300W,
comparable to the CPU's power consumption"; "up to approximately 18% lower power consumption than previous 256 GB products"
(SK hynix claim).

**S-DDR-36** Tom's Hardware, "Micron announces 512GB DDR5-9200 memory modules with 16W power draw ...", 2026-09-16.
https://www.tomshardware.com/pc-components/dram/micron-announces-512gb-ddr5-9200-memory-modules-with-16w-power-draw-up-to-12tb-per-server-claims-60-percent-less-energy-intensive-than-four-128gb-modules
— full text (curl). Quotes: "stacks multiple DRAM dies vertically and connects them using through-silicon vias (TSVs)";
"16.0W for one 512GB module compared with the 44.2W total for four 128GB modules"; "standard 1.1V voltage"; "Samsung's 512GB
RDIMMs formally introduced in 2021"; "volume production ... second half of 2027"; "A 256GB DDR5-6400 RDIMM currently retails
for around $19,000".

**S-DDR-37** StorageReview, "Micron Shows a 512GB DDR5 RDIMM: 12TB per Dual-Socket Server at 9200 MT/s", 2026-09-15.
https://www.storagereview.com/news/micron-shows-a-512gb-ddr5-rdimm-12tb-per-dual-socket-server-at-9200-mt-s-volume-production-in-2h-2027
— full text. Quotes: "16W for the 512GB module against 44.2W for the four 128GB modules combined, a 63.8% reduction";
"roughly 31mW per gigabyte versus 86mW".

**S-DDR-38** Micron press release (iConnect007 reprint), "Micron First to Ship Critical Memory for AI Data Centers",
2024-05-01. https://iconnect007.com/article/140590/micron-first-to-ship-critical-memory-for-ai-data-centers/140587/ — full
text. Quotes: "monolithic 32Gb DRAM die-based 128GB DDR5 RDIMM memory in speeds up to 5,600 MT/s"; "more than 45% improved
bit density", "up to 22% improved energy efficiency", "up to 16% lower latency" than "competitive 3DS through-silicon via
(TSV) products" (vendor claims).

**S-DDR-39** JEDEC press release "JEDEC Publishes New CAMM2 Memory Module Standard", 2023-12-05 (Design & Reuse reprint).
https://us.design-reuse.com/news/55355/jedec-camm2-memory-module-standard.html — full text. Quotes: "JESD318: Compression
Attached Memory Module (CAMM2) Common Standard"; "DDR5 CAMM2s are intended for performance notebooks and mainstream desktops,
while LPDDR5/5X CAMM2s target a broader range of notebooks and certain server market segments"; "the pinouts for each
differ"; "The first connector half supports one DDR5 memory channel at 2.85mm height while the second half supports a
different DDR5 memory channel at 7.5mm height".

**S-DDR-40** Client clock driver, search snippets only: JESD82-531 "DDR5CK01" published "May 1, 2023", scope "CUDIMM,
CSODIMM and CAMM" (standards.globalspec.com/std/14604293/jesd82-531); JEDEC 2024-10-15 release on raw cards with clock
drivers: "JESD323" (CUDIMM) and "JESD324" (CSODIMM) "published earlier this year", CKD raises "DIMM data rates from 6400 Mbps
to 7200 Mbps in the initial version" and "targets up to 9200 Mbps" (BusinessWire 20241015781979); Kingston: "beginning with
the introduction of 6400MT/s DDR5, a Client Clock Driver (CKD) component must be added". Search snippet only. On
2026-12-15 (TV check §2) the globalspec, JEDEC and Kingston pages returned 403: the standard numbers stay snippet-only.
The 6400 MT/s threshold and the mechanism are now sourced in full text by S-DDR-51 and S-DDR-52 (Rambus).

**S-DDR-41** DRAMeXchange home page (TrendForce), read 2026-12-15. https://www.dramexchange.com/ — full text (curl).
Quotes: "DRAM Spot Price | Last Update: Dec.16 2026 11:00 (GMT+8) ... DDR5 16Gb (2Gx8) 4800/5600 | 66.00 | 37.00 | ... |
52.500 | -1.32 %"; "DDR4 16Gb (2Gx8) 3200 | 98.00 | 39.80 | ... | 68.500"; "Module Spot Price | Last Update:Dec.7 2026 ...
DDR5 RDIMM 32GB 4800/5600 | 1450.00 | 1280.00 | ... | 1365.000 | -12.78 %"; "DDR5 UDIMM 16GB 4800/5600 ... 243.667"
(USD per chip / per module; the page does not state the unit).

**S-DDR-42** DRAMeXchange quote for mid-2025, search snippet only: DDR5 16Gb (2Gx8) 4800/5600 spot "held steady at just US$6.01
on June 23, 2025".

**S-DDR-43** Network World, "Server memory prices could double by 2026 as AI demand strains supply", 2025-11-20.
https://www.networkworld.com/article/4093752/server-memory-prices-could-double-by-2026-as-ai-demand-strains-supply.html —
full text. Quotes: 64GB RDIMMs "could cost twice as much by the end of 2026 as they did in early 2025" (Counterpoint);
Samsung 32GB DDR5 modules "to $239 from $149 in September"; server DDR5 "around $1.50 per gigabit"; HBM "uses about three
times the wafer capacity of standard DRAM".

**S-DDR-44** TrendForce press release 2026-09-30 and TrendForce News 2026-08-17.
https://www.trendforce.com/presscenter/news/20260930-13258.html — full text: "Conventional DRAM contract prices are
projected to grow 10–15% QoQ in 4Q26"; "Server DRAM is therefore expected to remain undersupplied in 4Q26".
https://www.trendforce.com/news/2026/08/17/news-germany-ddr5-prices-near-5x-yoy-in-august-china-reportedly-sees-14-wow-jump-as-global-rally-continues/
— full text: server DRAM contract prices "13–18% QoQ in 3Q26"; "DDR5 24Gb and 16Gb climbed 14.29% to US$48 and US$40"
(Shenzhen spot, Aug 2026).

**S-DDR-45** TrendForce News, "DDR5 Prices Up 307% Since September ...", 2025-11-19.
https://www.trendforce.com/news/2025/11/19/insights-memory-spot-price-update-ddr5-prices-up-307-since-september-as-module-costs-poised-to-surge/
— full text. Quote: "the spot price of DDR5 2Gx8 chips has experienced sequential increases reaching 307%".

**S-DDR-46** SPD update, search snippet only: JEDEC JESD400-5D (2025-10-14) "adds support for memory modules executing up to
DDR5-9200 speeds" (TechPowerUp 341890 / BusinessWire 20251014223859).

**S-DDR-47** AMD blog "A Look Ahead: Extending Server Energy Efficiency with LPDDR5X Memory", 2026-04-06.
https://www.amd.com/en/blogs/2026/a-look-ahead--extending-server-energy-efficiency-with-lpddr5x-me.html — full text.
Quotes: DDR5 RDIMMs "offer high capacity ... but will typically consume more power and occupy larger physical space"; RAS:
"Server DRAM modules have proven on-die Error Correction Code ... supplemented by DIMM-level ECC"; "next generation RDIMMs
targeting over 8,000MT/s and JEDEC-standard MRDIMMs planned for 12,800MT/s and above"; LPDDR5X SOCAMM2 support with
"'Verano' available in 2027".

**S-DDR-48** ServeTheHome, "Welcome Back Intel: Xeon 6900P Reasserts Intel Server Leadership", page 2, 2024-09-24.
https://www.servethehome.com/welcome-back-intel-xeon-6900p-reasserts-intel-server-leadership/2/ — full text. Quote:
MRDIMMs reach "8800MT/s transfer rates up from 6400MT/s" by reading two ranks at once; technically "MCR DIMMs" for Xeon 6.

**S-DDR-49** Lead only, not re-verified: decode-chassis `data/tech_envelope.yaml` cites Micron "DDR5 SDRAM Core" data sheet
(avnet.com, 2024) "Table 183: Refresh Granularity tRFC1 and tRFC2 ... 410 ns ... 24Gb and 32Gb" as a search snippet. The
avnet URL returned HTTP 400 on 2026-12-15. Used only with tag `[estimate]` until a full-text source is found.
TV check 2026-12-15 (§3): still unconfirmed (micron.com copy also rejected). The only full-text place the 410 ns appears
is the simulator preset, Ramulator 2 `python/ramulator/dram/ddr5.py` (decode-chassis copy), `_resolve_nRFC`: "# DDR5
tRFC1 (all-bank refresh) from JEDEC"; "elif density <= 32768: tRFC_ns = 410" (a tool encoding, not a datasheet).
TV check 2026-12-16 (`docs/reviews/tv_check_2026-12-16.md` §1): **confirmed in full text** by S-DDR-54 (module maker's
data sheet, tRFC-by-density table and SPD of a 24 Gb-die module) and, for 16 Gb, S-DDR-55. This lead is superseded.

**S-DDR-50** Intel, product specifications, "Intel Xeon 6788P Processor (336M Cache, 2.00 GHz)" (a Xeon 6 6700P SKU).
http://www.intel.com/content/www/us/en/products/sku/241837/intel-xeon-6788p-processor-336m-cache-2-00-ghz/specifications.html
— accessed 2026-12-15, full text. Quotes: "Memory Types: DDR5(6400MT/s)"; "Maximum Memory Speed: 6400 MT/s". The page
does not list 1DPC/2DPC speeds.

**S-DDR-51** Rambus, "DDR5 Client Clock Driver" product page (no page date).
https://www.rambus.com/memory-interface-chips/ddr5-client-dimm-chipset/ddr5-ckd/ — accessed 2026-12-15, full text.
Quotes: "Client DIMMs at 6400 MT/s and above employ a CKD as part of their standard architecture to manage jitter and
close timing"; "The Rambus DDR5 CKD buffers the clock between the host controller and the DRAMs on DDR5 CUDIMMs and
CSODIMMs."; "Supports data rates to 9600 MT/s (CKD2) or 7200 MT/s (CKD1)."

**S-DDR-52** Rambus, "DDR5 Client DIMM Chipset" page (no page date).
https://www.rambus.com/memory-interface-chips/ddr5-client-dimm-chipset/ — accessed 2026-12-15, full text. Quotes: the CKD
"retimes and distributes the clock sent from the processor to the DRAM devices on the DIMM"; it "enables DDR5 client
DIMMs (CUDIMMs, CQDIMMs, and CSODIMMs) to operate at up to 9600 MT/s". Neither Rambus page lists CAMM2 as a CKD
application.

**S-DDR-53** Micron, "8Gb: x4, x8, x16 DDR4 SDRAM", Rev. L 9/17.
https://classes.engineering.wustl.edu/cse362/images/0/0c/8Gb_DDR4_SDRAM.pdf — accessed 2026-12-15, full text (11.7 MB
PDF, downloaded with curl, text extracted, file deleted). Quotes: Table 51 "tREFI and tRFC Parameters", columns 2Gb / 4Gb
/ 8Gb / 16Gb: "tRFC1 160 260 350 550 ns"; "tRFC2 110 160 260 350 ns"; "tRFC4 90 110 160 260 ns". A generic table across
densities that restates the JEDEC values (compare S-DDR-03, the shipping 16 Gb part: 350 ns).

**S-DDR-54** Advantech, SQRAM "SODIMM DDR5 5600 24GB" data sheet, SQR-SD5N24G5K6M, Rev 1.0, 2023-07-01.
https://advdownload.advantech.com/productfile/Downloadfile3/1-2LBYR4G/Advantech%20SQR-SD5N24G5K6M.pdf — accessed
2026-12-16, full text (PDF, downloaded with curl, text extracted, file deleted; TV check 2026-12-16 §1). Quotes: table
"tRFC parameter by Density", columns 8Gb / 16Gb / 24Gb / 32Gb: "tRFC1,min 195 295 410 410 ns"; "tRFC2,min 130 160 220
220 ns"; "tRFCsb,min 115 130 190 190 ns". The module is built from "Monolithic 24Gb" dies (SPD byte 4), and its SPD bytes
42–43 "SDRAM Minimum Refresh Recovery Delay Time (tRFC1min, tRFC1_slr min)" = "410ns" (0x019A). A module maker
restating the JEDEC table: [vendor spec], not [JEDEC]. An earlier Advantech RDIMM data sheet (SQR-RD5N32G4K8SZZB, Rev
1.1, 2022-12-01, https://advdownload.advantech.com/productfile/Downloadfile4/1-2BIYHUB/Advantech%20SQR-RD5N32G4K8SZZB.pdf)
has the same table with "TBD" in the 24/32 Gb columns, as in the 2020 JESD79-5 copy: values filled in later, not a
conflict.

**S-DDR-55** SK hynix, "16Gb DDR5 SDRAM" H5CG48AGBD data sheet, revision 1.0, July 2022.
https://atta.szlcsc.com/upload/public/pdf/source/20260310/4BFD91D0A9E0136810A4E47B630224DF.pdf — accessed 2026-12-16,
full text (TV check 2026-12-16 §1). Quotes: "Table 67 — tRFC parameters by device density": "Normal Refresh (REFab)
tRFC1(min) 295 ns"; "Fine Granularity Refresh (REFab) tRFC2(min) 160 ns"; "Same Bank Refresh (REFsb) tRFCsb(min) 130 ns".
Table 66: "tREFI 3.9 us" (0–85 °C). A second maker's datasheet for the 295 ns 16 Gb value (S-DDR-01, S-DDR-02).

---------------------------------------------------------------------------------------------------------------------

## Facts by type

Bandwidth arithmetic used throughout `[model]`: peak GB/s = data rate (MT/s) × data bits / 8 / 1000.
A 64-bit DDR5 channel (two 32-bit sub-channels): 4800 → 38.4, 5600 → 44.8, 6400 → 51.2, 8000 → 64.0, 8800 → 70.4,
9200 → 73.6, 12800 → 102.4 GB/s. DDR4-3200 64-bit channel: 25.6 GB/s. ECC bits are not counted.

### DDR4 SDRAM device (JESD79-4)
- VDD = VDDQ = 1.2 V `[vendor spec]` S-DDR-03 (DDR5: 1.1 V). VPP 2.5 V is the JEDEC value from memory; the Micron PDF line
  is garbled in extraction `[estimate]`.
- Data rates to 3200 MT/s; Micron -062E bin DDR4-3200 22-22-22, tAA = tRCD = tRP = 13.75 ns `[vendor spec]` S-DDR-03.
  "DDR4 has an upper limit of 3200 MT/s" `[press]` S-DDR-30.
- Banks: x4/x8 16 banks = 4 bank groups × 4; x16 8 banks = 2 × 4 `[vendor spec]` S-DDR-03.
- 8n prefetch, BL8 (burst chop 4) `[vendor spec]` S-DDR-03, S-DDR-19.
- Page size 512 B (x4), 1 KB (x8), 2 KB (x16) `[vendor spec]` S-DDR-03.
- Refresh: 8192 REF per 64 ms → tREFI 7.8 µs (≤ 85 °C); tRFC1 = 160/260/350/350 ns for 2/4/8/16 Gb (Micron) `[vendor spec]`
  S-DDR-03. Note: other sources quote 550 ns for 16 Gb DDR4 (search snippet, unsourced); Micron's own 16 Gb part is 350 ns.
- Max SDP die 16 Gb; max SDP DIMM 64 GB `[vendor spec]` S-DDR-19, S-DDR-30. 3DS DDR4 modules to 256/512 GB `[press]` S-DDR-30.
- Module bus: one 72-bit channel (64 data + 8 ECC) `[vendor spec]` S-DDR-19, S-DDR-31.

### DDR5 SDRAM device (JESD79-5, -5A, -5B, -5C; public summaries)
- Standard history: JESD79-5 July 2020 to 6400 MT/s `[JEDEC via press]` S-DDR-05; JESD79-5A Oct 2021: core timings to 6400,
  IO AC timings to 5600 `[JEDEC via press]` S-DDR-07; before 5C the maximum was 6800 `[JEDEC via press]` S-DDR-05, S-DDR-06
  (the 6800 step is attributed to JESD79-5B; edition not confirmed); JESD79-5C, 2024-04-17: to 8800 MT/s, PRAC added, PASR
  deprecated `[JEDEC via press]` S-DDR-05, S-DDR-06. DDR5-8800 CL62-62-62 (A grade) to CL78-77-77 (C grade) `[JEDEC via
  press, snippet]` S-DDR-08. DDR5-9200: SPD standard JESD400-5D (Oct 2025) covers modules "up to DDR5-9200" `[JEDEC via
  press, snippet]` S-DDR-46; JEDEC's DDR6 preview calls 9.2 GT/s the fastest DDR5 RDIMM speed JEDEC defines `[press]`
  S-DDR-10, S-DDR-11.
- Voltages: VDD = VDDQ = 1.1 V, VPP = 1.8 V; 1.1 V pseudo-open-drain I/O `[vendor spec]` S-DDR-01.
- Banks: x4/x8 32 banks = 8 bank groups × 4; x16 16 banks = 4 × 4 `[vendor spec]` S-DDR-01. DDR5 doubled bank groups, kept
  4 banks per group `[vendor spec]` S-DDR-02.
- Prefetch 16n; BL16 (BC8 option), BL32 option for x4 (128 B lines) `[vendor spec]` S-DDR-01, S-DDR-02.
- Page size 1 KB (x4, x8), 2 KB (x16) `[vendor spec]` S-DDR-01.
- Core timings: tAA = tRCD = tRP = 16.0 ns at 5600, 6400 and 7200 bins (CL 46, 52, 58) `[vendor spec]` S-DDR-01. DDR4-3200
  was 13.75 ns: latency in ns did not improve; the array is not faster, only the interface.
- Refresh: 8192 REF per 32 ms → tREFI 3.9 µs (0–85 °C), 1.95 µs (85–95 °C) `[vendor spec]` S-DDR-01, S-DDR-04.
  tRFC1 (all-bank) 295 ns, tRFC2 (fine-granularity) 160 ns, tRFCsb (same-bank) 130 ns at 16 Gb `[vendor spec]` S-DDR-02,
  S-DDR-04. 24/32 Gb tRFC1 ≈ 410 ns `[estimate]` S-DDR-49 (lead, not verified).
- Same-bank refresh: refreshes one bank in every bank group; the other 24 banks (16 Gb x4/x8: 8 groups × 3) keep working;
  Micron's simulation: +6 to 9 % throughput vs all-bank refresh, refresh latency adder 11.2 → 5.0 ns `[vendor spec]` S-DDR-02.
  (Micron's white paper says "remaining 12 banks" for a 16 Gb x4/x8 device; with 32 banks, refreshing 8 leaves 24. The 12
  figure fits a 4-bank-group picture; flagged in Conflicts.)
- On-die ECC: SEC, 128 data + 8 parity = 136-bit codeword, single-bit correction before data leave the die; plus error
  check and scrub (ECS), full scrub recommended within 24 h `[vendor spec]` S-DDR-02. Micron lists "On-die ECC (bounded
  fault)" and "ECC transparency and error scrub" `[vendor spec]` S-DDR-01. Overhead: 8/128 = 6.25 % extra cells `[model]`.
- DFE on DRAM receivers; Rx CTLE on CS/CA/DQS; duty-cycle adjuster; CS geardown ≥ 7200 MT/s `[vendor spec]` S-DDR-01.
- RowHammer: RFM, adaptive RFM, directed RFM (Micron 16 Gb) `[vendor spec]` S-DDR-01; PRAC in JESD79-5C `[JEDEC via press]`
  S-DDR-05.
- Densities: 8, 16, 24, 32 Gb shipping; 64 Gb defined `[vendor spec]` S-DDR-04, S-DDR-30; AMD: "DDR5 brings higher DRAM
  device densities (24 Gb and 32 Gb devices)" `[vendor spec]` S-DDR-20. Monolithic 32 Gb shipping in 128 GB RDIMMs since
  May 2024 `[vendor spec]` S-DDR-38. 3DS stacks up to 16 high addressable (CID0-3) `[vendor spec]` S-DDR-01.
- Per-device peak at 6400 MT/s `[model]`: x4 3.2 GB/s, x8 6.4 GB/s, x16 12.8 GB/s.
- Device read energy, worst-case datasheet limits, DDR5-6400 x8 `[estimate]` from S-DDR-01: VDD (238 − 92) mA × 1.1 V = 161 mW,
  VDDQ (246 − 72) mA × 1.1 V = 191 mW, VPP (10 − 8) mA × 1.8 V = 4 mW → 356 mW / 51.2 Gb/s ≈ 7 pJ/bit above standby
  (core ≈ 3.1, I/O ≈ 3.7). IDD limits are guaranteed maxima, IDDQ is measured into a test load: treat as an upper bound.
  Active standby (IDD3N + IDDQ3N + IPP3N) ≈ 101 + 79 + 14 = 195 mW per x8 die (max) `[estimate]`.

### DDR6 (in development; JEDEC preview 2026-11-18)
- Status: preliminary; "reflect current JEDEC DDR6 development plans rather than a finalized standard" `[JEDEC via press]`
  S-DDR-10. Commercialization expected 2028–2029 or later `[press]` S-DDR-11; "Many believe 2029" `[press]` S-DDR-12.
- RDIMM start 12.8 GT/s, roadmap 14.4 GT/s and beyond `[JEDEC via press]` S-DDR-09, S-DDR-10, S-DDR-11.
- Data bus 96 DQ per module vs 64 (+50 %) `[JEDEC via press]` S-DDR-09, S-DDR-10. Organized in pseudo-channels; Tom's
  Hardware says four 24-bit sub-channels `[press]` S-DDR-12; STH says width/count not stated `[press]` S-DDR-09.
- Die density to 128 Gb (DDR5: 64 Gb) `[JEDEC via press]` S-DDR-09, S-DDR-10; 2× bank count `[press]` S-DDR-12.
- Module length 74 mm vs 133 mm for DDR5 `[JEDEC via press]` S-DDR-10, S-DDR-12. VSS-terminated I/O (DDR5 terminates to
  VDDQ) `[JEDEC via press]` S-DDR-09. Form factors: RDIMM, UDIMM, possibly CAMM `[JEDEC via press]` S-DDR-10.
- Peak per module `[model]`: 12.8 GT/s × 96 / 8 = 153.6 GB/s; 14.4 → 172.8 GB/s; vs DDR5-9200 73.6 GB/s.

### DDR4 RDIMM and LRDIMM (context for DDR5)
- RDIMM: RCD "buffers and re-drives command and address to the DRAMs"; data lines go straight from DRAM to the connector
  `[vendor spec]` S-DDR-32. LRDIMM: RCD + 9 data buffers; "4:1 load" reduction; buffers near the edge connector shorten
  stubs `[vendor spec]` S-DDR-32.
- Measured data-eye margin (DRAM reads, V+), DDR4 32 GB 2Rx4 at 2400 MT/s: RDIMM 159 mV (1DPC), 103 mV (2DPC), 56 mV
  (3DPC); LRDIMM 159, 117, 84 mV `[paper/vendor white paper]` S-DDR-32. 3DPC: RDIMM limited to 2133 MT/s (125 GB/s
  measured, 2 sockets × 4 ch), LRDIMM 2400 MT/s (135 GB/s, +8 %) `[vendor spec]` S-DDR-32.

### DDR5 UDIMM and SODIMM (client)
- Same two 32-bit sub-channels (non-ECC: 2 × 32 bits; ECC UDIMM: commonly EC4, 2 × 36) `[press]` S-DDR-30, S-DDR-31.
- PMIC on module fed from 5 V (servers 12 V) `[vendor spec]` S-DDR-30, S-DDR-31.
- DDR5 DIMM length 133 mm, 288 pins `[press]` S-DDR-10, S-DDR-12. SODIMM length ≈ 70 mm (DDR6's 74 mm is "only 6 % longer
  than DDR5 SO-DIMM") `[press]` S-DDR-12.
- No clock buffer: the host clock goes to every DRAM; this is why CKD appears at 6400 (below).

### DDR5 CUDIMM and CSODIMM (clock-driver client modules)
- JESD82-531 DDR5CK01 client clock driver (May 2023); JESD323 CUDIMM and JESD324 CSODIMM module standards (2024); CKD
  required from DDR5-6400; first version raises rates from 6400 to 7200, later versions target 9200 `[JEDEC via press,
  snippet]` S-DDR-40.
- The CKD re-drives only the clock (not command/address as an RCD does) `[estimate]` from the scope in S-DDR-40 and S-DDR-19.

### DDR5 CAMM2
- JESD318, published 2023-12-05, one standard for DDR5 and LPDDR5/5X CAMM2; common connector, different pinouts; DDR5
  CAMM2 for performance notebooks and mainstream desktops `[JEDEC]` S-DDR-39.
- A dual-channel DDR5 CAMM2 or two stacked single-channel CAMM2s (2.85 mm and 7.5 mm) `[JEDEC]` S-DDR-39. Capacities 8–128 GB
  reported `[press, snippet]` (TechSpot, not opened).
- Compression-attached, lies flat: shorter, stub-free path than a SODIMM socket (mechanism, `[estimate]`).

### DDR5 RDIMM
- Two independent 40-bit sub-channels = 32 data + 8 ECC each, 80 bits per module (EC8, "10x4"); EC4 variant 2 × 36 ("9x4")
  exists; servers favour 10x4 `[vendor spec/press]` S-DDR-19, S-DDR-30, S-DDR-31.
- ECC overhead `[model]`: DDR4 RDIMM 8/64 = 12.5 %; DDR5 EC8 16/64 = 25 %; DDR5 EC4 8/64 = 12.5 %.
- Device count `[model]`: 1Rx4 EC8 = 20 DRAMs (10 per sub-channel); 2Rx4 = 40; with 16 Gb dies 2Rx4 = 64 GB, with 32 Gb
  dies 2Rx4 = 128 GB; 1Rx8 EC8 = 10 DRAMs. STH shows "five chips on either side" per rank for x8 ECC `[press]` S-DDR-31.
- RCD: provides CA and clocks to the DRAMs; reduces CA loading seen by the host; four output clocks per side (Rambus)
  `[vendor spec]` S-DDR-18, S-DDR-19. RCD generations (Rambus tiers): 4800, 5600, 6400, 7200, 8000, 9600 MT/s
  `[vendor spec]` S-DDR-18. JEDEC standard for the DDR5 RCD: JESD82-511 (DDR5RCD01) family — number from the task brief and
  JEDEC naming; not confirmed in a public page this session `[estimate]`.
- PMIC on DIMM (12 V input, generates 1.1 V etc.); SPD hub (I3C) + 2 temperature sensors `[vendor spec]` S-DDR-19, S-DDR-31.
- Module speeds on platforms: 4800 (EPYC 9004, Xeon 4th gen) → 6400 (EPYC 9005, Xeon 6) → 8000 (EPYC 9006, select Xeon 6700P
  from Aug–Sep 2026, 1DPC) `[vendor spec/press]` S-DDR-20, S-DDR-23, S-DDR-25, S-DDR-26. 9200 MT/s: Micron 512 GB RDIMM,
  volume 2H 2027 (announced) `[vendor spec via press]` S-DDR-36.
- Capacities: 16–256 GB with monolithic dies (256 GB needs 80 dies of 32 Gb incl. ECC: either 80 packages on a tall board or
  2-high stacked packages on a standard one, S-DDR-34) `[press]` S-DDR-35; 48/96 GB from 24 Gb dies `[press]` S-DDR-30.
- Power: "up to 15W or even 25W" for a high-capacity module; 12-channel Xeon 6 memory 180–300 W `[press]` S-DDR-35. Micron
  128 GB RDIMM: 44.2 W / 4 = 11.05 W each (vendor test conditions) `[vendor spec via press]` S-DDR-36, S-DDR-37; Micron
  128 GB DDR5-8000 RDIMM "10W at DDR5-4800" `[press]` S-DDR-34.
- Price: see Price section.

### DDR5 3DS RDIMM (TSV-stacked packages)
- Dies stacked in one package, connected by TSVs; only the bottom die drives the bus (one electrical load per package)
  `[estimate]` (mechanism; JEDEC 3DS); stack height up to 16 addressable via CID0-3 `[vendor spec]` S-DDR-01.
- 3DS refresh can stagger logical ranks: tRFC to a different logical rank = tRFC/3 `[vendor spec]` S-DDR-04.
- Products: Samsung 512 GB RDIMM introduced 2021 `[press]` S-DDR-36; Micron 512 GB DDR5-9200 RDIMM, 16 W, volume 2H 2027
  `[vendor spec via press]` S-DDR-36, S-DDR-37; capacity up to 2 TB per DIMM possible "with 3D stacking" `[press]` S-DDR-30.
- Trade-off: monolithic 32 Gb 128 GB RDIMM vs 3DS: +45 % bit density, +22 % energy efficiency, −16 % latency (vendor claim)
  `[vendor spec]` S-DDR-38. AMD: "3DS RDIMM reaches larger per-module sizes" `[vendor spec]` S-DDR-20.

### DDR5 LRDIMM
- Not listed by AMD EPYC 9004 (only "RDIMM and 3DS RDIMM") `[press]` S-DDR-31; Intel SPR board docs list RDIMM, 3DS RDIMM,
  9x4 RDIMM only (search snippet). No DDR5 LRDIMM product found in this search `[estimate]`. Why: see Mechanisms.

### DDR5 MRDIMM gen 1 (8800 MT/s; Intel "MCR DIMM" lineage)
- Host 8800 MT/s from two ranks at 4400 MT/s each `[model]` (rate / 2, same principle as S-DDR-20); Xeon 6900P 12 channels
  up to 8800 MT/s MRDIMM (6400 RDIMM) `[vendor spec]` S-DDR-24, S-DDR-27; 12 × 70.4 = 844.8 GB/s per socket `[vendor spec]`
  S-DDR-22.
- Status: shipping with Xeon 6900P since late 2024 `[press]` S-DDR-48; Micron sampling 32–256 GB in July 2024 `[vendor spec]`
  S-DDR-33. JEDEC announced the MRDIMM project in July 2024 `[JEDEC]` S-DDR-13; AMD calls Intel's 8800 modules
  "pre-standard" `[vendor spec]` S-DDR-20 (conflict, below).
- Vendor claims: +39 % effective bandwidth, up to 40 % lower (loaded) latency vs RDIMM `[vendor spec]` S-DDR-33.
- Capacity: up to 256 GB per module `[press]` S-DDR-15.

### DDR5 MRDIMM gen 2 (12800 MT/s)
- Logic: JESD82-552 DDR5MDB02 published (spring 2026); JESD82-542 DDR5MRCD02 to follow; module standard nearing completion
  (May 2026) `[JEDEC via press]` S-DDR-14, S-DDR-15, S-DDR-20.
- Host 12800 MT/s from two ranks at ~6400 MT/s `[vendor spec]` S-DDR-20; 102.4 GB/s per channel `[vendor spec]` S-DDR-20.
- Chip count: 1 MRCD + 10 MDB per module (Rambus) `[vendor spec]` S-DDR-16, S-DDR-17.
- Platforms: AMD EPYC 9006 "Venice" SP7, 16 channels, 1,638.4 GB/s per socket, first to support 12800 (Nov 2026)
  `[vendor spec]` S-DDR-22; Xeon 6900P gets Gen2 modules at 8800 only, Q1 2027 `[press]` S-DDR-25, S-DDR-26.
- Measured: STREAM Triad 2 × EPYC 9996: 1,201 GB/s (DDR5-8000, 59 % of 2,048 peak) → 1,901 GB/s (MRDIMM-12800, +58 %)
  `[press]` S-DDR-28; MRDIMM-12800 peak 2 × 1,638.4 = 3,277 GB/s → 58 % efficiency `[model]`.
- Power: "an MRDIMM draws somewhat more power than a comparable RDIMM" `[vendor spec]` S-DDR-20. Cost: premium $/GB
  `[vendor spec]` S-DDR-20.
- Phoronix 8800 vs 12800 on Venice: largest app gain ≈ 26 % (HPCG); many apps small `[press, snippet]` S-DDR-29.

### DDR5 MRDIMM gen 3
- In development at JEDEC JC-45 `[JEDEC via press]` S-DDR-14, S-DDR-15. Press paraphrase of Intel roadmap: 17,600 MT/s by
  2029–2030 `[press]` S-DDR-26. Planned; no spec published.

### Tall-form-factor (TFF) MRDIMM
- JEDEC plan: "twice the number of DRAM single-die packages" without 3DS `[JEDEC]` S-DDR-13; MRCD/MDB support "four ranks"
  `[vendor spec]` S-DDR-16.
- Micron 256 GB TFF: 80 monolithic 32 Gb DRAMs, ≈ 20 W `[press]` S-DDR-34; DRAM up to 20 °C cooler at same power/airflow
  `[vendor spec]` S-DDR-33; needs 2U+ chassis `[vendor spec]` S-DDR-20.
- Check `[model]`: 80 × 32 Gb = 320 GB raw = 256 GB data + 64 GB ECC (25 %, EC8). Consistent.

### Server platforms (memory side)
| Platform | Channels/socket | RDIMM 1DPC | 2DPC | MRDIMM | Peak GB/s/socket | Max capacity/socket | Source |
|---|---|---|---|---|---|---|---|
| AMD EPYC 9004 (2022) | 12 | 4800 | — | — | ~460 | — | S-DDR-20 |
| AMD EPYC 9005 Turin (2024) | 12 | 6400 | (lower; not in datasheet) | none | 614 | 6 TB (2DPC) | S-DDR-23, S-DDR-20 |
| AMD EPYC 9006 Venice SP7 (2026) | 16 (1DPC) | 8000 | — | 12800 (Gen2) | 1,024 / 1,638 | 4 TB (16 × 256 GB) | S-DDR-20, S-DDR-21, S-DDR-22, S-DDR-28 |
| AMD EPYC 9006 SP8 | 8 | — | — | 12800 (1DPC) | ~819 `[model]` | — | S-DDR-20 |
| Intel Xeon 6900P Granite Rapids-AP (2024) | 12 | 6400 | — | 8800 (Gen1; Gen2 at 8800 Q1 2027) | 614 / 845 | 1.5 TB tested (12 × 64 GB per socket, 2S config); max not found | S-DDR-24, S-DDR-27, S-DDR-22 |
| Intel Xeon 6700P Granite Rapids-SP | 8 | 6400; 8000 on select SKUs (2026) | 5200 | 8000 MRDIMM seen in a SPEC config | 410–512 `[model]` | 4 TB (2DPC, 16 × 256 GB; from 8 TB 2S config) | S-DDR-25, S-DDR-27, S-DDR-24, S-DDR-22 |

Bandwidth per core (AMD's own table): 5.3 GB/s (2017) → 3.2 (DDR4-3200, 64 cores) → 4.8 (DDR5-4800, 96) → 3.2 (DDR5-6400,
192) → 4.0 (DDR5-8000, 256) → 6.4 (MRDIMM-12800, 256) `[vendor spec]` S-DDR-20.

### Price (dated)
- DDR5 16 Gb chip spot: US$6.01 on 2025-06-23 (≈ $3.0/GB) `[press, snippet]` S-DDR-42 → US$52.50 average on 2026-12-16
  (≈ $26.3/GB), ≈ 8.7× `[press]` S-DDR-41. DDR5 2Gx8 spot +307 % Sept–Nov 2025 `[analyst estimate]` S-DDR-45.
- DDR4 16 Gb 3200 chip spot US$68.50 on 2026-12-16 (≈ $34/GB): end-of-life DDR4 now costs more per bit than DDR5
  `[press]` S-DDR-41.
- DDR5 RDIMM 32 GB module spot average US$1,365 on 2026-12-07 (≈ $42.7/GB) `[press]` S-DDR-41.
- Server DDR5 ≈ $1.50/Gb (≈ $12/GB) in Nov 2025; Samsung 32 GB DDR5 module $149 → $239 (Sept 2025) `[analyst estimate]`
  S-DDR-43. 64 GB RDIMM "could cost twice as much by the end of 2026 as ... in early 2025" (Counterpoint) `[analyst estimate]`
  S-DDR-43.
- 256 GB DDR5-6400 RDIMM retail ≈ $19,000 (Sept 2026, ≈ $74/GB) `[press]` S-DDR-36.
- Contract: server DRAM +13–18 % QoQ in 3Q26; conventional DRAM +10–15 % QoQ in 4Q26; server DRAM undersupplied
  `[analyst estimate]` S-DDR-44.
- Causes cited: wafer shift to HBM (≈ 3× wafer per bit), AI server demand including LPDDR-based platforms `[analyst estimate]`
  S-DDR-43.

---------------------------------------------------------------------------------------------------------------------

## Mechanisms (for the script; correct to an architect's eye)

**Channel, sub-channel, rank, bank group, bank.** A *channel* is one independent command/address bus plus its data bus,
driven by one memory-controller port. DDR4 has one 64-bit (72 with ECC) channel per DIMM. DDR5 splits the DIMM into two
independent 32-bit (40 with ECC) *sub-channels*, each with its own command/address from the RCD (S-DDR-19, S-DDR-31). A
*rank* is the set of DRAM chips that together fill the data width and respond to the same chip-select (e.g. ten x4 chips
make a 40-bit sub-channel rank). Inside each chip, *banks* are independent arrays (each with its own row buffer); DDR5 x4/x8
chips have 32 banks in 8 *bank groups* (S-DDR-01). Bank groups exist because back-to-back column accesses to the same group
must wait tCCD_L (the shared group data path must recover), while accesses to different groups need only tCCD_S, which
matches the burst time; tCCD_L can be nearly 2× tCCD_S (S-DDR-02). More groups → more chances to alternate → the pins stay
busy at high data rates.

**Prefetch and burst.** The DRAM array runs at a few hundred MHz; the pins at gigatransfers. Each column access fetches
n bits per DQ pin at once (*prefetch*: 8n DDR4, 16n DDR5) and serializes them as a *burst* (BL8, BL16). DDR5 needed 16n to
keep the array's column cycle roughly constant while the pin rate doubled. BL16 × 32 bits = 64 B, exactly one cache line,
which is why the 64-bit DDR4 channel could be split into two 32-bit sub-channels without changing the access size
(S-DDR-02, S-DDR-31). Result: two independent 64 B requests in flight per DIMM.

**Why latency did not improve.** tAA = tRCD = tRP = 16 ns on DDR5-5600/6400/7200 (S-DDR-01) against 13.75 ns on DDR4-3200
(S-DDR-03): row activation and sensing are set by bitline RC, not by the interface. Each generation buys bandwidth through
parallelism (prefetch, banks, sub-channels), not faster cells.

**Refresh.** DRAM cells leak; every row must be rewritten within the retention window: 64 ms (DDR4), 32 ms (DDR5) below
85 °C, half that above (S-DDR-01, S-DDR-03). The controller issues 8192 REF commands per window (tREFI 7.8 µs DDR4, 3.9 µs
DDR5); each REF blocks the targeted banks for tRFC. Time lost to all-bank refresh `[model]`: DDR4 16 Gb (Micron) 350/7800
= 4.5 %; DDR5 16 Gb 295/3900 = 7.6 %; DDR5 24/32 Gb ≈ 410/3900 ≈ 10.5 % `[estimate, S-DDR-49]`; doubled above 85 °C. tRFC grows
with density because more rows per REF must be refreshed and charge-pump/peak current limits how many at once. DDR5's
same-bank refresh blocks one bank per group (130 ns at 16 Gb) while the rest keep working: +6–9 % throughput (S-DDR-02).
3DS stacks stagger refresh across logical ranks (tRFC/3 to a different logical rank, S-DDR-04).

**On-die ECC vs system ECC.** DDR5 cells are small enough that some single-bit faults are expected inside the die; on-die
ECC (SEC over 128+8 bits) corrects them inside the chip before data leave (S-DDR-02). It does not protect the bus or a whole
failed chip. System (side-band) ECC adds extra DRAM chips: 8 ECC bits per 32-bit sub-channel (EC8) (S-DDR-31). Chipkill-style
single-device data correction (SDDC): with x4 chips and EC8, each sub-channel is 10 chips (8 data + 2 ECC); one failed x4
chip corrupts 4 bits per beat × 16 beats = 64 bits of the 640-bit burst, which a symbol code using the 128 check bits can
locate and correct `[estimate]` (standard Reed-Solomon reasoning; AMD confirms "full single-device data correction on DDR5
RDIMM and MRDIMM", S-DDR-21). With x8 chips a sub-channel is 5 chips (4 + 1); one chip carries 8 bits per beat, as many as
all the check bits, so whole-chip correction is not possible with EC8 x8 `[estimate]`. Hence servers use x4: chipkill
plus twice as many chips per rank, i.e. twice the capacity per rank for a given die. Cost: DDR5 EC8 spends 25 % extra DRAM
on ECC, double DDR4's 12.5 % (`[model]`), because the narrower sub-channel needs proportionally more check bits.

**Why multi-drop limits speed.** A DDR data line is a bus: with two DIMMs per channel (2DPC) the line passes the first slot
on its way to the second; each slot adds a connector, a stub, and the input capacitance of the DRAMs or buffers behind it.
Stubs reflect; capacitance slows edges; the eye at the receiver shrinks. Measured DDR4 at 2400 MT/s: the read-eye margin
fell from 159 mV (1DPC) to 103 mV (2DPC) to 56 mV (3DPC) for RDIMMs (S-DDR-32). Platforms therefore derate: Xeon 6700P
6400 (1DPC) → 5200 (2DPC) (S-DDR-27, S-DDR-25); new top speeds (8000, MRDIMM) are 1DPC only (S-DDR-25, S-DDR-20), and
EPYC 9006 SP7 is 16 channels at 1DPC (S-DDR-28). Point-to-point (1DPC) trades capacity for speed; vendors buy capacity back
with more channels and bigger DIMMs.

**What the RCD does (RDIMM).** Command/address and clock go from the host to one RCD on the module, which re-times
(registers) them and re-drives them to the DRAMs on each sub-channel (S-DDR-18, S-DDR-19, S-DDR-32). The host's CA line
then sees one load per DIMM instead of 10–40 DRAM inputs: this is what lets CA run at speed with many chips. Cost: added latency (about one clock, `[estimate]`), RCD power, and the RCD must be qualified for each speed grade (a new RCD generation per 800 MT/s step:
4800 … 9600, S-DDR-18). The data lines are NOT buffered on an RDIMM: each DQ still connects to one chip per rank, so ranks on
the same DIMM and DIMMs on the same channel all load the data bus.

**What the data buffer does (LRDIMM).** An LRDIMM adds data buffers (DDR4: 9, one per byte lane) between the connector and
the DRAMs. Each re-drives the data so the host sees one load per DIMM on DQ too ("4:1 load" for 4 ranks), and the buffer sits
at the edge connector, shortening stubs (S-DDR-32). It bought capacity (4 ranks / 3DPC) at higher speed (2400 vs 2133 at
3DPC) at the cost of buffer latency, power and price (S-DDR-32).

**Why LRDIMM faded in DDR5 `[estimate]`.** (1) DDR5 platforms moved to 1DPC or 2DPC, with no 3DPC, so the multi-load problem
LRDIMM solved shrank. (2) Capacity came from die density (16 → 24 → 32 Gb monolithic) and 3DS stacking, where the TSV stack
presents a single load per package (S-DDR-30, S-DDR-38). (3) The buffer adds latency, power and cost on every access. AMD
EPYC 9004 listed only RDIMM and 3DS RDIMM (S-DDR-31). The data-buffer idea returned in MRDIMM, now to gain bandwidth, not
capacity.

**Why MRDIMM doubles the host rate.** An MRDIMM puts two ranks behind multiplexing data buffers (MDB, 10 per module) and a
multiplexing RCD (MRCD) (S-DDR-16). The MRCD addresses the two ranks on alternate clock cycles (Rambus product text, search snippet only); both ranks run at
the native DRAM rate (e.g. 6400 MT/s); the MDBs interleave the two 64-byte bursts onto the host bus at twice that rate
(12800 MT/s) (S-DDR-16, S-DDR-20). The DRAM chips are standard DDR5 dies at a rate they already meet; only the short,
point-to-point host link to the buffer runs at 12.8 GT/s, which a single re-driving buffer load can support. Result: 2× bandwidth
per channel with the same pins, DIMM form factor and DDR5 protocol (S-DDR-13, S-DDR-20). Costs: 11 extra chips per module
(power: "somewhat more" than RDIMM; S-DDR-20), price premium, 1DPC only, platform support (S-DDR-20), and both ranks must be
active together (half the rank-level parallelism visible to the host `[estimate]`). Unloaded latency ≈ RDIMM; loaded latency
improves because the channel saturates later (S-DDR-20, S-DDR-33).

**What the CKD does (CUDIMM/CSODIMM).** On unbuffered client modules the host clock fans out to all DRAMs over a long, loaded
trace. A client clock driver re-drives (and cleans up) only the clock on the module (S-DDR-40); CA and DQ stay unbuffered.
Required from DDR5-6400; enables 7200 and more (S-DDR-40).

**Why the PMIC moved onto the DIMM.** DDR5 regulates its own 1.1 V rails on the module from 12 V (servers) or 5 V (clients)
(S-DDR-19, S-DDR-30). Regulating close to the DRAMs reduces IR drop and noise at high current and lets each DIMM provision its
own power (S-DDR-19). Cost: a PMIC on every module and its heat on the DIMM.

**Why DFE on DDR5 DRAM.** At 4800+ MT/s through a socket, a DIMM PCB and package, inter-symbol interference closes the eye; a
decision-feedback equalizer subtracts the residue of previous bits at the DRAM's receiver (S-DDR-01 lists DFE). Mechanism
`[estimate]`; tap count not verified publicly this session.

**3DS (TSV stacking).** 2–16 DDR5 dies in one package, one die (the primary) talks to the bus; others connect through TSVs
(S-DDR-01: up to 16H; S-DDR-36). Capacity per package grows without adding bus loads. Costs: TSV process and test, yield,
extra latency and refresh complexity; monolithic 32 Gb beats 3DS 16 Gb on density, energy and latency per vendor claims
(S-DDR-38). 3DS remains the route to 256–512 GB and beyond (S-DDR-36).

---------------------------------------------------------------------------------------------------------------------

## Conflicts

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
8. **DDR4 16 Gb tRFC: 350 vs 550 ns.** Resolved by the TV check of 2026-12-15 (§3); both values are in full-text Micron
   datasheets. 550 ns is the generic (JEDEC-table) 16 Gb value: Micron 8 Gb DDR4 datasheet, Rev. L, Table 51, "tRFC1 160
   260 350 550 ns" (S-DDR-53). 350 ns is Micron's own shipping 16 Gb die: 16 Gb DDR4 datasheet, Rev. H, Table 52, "tRFC1
   160 260 350 350 ns" (S-DDR-03). Neither is wrong. If a DDR4 16 Gb figure is ever shown, say "350 ns for one maker's
   16 Gb part (the standard table allows 550 ns)". The script uses only DDR5 figures.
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

## Story hooks

1. **The latency that never moved.** DDR4-3200 tRCD 13.75 ns; DDR5-6400 16.0 ns; DDR5-7200 16.0 ns (S-DDR-01, S-DDR-03).
   Every DDR generation doubles bandwidth by doing more in parallel (prefetch, bank groups, sub-channels) while the array
   itself stays at about the same speed. The interface is the only thing getting faster.
2. **Each extra DIMM on a wire costs speed.** Measured eye margin 159 → 103 → 56 mV for 1, 2, 3 DIMMs per channel (S-DDR-32);
   today's fastest server memory (DDR5-8000, MRDIMM-12800) runs only at one DIMM per channel (S-DDR-25, S-DDR-28). The bus
   that made "just add a DIMM" possible is what DDR is slowly giving up.
3. **A buffer that was invented for capacity came back for bandwidth.** LRDIMM data buffers isolated ranks to add capacity
   (DDR4); DDR5 dropped LRDIMM; MRDIMM brought the buffer back so two ranks at 6400 can look like one channel at 12800
   (S-DDR-16, S-DDR-20, S-DDR-32). The DRAM chips are unchanged; only 11 logic chips are added.
4. **DDR5 pays twice as much for ECC.** Splitting the DIMM into two 32-bit sub-channels to fit 64 B bursts means 8 check bits
   per 32 instead of per 64: 25 % extra DRAM instead of 12.5 % (S-DDR-31) `[model]`. Servers pay it for chipkill (x4).
5. **Bandwidth per core went backwards.** AMD's own table: 5.3 GB/s per core (2017) → 3.2 (2024, 192 cores at DDR5-6400) →
   6.4 only with MRDIMM-12800 on 16 channels (S-DDR-20). Core counts outran the DDR bus; the industry answered with more
   channels, then multiplexed ranks.
6. **Bigger dies are cheaper per bit but steal more time for refresh.** tRFC 295 ns at 16 Gb vs ≈ 410 ns at 32 Gb, every 3.9
   µs: 7.6 % → ≈ 10.5 % of the time a rank is blocked, doubled above 85 °C (S-DDR-01, S-DDR-02, S-DDR-49) `[model]`.
7. **One 512 GB stick at 16 W vs four 128 GB sticks at 44 W** (S-DDR-36, S-DDR-37): DRAM power is mostly per module overhead
   (PMIC, RCD, I/O, background), not per bit; capacity is cheapest in power when stacked behind one interface.
8. **DDR4 now costs more per bit than DDR5.** Dec 2026 spot: DDR4 16 Gb $68.50, DDR5 16 Gb $52.50 (S-DDR-41). And DDR5 spot rose
   ≈ 8.7× in 18 months ($6.01 → $52.50 per 16 Gb chip, S-DDR-42, S-DDR-41), driven by wafers moving to HBM (S-DDR-43).
9. **A memory standard that ran out of pins goes wider and shorter.** DDR6 preview: 96 data lines instead of 64, on a 74 mm
   module instead of 133 mm (S-DDR-10). After 25 years of 64-bit DIMMs, the next one breaks the width.
10. **The same DDR5 die ends up in a gaming CUDIMM, a 128 GB RDIMM and a 12.8 GT/s MRDIMM** `[estimate]`: the module
    and its buffers (CKD, RCD, MRCD + MDB, PMIC), not the DRAM, decide speed, capacity and RAS.

---------------------------------------------------------------------------------------------------------------------

## Gaps

- JEDEC primary pages (jedec.org) and BusinessWire returned 403; standard numbers for the DDR5 RCD (JESD82-511), gen-1
  MRCD/MDB (presumably JESD82-541/-551) and the JESD79-5 edition that added 9200 MT/s were not confirmed in a public page.
- DDR5 tRFC at 24/32 Gb (≈ 410 ns) not confirmed in a full-text source (S-DDR-49 lead only).
- No public measured per-DIMM power vs bandwidth curve for DDR5 RDIMM or MRDIMM; module-level pJ/bit not public. Only
  vendor single-point figures (10, 11, 16, 20 W) and worst-case IDD limits.
- Xeon 6900P DPC support and max capacity per socket not found in a full-text source (only a 12 × 64 GB tested config).
- EPYC 9005 2DPC speed: datasheet lists only 1DPC speed; 2DPC speed not found in a full text this session.
- DDR5 x4 chipkill mechanism: no vendor document opened that states the code; the explanation is our arithmetic.
- DFE tap count, DDR5 SODIMM pin count (262) and length: from memory, not verified.
- DDR5 contract $/GB by module capacity (e.g. 64 GB RDIMM contract price in 4Q26) not public; only spot and analyst
  forecasts (Citi forecast $873 → $1,586 for 64 GB in 2026 seen only as an unverified snippet; not used).
- Web-search budget ran out before CKD/CUDIMM and CAMM2 capacity claims could be opened in full text.
