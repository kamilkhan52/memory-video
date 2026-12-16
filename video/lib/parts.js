/* Recurring drawings for the memory video (storyboard "Recurring components"). Our own flat drawings only: no vendor
 * art. Every function builds SVG (or HTML) nodes and returns the root element; scenes animate them with lib/anim.js.
 *
 *   P.svg(parent, w, h)                      -> an <svg> appended to parent (a CSS selector or element)
 *   P.g(parent, attrs)                       -> a <g>
 *   P.cell(parent, x, y, s, {color})         -> 1T1C cell symbol (transistor + capacitor) at (x, y), scale s
 *   P.chip(parent, x, y, {w, h, color, label, sub, balls})  -> a package seen from the top (BGA chip)
 *   P.stack(parent, x, y, {dies, w, dieH, gap, color, base, tsv, label}) -> a die stack seen from the side
 *   P.bus(parent, {x1, y1, x2, y2, n, pitch, color, width, id}) -> n parallel wires; returns the group
 *   P.flow(tl, group, {at, dur, rate, color, r, dir}) -> bits (dots) running along every wire of a bus
 *   P.card(parent, {x, y, rows, cols, ref})  -> the wire card (HTML table); P.cardCol(card, i) selects column i cells
 *   P.label(parent, x, y, text, {size, color, anchor, weight, mono}) -> SVG text
 *   P.module, P.package2p5, P.array, P.eye, P.map, P.gauge          -> see their doc comments below
 * Added with the pilot scene s1_2 (absolute coordinates, safe with every anim.js preset):
 *   P.tag(parent, x, y, text, {cls})                         -> SVG provenance pill (cls vendor|jedec|paper|press|model|sim|measured|est); .w = width
 *   P.labelTag(parent, x, y, text, tagText, {tag, size, color, weight, mono, anchor}) -> label + pill on one baseline
 *   P.stopwatch(parent, cx, cy, {r, max, minor, major, unit, color, label}) -> {g, set(v), ghost(v|null)}
 *   P.dial(parent, cx, cy, {r, min, max, ticks, fmt, unit, title, color, value}) -> {g, set(v), readout}
 *   P.bars(parent, {x, y, w, max, ticks, unit, rowH, barH, title, titleX, rows:[{label, value, text, color, tag, tagCls}]})
 *                                                            -> {g, rows, grow(tl, i, at, dur), show(i), xOf(v), axisY}
 *   P.senseArray(parent, x, y, {cols, pitch, blW, blH, cell, rows, bits}) -> {g, wl, cells, bls, sw, sa, setBit(j,v), setCell(j,v), ratio, ...}
 * Added with s1_4 "The exit" (absolute coordinates, safe with every anim.js preset):
 *   P.bankDie(parent, x, y, {cols, rows, tw, th, pins, wireLen, consumers}) -> {g, tiles:[{g, rect, glow, cons}], spine,
 *        spineLine, wires, ...}: a die seen from the top, bank tiles around a shared datapath, pins and data wires out
 *   P.exitGlyph(parent, x, cy, kind, {colors}) -> {g, wires, w}; kind shared | private | stack | serial | sram
 *   P.ladder(parent, {x, y, w, step, glyphX, labelX, rungs:[{key, label, fams:[{name, color}], glyph, sub, slot}]})
 *        -> THE LADDER (recurring component 6): rungs bottom-up by wire length and sharing (slot 0 DDR on DIMMs,
 *        1 GDDR/LPDDR, 2 HBM; P.ladder.STD), extendable past both ends (add(P.ladder.CXL) slot -1, add(P.ladder.SRAM)
 *        slot 3). API: frame(tl, at), show(tl, key, at), add(spec), flow(tl, key, at, dur), focus(tl, key, at),
 *        instant(), yOf(slot), get(key). Same look in 1.4, 5.1, 6.1: reuse it, do not redraw it.
 * Added with s1_1 (same look as senseArray; absolute coordinates):
 *   P.refreshArray(parent, x, y, {rows, cols, pitchX, pitchY, cell}) -> {g, cells[r][c], wls, setLevel(r,c,v), center(r,c), rowY(r), ...}
 *   P.cellCloseup(parent, cx, cy, {box, dots, blTop, blBot})        -> {g, bl, wl, sw, box, fill, dots, setLevel(v), setSwitch(u), setWL(u), setBL(u), ...}
 *
 * Added with s0_2 "Two numbers and one job": THE JOB (recurring component 5, the measuring stick; absolute coordinates):
 *   P.job(parent, x, y, {fits:{bw,h,maxW}, counter:{w,max,ticks,color,refs,titleW}, cap}) -> {g, fits, counter, model, sweep(u)}
 *        the one instrument for 0.2, 2.1, 2.2, 2.6, 3.3, 3.5, 4.3, 5.1: "fits?" gauge + "tokens per second, at most" counter
 *   P.jobModel(parent, x, y, {w, h, slices, gap, color})  -> {g, slices, head, sweep(u)}: the 70.6 GB block, read once per token
 *   P.jobClock(tl, {at, until, period})                    -> {u(t), k(t)}: read passes (k = tokens so far), one clock per scene
 *   P.jobFits(parent, x, y, {bw, h, maxW, slices})          -> {g, model, set(capGB), state, capLabel(text, tag, cls)}
 *   P.jobCounter(parent, x, y, {w, max, ticks, color, refs, titleW, fmt}) -> {g, set(v), text(s), tag(t, cls), ref(v, label, o), color(c), xOf, track}
 *   P.JOB_GB = 70.6; P.JOB_REF = {v: 8.7, label: 'DDR5 socket 8.7'} (draw it on every counter from 2.1 on)
 *
 * Added with s0_1 "Four packages, one kind of cell": THE PACKAGE DRAWINGS (recurring component 1, side cut-away; own
 * block at the end of this file; absolute coordinates; reuse in 4.3 and 6.2, do not redraw them):
 *   P.pkgSide(parent, kind, cx, y, {w, h, dies, color}) -> {g, lid, dies[], base, contacts, x0, x1, y0, y1, dieCenter(i),
 *        dieBox(i), open(tl, at, dur), openNow()}; kind ddr5 | lpddr5x | gddr7 | hbm3e (P.pkgSide.ORDER, .KINDS).
 *        Closed = dark mould with family-colour edge (P.chip look); open() lifts it to show the dies. Same body size
 *        for all four (schematic, not to scale); HBM base die grey (no cells).
 *
 * Added with s1_3 "Doing more at once": THE CHANNEL and THE ATOM (own block at the end of this file; absolute
 * coordinates; reuse in 2.1 (band gains check wires and a twin) and 2.5 (64 × 16 splits into two 32 × 16)):
 *   P.channel(parent, x, y, {chips (n or [{wires, color, label}]), wires, color, chipW, chipH, chipPitch, wirePitch,
 *        rowPitch, drop, side, procGap, procW, procLabel, proc, cmdN, cmdGap}) -> {g, chips[{g, rect, cx}], wires[path],
 *        wireGroup, cmd, cmdLines, drops, proc, procRect, band{x0,x1,y0,y1}, rowY(k), cmdY, n, x0, x1, y0, y1}:
 *        chips side by side, their data wires merging into one band to the processor, one set of command wires above.
 *   P.atomBrick(parent, x, y, {wires, beats, cell, gap, color, empty, frame, filled}) -> {g, cells (column-major),
 *        frame, w, h, pitch, fill(nBeats), setColor(c), reflow(u, wires2)}: rows = wires, columns = beats, one cell
 *        = one bit; same cell size everywhere (areas compare); reflow keeps the cell count (the fixed atom).
 *
 * Added with s2_2 "Every load reflects": THE SHARED WIRE, side view (own block at the end of this file; absolute coords):
 *   P.dropBus(parent, {x0, y, slots, top, chipY, chipW, chipH, color, speed, amp, proc}) -> {g, wire, proc, slots:[{x, conn, pcb,
 *        stub, chips, odt, cx}], run(tl, [{at, refl}]), chipBox(k, j)}: processor, one data wire, modules edge-on with one
 *        chip per rank, stubs; run() draws amber pulses and red returning reflections (dips + rings); refl 1 → 0.3 = ODT on.
 *
 * Added with s2_4 "Buffer the data too" (own block, documented there; absolute coordinates):
 *   P.dbGlyph(parent, cx, cy, s, {color}) -> the data buffer's mark (two opposed triangles: data both ways)
 *   P.dataBuffer(parent, cx, cy, {w, h, color, pins, label, labelSize}) -> {g, body, glyph, pinsTop, pinsBot, label}:
 *        THE DATA BUFFER drawn large (white body, family outline, the glyph, pins); "it comes back" in 2.6 (MRDIMM)
 *   P.moduleBuffers(moduleGroup, {color, s}) -> [{rect, glyph, x, y, X, Y}]: puts the glyph on P.module's db buffers
 *   P.marginEye(parent, x, y, {w, h, color, full, mv, title, traces}) -> {g, set(mv), readout, ruler, opening(mv)}:
 *        THE CORNER EYE of Act 2 (P.eye look; opening ∝ mV, full = 200 mV in every scene). 2.2 ends with it at
 *        (1500, 168), 256 × 182, title "3 modules, 2,400 MT/s", a "measured" pill right of the read-out; 2.4 keeps that.
 *
 * Added with s2_1 "The DIMM's bargain" (own block at the end of this file, documented there; absolute coordinates):
 *   P.dimmFront(parent, x, y, {n, gapK, pitch, h, chipW, chipH, check, color, wireColor, checkWireColor}) -> {g, pcb,
 *        fingerG, fingers, halves:[{g, wireG, wires, x4, x8, cmd, cmdLines, drops4, drops8, cmdPath, x0, x1}] ×2, fx(k),
 *        chipY, chipH, fingerY, x0, x1, y0, y1}: THE MODULE'S WIRING, front view (P.module look): two channels, every
 *        data wire straight down to its own gold finger, check chips (grey) by the centre, command wires up the centre
 *        gap (room for an RCD in 2.3); x4 and x8 chip sets on the same wires (2.1 splits x8 into x4)
 *   P.socketTop(parent, cx, cy, {channels, proc, gap, pitch, len, slotW, wirePitch, color}) -> {g, proc, wireG, wires,
 *        slots:[{rect, fill, x, wire}], ...}: a socket seen from above, one slot per memory channel (12 in 2.1)
 *
 * Added with s2_3 "One chip listens for the module" (own block at the end of this file; absolute coordinates):
 *   P.rcdChip(parent, cx, cy, {w, h, color, label, clock, size}) -> {g, body, label, clock, cx, cy, w, h, x0, x1, y0, y1}:
 *        THE RCD drawn large (P.module's RCD look: white body, family-colour outline, bold label), with an optional
 *        clock mark (a small square wave under the label: the "clock" in registering clock driver; flash its stroke on
 *        a clock edge). label 'CKD' gives the client clock driver of 2.3's PC module in the same look.
 *
 * Added with s2_7 "Capacity behind one load, and the score" (own block at the end of this file, documented there):
 *   P.wireCard(parent, {x, y, labelW, colW, gap, rows, title, cols:[{key, slot, name, sub, color, cells[6], tag, tagCls,
 *        verdict, dashed}]}) -> THE WIRE CARD (recurring component 4; 2.7, 3.1, 3.3, 3.6, 4.3, 5.1): HTML card on the
 *        .stage, label column + one white strip per family (slot 0 = P.wireCard.DDR5, the reference, always first),
 *        header, verdict badge, six rows (P.wireCard.ROWS), provenance pill. Visible by default; animate with
 *        frame / enter / fill / fillRow / fillTag / verdict / mark / retire (tl, key, ...); val(key, row) for sub-spans.
 *        Use it instead of the older P.card / P.cardCol (left unchanged, unused by scenes).
 *   P.pkg3ds(parent, cx, y, {w, h, dies, tsv, dieH, gap, color}) -> {g, lid, dies[] (0 = bottom), bumps[], tsv, tsvLines,
 *        tsvX, sub, x0, x1, y0, y1, bodyBottom, subBottom, dieBox(i), dieCenter(i), open(), openNow()}: a 3DS DDR
 *        package, side cut-away in the P.pkgSide look (thinned dies on microbumps, copper TSV columns)
 *
 * Added with s2_6 "The buffer returns" (own block at the end of this file, documented there; absolute coordinates):
 *   P.mrdimmFront(parent, x, y, {w, h, color, wireColor}) -> {g, cols[10], ranks[2][10] (chip rects), rankLab[2],
 *        mrcd, mrcdLab, buffers:[{g, x, y}], bufY0, bufY1, x0, x1, y0, y1}: THE MRDIMM, front view (P.module look):
 *        two rank rows, the MRCD in the centre, ten data buffers (P.dbGlyph mark) along the edge, each wired to one
 *        chip of each rank (separate wires: both ranks work at once)
 * Added with s3_2 "Three levels" (own block at the end of this file, documented there; absolute coordinates):
 *   P.levelEye(parent, x, y, {w, h, levels, color, traces, seed, noise}) -> {g, box, traces[], openings[], ruler, set(n), D,
 *        spacing, lv(k)}: THE MULTI-LEVEL EYE (P.marginEye look) with 2, 3 or 4 evenly spaced levels at the same swing
 *        (swing per decision exactly 1, 1/2, 1/3); set(n) adds the same noise band to every eye of the same h
 * Added with s3_3 "The price is capacity, and silicon" (own block at the end of this file; absolute coordinates):
 *   P.waferBars(parent, {x, y, w, max, ticks, rowH, barH, title, rows:[{label, value, text, color, tag, tagCls}]}) -> the
 *        P.bars api + pattern(color): THE WAFER STRIP (wafer area per GB, 3.3, 4.5, 6.2): P.bars whose bars are strips
 *        of silicon (die-grid pattern in the family colour); always draw the reference row (standard DRAM = 1, grey)
 * Caution: a CSS transform (every anim.js preset except fadeIn/fadeOut/dim/wipe*) REPLACES an SVG transform
 * attribute. Groups placed with transform="translate(...)" (P.cell, P.chip, P.stack, P.module, ...) must be animated
 * with opacity-only presets, or wrapped in a plain <g> that carries the animation.
 *
 * Colours: CSS variables of lib/video.css (--ddr, --lp, --gddr, --hbmc, --cxl, --sram, --cell, --grey).
 */
