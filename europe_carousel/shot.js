// node shot.js <outdir> [scale] — screenshots each of the 6 slides (1200x1500 canvas) at the given scale (0.9 -> 1080x1350)
const { chromium } = require('playwright'); const path = require('path');
(async () => { const [out, sc = '0.9'] = process.argv.slice(2);
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1200, height: 1500 }, deviceScaleFactor: +sc });
  await p.goto('file://' + path.join(__dirname, 'carousel.html')); await p.evaluate(() => window.ready); await p.waitForTimeout(400);
  for (let i = 1; i <= 6; i++) { await p.locator('#s' + i).screenshot({ path: path.join(out, `slide${i}.png`) }); }
  await b.close(); })();
