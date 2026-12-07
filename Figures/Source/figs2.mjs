import { blockArrow, PALETTE, textBlock } from './lib.mjs';
import { B, C, E } from './figs1.mjs';
const F = {};
const cloud = (id, x, y, w, h, label, kind = 'neutral') => B(id, x, y, w, h, kind, label, { shape: 'cloud' });

// 2 Services
F['2.0-service-anatomy'] = { width: 760, height: 250, groups: [{ x: 20, y: 20, w: 720, h: 210, label: 'Service', kind: 'purpose', solidLine: true }],
  nodes: [B('v', 60, 60, 170, 140, 'exposure', 'Validation'), B('p', 295, 60, 170, 140, 'purpose', 'Processing'), B('i', 530, 60, 170, 140, 'dependency', 'Integration')],
  edges: [E('v', 'p'), E('p', 'i')] };
{
  const nodes = [cloud('x', 10, 230, 130, 80, 'Exposers', 'exposure'),
    B('m', 170, 240, 140, 60, 'purpose', 'Management\nServices'),
    B('c', 360, 170, 140, 60, 'purpose', 'Coordination\nServices'), B('c2', 360, 310, 140, 60, 'purpose', 'Other\nCoordination', { dashed: true }),
    B('o', 550, 100, 140, 60, 'purpose', 'Orchestration\nServices'), B('o2', 550, 240, 140, 60, 'purpose', 'Other\nOrchestration', { dashed: true }),
    B('p', 740, 30, 140, 60, 'purpose', 'Processing\nServices'), B('p2', 740, 170, 140, 60, 'purpose', 'Other\nProcessing', { dashed: true }),
    B('f', 930, 30, 140, 60, 'purpose', 'Foundation\nServices'), B('b', 1120, 30, 120, 60, 'dependency', 'Brokers'), cloud('e', 1270, 20, 130, 80, 'Externals')];
  F['2.0-services-flow'] = { width: 1420, height: 390, nodes,
    edges: [E('x', 'm'), E('m', 'c', { mid: 335 }), E('m', 'c2', { mid: 335, dashed: true }), E('c', 'o', { mid: 525 }), E('c', 'o2', { mid: 525, dashed: true }),
      E('o', 'p', { mid: 715 }), E('o', 'p2', { mid: 715, dashed: true }), E('p', 'f'), E('f', 'b'), E('b', 'e')] };
}
F['2.0-unbalanced-orchestration'] = { width: 680, height: 230,
  nodes: [B('o', 20, 83, 170, 64, 'purpose', 'Orchestration\nService'), B('p', 260, 20, 170, 64, 'purpose', 'Processing\nService'), B('f1', 490, 20, 170, 64, 'purpose', 'Foundation\nService'), B('f2', 490, 146, 170, 64, 'focus', 'Foundation\nService')],
  edges: [E('o', 'p', { mid: 225 }), E('p', 'f1'), { pts: [[190, 115], [225, 115], [225, 178], [490, 178]], kind: 'focus' }] };
F['2.0-balanced-orchestration'] = { width: 680, height: 230,
  nodes: [B('o', 20, 83, 170, 64, 'purpose', 'Orchestration\nService'), B('p1', 260, 20, 170, 64, 'purpose', 'Processing\nService'), B('f1', 490, 20, 170, 64, 'purpose', 'Foundation\nService'),
    B('p2', 260, 146, 170, 64, 'purpose', 'Processing\nService'), B('f2', 490, 146, 170, 64, 'purpose', 'Foundation\nService')],
  edges: [E('o', 'p1', { mid: 225 }), E('o', 'p2', { mid: 225 }), E('p1', 'f1'), E('p2', 'f2')] };
