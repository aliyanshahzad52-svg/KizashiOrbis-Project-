// OrbisNexa · Study in France (September intake 2027). Every animation registers its sound in window.SFX.
const $ = s => document.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
window.SFX = []; const S = (k, t, g = 1) => window.SFX.push([k, +t.toFixed(3), g]);

const I = {
  cap: 'M12 3 1 9l11 6 9-4.9V17h2V9L12 3zm-6.8 9.6v3.9L12 20l6.8-3.5v-3.9L12 16.3l-6.8-3.7z',
  cert: 'M4 3h16a1 1 0 0 1 1 1v11a1 1 0 0 1-1 1h-5.3l.3 6-3-2-3 2 .3-6H4a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1zm3 4v2h10V7zm0 4v2h6v-2z',
  up: 'M3 17.6 9.3 11.3l4 4L19.6 9H16V7h7v7h-2v-3.6l-7.7 7.7-4-4L4.4 19z',
  cam: 'M9 3h6l1.8 2H20a2 2 0 0 1 2 2v11a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2h3.2zm3 4.5a5 5 0 1 0 0 10 5 5 0 0 0 0-10zm0 2a3 3 0 1 1 0 6 3 3 0 0 1 0-6z',
  brief: 'M10 3h4a2 2 0 0 1 2 2v1h3a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h3V5a2 2 0 0 1 2-2zm0 3h4V5h-4z',
  heart: 'M12 21s-7.5-4.6-9.6-9.2C.9 8.4 3 5 6.4 5c2 0 3.4 1.1 4.1 2.4h3C14.2 6.1 15.6 5 17.6 5 21 5 23.1 8.4 21.6 11.8 19.5 16.4 12 21 12 21z',
  doc: 'M6 2h9l5 5v15H6zm8 1v5h5M8.5 12h7v1.6h-7zm0 3.4h7V17h-7z',
  check: 'M9 16.2 4.8 12l-1.4 1.4L9 19 21 7l-1.4-1.4z',
  phone: 'M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1A17 17 0 0 1 3 4c0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.3 0 .7-.2 1z',
  pin: 'M12 2a7 7 0 0 0-7 7c0 5.2 7 13 7 13s7-7.8 7-13a7 7 0 0 0-7-7zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5z',
};
const svg = k => `<svg viewBox="0 0 24 24"><path d="${I[k]}"/></svg>`;
// ring of 12 stars — the European / Schengen emblem
const stars = () => `<svg viewBox="0 0 24 24">${Array.from({ length: 12 }, (_, i) => { const a = i / 12 * Math.PI * 2;
  const x = 12 + 8 * Math.sin(a), y = 12 - 8 * Math.cos(a);
  const p = Array.from({ length: 10 }, (_, k) => { const r = k % 2 ? .75 : 1.75, b = k / 10 * Math.PI * 2; return `${(x + r * Math.sin(b)).toFixed(2)},${(y - r * Math.cos(b)).toFixed(2)}`; }).join(' ');
  return `<polygon points="${p}"/>`; }).join('')}</svg>`;
$$('#enum .ic').forEach(e => e.innerHTML = svg('phone')); $('#eaddr .ic').innerHTML = svg('pin');

