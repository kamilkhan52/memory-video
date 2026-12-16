# `data/memory_types.yaml` schema (and the per-family fragments in `data/fragments/`)

One entry per memory type, module or attach. Every numeric or factual field is a *value object*:

```yaml
field: {v: <number|string|[low, high]>, unit: "<unit>", tag: <JEDEC|vendor spec|paper|press|analyst estimate|sim|model|estimate>,
        src: <source id from the family notes, e.g. S-DDR-03>, note: "<optional caveat>"}
```

Entry layout (omit fields that do not apply; write `null` with a note when unknown after a search):

```yaml
- id: ddr5_rdimm                     # snake_case, unique
  name: "DDR5 RDIMM"
  family: DDR | LPDDR | GDDR | HBM | CXL | PIM | flash | SRAM | emerging | on-package
  kind: device | module | stack | package | link | product
  jedec:      {v: "JESD79-5C (DDR5 SDRAM); JESD82-511 (RCD)", tag: JEDEC, src: ...}   # or v: "not JEDEC"
  status:     {v: "shipping since 2021", tag: press, src: ...}                         # shipping | sampling | announced | planned, with date
  interface:
    data_width_bits:   {...}         # per channel / per device / per module (say which in note)
    channels:          {...}         # channels or sub-channels or pseudo-channels per device/module
    pin_rate_Gbps:     {v: [4.8, 8.8], ...}
    signalling:        {v: NRZ | PAM3 | PAM4 | serial (PCIe/CXL), ...}
    burst_length:      {...}
    prefetch:          {...}
    bank_groups_banks: {...}
  bandwidth:
    per_device_GBps:   {...}
    per_module_GBps:   {...}         # or per stack / per package
  capacity:
    die_Gb:            {...}
    device_or_stack_GB:{...}
    module_GB:         {...}
  voltage:             {v: "VDD 1.1 V, VDDQ 1.1 V, VPP 1.8 V", ...}
  energy_pJ_per_bit:   {v: ..., note: "what is counted: core, I/O, controller PHY, whole module"}
  topology:            {v: "point-to-point | multi-drop | TSV + interposer | serial link", ...}
  reach_mm:            {...}
  buffers_or_logic:    {v: "RCD; data buffers; MUX buffer; CKD; base die; CXL controller", ...}
  ecc_ras:             {v: "on-die ECC (SEC 128+8); sideband ECC 80-bit channel", ...}
  form_factor:         {...}
  price_usd_per_GB:    {v: ..., note: "date", ...}
  used_in:             {v: "...", ...}
  why_chosen:          "one or two sentences: the problem this type answers and what it gives up"
```

Tags follow AGENTS.md. `src` ids resolve in `docs/sources/<family>.md` (each has a numbered source list with URL, date,
access level and a short exact quote) and are collected in `docs/sources.md`.