(function () {
  const NS = 'http://www.w3.org/2000/svg';
  const css = (v) => getComputedStyle(document.documentElement).getPropertyValue(v).trim() || v;
  const col = (c) => (c && c.startsWith('--') ? css(c) : c);
  const host = (p) => (typeof p === 'string' ? document.querySelector(p) : p);

  function el(tag, attrs, parent) {
    const e = document.createElementNS(NS, tag);
    for (const k in attrs || {}) if (attrs[k] !== undefined && attrs[k] !== null) e.setAttribute(k, attrs[k]);
    if (parent) host(parent).appendChild(e);
    return e;
  }

  const P = {
    el, col,
    svg(parent, w, h, attrs) {
      return el('svg', Object.assign({ width: w, height: h, viewBox: `0 0 ${w} ${h}` }, attrs || {}), parent);
    },
    g(parent, attrs) { return el('g', attrs || {}, parent); },

    label(parent, x, y, text, o) {
      o = o || {};
      const t = el('text', { x, y, 'font-size': o.size || 30, fill: col(o.color || '--ink'), 'text-anchor': o.anchor || 'start',
        'font-weight': o.weight || 500, class: o.mono ? 'mono' : o.cls, id: o.id, 'dominant-baseline': o.base }, parent);
      if (o.halo) { t.setAttribute('stroke', o.halo === true ? '#FBFBF8' : o.halo); t.setAttribute('stroke-width', 9); t.setAttribute('paint-order', 'stroke'); t.setAttribute('stroke-linejoin', 'round'); }
      t.textContent = text;
      return t;
    },

    /** 1T1C cell: an access transistor (gate on the wordline) and a storage capacitor to the plate. 1 unit = 100 px * s. */
    cell(parent, x, y, s, o) {
      o = o || {};
      const c = col(o.color || '--cell'), sw = 4 / Math.max(s, 0.4);
      const g = el('g', { transform: `translate(${x},${y}) scale(${s})`, id: o.id, class: o.cls }, parent);
      // bitline (vertical, left), wordline (horizontal, top)
      el('line', { x1: 0, y1: -60, x2: 0, y2: 90, stroke: c, 'stroke-width': sw, class: 'bl' }, g);
      el('line', { x1: -30, y1: -30, x2: 110, y2: -30, stroke: c, 'stroke-width': sw, class: 'wl' }, g);
      // access transistor: source/drain leads, channel, gate plate tied to the wordline
      el('path', { d: 'M0,20 H22 M48,20 H70', fill: 'none', stroke: c, 'stroke-width': sw }, g);
      el('line', { x1: 22, y1: 20, x2: 48, y2: 20, stroke: c, 'stroke-width': sw * 2.2, class: 'chan' }, g);
      el('line', { x1: 20, y1: 6, x2: 50, y2: 6, stroke: c, 'stroke-width': sw * 1.4, class: 'gate' }, g);
      el('line', { x1: 35, y1: -30, x2: 35, y2: 6, stroke: c, 'stroke-width': sw }, g);
      // storage node down to the capacitor, capacitor to the plate (ground symbol)
      el('path', { d: 'M70,20 H85 V40', fill: 'none', stroke: c, 'stroke-width': sw }, g);
      el('line', { x1: 70, y1: 40, x2: 100, y2: 40, stroke: c, 'stroke-width': sw * 1.4 }, g);
      el('line', { x1: 70, y1: 52, x2: 100, y2: 52, stroke: c, 'stroke-width': sw * 1.4 }, g);
      el('path', { d: 'M85,52 V70 M73,70 H97 M78,77 H92 M83,84 H87', fill: 'none', stroke: c, 'stroke-width': sw }, g);
      // charge (animate its opacity/scale to show a stored 1 leaking)
      el('rect', { x: 72, y: 42, width: 26, height: 8, fill: col('--amber'), class: 'charge', opacity: o.charged === false ? 0 : 1 }, g);
      return g;
    },

    /** A BGA package seen from the top. */
    chip(parent, x, y, o) {
      o = o || {};
      const w = o.w || 160, h = o.h || 110, c = col(o.color || '--ddr');
      const g = el('g', { transform: `translate(${x},${y})`, id: o.id, class: o.cls }, parent);
      el('rect', { x: 0, y: 0, width: w, height: h, rx: 8, fill: '#2b2f36', stroke: c, 'stroke-width': 4 }, g);
      el('circle', { cx: 14, cy: 14, r: 5, fill: '#6b6f78' }, g);          // pin-1 mark
      if (o.label) P.label(g, w / 2, h / 2 + (o.sub ? -4 : 10), o.label, { anchor: 'middle', color: '#ffffff', size: o.size || 30, weight: 600 });
      if (o.sub) P.label(g, w / 2, h / 2 + 32, o.sub, { anchor: 'middle', color: '#c9ccd3', size: 30 });
      return g;
    },

    /** A stack of dies seen from the side: `dies` core dies on an optional base die, optional TSV columns. */
    stack(parent, x, y, o) {
      o = o || {};
      const n = o.dies || 8, w = o.w || 300, dh = o.dieH || 16, gap = o.gap || 6, c = col(o.color || '--hbmc');
      const g = el('g', { transform: `translate(${x},${y})`, id: o.id, class: o.cls }, parent);
      let yy = 0;
      const top = o.base ? (n + 1) * (dh + gap) : n * (dh + gap);
      // draw from the top down so the base die sits at the bottom (y grows downwards)
      for (let i = n - 1; i >= 0; i--) {
        el('rect', { x: 0, y: yy, width: w, height: dh, rx: 3, fill: c, opacity: 0.9, class: 'die', 'data-i': i }, g);
        yy += dh + gap;
      }
      if (o.base) {
        el('rect', { x: -10, y: yy, width: w + 20, height: dh * 1.4, rx: 3, fill: col('--grey'), class: 'base' }, g);
        yy += dh * 1.4;
      }
      if (o.tsv) {
        const k = o.tsv;  // number of TSV columns
        for (let j = 0; j < k; j++) {
          const tx = w * (j + 1) / (k + 1);
          el('line', { x1: tx, y1: 0, x2: tx, y2: yy - (o.base ? dh * 1.4 : 0), stroke: o.tsvColor ? col(o.tsvColor) : '#3a1233', 'stroke-width': 3,
            class: 'tsv', opacity: 0.9 }, g);
        }
      }
      if (o.label) P.label(g, w / 2, yy + 44, o.label, { anchor: 'middle', size: 30, weight: 600 });
      g.dataset.height = yy;
      return g;
    },

    /** n parallel straight wires from (x1, y1) to (x2, y2), spread `pitch` apart perpendicular to the run. */
    bus(parent, o) {
      const n = o.n || 8, pitch = o.pitch || 10, c = col(o.color || '--ddr');
      const g = el('g', { id: o.id, class: 'bus' }, parent);
      const dx = o.x2 - o.x1, dy = o.y2 - o.y1, L = Math.hypot(dx, dy), nx = -dy / L, ny = dx / L;
      for (let i = 0; i < n; i++) {
        const off = (i - (n - 1) / 2) * pitch;
        el('line', { x1: o.x1 + nx * off, y1: o.y1 + ny * off, x2: o.x2 + nx * off, y2: o.y2 + ny * off, stroke: c,
          'stroke-width': o.width || 3, 'stroke-linecap': 'round', class: 'wire', opacity: o.opacity || 1 }, g);
      }
      return g;
    },

    /** Bits running along each wire of a bus (or any group of <line>/<path>). rate = dots per second per wire.
     *  Deterministic: positions are a pure function of t. dir -1 runs from end to start. */
    flow(tl, group, o) {
      o = o || {};
      const lines = Array.from(host(group).querySelectorAll('line, path')).filter((l) => !l.classList.contains('dot'));
      const rate = o.rate || 2, speed = o.speed || 0.5, r = o.r || 5, c = col(o.color || '--amber');
      const per = Math.max(1, Math.ceil(rate / speed));          // dots alive on one wire at once
      const svgParent = host(group);
      const dots = [];
      lines.forEach((ln, i) => {
        const L = ln.getTotalLength();
        for (let k = 0; k < per; k++) {
          const d = el('circle', { r, fill: c, class: 'dot', opacity: 0 }, svgParent);
          dots.push({ d, ln, L, phase: (k / per) + (o.stagger === false ? 0 : (i * 0.137) % 1) });
        }
      });
      const start = tl.T(o.at === undefined ? 0 : o.at), dur = o.dur || 4;
      tl.fn(start, dur, (p, t) => {
        const live = t >= start && t <= start + dur;
        for (const x of dots) {
          if (!live) { x.d.setAttribute('opacity', 0); continue; }
          let u = ((t - start) * speed + x.phase) % 1;
          if (o.dir === -1) u = 1 - u;
          const pt = x.ln.getPointAtLength(u * x.L);
          x.d.setAttribute('cx', pt.x); x.d.setAttribute('cy', pt.y);
          // fade in at the source, out at the end of the window
          const edge = Math.min(1, (t - start) / 0.3, (start + dur - t) / 0.3);
          x.d.setAttribute('opacity', Math.max(0, edge));
        }
      });
      return dots;
    },

    /** The wire card: rows = [label, ...], cols = [{name, color, cells: [...]}]; column 0 is the DDR5 reference. */
    card(parent, o) {
      const d = document.createElement('div');
      d.className = 'wirecard';
      d.style.cssText = `position:absolute;left:${o.x}px;top:${o.y}px;`;
      const t = document.createElement('table');
      const hr = document.createElement('tr');
      hr.appendChild(document.createElement('th'));
      o.cols.forEach((c, i) => {
        const th = document.createElement('th');
        th.textContent = c.name; th.style.color = col(c.color); th.dataset.col = i; th.style.borderTopColor = col(c.color);
        hr.appendChild(th);
      });
      t.appendChild(hr);
      o.rows.forEach((r, j) => {
        const tr = document.createElement('tr');
        const lab = document.createElement('td'); lab.className = 'rl'; lab.textContent = r; tr.appendChild(lab);
        o.cols.forEach((c, i) => {
          const td = document.createElement('td'); td.dataset.col = i; td.dataset.row = j;
          td.innerHTML = c.cells[j] === undefined ? '' : c.cells[j];
          tr.appendChild(td);
        });
        t.appendChild(tr);
      });
      d.appendChild(t);
      host(parent).appendChild(d);
      return d;
    },
    cardCol(card, i) { return host(card).querySelectorAll(`[data-col="${i}"]`); },

    /** A memory module seen from the front: a PCB with `chips` packages in one row (two rows if rows: 2), an optional
     *  centre chip (RCD / CKD) and optional small data buffers (db: true, one per pair of chips) along the edge
     *  connector. Returns the group; chips have class 'mchip', buffers 'mdb', the centre chip 'mrcd'. */
    module(parent, x, y, o) {
      o = o || {};
      const w = o.w || 1000, h = o.h || 190, c = col(o.color || '--ddr'), n = o.chips || 10;
      const g = el('g', { transform: `translate(${x},${y})`, id: o.id, class: o.cls }, parent);
      el('rect', { x: 0, y: 0, width: w, height: h, rx: 8, fill: '#2f6b4a', class: 'pcb' }, g);      // board
      // edge connector: gold fingers with a key notch
      const fy = h - 26, nf = 60, notch = Math.round(nf * 0.48);
      for (let i = 0; i < nf; i++) {
        if (i === notch) continue;
        el('rect', { x: 14 + i * (w - 28) / nf, y: fy, width: (w - 28) / nf - 4, height: 22, fill: '#d6b25e' }, g);
      }
      const cw = o.chipW || 70, ch = o.chipH || 90, mid = o.rcd ? 110 : 0;
      const span = w - 60 - mid, step = span / n;
      for (let i = 0; i < n; i++) {
        let cx = 30 + i * step + (step - cw) / 2;
        if (o.rcd && i >= n / 2) cx += mid;
        el('rect', { x: cx, y: 24, width: cw, height: ch, rx: 5, fill: '#2b2f36', stroke: c, 'stroke-width': 3, class: 'mchip', 'data-i': i }, g);
        if (o.db && i % 2 === 0) {
          const bx = cx + (step + cw) / 2 - 26;
          el('rect', { x: bx, y: 24 + ch + 12, width: 52, height: 24, rx: 3, fill: '#ffffff', stroke: c, 'stroke-width': 3, class: 'mdb' }, g);
        }
      }
      if (o.rcd) {
        const rx = 30 + (n / 2) * step + (mid - 90) / 2;
        el('rect', { x: rx, y: 34, width: 90, height: 70, rx: 5, fill: '#ffffff', stroke: c, 'stroke-width': 4, class: 'mrcd' }, g);
        P.label(g, rx + 45, 80, o.rcd === true ? 'RCD' : o.rcd, { anchor: 'middle', size: 30, weight: 700, color: c });
      }
      if (o.label) P.label(g, w / 2, h + 44, o.label, { anchor: 'middle', size: 30, weight: 600 });
      return g;
    },

    /** Package cut-away seen from the side: a substrate, a processor die and memory stacks beside it on an optional
     *  silicon layer (interposer or bridge). o.stacks = number of stacks on each side. */
    package2p5(parent, x, y, o) {
      o = o || {};
      const g = el('g', { transform: `translate(${x},${y})`, id: o.id, class: o.cls }, parent);
      const sW = o.stackW || 120, gap = 24, pW = o.procW || 360, k = o.stacks || 1;
      const W = 2 * k * (sW + gap) + pW + 80;
      el('rect', { x: 0, y: 220, width: W, height: 46, rx: 4, fill: '#7d6b4f', class: 'substrate' }, g);   // organic substrate
      if (o.silicon !== false) el('rect', { x: 30, y: 196, width: W - 60, height: 22, fill: col('--grey'), class: 'interposer' }, g);
      const px = 40 + k * (sW + gap);
      el('rect', { x: px, y: 110, width: pW, height: 84, rx: 4, fill: '#3b4252', class: 'proc' }, g);
      P.label(g, px + pW / 2, 162, o.procLabel || 'processor', { anchor: 'middle', color: '#ffffff', size: 30, weight: 600 });
      for (let s = 0; s < 2 * k; s++) {
        const sx = s < k ? 40 + s * (sW + gap) : px + pW + gap + (s - k) * (sW + gap);
        const nd = o.dies || 8, sh = nd * 12 + 9 * 1.4;
        P.stack(g, sx, 196 - sh, { dies: nd, w: sW, dieH: 9, gap: 3, base: true, tsv: 3, cls: 'pstack' });
      }
      return g;
    },

    /** A DRAM array (mat) seen from above: rows × cols cell dots, a wordline per row, a bitline per column and a
     *  sense-amplifier strip under it. Returns {g, row(i) -> cells of row i (circles), wl(i) -> wordline, sa -> strip
     *  rects (one per column), bl(j) -> bitline}. Highlight a row by animating its wordline and cells. */
    array(parent, x, y, o) {
      o = o || {};
      const R = o.rows || 8, C = o.cols || 16, p = o.pitch || 34, c = col(o.color || '--cell');
      const g = el('g', { transform: `translate(${x},${y})`, id: o.id, class: o.cls }, parent);
      const W = C * p, H = R * p;
      const bls = [], wls = [], cells = [], sa = [];
      for (let j = 0; j < C; j++) bls.push(el('line', { x1: p / 2 + j * p, y1: 0, x2: p / 2 + j * p, y2: H + 14,
        stroke: c, 'stroke-width': 1.5, opacity: 0.35, class: 'bl' }, g));
      for (let i = 0; i < R; i++) {
        wls.push(el('line', { x1: -10, y1: p / 2 + i * p, x2: W + 10, y2: p / 2 + i * p, stroke: c, 'stroke-width': 2,
          opacity: 0.35, class: 'wl', 'data-i': i }, g));
        const rowc = [];
        for (let j = 0; j < C; j++) rowc.push(el('circle', { cx: p / 2 + j * p, cy: p / 2 + i * p, r: p * 0.2, fill: c,
          opacity: 0.55, class: 'cellDot', 'data-i': i, 'data-j': j }, g));
        cells.push(rowc);
      }
      for (let j = 0; j < C; j++) sa.push(el('rect', { x: j * p + 3, y: H + 14, width: p - 6, height: 30, rx: 3,
        fill: '#ffffff', stroke: c, 'stroke-width': 2, class: 'sa', 'data-j': j }, g));
      if (o.label) P.label(g, W / 2, H + 84, o.label, { anchor: 'middle', size: 30, color: '--muted' });
      return { g, row: (i) => cells[i], wl: (i) => wls[i], bl: (j) => bls[j], sa, W, H };
    },

    /** Eye diagram with `levels` signal levels (2 = NRZ, 3 = PAM3, 4 = PAM4): every transition between levels drawn as
     *  a smooth curve over two unit intervals, with noise jitter (deterministic). The eye openings shrink as levels
     *  are added at the same swing. Returns the group; traces have class 'trace', openings class 'opening'. */
    eye(parent, x, y, o) {
      o = o || {};
      const L = o.levels || 2, w = o.w || 360, h = o.h || 220, c = col(o.color || '--gddr');
      const g = el('g', { transform: `translate(${x},${y})`, id: o.id, class: o.cls }, parent);
      el('rect', { x: 0, y: 0, width: w, height: h, fill: '#ffffff', stroke: col('--grid'), 'stroke-width': 2, rx: 6 }, g);
      const lv = (k) => h * 0.12 + (h * 0.76) * (1 - k / (L - 1));
      let seed = 7;
      const rnd = () => { seed = (seed * 16807) % 2147483647; return (seed / 2147483647 - 0.5); };
      // three symbols per trace: level a, then b (the eye centre), then c; transitions at 0.2 w and 0.8 w
      const tr = (x0, y0, y1, jx) => `C${x0 + w * 0.1 + jx},${y0} ${x0 + w * 0.1 + jx},${y1} ${x0 + w * 0.2 + jx},${y1}`;
      for (let a = 0; a < L; a++) for (let b = 0; b < L; b++) for (let c2 = 0; c2 < L; c2++) for (let k = 0; k < 2; k++) {
        const n = () => rnd() * h * 0.035, j = () => rnd() * w * 0.025;
        const ya = lv(a) + n(), yb = lv(b) + n(), yc = lv(c2) + n();
        const d = `M0,${ya} L${w * 0.1},${ya} ${tr(w * 0.1, ya, yb, j())} L${w * 0.7},${yb} ${tr(w * 0.7, yb, yc, j())} L${w},${yc}`;
        el('path', { d, fill: 'none', stroke: c, 'stroke-width': 2, opacity: 0.3, class: 'trace' }, g);
      }
      for (let k = 0; k < L - 1; k++) {        // the openings, centred on the sampling point
        const top = lv(k + 1) + h * 0.05, bot = lv(k) - h * 0.05;
        el('ellipse', { cx: w / 2, cy: (top + bot) / 2, rx: w * 0.2, ry: Math.max(2, (bot - top) / 2),
          fill: 'none', stroke: col('--ink'), 'stroke-width': 3, 'stroke-dasharray': '6 5', class: 'opening', opacity: 0 }, g);
      }
      if (o.label) P.label(g, w / 2, h + 44, o.label, { anchor: 'middle', size: 30, weight: 600 });
      return g;
    },

    /** The map: log-log axes, x = bandwidth (GB/s), y = capacity (GB), with diagonals of constant capacity ÷ bandwidth
     *  (seconds to read all of it once). o.x0/x1, o.y0/y1 = decade ranges (powers of ten), o.diag = [seconds...].
     *  Returns {g, pt(bw, gb) -> [px, py], dot(bw, gb, {color, label, r, id})}. */
    map(parent, x, y, o) {
      o = o || {};
      const W = o.w || 1100, H = o.h || 640, x0 = o.x0 ?? 1, x1 = o.x1 ?? 5, y0 = o.y0 ?? 0, y1 = o.y1 ?? 5;
      const g = el('g', { transform: `translate(${x},${y})`, id: o.id }, parent);
      const px = (bw) => W * (Math.log10(bw) - x0) / (x1 - x0), py = (gb) => H - H * (Math.log10(gb) - y0) / (y1 - y0);
      for (let d = x0; d <= x1; d++) {
        el('line', { x1: px(10 ** d), y1: 0, x2: px(10 ** d), y2: H, stroke: col('--grid'), 'stroke-width': 1.5 }, g);
        P.label(g, px(10 ** d), H + 40, (10 ** d).toLocaleString('en-US'), { anchor: 'middle', size: 30, color: '--muted', mono: true });
      }
      for (let d = y0; d <= y1; d++) {
        el('line', { x1: 0, y1: py(10 ** d), x2: W, y2: py(10 ** d), stroke: col('--grid'), 'stroke-width': 1.5 }, g);
        P.label(g, -16, py(10 ** d) + 10, (10 ** d).toLocaleString('en-US'), { anchor: 'end', size: 30, color: '--muted', mono: true });
      }
      P.label(g, W / 2, H + 86, o.xLabel || 'bandwidth, GB/s', { anchor: 'middle', size: 30, color: '--muted' });
      const yl = P.label(g, 0, 0, o.yLabel || 'capacity, GB', { anchor: 'middle', size: 30, color: '--muted' });
      yl.setAttribute('transform', `translate(${-170},${H / 2}) rotate(-90)`);
      const clip = el('clipPath', { id: (o.id || 'map') + '-clip' }, el('defs', {}, g));
      el('rect', { x: 0, y: 0, width: W, height: H }, clip);
      const dg = el('g', { 'clip-path': `url(#${(o.id || 'map')}-clip)`, class: 'diags' }, g);
      (o.diag || []).forEach((s) => {          // capacity = s × bandwidth
        const a = 10 ** x0, b = 10 ** x1;
        el('line', { x1: px(a), y1: py(s * a), x2: px(b), y2: py(s * b), stroke: col('--grey'), 'stroke-width': 2,
          'stroke-dasharray': '8 8', class: 'diag', 'data-s': s }, dg);
        // label where the diagonal leaves the top or right edge
        const xb = Math.min(b, 10 ** y1 / s);
        P.label(dg, px(xb) - 10, py(s * xb) + 34, `${s} s`, { anchor: 'end', size: 30, color: '--grey', cls: 'diagLbl', halo: true });
      });
      const api = {
        g, pt: (bw, gb) => [px(bw), py(gb)],
        dot(bw, gb, d) {
          d = d || {};
          const k = el('g', { class: 'mapdot', id: d.id }, g);
          el('circle', { cx: px(bw), cy: py(gb), r: d.r || 12, fill: col(d.color || '--ink') }, k);
          if (d.label) P.label(k, px(bw) + (d.dx ?? 18), py(gb) + (d.dy ?? 10), d.label, { size: 30, color: d.color || '--ink', weight: 600, anchor: d.anchor, halo: true });
          return k;
        },
      };
      return api;
    },

    /** "tokens per second, at most" counter with a reference tick (the 12-channel DDR5 socket). Returns {g, set(v)}.
     *  Horizontal bar from 0 to max on a linear scale. */
    gauge(parent, x, y, o) {
      o = o || {};
      const w = o.w || 640, max = o.max || 30, c = col(o.color || '--ddr');
      const g = el('g', { transform: `translate(${x},${y})`, id: o.id }, parent);
      el('rect', { x: 0, y: 0, width: w, height: 36, rx: 6, fill: col('--grey-l') }, g);
      const bar = el('rect', { x: 0, y: 0, width: 0, height: 36, rx: 6, fill: c, class: 'gbar' }, g);
      if (o.ref !== undefined) {
        const rx = w * o.ref / max;
        el('line', { x1: rx, y1: -14, x2: rx, y2: 50, stroke: col('--grey'), 'stroke-width': 4, class: 'gref' }, g);
        P.label(g, rx, 86, o.refLabel || `socket ≈ ${o.ref}`, { anchor: 'middle', size: 30, color: '--muted' });
      }
      const val = P.label(g, w + 20, 30, '', { size: 34, weight: 700, mono: true, color: c });
      P.label(g, 0, -20, o.title || 'tokens per second, at most', { size: 30, color: '--muted' });
      return { g, set(v) { bar.setAttribute('width', Math.max(0, w * Math.min(v, max) / max)); val.textContent = v.toFixed(o.dec || 0); } };
    },

    /* ---- Added for s1_2 (pilot scene). All of them place their parts with absolute coordinates (no transform
     * attribute on the returned group), so any lib/anim.js preset, including the transform presets, is safe on them. */

    /** Provenance pill in SVG, the twin of the HTML `.tag` classes: x, y = left end and text baseline.
     *  o.cls: vendor | jedec | paper | press | model | sim | measured | est (colours as in video.css). Returns the
     *  group; group.w = its width in px. */
    tag(parent, x, y, text, o) {
      o = o || {};
      const C = TAGC[o.cls] || TAGC.vendor;
      const g = el('g', { class: 'ptag ' + (o.cls || 'vendor'), id: o.id }, parent);
      const bg = el('rect', { x, y: y - 31, height: 42, rx: 21, fill: C[0] }, g);
      const t = P.label(g, x + 14, y, text, { size: 30, weight: 600, color: C[1] });
      const w = t.getComputedTextLength() + 28;
      bg.setAttribute('width', w);
      g.w = w;
      return g;
    },

    /** A label followed by its provenance pill, on one baseline. o: size, color, weight, mono, anchor (start | middle |
     *  end, for the label + pill together), tag (pill class), gap. Returns the group; group.w = total width. */
    labelTag(parent, x, y, text, tagText, o) {
      o = o || {};
      const g = el('g', { class: o.cls || 'labeltag', id: o.id }, parent);
      const t = P.label(g, x, y, text, { size: o.size || 30, color: o.color || '--ink', weight: o.weight || 500, mono: o.mono });
      const tw = t.getComputedTextLength(), gap = o.gap === undefined ? 14 : o.gap;
      const pill = P.tag(g, x + tw + gap, y, tagText, { cls: o.tag });
      const W = tw + gap + pill.w;
      const shift = o.anchor === 'end' ? -W : o.anchor === 'middle' ? -W / 2 : 0;
      if (shift) {
        t.setAttribute('x', x + shift);
        pill.querySelector('rect').setAttribute('x', x + shift + tw + gap);
        pill.querySelector('text').setAttribute('x', x + shift + tw + gap + 14);
      }
      g.w = W;
      return g;
    },

    /** Stopwatch with a real scale: face from 0 to o.max (one turn), minor ticks every o.minor, numbered every o.major,
     *  a hand and a light swept sector from 0 to the value; optional ghost hand (dashed) for the top of a range.
     *  Numbers sit outside the rim (allow r + 60 px around the centre); the label sits r + 100 below the centre.
 *  o: r, max, minor, major, unit, color, label (under the face). Returns {g, set(v), ghost(v | null)}. */
    stopwatch(parent, cx, cy, o) {
      o = o || {};
      const r = o.r || 120, max = o.max || 20, minor = o.minor || 1, major = o.major || 5, c = col(o.color || '--ddr');
      const g = el('g', { id: o.id, class: o.cls || 'stopwatch' }, parent);
      const ang = (v) => (v / max) * 2 * Math.PI - Math.PI / 2;           // 0 at 12 o'clock, clockwise
      const pt = (v, rr) => [cx + rr * Math.cos(ang(v)), cy + rr * Math.sin(ang(v))];
      const sector = (v0, v1, rr) => {
        if (v1 <= v0) return '';
        if (v1 - v0 >= max) v1 = v0 + max - 1e-6;
        const [x0, y0] = pt(v0, rr), [x1, y1] = pt(v1, rr), big = (v1 - v0) > max / 2 ? 1 : 0;
        return `M${cx},${cy} L${x0},${y0} A${rr},${rr} 0 ${big} 1 ${x1},${y1} Z`;
      };
      [max / 8, max * 7 / 8].forEach((v) => {                              // two pushers (1:30 and 10:30)
        const [x0, y0] = pt(v, r - 2), [x1, y1] = pt(v, r + 20);
        el('line', { x1: x0, y1: y0, x2: x1, y2: y1, stroke: col('--ink'), 'stroke-width': 18 }, g);
      });
      el('circle', { cx, cy, r, fill: '#ffffff', stroke: col('--ink'), 'stroke-width': 6 }, g);
      const sec = el('path', { d: '', fill: c, opacity: 0.16, class: 'swsector' }, g);
      const gsec = el('path', { d: '', fill: c, opacity: 0.08, class: 'swghostsector' }, g);
      for (let v = 0; v < max - 1e-9; v += minor) {
        const isMaj = Math.abs(v / major - Math.round(v / major)) < 1e-6;
        const [x0, y0] = pt(v, r - 6), [x1, y1] = pt(v, r - (isMaj ? 26 : 16));
        el('line', { x1: x0, y1: y0, x2: x1, y2: y1, stroke: col('--ink'), 'stroke-width': isMaj ? 4 : 2 }, g);
        if (isMaj) {
          const [tx, ty] = pt(v, r + 36);                                  // numbers outside the rim: the hand never covers them
          P.label(g, tx, ty + 11, String(v), { anchor: 'middle', size: 30, mono: true, color: '--muted' });
        }
      }
      if (o.unit) { const [ux, uy] = pt(max * 0.375, r * 0.5); P.label(g, ux, uy + 10, o.unit, { anchor: 'middle', size: 30, color: '--muted' }); }  // at 4:30, away from the rest positions
      const gh = el('line', { x1: cx, y1: cy, x2: cx, y2: cy - r + 20, stroke: c, 'stroke-width': 5, 'stroke-dasharray': '10 7',
        'stroke-linecap': 'round', opacity: 0, class: 'swghost' }, g);
      const hand = el('line', { x1: cx, y1: cy, x2: cx, y2: cy - r + 20, stroke: c, 'stroke-width': 7, 'stroke-linecap': 'round', class: 'swhand' }, g);
      el('circle', { cx, cy, r: 11, fill: c }, g);
      if (o.label) P.label(g, cx, cy + r + 100, o.label, { anchor: 'middle', size: 34, weight: 700, color: c });
      let cur = 0;
      const api = {
        g, hand,
        set(v) {
          cur = v;
          const [x, y] = pt(v, r - 20); hand.setAttribute('x2', x); hand.setAttribute('y2', y);
          sec.setAttribute('d', sector(0, v, r - 4));
        },
        ghost(v) {
          if (v === null || v === undefined || v <= cur) { gh.setAttribute('opacity', 0); gsec.setAttribute('d', ''); return; }
          const [x, y] = pt(v, r - 20); gh.setAttribute('x2', x); gh.setAttribute('y2', y); gh.setAttribute('opacity', 0.9);
          gsec.setAttribute('d', sector(cur, v, r - 4));
        },
      };
      api.set(0);
      return api;
    },

    /** Semicircular dial (a rate or level gauge) with a real scale from o.min to o.max (left to right), labelled ticks
     *  o.ticks, a needle and a value arc, and a read-out under the pivot (o.fmt(v) + ' ' + o.unit). o.title above.
     *  Returns {g, set(v), readout}. */
    dial(parent, cx, cy, o) {
      o = o || {};
      const r = o.r || 200, min = o.min || 0, max = o.max || 100, c = col(o.color || '--ddr');
      const fmt = o.fmt || ((v) => Math.round(v).toLocaleString('en-US'));
      const g = el('g', { id: o.id, class: o.cls || 'dial' }, parent);
      const ang = (v) => Math.PI + Math.PI * (v - min) / (max - min);
      const pt = (v, rr) => [cx + rr * Math.cos(ang(v)), cy + rr * Math.sin(ang(v))];
      const arc = (v0, v1, rr) => { const [x0, y0] = pt(v0, rr), [x1, y1] = pt(v1, rr); return `M${x0},${y0} A${rr},${rr} 0 0 1 ${x1},${y1}`; };
      el('path', { d: arc(min, max, r), fill: 'none', stroke: col('--grey-l'), 'stroke-width': 22 }, g);
      const va = el('path', { d: '', fill: 'none', stroke: c, 'stroke-width': 22, class: 'dialarc' }, g);
      (o.ticks || []).forEach((v) => {
        const [x0, y0] = pt(v, r + 14), [x1, y1] = pt(v, r - 14);
        el('line', { x1: x0, y1: y0, x2: x1, y2: y1, stroke: col('--ink'), 'stroke-width': 3 }, g);
        const [tx, ty] = pt(v, r + 34);
        const a = Math.cos(ang(v));
        P.label(g, tx, ty + 10, fmt(v), { anchor: a < -0.3 ? 'end' : a > 0.3 ? 'start' : 'middle', size: 30, mono: true, color: '--muted' });
      });
      const nd = el('line', { x1: cx, y1: cy, x2: cx - r + 30, y2: cy, stroke: col('--ink'), 'stroke-width': 7, 'stroke-linecap': 'round', class: 'dialneedle' }, g);
      el('circle', { cx, cy, r: 13, fill: col('--ink') }, g);
      const ro = P.label(g, cx, cy + 62, '', { anchor: 'middle', size: 38, weight: 600, mono: true, color: c });
      if (o.title) P.label(g, cx, cy - r - 70, o.title, { anchor: 'middle', size: 30, color: '--muted' });
      const api = {
        g, readout: ro,
        set(v) {
          const vv = Math.max(min, Math.min(max, v));
          const [x, y] = pt(vv, r - 30); nd.setAttribute('x2', x); nd.setAttribute('y2', y);
          va.setAttribute('d', vv > min ? arc(min, vv, r) : '');
          ro.textContent = fmt(v) + (o.unit ? ' ' + o.unit : '');
        },
      };
      api.set(o.value === undefined ? min : o.value);
      return api;
    },

    /** Horizontal bar chart from zero on a real linear axis. x = the zero line, y = top of the first row, w = width of
     *  the axis (0 to o.max). Row labels right-aligned left of the zero line; value (Plex Mono) and provenance pill
     *  right of each bar. o: max, ticks, unit, rowH, barH, title, titleX, rows: [{label, value, text, color, tag,
     *  tagCls}]. Bars start at width 0: call api.grow(tl, i, at, dur) to grow row i (its value counts up, its pill
     *  fades in at the end), or api.show(i) to draw it complete. Returns {g, rows, grow, show, xOf, axisY}. */
    bars(parent, o) {
      const x = o.x, y = o.y, w = o.w, max = o.max, rowH = o.rowH || 64, barH = o.barH || 38;
      const n = o.rows.length, axisY = y + n * rowH + 6, xOf = (v) => x + w * v / max;
      const g = el('g', { id: o.id, class: o.cls || 'bars' }, parent);
      const grid = el('g', { class: 'barsaxis' }, g);
      (o.ticks || []).forEach((v) => {
        el('line', { x1: xOf(v), y1: y - 8, x2: xOf(v), y2: axisY, stroke: col(v === 0 ? '--ink' : '--grid'), 'stroke-width': v === 0 ? 3 : 2 }, grid);
        P.label(grid, xOf(v), axisY + 38, String(v), { anchor: 'middle', size: 30, mono: true, color: '--muted' });
      });
      el('line', { x1: x, y1: axisY, x2: x + w, y2: axisY, stroke: col('--ink'), 'stroke-width': 2 }, grid);
      if (o.unit) P.label(grid, x + w + 30, axisY + 38, o.unit, { size: 30, color: '--muted' });
      if (o.title) P.label(g, o.titleX === undefined ? x : o.titleX, y - 30, o.title, { size: 32, weight: 600, color: '--ink', cls: 'barstitle' });
      const rows = o.rows.map((r, i) => {
        const cy = y + i * rowH + rowH / 2, c = col(r.color || '--ddr');
        const rg = el('g', { class: 'barrow', 'data-i': i }, g);
        const lab = P.label(rg, x - 18, cy + 11, r.label, { anchor: 'end', size: 30, weight: 600, color: r.labelColor || r.color || '--ink' });
        const bar = el('rect', { x, y: cy - barH / 2, width: 0, height: barH, rx: 4, fill: c, class: 'bar' }, rg);
        const val = P.label(rg, x + 12, cy + 11, '', { size: 30, weight: 600, mono: true, color: '--ink' });
        val.setAttribute('opacity', 0);
        const txt = r.text === undefined ? String(r.value) : r.text;
        // the pill sits after the final value text: measure it once
        val.textContent = txt;
        const vEnd = xOf(r.value) + 12 + val.getComputedTextLength();
        val.textContent = '';
        const tagG = r.tag ? P.tag(rg, vEnd + 14, cy + 11, r.tag, { cls: r.tagCls }) : null;
        if (tagG) tagG.setAttribute('opacity', 0);
        return { g: rg, lab, bar, val, tagG, value: r.value, text: txt, cy };
      });
      const dec = (s) => { const m = /\.(\d+)/.exec(s); return m ? m[1].length : 0; };
      const paint = (R, p) => {
        const e = 1 - Math.pow(1 - p, 3), v = R.value * e;
        R.bar.setAttribute('width', w * v / max);
        R.val.setAttribute('x', xOf(v) + 12);
        R.val.setAttribute('opacity', p > 0 ? 1 : 0);
        const pre = (/^[^\d]*/.exec(R.text) || [''])[0];
        R.val.textContent = p >= 1 ? R.text : pre + v.toFixed(dec(R.text));
      };
      const api = {
        g, rows, xOf, axisY, grid,
        grow(tl, i, at, dur) {
          const R = rows[i]; dur = dur === undefined ? 0.9 : dur;
          tl.fn(at, dur, (p) => paint(R, p));
          if (R.tagG) tl.add(R.tagG, { preset: 'fadeIn', at: tl.T(at) + dur, dur: 0.4 });
          return api;
        },
        show(i) { paint(rows[i], 1); if (rows[i].tagG) rows[i].tagG.setAttribute('opacity', 1); return api; },
      };
      return api;
    },

    /** Sensing array (the bitline drawing of 1.2, reused for the open row in 1.3): `cols` bitlines drawn as fat bars
     *  (area = capacitance) with a charge level inside, one active row of cells (small boxes, charge level inside)
     *  joined to the bitlines by access switches under a wordline, faint further rows along each bitline, and a strip
     *  of sense amplifiers under the bitlines. Absolute coordinates; x, y = top-left of the first bitline.
     *  o: cols, pitch, blW, blH, cell (box size), rows (faint rows), bits ([1,0,...] stored in the active row).
     *  Returns {g, wl, cells:[{box, fill}], bls:[{g, rect, fill, thin}], sw:[line], sa:[rect], others, setBit(j, v),
     *  setCell(j, v), ratio (bitline ÷ cell drawn area), x0, x1, y0, y1, rowY, saY}. Levels v in 0..1. */
    senseArray(parent, x, y, o) {
      o = o || {};
      const C = o.cols || 8, pitch = o.pitch || 110, bw = o.blW || 44, bh = o.blH || 460, cs = o.cell || 36;
      const ink = col('--cell'), amb = col('--amber');
      const bits = o.bits || Array.from({ length: C }, (_, j) => (j % 3 === 1 ? 0 : 1));
      const g = el('g', { id: o.id, class: o.cls || 'sensearray' }, parent);
      const rowY = y + 16, swL = 22;                                  // centre line of the active row (wordline 30 px above it, over the bitline tops)
      const others = el('g', { class: 'sa-others', opacity: 0.22 }, g);
      const nOther = o.rows === undefined ? 4 : o.rows;
      const wls = el('g', { class: 'sa-wls' }, g);
      for (let k = 1; k <= nOther; k++) {
        const ry = rowY + k * ((bh - 70) / nOther);
        el('line', { x1: x - 30, y1: ry - 30, x2: x + (C - 1) * pitch + bw + swL + cs + 30, y2: ry - 30, stroke: ink, 'stroke-width': 2 }, others);
        for (let j = 0; j < C; j++) {
          const bx = x + j * pitch;
          el('rect', { x: bx + bw + swL, y: ry - cs / 2, width: cs, height: cs, fill: 'none', stroke: ink, 'stroke-width': 3 }, others);
          el('line', { x1: bx + bw, y1: ry, x2: bx + bw + swL * 0.6, y2: ry - 12, stroke: ink, 'stroke-width': 3 }, others);
        }
      }
      const wl = el('line', { x1: x - 40, y1: rowY - 30, x2: x + (C - 1) * pitch + bw + swL + cs + 40, y2: rowY - 30,
        stroke: ink, 'stroke-width': 4, class: 'sa-wl' }, wls);
      const bls = [], cells = [], sw = [], sa = [];
      const saY = y + bh + 14;
      for (let j = 0; j < C; j++) {
        const bx = x + j * pitch;
        const thin = el('line', { x1: bx + bw / 2, y1: y, x2: bx + bw / 2, y2: y + bh, stroke: ink, 'stroke-width': 3, class: 'sa-thin' }, g);
        const bg = el('g', { class: 'sa-bl' }, g);
        const fill = el('rect', { x: bx + 3, y: y + bh / 2, width: bw - 6, height: bh / 2 - 3, fill: amb, opacity: 0.75, class: 'sa-blfill' }, bg);
        const rect = el('rect', { x: bx, y, width: bw, height: bh, rx: 6, fill: 'none', stroke: ink, 'stroke-width': 3 }, bg);
        bls.push({ g: bg, rect, fill, thin });
        // access switch: pivots at the bitline edge; open = tilted up, closed = level (animate its rotation)
        const s = el('line', { x1: bx + bw, y1: rowY, x2: bx + bw + swL + 2, y2: rowY, stroke: ink, 'stroke-width': 4,
          'stroke-linecap': 'round', class: 'sa-sw' }, g);
        s.style.transformBox = 'view-box'; s.style.transformOrigin = `${bx + bw}px ${rowY}px`; s.style.transform = 'rotate(-35deg)';
        sw.push(s);
        el('line', { x1: bx + bw + swL * 0.55, y1: rowY - 30, x2: bx + bw + swL * 0.55, y2: rowY - 14, stroke: ink, 'stroke-width': 3, class: 'sa-gate' }, wls);
        const box = el('rect', { x: bx + bw + swL, y: rowY - cs / 2, width: cs, height: cs, fill: '#ffffff', stroke: ink, 'stroke-width': 4, class: 'sa-cell' }, g);
        const cf = el('rect', { x: bx + bw + swL + 3, y: rowY - cs / 2 + 3, width: cs - 6, height: cs - 6, fill: amb, class: 'sa-cellfill' }, g);
        cells.push({ box, fill: cf, bit: bits[j] });
        sa.push(el('rect', { x: bx + bw / 2 - 32, y: saY, width: 64, height: 46, rx: 6, fill: '#ffffff', stroke: ink, 'stroke-width': 3, class: 'sa-amp' }, g));
      }
      const api = {
        g, wl, cells, bls, sw, sa, others, bits, rowY, saY,
        x0: x - 40, x1: x + (C - 1) * pitch + bw + swL + cs + 40, y0: rowY - 30, y1: saY + 46, wlY: rowY - 30,
        ratio: (bw * bh) / (cs * cs),
        setBit(j, v) { const f = bls[j].fill, hh = (bh - 6) * Math.max(0, Math.min(1, v)); f.setAttribute('y', y + bh - 3 - hh); f.setAttribute('height', hh); },
        setCell(j, v) { const f = cells[j].fill, hh = (cs - 6) * Math.max(0, Math.min(1, v)); f.setAttribute('y', rowY + cs / 2 - 3 - hh); f.setAttribute('height', hh); },
      };
      bits.forEach((b, j) => { api.setBit(j, 0.5); api.setCell(j, b); });
      return api;
    },

    /* ---- Added for s1_4 (the exit; THE LADDER). Absolute coordinates, no transform attribute on returned groups. ---- */

    /** A die seen from the top with its banks: `rows` × `cols` bank tiles (the s1_2 tile look: bitline stripes and a
     *  sense-amplifier strip), split in two halves around a horizontal shared datapath strip ("spine"), data pins on the
     *  right edge and `pins` data wires leaving to the right (length o.wireLen). o.consumers: a small square per bank
     *  (a compute unit in a compute-in-memory die; style it yourself: start hidden). Every tile has a glow rect (amber,
     *  opacity 0) to drive per frame. o: cols 8, rows 4, tw 84, th 72, gx 12, gy 12, pad 24, spineH 52, pins 16,
     *  pinPitch 9, wireLen 330, wireColor '--grey'.
     *  Returns {g, body, tiles:[{g, rect, glow, cons, x, y}], spine, spineLine (dot path along the spine), pins (group
     *  of pads), wires (group of <line>, use with P.flow), x0, x1, y0, y1, spineY, wireX0, wireX1}. */
    bankDie(parent, x, y, o) {
      o = o || {};
      const C = o.cols || 8, R = o.rows || 4, tw = o.tw || 84, th = o.th || 72, gx = o.gx || 12, gy = o.gy || 12;
      const pad = o.pad || 24, sH = o.spineH || 52, n = o.pins || 16, pp = o.pinPitch || 9, wl = o.wireLen || 330;
      const ink = col('--cell');
      const g = el('g', { id: o.id, class: o.cls || 'bankdie' }, parent);
      const top = Math.ceil(R / 2), W = C * tw + (C - 1) * gx + 2 * pad, H = R * th + R * gy + sH + 2 * pad;
      const body = el('rect', { x, y, width: W, height: H, rx: 10, fill: '#f1f0ea', stroke: ink, 'stroke-width': 4, class: 'diebody' }, g);
      const spineTop = y + pad + top * th + top * gy, spineY = spineTop + sH / 2;
      const spine = el('rect', { x: x + pad, y: spineTop, width: W - pad, height: sH, rx: 4,
        fill: '#e6e5dd', stroke: ink, 'stroke-width': 2, class: 'diespine' }, g);
      const spineLine = el('line', { x1: x + pad + 10, y1: spineY + 14, x2: x + W, y2: spineY + 14, stroke: 'none', class: 'diespineline' }, g);
      const tiles = [];
      for (let r = 0; r < R; r++) for (let c = 0; c < C; c++) {
        const tx = x + pad + c * (tw + gx), ty = r < top ? y + pad + r * (th + gy) : spineTop + sH + gy + (r - top) * (th + gy);
        const tg = el('g', { class: 'dietile' }, g);
        const rect = el('rect', { x: tx, y: ty, width: tw, height: th, rx: 4, fill: '#ffffff', stroke: ink, 'stroke-width': 3 }, tg);
        const glow = el('rect', { x: tx + 2, y: ty + 2, width: tw - 4, height: th - 4, rx: 3, fill: col('--amber'), opacity: 0, class: 'dieglow' }, tg);
        const ns = o.consumers ? 4 : 6;
        for (let k = 0; k < ns; k++) el('rect', { x: tx + 8 + k * 11, y: ty + 8, width: 6, height: th - 28, fill: ink, opacity: 0.28 }, tg);
        el('rect', { x: tx + 5, y: ty + th - 15, width: tw - 10, height: 9, rx: 2, fill: ink }, tg);
        let cons = null;
        if (o.consumers) cons = el('rect', { x: tx + tw - 30, y: ty + 12, width: 22, height: 22, rx: 3, fill: col('--sram'),
          stroke: col('--sram'), 'stroke-width': 3, class: 'diecons', opacity: 0 }, tg);
        tiles.push({ g: tg, rect, glow, cons, x: tx, y: ty });
      }
      // data pins on the right edge, wires leaving to the right
      const pins = el('g', { class: 'diepins' }, g), wires = el('g', { class: 'diewires' }, g);
      for (let i = 0; i < n; i++) {
        const py = spineY + (i - (n - 1) / 2) * pp;
        el('rect', { x: x + W - 8, y: py - 3, width: 16, height: 6, fill: ink }, pins);
        el('line', { x1: x + W + 8, y1: py, x2: x + W + 8 + wl, y2: py, stroke: col(o.wireColor || '--grey'), 'stroke-width': 3,
          'stroke-linecap': 'round', class: 'wire' }, wires);
      }
      return { g, body, tiles, spine, spineLine, pins, wires, x0: x, x1: x + W, y0: y, y1: y + H, spineY,
        wireX0: x + W + 8, wireX1: x + W + 8 + wl, wireY0: spineY - (n - 1) / 2 * pp, wireY1: spineY + (n - 1) / 2 * pp };
    },

    /** Small schematic of one exit (a ladder glyph), centred vertically on cy, starting at x, about w (300) px wide.
     *  kind: 'shared' (processor, one long bus, four chips hanging on stubs: DDR on DIMMs), 'private' (processor, two
     *  short wires, one chip each: GDDR orange, LPDDR teal), 'stack' (one package: processor beside a die stack with
     *  many very short wires: HBM), 'serial' (processor, a long lane with packets, a controller, chips: CXL), 'sram'
     *  (processor with memory blocks inside it, no off-chip wire). Not to scale: wire lengths are only in order.
     *  o.colors overrides the family colours ([main] or [first, second] for 'private').
     *  Returns {g, wires: [<line>] (the data wires, for P.flow), w (drawn width)}. */
    exitGlyph(parent, x, cy, kind, o) {
      o = o || {};
      const g = el('g', { class: 'exitglyph ' + kind }, parent), ink = col('--cell'), wires = [];
      const proc = (px, w, h) => el('rect', { x: px, y: cy - h / 2, width: w, height: h, rx: 6, fill: '#3b4252', class: 'gproc' }, g);
      const chip = (px, py, c, w, h) => el('rect', { x: px, y: py, width: w || 34, height: h || 30, rx: 4, fill: '#2b2f36', stroke: c, 'stroke-width': 3, class: 'gchip' }, g);
      const wire = (x1, y1, x2, y2, c, sw) => { const l = el('line', { x1, y1, x2, y2, stroke: c, 'stroke-width': sw || 4, 'stroke-linecap': 'round', class: 'gwire' }, g); wires.push(l); return l; };
      let w = 300;
      if (kind === 'shared') {
        const c = col((o.colors || ['--ddr'])[0]);
        proc(x, 66, 92);
        wire(x + 66, cy - 22, x + 300, cy - 22, c, 5);
        for (let k = 0; k < 4; k++) {
          const cx = x + 104 + k * 52;
          el('line', { x1: cx + 17, y1: cy - 22, x2: cx + 17, y2: cy + 8, stroke: c, 'stroke-width': 3 }, g);
          chip(cx, cy + 8, c);
        }
      } else if (kind === 'private') {
        const cs = (o.colors || ['--gddr', '--lp']).map(col);
        proc(x, 66, 92);
        [[-24, cs[0]], [24, cs[1 % cs.length]]].forEach(([dy, c]) => { wire(x + 66, cy + dy, x + 118, cy + dy, c, 5); chip(x + 118, cy + dy - 15, c); });
        w = 152;
      } else if (kind === 'stack') {
        const c = col((o.colors || ['--hbmc'])[0]);
        el('rect', { x: x - 12, y: cy - 58, width: 186, height: 116, rx: 10, fill: '#ffffff', stroke: col('--grey'), 'stroke-width': 3, 'stroke-dasharray': '8 6', class: 'gpkg' }, g);
        proc(x, 66, 92);
        const sx = x + 96;
        for (let k = 0; k < 8; k++) el('rect', { x: sx, y: cy - 44 + k * 10, width: 60, height: 7, rx: 2, fill: c }, g);
        el('rect', { x: sx - 4, y: cy + 38, width: 68, height: 10, rx: 2, fill: col('--grey') }, g);
        for (let k = 0; k < 13; k++) wire(x + 66, cy - 36 + k * 6, x + 92, cy - 36 + k * 6, c, 2);
        w = 174;
      } else if (kind === 'serial') {
        const c = col((o.colors || ['--cxl'])[0]);
        proc(x, 66, 92);
        wire(x + 66, cy - 10, x + 214, cy - 10, c, 4);
        wire(x + 66, cy + 10, x + 214, cy + 10, c, 4);
        el('rect', { x: x + 214, y: cy - 30, width: 40, height: 60, rx: 5, fill: '#ffffff', stroke: c, 'stroke-width': 4, class: 'gctrl' }, g);
        chip(x + 266, cy - 34, c, 34, 28); chip(x + 266, cy + 6, c, 34, 28);
      } else if (kind === 'sram') {
        const c = col((o.colors || ['--sram'])[0]);
        proc(x, 150, 92);
        for (let k = 0; k < 4; k++) el('rect', { x: x + 14 + k * 33, y: cy - 30, width: 25, height: 60, rx: 3, fill: c, class: 'gsram' }, g);
        w = 150;
      }
      return { g, wires, w };
    },

    /** THE LADDER (storyboard recurring component 6; 1.4, reprised in 5.1 and 6.1): the exits from the die as rungs
     *  between two vertical rails, ordered by wire length and sharing: slot 0 (bottom) = the longest, most shared wire
     *  (DDR on DIMMs), slot 1 = short private wires (GDDR, LPDDR), slot 2 = thousands of very short wires in one
     *  package (HBM). Act 5 extends it past both ends with add(): slot -1 (below: CXL), slot 3 (above: SRAM).
     *  Each rung: a white bar between the rails, filled in its family colour(s) (split in equal parts for two
     *  families), an exit glyph (P.exitGlyph) left of the ladder, a label right of it with the family names in their
     *  colours ("private wire (GDDR, LPDDR)"), an optional muted second line, and a halo for focus.
     *  o: x (left rail), w (rail spacing, default 240), y (centre of slot 0), step (slot pitch, default 190), glyphX
     *  (default x - 370), labelX (default x + w + 40), rungH (24), size (label px, 32), rungs: [spec].
     *  spec: {key, label, fams: [{name, color}], glyph: kind | null, sub, slot (default: its index)}.
     *  P.ladder.STD = the three standard rungs (keys ddr, priv, hbm); P.ladder.CXL, P.ladder.SRAM = the Act 5 rungs
     *  (slots -1 and 3). Everything starts hidden. API (times are anim.js times):
     *    frame(tl, at, dur)  draws the rails bottom-up and fades in the empty rung outlines (the initial slot range)
     *    show(tl, key, at)   fills a rung (grows from the left), then its glyph and label; for a rung added beyond the
     *                        framed range it first draws its rail segments outward (0.5 s) and its outline
     *    add(spec)           creates a rung at spec.slot (and rail segments up to it), hidden until show()
     *    flow(tl, key, at, dur, {rate})  data dots along the rung glyph's wires (same on-screen speed on every rung)
     *    focus(tl, key, at)  dims every other shown rung to 0.3 and lights this rung's halo (held)
     *    instant()           shows everything already created, with no animation (a scene that opens on the ladder)
     *    yOf(slot), get(key), rungs, g, rails.
     *  Rung parts: R = {key, slot, y, g, outline, fillG, glyph, lab, halo}. Animate R.g with opacity presets only if you
     *  also call focus (focus uses R.g opacity, fill 'forwards'). */
    ladder(parent, o) {
      o = o || {};
      const x = o.x, w = o.w || 240, y0 = o.y, step = o.step || 190, rh = o.rungH || 24, ink = col('--cell');
      const gX = o.glyphX === undefined ? x - 370 : o.glyphX, lX = o.labelX === undefined ? x + w + 40 : o.labelX;
      const g = el('g', { id: o.id, class: o.cls || 'ladder' }, parent);
      const halos = el('g', { class: 'ladhalos' }, g), rails = el('g', { class: 'ladrails' }, g);
      const yOf = (k) => y0 - k * step;
      const segs = {};                 // slot -> [left, right] rail segments (from the inner end to the outer end)
      const seg = (k) => {
        if (segs[k]) return segs[k];
        const a = k >= 0 ? yOf(k) + step / 2 : yOf(k) - step / 2, b = k >= 0 ? yOf(k) - step / 2 : yOf(k) + step / 2;
        segs[k] = [x, x + w].map((rx) => el('line', { x1: rx, y1: a, x2: rx, y2: b, stroke: ink, 'stroke-width': o.railW || 8, class: 'ladrail', opacity: 0 }, rails));
        return segs[k];
      };
      const rungs = [], byKey = {};
      let framed = null;               // [kmin, kmax] once frame() ran
      const api = { g, rails, rungs, yOf, get: (k) => (typeof k === 'number' ? rungs[k] : byKey[k]) };
      api.add = (spec, idx) => {
        const k = spec.slot === undefined ? (idx === undefined ? rungs.length : idx) : spec.slot, cy = yOf(k);
        // rail segments from the nearest existing slot out to this one
        const have = Object.keys(segs).map(Number);
        if (have.length) { const lo = Math.min(...have), hi = Math.max(...have); for (let j = k; j < lo; j++) seg(j); for (let j = hi + 1; j <= k; j++) seg(j); }
        seg(k);
        const R = { key: spec.key, slot: k, y: cy, spec };
        R.g = el('g', { class: 'ladrung', 'data-key': spec.key }, g);
        const fams = spec.fams || [];
        const lab = el('text', { x: lX, y: cy + (spec.sub ? -2 : 11), 'font-size': o.size || 32, 'font-weight': 600, fill: ink, class: 'ladlabel', opacity: 0 }, R.g);
        const ts = (t, c) => { const s = el('tspan', { fill: c ? col(c) : undefined }, lab); s.textContent = t; };
        ts(spec.label + (fams.length ? ' (' : ''));
        fams.forEach((f, i) => { ts(f.name, f.color); if (i < fams.length - 1) ts(', '); });
        if (fams.length) ts(')');
        R.lab = lab;
        if (spec.sub) { R.subLab = P.label(R.g, lX, cy + 38, spec.sub, { size: 30, color: '--muted' }); R.subLab.setAttribute('opacity', 0); }
        const lw = lab.getComputedTextLength();
        R.halo = el('rect', { x: (spec.glyph ? gX : x) - 24, y: cy - step / 2 + 6, width: lX + lw + 24 - ((spec.glyph ? gX : x) - 24),
          height: step - 12, rx: 16, fill: col((fams[0] || {}).color || '--grey'), opacity: 0, class: 'ladhalo' }, halos);
        R.outline = el('rect', { x: x - 4, y: cy - rh / 2, width: w + 8, height: rh, rx: 5, fill: '#ffffff', stroke: col('--grey'), 'stroke-width': 3, opacity: 0, class: 'ladoutline' }, R.g);
        R.fillG = el('g', { class: 'ladfill' }, R.g);
        const nf = Math.max(1, fams.length);
        for (let i = 0; i < nf; i++) el('rect', { x: x - 4 + i * (w + 8) / nf, y: cy - rh / 2, width: (w + 8) / nf, height: rh, rx: i === 0 || i === nf - 1 ? 5 : 0, fill: col((fams[i] || {}).color || '--grey') }, R.fillG);
        R.fillG.style.transformBox = 'fill-box'; R.fillG.style.transformOrigin = '0% 50%'; R.fillG.style.transform = 'scaleX(0)';
        R.glyph = spec.glyph ? P.exitGlyph(R.g, gX, cy, spec.glyph, { colors: fams.map((f) => f.color) }) : null;
        if (R.glyph) R.glyph.g.setAttribute('opacity', 0);
        rungs.push(R); if (spec.key) byKey[spec.key] = R;
        return R;
      };
      (o.rungs || []).forEach((s, i) => api.add(s, i));
      const slotsOf = () => Object.keys(segs).map(Number).sort((a, b) => a - b);
      api.frame = (tl, at, dur) => {
        dur = dur === undefined ? 1.2 : dur;
        const ks = slotsOf(), t0 = tl.T(at), d = dur / ks.length;
        framed = [ks[0], ks[ks.length - 1]];
        ks.forEach((k, i) => {
          segs[k].forEach((ln) => {
            if (k < 0) { const a = ln.getAttribute('y1'); ln.setAttribute('y1', ln.getAttribute('y2')); ln.setAttribute('y2', a); }  // framed: drawn bottom-up
            tl.add(ln, { preset: 'fadeIn', at: t0 + i * d, dur: 0.01 });
            tl.draw(ln, { at: t0 + i * d, dur: d, ease: 'lin' });
          });
        });
        rungs.filter((R) => R.slot >= framed[0] && R.slot <= framed[1]).sort((a, b) => a.slot - b.slot)
          .forEach((R, i) => tl.add(R.outline, { preset: 'fadeIn', at: t0 + dur * 0.6 + i * 0.25, dur: 0.4 }));
        return api;
      };
      api.show = (tl, key, at) => {
        const R = api.get(key); let t = tl.T(at);
        if (!framed || R.slot < framed[0] || R.slot > framed[1]) {
          const below = framed ? R.slot < framed[0] : R.slot < 0;
          const ks = slotsOf().filter((k) => (below ? k >= R.slot && (!framed || k < framed[0]) : k <= R.slot && (!framed || k > framed[1])))
            .sort((a, b) => (below ? b - a : a - b));
          const d = 0.5 / Math.max(1, ks.length);
          ks.forEach((k, i) => segs[k].forEach((ln) => { tl.add(ln, { preset: 'fadeIn', at: t + i * d, dur: 0.01 }); tl.draw(ln, { at: t + i * d, dur: d, ease: 'lin' }); }));
          if (framed) framed = [Math.min(framed[0], R.slot), Math.max(framed[1], R.slot)];
          tl.add(R.outline, { preset: 'fadeIn', at: t + 0.4, dur: 0.3 });
          t += 0.5;
        }
        tl.add(R.fillG, { kf: [{ transform: 'scaleX(0)' }, { transform: 'scaleX(1)' }], at: t, dur: 0.6 });
        if (R.glyph) tl.add(R.glyph.g, { preset: 'fadeRight', at: t + 0.15, dur: 0.5 });
        tl.add(R.lab, { preset: 'fadeUp', at: t + 0.3, dur: 0.5 });
        if (R.subLab) tl.add(R.subLab, { preset: 'fadeUp', at: t + 0.5, dur: 0.5 });
        R.shownAt = t;
        return api;
      };
      api.flow = (tl, key, at, dur, fo) => {
        const R = api.get(key); fo = fo || {};
        if (!R.glyph) return [];
        const fam = (R.spec.fams || [])[0];
        return R.glyph.wires.flatMap((ln) => {
          const L = Math.hypot(ln.x2.baseVal.value - ln.x1.baseVal.value, ln.y2.baseVal.value - ln.y1.baseVal.value);
          const wg = el('g', { class: 'ladflow' }, R.glyph.g); wg.appendChild(ln.cloneNode()); wg.firstChild.setAttribute('stroke', 'none');
          return P.flow(tl, wg, { at, dur, rate: fo.rate || 2.2, speed: (fo.pxs || 110) / L, r: fo.r || (L < 40 ? 3 : 5), color: fo.color || '--cell' });
        });
      };
      api.focus = (tl, key, at) => {
        const R = api.get(key), t = tl.T(at);
        rungs.filter((Q) => Q !== R && Q.shownAt !== undefined).forEach((Q) => tl.add(Q.g, { kf: [{ opacity: 1 }, { opacity: 0.3 }], at: t, dur: 0.5, fill: 'forwards' }));
        tl.add(R.halo, { kf: [{ opacity: 0 }, { opacity: 0.14 }], at: t, dur: 0.5, fill: 'forwards' });
        return api;
      };
      api.instant = () => {
        Object.values(segs).forEach((p) => p.forEach((ln) => ln.setAttribute('opacity', 1)));
        rungs.forEach((R) => {
          R.outline.setAttribute('opacity', 1); R.fillG.style.transform = 'scaleX(1)'; R.lab.setAttribute('opacity', 1);
          if (R.subLab) R.subLab.setAttribute('opacity', 1);
          if (R.glyph) R.glyph.g.setAttribute('opacity', 1);
          R.shownAt = -1;
        });
        framed = slotsOf().length ? [slotsOf()[0], slotsOf().slice(-1)[0]] : null;
        return api;
      };
      return api;
    },

    /* ---- Added for s1_1 "A charge that leaks" (absolute coordinates, no transform attribute on the returned group).
     * Same look as P.senseArray (cell = square box with an amber charge level, switch, wordline above, thin bitline),
     * so 1.1 hands over to 1.2's opening drawing. */

    /** Refresh array: rows × cols cells in the senseArray style (thin bitlines, a wordline per row, switch, cell box
     *  with charge level). x, y = left bitline column origin, centre line of row 0. o: rows, cols, pitchX, pitchY, cell.
     *  Returns {g, cells[r][c] = {box, fill}, wls[r], setLevel(r, c, v), center(r, c) -> [x, y], rowY(r), wlY(r),
     *  x0, x1, y0, y1, s}. Levels v in 0..1 (start full). */
    refreshArray(parent, x, y, o) {
      o = o || {};
      const R = o.rows || 8, C = o.cols || 6, px = o.pitchX || 110, py = o.pitchY || 64, cs = o.cell || 36;
      const ink = col('--cell'), amb = col('--amber');
      const g = el('g', { id: o.id, class: o.cls || 'refresharray' }, parent);
      const rowY = (r) => y + r * py, wlY = (r) => rowY(r) - 28;
      const xEnd = x + (C - 1) * px + 66 + cs;
      const blG = el('g', { class: 'ra-bls' }, g);
      for (let j = 0; j < C; j++) el('line', { x1: x + j * px + 22, y1: y - 44, x2: x + j * px + 22, y2: rowY(R - 1) + 40,
        stroke: ink, 'stroke-width': 3 }, blG);
      const wls = [], cells = [];
      for (let r = 0; r < R; r++) {
        wls.push(el('line', { x1: x - 20, y1: wlY(r), x2: xEnd + 20, y2: wlY(r), stroke: ink, 'stroke-width': 3, class: 'ra-wl' }, g));
        const row = [];
        for (let j = 0; j < C; j++) {
          const bx = x + j * px, a = 35 * Math.PI / 180;
          el('path', { d: `M${bx + 22},${rowY(r)} H${bx + 44} L${bx + 44 + 22 * Math.cos(a)},${rowY(r) - 22 * Math.sin(a)}`,
            fill: 'none', stroke: ink, 'stroke-width': 3, 'stroke-linecap': 'round' }, g);
          el('line', { x1: bx + 55, y1: wlY(r), x2: bx + 55, y2: rowY(r) - 16, stroke: ink, 'stroke-width': 2.5 }, g);
          const box = el('rect', { x: bx + 66, y: rowY(r) - cs / 2, width: cs, height: cs, fill: '#ffffff', stroke: ink, 'stroke-width': 3.5 }, g);
          const fill = el('rect', { x: bx + 69, y: rowY(r) - cs / 2 + 3, width: cs - 6, height: cs - 6, fill: amb }, g);
          row.push({ box, fill });
        }
        cells.push(row);
      }
      return {
        g, cells, wls, rowY, wlY, s: 1,
        x0: x - 20, x1: xEnd + 20, y0: y - 44, y1: rowY(R - 1) + 40,
        center: (r, c) => [x + c * px + 66 + cs / 2, rowY(r)],
        setLevel(r, c, v) { const f = cells[r][c].fill, hh = (cs - 6) * Math.max(0, Math.min(1, v)); f.setAttribute('y', rowY(r) + cs / 2 - 3 - hh); f.setAttribute('height', hh); },
      };
    },

    /** One cell of P.refreshArray drawn large (the zoomed-in cell of 1.1): bitline, wordline, access switch on its
     *  gate, capacitor box with amber charge level and electron dots, plate symbol under it. cx, cy = centre of the
     *  box; o.box = box size (default 200; scale s = box / 36 against refreshArray, so the two line up in a zoom).
     *  Returns {g, bl, wl, sw, box, fill, dots, s, pivot, boxX0, boxX1, boxY0, boxY1, setLevel(v), setSwitch(u 0 open
     *  ..1 closed), setWL(u), setBL(u)}. Drive the setters from ONE tl.fn. */
    cellCloseup(parent, cx, cy, o) {
      o = o || {};
      const B = o.box || 200, s = B / 36, ink = col('--cell'), amb = col('--amber'), n = o.dots || 6;
      const g = el('g', { id: o.id, class: o.cls || 'cellcloseup' }, parent);
      const bx0 = cx - B / 2, by0 = cy - B / 2, blX = bx0 - 44 * s, pvX = blX + 22 * s, wlY = cy - 28 * s;
      const bl = el('line', { x1: blX, y1: o.blTop || cy - 52 * s, x2: blX, y2: o.blBot || cy + 56 * s, stroke: ink, 'stroke-width': 6, 'stroke-linecap': 'round' }, g);
      const wl = el('line', { x1: blX - 60, y1: wlY, x2: bx0 + B + 60, y2: wlY, stroke: ink, 'stroke-width': 6 }, g);
      el('line', { x1: blX, y1: cy, x2: pvX, y2: cy, stroke: ink, 'stroke-width': 6 }, g);
      el('line', { x1: blX + 33 * s, y1: wlY, x2: blX + 33 * s, y2: cy - 14 * s, stroke: ink, 'stroke-width': 5 }, g);
      el('circle', { cx: pvX, cy, r: 7, fill: ink }, g);
      const sw = el('line', { x1: pvX, y1: cy, x2: bx0 - 2, y2: cy, stroke: ink, 'stroke-width': 7, 'stroke-linecap': 'round' }, g);
      sw.style.transformBox = 'view-box'; sw.style.transformOrigin = `${pvX}px ${cy}px`; sw.style.transform = 'rotate(-35deg)';
      // plate: from the box bottom to a ground symbol
      el('path', { d: `M${cx},${by0 + B} V${by0 + B + 34} M${cx - 34},${by0 + B + 34} H${cx + 34} M${cx - 22},${by0 + B + 46} H${cx + 22} M${cx - 10},${by0 + B + 58} H${cx + 10}`,
        fill: 'none', stroke: ink, 'stroke-width': 5 }, g);
      const box = el('rect', { x: bx0, y: by0, width: B, height: B, fill: '#ffffff', stroke: ink, 'stroke-width': 7 }, g);
      const fill = el('rect', { x: bx0 + 7, y: by0 + 7, width: B - 14, height: B - 14, fill: amb }, g);
      const dots = [], dg = el('g', { class: 'cc-dots' }, g), step = (B - 14) / n;
      for (let i = 0; i < n; i++) for (let j = 0; j < n; j++)
        dots.push(el('circle', { cx: bx0 + 7 + step * (j + 0.5), cy: by0 + 7 + step * (i + 0.5), r: Math.min(9, step * 0.22), fill: ink }, dg));
      const api = {
        g, bl, wl, sw, box, fill, dots, dotG: dg, s, pivot: [pvX, cy], blX, wlY,
        boxX0: bx0, boxX1: bx0 + B, boxY0: by0, boxY1: by0 + B,
        setLevel(v) {
          v = Math.max(0, Math.min(1, v));
          const hh = (B - 14) * v, top = by0 + B - 7 - hh;
          fill.setAttribute('y', top); fill.setAttribute('height', hh);
          dots.forEach((d) => { const dy = +d.getAttribute('cy') - top; d.setAttribute('opacity', Math.max(0, Math.min(1, (dy - step * 0.15) / (step * 0.3)))); });
        },
        setSwitch(u) { sw.style.transform = `rotate(${-35 * (1 - Math.max(0, Math.min(1, u)))}deg)`; },
        setWL(u) { wl.setAttribute('stroke-width', 6 + 8 * Math.max(0, Math.min(1, u))); },
        setBL(u) { bl.setAttribute('stroke', u > 0.5 ? amb : ink); bl.setAttribute('stroke-width', 6 + 4 * Math.max(0, Math.min(1, u))); },
      };
      api.setLevel(1);
      return api;
    },
  };
  const TAGC = {
    vendor: ['#e6e5df', '#4a4a45'], jedec: ['#e6e5df', '#4a4a45'], paper: ['#e6e5df', '#4a4a45'], press: ['#e6e5df', '#4a4a45'],
    model: ['#cfe0f5', '#1d4f8f'], sim: ['#e2ddf8', '#4a3cae'], measured: ['#d3ecdd', '#1f6a40'], est: ['#ecebe5', '#5b5a54'],
  };

  // Wire-card styles (kept here so every scene gets the same card)
  const st = document.createElement('style');
  st.textContent = `
    .wirecard table { border-collapse: separate; border-spacing: 0; background:#fff; border-radius:14px;
      box-shadow: 0 2px 10px rgba(20,33,61,.08); font-size:30px; }
    .wirecard th { white-space:nowrap; font-weight:700; padding:16px 26px 10px; text-align:left; border-top:8px solid transparent; }
    .wirecard td { white-space:nowrap; padding:10px 26px; border-top:1px solid var(--grid); font-family:'IBM Plex Mono', monospace; font-size:30px; color:var(--ink); }
    .wirecard td.rl { font-family:'IBM Plex Sans', sans-serif; color:var(--muted); }
  `;
  // The ladder's standard rungs (1.4, 6.1) and the Act 5 extensions (5.1 CXL below, 5.2 SRAM above). Scenes may
  // pass their own specs (other wording, a `sub` line); keep the keys, colours and glyphs.
  P.ladder.STD = [
    { key: 'ddr', label: 'shared wire', fams: [{ name: 'DDR on DIMMs', color: '--ddr' }], glyph: 'shared' },
    { key: 'priv', label: 'private wire', fams: [{ name: 'GDDR', color: '--gddr' }, { name: 'LPDDR', color: '--lp' }], glyph: 'private' },
    { key: 'hbm', label: 'thousands of short wires', fams: [{ name: 'HBM', color: '--hbmc' }], glyph: 'stack' },
  ];
  P.ladder.CXL = { key: 'cxl', slot: -1, label: 'serial link', fams: [{ name: 'CXL', color: '--cxl' }], glyph: 'serial' };
  P.ladder.SRAM = { key: 'sram', slot: 3, label: 'no off-chip wire', fams: [{ name: 'SRAM', color: '--sram' }], glyph: 'sram' };
  document.head.appendChild(st);

  /* ---- THE JOB (storyboard recurring component 5, "the measuring stick"), added with s0_2. Absolute coordinates
   * (no transform attribute on any returned group), so every anim.js preset is safe on them. One instrument in every
   * scene that shows the job (0.2, 2.1, 2.2, 2.6, 3.3, 3.5, 4.3, 5.1): build it with P.job, do not redraw it.
   *   model  = the 70.6 GB block (Llama 3.3 70B at 1 byte per parameter), read left to right once per token
   *   fits   = the capacity container drawn around the block at the same GB scale: "fits" / "does not fit"
   *   counter = "tokens per second, at most" on a real linear axis from 0, with reference ticks (the 12-memory-channel
   *            DDR5 socket at 8.7 from 2.1 on: P.JOB_REF), a read-out and an optional provenance pill. */
  P.JOB_GB = 70.6;                                                      // F5: Llama 3.3 70B, 1 byte per parameter [model]
  P.JOB_REF = { v: 8.7, label: 'DDR5 socket 8.7' };                     // F66: 12 memory channels × DDR5-6400, 614 GB/s

  const mixHex = (a, b, f) => {                                        // blend two #rrggbb colours, f = 0 → a, 1 → b
    const pa = [1, 3, 5].map((i) => parseInt(a.slice(i, i + 2), 16)), pb = [1, 3, 5].map((i) => parseInt(b.slice(i, i + 2), 16));
    return '#' + pa.map((v, i) => Math.round(v + (pb[i] - v) * f).toString(16).padStart(2, '0')).join('');
  };

  /** The model block: `slices` vertical layer slices in a w × h block, with a read head. sweep(u): u in [0, 1) = head
   *  position in the current pass (slices just behind the head glow amber), null = idle. o: w, h, slices (80 for the
   *  big drawing: Llama 3.3 70B has 80 layers; fewer for small copies), gap (px between slices), color, glow (0..1 width
   *  of the trailing glow). Returns {g, slices, head, sweep(u), x, y, w, h}. */
  P.jobModel = function (parent, x, y, o) {
    o = o || {};
    const w = o.w || 560, h = o.h || 200, n = o.slices || 80, gap = o.gap === undefined ? (w / n > 5 ? 1 : 0) : o.gap;
    const base = col(o.color || '--cell'), amber = col('--amber'), glow = o.glow || 0.16;
    const g = el('g', { id: o.id, class: o.cls || 'jobmodel' }, parent);
    const sw = w / n, slices = [];
    for (let i = 0; i < n; i++) {
      slices.push(el('rect', { x: x + i * sw, y, width: Math.max(0.5, sw - gap), height: h, fill: base, class: 'jslice' }, g));
    }
    el('rect', { x, y, width: w, height: h, fill: 'none', stroke: base, 'stroke-width': 2, class: 'jframe' }, g);
    const head = el('line', { x1: x, y1: y - 10, x2: x, y2: y + h + 10, stroke: amber, 'stroke-width': Math.max(4, Math.min(8, h / 25)),
      'stroke-linecap': 'round', opacity: 0, class: 'jhead' }, g);
    let last = -1;
    const api = {
      g, slices, head, x, y, w, h,
      sweep(u) {
        if (u === null || u === undefined || u < 0) {
          if (last !== null) { slices.forEach((s) => s.setAttribute('fill', base)); head.setAttribute('opacity', 0); }
          last = null; return;
        }
        last = u;
        slices.forEach((s, i) => {
          const d = u - (i + 0.5) / n;
          s.setAttribute('fill', d >= 0 && d < glow ? mixHex(base, amber, 1 - d / glow) : base);
        });
        head.setAttribute('x1', x + u * w); head.setAttribute('x2', x + u * w); head.setAttribute('opacity', 1);
      },
    };
    return api;
  };

  /** Read-pass clock for the job: passes of `period` s from `at` until `until` (s or cue strings, resolved with tl.T).
   *  Returns {u(t) → head position or null, k(t) → completed passes (= tokens so far), t0, t1, period}. Use the same
   *  clock for every drawing of the model and for the token output so they stay in step. */
  P.jobClock = function (tl, o) {
    const t0 = tl.T(o.at), t1 = tl.T(o.until), P0 = o.period || 2.4;
    return {
      t0, t1, period: P0,
      u(t) { return t < t0 || t >= t1 ? null : ((t - t0) % P0) / P0; },
      k(t) { return t < t0 ? 0 : Math.floor((Math.min(t, t1) - t0) / P0 + 1e-9); },
    };
  };

  /** "fits?" gauge: a small model block (P.jobModel) inside a capacity container at the same GB scale (block width bw =
   *  70.6 GB). set(capGB): container width = bw × cap ÷ 70.6 (longer than maxW: drawn to maxW with a break mark); a
   *  model larger than the container shows its overflow hatched red, state "does not fit"; otherwise "fits". set(null)
   *  = no container, state "fits?". capLabel(text, tagText, cls): text under the container end (e.g. "96 GB").
   *  o: bw, h, maxW, slices, title. Returns {g, model, set(capGB), state, capLabel(...), x, y, bw, h, maxW}. */
  P.jobFits = function (parent, x, y, o) {
    o = o || {};
    const bw = o.bw || 200, h = o.h || 64, maxW = o.maxW || bw * 2.4, pad = 10, ink = col('--ink'), red = col('--red');
    const g = el('g', { id: o.id, class: o.cls || 'jobfits' }, parent);
    const box = el('path', { d: '', fill: '#ffffff', stroke: ink, 'stroke-width': 4, 'stroke-linejoin': 'round', class: 'jcont' }, g);
    const model = P.jobModel(g, x, y, { w: bw, h, slices: o.slices || 20, gap: 2 });
    const over = el('rect', { x, y: y - 3, width: 0, height: h + 6, fill: red, opacity: 0.45, class: 'jover' }, g);
    const brk = P.label(g, x + maxW + pad + 8, y + h / 2 + 12, '⋯', { size: 40, color: '--muted' });
    brk.setAttribute('opacity', 0);
    const title = P.label(g, x - pad, y - pad - 16, o.title || 'fits?', { size: 30, weight: 700, color: '--muted' });
    const capT = P.label(g, x, y + h + pad + 40, '', { size: 30, mono: true, color: '--ink', weight: 600 });
    let capTag = null;
    const api = {
      g, model, x, y, bw, h, maxW, state: null, title,
      set(cap) {
        if (cap === null || cap === undefined) {
          box.setAttribute('d', ''); over.setAttribute('width', 0); brk.setAttribute('opacity', 0);
          title.textContent = o.title || 'fits?'; title.setAttribute('fill', col('--muted')); api.state = null; return api;
        }
        const cw = bw * cap / P.JOB_GB, drawn = Math.min(cw, maxW), x0 = x - pad, x1 = x + drawn + pad, y0 = y - pad, y1 = y + h + pad;
        // open on the right when the container is longer than shown
        box.setAttribute('d', cw > maxW ? `M${x1},${y0} H${x0} V${y1} H${x1}` : `M${x0},${y0} H${x1} V${y1} H${x0} Z`);
        brk.setAttribute('opacity', cw > maxW ? 1 : 0);
        const fits = cap >= P.JOB_GB;
        over.setAttribute('x', x + Math.max(0, cw)); over.setAttribute('width', fits ? 0 : bw - Math.max(0, cw));
        box.setAttribute('stroke', fits ? ink : red);
        title.textContent = fits ? 'fits ✓' : 'does not fit ✗';
        title.setAttribute('fill', fits ? col('--green') : red);
        api.state = fits;
        capT.setAttribute('x', Math.max(x, x + drawn + pad));
        return api;
      },
      capLabel(text, tagText, cls) {
        capT.textContent = text || '';
        capT.setAttribute('text-anchor', 'end');
        if (capTag) { capTag.remove(); capTag = null; }
        if (tagText) {
          const r = capT.getBBox();
          capTag = P.tag(g, r.x + r.width + 14, +capT.getAttribute('y'), tagText, { cls });
        }
        return api;
      },
    };
    return api;
  };

  /** "tokens per second, at most": a two-line title left of a horizontal track on a real axis from 0 to o.max (tokens
   *  per second), bar from zero, read-out right of the track, reference ticks (grey, labelled above the track).
   *  o: w (track width), max, ticks ([] = no axis numbers), color (the family of the memory in the scene), titleW, refs:
   *  [{v, label, color}], fmt(v). x, y = left end of the title column and top of the track.
   *  API: set(v) (bar + read-out), text(s) (read-out only), tag(text, cls) (pill after the read-out; null removes),
   *  ref(v, label, color) → the tick group, color(c), xOf(v), track {x, y, w, h}. Choose max per scene (no rescaling):
   *  30 covers 0.5 to 25; 120 covers 113. */
  P.jobCounter = function (parent, x, y, o) {
    o = o || {};
    const titleW = o.titleW || 300, tw = o.w || 640, th = 36, max = o.max || 30, tx = x + titleW;
    const xOf = (v) => tx + tw * Math.max(0, Math.min(v, max)) / max;
    const fmt = o.fmt || ((v) => (v < 10 ? v.toFixed(1) : Math.round(v).toString()));
    const g = el('g', { id: o.id, class: o.cls || 'jobcounter' }, parent);
    const t1 = P.label(g, x, y + 10, 'tokens per second,', { size: 30, weight: 600, color: '--ink' });
    const t2 = P.label(g, x, y + 46, 'at most', { size: 30, weight: 600, color: '--ink' });
    el('rect', { x: tx, y, width: tw, height: th, rx: 6, fill: col('--grey-l'), class: 'jtrack' }, g);
    const bar = el('rect', { x: tx, y, width: 0, height: th, rx: 6, fill: col(o.color || '--grey'), class: 'jbar' }, g);
    el('line', { x1: tx, y1: y - 8, x2: tx, y2: y + th + 8, stroke: col('--ink'), 'stroke-width': 3 }, g);
    const axis = el('g', { class: 'jaxis' }, g);
    (o.ticks || []).forEach((v) => {
      el('line', { x1: xOf(v), y1: y + th, x2: xOf(v), y2: y + th + 10, stroke: col('--muted'), 'stroke-width': 2 }, axis);
      P.label(axis, xOf(v), y + th + 42, String(v), { anchor: 'middle', size: 30, mono: true, color: '--muted' });
    });
    const refs = el('g', { class: 'jrefs' }, g);
    const ro = P.label(g, tx + tw + 24, y + th - 4, '', { size: 38, weight: 700, mono: true, color: o.color || '--ink' });
    let pill = null, pillSpec = null;
    const placePill = () => {
      if (pill) { pill.remove(); pill = null; }
      if (pillSpec && ro.textContent) pill = P.tag(g, tx + tw + 24 + ro.getComputedTextLength() + 14, y + th - 4, pillSpec[0], { cls: pillSpec[1] });
    };
    const api = {
      g, bar, readout: ro, refs, axis, title: [t1, t2], xOf, max, track: { x: tx, y, w: tw, h: th },
      set(v) { bar.setAttribute('width', xOf(v) - tx); ro.textContent = v === null ? '' : fmt(v); placePill(); return api; },
      text(s) { ro.textContent = s || ''; placePill(); return api; },
      tag(text, cls) { pillSpec = text ? [text, cls || 'model'] : null; placePill(); return api; },
      color(c) { bar.setAttribute('fill', col(c)); ro.setAttribute('fill', col(c)); return api; },
      /** A reference tick through the track, labelled above it (anchor middle; o2.anchor start | end to dodge). */
      ref(v, label, o2) {
        o2 = o2 || {};
        const rg = el('g', { class: 'jref' }, refs), c = col(o2.color || '--grey');
        el('line', { x1: xOf(v), y1: y - 16, x2: xOf(v), y2: y + th + 16, stroke: c, 'stroke-width': 5 }, rg);
        P.label(rg, xOf(v), y - 26, label, { anchor: o2.anchor || 'middle', size: 30, weight: 600, color: c });
        return rg;
      },
    };
    (o.refs || []).forEach((r) => api.ref(r.v, r.label, r));
    return api;
  };

  /** THE JOB instrument: P.jobFits (left) + P.jobCounter (right) on one row. x, y = top left (the fits title sits at
   *  y + 30, the block and track centres at about y + 90). o: fits {bw, h, maxW}, counter {w, max, ticks, color, refs,
   *  titleW}, cap (GB, or null), gapX (between the fits area and the counter). Returns {g, fits, counter, model, sweep(u)}:
   *  sweep(u) drives the small model block (use the scene's P.jobClock). Typical full width ≈ 1,650 px. */
  P.job = function (parent, x, y, o) {
    o = o || {};
    const g = el('g', { id: o.id, class: o.cls || 'job' }, parent);
    const fo = Object.assign({ bw: 200, h: 64 }, o.fits || {});
    fo.maxW = fo.maxW || fo.bw * 2.4;
    const fits = P.jobFits(g, x + 10, y + 58, fo);
    const co = Object.assign({}, o.counter || {});
    const counter = P.jobCounter(g, x + 10 + fo.maxW + 20 + (o.gapX || 70), y + 58 + fo.h / 2 - 18, co);
    if (o.cap !== undefined) fits.set(o.cap);
    return { g, fits, counter, model: fits.model, sweep: (u) => fits.model.sweep(u) };
  };
  window.P = P;
})();

