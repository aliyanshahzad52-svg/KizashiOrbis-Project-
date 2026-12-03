// node render.js out.png [scale]  -> renders index.html at 1080x1350 (Instagram portrait post)
const { chromium } = require('playwright'); const path = require('path');
(async () => { const [out, scale] = process.argv.slice(2);
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1080, height: 1350 }, deviceScaleFactor: +(scale || 1) });
  p.on('pageerror', e => console.error('PAGE ERROR', e.message));
  await p.goto('file://' + path.join(__dirname, 'index.html')); await p.evaluate(() => window.ready);
  await p.screenshot({ path: out, clip: { x: 0, y: 0, width: 1080, height: 1350 } }); await b.close(); })();