F['2.0-the-flow'] = { width: 760, height: 520,
  nodes: [B('c', 20, 250, 160, 64, 'purpose', 'Coordination\nService'), B('o1', 260, 140, 170, 64, 'purpose', 'Orchestration\nService'), B('o2', 260, 380, 170, 64, 'purpose', 'Orchestration\nService'),
    B('f1', 540, 100, 180, 56, 'purpose', 'Foundation Service'), B('f2', 540, 200, 180, 56, 'purpose', 'Foundation Service'), B('f3', 540, 340, 180, 56, 'purpose', 'Foundation Service'), B('f4', 540, 440, 180, 56, 'purpose', 'Foundation Service')],
  edges: [E('c', 'o1', { mid: 220 }), E('c', 'o2', { mid: 220 }), E('o1', 'f1', { mid: 485 }), E('o1', 'f2', { mid: 485 }), E('o2', 'f3', { mid: 485 }), E('o2', 'f4', { mid: 485 })],
  raw: [blockArrow(20, 45, 720, 45, { label: 'The Flow', kind: 'purpose', both: true, t: 34 }),
    blockArrow(345, 212, 345, 372, { kind: 'dependency', both: true, t: 30, head: 18 }), textBlock(395, 292, 'No', { size: 14, weight: 700, color: PALETTE.dependency.text }),
    blockArrow(630, 160, 630, 196, { kind: 'dependency', both: true, t: 14, head: 12 }), blockArrow(630, 400, 630, 436, { kind: 'dependency', both: true, t: 14, head: 12 }),
    textBlock(670, 178, 'No', { size: 13, weight: 700, color: PALETTE.dependency.text }), textBlock(670, 418, 'No', { size: 13, weight: 700, color: PALETTE.dependency.text })] };
F['2.1-foundations-on-the-map'] = { width: 760, height: 220,
  nodes: [cloud('r', 10, 70, 150, 80, 'Rest of App'), B('s', 210, 20, 150, 180, 'purpose', 'Services'), B('b', 410, 20, 150, 180, 'dependency', 'Brokers'), cloud('x', 600, 65, 150, 90, 'External\nResources')],
  edges: [E('r', 's'), E('s', 'b'), E('b', 'x')] };
F['2.1-business-language'] = { width: 900, height: 380,
  groups: [{ x: 20, y: 20, w: 860, h: 340, kind: 'muted', solidLine: true }],
  nodes: [B('core', 50, 110, 390, 210, 'purpose', 'Core Agnostic\nBusiness Logic', { size: 18 }),
    B('fc', 480, 110, 70, 210, 'purpose', 'Contracts', { vertical: true }), B('fi', 550, 110, 70, 210, 'dependency', 'Implementation', { vertical: true }),
    B('x', 680, 110, 170, 210, 'dependency', 'Externals', { size: 17 })],
  edges: [E('core', 'fc'), E('fi', 'x')],
  texts: [{ x: 245, y: 70, label: 'Processing, Orchestration, Coordination,\nManagement or Aggregation Services', size: 13 }, { x: 550, y: 80, label: 'Foundation Services', size: 13 }, { x: 765, y: 80, label: 'Brokers', size: 13 }] };