/* ---- Added with s0_1 "Four packages, one kind of cell": THE PACKAGE DRAWINGS, side cut-away (storyboard recurring
 * component 1; returns in 4.3 and 6.2). Own block (appended), so concurrent additions above stay untouched.
 * Absolute coordinates, no transform attribute on any returned group: every anim.js preset is safe on them. ---- */
(function () {
  const P = window.P, el = P.el, col = P.col;
  const KINDS = {
    ddr5: { color: '--ddr', name: 'DDR5', what: 'x8 chip: one die, BGA balls' },
    lpddr5x: { color: '--lp', name: 'LPDDR5X', what: 'package: several dies, wire-bonded in a staircase, BGA balls' },
    gddr7: { color: '--gddr', name: 'GDDR7', what: 'chip: one die, flip-chip bumps, BGA balls' },
    hbm3e: { color: '--hbmc', name: 'HBM3E', what: 'stack: 12 core dies on a grey base die, TSV columns, microbumps' },
  };

  /** One memory package seen from the side, cut open. kind: 'ddr5' | 'lpddr5x' | 'gddr7' | 'hbm3e' (P.pkgSide.ORDER).
   *  cx = centre x, y = top of the body. All four share one body size (o.w 280 × o.h 170) on purpose: the real parts are
   *  all about 1 mm thick and 10-15 mm across, so the drawing is schematic (vertical exaggerated) but does not suggest
   *  that one is bigger. Inside: memory dies in the family colour (DDR5 one die; LPDDR5X o.dies (4) staircase dies with
   *  gold bond wires; GDDR7 one flip-chip die on bumps; HBM3E o.dies (12) thin core dies filling the height, TSV
   *  columns, on a wider GREY base die (holds no cells) with a fringe of microbumps). The BGA parts sit on a brown
   *  organic substrate with solder balls. Closed state: a dark mould "lid" (#2b2f36, family-colour edge, the P.chip
   *  look) covers the inside; open(tl, at, dur) lifts it away (translateY -70 px + fade) to show the cut face.
   *  o: w, h, dies, color, id.
   *  Returns {g, kind, color, lid, shell, inner, under, contacts (balls / microbumps), dies: [rect] (index 0 = bottom
   *  die), base (HBM base die or null), sub (substrate or null), tsv, bonds, x0, x1, y0, y1 (bottom of the contacts),
   *  bodyBottom, dieCenter(i) -> [x, y] (default: the DDR5/GDDR7 die, the LPDDR5X top die, an HBM3E middle core die),
   *  dieBox(i) -> {x, y, w, h}, open(tl, at, dur), openNow()}. */
  P.pkgSide = function (parent, kind, cx, y, o) {
    o = o || {};
    const K = KINDS[kind];
    if (!K) throw new Error('P.pkgSide: unknown kind ' + kind);
    const w = o.w || 280, h = o.h || 170, c = col(o.color || K.color), ink = col('--cell');
    const x0 = cx - w / 2, x1 = cx + w / 2, yB = y + h, hbm = kind === 'hbm3e';
    const g = el('g', { id: o.id, class: 'pkgside ' + kind }, parent);
    const shell = el('g', { class: 'pk-shell' }, g), under = el('g', { class: 'pk-under' }, g);
    const inner = el('g', { class: 'pk-inner' }, g), lid = el('g', { class: 'pk-lid' }, g);
    // mould region (HBM: the moulded core-die stack sits inside the wider base die)
    const mx0 = hbm ? x0 + 14 : x0, mx1 = hbm ? x1 - 14 : x1, my1 = hbm ? yB - 24 : yB;
    el('rect', { x: mx0, y, width: mx1 - mx0, height: my1 - y, rx: 6, fill: '#efeee8', stroke: c, 'stroke-width': 3,
      'stroke-dasharray': '10 7', class: 'pk-cut' }, shell);
    const dies = [];
    let base = null, sub = null, tsv = null, bonds = null;
    const contacts = el('g', { class: 'pk-contacts' }, under);
    const die = (dx, dy, dw, dh, i) => { const r = el('rect', { x: dx, y: dy, width: dw, height: dh, rx: 2, fill: c, class: 'pk-die', 'data-i': i }, inner); dies.push(r); return r; };
    if (hbm) {
      base = el('rect', { x: x0, y: yB - 24, width: w, height: 24, rx: 3, fill: col('--grey'), class: 'pk-base' }, under);
      const n = o.dies || 12, top = y + 10, pitch = (my1 - 3 - top) / n, dh = Math.max(4, pitch - 3);
      for (let i = 0; i < n; i++) die(mx0 + 8, my1 - 3 - (i + 1) * pitch + (pitch - dh), mx1 - mx0 - 16, dh, i);
      tsv = el('g', { class: 'pk-tsv' }, inner);
      for (let k = 0; k < 4; k++) {
        const tx = mx0 + 8 + (mx1 - mx0 - 16) * (k + 0.5) / 4;
        el('line', { x1: tx, y1: top, x2: tx, y2: yB - 4, stroke: '#3a1233', 'stroke-width': 3 }, tsv);
      }
      for (let bx = x0 + 8; bx <= x1 - 7; bx += 8) el('circle', { cx: bx, cy: yB + 4, r: 3, fill: ink, class: 'pk-ball' }, contacts);
    } else {
      sub = el('rect', { x: x0, y: yB, width: w, height: 22, rx: 3, fill: '#7d6b4f', class: 'pk-sub' }, under);
      for (let bx = x0 + 22; bx <= x1 - 20; bx += 30) el('circle', { cx: bx, cy: yB + 33, r: 10, fill: '#b9b8b0', stroke: ink, 'stroke-width': 2, class: 'pk-ball' }, contacts);
      if (kind === 'ddr5') die(cx - w * 0.34, yB - 26, w * 0.68, 22, 0);
      else if (kind === 'gddr7') {
        die(cx - w * 0.3, yB - 38, w * 0.6, 28, 0);
        for (let bx = cx - w * 0.3 + 10; bx < cx + w * 0.3 - 4; bx += 14) el('circle', { cx: bx, cy: yB - 5, r: 3.5, fill: ink }, inner);
      } else {                                   // lpddr5x: staircase stack, bond wires from each exposed left edge
        const n = o.dies || 4, dw = w * 0.58, dh = 16, gp = 6, st = 16;
        bonds = el('g', { class: 'pk-bonds' }, inner);
        for (let i = 0; i < n; i++) {
          const dx = x0 + 56 + i * st, dy = yB - 4 - (i + 1) * dh - i * gp;
          die(dx, dy, dw, dh, i);
          el('path', { d: `M${dx + 6},${dy + 3} Q${dx - 10 - i * 4},${dy - 16} ${x0 + 14 + i * 10},${yB - 1}`, fill: 'none', stroke: '#b08d3c', 'stroke-width': 2.5 }, bonds);
        }
      }
    }
    el('rect', { x: mx0, y, width: mx1 - mx0, height: my1 - y, rx: 6, fill: '#2b2f36', stroke: c, 'stroke-width': 4, class: 'pk-mold' }, lid);
    el('line', { x1: mx0 + 14, y1: y + 12, x2: mx1 - 14, y2: y + 12, stroke: '#ffffff', 'stroke-width': 2, opacity: 0.18 }, lid);
    const box = (i) => {
      const r = dies[i === undefined ? (hbm ? Math.floor(dies.length / 2) : dies.length - 1) : i];
      return { x: +r.getAttribute('x'), y: +r.getAttribute('y'), w: +r.getAttribute('width'), h: +r.getAttribute('height') };
    };
    const api = {
      g, kind, color: c, lid, shell, inner, under, contacts, dies, base, sub, tsv, bonds,
      x0, x1, y0: y, y1: hbm ? yB + 7 : yB + 43, bodyBottom: yB,
      dieBox: box,
      dieCenter(i) { const b = box(i); return [b.x + b.w / 2, b.y + b.h / 2]; },
      open(tl, at, dur) {
        tl.add(lid, { kf: [{ transform: 'translateY(0px)', opacity: 1 }, { transform: 'translateY(-70px)', opacity: 0 }], at, dur: dur || 0.9, ease: 'inout' });
        return api;
      },
      openNow() { lid.setAttribute('opacity', 0); return api; },
    };
    return api;
  };
  P.pkgSide.KINDS = KINDS;
  P.pkgSide.ORDER = ['ddr5', 'lpddr5x', 'gddr7', 'hbm3e'];
})();

