// node check_fit.js — reports any text line wider than its panel / any element outside 1080 width
const { chromium } = require('playwright'); const path = require('path');
(async () => { const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1080, height: 1350 } });
  await p.goto('file://' + path.join(__dirname, 'index.html')); await p.evaluate(() => window.ready); await p.evaluate(() => window.renderAt(18));
  console.log(await p.evaluate(() => { const out = [];
    document.querySelectorAll('.pn').forEach(pn => { const r = pn.getBoundingClientRect(); const pad = pn.id === "req" ? 22 : 26;
      pn.querySelectorAll('li, .pt').forEach(e => { const rg = document.createRange(); rg.selectNodeContents(e); const q = rg.getBoundingClientRect();
        out.push(`${(q.right > r.right - pad || q.bottom > r.bottom - 10) ? 'OVER ' : 'ok   '} ${pn.id} ${Math.round(r.right - q.right)}px spare  bottom ${Math.round(r.bottom - q.bottom)} | ${e.textContent.trim().slice(0, 50)}`); }); });
    ['#h1', '#h2', '#badge', '#close .t', '#close .c'].forEach(s => { const e = document.querySelector(s); const rg = document.createRange(); rg.selectNodeContents(e); const q = rg.getBoundingClientRect(); out.push(`${s} x ${Math.round(q.left)}-${Math.round(q.right)}`); });
    return out.join('\n'); })); await b.close(); })();
