// node shot_poster.js <out.png> [#safe] [scale]   — renders poster.html at 1080x1080
const { chromium } = require('playwright'); const path = require('path');
(async () => { const [out, hash = '', sc = '1'] = process.argv.slice(2);
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1080, height: +(process.env.H || 1080) }, deviceScaleFactor: +sc });
  await p.goto('file://' + path.join(__dirname, process.env.PAGE || 'poster.html') + hash); await p.evaluate(() => window.ready);
  // report any element outside the central 3:4 grid-safe zone (x 135-945)
  console.log(await p.evaluate(() => [...document.querySelectorAll('#logo,#h,#sub span,.card,#nums,#cta,#addr,#credit')].map(e => { const r = e.getBoundingClientRect(); return `${e.id || e.className} ${Math.round(r.left)}-${Math.round(r.right)} y${Math.round(r.top)}-${Math.round(r.bottom)}${r.left < 135 || r.right > 945 ? ' OUTSIDE' : ''}`; }).join('\n')));
  await p.screenshot({ path: out }); await b.close(); })();