F['2.1-boundaries'] = { width: 1240, height: 330,
  groups: [{ x: 20, y: 20, w: 200, h: 290, kind: 'muted', label: 'External Boundary' }, { x: 230, y: 20, w: 760, h: 290, kind: 'purpose', label: 'Local System Boundary (Pure Decoupled Business Layer)' }, { x: 1000, y: 20, w: 220, h: 290, kind: 'muted', label: 'External Boundary' }],
  nodes: [B('ce', 125, 80, 95, 64, 'exposure', '', { rx: 0 }), B('cp', 220, 80, 95, 64, 'purpose', '', { rx: 0 }),
    B('o', 380, 80, 170, 64, 'purpose', 'Orchestration\nService'), B('p', 610, 80, 160, 64, 'purpose', 'Processing\nService'),
    B('fp', 840, 80, 95, 64, 'purpose', '', { rx: 0 }), B('fd', 935, 80, 95, 64, 'dependency', '', { rx: 0 }), B('b', 1080, 80, 120, 64, 'dependency', 'Broker'),
    B('n1', 40, 190, 160, 80, 'exposure', 'Maps responses to\nnative or external\nHTTP codes', { size: 12, weight: 500 }), B('n2', 245, 190, 150, 80, 'purpose', 'Exposes local\nmodels and APIs', { size: 12, weight: 500 }),
    B('n3', 800, 190, 150, 80, 'purpose', 'I/O validations', { size: 12, weight: 500 }), B('n4', 1030, 190, 170, 80, 'dependency', 'Maps native or\nexternal models\nto local models', { size: 12, weight: 500 })],
  edges: [E('cp', 'o'), E('o', 'p'), E('p', 'fp'), E('fd', 'b'),
    { pts: [[172, 144], [120, 190]], noHead: true, dashed: true }, { pts: [[267, 144], [320, 190]], noHead: true, dashed: true },
    { pts: [[887, 144], [875, 190]], noHead: true, dashed: true }, { pts: [[982, 144], [1115, 190]], noHead: true, dashed: true }],
  raw: [textBlock(220, 112, 'Controller', { size: 15, weight: 700, color: '#0F172A' }), textBlock(935, 112, 'Foundation Service', { size: 15, weight: 700, color: '#0F172A' })] };
F['2.1-partial-mocking'] = null; // placeholder, removed below
delete F['2.1-partial-mocking'];

// 2.2 Processings
F['2.2-processings-on-the-map'] = { width: 760, height: 220,
  nodes: [cloud('r', 10, 70, 150, 80, 'Rest of\nthe App'), B('s', 210, 20, 150, 180, 'purpose', 'Processing\nService'), B('b', 410, 20, 150, 180, 'purpose', 'Foundation\nService'), cloud('x', 600, 70, 150, 80, 'Brokers', 'dependency')],
  edges: [E('r', 's'), E('s', 'b'), E('b', 'x')] };

// 2.3 Orchestrations
F['2.3-orchestrations-on-the-map'] = { width: 960, height: 290,
  nodes: [B('ext', 20, 20, 130, 250, 'exposure', 'External\nConsumers'),
    B('co', 190, 20, 180, 56, 'purpose', 'Coordination Service'), B('ag', 190, 117, 180, 56, 'purpose', 'Aggregation Service'), B('ex', 190, 214, 180, 56, 'exposure', 'Exposers'),
    B('o', 430, 117, 170, 56, 'purpose', 'Orchestration\nService'),
    B('f1', 660, 20, 150, 56, 'purpose', 'Foundation or\nProcessing Service', { size: 13 }), B('f2', 660, 117, 150, 56, 'purpose', 'Foundation or\nProcessing Service', { size: 13 }), B('f3', 660, 214, 150, 56, 'purpose', 'Foundation or\nProcessing Service', { size: 13 }),
    B('b', 850, 20, 90, 250, 'dependency', 'Brokers')],
  edges: [E('co', 'o', { mid: 400 }), E('ag', 'o'), E('ex', 'o', { mid: 400 }), E('o', 'f1', { mid: 630 }), E('o', 'f2'), E('o', 'f3', { mid: 630 })] };
F['2.3-unbalanced-orchestration'] = { width: 680, height: 330,
  nodes: [B('o', 20, 133, 170, 64, 'purpose', 'Orchestration\nService'),
    B('p1', 260, 20, 170, 64, 'purpose', 'Processing\nService'), B('f1', 490, 20, 170, 64, 'purpose', 'Foundation\nService'),
    B('f2', 490, 133, 170, 64, 'focus', 'Foundation\nService'),
    B('p3', 260, 246, 170, 64, 'purpose', 'Processing\nService'), B('f3', 490, 246, 170, 64, 'purpose', 'Foundation\nService')],
  edges: [E('o', 'p1', { mid: 225 }), E('o', 'p3', { mid: 225 }), E('p1', 'f1'), E('p3', 'f3'), E('o', 'f2', { kind: 'focus' })] };
