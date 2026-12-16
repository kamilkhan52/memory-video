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