/* ---- Added with s1_3 "Doing more at once": THE CHANNEL and THE ATOM (reused in 2.1 and 2.5). Absolute coordinates, no
 * transform attribute on any returned group, so every anim.js preset is safe on them. ---- */
(function () {
  const P = window.P, el = P.el, col = P.col;

  /** A channel as a schematic: chips side by side (top view, the P.chip look), each with its data wires dropping
   *  down and turning into ONE horizontal band that runs to a processor box; above the chips, one set of command
   *  wires (a thin bundle) leaves the processor and drops to every chip. No crossings: the chip nearest the processor
   *  takes the top rows of the band. x, y = top-left of the first chip.
   *  o: chips (count, default 4, or an array of {wires, color, label} for mixed chips, e.g. check chips in 2.1),
   *     wires (per chip, 8), color ('--ddr'), chipW 170, chipH 110, chipPitch 220, chipLabel ('chip'), wirePitch 9,
   *     rowPitch 7, drop 70 (chip bottom to the first band row), side ('right' | 'left': where the processor sits),
   *     procGap 90 (from the last chip to the processor), procW 170, procLabel ('processor'), proc (true),
   *     cmdN 3 (lines in the command bundle), cmdGap 60 (bundle height above the chips), wireColor (chip colour),
   *     cmdColor ('--ink').
   *  Returns {g, chips:[{g, rect, x, y, w, h, cx}], wires:[<path>] (band rows top to bottom), wireGroup (use with
   *  P.flow or your own dots), cmd (group: bundle + drops), cmdLines:[<line>], drops:[<line>], proc, procRect,
   *  band:{x0, x1, y0, y1}, rowY(k), cmdY, x0, x1, y0, y1, n (wires in all)}. */
  P.channel = function (parent, x, y, o) {
    o = o || {};
    const fam = o.color || '--ddr';
    const specs = Array.isArray(o.chips) ? o.chips : Array.from({ length: o.chips || 4 }, () => ({}));
    const cw = o.chipW || 170, chH = o.chipH || 110, cp = o.chipPitch || 220, wp = o.wirePitch || 9, rp = o.rowPitch || 7;
    const drop = o.drop === undefined ? 70 : o.drop, side = o.side || 'right', procW = o.procW || 170;
    const procGap = o.procGap === undefined ? 90 : o.procGap, cmdN = o.cmdN || 3, cmdGap = o.cmdGap || 60;
    const ink = col('--ink');
    const g = el('g', { id: o.id, class: o.cls || 'channel' }, parent);
    const nC = specs.length, per = specs.map((s) => s.wires || o.wires || 8), n = per.reduce((a, b) => a + b, 0);
    const chipsX1 = x + (nC - 1) * cp + cw;
    const row0 = y + chH + drop, rowY = (k) => row0 + k * rp, bandY1 = rowY(n - 1);
    const procX = side === 'right' ? chipsX1 + procGap : x - procGap - procW;
    const cmdY = y - cmdGap;
    // processor
    let proc = null, procRect = null;
    if (o.proc !== false) {
      proc = el('g', { class: 'chproc' }, g);
      procRect = el('rect', { x: procX, y: cmdY - 34, width: procW, height: bandY1 + 34 - (cmdY - 34), rx: 10, fill: '#3b4252' }, proc);
      P.label(proc, procX + procW / 2, cmdY + 4, o.procLabel || 'processor', { anchor: 'middle', color: '#ffffff', weight: 600 });
    }
    // data wires: chip i, wire j -> row k; the chip nearest the processor takes the top rows
    const order = side === 'right' ? specs.map((_, i) => nC - 1 - i) : specs.map((_, i) => i);
    const wireGroup = el('g', { class: 'chwires' }, g);
    const wires = new Array(n);
    let k = 0;
    order.forEach((i) => {
      const cx = x + i * cp + cw / 2, c = col(specs[i].wireColor || specs[i].color || o.wireColor || fam);
      for (let jj = 0; jj < per[i]; jj++) {
        const j = side === 'right' ? per[i] - 1 - jj : jj;        // the wire nearest the processor turns first
        const wx = cx + (j - (per[i] - 1) / 2) * wp, ry = rowY(k);
        const xEnd = side === 'right' ? procX : procX + procW;
        wires[k] = el('path', { d: `M${wx},${y + chH} V${ry} H${xEnd}`, fill: 'none', stroke: c, 'stroke-width': 3,
          'stroke-linejoin': 'round', class: 'wire', 'data-chip': i }, wireGroup);
        k++;
      }
    });
    // command wires: one bundle from the processor over all chips, a drop to each chip
    const cmd = el('g', { class: 'chcmd' }, g), cmdLines = [], drops = [];
    const farX = side === 'right' ? x + cw / 2 : x + (nC - 1) * cp + cw / 2;
    const nearX = side === 'right' ? procX : procX + procW;
    const cc = col(o.cmdColor || '--ink');
    for (let m = 0; m < cmdN; m++) {
      const yy = cmdY + (m - (cmdN - 1) / 2) * 6;
      cmdLines.push(el('line', { x1: nearX, y1: yy, x2: farX - 4, y2: yy, stroke: cc, 'stroke-width': 2.5, class: 'cmdline' }, cmd));
    }
    // chips
    const chips = specs.map((s, i) => {
      const cx0 = x + i * cp, c = col(s.color || fam);
      drops.push(el('line', { x1: cx0 + cw / 2, y1: cmdY + (cmdN - 1) * 3, x2: cx0 + cw / 2, y2: y, stroke: cc, 'stroke-width': 5, class: 'cmddrop' }, cmd));
      const cg = el('g', { class: 'chchip' }, g);
      const rect = el('rect', { x: cx0, y, width: cw, height: chH, rx: 8, fill: '#2b2f36', stroke: c, 'stroke-width': 4 }, cg);
      el('circle', { cx: cx0 + 14, cy: y + 14, r: 5, fill: '#6b6f78' }, cg);
      const lab = s.label !== undefined ? s.label : (o.chipLabel === undefined ? 'chip' : o.chipLabel);
      if (lab) P.label(cg, cx0 + cw / 2, y + chH / 2 + 10, lab, { anchor: 'middle', color: '#ffffff', weight: 600 });
      return { g: cg, rect, x: cx0, y, w: cw, h: chH, cx: cx0 + cw / 2 };
    });
    const bx0 = side === 'right' ? x : procX + procW, bx1 = side === 'right' ? procX : chipsX1;
    return { g, chips, wires, wireGroup, cmd, cmdLines, drops, proc, procRect, rowY, cmdY, n,
      band: { x0: bx0, x1: bx1, y0: row0, y1: bandY1 },
      x0: Math.min(x, procX), x1: Math.max(chipsX1, procX + procW), y0: cmdY - 34, y1: bandY1 };
  };

  /** THE ATOM as a brick: `wires` rows × `beats` columns of square cells, one bit per wire per beat (row = wire,
   *  column = beat). Same cell size in every scene, so bricks of different memories compare by area.
   *  x, y = top-left. o: wires 32, beats 16, cell 11, gap 1, color ('--ddr'), empty ('#ffffff'), frame (true),
   *  filled (false: start empty).
   *  Returns {g, cells:[rect] (column-major: index = beat * wires + wire), frame, w, h, x, y, pitch,
   *  fill(nBeats) (columns 0..n-1 coloured, the rest empty), setColor(c),
   *  reflow(u, wires2) (u 0..1: the same cells rearranged into wires2 rows, bottom-left fixed: the lower rows slide to
   *  the end of the burst (u 0-0.5), then the upper rows drop (u 0.5-1): the rule "wires × beats = atom (fixed)")}. */
  P.atomBrick = function (parent, x, y, o) {
    o = o || {};
    const R = o.wires || 32, C = o.beats || 16, cs = o.cell || 11, gp = o.gap === undefined ? 1 : o.gap, p = cs + gp;
    let fc = col(o.color || '--ddr');
    const empty = o.empty || '#ffffff', ink = col('--ink');
    const g = el('g', { id: o.id, class: o.cls || 'atombrick' }, parent);
    const w = C * p - gp, h = R * p - gp, yb = y + h;
    const bg = el('rect', { x: x - 3, y: y - 3, width: w + 6, height: h + 6, fill: col('--grid'), class: 'atombg' }, g);
    const cells = [];
    for (let c = 0; c < C; c++) for (let r = 0; r < R; r++) {
      cells.push(el('rect', { x: x + c * p, y: y + r * p, width: cs, height: cs, fill: o.filled ? fc : empty, class: 'atomcell' }, g));
    }
    const frame = el('rect', { x: x - 3, y: y - 3, width: w + 6, height: h + 6, fill: 'none', stroke: fc, 'stroke-width': 3,
      rx: 2, class: 'atomframe', opacity: o.frame === false ? 0 : 1 }, g);
    let nFilled = o.filled ? C : 0;
    const sm = (u) => { u = Math.max(0, Math.min(1, u)); return u * u * (3 - 2 * u); };
    const api = {
      g, cells, frame, bg, w, h, x, y, pitch: p, wires: R, beats: C,
      fill(n) {
        nFilled = n;
        cells.forEach((e, i) => e.setAttribute('fill', Math.floor(i / R) < n ? fc : empty));
      },
      setColor(c) { fc = col(c); frame.setAttribute('stroke', fc); api.fill(nFilled); },
      reflow(u, R2) {
        // the rows from R2 down slide right (to the end of the burst), then the rows above them drop to the bottom:
        // two clean moves, no overlap; works for any R2 (rows r go to column c + floor(r / R2) * beats, row r % R2)
        const sx = sm(2 * u), sy = sm(2 * u - 1), q = Math.ceil(R / R2);
        const C2 = C * q, w2 = C2 * p - gp, h2 = R2 * p - gp;
        cells.forEach((e, i) => {
          const c0 = Math.floor(i / R), r0 = i % R, c1 = c0 + Math.floor(r0 / R2) * C, r1 = r0 % R2;
          const xa = x + c0 * p, ya = yb - (R - r0) * p + gp, xb = x + c1 * p, yb2 = yb - (R2 - r1) * p + gp;
          e.setAttribute('x', xa + (xb - xa) * sx); e.setAttribute('y', ya + (yb2 - ya) * sy);
        });
        const W = w + (w2 - w) * sx, H = h + (h2 - h) * sy;
        [frame, bg].forEach((r) => { r.setAttribute('y', yb - H - 3); r.setAttribute('width', W + 6); r.setAttribute('height', H + 6); });
      },
    };
    return api;
  };
})();