F['2.3-balanced-orchestration'] = { width: 680, height: 330,
  nodes: [B('o', 20, 133, 170, 64, 'purpose', 'Orchestration\nService'),
    ...[0, 1, 2].flatMap(i => [B(`p${i}`, 260, 20 + i * 113, 170, 64, 'purpose', 'Processing\nService'), B(`f${i}`, 490, 20 + i * 113, 170, 64, 'purpose', 'Foundation\nService')])],
  edges: [E('o', 'p0', { mid: 225 }), E('o', 'p1'), E('o', 'p2', { mid: 225 }), E('p0', 'f0'), E('p1', 'f1'), E('p2', 'f2')] };
F['2.3-student-contact'] = { width: 620, height: 270,
  nodes: [B('o', 20, 103, 220, 64, 'purpose', 'Student Contact\nOrchestration Service'), B('a', 380, 20, 200, 56, 'purpose', 'Address Service'), B('e', 380, 107, 200, 56, 'purpose', 'Email Service'), B('p', 380, 194, 200, 56, 'purpose', 'Phone Service')],
  edges: [E('o', 'a', { mid: 310 }), E('o', 'e'), E('o', 'p', { mid: 310 })] };
F['2.3-student-contact-normalized'] = { width: 900, height: 380,
  nodes: [B('c', 20, 158, 200, 64, 'focus', 'Student Contact\nCoordination Service'),
    B('r', 300, 70, 230, 64, 'purpose', 'Student Regular Contact\nOrchestration Service'), B('d', 300, 246, 230, 64, 'focus', 'Student Digital Contact\nOrchestration Service'),
    B('a', 640, 20, 220, 56, 'purpose', 'Address Service'), B('p', 640, 124, 220, 56, 'purpose', 'Phone Service'), B('e', 640, 200, 220, 56, 'purpose', 'Email Service'), B('s', 640, 304, 220, 56, 'focus', 'Social Media Service')],
  edges: [E('c', 'r', { mid: 260 }), E('c', 'd', { mid: 260 }), E('r', 'a', { mid: 585 }), E('r', 'p', { mid: 585 }), E('d', 'e', { mid: 585 }), E('d', 's', { mid: 585 })],
  legend: null, texts: [{ x: 20, y: 360, label: 'Highlighted: new services', anchor: 'start', size: 12, color: PALETTE.focus.text }] };
const regBase = (y0) => [B('o', 20, y0 + 103, 230, 64, 'purpose', 'Student Registration\nOrchestration Service'),
  B('s', 370, y0 + 20, 230, 56, 'purpose', 'Student Processing\nService'), B('l', 370, y0 + 107, 230, 56, 'purpose', 'Library Card\nProcessing Service'), B('b', 370, y0 + 194, 230, 56, 'purpose', 'Book Processing\nService')];
F['2.3-student-registration'] = { width: 620, height: 270, nodes: regBase(0),
  edges: [E('o', 's', { mid: 310 }), E('o', 'l'), E('o', 'b', { mid: 310 })] };
F['2.3-student-registration-immunization'] = { width: 620, height: 390,
  nodes: [cloud('q', 40, 20, 170, 80, '?', 'focus'), B('i', 370, 32, 230, 56, 'focus', 'Immunization\nProcessing Service'), ...regBase(120)],
  edges: [E('q', 'i', { dashed: true, kind: 'focus' }), E('o', 's', { mid: 310 }), E('o', 'l'), E('o', 'b', { mid: 310 })] };
