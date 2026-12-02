// OrbisNexa · Which country offers the best course? Every animation registers its sound in window.SFX.
const $ = s => document.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
window.SFX = []; const S = (k, t, g = 1) => window.SFX.push([k, +t.toFixed(3), g]);
const PHONE = '<svg viewBox="0 0 24 24"><path d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1A17 17 0 0 1 3 4c0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.3 0 .7-.2 1z"/></svg>';
const PIN = '<svg viewBox="0 0 24 24"><path d="M12 2a7 7 0 0 0-7 7c0 5.2 7 13 7 13s7-7.8 7-13a7 7 0 0 0-7-7zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5z"/></svg>';
const WA = '<svg viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/></svg>';
$$('.ph').forEach(e => e.innerHTML = PHONE); $$('.pin').forEach(e => e.innerHTML = PIN); $$('.wa').forEach(e => e.innerHTML = WA);
let chev = ''; for (let y = -120; y < 2000; y += 150) chev += `<path d="M-40 ${y + 90} L540 ${y} L1120 ${y + 90}" fill="none" stroke="#1a5fe0" stroke-opacity=".07" stroke-width="46"/>`;
$('#echev').innerHTML = chev;

// ---------------------------------------------------------------- content (from the four reference slides)
const C = [
  { id: 'uk', flag: 'gb', name: 'THE UK', geo: '826',
    items: ['Business &amp; <em>Management</em>', 'Law', 'Finance &amp; <em>Accounting</em>', 'Media, Journalism &amp; <em>Arts</em>', 'Data <em>Analytics</em>'],
    why: '<span class="hl">1-year master’s</span> programmes, strong global reputation, <span class="hl">post-study work visa</span>' },
  { id: 'au', flag: 'au', name: 'AUSTRALIA', geo: '036',
    items: ['Computer Science &amp; <em>AI</em>', 'Data Science &amp; <em>IT</em>', 'Engineering <em>(Mechanical,<br>Electrical, Civil)</em>', 'Business &amp; <em>MBA</em>', 'Medicine &amp; <em>Life Sciences</em>'],
    why: '<span class="hl">High student wages</span>, strong healthcare demand, <span class="hl">excellent lifestyle</span>' },
  { id: 'ca', flag: 'ca', name: 'CANADA', geo: '124',
    items: ['IT &amp; <em>Software Development</em>', 'Data <em>Science</em>', 'Engineering', 'Healthcare &amp; <em>Nursing</em>', 'Supply Chain &amp; <em>Logistics</em>'],
    why: 'Affordable education, <span class="hl">PR pathways</span>, excellent <span class="hl">part-time work</span> options.' },
  { id: 'us', flag: 'us', name: 'THE US', geo: '840',
    items: ['Computer Science &amp; <em>AI</em>', 'Data Science &amp; <em>IT</em>', 'Engineering <em>(Mechanical,<br>Electrical, Civil)</em>', 'Business &amp; <em>MBA</em>', 'Medicine &amp; <em>Life Sciences</em>'],
    why: 'Top universities, <span class="hl">cutting-edge research</span>, <span class="hl">highest-paying</span> tech &amp; management roles.' },
];
$('#scenes').innerHTML = `
<div id="s0" class="abs scene">
  <div id="q" class="abs serif"><span class="mask"><span>WHICH COUNTRY</span></span><span class="mask"><span>OFFERS THE BEST</span></span><span class="mask"><span>COURSE?</span></span></div>
  <div id="qrule" class="abs rule"></div>
  <div id="qsub" class="abs mask"><span>Let’s <b>find out!</b></span></div>
</div>
${C.map((c, k) => `<div id="c${k}" class="abs scene">
  <div class="abs badge"><img src="assets/flag_${c.flag}.svg"></div>
  <div class="abs title serif mask"><span>${c.name}</span></div>
  <div class="abs list">${c.items.map(t => `<div class="it"><i></i><span>${t}</span></div>`).join('')}</div>
  <div class="abs rule crule"></div>
  <div class="abs why mask"><span>Why?</span></div>
  <div class="abs body"><span class="bl">${c.why}</span></div>
</div>`).join('')}`;

