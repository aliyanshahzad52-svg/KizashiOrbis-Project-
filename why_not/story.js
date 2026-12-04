// OrbisNexa · "Why not?" — scenes timed to the Urdu voice-over (cues.js), captions word-synced (captions.js).
const $ = s => document.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
window.SFX = []; const S = (k, t, g = 1) => window.SFX.push([k, +t.toFixed(3), g]);
const CU = window.CUE;
const I = {
  phone: 'M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1A17 17 0 0 1 3 4c0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.3 0 .7-.2 1z',
  pin: 'M12 2a7 7 0 0 0-7 7c0 5.2 7 13 7 13s7-7.8 7-13a7 7 0 0 0-7-7zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5z',
  wa: 'M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm5.3 14.2c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .2-3.3-.7-2.8-1.1-4.5-3.9-4.7-4.1-.1-.2-1.1-1.5-1.1-2.8 0-1.4.7-2 1-2.3.2-.3.5-.3.7-.3h.5c.2 0 .4 0 .6.5l.8 2c.1.2.1.3 0 .5l-.4.6-.3.4c-.1.1-.3.3-.1.6.1.3.7 1.2 1.6 1.9 1.1 1 2 1.3 2.3 1.4.3.1.4.1.6-.1l.8-1c.2-.3.4-.2.6-.1l1.9.9c.3.1.5.2.5.3.1.2.1.7-.1 1.2z',
};
const svg = k => `<svg viewBox="0 0 24 24"><path d="${I[k]}"/></svg>`;
$$('.ph').forEach(e => e.innerHTML = svg('phone')); $$('.pin').forEach(e => e.innerHTML = svg('pin')); $$('.ic.wa').forEach(e => e.innerHTML = svg('wa'));
const W = t => t.split(' ').map(w => { let c = ''; if (/^_.*_[.,?!:]*$/.test(w)) { c = 'sky'; w = w.replace(/_/g, ''); } return `<span class="w"><span class="${c}">${w}</span></span>`; }).join(' ');
// background: soft checker squares like the reference, in brand navy
{ let s = ''; for (let y = 0; y < 1920; y += 180) for (let x = 0; x < 1080; x += 180) { const k = ((x / 180) * 7 + (y / 180) * 3) % 5;
    s += `<rect x="${x}" y="${y}" width="180" height="180" fill="rgba(255,255,255,${[.0, .018, .03, .012, .024][k]})"/>`; } $('#checks').innerHTML = s; }