/* ---- Added with s2_4 "Buffer the data too" (absolute coordinates unless stated; additive only) -------------------
 * THE DATA BUFFER (the LRDIMM's buffer; 2.4 says "Remember this buffer; it comes back": reuse this look in 2.6, MRDIMM)
 *   P.dbGlyph(parent, cx, cy, s, {color})     -> the buffer's mark: two opposed solid triangles (data goes both ways),
 *        height s, width 1.76 s, centred at (cx, cy). On P.module's small buffers use s ≈ 14.
 *   P.dataBuffer(parent, cx, cy, {w, h, color, pins, label, sw}) -> {g, body, glyph, pinsTop, pinsBot, label, w, h, cx, cy}
 *        the buffer drawn large: white body, family-colour outline (storyboard rule), the dbGlyph inside, short pins on
 *        top (to the chips) and bottom (to the bus); optional label under it in the family colour.
 *   P.moduleBuffers(moduleGroup, {color, s}) -> [{rect, glyph, x, y, X, Y}] marks every 'mdb' buffer of a P.module
 *        (db: true) with the dbGlyph; x, y = buffer centre in the module's local coords, X, Y = on the page.
 * THE CORNER EYE of Act 2 (2.2–2.6: "each fix moves it"):
 *   P.marginEye(parent, x, y, {w, h, color, full, mv, title, traces, dec}) -> {g, set(mv), readout, ruler, opening(mv)}
 *        an NRZ eye in P.eye's look (white box, thin translucent traces, same transition shape) whose opening follows a
 *        margin in mV: opening px = mv / full × rail separation (0.76 h). full (default 200 mV) is a drawing constant
 *        (no claim about the swing): keep the default in every scene so openings compare. A ruler spans the opening;
 *        the read-out ("56 mV", Plex Mono) sits under the box; title (optional) above it. set(mv) redraws (call it from
 *        ONE tl.fn). */