// ---------------------------------------------------------------- Eiffel Tower (line art, left half mirrored)
const HALF = [
  ['M200 0 V72', 0], ['M196 72 L187 188', 0], ['M168 190 H200', 0], ['M171 203 H200', 0],
  ['M185 203 C179 300 166 400 148 478', 0],
  ['M186 222 L200 262 M180 262 L200 302 M176 302 L200 344 M170 344 L200 388 M164 388 L200 432 M157 432 L200 476', 1],
  ['M128 478 H200', 0], ['M133 497 H200', 0],
  ['M148 497 L109 650', 0], ['M178 497 L160 650', 0],
  ['M148 497 L169 573 L128 573 L160 650 M178 497 L128 573', 1],
  ['M66 650 H200', 0], ['M71 682 H200', 0], ['M76 694 H200', 0],
  ['M86 694 C70 800 45 900 8 1000', 0], ['M150 694 C150 740 140 860 112 1000', 0],
  ['M116 975 C138 872 168 822 200 812', 0],
  ['M86 694 L146 790 M150 694 L70 812 M70 812 L132 892 M146 790 L46 912 M46 912 L118 960', 1],
];
$('#tower').innerHTML = ['', 'translate(400,0) scale(-1,1)'].map(tr => `<g transform="${tr}">${HALF.map(([d, th]) => `<path class="${th ? 'thin' : ''}" pathLength="1" d="${d}"/>`).join('')}</g>`).join('');
// Paris rooftops along the bottom
{
  let d = 'M0 360 V210', x = 0, k = 0;
  const r = n => { const s = Math.sin(n * 12.9898) * 43758.5453; return s - Math.floor(s); };
  while (x < 1080) { const w = 90 + r(k) * 90, h = 120 + r(k + 1) * 90, roof = 26 + r(k + 2) * 20;
    d += ` V${360 - h} L${x + 14} ${360 - h - roof} H${x + w - 14} L${x + w} ${360 - h}`;
    if (r(k + 3) > .45) d += ` M${x + w * .35} ${360 - h - roof} v-22 h14 v22 M${x + w} ${360 - h}`;
    x += w; k += 4; }
  d += ' V360 Z';
  $('#roofs').innerHTML = `<defs><linearGradient id="rg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0d2a58"/><stop offset="1" stop-color="#081631"/></linearGradient></defs>
    <path d="${d}" fill="url(#rg)" stroke="rgba(143,208,255,.35)" stroke-width="2"/>
`;
}

// ---------------------------------------------------------------- scenes
const W = t => t.split(' ').map(w => { let cls = ''; if (/^_.*_[.,?!]*$/.test(w)) { cls = 'sky'; w = w.replace(/_/g, ''); }
  return `<span class="w"><span class="${cls}">${w}</span></span>`; }).join(' ');
