// Builds the OrbisNexa attestation guide PDF.
// usage: node build.js <outdir> [toc.json]
const fs = require('fs'), path = require('path');
const { chromium } = require('playwright');
const D = __dirname, OUT = path.resolve(process.argv[2] || 'build');
const TOC = process.argv[3] ? JSON.parse(fs.readFileSync(process.argv[3], 'utf8')) : {};
fs.mkdirSync(OUT, { recursive: true });
const icons = fs.readFileSync(path.join(D, 'icons.html'), 'utf8');
const logo = 'data:image/png;base64,' + fs.readFileSync(path.join(D, 'assets/logo_sm.png')).toString('base64');

function prep(name) {
  const f = path.join(D, '_' + name);
  fs.writeFileSync(f, fs.readFileSync(path.join(D, name), 'utf8').replace('<!--ICONS-->', icons));
  return f;
}
const header = `<div style="width:100%;margin:0 18mm;padding:0 0 2.2mm;display:flex;align-items:center;justify-content:space-between;border-bottom:0.6pt solid #d9e3f0;font-family:Inter,Arial,sans-serif;font-size:7pt;color:#56637a;-webkit-print-color-adjust:exact">
  <div style="display:flex;align-items:center;gap:6px"><img src="${logo}" style="height:8.5mm"><span style="font-weight:600;color:#0b1f45;letter-spacing:.04em">OrbisNexa Consultancy</span></div>
  <div style="letter-spacing:.06em">Student Document Attestation, Apostille &amp; Translation Guide · 2026</div></div>`;
const footer = `<div style="width:100%;margin:0 18mm;padding-top:2.2mm;display:flex;align-items:center;justify-content:space-between;border-top:0.6pt solid #d9e3f0;font-family:Inter,Arial,sans-serif;font-size:6.6pt;color:#56637a;-webkit-print-color-adjust:exact">
  <div>Iqbal, 8 Allama, Raza Block Town, Lahore &nbsp;·&nbsp; +92 370 0035896 &nbsp;·&nbsp; +92 312 4222204</div>
  <div style="font-weight:600;color:#0b1f45">Page <span class="pageNumber"></span> of <span class="totalPages"></span></div></div>`;

(async () => {
  const b = await chromium.launch({ args: ['--allow-file-access-from-files'] });
  const p = await b.newPage();
  const go = async f => { await p.goto('file://' + f, { waitUntil: 'networkidle' }); await p.evaluate(() => document.fonts.ready); };

  await go(prep('cover.html'));
  await p.pdf({ path: path.join(OUT, 'cover.pdf'), width: '210mm', height: '297mm', printBackground: true, margin: { top: 0, right: 0, bottom: 0, left: 0 } });
  await go(prep('back.html'));
  await p.pdf({ path: path.join(OUT, 'back.pdf'), width: '210mm', height: '297mm', printBackground: true, margin: { top: 0, right: 0, bottom: 0, left: 0 } });

  await go(prep('report.html'));
  await p.evaluate(t => document.querySelectorAll('.pg[data-s]').forEach(e => e.textContent = t[e.dataset.s] || '00'), TOC);
  await p.pdf({ path: path.join(OUT, 'body.pdf'), format: 'A4', printBackground: true, displayHeaderFooter: true,
    headerTemplate: header, footerTemplate: footer, margin: { top: '24mm', bottom: '19mm', left: '18mm', right: '18mm' } });
  await b.close();
  for (const n of ['cover.html', 'back.html', 'report.html']) fs.unlinkSync(path.join(D, '_' + n));
  console.log('ok', OUT);
})();