(function () {
  const P = window.P, el = P.el, col = P.col;

  P.dbGlyph = function (parent, cx, cy, s, o) {
    o = o || {};
    const c = col(o.color || '--ddr'), g = el('g', { class: o.cls || 'dbglyph' }, parent);
    const hw = s * 0.38, dx = s * 0.5;
    el('path', { d: `M${cx - dx - hw},${cy + s / 2} L${cx - dx + hw},${cy + s / 2} L${cx - dx},${cy - s / 2} Z`, fill: c }, g);
    el('path', { d: `M${cx + dx - hw},${cy - s / 2} L${cx + dx + hw},${cy - s / 2} L${cx + dx},${cy + s / 2} Z`, fill: c }, g);
    return g;
  };

  P.dataBuffer = function (parent, cx, cy, o) {
    o = o || {};
    const w = o.w || 240, h = o.h || 150, c = col(o.color || '--ddr'), np = o.pins === undefined ? 8 : o.pins, sw = o.sw || 6;
    const g = el('g', { id: o.id, class: o.cls || 'databuffer' }, parent);
    const pinsTop = el('g', { class: 'dbpins' }, g), pinsBot = el('g', { class: 'dbpins' }, g);
    for (let i = 0; i < np; i++) {
      const px = cx - w / 2 + w * (i + 0.5) / np;
      el('line', { x1: px, y1: cy - h / 2 - 22, x2: px, y2: cy - h / 2, stroke: col('--grey'), 'stroke-width': 5 }, pinsTop);
      el('line', { x1: px, y1: cy + h / 2, x2: px, y2: cy + h / 2 + 22, stroke: col('--grey'), 'stroke-width': 5 }, pinsBot);
    }
    const body = el('rect', { x: cx - w / 2, y: cy - h / 2, width: w, height: h, rx: Math.min(14, h * 0.1), fill: '#ffffff',
      stroke: c, 'stroke-width': sw, class: 'dbbody' }, g);
    const glyph = P.dbGlyph(g, cx, cy, h * 0.46, { color: c });
    let label = null;
    if (o.label) label = P.label(g, cx, cy + h / 2 + 76, o.label, { anchor: 'middle', size: o.labelSize || 34, weight: 700, color: c });
    return { g, body, glyph, pinsTop, pinsBot, label, w, h, cx, cy };
  };

  P.moduleBuffers = function (mod, o) {
    o = o || {};
    const m = /translate\(\s*([-\d.]+)[\s,]+([-\d.]+)\s*\)/.exec(mod.getAttribute('transform') || '') || [0, 0, 0];
    const ox = +m[1], oy = +m[2];
    return Array.from(mod.querySelectorAll('.mdb')).map((r) => {
      const x = +r.getAttribute('x') + +r.getAttribute('width') / 2, y = +r.getAttribute('y') + +r.getAttribute('height') / 2;
      const glyph = P.dbGlyph(mod, x, y, o.s || 14, { color: o.color || '--ddr' });
      return { rect: r, glyph, x, y, X: ox + x, Y: oy + y };
    });
  };

  P.marginEye = function (parent, x, y, o) {
    o = o || {};
    const w = o.w || 320, h = o.h || 210, c = col(o.color || '--ddr'), full = o.full || 200, K = o.traces || 9;
    const ink = col('--ink');
    const g = el('g', { id: o.id, class: o.cls || 'margineye' }, parent);
    if (o.title) P.label(g, x + w / 2, y - 18, o.title, { anchor: 'middle', size: 30, color: '--muted' });
    el('rect', { x, y, width: w, height: h, fill: '#ffffff', stroke: col('--grid'), 'stroke-width': 2, rx: 6 }, g);
    const top = y + h * 0.12, bot = y + h * 0.88, D = bot - top;
    const lv = (k) => (k ? top : bot);
    let seed = 11;
    const rnd = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647 - 0.5; };
    // each level's band grows inward from its rail (0 = on the rail, 1 = the inner edge); every trace keeps its own
    // draws, and the centre symbols of each family of K traces span the whole band (k / (K - 1) runs 0..1), so the
    // drawn inner edge is exactly the stated opening; the box never overflows
    const traces = [];
    for (let a = 0; a < 2; a++) for (let b = 0; b < 2; b++) for (let cc = 0; cc < 2; cc++) for (let k = 0; k < K; k++) {
      const nb = K > 1 ? Math.pow(k / (K - 1), 1.6) : 0;   // denser near the rail, a few traces at the inner edge
      traces.push({ a, b, c: cc, na: Math.pow(rnd() + 0.5, 1.6), nb, nc: Math.pow(rnd() + 0.5, 1.6), j1: rnd() * w * 0.05, j2: rnd() * w * 0.05,
        p: el('path', { d: '', fill: 'none', stroke: c, 'stroke-width': 2, opacity: 0.3, class: 'trace' }, g) });
    }
    const tr = (x0, y0, y1, jx) => `C${x0 + w * 0.1 + jx},${y0} ${x0 + w * 0.1 + jx},${y1} ${x0 + w * 0.2 + jx},${y1}`;
    const ruler = el('g', { class: 'eyeruler' }, g);
    const rx = x + w / 2;
    const rl = el('line', { x1: rx, y1: 0, x2: rx, y2: 0, stroke: ink, 'stroke-width': 3 }, ruler);
    const t1 = el('line', { x1: rx - 30, y1: 0, x2: rx + 30, y2: 0, stroke: ink, 'stroke-width': 3 }, ruler);
    const t2 = el('line', { x1: rx - 30, y1: 0, x2: rx + 30, y2: 0, stroke: ink, 'stroke-width': 3 }, ruler);
    // the opening as in P.eye (dashed ink ellipse over the flat middle, where no trace crosses), under the ruler
    const openEl = el('ellipse', { cx: x + w / 2, cy: y + h / 2, rx: w * 0.2, ry: 2, fill: '#ffffff', 'fill-opacity': 0.75,
      stroke: ink, 'stroke-width': 3, 'stroke-dasharray': '6 5', class: 'opening' }, g);
    g.insertBefore(openEl, ruler);
    const a1 = el('path', { d: '', fill: ink }, ruler), a2 = el('path', { d: '', fill: ink }, ruler);
    const readout = P.label(g, x + w / 2, y + h + 50, '', { anchor: 'middle', size: 38, weight: 600, mono: true, color: '--ink' });
    const api = {
      g, readout, ruler,
      opening(mv) { return D * Math.max(0, Math.min(1, mv / full)); },
      set(mv) {
        const op = api.opening(mv), spread = (D - op) / 2;          // each band's depth inward from its rail
        for (const t of traces) {
          const yl = (k, u) => lv(k) + (k ? 1 : -1) * u * spread;
          const ya = yl(t.a, t.na), yb = yl(t.b, t.nb), yc = yl(t.c, t.nc);
          t.p.setAttribute('d', `M${x},${ya} L${x + w * 0.1},${ya} ${tr(x + w * 0.1, ya, yb, t.j1)} L${x + w * 0.7},${yb} ` +
            `${tr(x + w * 0.7, yb, yc, t.j2)} L${x + w},${yc}`);
        }
        const yT = top + spread, yB = bot - spread, ah = Math.min(12, op / 3);
        rl.setAttribute('y1', yT + ah); rl.setAttribute('y2', yB - ah);
        t1.setAttribute('y1', yT); t1.setAttribute('y2', yT); t2.setAttribute('y1', yB); t2.setAttribute('y2', yB);
        a1.setAttribute('d', `M${rx},${yT} L${rx - 8},${yT + ah} L${rx + 8},${yT + ah} Z`);
        a2.setAttribute('d', `M${rx},${yB} L${rx - 8},${yB - ah} L${rx + 8},${yB - ah} Z`);
        openEl.setAttribute('ry', Math.max(2, op / 2));
        readout.textContent = mv.toFixed(o.dec || 0) + ' mV';
      },
    };
    api.set(o.mv === undefined ? full / 2 : o.mv);
    return api;
  };
})();

/* ---- Added with s2_2 "Every load reflects" (absolute coordinates; no transform attribute on any returned group, so
 * every anim.js preset is safe on them; additive only) ----------------------------------------------------------------
 * THE SHARED WIRE, side view (storyboard component 3, variant "shared multi-drop bus with stubs"; reuse in 2.4 "three
 * loaded slots run again"):
 *   P.dropBus(parent, {x0, y, slots:[x...], top, chipY, chipW, chipH, color, speed, amp, proc, procLabel})
 *        -> {g, wire, proc, slots:[{x, conn, pcb, stub, chips:[rect, rect], odt:[g, g], cx:[x, x]}], branchY, xEnd,
 *            run(tl, pulses), chipBox(k, j)}
 *        One data wire from a processor (box left of x0) along a board, one connector per slot, each module seen edge-on
 *        (a thin board standing in the slot) with a chip on each face (j = 0 front, 1 back: one chip of each rank on
 *        this wire), the stub running up the module to them. ODT resistors (white zigzag inside each chip, `odt`) start
 *        hidden: fade them in. run(tl, [{at, refl, absorb}]) registers ONE tl.fn that draws every pulse: an amber bump
 *        travels right at `speed` px/s (slowed, schematic), an amber dot climbs each stub and the two chips flash when
 *        it arrives; at each stub junction a red dip (a reflection from the lower impedance of the branch: negative)
 *        returns to the processor and a red ring spreads (the "red returning ripple"; red = loss). refl (0..1) scales
 *        the reflections (1 = unterminated, ≈ 0.3 with on-die termination); the forward bump loses a share at each slot.
 *        Schematic: no voltages or times are implied.
 */
(function () {
  const P = window.P, el = P.el, col = P.col;

  P.dropBus = function (parent, o) {
    o = o || {};
    const x0 = o.x0 || 330, y = o.y || 820, slots = o.slots || [650, 910, 1170], top = o.top || 430;
    const cw = o.chipW || 44, ch = o.chipH || 140, chipY = o.chipY || 520, c = col(o.color || '--ddr');
    const ink = col('--ink'), amber = col('--amber'), red = col('--red');
    const speed = o.speed || 420, amp = o.amp || 46, sig = o.sigma || 22;
    const xEnd = slots[slots.length - 1], branchY = chipY + ch / 2;
    const g = el('g', { id: o.id, class: o.cls || 'dropbus' }, parent);
    let proc = null;
    if (o.proc !== false) {
      const pw = o.procW || 220, ph = o.procH || 170;
      proc = el('g', { class: 'dbproc' }, g);
      el('rect', { x: x0 - pw, y: y - ph / 2, width: pw, height: ph, rx: 10, fill: '#ffffff', stroke: ink, 'stroke-width': 4 }, proc);
      P.label(proc, x0 - pw / 2, y + 11, o.procLabel || 'processor', { anchor: 'middle', size: 30, weight: 600, color: '--ink' });
    }
    const wire = el('line', { x1: x0, y1: y, x2: xEnd, y2: y, stroke: c, 'stroke-width': 6, 'stroke-linecap': 'round', class: 'dbwire' }, g);
    const S = slots.map((sx) => {
      const sg = el('g', { class: 'dbslot' }, g);
      const conn = el('rect', { x: sx - 26, y: y - 52, width: 52, height: 44, rx: 4, fill: '#3a3f47', class: 'dbconn' }, sg);
      const pcb = el('rect', { x: sx - 8, y: top, width: 16, height: y - 40 - top, rx: 3, fill: col('--ddr-l'), stroke: c, 'stroke-width': 2, class: 'dbpcb' }, sg);
      const stub = el('line', { x1: sx, y1: y, x2: sx, y2: branchY, stroke: c, 'stroke-width': 5, class: 'dbstub' }, sg);
      const cx = [sx - 8 - cw / 2, sx + 8 + cw / 2];
      const chips = cx.map((x) => el('rect', { x: x - cw / 2, y: chipY, width: cw, height: ch, rx: 5, fill: '#2b2f36', stroke: c, 'stroke-width': 4, class: 'dbchip' }, sg));
      const odt = cx.map((x) => {
        const og = el('g', { class: 'dbodt', opacity: 0 }, sg);
        const z0 = chipY + 30, z1 = chipY + ch - 30, n = 6, dz = (z1 - z0) / n;
        let d = `M${x},${z0 - 14} V${z0}`;
        for (let i = 0; i < n; i++) d += ` L${x + (i % 2 ? -9 : 9)},${z0 + dz * (i + 0.5)}`;
        d += ` L${x},${z1} V${z1 + 14}`;
        el('path', { d, fill: 'none', stroke: '#ffffff', 'stroke-width': 4, 'stroke-linejoin': 'round' }, og);
        return og;
      });
      return { x: sx, g: sg, conn, pcb, stub, chips, odt, cx };
    });
    const fx = el('g', { class: 'dbfx' }, g);
    const api = {
      g, wire, proc, slots: S, branchY, xEnd, x0, y,
      chipBox(k, j) { const r = S[k].chips[j]; return { x: +r.getAttribute('x'), y: chipY, w: cw, h: ch }; },
      run(tl, pulses) {
        const L = pulses.map((p) => {
          const t0 = tl.T(p.at), refl = p.refl === undefined ? 1 : p.refl;
          const fwd = el('path', { d: '', fill: 'none', stroke: amber, 'stroke-width': 7, 'stroke-linejoin': 'round', 'stroke-linecap': 'round' }, fx);
          const per = S.map((s) => ({
            tk: t0 + (s.x - x0) / speed,
            dot: el('circle', { r: 10, fill: amber, opacity: 0 }, fx),
            dip: el('path', { d: '', fill: 'none', stroke: red, 'stroke-width': 6, 'stroke-linejoin': 'round', 'stroke-linecap': 'round' }, fx),
            ring: el('circle', { cx: s.x, cy: y, r: 0, fill: 'none', stroke: red, 'stroke-width': 5, opacity: 0 }, fx),
          }));
          return { t0, refl, fwd, per };
        });
        const loss = (refl) => 1 - (0.06 + 0.16 * refl);
        const bump = (xc, a, xa, xb) => {          // gaussian bump (a > 0 up, a < 0 down) drawn between xa and xb
          const lo = Math.max(xa, xc - 3 * sig), hi = Math.min(xb, xc + 3 * sig);
          if (hi <= lo || Math.abs(a) < 0.5) return '';
          let d = '';
          for (let xx = lo; xx <= hi + 0.01; xx += 4) d += (d ? ' L' : 'M') + xx.toFixed(1) + ',' + (y - a * Math.exp(-Math.pow((xx - xc) / sig, 2))).toFixed(1);
          return d;
        };
        const climb = (branchY - y) / speed;      // negative distance; use its magnitude
        const tClimb = Math.abs(climb);
        tl.fn(0, 1e6, (p, t) => {
          const flash = S.map(() => 0);
          for (const P0 of L) {
            const dt = t - P0.t0, xf = x0 + speed * dt;
            // forward bump: amplitude after the slots it has passed
            let a = amp;
            S.forEach((s) => { if (xf > s.x) a *= loss(P0.refl); });
            P0.fwd.setAttribute('d', dt >= 0 && xf < xEnd + 3 * sig ? bump(xf, a, x0, xEnd) : '');
            P0.per.forEach((q, k) => {
              const u = t - q.tk;
              // dot climbing the stub to the chips
              if (u >= 0 && u <= tClimb) {
                q.dot.setAttribute('cx', S[k].x); q.dot.setAttribute('cy', y - (y - branchY) * (u / tClimb)); q.dot.setAttribute('opacity', 1);
              } else q.dot.setAttribute('opacity', 0);
              if (u >= tClimb && u < tClimb + 0.5) flash[k] = Math.max(flash[k], 1 - (u - tClimb) / 0.5);
              // reflection: a red dip travelling back to the processor
              let aIn = amp; for (let i = 0; i < k; i++) aIn *= loss(P0.refl);
              const ar = -aIn * 0.5 * P0.refl, xr = S[k].x - speed * u;
              const fade = Math.max(0, Math.min(1, (xr - x0) / 60));
              q.dip.setAttribute('d', u >= 0 && P0.refl > 0 && xr > x0 - 3 * sig ? bump(xr, ar * fade, x0, S[k].x) : '');
              // ring at the junction
              if (u >= 0 && u < 0.7 && P0.refl > 0) {
                q.ring.setAttribute('r', 8 + 46 * P0.refl * (u / 0.7)); q.ring.setAttribute('opacity', 0.9 * (1 - u / 0.7));
              } else q.ring.setAttribute('opacity', 0);
            });
          }
          S.forEach((s, k) => s.chips.forEach((r) => {
            r.setAttribute('stroke', flash[k] > 0 ? amber : c); r.setAttribute('stroke-width', 4 + 4 * flash[k]);
          }));
        });
        return api;
      },
    };
    return api;
  };
})();

/* ---- Added with s2_1 "The DIMM's bargain" (absolute coordinates; no transform attribute on any returned group, so
 * every anim.js preset is safe on them; additive only) ------------------------------------------------------------------
 * THE MODULE'S WIRING, front view (storyboard component "mod"; reuse in 2.3 (the RCD goes in the centre gap) and 2.5
 * (the two channels of one module)):
 *   P.dimmFront(parent, x, y, {n, gapK, pitch, h, chipW, chipH, chipTop, check, color, checkColor, wireColor,
 *        checkWireColor}) -> {g, pcb, fingerG, fingers, halves:[A, B], fx(k), chipY, chipH, fingerY, x0, x1, y0, y1}
 *        A DDR5 server module (P.module look: dark green board, gold fingers, dark chips with a family-colour edge)
 *        drawn with its wires: every data wire runs straight down from its chip to its own finger. Two halves (the two
 *        channels), each with n x4 chip positions (4 wires each) on a finger grid of `pitch` px; the `check` x4 chips of
 *        each half sit next to the centre (grey edge, pale wires). A centre gap of gapK fingers carries each half's
 *        command wires (two lines up the gap, across above the chips, a drop to every chip).
 *        Each half: {g, wireG (only the wire paths: use with P.flow), wires (4n paths, left to right; class 'check' on
 *        check wires), x4:[{g, rect, cx, w, check, label}], x8:[...] (the same wires grouped as n/2 x8 chips, built
 *        too: show one set), cmd, cmdLines, drops4, drops8, cmdPath {x0, y0, yL, x1} (finger → command line → far
 *        chip, for a moving command dot), x0, x1}. Everything starts visible: fade in what you need.
 * THE SOCKET, top view (2.1; reuse where a whole socket's memory is counted, e.g. 2.6):
 *   P.socketTop(parent, cx, cy, {channels, proc, gap, pitch, len, slotW, wirePitch, color}) -> {g, proc, wireG,
 *        wires, slots:[{rect, fill, x, wire}] (left to right), x0, x1, y0, y1}: a processor (the P.channel look) with
 *        channels/2 module slots on each side, one wire per memory channel running under the nearer slots; each
 *        slot's `fill` (family colour) starts visible: fade it in to "plug" a module. */