F['2.3-student-registration-semi-normalized'] = { width: 620, height: 450,
  nodes: [B('h', 20, 52, 230, 64, 'purpose', 'Student Health\nOrchestration Service'), B('s1', 370, 20, 230, 56, 'purpose', 'Student Processing\nService'), B('i', 370, 92, 230, 56, 'focus', 'Immunization\nProcessing Service'),
    B('lo', 20, 293, 230, 64, 'purpose', 'Student Library\nOrchestration Service'), B('s2', 370, 200, 230, 56, 'purpose', 'Student Processing\nService'), B('l', 370, 297, 230, 56, 'purpose', 'Library Card\nProcessing Service'), B('b', 370, 374, 230, 56, 'purpose', 'Book Processing\nService')],
  edges: [E('h', 's1', { mid: 310 }), E('h', 'i', { mid: 310 }), E('lo', 's2', { mid: 310 }), E('lo', 'l', { mid: 310 }), E('lo', 'b', { mid: 310 })] };
F['2.3-no-normalization'] = { width: 700, height: 470,
  nodes: [B('x', 20, 203, 180, 64, 'focus', 'X Coordination\nService'),
    ...['A', 'B', 'C'].flatMap((k, i) => [B(`o${k}`, 260, 40 + i * 150, 180, 64, i ? 'focus' : 'purpose', `${k} Orchestration\nService`),
      B(`s${k}`, 510, 20 + i * 150, 160, 48, 'purpose', `${k} Service`), B(`x${k}`, 510, 82 + i * 150, 160, 48, i ? 'focus' : 'purpose', 'X Service')])],
  edges: [E('x', 'oA', { mid: 230 }), E('x', 'oB', { mid: 230 }), E('x', 'oC', { mid: 230 }),
    ...['A', 'B', 'C'].flatMap(k => [E(`o${k}`, `s${k}`, { mid: 475 }), E(`o${k}`, `x${k}`, { mid: 475 })])] };
F['2.3-cul-de-sac'] = { width: 860, height: 260,
  nodes: [B('o', 20, 98, 200, 64, 'purpose', 'Student Event\nOrchestration Service'),
    B('es', 300, 20, 170, 64, 'purpose', 'Student Event\nService'), B('qb', 530, 20, 170, 64, 'dependency', 'Student Queue\nBroker'), B('q', 760, 17, 80, 70, 'neutral', 'Queue', { shape: 'cylinder' }),
    B('ss', 300, 176, 170, 64, 'purpose', 'Student Service'), B('sb', 530, 176, 170, 64, 'dependency', 'Student Storage\nBroker'), B('db', 760, 173, 80, 70, 'neutral', 'DB', { shape: 'cylinder' })],
  edges: [E('q', 'qb'), E('qb', 'es'), { pts: [[300, 52], [260, 52], [260, 120], [220, 120]] }, { pts: [[220, 140], [260, 140], [260, 208], [300, 208]] }, E('ss', 'sb'), E('sb', 'db')] };
