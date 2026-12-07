// Small diagram DSL that renders The Standard's figures in one consistent style.
import rough from 'roughjs';

export const PALETTE = {
  exposure:   { stroke: '#2563EB', fill: '#EFF6FF', text: '#1E3A8A' },
  purpose:    { stroke: '#16A34A', fill: '#F0FDF4', text: '#14532D' },
  dependency: { stroke: '#DC2626', fill: '#FEF2F2', text: '#7F1D1D' },
  neutral:    { stroke: '#475569', fill: '#F8FAFC', text: '#1E293B' },
  focus:      { stroke: '#D97706', fill: '#FFFBEB', text: '#78350F' },
  muted:      { stroke: '#94A3B8', fill: '#FFFFFF', text: '#64748B' },
};
const FONT = "Inter, 'Segoe UI', Helvetica, Arial, sans-serif";
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

function textBlock(cx, cy, label, { size = 15, weight = 600, color, lh = 1.25, anchor = 'middle' } = {}) {
  const lines = String(label).split('\n');
  const total = (lines.length - 1) * size * lh;
  return lines.map((l, i) =>
    `<text x="${cx}" y="${cy - total / 2 + i * size * lh}" font-family="${FONT}" font-size="${size}" font-weight="${weight}" fill="${color}" text-anchor="${anchor}" dominant-baseline="central">${esc(l)}</text>`
  ).join('');
}

function anchor(n, side) {
  const { x, y, w, h } = n;
  return { l: [x, y + h / 2], r: [x + w, y + h / 2], t: [x + w / 2, y], b: [x + w / 2, y + h] }[side];
}

function autoSides(a, b) {
  if (b.x >= a.x + a.w || b.x + b.w <= a.x) return b.x > a.x ? ['r', 'l'] : ['l', 'r'];
  return b.y > a.y ? ['b', 't'] : ['t', 'b'];
}

function edgePoints(a, b, e) {
  let [s1, s2] = e.sides ? e.sides.split('') : autoSides(a, b);
  const p1 = anchor(a, s1), p2 = anchor(b, s2);
  if (e.route === 'straight') return [p1, p2];
  const horiz = s1 === 'l' || s1 === 'r';
  if (horiz && (s2 === 'l' || s2 === 'r')) {
    if (Math.abs(p1[1] - p2[1]) < 1) return [p1, p2];
    const mx = e.mid ?? (p1[0] + p2[0]) / 2;
    return [p1, [mx, p1[1]], [mx, p2[1]], p2];
  }
  if (!horiz && (s2 === 't' || s2 === 'b')) {
    if (Math.abs(p1[0] - p2[0]) < 1) return [p1, p2];
    const my = e.mid ?? (p1[1] + p2[1]) / 2;
    return [p1, [p1[0], my], [p2[0], my], p2];
  }
  return horiz ? [p1, [p2[0], p1[1]], p2] : [p1, [p1[0], p2[1]], p2];
}

function cloudPath(x, y, w, h) {
  const P = (fx, fy) => `${x + w * fx},${y + h * fy}`;
  return `M${P(0.2, 0.92)} A1,1 0 0,1 ${P(0.08, 0.5)} A1,1 0 0,1 ${P(0.33, 0.2)} A1,1 0 0,1 ${P(0.66, 0.12)} A1,1 0 0,1 ${P(0.9, 0.42)} A1,1 0 0,1 ${P(0.82, 0.92)} Z`;
}

