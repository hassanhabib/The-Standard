const { chromium } = require('playwright'); const fs = require('fs'); const path = require('path');
(async () => { const b = await chromium.launch(); const p = await b.newPage({ deviceScaleFactor: +(process.env.DSF || 2) });
  const dir = process.argv[2]; const only = process.argv[3];
  for (const f of fs.readdirSync(dir).filter(f => f.endsWith('.svg') && (!only || f.startsWith(only)))) {
    const svg = fs.readFileSync(path.join(dir, f), 'utf8'); const w = +svg.match(/width="(\d+)"/)[1], h = +svg.match(/height="(\d+)"/)[1];
    await p.setViewportSize({ width: w, height: h });
    await p.setContent(`<html><head><link rel="preconnect" href="https://rsms.me"><style>body{margin:0}</style></head><body>${svg}</body></html>`);
    await p.screenshot({ path: path.join(dir, f.replace('.svg', '.png')), clip: { x: 0, y: 0, width: w, height: h } }); }
  await b.close(); })();