F['2.3-exception-mapping'] = { width: 860, height: 330,
  nodes: [B('t', 20, 133, 280, 64, 'purpose', 'Student Orchestration Dependency\nValidation Exception', { size: 14 }),
    B('e1', 440, 20, 400, 56, 'exposure', 'Student Validation Exception', { size: 14 }), B('e2', 440, 95, 400, 56, 'exposure', 'Library Card Validation Exception', { size: 14 }),
    B('e3', 440, 175, 400, 56, 'dependency', 'Student Dependency Validation Exception', { size: 14 }), B('e4', 440, 250, 400, 56, 'dependency', 'Library Card Dependency Validation Exception', { size: 14 })],
  edges: ['e1', 'e2', 'e3', 'e4'].map(k => E(k, 't', { mid: 370 })) };
{
  const nodes = [], edges = [];
  const L = [['u', 'Uber Management\nService'], ['m', 'Management\nService'], ['c', 'Coordination\nService'], ['o', 'Orchestration\nService'], ['f', 'Processing or\nFoundation Service']];
  L.forEach(([k, label], i) => {
    const x = 20 + i * 210, y = 465 - i * 85;
    if (i === 0) { nodes.push(B('u0', x, y, 170, 60, 'purpose', label)); return; }
    for (let j = 0; j < 3; j++) nodes.push(B(`${k}${j}`, x, y - 85 + j * 85, 170, 60, 'purpose', label, { dashed: j === 2, size: 14 }));
    const parent = i === 1 ? 'u0' : `${L[i - 1][0]}0`;
    for (let j = 0; j < 3; j++) edges.push(E(parent, `${k}${j}`, { mid: x - 20, dashed: j === 2 }));
  });
  F['2.3-variations'] = { width: 1060, height: 545, nodes, edges };
}
F['2.3-unit-of-work-single-thread'] = { width: 900, height: 560,
  nodes: [B('c', 20, 248, 210, 64, 'purpose', 'Student Registration\nCoordination Service'),
    B('g', 300, 60, 210, 64, 'purpose', 'Guardian Orchestration\nService'), B('cl', 300, 248, 210, 64, 'purpose', 'Class Orchestration\nService'), B('s', 300, 436, 210, 64, 'purpose', 'Student Orchestration\nService'),
    B('g1', 600, 20, 280, 48, 'purpose', 'Guardian Processing Service', { size: 13 }), B('g2', 600, 68 + 0, 280, 48, 'purpose', 'Guardian Contact Processing Service', { size: 13 }), B('g3', 600, 128, 280, 48, 'purpose', 'Student Guardian Processing Service', { size: 13 }),
    B('c1', 600, 196, 280, 48, 'purpose', 'Class Processing Service', { size: 13 }), B('c2', 600, 256, 280, 48, 'purpose', 'Student Class Processing Service', { size: 13 }), B('c3', 600, 316, 280, 48, 'purpose', 'Teacher Class Notification\nProcessing Service', { size: 13 }),
    B('s1', 600, 412, 280, 48, 'purpose', 'Student Processing Service', { size: 13 }), B('s2', 600, 476, 280, 48, 'purpose', 'Student Library Card\nProcessing Service', { size: 13 })],
  edges: [E('c', 'g', { mid: 265 }), E('c', 'cl'), E('c', 's', { mid: 265 }), ...['g1', 'g2', 'g3'].map(k => E('g', k, { mid: 555 })), ...['c1', 'c2', 'c3'].map(k => E('cl', k, { mid: 555 })), ...['s1', 's2'].map(k => E('s', k, { mid: 555 }))] };
F['2.3-unit-of-work-single-thread'].nodes[5].y = 74;
F['2.3-unit-of-work-events'] = { width: 640, height: 270,
  nodes: [B('o', 20, 103, 230, 64, 'purpose', 'Student Registration\nOrchestration Service'), B('g', 370, 20, 240, 56, 'purpose', 'Guardian Event Service'), B('c', 370, 107, 240, 56, 'purpose', 'Class Event Service'), B('s', 370, 194, 240, 56, 'purpose', 'Student Event Service')],
  edges: [E('o', 'g', { mid: 310 }), E('o', 'c'), E('o', 's', { mid: 310 })] };

// 2.4 Aggregations
F['2.4-aggregations-on-the-map'] = { width: 820, height: 380,
  groups: [{ x: 20, y: 20, w: 330, h: 340, kind: 'exposure', label: 'Exposure Layer', center: true, solidLine: true }, { x: 350, y: 20, w: 450, h: 340, kind: 'purpose', label: 'Business Layer', center: true, solidLine: true }],
  nodes: [B('c', 50, 160, 150, 60, 'exposure', 'Controller'), B('a', 260, 160, 180, 60, 'purpose', 'Aggregation\nService'),
    ...['Any Service', 'Any Service', '...', 'N Services'].map((l, i) => B(`s${i}`, 590, 60 + i * 75, 180, 52, 'purpose', l))],
  edges: [E('c', 'a'), ...[0, 1, 2, 3].map(i => E('a', `s${i}`, { mid: 520 }))] };

