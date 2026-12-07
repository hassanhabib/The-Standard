// Renders every figure spec to an SVG in the Figures folder; shotall.cjs then turns each SVG into a PNG.
import { render } from './lib.mjs';
import fs from 'fs';
const F = {};
for (const m of process.argv.slice(2)) Object.assign(F, (await import('./' + m)).default);
const html = [];
for (const [k, spec] of Object.entries(F)) {
  const svg = render(spec);
  fs.writeFileSync(`../${k}.svg`, svg);
  html.push(`<div style="margin:10px;font:12px sans-serif">${k}</div>${svg}`);
}
fs.writeFileSync('preview.html', `<html><body style="margin:0;background:#e5e7eb">${html.join('')}</body></html>`);
console.log(Object.keys(F).length, 'figures');