// ---------------------------------------------------------------- constellation maps (world, then each country)
const ringArea = r => { let a = 0; for (let i = 0, j = r.length - 1; i < r.length; j = i++) a += (r[j][0] + r[i][0]) * (r[j][1] - r[i][1]); return Math.abs(a / 2); };
function network(feature, proj, box, N, minD, gap, seed) {
  const path = d3.geoPath(proj); let s = seed; const rnd = () => (s = (s * 16807) % 2147483647) / 2147483647;
  const pts = [];
  const geoms = feature.type === 'FeatureCollection' ? feature.features.map(f => f.geometry) : [feature.geometry];
  const polys = geoms.flatMap(g => !g ? [] : g.type === 'Polygon' ? [g.coordinates] : g.coordinates);
  polys.forEach(poly => { const ring = poly[0].map(c => proj(c)).filter(Boolean); if (ring.length < 3 || ringArea(ring) < 2500) return;
    let acc = 0; for (let i = 1; i < ring.length; i++) { acc += Math.hypot(ring[i][0] - ring[i - 1][0], ring[i][1] - ring[i - 1][1]);
      if (acc > gap && pts.every(q => Math.hypot(q[0] - ring[i][0], q[1] - ring[i][1]) > minD * .8)) { pts.push(ring[i]); acc = 0; } } });
  let tries = 0;
  while (pts.length < N && tries < 9000) { tries++;
    const x = box[0][0] + rnd() * (box[1][0] - box[0][0]), y = box[0][1] + rnd() * (box[1][1] - box[0][1]);
    const ll = proj.invert([x, y]); if (ll && d3.geoContains(feature, ll) && pts.every(q => Math.hypot(q[0] - x, q[1] - y) > minD)) pts.push([x, y]); }
  const seen = new Set(), E = [];
  pts.forEach((a, i) => pts.map((b, j) => [j, Math.hypot(a[0] - b[0], a[1] - b[1])]).filter(d => d[0] !== i).sort((u, v) => u[1] - v[1]).slice(0, 3)
    .forEach(([j, d]) => { const key = i < j ? i + '-' + j : j + '-' + i; if (!seen.has(key) && d < minD * 3.2) { seen.add(key); E.push([a, pts[j]]); } }));
  return E.map(([a, b]) => `<line class="ed" x1="${a[0].toFixed(1)}" y1="${a[1].toFixed(1)}" x2="${b[0].toFixed(1)}" y2="${b[1].toFixed(1)}" stroke="#b9c6ea" stroke-opacity=".34" stroke-width="1.4"/>`).join('')
    + pts.map((q, i) => `<circle class="nd" cx="${q[0].toFixed(1)}" cy="${q[1].toFixed(1)}" r="${(2.6 + (i * 7 % 5) * 1.2).toFixed(1)}" fill="#c9d3ef" fill-opacity=".5"/>`).join('');
}