// ---------------------------------------------------------------- illustrations (880 x 640 cards)
const B = '#0a4f9e', A = '#1b86d6', K = '#6cc4ff', N = '#0b1a33';
const ILL = [
  // 1 globe + graduation cap: discover new places
  `<g id="il0"><circle cx="440" cy="350" r="210" fill="#dcecfb"/>
    <g class="mer" fill="none" stroke="${A}" stroke-width="3">${[0, 1, 2, 3, 4].map(i => `<ellipse class="m${i}" cx="440" cy="350" rx="${42 * i + 1}" ry="210"/>`).join('')}</g>
    <g fill="none" stroke="${A}" stroke-width="3" opacity=".7">${[-140, -70, 0, 70, 140].map(d => `<ellipse cx="440" cy="${350 + d}" rx="${Math.sqrt(210 * 210 - d * d).toFixed(0)}" ry="${(Math.sqrt(210 * 210 - d * d) * .16).toFixed(0)}"/>`).join('')}</g>
    <circle cx="440" cy="350" r="210" fill="none" stroke="${B}" stroke-width="6"/>
    <g class="gcap"><polygon points="440,96 640,162 440,228 240,162" fill="${N}"/><path d="M330 196 v56 q110 50 220 0 v-56 l-110 36z" fill="#16305c"/>
      <path d="M440 162 L600 190 V270" fill="none" stroke="#f2b632" stroke-width="5"/><circle cx="600" cy="282" r="13" fill="#f2b632"/></g>
    ${[[190, 210], [700, 250], [170, 470], [720, 470]].map(([x, y], i) => `<g transform="translate(${x} ${y})"><g class="pin p${i}"><path d="M0 -44a24 24 0 0 0-24 24c0 18 24 44 24 44s24-26 24-44a24 24 0 0 0-24-24z" fill="${i % 2 ? A : B}"/><circle cy="-20" r="9" fill="#fff"/></g></g>`).join('')}</g>`,
  // 2 journey: path with milestones and a plane
  `<g id="il1"><path id="road" d="M90 560 C 250 560, 230 380, 400 380 S 560 200, 790 140" fill="none" stroke="#c9ddf3" stroke-width="22" stroke-linecap="round"/>
    <path id="roadD" d="M90 560 C 250 560, 230 380, 400 380 S 560 200, 790 140" fill="none" stroke="${A}" stroke-width="6" stroke-dasharray="4 18" stroke-linecap="round"/>
    ${[[90, 560, 'Plan'], [330, 420, 'Apply'], [560, 260, 'Visa'], [790, 140, 'Fly']].map(([x, y, t], i) => `<g class="ms m${i}"><circle cx="${x}" cy="${y}" r="34" fill="#fff" stroke="${i === 3 ? B : A}" stroke-width="8"/><circle cx="${x}" cy="${y}" r="12" fill="${i === 3 ? B : A}"/>
      <text x="${x}" y="${y + (i === 3 ? 74 : 76)}" text-anchor="middle" font-family="P" font-weight="700" font-size="32" fill="${N}">${t}</text></g>`).join('')}
    <g id="plane"><path d="M0 -10 L44 -4 L62 -22 L72 -20 L62 0 L72 20 L62 22 L44 4 L0 10 L-8 2 L-18 12 L-24 10 L-16 0 L-24 -10 L-18 -12 L-8 -2 Z" fill="${B}"/></g></g>`,
  // 3 growth: target hit + rising bars
  `<g id="il2">${[150, 118, 86, 54, 22].map((r, i) => `<circle cx="300" cy="340" r="${r}" fill="${i % 2 ? '#fff' : (i ? A : B)}"/>`).join('')}
    <g id="dart"><path d="M0 0 L-150 -110" stroke="${N}" stroke-width="8" stroke-linecap="round"/><path d="M-150 -110 l-34 -6 l14 26z M-150 -110 l-6 -34 l26 14z" fill="#f2b632"/><circle r="9" fill="${N}"/></g>
    <g id="bars">${[0, 1, 2, 3].map(i => `<rect class="bar" x="${540 + i * 70}" y="${520 - (70 + i * 75)}" width="46" height="${70 + i * 75}" rx="10" fill="${[K, A, A, B][i]}"/>`).join('')}</g>
    <path id="trend" d="M540 400 L610 340 L680 290 L750 200 L800 160" fill="none" stroke="${N}" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>
    <path id="trendA" d="M780 150 l26 6 l-8 24" fill="none" stroke="${N}" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/></g>`,
  // 4 guidance: compass + decision checklist
  `<g id="il3"><circle cx="270" cy="330" r="190" fill="#fff" stroke="${B}" stroke-width="10"/><circle cx="270" cy="330" r="160" fill="#eaf3fd"/>
    ${[0, 90, 180, 270].map(a => `<text x="${270 + 128 * Math.sin(a * Math.PI / 180)}" y="${330 - 128 * Math.cos(a * Math.PI / 180) + 12}" text-anchor="middle" font-family="C" font-weight="900" font-size="38" fill="${a ? A : B}">${'NESW'[a / 90]}</text>`).join('')}
    <g id="needle"><path d="M270 196 L296 330 L270 464 L244 330 Z" fill="#fff"/><path d="M270 196 L296 330 L244 330 Z" fill="${B}"/><path d="M270 464 L296 330 L244 330 Z" fill="${K}"/><circle cx="270" cy="330" r="16" fill="${N}"/></g>
    ${['University', 'Scholarship', 'Visa'].map((t, i) => `<g transform="translate(520 ${190 + i * 120})"><g class="dc d${i}"><rect width="290" height="90" rx="22" fill="#fff" stroke="#c9ddf3" stroke-width="3"/>
      <circle cx="46" cy="45" r="24" fill="${A}"/><path d="M34 45 l9 9 l17 -19" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>
      <text x="86" y="56" font-family="P" font-weight="700" font-size="30" fill="${N}">${t}</text></g></g>`).join('')}</g>`,
];
const LINES = ['study abroad and discover new places and _perspectives?_', 'trust your journey and move forward _confidently?_',
  'pursue opportunities that help you _grow?_', 'get guidance that simplifies every _decision?_'];

$('#scenes').innerHTML = `
<div class="scn" id="s0">
  <div class="abs c lead" id="w0" style="top:560px">${W('The question remains:')}</div>
  <div class="abs c huge" id="w1" style="top:680px">WHY?</div>
</div>
${ILL.map((il, k) => `<div class="scn" id="n${k}">
  <div class="abs card"><svg viewBox="0 0 880 640">${il}</svg></div>
  <div class="abs c wn" style="top:990px">${W('Why not')}</div>
  <div class="abs c wt" style="top:1160px">${W(LINES[k])}</div>
