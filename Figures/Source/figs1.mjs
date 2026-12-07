import { blockArrow, PALETTE, textBlock } from './lib.mjs';
export const B = (id, x, y, w, h, kind, label, o = {}) => ({ id, x, y, w, h, kind, label, ...o });
export const C = (id, x, y, d, kind, label, o = {}) => ({ id, x, y, w: d, h: d, shape: 'circle', kind, label, ...o });
export const E = (from, to, o = {}) => ({ from, to, ...o });
const F = {};

// 0.0 The Theory
F['0.0-the-theory'] = { width: 760, height: 250, groups: [{ x: 20, y: 20, w: 720, h: 210, label: 'System', kind: 'muted', solidLine: true }],
  nodes: [C('e', 70, 60, 140, 'exposure', 'Exposure'), C('p', 310, 60, 140, 'purpose', 'Purpose'), C('d', 550, 60, 140, 'dependency', 'Dependency')],
  edges: [E('e', 'p'), E('p', 'd')] };

{ // food chain: each creature carries exposure, purpose and dependency
  const names = ['Snake', 'Frog', 'Grasshopper', 'Grass', 'Sun'];
  const nodes = [], edges = [], raw = [];
  names.forEach((n, i) => {
    const x = 20 + i * 172;
    nodes.push(B(`n${i}`, x, 20, 132, 44, 'neutral', n));
    ['exposure', 'purpose', 'dependency'].forEach((k, j) =>
      nodes.push(B(`t${i}${j}`, x + j * 45, 84, 42, 120, k, 'EPD'[j], { size: 16 })));
    if (i) edges.push(E(`n${i - 1}`, `n${i}`));
  });
  F['0.0.3-food-chain'] = { width: 880, height: 225, nodes, edges, raw };
}

F['0.0.4-celestial'] = { width: 760, height: 220,
  nodes: [C('m', 40, 30, 160, 'exposure', 'Moon'), C('p', 300, 30, 160, 'purpose', 'Planet'), C('s', 560, 30, 160, 'dependency', 'Sun')],
  edges: [E('m', 'p'), E('p', 's')] };

{
  const groups = [['Electron', ['Angular\nMomentum', 'Mass', 'Charge']], ['Neutron', ['Down', 'Up', 'Down']], ['Proton', ['Up', 'Down', 'Up']]];
  const kinds = ['exposure', 'purpose', 'dependency'];
  const nodes = [], edges = [], raw = [];
  groups.forEach(([name, parts], i) => {
    const gx = 20 + i * 300;
    nodes.push(C(`g${i}`, gx, 20, 270, kinds[i], '', {}));
    parts.forEach((p, j) => nodes.push(C(`g${i}p${j}`, gx + 27 + j * 78, 125, 60, kinds[j], p, { size: 10 })));
    edges.push(E(`g${i}p1`, `g${i}p0`), E(`g${i}p1`, `g${i}p2`));
    if (i) edges.push(E(`g${i - 1}`, `g${i}`));
    raw.push(textBlock(gx + 135, 315, name, { size: 16, weight: 700, color: PALETTE[kinds[i]].text }));
  });
  F['0.0.4-particles'] = { width: 910, height: 335, nodes, topEdges: edges, raw };
}

F['0.0.5-controller-service-broker'] = { width: 760, height: 220,
  nodes: [C('c', 40, 30, 160, 'exposure', 'Controller\n(Exposure)'), C('s', 300, 30, 160, 'purpose', 'Service\n(Purpose)'), C('b', 560, 30, 160, 'dependency', 'Broker\n(Dependency)')],
  edges: [E('c', 's'), E('s', 'b')] };

F['0.0.5-fractal-service'] = { width: 760, height: 560,
  groups: [{ x: 120, y: 200, w: 520, h: 150, kind: 'purpose', label: 'Service' }, { x: 60, y: 390, w: 420, h: 150, kind: 'exposure', label: 'Validation' }],
  nodes: [C('c', 60, 20, 140, 'exposure', 'Controller\n(Exposure)'), C('s', 310, 20, 140, 'purpose', 'Service\n(Purpose)'), C('b', 560, 20, 140, 'dependency', 'Broker\n(Dependency)'),
    C('v', 150, 230, 100, 'exposure', 'Validation', { size: 13 }), C('p', 330, 230, 100, 'purpose', 'Processing', { size: 13 }), C('i', 510, 230, 100, 'dependency', 'Integration', { size: 13 }),
    C('st', 90, 420, 100, 'exposure', 'Structural', { size: 13 }), C('lo', 220, 420, 100, 'purpose', 'Logical', { size: 13 }), C('ex', 350, 420, 100, 'dependency', 'External', { size: 13 })],
  edges: [E('c', 's'), E('s', 'b'), E('v', 'p'), E('p', 'i'), E('st', 'lo'), E('lo', 'ex'),
    { pts: [[380, 160], [380, 200]] }, { pts: [[200, 330], [200, 390]] }] };