const CARDS = [
  [stars(), 'Schengen Country', 'Explore 29 Schengen countries'],
  [svg('heart'), 'Student Friendly', 'Welcoming, diverse student cities'],
  [svg('cert'), 'Pakistani Degrees', 'Recognised for admission'],
  [svg('up'), 'High Earning Potential', 'Strong economy, global employers'],
  [svg('cam'), 'Top Tourist Destination', "World's most visited country"],
  [svg('brief'), 'Part-Time Work', 'Up to 964 hrs/year (~20 hrs/week)'],
];
$('#scenes').innerHTML = `
<div class="scn" id="s1">
  <div class="abs stack" style="top:620px">
    <div><span>Is France</span></div><div><span>a Good</span></div><div><span class="sky">Study Abroad</span></div><div><span>Destination?</span></div>
  </div>
</div>
<div class="scn" id="s2">
  <div class="abs c" id="yes">YES!</div>
  <div class="abs" id="yesline"><i style="background:var(--fb)"></i><i style="background:#fff"></i><i style="background:var(--fr)"></i></div>
</div>
<div class="scn" id="s3">
  <div class="abs c eyebrow" id="ttl1">STUDY IN</div>
  <div class="abs c" id="fr">${[...'FRANCE'].map(ch => `<span>${ch}</span>`).join('')}</div>
  <div class="abs flag" id="tflag"><i></i><i></i><i></i></div>
  <div class="abs" id="intake">SEPTEMBER INTAKE 2027</div>
  <div class="abs c" id="levels">Bachelor's &nbsp;·&nbsp; Master's</div>
</div>
<div class="scn" id="s4">
  <div class="abs c eyebrow" style="top:250px" id="wy0">STUDY IN FRANCE</div>
  <div class="abs c h2" style="top:315px" id="wy1">${W('Why _France?_')}</div>
  ${CARDS.map(([ic, t, s], i) => `<div class="card" id="cd${i}" style="left:${i % 2 ? 570 : 60}px;top:${490 + Math.floor(i / 2) * 350}px"><div class="ico">${ic}</div><b>${t}</b><small>${s}</small></div>`).join('')}
</div>
<div class="scn" id="s5">
  <div class="abs c eyebrow" style="top:250px" id="lg0">ENGLISH REQUIREMENT</div>
  <div class="abs c h2" style="top:315px" id="lg1">${W('Language _Test_')}</div>
  <div class="tile" id="t0" style="left:80px"><div class="lv">BACHELOR'S</div><div class="ie">IELTS</div><div class="sc" id="sc0">6.0</div><div class="bd">overall band</div></div>
  <div class="tile" id="t1" style="left:560px"><div class="lv">MASTER'S</div><div class="ie">IELTS</div><div class="sc" id="sc1">6.5</div><div class="bd">overall band</div></div>
  <div class="abs c" id="or"><span>OR</span></div>
  <div class="abs" id="epl"><div class="ico">${svg('doc')}</div><b>English Proficiency Letter</b></div>
  <div class="abs c note" id="lgn" style="top:1500px">Accepted requirements vary by university and programme.</div>
</div>
<div class="scn" id="s6">
  <div class="abs c eyebrow" style="top:250px" id="tf0">PUBLIC UNIVERSITIES</div>
  <div class="abs c h2" style="top:315px" id="tf1">${W('Tuition _Fee_')}</div>
  <div class="fee" id="f0" style="top:560px"><div class="lv">Bachelor's<small>per year · approx.</small></div><div class="am">€<span id="a0">2,900</span></div></div>
  <div class="fee" id="f1" style="top:850px"><div class="lv">Master's<small>per year · approx.</small></div><div class="am">€<span id="a1">3,950</span></div></div>
  <div class="abs c" id="tfx" style="top:1170px;font:800 54px/1.1 BC;letter-spacing:3px;color:var(--sky)">AFFORDABLE, WORLD-CLASS EDUCATION</div>
  <div class="abs c note" id="tfn" style="top:1290px;padding:0 110px">Non-EU rates at French public universities (2026-27). Fees vary by institution and programme; 2027-28 rates are set each year.</div>
</div>
<div class="scn" id="s7">
  <div class="abs c eyebrow" style="top:250px" id="el0">WHO CAN APPLY</div>
  <div class="abs c h2" style="top:315px" id="el1">${W('Eligibility _Criteria_')}</div>
  <div class="abs" style="top:600px;left:0;width:1080px">
    <div class="chk" id="e0"><i>${svg('check')}</i><span>Minimum 50% Marks</span></div>
    <div class="chk" id="e1"><i>${svg('check')}</i><span>2+2 Degrees Accepted</span></div>
    <div class="chk" id="e2"><i>${svg('cap')}</i><span>Bachelor's Degree</span></div>
    <div class="chk" id="e3"><i>${svg('cap')}</i><span>Master's Degree</span></div>
  </div>
</div>
<div class="scn" id="s8">
  <div class="abs c" id="cta" style="top:560px">
    <div><span style="font:800 60px/1.2 BC;letter-spacing:12px;color:var(--sky)">SEPTEMBER 2027 INTAKE</span></div>
    <div><span style="font:900 260px/.95 BC">APPLY</span></div>
    <div><span style="font:900 260px/.95 BC;color:var(--sky)">NOW</span></div>
    <div><span style="font:600 46px/1.6 P;color:var(--mute)">with OrbisNexa Consultancy</span></div>
  </div>
</div>`;

// ---------------------------------------------------------------- timeline
const DUR = 54.0, TE = 47.6;
window.DUR = DUR;
const tl = gsap.timeline({ paused: true });
tl.set({}, {}, DUR);
tl.fromTo('#grid', { backgroundPosition: '0px 0px' }, { backgroundPosition: '0px -240px', duration: DUR, ease: 'none' }, 0);
tl.fromTo('#glow', { scale: .9, opacity: .7 }, { scale: 1.15, opacity: 1, duration: 5, yoyo: true, repeat: 11, ease: 'sine.inOut' }, 0);
const scene = (id, a, b) => { tl.set(id, { visibility: 'visible', opacity: 1, scale: 1, filter: 'blur(0px)' }, a);
  tl.to(id, { opacity: 0, scale: .97, filter: 'blur(10px)', duration: .35, ease: 'power2.in' }, b - .35); tl.set(id, { visibility: 'hidden' }, b); };