export function render(spec, style = 'clean') {
  const { width, height } = spec;
  const nodes = Object.fromEntries((spec.nodes || []).map(n => [n.id, n]));
  const rc = rough.generator({ options: { roughness: 1.1, bowing: 1.2, seed: 7 } });
  const sketch = style === 'sketch';
  const out = [];
  const arrowId = 'ah';
  out.push(`<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}">`);
  out.push(`<defs><marker id="${arrowId}" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="#475569"/></marker></defs>`);
  out.push(`<rect width="100%" height="100%" fill="#FFFFFF"/>`);

  const drawRough = (d) => rc.toPaths(d).map(p =>
    `<path d="${p.d}" stroke="${p.stroke}" stroke-width="${p.strokeWidth}" fill="${p.fill || 'none'}"/>`).join('');

  for (const g of spec.groups || []) {
    const c = PALETTE[g.kind || 'muted'];
    if (sketch) out.push(drawRough(rc.rectangle(g.x, g.y, g.w, g.h, { stroke: c.stroke, strokeWidth: 1.2, strokeLineDash: [6, 5] })));
    else out.push(`<rect x="${g.x}" y="${g.y}" width="${g.w}" height="${g.h}" rx="14" fill="${g.fill ? c.fill : 'none'}" stroke="${c.stroke}" stroke-width="1.5" ${g.solidLine ? '' : 'stroke-dasharray="6 5"'}/>`);
    if (g.label) out.push(g.center ? textBlock(g.x + g.w / 2, g.y + 20, g.label, { size: 14, weight: 700, color: c.text }) : textBlock(g.x + 14, g.y + 18, g.label, { size: 13, weight: 700, color: c.text, anchor: 'start' }));
  }

  const drawEdges = (list) => { for (const e of list || []) {
    const pts = e.pts || edgePoints(nodes[e.from], nodes[e.to], e);
    const color = e.kind ? PALETTE[e.kind].stroke : '#475569';
    const dash = e.dashed ? 'stroke-dasharray="6 5"' : '';
    if (sketch) {
      out.push(drawRough(rc.linearPath(pts, { stroke: color, strokeWidth: 1.6 })));
      out.push(`<polyline points="${pts.slice(-2).map(p => p.join(',')).join(' ')}" fill="none" stroke="none" marker-end="url(#${arrowId})"/>`);
    } else {
      out.push(`<polyline points="${pts.map(p => p.join(',')).join(' ')}" fill="none" stroke="${color}" stroke-width="1.75" stroke-linejoin="round" ${dash} ${e.both ? `marker-start="url(#${arrowId})"` : ''} ${e.noHead ? '' : `marker-end="url(#${arrowId})"`}/>`);
    }
    if (e.label) {
      let best = 0, bl = -1;
      for (let i = 0; i < pts.length - 1; i++) { const l = Math.hypot(pts[i + 1][0] - pts[i][0], pts[i + 1][1] - pts[i][1]); if (l > bl) { bl = l; best = i; } }
      const p = pts[best], q = pts[best + 1], vert = Math.abs(p[0] - q[0]) < 1;
      const mx = (p[0] + q[0]) / 2 + (e.dx ?? (vert ? 10 : 0)), my = (p[1] + q[1]) / 2 + (e.dy ?? (vert ? 0 : -12));
      out.push(`<rect x="${vert ? mx - 3 : mx - e.label.length * 3.5 - 4}" y="${my - 9}" width="${e.label.length * 7 + 8}" height="18" fill="#FFFFFF" opacity="0.9"/>`);
      out.push(textBlock(mx, my, e.label, { size: 12, weight: 500, color: '#475569', anchor: vert ? 'start' : 'middle' }));
    }
  } };
  drawEdges(spec.edges);

  for (const n of spec.nodes || []) {
    const c = PALETTE[n.kind || 'neutral'];
    const shape = n.shape || 'box';
    const opts = { stroke: c.stroke, strokeWidth: 2, fill: c.fill, fillStyle: 'solid' };
    if (shape === 'circle') {
      const r = Math.min(n.w, n.h) / 2, cx = n.x + n.w / 2, cy = n.y + n.h / 2;
      out.push(sketch ? drawRough(rc.circle(cx, cy, r * 2, opts)) : `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${c.fill}" stroke="${c.stroke}" stroke-width="2.25"/>`);
    } else if (shape === 'cloud') {
      out.push(sketch ? drawRough(rc.path(cloudPath(n.x, n.y, n.w, n.h), opts)) : `<path d="${cloudPath(n.x, n.y, n.w, n.h)}" fill="${c.fill}" stroke="${c.stroke}" stroke-width="2"/>`);
    } else if (shape === 'cylinder') {
      const ry = 9;
      out.push(`<path d="M${n.x},${n.y + ry} v${n.h - 2 * ry} a${n.w / 2},${ry} 0 0,0 ${n.w},0 v${-(n.h - 2 * ry)}" fill="${c.fill}" stroke="${c.stroke}" stroke-width="2"/><ellipse cx="${n.x + n.w / 2}" cy="${n.y + ry}" rx="${n.w / 2}" ry="${ry}" fill="${c.fill}" stroke="${c.stroke}" stroke-width="2"/>`);
    } else {
      if (n.stack) for (let k = n.stack; k > 0; k--) out.push(`<rect x="${n.x + k * 8}" y="${n.y + k * 8}" width="${n.w}" height="${n.h}" rx="10" fill="${c.fill}" stroke="${c.stroke}" stroke-width="2"/>`);
      out.push(`<rect x="${n.x}" y="${n.y}" width="${n.w}" height="${n.h}" rx="${n.rx ?? 10}" fill="${n.solid ? c.stroke : c.fill}" stroke="${c.stroke}" stroke-width="2" ${n.dashed ? 'stroke-dasharray="6 5"' : ''}/>`);
      if (n.rows) {
        const rh = n.rowH || 30;
        out.push(`<path d="M${n.x},${n.y + rh} h${n.w}" stroke="${c.stroke}" stroke-width="2"/>`);
        n.rows.forEach((r, i) => {
          const y = n.y + rh * (i + 1);
          if (i > 0) out.push(`<path d="M${n.x},${y} h${n.w}" stroke="${c.stroke}" stroke-width="1" opacity="0.5"/>`);
          out.push(textBlock(n.x + 12, y + rh / 2, r, { size: 13, weight: 500, color: c.text, anchor: 'start' }));
        });
        out.push(textBlock(n.x + n.w / 2, n.y + rh / 2, n.title, { size: 14, weight: 700, color: c.text }));
      }
    }
    if (n.label && n.vertical) out.push(`<g transform="rotate(-90 ${n.x + n.w / 2} ${n.y + n.h / 2})">${textBlock(n.x + n.w / 2, n.y + n.h / 2, n.label, { size: n.size || 15, weight: n.weight || 600, color: n.solid ? '#FFFFFF' : c.text })}</g>`);
    else if (n.label) out.push(textBlock(n.x + n.w / 2 + (n.tx || 0), n.y + n.h / 2 + (n.ty || 0), n.label, { size: n.size || 15, weight: n.weight || 600, color: n.solid ? '#FFFFFF' : c.text }));
    if (n.caption) out.push(textBlock(n.x + n.w / 2, n.y + n.h + 18, n.caption, { size: 12, weight: 500, color: '#64748B' }));
  }

  for (const t of spec.texts || [])
    out.push(textBlock(t.x, t.y, t.label, { size: t.size || 13, weight: t.weight || 600, color: t.color || '#475569', anchor: t.anchor || 'middle' }));

  drawEdges(spec.topEdges);
  for (const r of spec.raw || []) out.push(r);

  if (spec.legend) {
    const items = [['Exposure', 'exposure'], ['Purpose', 'purpose'], ['Dependency', 'dependency']];
    let lx = spec.legend.x, ly = spec.legend.y;
    for (const [name, k] of items) {
      out.push(`<rect x="${lx}" y="${ly}" width="14" height="14" rx="3" fill="${PALETTE[k].fill}" stroke="${PALETTE[k].stroke}" stroke-width="2"/>`);
      out.push(textBlock(lx + 22, ly + 7, name, { size: 12, weight: 500, color: '#475569', anchor: 'start' }));
      lx += 110;
    }
  }
  out.push('</svg>');
  return out.join('\n');
}