F['0.0.5-microservices'] = { width: 800, height: 380,
  nodes: [C('g', 30, 110, 160, 'exposure', 'Gatekeeper'), C('o', 290, 110, 160, 'purpose', 'Orchestration\nMicroservice'),
    C('a1', 580, 10, 160, 'dependency', 'Ambassador\nMicroservice'), C('a2', 580, 210, 160, 'dependency', 'Ambassador\nMicroservice')],
  edges: [E('g', 'o'), E('o', 'a1', { mid: 515 }), E('o', 'a2', { mid: 515 })] };

// 0.1 Purposing, Modeling & Simulation
F['0.1-purposing-modeling-simulation'] = { width: 520, height: 420,
  nodes: [C('p', 185, 20, 150, 'focus', 'Purposing'), C('s', 30, 250, 150, 'purpose', 'Simulation'), C('m', 340, 250, 150, 'exposure', 'Modeling')],
  edges: [{ pts: [[215, 150], [130, 255]], both: true }, { pts: [[305, 150], [390, 255]], both: true }, E('s', 'm', { both: true })] };

const table = (id, x, y, title, rows, kind = 'neutral', w = 210) => ({ id, x, y, w, h: 30 * (rows.length + 1), kind, title, rows });
F['0.1-post-comment'] = { width: 620, height: 150,
  nodes: [table('p', 20, 20, 'Post', ['Id: Guid', 'Contents: String']), table('c', 390, 20, 'Comment', ['Id: Guid', 'PostId: Guid', 'Contents: String'])],
  edges: [{ pts: [[390, 95], [310, 95], [310, 65], [230, 65]] }] };
F['0.1-student-parent'] = { width: 820, height: 130,
  nodes: [table('pa', 20, 20, 'Parent', ['Id: Guid', 'Name: String']), table('sp', 305, 20, 'StudentParent', ['StudentId: Guid', 'ParentId: Guid'], 'focus'), table('st', 590, 20, 'Student', ['Id: Guid', 'Name: String'])],
  edges: [{ pts: [[305, 95], [268, 95], [268, 65], [230, 65]] }, { pts: [[515, 65], [590, 65]] }] };
F['0.1-group-memberships'] = { width: 820, height: 190,
  nodes: [table('g', 20, 20, 'Group', ['Id: Guid', 'Name: String']), table('gm', 305, 20, 'GroupMembership', ['MemberId: Guid', 'GroupId: Guid', 'Status: Enum', 'Details: String'], 'focus'), table('m', 590, 20, 'Member', ['Id: Guid', 'Name: String'])],
  edges: [{ pts: [[305, 95], [268, 95], [268, 65], [230, 65]] }, { pts: [[515, 65], [590, 65]] }] };

const loop = (dx, dy, s = 1) => ({
  nodes: [B(`a${dx}${dy}`, dx + 30 * s, dy + 50 * s, 150 * s, 60 * s, 'purpose', 'Model', { size: 15 * s }), B(`b${dx}${dy}`, dx + 250 * s, dy + 140 * s, 150 * s, 60 * s, 'purpose', 'Model', { size: 15 * s })],
  edges: [{ pts: [[dx + 180 * s, dy + 80 * s], [dx + 325 * s, dy + 80 * s], [dx + 325 * s, dy + 140 * s]], label: 'Simulation' },
    { pts: [[dx + 250 * s, dy + 170 * s], [dx + 105 * s, dy + 170 * s], [dx + 105 * s, dy + 110 * s]], label: 'Simulation', dy: 14 }] });
{ const l = loop(20, 20); F['0.1-simulation'] = { width: 480, height: 260, groups: [{ x: 20, y: 20, w: 440, h: 220, label: 'Purpose', kind: 'focus', solidLine: true }], ...l }; }
{ const a = loop(40, 60, 0.85), b = loop(470, 300, 0.85);
  F['0.1-simulation-fractal'] = { width: 880, height: 560,
    groups: [{ x: 20, y: 20, w: 840, h: 520, label: 'Purpose', kind: 'focus', solidLine: true }, { x: 40, y: 60, w: 380, h: 200, label: 'Purpose', kind: 'focus', solidLine: true }, { x: 470, y: 300, w: 370, h: 200, label: 'Purpose', kind: 'focus', solidLine: true }],
    nodes: [...a.nodes, ...b.nodes], edges: [...a.edges, ...b.edges,
      { pts: [[420, 160], [655, 160], [655, 300]], label: 'Simulation' }, { pts: [[470, 400], [230, 400], [230, 260]], label: 'Simulation', dy: 14 }] }; }