const rise = (sel, t, st = .06, du = .55) => tl.fromTo(`${sel} .w > span`, { yPercent: 110 }, { yPercent: 0, duration: du, stagger: st, ease: 'power4.out' }, t);
const head = (e, h, t) => { tl.fromTo(e, { opacity: 0, letterSpacing: '34px' }, { opacity: 1, letterSpacing: '14px', duration: .55, ease: 'power3.out' }, t);
  rise(h, t + .15, .08, .6); S('whoosh', t, .45); S('impact_soft', t + .3, .55); };
const wipe = t => { tl.fromTo('#wA', { x: 1300 }, { x: -1800, duration: .85, ease: 'power3.inOut' }, t);
  tl.fromTo('#wB', { x: 1300 }, { x: -1800, duration: .85, ease: 'power3.inOut' }, t + .07); S('whoosh', t + .05, .55); };

// tower draws in, then breathes; dims behind the information scenes
tl.fromTo('#tower path', { strokeDasharray: 1, strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 2.6, stagger: .035, ease: 'power2.inOut' }, .15);
S('rise', .2, .35); S('shimmer', 2.6, .4);
tl.fromTo('#tower', { opacity: 0, y: 40 }, { opacity: .95, y: 0, duration: 1.2, ease: 'power2.out' }, .1);
tl.fromTo('#roofs', { y: 360 }, { y: 0, duration: 1.1, ease: 'power3.out' }, .3);
tl.to('#tower', { y: -30, duration: 7, ease: 'sine.inOut' }, 1.3);
tl.to('#tower', { opacity: .18, x: 120, scale: 1.05, duration: .8, ease: 'power2.inOut' }, 11.9);
tl.to('#tower', { y: -80, duration: 34, ease: 'none' }, 12.7);
tl.to('#roofs', { opacity: .35, duration: .8 }, 11.9);

// 1 — the question
scene('#s1', 0, 4.75);
$$('#s1 .stack div span').forEach((e, i) => { const t = .55 + i * .55;
  tl.fromTo(e, { yPercent: 105 }, { yPercent: 0, duration: .5, ease: 'power4.out' }, t); S('swoosh_up', t, .4); });
tl.to('#s1 .stack', { x: 10, duration: 2.4, ease: 'none' }, 2.4);
// 2 — YES!
scene('#s2', 4.8, 7.15);
tl.fromTo('#yes', { scale: 2.2, opacity: 0, filter: 'blur(18px)' }, { scale: 1, opacity: 1, filter: 'blur(0px)', duration: .45, ease: 'expo.out' }, 4.82);
S('punch', 4.85, .8); S('impact_soft', 4.9, .8);
tl.fromTo('#yes', { backgroundPosition: '100% 0' }, { backgroundPosition: '0% 0', duration: 1.4, ease: 'power2.inOut' }, 5.3); S('sparkle', 5.4, .5);
tl.to('#yesline', { scaleX: 1, duration: .5, ease: 'power3.out' }, 5.4);
tl.to('#yes', { scale: 1.06, duration: 1.6, ease: 'sine.out' }, 5.3);
// 3 — study in France, September intake 2027
wipe(6.75);
scene('#s3', 7.2, 11.95);
tl.set('#badge', { opacity: 1 }, 7.2);
tl.fromTo('#ttl1', { opacity: 0, letterSpacing: '40px' }, { opacity: 1, letterSpacing: '14px', duration: .6, ease: 'power3.out' }, 7.3); S('swoosh_up', 7.3, .4);
tl.fromTo('#fr span', { yPercent: 120, opacity: 0 }, { yPercent: 0, opacity: 1, duration: .55, stagger: .07, ease: 'back.out(1.6)' }, 7.55);
for (let i = 0; i < 6; i++) S('tick', 7.6 + i * .07, .35); S('impact_soft', 8.0, .75);
tl.fromTo('#tflag', { scale: 0, rotation: -20 }, { scale: 1, rotation: 0, duration: .5, ease: 'back.out(2.2)' }, 8.4); S('pop', 8.45, .6);
tl.fromTo('#intake', { scaleX: 0, opacity: 0 }, { scaleX: 1, opacity: 1, duration: .55, ease: 'power3.out' }, 8.9); S('stamp', 9.15, .6);
tl.fromTo('#levels', { opacity: 0, y: 26 }, { opacity: 1, y: 0, duration: .5, ease: 'power3.out' }, 9.7); S('ding', 9.75, .4);
tl.to('#intake', { scale: 1.04, duration: .35, yoyo: true, repeat: 1, ease: 'sine.inOut' }, 10.6);
// 4 — why France
wipe(11.55);
scene('#s4', 12.0, 25.95);
head('#wy0', '#wy1', 12.1);
CARDS.forEach((_, i) => { const t = 13.2 + i * 1.85;
  tl.fromTo(`#cd${i}`, { opacity: 0, y: 70, scale: .9 }, { opacity: 1, y: 0, scale: 1, duration: .55, ease: 'back.out(1.6)' }, t);
  tl.fromTo(`#cd${i} .ico`, { scale: .3, rotation: -25 }, { scale: 1, rotation: 0, duration: .5, ease: 'back.out(2.4)' }, t + .1);
  tl.to(`#cd${i}`, { boxShadow: '0 24px 70px rgba(92,188,255,.45)', borderColor: 'rgba(92,188,255,.9)', duration: .3, yoyo: true, repeat: 1 }, t + .45);
  S('whoosh', t, .3); S('pop', t + .12, .55); });