// 3 Exposers
F['3.0-exposers-on-the-map'] = { width: 860, height: 280,
  groups: [{ x: 230, y: 20, w: 610, h: 240, kind: 'purpose', solidLine: true }],
  nodes: [cloud('c', 10, 100, 150, 80, 'Consumers'), B('e', 190, 105, 170, 70, 'exposure', 'Exposer\nComponent'), B('core', 440, 60, 370, 160, 'purpose', 'Core Business Logic', { size: 18 })],
  edges: [E('c', 'e'), E('e', 'core')] };
F['3.1.1-controllers-on-the-map'] = { width: 900, height: 230,
  groups: [{ x: 190, y: 20, w: 520, h: 190, kind: 'muted', label: 'Microservice', center: true, solidLine: true }],
  nodes: [cloud('c', 10, 75, 150, 80, 'Consumers'), B('ct', 220, 85, 140, 60, 'exposure', 'Controllers'), B('s', 390, 85, 130, 60, 'purpose', 'Services'), B('b', 550, 85, 130, 60, 'dependency', 'Brokers'), cloud('r', 740, 75, 150, 80, 'Resources')],
  edges: [E('c', 'ct'), E('ct', 's'), E('s', 'b'), E('b', 'r')] };
const uiFlow = (top) => ({ width: 960, height: 560,
  nodes: [B('t', 120, 20, 170, 130, 'exposure', top), B('cm', 130, 200, 150, 110, 'exposure', 'Components'), B('bs', 150, 360, 110, 70, 'exposure', 'Bases'), cloud('ec', 125, 460, 160, 85, 'External\nComponents'),
    B('vs', 340, 225, 140, 60, 'purpose', 'View Services', { size: 14 }), B('sv', 520, 225, 120, 60, 'purpose', 'Services', { size: 14 }), B('br', 680, 225, 110, 60, 'dependency', 'Brokers', { size: 14 }), cloud('ea', 820, 215, 130, 80, 'External\nAPIs')],
  edges: [E('t', 'cm'), E('cm', 'bs'), E('cm', 'vs'), E('vs', 'sv'), E('sv', 'br'), E('br', 'ea')], topEdges: [{ pts: [[205, 430], [205, 472]] }],
  raw: [blockArrow(50, 20, 50, 540, { label: 'Representation Flow', kind: 'exposure', t: 30 }), blockArrow(340, 340, 790, 340, { label: 'Data Flow', kind: 'purpose', t: 30 })] });
F['3.2-ui-anatomy'] = uiFlow('Containers');
F['3.2.1-web-on-the-map'] = uiFlow('Pages');
F['3.2.1-base-component'] = { width: 720, height: 440,
  groups: [{ x: 140, y: 20, w: 560, h: 400, kind: 'exposure', label: 'Base Component', center: true, solidLine: true, fill: true }],
  nodes: [B('a1', 20, 70, 160, 60, 'exposure', 'API'), B('a2', 20, 190, 160, 60, 'exposure', 'API'), B('a3', 20, 310, 160, 60, 'exposure', 'API'), B('n', 360, 140, 230, 180, 'neutral', 'Native or External\nUI Component')],
  edges: [E('a1', 'n', { mid: 270 }), E('a2', 'n', { mid: 270 }), E('a3', 'n', { mid: 270 })] };
F['3.2.1-core-component'] = { width: 640, height: 430,
  nodes: [B('c', 20, 20, 300, 230, 'exposure', 'Component', { size: 18 }), B('v', 420, 105, 190, 60, 'purpose', 'View Service'), B('b', 90, 310, 160, 80, 'exposure', 'Base\nComponents', { stack: 2 })],
  edges: [E('c', 'v'), { pts: [[170, 250], [170, 310]] }] };
export default F;