(function () {
  const P = window.P, el = P.el, col = P.col;

  P.dimmFront = function (parent, x, y, o) {
    o = o || {};
    const n = o.n || 10, gapK = o.gapK || 4, p = o.pitch || 13, fw = Math.round(p * 0.7), h = o.h || 400;
    const chipW = o.chipW || 66, chipH = o.chipH || 110, chipY = y + (o.chipTop || 40), nChk = o.check === undefined ? 2 : o.check;
    const c = col(o.color || '--ddr'), cc = col(o.checkColor || '--grey'), ink = col('--ink');
    const wc = o.wireColor || '#8fbdf0', cwc = o.checkWireColor || '#e6e5df';
    const K = 12 * n + gapK, gx = x + 30, W = 60 + K * p - (p - fw);
    const fx = (k) => gx + k * p + fw / 2;
    const fingerY = y + h - 52, chipB = chipY + chipH;
    const g = el('g', { id: o.id, class: o.cls || 'dimmfront' }, parent);
    const pcb = el('rect', { x, y, width: W, height: h, rx: 10, fill: '#2f6b4a', class: 'pcb' }, g);
    const fingerG = el('g', { class: 'fingers' }, g), fingers = [];
    for (let k = 0; k < K; k++) fingers.push(el('rect', { x: gx + k * p, y: fingerY, width: fw, height: 44, fill: '#d6b25e' }, fingerG));
    const chip = (parentG, cx, w, chk, lab) => {
      const cg = el('g', { class: 'dimmchip' }, parentG);
      const rect = el('rect', { x: cx - w / 2, y: chipY, width: w, height: chipH, rx: 5, fill: '#2b2f36', stroke: chk ? cc : c, 'stroke-width': 4 }, cg);
      el('circle', { cx: cx - w / 2 + 12, cy: chipY + 12, r: 4, fill: '#6b6f78' }, cg);
      const label = lab ? P.label(cg, cx, chipY + chipH / 2 + 11, lab, { anchor: 'middle', color: '#ffffff', weight: 600 }) : null;
      return { g: cg, rect, cx, w, check: chk, label };
    };
    const halves = [0, 1].map((hi) => {
      const hg = el('g', { class: 'dimmhalf' }, g);
      const wireG = el('g', { class: 'dimmwires' }, hg), cmd = el('g', { class: 'dimmcmd' }, hg);
      const base = hi === 0 ? 0 : 6 * n + gapK;
      const isChk = (i) => (hi === 0 ? i >= n - nChk : i < nChk);
      const wires = [], pos = [];
      for (let i = 0; i < n; i++) {
        const b = base + 6 * i, chk = isChk(i);
        for (let j = 1; j <= 4; j++) {
          wires.push(el('path', { d: `M${fx(b + j)},${chipB} V${fingerY}`, fill: 'none', stroke: chk ? cwc : wc, 'stroke-width': 4,
            class: 'wire' + (chk ? ' check' : ''), 'data-chip': i }, wireG));
        }
        pos.push({ cx: fx(b + 2.5), chk });
      }
      // command wires: the inner finger takes the upper line, so the two never cross
      const kIn = hi === 0 ? 6 * n + 1 : 6 * n + 2, kOut = hi === 0 ? 6 * n : 6 * n + 3, yU = y + 14, yL = y + 25;
      const farX = hi === 0 ? pos[0].cx : pos[n - 1].cx;
      const cmdLines = [[kIn, yU], [kOut, yL]].map(([k, yy]) => el('path', { d: `M${fx(k)},${fingerY} V${yy} H${farX}`, fill: 'none',
        stroke: ink, 'stroke-width': 3, 'stroke-linejoin': 'round' }, cmd));
      const x4 = pos.map((q) => chip(hg, q.cx, chipW, q.chk, 'x4'));
      const x8 = [];
      for (let m = 0; m < n / 2; m++) x8.push(chip(hg, (pos[2 * m].cx + pos[2 * m + 1].cx) / 2, 6 * p + chipW, pos[2 * m].chk, 'x8'));
      const drops4 = pos.map((q) => el('line', { x1: q.cx, y1: yL, x2: q.cx, y2: chipY, stroke: ink, 'stroke-width': 4 }, cmd));
      const drops8 = x8.map((q) => el('line', { x1: q.cx, y1: yL, x2: q.cx, y2: chipY, stroke: ink, 'stroke-width': 4 }, cmd));
      return { g: hg, wireG, wires, x4, x8, cmd, cmdLines, drops4, drops8, cmdPath: { x0: fx(kOut), y0: fingerY, yL, x1: farX },
        x0: fx(base) - fw / 2, x1: fx(base + 6 * n - 1) + fw / 2 };
    });
    return { g, pcb, fingerG, fingers, halves, fx, chipY, chipH, fingerY, x0: x, x1: x + W, y0: y, y1: y + h };
  };

  P.socketTop = function (parent, cx, cy, o) {
    o = o || {};
    const per = (o.channels || 12) / 2, ps = o.proc || 200, gap = o.gap || 100, pitch = o.pitch || 40, len = o.len || 330;
    const sw = o.slotW || 20, wp = o.wirePitch || 20, c = col(o.color || '--ddr');
    const g = el('g', { id: o.id, class: o.cls || 'sockettop' }, parent);
    const wireG = el('g', { class: 'sockwires' }, g), slotG = el('g', { class: 'sockslots' }, g);
    const proc = el('g', { class: 'sockproc' }, g);
    el('rect', { x: cx - ps / 2, y: cy - ps / 2, width: ps, height: ps, rx: 10, fill: '#3b4252' }, proc);
    P.label(proc, cx, cy + 10, o.procLabel || 'processor', { anchor: 'middle', color: '#ffffff', weight: 600 });
    const slots = [], wires = [];
    [-1, 1].forEach((sd) => {
      for (let k = 0; k < per; k++) {
        const sx = cx + sd * (ps / 2 + gap + k * pitch), wy = cy - ((per - 1) / 2) * wp + k * wp;
        const wire = el('line', { x1: cx + sd * ps / 2, y1: wy, x2: sx, y2: wy, stroke: c, 'stroke-width': 6, 'stroke-linecap': 'round' }, wireG);
        const rect = el('rect', { x: sx - sw / 2, y: cy - len / 2, width: sw, height: len, rx: 3, fill: '#f4f2ea', stroke: '#6b6a64', 'stroke-width': 2.5 }, slotG);
        const fill = el('rect', { x: sx - sw / 2 + 4, y: cy - len / 2 + 5, width: sw - 8, height: len - 10, rx: 2, fill: c }, slotG);
        wires.push(wire); slots.push({ rect, fill, x: sx, wire });
      }
    });
    slots.sort((a, b) => a.x - b.x);
    const xs = slots.map((q) => q.x);
    return { g, proc, wireG, wires, slots, x0: Math.min(...xs) - sw / 2, x1: Math.max(...xs) + sw / 2, y0: cy - len / 2, y1: cy + len / 2 };
  };
})();

/* ---- Added with s2_3 "One chip listens for the module" (absolute coordinates; no transform attribute on the returned
 * group, so every anim.js preset is safe on it; additive only) ---------------------------------------------------------
 *   P.rcdChip(parent, cx, cy, {w, h, color, label, clock, size}) -> {g, body, label, clock, cx, cy, w, h, x0, x1, y0, y1}
 *        The registering clock driver drawn at chip size in P.module's RCD look (white body, family-colour outline,
 *        bold label in the family colour). clock (default true): a small square wave under the label, class 'rcdclk'
 *        (stroke = family colour; animate its stroke to amber on a clock edge). Also used for the CKD (label 'CKD').
 */
(function () {
  const P = window.P, el = P.el, col = P.col;

  P.rcdChip = function (parent, cx, cy, o) {
    o = o || {};
    const w = o.w || 104, h = o.h || 100, c = col(o.color || '--ddr');
    const g = el('g', { id: o.id, class: o.cls || 'rcdchip' }, parent);
    const body = el('rect', { x: cx - w / 2, y: cy - h / 2, width: w, height: h, rx: 6, fill: '#ffffff', stroke: c, 'stroke-width': 4,
      class: 'rcdbody' }, g);
    const showClk = o.clock !== false;
    const label = P.label(g, cx, showClk ? cy - h * 0.06 : cy + 11, o.label || 'RCD', { anchor: 'middle', size: o.size || 30, weight: 700, color: c });
    let clock = null;
    if (showClk) {
      const cw = w * 0.62, ch = h * 0.16, x0 = cx - cw / 2, yb = cy + h * 0.34, yt = yb - ch, q = cw / 4;
      clock = el('path', { d: `M${x0},${yb} H${x0 + q * 0.5} V${yt} H${x0 + q * 1.5} V${yb} H${x0 + q * 2.5} V${yt} H${x0 + q * 3.5} V${yb} H${x0 + cw}`,
        fill: 'none', stroke: c, 'stroke-width': 3, 'stroke-linejoin': 'round', class: 'rcdclk' }, g);
    }
    return { g, body, label, clock, cx, cy, w, h, x0: cx - w / 2, x1: cx + w / 2, y0: cy - h / 2, y1: cy + h / 2 };
  };
})();

/* ---- Added with s2_7 "Capacity behind one load, and the score": THE WIRE CARD (storyboard recurring component 4;
 * returns in 3.1, 3.3, 3.6, 4.3, 5.1) and THE 3DS PACKAGE (side cut-away in the P.pkgSide look). Own block (appended),
 * so concurrent additions above stay untouched. The older P.card / P.cardCol (HTML table) are left as they were;
 * scenes use P.wireCard. ---- */
(function () {
  const P = window.P, el = P.el, col = P.col;
  const host = (p) => (typeof p === 'string' ? document.querySelector(p) : p);

  /** THE 3DS PACKAGE, side cut-away (P.pkgSide conventions: dashed cut outline, dark mould lid with family-colour edge,
   *  brown organic substrate, BGA balls, dies in the family colour). `o.dies` (4) thinned DRAM dies stacked on
   *  microbumps; copper TSV columns (o.tsv, 5) run up through every die but the top one; only the bottom die sits on
   *  the substrate (the one die on the bus: highlight dies[0] in the scene). No die count or size is claimed: schematic.
   *  cx = centre x, y = top of the body; o: w (280), h (170), dies, tsv, dieH (24), gap (16), color ('--ddr'), id.
   *  Returns {g, lid, shell, inner, under, contacts, sub, dies[] (0 = bottom), bumps[] (bumps[i] = row under die i),
   *  tsv (group), tsvLines[], tsvX[], x0, x1, y0, y1 (bottom of the balls), bodyBottom, subTop, subBottom,
   *  dieBox(i), dieCenter(i), open(tl, at, dur), openNow()}. Absolute coordinates, no transform attribute. */
  P.pkg3ds = function (parent, cx, y, o) {
    o = o || {};
    const w = o.w || 280, h = o.h || 170, n = o.dies || 4, k = o.tsv || 5, c = col(o.color || '--ddr'), ink = col('--cell');
    const x0 = cx - w / 2, x1 = cx + w / 2, yB = y + h;
    const dh = o.dieH || 24, gp = o.gap || 16, bumpH = 14, dw = w * 0.72, dx = cx - dw / 2;
    const subH = 26, ballR = 12, ballPitch = 34;
    const g = el('g', { id: o.id, class: 'pkg3ds' }, parent);
    const shell = el('g', { class: 'pk-shell' }, g), under = el('g', { class: 'pk-under' }, g);
    const inner = el('g', { class: 'pk-inner' }, g), lid = el('g', { class: 'pk-lid' }, g);
    el('rect', { x: x0, y, width: w, height: h, rx: 6, fill: '#efeee8', stroke: c, 'stroke-width': 3, 'stroke-dasharray': '10 7', class: 'pk-cut' }, shell);
    const sub = el('rect', { x: x0, y: yB, width: w, height: subH, rx: 3, fill: '#7d6b4f', class: 'pk-sub' }, under);
    const contacts = el('g', { class: 'pk-contacts' }, under);
    for (let bx = x0 + 24; bx <= x1 - 20; bx += ballPitch) el('circle', { cx: bx, cy: yB + subH + ballR, r: ballR, fill: '#b9b8b0', stroke: ink, 'stroke-width': 2, class: 'pk-ball' }, contacts);
    const dieY = (i) => yB - bumpH - dh - i * (dh + gp);
    const dies = [], bumps = [];
    for (let i = 0; i < n; i++) {
      const bg = el('g', { class: 'pk-bumps', 'data-i': i }, inner);
      const by = i === 0 ? yB - bumpH / 2 : dieY(i - 1) - gp / 2;
      for (let bx = dx + 10; bx <= dx + dw - 8; bx += 18) el('circle', { cx: bx, cy: by, r: 4, fill: ink }, bg);
      bumps.push(bg);
      dies.push(el('rect', { x: dx, y: dieY(i), width: dw, height: dh, rx: 2, fill: c, class: 'pk-die', 'data-i': i }, inner));
    }
    const tsv = el('g', { class: 'pk-tsv' }, inner), tsvLines = [], tsvX = [];
    const tTop = dieY(n - 1) + dh, tBot = dieY(0) + dh;
    for (let j = 0; j < k; j++) {
      const tx = dx + dw * (j + 0.5) / k;
      tsvX.push(tx);
      tsvLines.push(el('line', { x1: tx, y1: tBot, x2: tx, y2: tTop, stroke: '#b87333', 'stroke-width': 6, 'stroke-linecap': 'butt' }, tsv));
    }
    el('rect', { x: x0, y, width: w, height: h, rx: 6, fill: '#2b2f36', stroke: c, 'stroke-width': 4, class: 'pk-mold' }, lid);
    el('line', { x1: x0 + 14, y1: y + 12, x2: x1 - 14, y2: y + 12, stroke: '#ffffff', 'stroke-width': 2, opacity: 0.18 }, lid);
    const box = (i) => ({ x: dx, y: dieY(i), w: dw, h: dh });
    const api = {
      g, lid, shell, inner, under, contacts, sub, dies, bumps, tsv, tsvLines, tsvX, color: c,
      x0, x1, y0: y, y1: yB + subH + 2 * ballR, bodyBottom: yB, subTop: yB, subBottom: yB + subH,
      dieBox: box, dieCenter(i) { const b = box(i); return [b.x + b.w / 2, b.y + b.h / 2]; },
      open(tl, at, dur) {
        tl.add(lid, { kf: [{ transform: 'translateY(0px)', opacity: 1 }, { transform: 'translateY(-70px)', opacity: 0 }], at, dur: dur || 0.9, ease: 'inout' });
        return api;
      },
      openNow() { lid.setAttribute('opacity', 0); return api; },
    };
    return api;
  };

  /** THE WIRE CARD (recurring component 4). An HTML card (absolute, on top of the scene's SVG): a column of row labels
   *  and one column per memory family, each its own white strip with a top rule in the family colour. Rows (P.wireCard.ROWS,
   *  at most six): wires × rate; chips per wire; distance; I/O supply (name the rail in the cell, e.g. "VDDQ 1.1 V");
   *  GB/s and GB (say per module / chip / stack in the cell); serviceable. Above the rows a header (family name + one
   *  line naming the part) and a verdict badge (the spoken one-line verdict against the DDR5 column, in the family
   *  colour); below them the column's provenance pill(s). Row heights are the tallest cell of each row over all
   *  columns built (cells wrap inside colW; use <br> to choose breaks), so build every column a scene needs at once.
   *  The DDR5 module column (P.wireCard.DDR5, slot 0) is the reference on every card from 2.7 on: pass it first.
   *
   *  P.wireCard(parent, {x, y, labelW 290, colW 640, gap 16, rows, title 'the wire card', cols: [{key, slot, name, sub,
   *     color, cells: [html × 6], tag, tagCls, verdict, dashed}]}) -> api. `parent` = the .stage (or any positioned box).
   *     Several columns may share a slot (one retires, the next enters). dashed: an outline-only placeholder column.
   *  Everything is VISIBLE by default (a later scene that starts with the card on screen just builds it); the animation
   *  methods hide each part until its time (anim.js fill 'both'):
   *     frame(tl, at, {stagger})      title + row labels in (labels column)
   *     enter(tl, key, at)            the column strip slides in from the right (fadeLeft)
   *     fill(tl, key, at, {step, rows}) values appear row by row (default rows 0-5, step 0.5 s); tag pill after the last
   *     fillRow(tl, key, row, at)     one value; fillTag(tl, key, at) the pill
   *     verdict(tl, key, at)          the badge pops in
   *     mark(tl, key, row, at, {color, dur, until}) the cell's background lights (default the family's light colour);
   *                                   until = time it fades back
   *     retire(tl, key, at)           the column fades out (fill forwards), freeing its slot
   *     hide(tl, key, at) / frameOut(tl, at) the whole column / the labels leave
   *  Lookups: cols[key] = {wrap, head, badge, cells[], vals[], tagEl}, cell(key, row), val(key, row) (the value element;
   *  wrap parts of a value in <span class="..."> and animate them yourself, e.g. a count-up), rowLabels[], titleEl,
   *  slotX(slot), rowTop[], rowH[], width, height, el (the root div). */
  P.wireCard = function (parent, o) {
    o = o || {};
    const rows = o.rows || P.wireCard.ROWS, LW = o.labelW || 290, CW = o.colW || 640, GAP = o.gap || 16;
    const root = document.createElement('div');
    root.className = 'wcard';
    root.style.cssText = `position:absolute;left:${o.x || 0}px;top:${o.y || 0}px;`;
    host(parent).appendChild(root);
    const slotX = (s) => LW + GAP + s * (CW + GAP);
    const mk = (cls, parentEl, html) => { const d = document.createElement('div'); d.className = cls; if (html !== undefined) d.innerHTML = html; parentEl.appendChild(d); return d; };
    // labels column
    const lab = mk('wc-strip wc-labels', root);
    lab.style.left = '0px'; lab.style.width = LW + 'px';
    const titleEl = mk('wc-cell wc-head wc-title', lab, o.title || 'the wire card');
    const lBadge = mk('wc-cell wc-badgerow', lab, '');
    const rowLabels = rows.map((r) => mk('wc-cell wc-rl', lab, r));
    const lTag = mk('wc-cell wc-tagrow', lab, '');
    const strips = [[titleEl, lBadge, ...rowLabels, lTag]];
    // family columns
    const cols = {};
    (o.cols || []).forEach((c, i) => {
      const fam = col(c.color || '--ddr');
      const wrap = mk('wc-strip wc-col' + (c.dashed ? ' wc-dashed' : ''), root);
      wrap.style.left = slotX(c.slot === undefined ? i : c.slot) + 'px'; wrap.style.width = CW + 'px';
      wrap.style.borderTopColor = fam; if (c.dashed) wrap.style.borderColor = fam;
      wrap.dataset.key = c.key;
      const head = mk('wc-cell wc-head', wrap);
      const nm = mk('wc-name', head, c.name || ''); nm.style.color = fam;
      if (c.sub) mk('wc-sub', head, c.sub);
      const brow = mk('wc-cell wc-badgerow', wrap);
      const badge = c.verdict ? mk('wc-badge', brow, c.verdict) : null;
      if (badge) badge.style.background = fam;
      const cells = [], vals = [];
      rows.forEach((r, j) => {
        const cell = mk('wc-cell wc-v', wrap);
        const v = mk('wc-val', cell, c.cells && c.cells[j] !== undefined ? c.cells[j] : '');
        cells.push(cell); vals.push(v);
      });
      const trow = mk('wc-cell wc-tagrow', wrap);
      const tagEl = c.tag ? mk('tag ' + (c.tagCls || 'vendor'), trow, c.tag) : null;
      if (tagEl) tagEl.style.marginLeft = '0px';
      cols[c.key] = { wrap, head, badge, cells, vals, tagEl, color: fam, light: c.light || P.wireCard.LIGHT[c.color] || '#e6e5df' };
      strips.push([head, brow, ...cells, trow]);
    });
    // equal row heights across strips: the tallest cell of each row
    const nR = rows.length + 3, rowH = [];
    for (let r = 0; r < nR; r++) rowH.push(Math.max(...strips.map((s) => s[r].offsetHeight)));
    strips.forEach((s) => s.forEach((c, r) => { c.style.height = rowH[r] + 'px'; }));
    const rowTop = []; rowH.reduce((a, h, r) => { rowTop.push(a); return a + h; }, 0);
    const height = rowH.reduce((a, b) => a + b, 0);
    const nSlots = Math.max(1, ...(o.cols || []).map((c, i) => (c.slot === undefined ? i : c.slot) + 1));
    const api = {
      el: root, cols, rowLabels, titleEl, rowTop, rowH, height, width: slotX(nSlots) - GAP, slotX,
      cell: (key, r) => cols[key].cells[r], val: (key, r) => cols[key].vals[r],
      frame(tl, at, opt) {
        opt = opt || {};
        tl.add(titleEl, { preset: 'fadeIn', at, dur: 0.5 });
        tl.add(rowLabels, { preset: 'fadeRight', at: tl.T(at) + 0.3, dur: 0.45, stagger: opt.stagger === undefined ? 0.22 : opt.stagger });
        return api;
      },
      frameOut(tl, at) { tl.add(lab, { preset: 'fadeOut', at, dur: 0.4, fill: 'forwards' }); return api; },
      enter(tl, key, at) { tl.add(cols[key].wrap, { preset: 'fadeLeft', at, dur: 0.6 }); return api; },
      fillRow(tl, key, r, at) { tl.add(cols[key].vals[r], { preset: 'fadeUp', at, dur: 0.45, kf: [{ opacity: 0, transform: 'translateY(16px)' }, { opacity: 1, transform: 'translateY(0)' }] }); return api; },
      fillTag(tl, key, at) { if (cols[key].tagEl) tl.add(cols[key].tagEl, { preset: 'fadeIn', at, dur: 0.4 }); return api; },
      fill(tl, key, at, opt) {
        opt = opt || {};
        const rs = opt.rows || rows.map((_, j) => j), step = opt.step === undefined ? 0.5 : opt.step, t0 = tl.T(at);
        rs.forEach((r, i) => api.fillRow(tl, key, r, t0 + i * step));
        if (opt.tag !== false) api.fillTag(tl, key, t0 + rs.length * step);
        return api;
      },
      verdict(tl, key, at) {
        const b = cols[key].badge; if (!b) return api;
        b.style.transformOrigin = '0% 50%';
        tl.add(b, { preset: 'pop', at, dur: 0.45, ease: 'back' });
        return api;
      },
      mark(tl, key, r, at, opt) {
        opt = opt || {};
        const c = cols[key].cells[r], lc = opt.color ? col(opt.color) : cols[key].light;
        tl.add(c, { kf: [{ backgroundColor: 'rgba(255,255,255,0)' }, { backgroundColor: lc }], at, dur: opt.dur || 0.4, fill: 'forwards' });
        if (opt.until !== undefined) tl.add(c, { kf: [{ backgroundColor: lc }, { backgroundColor: 'rgba(255,255,255,0)' }], at: opt.until, dur: 0.4, fill: 'forwards' });
        return api;
      },
      retire(tl, key, at) { tl.add(cols[key].wrap, { preset: 'fadeOut', at, dur: 0.5, fill: 'forwards' }); return api; },
      hide(tl, key, at) { return api.retire(tl, key, at); },
    };
    return api;
  };
  P.wireCard.ROWS = ['wires × rate', 'chips per wire', 'distance', 'I/O supply', 'GB/s and GB', 'serviceable'];
  P.wireCard.LIGHT = { '--ddr': '#cfe0f5', '--lp': '#cde8e6', '--gddr': '#fadccd', '--hbmc': '#e8cfe1', '--cxl': '#f8e6c6', '--sram': '#e2ddf8' };
  /** The DDR5 reference column exactly as 2.7 fills it (docs/script.md 2.7, F66); every later card passes this first. */
  P.wireCard.DDR5 = {
    key: 'ddr5', slot: 0, name: 'DDR5 RDIMM', sub: 'server module', color: '--ddr', verdict: 'the reference',
    cells: ['2 channels × 32 data wires<br>(+ 8 check) × 6.4 Gb/s', '2 ranks per wire<br>(4 with 2 modules, at a lower rate)',
      'board traces + connector', 'VDDQ 1.1 V', '<span class="wc-bw">51.2 GB/s;</span> <span class="wc-cap">16–256 GB per module</span><br><span class="wc-cap2">(512 with stacks)</span>',
      'yes'],
    tag: 'vendor spec; model', tagCls: 'vendor',
  };
  const st = document.createElement('style');
  st.textContent = `
    .wcard { font-family:'IBM Plex Sans', sans-serif; }
    .wcard .wc-strip { position:absolute; top:0; box-sizing:border-box; }
    .wcard .wc-col { background:#fff; border-radius:14px; border-top:8px solid var(--ddr); box-shadow:0 2px 10px rgba(20,33,61,.08); }
    .wcard .wc-col.wc-dashed { background:rgba(255,255,255,.55); border:3px dashed var(--grey); border-top-width:8px; border-top-style:solid; box-shadow:none; }
    .wcard .wc-cell { box-sizing:border-box; padding:10px 22px; font-size:30px; line-height:1.25; color:var(--ink); }
    .wcard .wc-v { border-top:1px solid var(--grid); font-weight:500; }
    .wcard .wc-rl { border-top:1px solid var(--grid); color:var(--muted); font-weight:600; padding-left:0; }
    .wcard .wc-head { padding-top:12px; padding-bottom:8px; }
    .wcard .wc-title { font-family:'Source Serif 4', serif; font-weight:700; font-size:40px; color:var(--ink); padding-left:0; padding-top:18px; }
    .wcard .wc-name { font-weight:700; font-size:36px; line-height:1.15; }
    .wcard .wc-sub { font-size:30px; color:var(--muted); }
    .wcard .wc-badgerow { padding-top:4px; padding-bottom:8px; min-height:58px; }
    .wcard .wc-badge { display:inline-block; color:#fff; font-weight:700; font-size:30px; padding:3px 16px; border-radius:999px; }
    .wcard .wc-tagrow { border-top:1px solid var(--grid); padding-top:10px; padding-bottom:12px; min-height:66px; }
    .wcard .wc-labels .wc-tagrow { border-top-color:transparent; }
    .wcard .wc-val { display:block; }
    .wcard .wc-val span { display:inline-block; }
  `;
  document.head.appendChild(st);
})();