</div>`).join('')}
<div class="scn" id="s5">
  <div class="abs box" id="bq">Maybe the better<br>question is:</div>
  <div class="abs c" id="wt" style="top:760px;font:900 150px/1 C;text-transform:uppercase;letter-spacing:2px">${W('Why _wait?_')}</div>
  <div class="abs c" id="lg" style="top:960px;font:700 58px/1.2 P;color:var(--sky)">${W('Let OrbisNexa guide you.')}</div>
  <div class="abs chips" id="ch" style="top:1080px"><span class="chip">University selection</span><span class="chip">Scholarships</span><span class="chip">Visa preparation</span></div>
  <div class="abs c" id="js" style="top:1260px;font:600 44px/1.3 P">${W('Your study-abroad journey starts here.')}</div>
  <div class="abs c" id="bk" style="top:1380px"><span class="cta">BOOK A FREE CONSULTATION</span></div>
</div>`;

// ---------------------------------------------------------------- timeline
const END = CU.end, DUR = CU.dur;
window.DUR = DUR;
const tl = gsap.timeline({ paused: true });
tl.set({}, {}, DUR);
tl.fromTo('#glow', { scale: .9, opacity: .7 }, { scale: 1.15, opacity: 1, duration: 6, yoyo: true, repeat: 11, ease: 'sine.inOut' }, 0);
tl.fromTo('#checks', { y: 0 }, { y: -180, duration: DUR, ease: 'none' }, 0);
const rise = (sel, t, st = .06, du = .6) => tl.fromTo(`${sel} .w > span`, { yPercent: 110 }, { yPercent: 0, duration: du, stagger: st, ease: 'power4.out' }, t);
const scene = (id, a, b) => { tl.set(id, { visibility: 'visible', opacity: 1, y: 0, filter: 'blur(0px)' }, a);
  tl.to(id, { opacity: 0, y: -40, filter: 'blur(10px)', duration: .4, ease: 'power2.in' }, b - .4); tl.set(id, { visibility: 'hidden' }, b); };
const wipe = t => { tl.fromTo('#wA', { x: 1300 }, { x: -1800, duration: .85, ease: 'power3.inOut' }, t);
  tl.fromTo('#wB', { x: 1300 }, { x: -1800, duration: .85, ease: 'power3.inOut' }, t + .07); S('whoosh', t + .05, .35); };

tl.fromTo('#logo', { opacity: 0, y: -24, scale: .9 }, { opacity: 1, y: 0, scale: 1, duration: .6, ease: 'power3.out' }, .1); S('swoosh_up', .1, .25);
tl.fromTo('#strip', { opacity: 0, y: 160 }, { opacity: 1, y: 0, duration: .7, ease: 'power3.out' }, .5); S('whoosh', .5, .25);
tl.fromTo('#strip .si', { scale: .3 }, { scale: 1, duration: .45, stagger: .08, ease: 'back.out(2.4)' }, .85);

// 0 — "The question remains: WHY?"
scene('#s0', 0, CU.n0);
rise('#w0', .6, .07); S('swoosh_up', .6, .25);
tl.fromTo('#w1', { scale: 2.2, opacity: 0, filter: 'blur(16px)' }, { scale: 1, opacity: 1, filter: 'blur(0px)', duration: .5, ease: 'expo.out' }, CU.why);
S('punch', CU.why, .45); S('sub_drop', CU.why, .35);
tl.to('#w1', { scale: 1.06, duration: 1.6, yoyo: true, repeat: 1, ease: 'sine.inOut' }, CU.why + .6);