// 0.2 Principles
F['0.2-shared-model-services'] = { width: 760, height: 390,
  nodes: [B('o', 20, 118, 170, 64, 'purpose', 'Orchestration\nService N'),
    B('pa', 270, 20, 170, 64, 'purpose', 'Processing\nService A'), B('pb', 270, 118, 170, 64, 'purpose', 'Processing\nService B'), B('pn', 270, 216, 170, 64, 'purpose', 'Processing\nService N'),
    B('sa', 520, 20, 170, 64, 'purpose', 'Service A'), B('sb', 520, 118, 170, 64, 'purpose', 'Service B'), B('sn', 520, 216, 170, 64, 'purpose', 'Service N'),
    B('m', 20, 320, 720, 50, 'focus', 'Shared Model')],
  edges: [E('o', 'pa', { mid: 215 }), E('o', 'pb'), E('o', 'pn', { mid: 215 }), E('pa', 'sa'), E('pb', 'sb'), E('pn', 'sn'),
    ...[[105, 182], [250, 52], [250, 150], [250, 248], [710, 52], [710, 150], [710, 248]].map(([x, y]) =>
      ({ pts: x === 105 ? [[x, y], [x, 320]] : x === 250 ? [[270, y], [252, y], [252, 320]] : [[690, y], [710, y], [710, 320]], kind: 'focus', dashed: true }))] };
F['0.2-shared-model'] = { width: 860, height: 230,
  nodes: [B('s', 330, 20, 200, 60, 'focus', 'Shared Model'),
    ...['A', 'B', 'C', 'D', 'E', 'N'].map((m, i) => B(`m${i}`, 20 + i * 140, 150, 120, 56, 'neutral', `Model ${m}`))],
  edges: [0, 1, 2, 3, 4, 5].map(i => ({ pts: [[80 + i * 140, 150], [80 + i * 140, 115], [430, 115], [430, 80]], kind: 'focus' })) };
{ // service cube with its cross-cutting concerns
  const cx = 300, cy = 230, a = 130, h = 150;
  const top = [[cx, cy - a * 0.6], [cx + a, cy], [cx, cy + a * 0.6], [cx - a, cy]];
  const left = [[cx - a, cy], [cx, cy + a * 0.6], [cx, cy + a * 0.6 + h], [cx - a, cy + h]];
  const right = [[cx + a, cy], [cx, cy + a * 0.6], [cx, cy + a * 0.6 + h], [cx + a, cy + h]];
  const poly = (p, k) => `<polygon points="${p.map(q => q.join(',')).join(' ')}" fill="${PALETTE[k].fill}" stroke="${PALETTE[k].stroke}" stroke-width="2" stroke-linejoin="round"/>`;
  const lab = (x, y, t, k, r) => `<g transform="rotate(${r} ${x} ${y})">${textBlock(x, y, t, { size: 15, weight: 700, color: PALETTE[k].text })}</g>`;
  F['0.2-service-cube'] = { width: 600, height: 560, raw: [
    poly(top, 'purpose'), poly(left, 'exposure'), poly(right, 'dependency'),
    lab(cx, cy, 'Logic', 'purpose', 0), lab(cx - a / 2, cy + a * 0.3 + h / 2, 'Exceptions', 'exposure', 31), lab(cx + a / 2, cy + a * 0.3 + h / 2, 'Validations', 'dependency', -31),
    blockArrow(80, 40, 165, 120, { kind: 'neutral', t: 22, head: 18 }), textBlock(80, 22, 'Rollback', { size: 14, weight: 700, color: '#1E293B' }),
    blockArrow(520, 40, 435, 120, { kind: 'neutral', t: 22, head: 18 }), textBlock(520, 22, 'Tracing', { size: 14, weight: 700, color: '#1E293B' }),
    blockArrow(cx, 535, cx, 475, { kind: 'neutral', t: 22, head: 18 }), textBlock(cx + 70, 515, 'Security', { size: 14, weight: 700, color: '#1E293B' })] };
}

// 1 Brokers
F['1.1-brokers-on-the-map'] = { width: 760, height: 150,
  nodes: [B('b', 20, 35, 200, 80, 'purpose', 'Business Logic'), B('k', 280, 35, 200, 80, 'dependency', 'Brokers'), B('x', 540, 25, 200, 100, 'neutral', 'External\nResources', { shape: 'cloud' })],
  edges: [E('b', 'k'), E('k', 'x')] };
F['1.8-provider-abstraction'] = { width: 820, height: 330,
  nodes: [B('c', 20, 130, 190, 70, 'dependency', 'Consumer\n(Brokers)'), B('s', 280, 130, 230, 70, 'purpose', 'Standardized Provider\nAbstraction Library'),
    B('p1', 610, 20, 190, 80, 'neutral', 'Provider 1', { shape: 'cloud' }), B('p2', 610, 125, 190, 80, 'neutral', 'Provider 2', { shape: 'cloud' }), B('pn', 610, 230, 190, 80, 'neutral', 'Provider N', { shape: 'cloud' })],
  edges: [E('c', 's'), E('s', 'p1', { mid: 560 }), E('s', 'p2'), E('s', 'pn', { mid: 560 })] };
export default F;