tl.to('#s4 .card', { y: -8, duration: .6, yoyo: true, repeat: 1, stagger: .08, ease: 'sine.inOut' }, 24.4);
// 5 — language requirement
wipe(25.55);
scene('#s5', 26.0, 33.0);
head('#lg0', '#lg1', 26.1);
[['#t0', '#sc0', 27.3, 6.0], ['#t1', '#sc1', 28.1, 6.5]].forEach(([tile, sc, t, v]) => {
  tl.fromTo(tile, { opacity: 0, y: 90, rotationX: 40 }, { opacity: 1, y: 0, rotationX: 0, duration: .6, ease: 'power3.out' }, t); S('page', t, .5);
  const o = { v: 0 }; tl.to(o, { v, duration: .9, ease: 'power2.out', onUpdate: () => { $(sc).textContent = o.v.toFixed(1); } }, t + .3);
  for (let j = 1; j <= 6; j++) S('tick', t + .3 + j * .13, .28); S('ding', t + 1.2, .45); });
tl.fromTo('#or span', { scale: 0 }, { scale: 1, duration: .45, ease: 'back.out(2.6)' }, 29.8); S('pop', 29.85, .55);
tl.fromTo('#epl', { opacity: 0, x: -120 }, { opacity: 1, x: 0, duration: .6, ease: 'power3.out' }, 30.3); S('swoosh_up', 30.3, .45);
tl.fromTo('#epl .ico', { scale: .2 }, { scale: 1, duration: .5, ease: 'back.out(2.4)' }, 30.5); S('stamp', 30.6, .45);
tl.fromTo('#lgn', { opacity: 0 }, { opacity: 1, duration: .5 }, 31.2);
// 6 — tuition fee
wipe(32.6);
scene('#s6', 33.05, 38.9);
head('#tf0', '#tf1', 33.15);
[['#f0', '#a0', 34.3, 2900], ['#f1', '#a1', 35.1, 3950]].forEach(([f, a, t, v]) => {
  tl.fromTo(f, { opacity: 0, x: 140 }, { opacity: 1, x: 0, duration: .55, ease: 'power3.out' }, t); S('whoosh', t, .35);
  const o = { v: 0 }; tl.to(o, { v, duration: 1.0, ease: 'power2.out', onUpdate: () => { $(a).textContent = Math.round(o.v / 10) * 10 >= 1000 ? (Math.round(o.v / 10) * 10).toLocaleString('en-US') : Math.round(o.v / 10) * 10; } }, t + .2);
  for (let j = 1; j <= 7; j++) S('coin', t + .2 + j * .13, .22); S('chaching', t + 1.2, .45); });