// 1-4 — "Why not …"
[0, 1, 2, 3].forEach(k => {
  const a = CU['n' + k], b = k < 3 ? CU['n' + (k + 1)] : CU.bq, id = `#n${k}`;
  wipe(a - .45);
  scene(id, a, b);
  tl.fromTo(`${id} .card`, { opacity: 0, y: 80, scale: .94 }, { opacity: 1, y: 0, scale: 1, duration: .7, ease: 'power3.out' }, a + .05); S('impact_soft', a + .2, .35);
  rise(`${id} .wn`, a + .35, .08, .6); S('swoosh_up', a + .35, .22);
  rise(`${id} .wt`, a + .9, .05, .55);
  const d = b - a;
  if (k === 0) {
    tl.fromTo('#il0 .gcap', { attr: { transform: 'translate(0 -260)' }, opacity: 0 }, { attr: { transform: 'translate(0 0)' }, opacity: 1, duration: .7, ease: 'bounce.out' }, a + .5); S('pop', a + .95, .3);
    $$('#il0 .mer ellipse').forEach((e, i) => tl.fromTo(e, { attr: { rx: 42 * i + 1 } }, { attr: { rx: [1, 43, 85, 127, 169][(i + 2) % 5] }, duration: d, ease: 'none' }, a));
    $$('#il0 .pin').forEach((p, i) => { tl.fromTo(p, { opacity: 0, y: -40 }, { opacity: 1, y: 0, duration: .45, ease: 'back.out(2.4)' }, a + 1.2 + i * .45); S('pop', a + 1.25 + i * .45, .25); });
  } else if (k === 1) {
    const road = $('#road'), L = road.getTotalLength();
    tl.fromTo('#road', { strokeDasharray: L, strokeDashoffset: L }, { strokeDashoffset: 0, duration: 1.4, ease: 'power2.inOut' }, a + .3); S('scan', a + .3, .2);
    $$('#il1 .ms').forEach((m, i) => { tl.fromTo(m, { opacity: 0, scale: .4, transformOrigin: 'center' }, { opacity: 1, scale: 1, duration: .4, ease: 'back.out(2.4)' }, a + .5 + i * .35); S('pop', a + .55 + i * .35, .22); });
    const o = { p: 0 }; tl.to(o, { p: 1, duration: Math.max(2, d - 2.2), ease: 'power1.inOut', onUpdate: () => {
      const q = road.getPointAtLength(o.p * L), q2 = road.getPointAtLength(Math.min(L, o.p * L + 2)); const ang = Math.atan2(q2.y - q.y, q2.x - q.x) * 180 / Math.PI;
      $('#plane').setAttribute('transform', `translate(${q.x} ${q.y - 30}) rotate(${ang})`); } }, a + 1.7); S('whoosh', a + 1.7, .2);
  } else if (k === 2) {
    tl.fromTo('#dart', { x: 330, y: 260, opacity: 0 }, { x: 300, y: 340, opacity: 1, duration: .45, ease: 'power4.in' }, a + .9); S('punch', a + 1.35, .35);
    $$('#il2 .bar').forEach((r, i) => { tl.fromTo(r, { scaleY: 0, transformOrigin: '50% 100%' }, { scaleY: 1, duration: .5, ease: 'back.out(1.6)' }, a + 1.6 + i * .25); S('tick', a + 1.6 + i * .25, .2); });
    const tr = $('#trend'), TL = tr.getTotalLength();
    tl.fromTo('#trend', { strokeDasharray: TL, strokeDashoffset: TL }, { strokeDashoffset: 0, duration: .9, ease: 'power2.out' }, a + 2.7);
    tl.fromTo('#trendA', { opacity: 0 }, { opacity: 1, duration: .2 }, a + 3.5); S('ding', a + 3.5, .25);
    tl.set('#dart', { x: 300, y: 340 }, a + .1);
  } else {
    tl.fromTo('#needle', { rotation: -120, svgOrigin: '270 330' }, { rotation: 18, duration: 1.4, ease: 'elastic.out(1, .35)' }, a + .5); S('scan', a + .5, .2);
    tl.to('#needle', { rotation: 0, svgOrigin: '270 330', duration: 1.2, ease: 'sine.inOut' }, a + 2.0);
    $$('#il3 .dc').forEach((c, i) => { tl.fromTo(c, { opacity: 0, x: 40 }, { opacity: 1, x: 0, duration: .45, ease: 'power3.out' }, a + 1.4 + i * .5); S('pop', a + 1.45 + i * .5, .25); });
  }
});

// 5 — "Maybe the better question is: Why wait? Let OrbisNexa guide you."
wipe(CU.bq - .45);
scene('#s5', CU.bq, END + .05);
tl.fromTo('#bq', { scale: .7, opacity: 0 }, { scale: 1, opacity: 1, duration: .55, ease: 'back.out(1.8)' }, CU.bq + .05); S('impact_soft', CU.bq + .15, .35);
rise('#wt', CU.wait, .1, .55); S('punch', CU.wait + .1, .4); S('sub_drop', CU.wait + .1, .25);
rise('#lg', CU.orbis, .06, .55); S('chime', CU.orbis + .2, .25);
$$('#ch .chip').forEach((c, i) => { const t = CU.chips[i];
  tl.fromTo(c, { opacity: 0, y: 24, scale: .85 }, { opacity: 1, y: 0, scale: 1, duration: .45, ease: 'back.out(2)' }, t); S('pop', t + .05, .25); });
