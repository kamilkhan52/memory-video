# Landscape research brief (common to all family agents)

Project: a ~30-minute explainer video on the **system-level trade-offs of memory types** (DDR, GDDR, LPDDR, LPCAMM2,
SOCAMM, HBM, DIMM variants, CXL, and more). Audience: engineers; a memory engineer must find no error, a non-memory
engineer must follow. Your job is one family of the landscape: collect sourced, tagged facts.

## Deliverables (write both files; overwrite if present)
1. `~/memory-video/docs/sources/<family>.md` with:
   - **Sources** list, numbered `S-<FAM>-01`, `S-<FAM>-02`, …: title, publisher, URL, date, access level
     (full text | abstract only | search snippet only), and a short exact quote for each number you take from it.
   - **Facts by type**: for each memory type/module in your scope, the numbers listed in the schema with tags.
   - **Mechanisms**: short, correct explanations of the mechanisms in your scope that the video must explain (why the
     bus is that wide, why a buffer exists, what the signalling does, what limits speed/capacity/reach, what it costs).
     These must be exact enough that a memory architect would not object.
   - **Conflicts**: where sources disagree, both values, which to use and why.
   - **Story hooks**: 5–10 surprising or illuminating facts/tensions in your scope that a story could use (e.g. "the
     same DRAM die ends up in X and Y"; "this buffer exists only because …"; a number that changes intuition).
   - **Gaps**: what you could not find publicly.
2. `~/memory-video/data/fragments/<family>.yaml`: one entry per type/module, following `~/memory-video/data/SCHEMA.md`
   exactly (value objects with v, unit, tag, src). Must parse as YAML (check with
   `python3 -c "import yaml,sys; yaml.safe_load(open(sys.argv[1]))" <file>`).

## Rules (binding)
- **Public information only.** Use JEDEC press releases, free JEDEC pages/abstracts, vendor datasheets and product
  briefs, peer-reviewed papers (ISSCC, JSSC, VLSI, Hot Chips, IEEE Micro, ISCA/MICRO/HPCA), reputable press
  (AnandTech archive, Tom's Hardware, ServeTheHome, TechPowerUp, The Next Platform, Semiconductor Engineering, Blocks &
  Files, EE Times), analyst summaries (TrendForce press releases). Never create an account, log in, or pay. Most JEDEC
  standards need a login: then use public secondary sources and say so in the access level.
- The project owner works at a memory vendor: **never use or speculate about non-public information of any company**;
  treat Micron, Samsung, SK hynix, and others evenhandedly; cite vendor public pages like any other source.
- Every number gets a tag: `JEDEC` (with the standard number; say if via a public summary), `vendor spec`, `paper`,
  `press`, `analyst estimate`, `estimate` (give the reasoning). Announced/sampling/future items: say so with the
  source date. Today is 2026-12-15; your training knowledge may be stale, so **search for 2025–2026 updates** (e.g.
  final JEDEC publications, LPDDR6, HBM4 shipment, SOCAMM2, MRDIMM gen 2, GDDR7 speed bins, DDR6 plans).
- Prefer primary sources; where you rely on memory or a single press article, say so. Do not invent URLs; only cite
  pages you actually fetched or saw in search results (mark "search snippet only" for the latter).
- A prior map exists from another project: `~/decode-chassis/data/tech_envelope.yaml` (and
  `~/decode-chassis/data/memory_cost_inputs.yaml`, `serial_memory_attach.yaml`). You may read it for leads and its
  source URLs, but **re-verify** anything you take from it (it was built for a different purpose; do not edit it or
  anything in ~/decode-chassis).
- The Mac disk is nearly full: do not download large files (PDFs > 20 MB) or install anything. Fetch pages with your
  web tools.
- Budget: aim for thoroughness over speed, but stay within roughly 60–90 minutes of work. Depth on the mechanisms and
  numbers the video needs beats an exhaustive list of SKUs.
- Write the files incrementally (start them early, extend as you go) so partial work survives.
- Final reply: 10–20 lines: what you covered, the 5 best story hooks, main conflicts and gaps, and file paths.

## Search budget (learned 2026-12-15)
WebSearch is capped at 200 calls per session, shared by every agent in it. Six parallel agents exhausted it in
~15 minutes. Budget about 25 searches per agent when several run at once; prefer fetching known URLs (WebFetch has no
such cap) and primary pages over repeated searches.