// Wide block arrow, used for flows and "not allowed" markers.
export function blockArrow(x1, y1, x2, y2, { label = '', kind = 'neutral', both = false, t = 26, head = 22 } = {}) {
  const c = PALETTE[kind];
  const len = Math.hypot(x2 - x1, y2 - y1), ang = Math.atan2(y2 - y1, x2 - x1) * 180 / Math.PI;
  const h = t / 2, H = t / 2 + 10, s = both ? head : 0, e = len - head;
  const pts = both
    ? [[0, 0], [s, -H], [s, -h], [e, -h], [e, -H], [len, 0], [e, H], [e, h], [s, h], [s, H]]
    : [[0, -h], [e, -h], [e, -H], [len, 0], [e, H], [e, h], [0, h]];
  const poly = pts.map(p => p.join(',')).join(' ');
  const mx = (x1 + x2) / 2, my = (y1 + y2) / 2;
  const rot = Math.abs(ang) > 90 ? ang + 180 : ang;
  return `<g transform="translate(${x1},${y1}) rotate(${ang})"><polygon points="${poly}" fill="${c.fill}" stroke="${c.stroke}" stroke-width="2" stroke-linejoin="round"/></g>` +
    (label ? `<g transform="rotate(${rot} ${mx} ${my})">${textBlock(mx, my, label, { size: 13, weight: 700, color: c.text })}</g>` : '');
}
export { textBlock };