rise('#js', CU.start, .05, .55); S('swoosh_up', CU.start, .22);
tl.fromTo('#bk .cta', { scale: .6, opacity: 0 }, { scale: 1, opacity: 1, duration: .55, ease: 'back.out(2)' }, CU.contact); S('stamp', CU.contact + .15, .35);
tl.to('#bk .cta', { scale: 1.05, duration: .4, yoyo: true, repeat: 3, ease: 'sine.inOut' }, CU.contact + .8);

// ENDING — white card, logo drops into the centre; numbers + office underneath
S('reverse_swell', END - 1.15, .22);
tl.to('#strip', { opacity: 0, y: 60, duration: .4, ease: 'power2.in' }, END - .4);
tl.to('#logo', { opacity: 0, y: -40, duration: .35, ease: 'power2.in' }, END - .35);
tl.to('#white', { y: 0, duration: .6, ease: 'power3.inOut' }, END); S('whoosh', END, .3);
tl.set(['#checks', '#glow', '#scenes'], { visibility: 'hidden' }, END + .6);
tl.fromTo('#elogo', { opacity: 1, y: -1000, rotation: -12, scale: .8 }, { y: 0, rotation: 0, scale: 1, duration: 1.15, ease: 'bounce.out' }, END + .3);
S('impact_soft', END + .8, .45); S('shimmer', END + 1.05, .25);
tl.fromTo('#ecap', { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: .4 }, END + 1.5);
$$('.num').forEach((el, i) => { const t = END + 1.75 + i * .2;
  tl.fromTo(el, { opacity: 0, y: 30, filter: 'blur(8px)' }, { opacity: 1, y: 0, filter: 'blur(0px)', duration: .45, ease: 'power3.out' }, t);
  tl.fromTo($$('.ic', el), { scale: .3 }, { scale: 1, duration: .45, stagger: .07, ease: 'back.out(2.2)' }, t); S('pop', t + .05, .3); });
tl.fromTo('#eaddr', { opacity: 0, y: 24, filter: 'blur(6px)' }, { opacity: 1, y: 0, filter: 'blur(0px)', duration: .45, ease: 'power3.out' }, END + 2.3);
tl.to('#elogo', { y: -10, duration: 3.5, ease: 'sine.inOut' }, END + 1.6);

// ---------------------------------------------------------------- captions (exact script, word-synced; Latin runs kept left-to-right)
const LAT = w => !/[؀-ۿ]/.test(w.replace(/[۔،؟…]/g, ''));
const capHTML = ws => { let out = [], run = [];
  const flush = () => { if (run.length) { out.push(`<bdi dir="ltr">${run.join(' ')}</bdi>`); run = []; } };
  ws.forEach(([w]) => { if (!LAT(w)) { flush(); out.push(`<span>${w}</span>`); return; }
    const m = w.match(/^(.*?)([۔،؟…]*)$/); run.push(`<span>${m[1]}</span>`); if (m[2]) { flush(); out[out.length - 1] += `<i style="font-style:normal">${m[2]}</i>`; } });
  flush(); return out.join(' '); };
$('#caps').innerHTML = window.CAPS.map((c, i) => `<div class="cap" id="cap${i}"${/[؀-ۿ]/.test(c.w.map(x => x[0]).join('')) ? '' : ' style="direction:ltr"'}>${capHTML(c.w)}</div>`).join('');
window.CAPS.forEach((c, i) => {
  const el = $(`#cap${i}`), sp = $$('span', el);
  tl.fromTo(el, { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: .16, ease: 'power2.out' }, c.t0);
  tl.to(el, { opacity: 0, duration: .12, ease: 'power1.in' }, Math.min(c.t1, END - .1) - .12);
  let prev = c.t0 - .01;
  c.w.forEach(([, wt], k) => { const t = Math.max(wt, prev + .02); prev = t;
    if (k > 0) tl.set(sp[k - 1], { color: '#ffffff' }, t); tl.set(sp[k], { color: '#6cc4ff' }, t); });
});

window.renderAt = t => { tl.seek(t, false); return true; };
window.ready = (async () => { await document.fonts.ready;
  await Promise.all(['900 100px C', '700 50px NU', '700 50px P', '600 40px P', '500 30px P'].map(f => document.fonts.load(f, f.includes('NU') ? 'اردو' : 'A')));
  await Promise.all($$('img').map(i => i.decode().catch(() => {}))); tl.seek(0); return true; })();
