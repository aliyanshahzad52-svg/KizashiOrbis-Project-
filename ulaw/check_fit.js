// Report every list item that leaves the blue panel. Panel: upper-left block x 33-420 (y 710-984), full width x 33-1048 (y 984-1165).
const { chromium } = require('playwright'); const path = require('path');
(async () => {
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1080, height: 1350 } });
  await p.goto('file://' + path.join(process.argv[2], 'index.html')); await p.evaluate(() => window.ready);
  await p.evaluate(() => window.renderAt(20.5));
  const r = await p.evaluate(() => [...document.querySelectorAll('#bus li, #sci li, #bus .pt, #sci .pt')].map(e => {
    const range = document.createRange(); range.selectNodeContents(e); const q = range.getBoundingClientRect();
    return { t: e.textContent, x0: Math.round(q.left), x1: Math.round(q.right), y0: Math.round(q.top), y1: Math.round(q.bottom) }; }));
  let bad = 0;
  for (const q of r) {
    const maxX = q.y1 <= 975 ? 452 : 1032, minY = q.y0 < 984 && q.x1 > 404 ? 'STEP' : '';
    const out = q.x1 > maxX || q.y1 > 1157 || q.x0 < 45 || q.y0 < 694 || (q.y0 < 975 && q.y1 > 975 && q.x1 > 452);
    if (out) bad++;
    console.log((out ? 'OUT ' : 'ok  ') + `${q.x0}-${q.x1} x ${q.y0}-${q.y1}  ${q.t}`);
  }
  console.log('outside:', bad); await b.close();
})();
