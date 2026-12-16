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
        'font-weight': o.weight || 500, class: o.mono ? 'mono' : undefined, id: o.id, 'dominant-baseline': o.base }, parent);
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
