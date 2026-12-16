# HBM family: landscape notes (family code HBM)

Compiled 2026-12-15 for the memory video (Phase 1, landscape). Public information only. Tags follow AGENTS.md.
Access levels: **full text** = page fetched and read; **reprint** = full text of a press release on a third-party site;
**search snippet only** = seen only in search-engine results (re-open before it goes on screen).

## Sources

(in progress)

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
  search snippet only (403 on fetch). Quote: "bump pitches greater than 90 µm and channel reaches up to 20 mm"; "the
  price for this is a significantly more complex base die".
- **S-HBM-06** XenoSpectrum, "SPHBM4 ..." https://xenospectrum.com/en/sphbm4-jedec-hbm4-standard-ai-memory-packaging/
  (2026-07-08). Access: full text. Quote: "Each SPHBM4 channel has a 16-bit DDR data bus" ... "four times faster than
  the corresponding HBM4 channel's 64-bit data bus".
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