/* ---- Added with s2_6 "The buffer returns": THE MRDIMM, front view. Own block (appended), absolute coordinates; the
 * returned groups carry no transform attribute, so every anim.js preset is safe on them. ----
 *   P.mrdimmFront(parent, x, y, {w (800), h (300), color (--ddr), wireColor (--ddr-l)}): a module in the P.module look
 *   (dark green board, gold fingers with a key notch, dark chips with a family-colour edge). Ten columns, five each side
 *   of a centre gap; per column one chip of rank 1 (top row), one of rank 2 (second row) and one data buffer (white,
 *   family outline, the P.dbGlyph mark) above the fingers. Each buffer has its own wire to each rank's chip (rank 1's
 *   wire jogs through the gap between rank 2's chips), so the two ranks can send at the same time. The MRCD is a white
 *   box in the centre gap of the rank 1 row; its label (mrcdLab, "MRCD") and the rank labels (rankLab, drawn left of
 *   the board in `parent`, opacity 0) are separate so a scene can reveal them. Host-side wires are left to the scene
 *   (they leave each buffer's bottom edge at (cols[i], bufY1)). Schematic: one chip per rank per buffer drawn (real
 *   x4 modules carry two per rank per buffer, and put rank 2 on the back). */
(function () {
  const P = window.P, el = P.el, col = P.col;
  P.mrdimmFront = function (parent, x, y, o) {
    o = o || {};
    const W = o.w || 800, H = o.h || 300, n = 10, mg = 20, mid = 100, pitch = (W - 2 * mg - mid) / n;
    const c = col(o.color || '--ddr'), wc = col(o.wireColor || '--ddr-l');
    const g = P.g(parent, { class: 'mrdimm' });
    el('rect', { x, y, width: W, height: H, rx: 8, fill: '#2f6b4a', class: 'pcb' }, g);
    const fy = y + H - 32, nf = 50, notch = 24;
    for (let i = 0; i < nf; i++) {
      if (i === notch) continue;
      el('rect', { x: x + 14 + i * (W - 28) / nf, y: fy, width: (W - 28) / nf - 4, height: 24, fill: '#d6b25e' }, g);
    }
    const cols = Array.from({ length: n }, (_, i) => x + mg + pitch * (i + 0.5) + (i >= n / 2 ? mid : 0));
    const r1y = y + 18, r2y = y + 108, chH = 70, chW = 44, bufY0 = y + 200, bufY1 = y + 228;
    const wires = P.g(g, { class: 'dramwires' });
    cols.forEach((cx) => {
      el('path', { d: `M${cx - 8},${r1y + chH} V${r1y + chH + 8} H${cx - pitch / 2} V${bufY0 - 10} H${cx - 10} V${bufY0}`, fill: 'none', stroke: wc, 'stroke-width': 4, 'stroke-linejoin': 'round' }, wires);
      el('path', { d: `M${cx + 8},${r2y + chH} V${bufY0}`, fill: 'none', stroke: wc, 'stroke-width': 4 }, wires);
    });
    const ranks = [r1y, r2y].map((ry) => cols.map((cx) => el('rect', { x: cx - chW / 2, y: ry, width: chW, height: chH, rx: 5, fill: '#2b2f36', stroke: c, 'stroke-width': 3, class: 'mchip' }, g)));
    const rankLab = [r1y, r2y].map((ry, i) => { const l = P.label(parent, x - 14, ry + chH / 2 + 11, 'rank ' + (i + 1), { anchor: 'end', weight: 700, color: c }); l.setAttribute('opacity', 0); return l; });
    const mrcd = el('rect', { x: x + W / 2 - 48, y: r1y, width: 96, height: chH, rx: 5, fill: '#ffffff', stroke: c, 'stroke-width': 4, class: 'mrcd' }, g);
    const mrcdLab = P.label(g, x + W / 2, r1y + chH / 2 + 11, 'MRCD', { anchor: 'middle', weight: 700, color: c });
    const buffers = cols.map((cx) => {
      const bg = P.g(g, { class: 'mdb' });
      el('rect', { x: cx - 26, y: bufY0, width: 52, height: bufY1 - bufY0, rx: 3, fill: '#ffffff', stroke: c, 'stroke-width': 3 }, bg);
      P.dbGlyph(bg, cx, (bufY0 + bufY1) / 2, 14, { color: c });
      return { g: bg, x: cx, y: (bufY0 + bufY1) / 2 };
    });
    return { g, cols, ranks, rankLab, mrcd, mrcdLab, buffers, bufY0, bufY1, x0: x, x1: x + W, y0: y, y1: y + H };
  };
})();

/* ---- Added with s3_2 "Three levels" (absolute coordinates; no transform attribute on any returned group; additive) --
 * THE MULTI-LEVEL EYE (NRZ / PAM3 / PAM4 side by side, same total swing):
 *   P.levelEye(parent, x, y, {w, h, levels, color, traces, seed, noise}) -> {g, box, traces[], openings[], ruler, set(n),
 *        D, spacing, lv(k)}
 *        The eye in P.marginEye's look (white box, rails at 12 % / 88 % of h, thin translucent traces with the same
 *        transition shape, dashed ink openings, ink ruler with arrow heads) but with `levels` signal levels evenly
 *        spaced between the rails, so the swing per decision is exactly D / (levels - 1): NRZ 1, PAM3 1/2, PAM4 1/3 of
 *        the same swing D (draw all three with the same h). Every 3-symbol sequence is drawn `traces` times (time
 *        jitter only). set(n): noise band half-width as a share of D, the same absolute amount for every eye drawn with
 *        the same h (0 = ideal: traces exactly on the levels; rail levels spread inward only, inner levels both ways);
 *        each opening and the ruler (on the top opening) follow the clear gap spacing - 2 n D. Call set() from ONE
 *        tl.fn. Pieces start visible; fade box, traces, openings and ruler in yourself.
 */
(function () {
  const P = window.P, el = P.el, col = P.col;
  P.levelEye = function (parent, x, y, o) {
    o = o || {};
    const w = o.w || 240, h = o.h || 180, L = o.levels || 2, c = col(o.color || '--gddr'), K = o.traces || 3;
    const ink = col('--ink');
    const g = el('g', { id: o.id, class: o.cls || 'leveleye' }, parent);
    const box = el('rect', { x, y, width: w, height: h, fill: '#ffffff', stroke: col('--grid'), 'stroke-width': 2, rx: 6 }, g);
    const top = y + h * 0.12, bot = y + h * 0.88, D = bot - top, sp = D / (L - 1);
    const lv = (k) => bot - k * sp;
    let seed = o.seed || 13;
    const rnd = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647 - 0.5; };
    const tr = (x0, y0, y1, jx) => `C${x0 + w * 0.1 + jx},${y0} ${x0 + w * 0.1 + jx},${y1} ${x0 + w * 0.2 + jx},${y1}`;
    const tg = el('g', { class: 'traces' }, g);
    const traces = [], tdat = [];
    for (let a = 0; a < L; a++) for (let b = 0; b < L; b++) for (let cc = 0; cc < L; cc++) for (let k = 0; k < K; k++) {
      // u in [0, 1]: depth into the noise band; s: side (rails spread inward only)
      const side = (q) => (q === 0 ? 1 : q === L - 1 ? -1 : (rnd() > 0 ? 1 : -1));   // +1 = upward
      const d = { a, b, c: cc, ua: Math.pow(rnd() + 0.5, 1.4), ub: K > 1 ? k / (K - 1) : 1, uc: Math.pow(rnd() + 0.5, 1.4),
        sa: side(a), sb: side(b), sc: side(cc), j1: rnd() * w * 0.05, j2: rnd() * w * 0.05 };
      d.p = el('path', { d: '', fill: 'none', stroke: c, 'stroke-width': 2, opacity: 0.4, class: 'trace' }, tg);
      tdat.push(d); traces.push(d.p);
    }
    const openings = [];
    for (let k = 0; k < L - 1; k++) openings.push(el('ellipse', { cx: x + w / 2, cy: lv(k) - sp / 2, rx: w * 0.2, ry: 2,
      fill: '#ffffff', 'fill-opacity': 0.75, stroke: ink, 'stroke-width': 3, 'stroke-dasharray': '6 5', class: 'opening' }, g));
    const ruler = el('g', { class: 'eyeruler' }, g);
    const rx = x + w / 2;
    const rl = el('line', { x1: rx, y1: 0, x2: rx, y2: 0, stroke: ink, 'stroke-width': 3 }, ruler);
    const t1 = el('line', { x1: rx - 22, y1: 0, x2: rx + 22, y2: 0, stroke: ink, 'stroke-width': 3 }, ruler);
    const t2 = el('line', { x1: rx - 22, y1: 0, x2: rx + 22, y2: 0, stroke: ink, 'stroke-width': 3 }, ruler);
    const a1 = el('path', { d: '', fill: ink }, ruler), a2 = el('path', { d: '', fill: ink }, ruler);
    const api = {
      g, box, traces, openings, ruler, D, spacing: sp, lv,
      set(n) {
        const nb = Math.max(0, n) * D;
        const yv = (q, u, sgn) => lv(q) - sgn * u * nb;       // sgn +1 = upward (toward smaller y)
        for (const d of tdat) {
          const ya = yv(d.a, d.ua, d.sa), yb = yv(d.b, d.ub, d.sb), yc = yv(d.c, d.uc, d.sc);
          d.p.setAttribute('d', `M${x},${ya} L${x + w * 0.1},${ya} ${tr(x + w * 0.1, ya, yb, d.j1)} L${x + w * 0.7},${yb} ` +
            `${tr(x + w * 0.7, yb, yc, d.j2)} L${x + w},${yc}`);
        }
        const gap = Math.max(0, sp - 2 * nb);
        openings.forEach((e) => e.setAttribute('ry', Math.max(2, gap / 2)));
        const yB = lv(L - 2) - nb, yT = lv(L - 1) + nb, ah = Math.min(10, gap / 3);
        rl.setAttribute('y1', yT + ah); rl.setAttribute('y2', yB - ah);
        t1.setAttribute('y1', yT); t1.setAttribute('y2', yT); t2.setAttribute('y1', yB); t2.setAttribute('y2', yB);
        a1.setAttribute('d', `M${rx},${yT} L${rx - 7},${yT + ah} L${rx + 7},${yT + ah} Z`);
        a2.setAttribute('d', `M${rx},${yB} L${rx - 7},${yB - ah} L${rx + 7},${yB - ah} Z`);
      },
    };
    api.set(o.noise || 0);
    return api;
  };
})();

/* ---- Added with s3_1 "One chip per wire": THE GDDR RING (top view) and the GDDR7 wire-card column. Own block
 * (appended), absolute coordinates, no transform attribute on any returned group (every anim.js preset is safe).
 *   P.gddrRing(parent, cx, cy, {size, perSide, chipL, chipD, gap, pitch, wires, color, procLabel}) -> {g, proc,
 *        procRect, chips:[{g, rect, bus, bits, side, cx, cy, x, y, w, h, x1, y1}] (16, clockwise from the top-left:
 *        top left->right, right top->bottom, bottom right->left, left bottom->top), flow(tl, at, dur, {speed}),
 *        x0, x1, y0, y1}: a graphics processor (the P.channel/exitGlyph dark box) ringed by GDDR chips (P.chip look:
 *        dark body, family-colour edge), each on its own short bus of `wires` (32) hairlines to the processor's edge
 *        (one chip per data wire; 16 × 32 = a 512-bit bus). flow() moves dashes along every bus (chip -> processor),
 *        one writer for all chips; hidden chips hide their bits. Reuse in 3.3 (clamshell: add back-side chips) and
 *        3.6 (the ring returns at the board's edge). Schematic: chip size, spacing and bus length are not to scale.
 *   P.wireCard.GDDR7: the GDDR7 column (slot 1) with the cells of docs/script.md 3.3 item 6 (3.1 shows rows 0, 1, 2, 5
 *        and hides 3-4; 3.3 fills all). Spans: .r28 (the 28 of row 0, for a count), .wc-bw / .wc-cap (row 4).
 *        Override name/sub/tag with Object.assign({}, P.wireCard.GDDR7, {...}); keep the cells so row heights match. */
(function () {
  const P = window.P, el = P.el, col = P.col;
  P.gddrRing = function (parent, cx, cy, o) {
    o = o || {};
    const S = o.size || 300, n = o.perSide || 4, cL = o.chipL || 62, cD = o.chipD || 50, gap = o.gap || 64;
    const pitch = o.pitch || 72, nw = o.wires || 32, c = col(o.color || '--gddr');
    const g = el('g', { id: o.id, class: o.cls || 'gddrring' }, parent);
    const proc = el('g', { class: 'grproc' }, g);
    const procRect = el('rect', { x: cx - S / 2, y: cy - S / 2, width: S, height: S, rx: 12, fill: '#3b4252' }, proc);
    const pl = o.procLabel || ['graphics', 'processor'];
    pl.forEach((t, i) => P.label(proc, cx, cy + 11 + (i - (pl.length - 1) / 2) * 40, t, { anchor: 'middle', color: '#ffffff', weight: 600 }));
    const chips = [];
    const sides = [
      { side: 'top', pos: (i) => [cx + (i - (n - 1) / 2) * pitch, cy - S / 2 - gap - cD / 2], horiz: true },
      { side: 'right', pos: (i) => [cx + S / 2 + gap + cD / 2, cy + (i - (n - 1) / 2) * pitch], horiz: false },
      { side: 'bottom', pos: (i) => [cx - (i - (n - 1) / 2) * pitch, cy + S / 2 + gap + cD / 2], horiz: true },
      { side: 'left', pos: (i) => [cx - S / 2 - gap - cD / 2, cy - (i - (n - 1) / 2) * pitch], horiz: false },
    ];
    sides.forEach((sd) => {
      for (let i = 0; i < n; i++) {
        const [px, py] = sd.pos(i), w = sd.horiz ? cL : cD, h = sd.horiz ? cD : cL;
        const cg = el('g', { class: 'grchip', 'data-side': sd.side }, g);
        const bus = el('g', { class: 'grbus' }, cg), bits = el('g', { class: 'grbits' }, cg);
        const span = cL * 0.8;
        for (let k = 0; k < nw; k++) {
          const off = -span / 2 + span * k / (nw - 1);
          let a, b;
          if (sd.side === 'top') { a = [px + off, py + cD / 2]; b = [px + off, cy - S / 2]; }
          else if (sd.side === 'bottom') { a = [px + off, py - cD / 2]; b = [px + off, cy + S / 2]; }
          else if (sd.side === 'right') { a = [px - cD / 2, py + off]; b = [cx + S / 2, py + off]; }
          else { a = [px + cD / 2, py + off]; b = [cx - S / 2, py + off]; }
          el('line', { x1: a[0], y1: a[1], x2: b[0], y2: b[1], stroke: c, 'stroke-width': 1.1, opacity: 0.55 }, bus);
          el('line', { x1: a[0], y1: a[1], x2: b[0], y2: b[1], stroke: col('--amber'), 'stroke-width': 1.3, 'stroke-dasharray': '5 9', class: 'grbit' }, bits);
        }
        bits.setAttribute('opacity', 0);
        const rect = el('rect', { x: px - w / 2, y: py - h / 2, width: w, height: h, rx: 5, fill: '#2b2f36', stroke: c, 'stroke-width': 3, class: 'grchiprect' }, cg);
        chips.push({ g: cg, rect, bus, bits, side: sd.side, cx: px, cy: py, x: px - w / 2, y: py - h / 2, w, h, x1: px + w / 2, y1: py + h / 2 });
      }
    });
    const R = S / 2 + gap + cD;
    const api = {
      g, proc, procRect, chips, x0: cx - R, x1: cx + R, y0: cy - R, y1: cy + R, cx, cy, size: S,
      /** bits along every bus, chip -> processor (one writer for all chips); speed in px/s */
      flow(tl, at, dur, fo) {
        fo = fo || {};
        const t0 = tl.T(at), sp = fo.speed || 40, lines = chips.map((ch) => Array.from(ch.bits.querySelectorAll('line')));
        tl.fn(0, 1e6, (p, t) => {
          const on = t >= t0 && t <= t0 + dur;
          chips.forEach((ch, i) => {
            ch.bits.setAttribute('opacity', on ? Math.min(1, (t - t0) / 0.3) : 0);
            if (on) lines[i].forEach((l) => { l.style.strokeDashoffset = (-(t - t0) * sp).toFixed(1); });
          });
        });
        return api;
      },
    };
    return api;
  };
  if (P.wireCard) {
    P.wireCard.GDDR7 = {
      key: 'gddr7', slot: 1, name: 'GDDR7', sub: 'graphics card (RTX 5090)', color: '--gddr',
      cells: ['512 data bits × <span class="r28">28 Gb/s</span>', '1 chip per wire', 'a few cm of board trace',
        '1.2 V (one maker’s first parts)', '<span class="wc-bw">112 GB/s;</span> <span class="wc-cap">2–3 GB per chip</span>', 'no'],
      tag: 'vendor spec; model; distance = estimate', tagCls: 'vendor',
    };
  }
})();

/* ---- Added with s3_3 "The price is capacity, and silicon": THE WAFER STRIP (wafer area per GB; returns in 4.5 and
 * 6.2). Own block (appended); absolute coordinates, no transform attribute on any returned group. ----
 *   P.waferBars(parent, {x, y, w, max, ticks, rowH, barH, title, titleX, unit, rows: [{label, value, text, color, tag,
 *   tagCls}]}): P.bars (same API, same axis, from zero) whose bars are strips of silicon: each bar is filled with a
 *   die grid in its family colour (pattern), so the length reads as "wafer area per GB". Use it with a reference row
 *   (standard DRAM = 1, grey) drawn: bars normalised to a named reference are allowed only with the reference bar on
 *   screen (AGENTS.md story rules). Row labels take the family colour. Returns the P.bars api plus pattern(color) ->
 *   the url(...) fill for that colour (for a legend swatch or a placeholder). */
(function () {
  const P = window.P, el = P.el, col = P.col;
  const made = new Map();
  function dieGrid(svg, c) {
    const hex = col(c), key = hex + '|' + (svg.id || '');
    if (made.has(key) && svg.contains(made.get(key).node)) return made.get(key).url;
    let defs = svg.querySelector('defs');
    if (!defs) defs = el('defs', {}, svg);
    const id = 'wafergrid-' + hex.replace(/[^0-9a-z]/gi, '') + '-' + made.size;
    const pt = el('pattern', { id, width: 14, height: 14, patternUnits: 'userSpaceOnUse' }, defs);
    el('rect', { x: 0, y: 0, width: 14, height: 14, fill: hex }, pt);
    el('path', { d: 'M0,0.75 H14 M0.75,0 V14', stroke: '#ffffff', 'stroke-width': 1.5, opacity: 0.55 }, pt);
    const url = `url(#${id})`;
    made.set(key, { node: pt, url });
    return url;
  }
  P.waferBars = function (parent, o) {
    const host = typeof parent === 'string' ? document.querySelector(parent) : parent;
    const svg = host.ownerSVGElement || host;
    const rows = o.rows.map((r) => Object.assign({}, r, { color: dieGrid(svg, r.color || '--grey'), labelColor: r.labelColor || r.color || '--ink' }));
    const api = P.bars(host, Object.assign({}, o, { rows }));
    api.rows.forEach((R) => { R.bar.setAttribute('rx', 2); });
    api.pattern = (c) => dieGrid(svg, c);
    return api;
  };
})();
