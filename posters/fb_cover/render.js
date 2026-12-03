// node render.js out.png [scale]  -> renders index.html at 1640x720 over a local http server (map data is fetched)
const { chromium } = require('playwright'); const http = require('http'), path = require('path'), fs = require('fs');
const ROOT = __dirname, T = { '.html': 'text/html', '.js': 'text/javascript', '.json': 'application/json', '.png': 'image/png', '.svg': 'image/svg+xml', '.woff2': 'font/woff2' };
(async () => { const [out, scale] = process.argv.slice(2);
  const srv = await new Promise(r => { const s = http.createServer((q, res) => { const p = path.join(ROOT, decodeURIComponent(q.url.split('?')[0]));
    if (!p.startsWith(ROOT) || !fs.existsSync(p) || fs.statSync(p).isDirectory()) { res.writeHead(404); return res.end(); }
    res.writeHead(200, { 'Content-Type': T[path.extname(p)] || 'application/octet-stream' }); fs.createReadStream(p).pipe(res); }).listen(0, '127.0.0.1', () => r(s)); });
  const b = await chromium.launch(); const pg = await b.newPage({ viewport: { width: 1640, height: 720 }, deviceScaleFactor: +(scale || 1) });
  pg.on('pageerror', e => console.error('PAGE ERROR', e.message));
  await pg.goto(`http://127.0.0.1:${srv.address().port}/${process.env.PAGE || 'index.html'}`, { timeout: 120000 }); await pg.evaluate(() => window.ready);
  await pg.screenshot({ path: out, clip: { x: 0, y: 0, width: 1640, height: 720 } }); await b.close(); srv.close(); })();
