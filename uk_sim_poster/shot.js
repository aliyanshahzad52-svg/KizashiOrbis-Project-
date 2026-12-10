// node shot.js out.png [dsf]
const { chromium } = require('playwright'); const path = require('path');
(async () => { const [out, sc = '1'] = process.argv.slice(2);
  const b = await chromium.launch({args:['--allow-file-access-from-files']}); const p = await b.newPage({ viewport: { width: 1080, height: 1350 }, deviceScaleFactor: +sc });
  p.on('pageerror', e => console.log('ERR', e.message));
  await p.goto('file://' + path.join(__dirname, 'poster.html')); await p.evaluate(() => window.ready); await p.waitForTimeout(300);
  await p.screenshot({ path: out }); await b.close(); })();
