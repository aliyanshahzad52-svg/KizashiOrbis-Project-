// node render.js <out.mkv> <seconds>   (env FPS, FRAMES=a-b)   |   node render.js <outdir> --stills t1,t2
// Serves this folder over http (the map data is fetched), renders frame by frame to lossless FFV1.
const { chromium } = require('playwright');
const { spawn } = require('child_process');
const http = require('http'), path = require('path'), fs = require('fs');
const ROOT = __dirname;
const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.json': 'application/json', '.png': 'image/png', '.svg': 'image/svg+xml', '.woff2': 'font/woff2' };
const serve = () => new Promise(res => { const s = http.createServer((q, r) => {
  const p = path.join(ROOT, decodeURIComponent(q.url.split('?')[0]));
  if (!p.startsWith(ROOT) || !fs.existsSync(p) || fs.statSync(p).isDirectory()) { r.writeHead(404); return r.end(); }
  r.writeHead(200, { 'Content-Type': TYPES[path.extname(p)] || 'application/octet-stream' }); fs.createReadStream(p).pipe(r); }).listen(0, '127.0.0.1', () => res(s)); });
(async () => {
  const [out, secs, list] = process.argv.slice(2);
  const srv = await serve();
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1080, height: 1920 }, deviceScaleFactor: 1 });
  page.on('pageerror', e => console.error('PAGE ERROR', e.message));
  page.on('console', m => { if (m.type() === 'error') console.error('CONSOLE', m.text()); });
  await page.goto(`http://127.0.0.1:${srv.address().port}/${process.env.PAGE || 'index.html'}`);
  await page.evaluate(() => window.ready);
  if (secs === '--sfx') { fs.writeFileSync(out, JSON.stringify(await page.evaluate(() => window.SFX))); }
  else if (secs === '--stills') { fs.mkdirSync(out, { recursive: true });
    for (const t of list.split(',')) { await page.evaluate(t => window.renderAt(t), +t); await page.screenshot({ path: `${out}/s_${t}.png` }); } }
  else { const fps = +(process.env.FPS || 30);
    const [f0, f1] = (process.env.FRAMES || `0-${Math.round(+secs * fps) - 1}`).split('-').map(Number);
    const ff = spawn('ffmpeg', ['-loglevel', 'error', '-y', '-f', 'image2pipe', '-framerate', String(fps), '-c:v', 'png', '-i', '-', '-c:v', 'ffv1', '-pix_fmt', 'bgr0', out], { stdio: ['pipe', 'inherit', 'inherit'] });
    for (let i = f0; i <= f1; i++) { await page.evaluate(t => window.renderAt(t), i / fps);
      const b = await page.screenshot({ type: 'png' }); if (!ff.stdin.write(b)) await new Promise(r => ff.stdin.once('drain', r));
      if (i % 60 === 0) console.log('frame', i); }
    ff.stdin.end(); await new Promise(r => ff.on('close', r)); console.log('done reel', f1 - f0 + 1); }
  await browser.close(); srv.close();
})();