let tl;
window.ready = (async () => {
  const topo = await (await fetch('assets/countries-50m.json')).json();
  const all = topojson.feature(topo, topo.objects.countries).features;
  const get = id => all.find(f => f.id === id);
  // contiguous United States only (no Alaska / Hawaii)
  const us = get('840'); const usMain = { type: 'Feature', geometry: { type: 'MultiPolygon', coordinates: us.geometry.coordinates.filter(p => { const c = d3.geoCentroid({ type: 'Polygon', coordinates: p }); return c[0] > -128 && c[1] < 50 && c[1] > 24; }) } };
  const land = { type: 'FeatureCollection', features: all.filter(f => f.id !== '010') };
  const BOX = [[60, 420], [1020, 1660]];
  const projs = [
    [land, d3.geoNaturalEarth1().rotate([-10, 0]).fitExtent([[-60, 620], [1140, 1300]], land), [[0, 620], [1080, 1300]], 230, 40, 40],
    [get('826'), d3.geoMercator().fitExtent(BOX, get('826')), BOX, 150, 58, 46],
    [get('036'), d3.geoMercator().fitExtent(BOX, get('036')), BOX, 170, 56, 46],
    [get('124'), d3.geoConicConformal().parallels([49, 77]).rotate([96, 0]).fitExtent(BOX, get('124')), BOX, 170, 56, 46],
    [usMain, d3.geoAlbers().fitExtent(BOX, usMain), BOX, 170, 56, 46],
  ];
  $('#net').innerHTML = projs.map(([f, p, box, n, md, gap], k) => `<g id="n${k}" opacity="0">${network(f, p, box, n, md, gap, 3 + k * 11)}</g>`).join('');

  await document.fonts.ready;
  await Promise.all(['500 100px B', '600 50px P', '700 50px P', '500 30px P'].map(f => document.fonts.load(f, 'A')));
  await Promise.all($$('img').map(i => i.decode().catch(() => console.error('img fail ' + i.src))));
  // lay out each list (after the fonts are in), then the rule / why / body under it
  C.forEach((_, k) => { const list = $(`#c${k} .list`), bottom = 640 + list.scrollHeight;
    $(`#c${k} .crule`).style.top = `${bottom + 10}px`; $(`#c${k} .why`).style.top = `${bottom + 46}px`; $(`#c${k} .body`).style.top = `${bottom + 140}px`; });

  // ---------------------------------------------------------------- timeline
  const T = [5.6, 14.6, 23.6, 32.6], SC = 9.0, END = 41.6, DUR = END + 6.6;
  window.DUR = DUR;
  tl = gsap.timeline({ paused: true });
  tl.set({}, {}, DUR);
  const rise = (sel, at, st = .1, d = .7) => tl.fromTo(sel, { yPercent: 110 }, { yPercent: 0, duration: d, stagger: st, ease: 'power4.out' }, at);
  const netIn = (k, t) => { tl.set(`#n${k}`, { opacity: 1 }, t);
    tl.fromTo(`#n${k} .ed`, { opacity: 0 }, { opacity: 1, duration: 1.4, stagger: { each: .003, from: 'random' } }, t);
    tl.fromTo(`#n${k} .nd`, { opacity: 0, scale: 0, transformOrigin: '50% 50%' }, { opacity: 1, scale: 1, duration: .45, stagger: { each: .004, from: 'random' }, ease: 'back.out(2)' }, t + .1);
    tl.fromTo(`#n${k}`, { scale: 1.06, transformOrigin: '540px 1000px' }, { scale: 1, duration: SC, ease: 'none' }, t); };
  const netOut = (k, t) => tl.to(`#n${k}`, { opacity: 0, duration: .5, ease: 'power2.in' }, t);

  // brand furniture: logo top-left from the first frame, contact strip slides up and stays
  tl.fromTo('#logo', { opacity: 0, y: -24, scale: .9 }, { opacity: 1, y: 0, scale: 1, duration: .6, ease: 'power3.out' }, .1); S('swoosh_up', .1, .35);
  tl.fromTo('#strip', { opacity: 0, y: 160 }, { opacity: 1, y: 0, duration: .7, ease: 'power3.out' }, .5); S('whoosh', .5, .35); S('click', .95, .3);
  tl.fromTo('#strip .si', { scale: .3 }, { scale: 1, duration: .45, stagger: .08, ease: 'back.out(2.4)' }, .85);
  tl.to('#strip', { boxShadow: '0 0 0 6px rgba(111,176,255,.25), 0 16px 40px rgba(0,0,0,.4)', duration: .4, yoyo: true, repeat: 1 }, 1.3);

  // 0 — the question
  tl.set('#s0', { visibility: 'visible' }, 0);
  netIn(0, .2); S('rise', .2, .3); S('sub_drop', .3, .35);
  $$('#q .mask > span').forEach((e, i) => { const t = .7 + i * .45; tl.fromTo(e, { yPercent: 110 }, { yPercent: 0, duration: .75, ease: 'power4.out' }, t); S('swoosh_up', t, .4); S('click', t + .05, .25); });
  tl.fromTo('#qrule', { scaleX: 0 }, { scaleX: 1, duration: .8, ease: 'power3.inOut' }, 2.2); S('scan', 2.2, .3);
  rise('#qsub > span', 2.7, 0, .7); S('chime', 2.8, .35);
  tl.to('#qsub b', { color: '#ffffff', textShadow: '0 0 24px rgba(111,176,255,.9)', duration: .4, yoyo: true, repeat: 1 }, 3.8);
  tl.to('#s0', { opacity: 0, y: -40, filter: 'blur(10px)', duration: .45, ease: 'power2.in' }, T[0] - .5);
  netOut(0, T[0] - .5);

  // 1-4 — the four countries
  C.forEach((c, k) => {
    const t = T[k], id = `#c${k}`, fb = `#fb${k + 1}`;
    tl.fromTo(fb, { opacity: 0, scale: 1.12 }, { opacity: 1, scale: 1.0, duration: SC + .6, ease: 'none' }, t - .4);
    tl.to(fb, { opacity: 0, duration: .5 }, t + SC - .5);
    netIn(k + 1, t + .1); netOut(k + 1, t + SC - .5);
    tl.set(id, { visibility: 'visible', opacity: 1, y: 0, filter: 'blur(0px)' }, t);
    tl.fromTo(`${id} .badge`, { scale: 0, rotation: -90 }, { scale: 1, rotation: 0, duration: .6, ease: 'back.out(1.9)' }, t + .15);
    S('whoosh', t - .1, .45); S('pop', t + .25, .55);
    tl.fromTo(`${id} .title > span`, { yPercent: 110, letterSpacing: '18px' }, { yPercent: 0, letterSpacing: '2px', duration: .85, ease: 'power4.out' }, t + .35);
    S('impact_soft', t + .45, .6); S('sub_drop', t + .45, .35);
    $$(`${id} .it`).forEach((e, i) => { const ti = t + 1.35 + i * .42;
      tl.fromTo(e, { opacity: 0, x: -60 }, { opacity: 1, x: 0, duration: .5, ease: 'power3.out' }, ti);
      tl.fromTo($('i', e), { scale: 0 }, { scale: 1, duration: .4, ease: 'back.out(3)' }, ti + .05);
      S('tick', ti, .45); S('click', ti + .05, .25); });
    tl.fromTo(`${id} .crule`, { scaleX: 0 }, { scaleX: 1, duration: .7, ease: 'power3.inOut' }, t + 3.7); S('scan', t + 3.7, .25);
    rise(`${id} .why > span`, t + 4.0, 0, .6); S('swoosh_up', t + 4.0, .35);
    tl.fromTo(`${id} .bl`, { opacity: 0, y: 26, filter: 'blur(8px)' }, { opacity: 1, y: 0, filter: 'blur(0px)', duration: .6, ease: 'power3.out' }, t + 4.35);
    $$(`${id} .hl`).forEach((h, i) => { const th = t + 5.0 + i * .45;
      tl.fromTo(h, { backgroundColor: 'rgba(26,95,224,0)', boxShadow: '0 0 0 rgba(26,95,224,0)' },
        { backgroundColor: '#1a5fe0', boxShadow: '0 8px 22px rgba(26,95,224,.45)', duration: .45, ease: 'power2.out' }, th); S('ding', th, .3); });
    tl.to(`${id} .badge`, { scale: 1.06, duration: .5, yoyo: true, repeat: 1, ease: 'sine.inOut' }, t + 6.6);
    tl.to(id, { opacity: 0, y: -40, filter: 'blur(10px)', duration: .45, ease: 'power2.in' }, t + SC - .5);
    tl.set(id, { visibility: 'hidden' }, t + SC);
  });

  // ENDING — white card; the corner logo bows out, the logo drops in from the top to the centre; contacts below
  S('reverse_swell', END - 1.15, .35);
  tl.to(['#strip'], { opacity: 0, y: 60, duration: .4, ease: 'power2.in' }, END - .4);
  tl.to('#logo', { opacity: 0, y: -40, duration: .35, ease: 'power2.in' }, END - .35);
  tl.set('#end', { visibility: 'visible' }, END);
  tl.fromTo('#end', { opacity: 0 }, { opacity: 1, duration: .45 }, END); S('whoosh', END, .45);
  tl.fromTo('#elogo', { opacity: 1, y: -980, rotation: -12, scale: .8 }, { y: 0, rotation: 0, scale: 1, duration: 1.15, ease: 'bounce.out' }, END + .25);
  S('swoosh_up', END + .25, .45); S('impact_soft', END + .75, .7); S('sub_drop', END + .75, .5); S('shimmer', END + 1.0, .4);
  tl.fromTo('#ecap', { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: .4 }, END + 1.5); S('chime', END + 1.5, .4);
  tl.fromTo('.num', { opacity: 0, y: 30, filter: 'blur(8px)' }, { opacity: 1, y: 0, filter: 'blur(0px)', duration: .45, stagger: .16, ease: 'power3.out' }, END + 1.7);
  tl.fromTo('.num .ic', { scale: .3 }, { scale: 1, duration: .45, stagger: .07, ease: 'back.out(2.2)' }, END + 1.7); S('pop', END + 1.75, .55); S('pop', END + 1.91, .5);
  tl.fromTo('#eaddr', { opacity: 0, y: 24, filter: 'blur(6px)' }, { opacity: 1, y: 0, filter: 'blur(0px)', duration: .45, ease: 'power3.out' }, END + 2.2);
  tl.fromTo('#eaddr .ic', { scale: .3 }, { scale: 1, duration: .45, ease: 'back.out(2.2)' }, END + 2.2); S('pop', END + 2.25, .5);
  tl.to('#elogo', { y: -10, duration: 3.5, ease: 'sine.inOut' }, END + 1.6);
  tl.seek(0);
  return true;
})();
window.renderAt = t => {
  tl.seek(t, false);
  $$('.nd').forEach((c, i) => c.setAttribute('fill-opacity', (0.4 + 0.2 * Math.sin(t * 1.6 + i * 1.7)).toFixed(3)));   // twinkle
  return true;
};