tl.fromTo('#tfx', { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: .5, ease: 'power3.out' }, 36.6); S('shimmer', 36.6, .4);
tl.fromTo('#tfn', { opacity: 0 }, { opacity: 1, duration: .6 }, 37.0);
// 7 — eligibility
wipe(38.5);
scene('#s7', 38.95, 44.85);
head('#el0', '#el1', 39.05);
['#e0', '#e1', '#e2', '#e3'].forEach((id, i) => { const t = 40.2 + i * .85;
  tl.fromTo(id, { opacity: 0, x: -80 }, { opacity: 1, x: 0, duration: .5, ease: 'power3.out' }, t);
  tl.fromTo(`${id} i`, { scale: .2 }, { scale: 1, duration: .45, ease: 'back.out(2.6)' }, t); S('pop', t + .05, .6); });
tl.to('#s7 .chk i', { boxShadow: '0 0 0 14px rgba(92,188,255,.18)', duration: .35, yoyo: true, repeat: 1, stagger: .1 }, 43.7); S('ding', 43.75, .4);
// 8 — call to action
scene('#s8', 44.9, 47.85);
$$('#cta span').forEach((e, i) => { const t = 44.95 + [0, .3, .55, 1.0][i];
  tl.fromTo(e, { yPercent: 110 }, { yPercent: 0, duration: .5, ease: 'power4.out' }, t); });
S('swoosh_up', 44.95, .4); S('punch', 45.3, .55); S('impact_soft', 45.55, .75);
tl.fromTo('#cta', { scale: 1 }, { scale: 1.05, duration: 2.6, ease: 'sine.out' }, 45.2);
tl.to('#tower', { opacity: .45, duration: .6 }, 44.9);

// ENDING — logo rotates down into the centre; intake once; contacts
tl.to('#white', { y: 0, duration: .6, ease: 'power3.inOut' }, TE); S('whoosh', TE, .5);
tl.set(['#badge', '#grid', '#glow', '#scenes', '#tower', '#roofs'], { visibility: 'hidden' }, TE + .6);
tl.fromTo('#elogo', { y: -1000, rotation: -360, scale: .55, opacity: 1 }, { y: 0, rotation: 0, scale: 1, duration: 1.4, ease: 'power3.out' }, TE + .3);
S('swoosh_up', TE + .3, .45); S('impact_soft', TE + 1.25, .8); S('shimmer', TE + 1.3, .5);
tl.to('#erule', { scaleX: 1, duration: .5, ease: 'power3.out' }, TE + 1.6);
tl.fromTo('#etag', { opacity: 0, y: 30, letterSpacing: '16px' }, { opacity: 1, y: 0, letterSpacing: '5px', duration: .6, ease: 'power3.out' }, TE + 1.75); S('ding', TE + 1.85, .5);
$$('#enum span').forEach((el, i) => { const t = TE + 2.4 + i * .3;
  tl.fromTo(el, { opacity: 0, y: 30, filter: 'blur(8px)' }, { opacity: 1, y: 0, filter: 'blur(0px)', duration: .5, ease: 'power3.out' }, t);
  tl.fromTo(el.querySelector('.ic'), { scale: .2 }, { scale: 1, duration: .5, ease: 'back.out(2.4)' }, t); S('pop', t + .05, .6); });
tl.fromTo('#eaddr', { opacity: 0, y: 26, filter: 'blur(8px)' }, { opacity: 1, y: 0, filter: 'blur(0px)', duration: .5, ease: 'power3.out' }, TE + 3.1);
tl.fromTo('#eaddr .ic', { scale: .2 }, { scale: 1, duration: .5, ease: 'back.out(2.4)' }, TE + 3.1); S('pop', TE + 3.15, .55);
tl.to('#elogo', { y: -10, duration: 4, ease: 'sine.inOut' }, TE + 1.8);

window.renderAt = t => { tl.seek(t, false); return true; };
window.ready = (async () => { await document.fonts.ready;
  await Promise.all(['900 100px BC', '800 100px BC', '700 60px P', '600 40px P', '500 30px P'].map(f => document.fonts.load(f, 'A')));
  await Promise.all($$('img').map(i => i.decode().catch(() => console.error('img fail ' + i.src)))); tl.seek(0); return true; })();
