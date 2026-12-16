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
 *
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
  document.head.appendChild(st);
  window.P = P;
})();
