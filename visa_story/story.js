// OrbisNexa · European student visas & the importance of strong financial documentation.
// Every animation registers its matching sound in window.SFX at the moment it happens.
const $ = s => document.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
window.SFX = []; const S = (k, t, g = 1) => window.SFX.push([k, +t.toFixed(3), g]);

const I = {
  check: 'M9 16.2 4.8 12l-1.4 1.4L9 19 21 7l-1.4-1.4z',
  search: 'M15.5 14h-.8l-.3-.3A6.5 6.5 0 1 0 14 15.5l.3.3v.8l5 5 1.5-1.5zm-6 0A4.5 4.5 0 1 1 14 9.5 4.5 4.5 0 0 1 9.5 14z',
  brief: 'M10 3h4a2 2 0 0 1 2 2v1h3a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h3V5a2 2 0 0 1 2-2zm0 3h4V5h-4z',
  store: 'M4 4h16l1 5a3 3 0 0 1-5 2 3 3 0 0 1-4 0 3 3 0 0 1-4 0 3 3 0 0 1-5-2zm1 9h2v6h10v-6h2v8H5z',
  user: 'M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zm0 2c-4 0-8 2-8 5v1h16v-1c0-3-4-5-8-5z',
  tax: 'M6 2h9l5 5v15H6zm8 1v5h5M9 12h8v2H9zm0 4h8v2H9z',
  bank: 'M12 2 2 7v2h20V7zM4 11h3v7H4zm6.5 0h3v7h-3zM17 11h3v7h-3zM2 20h20v2H2z',
  coins: 'M12 3c-4.4 0-8 1.3-8 3v12c0 1.7 3.6 3 8 3s8-1.3 8-3V6c0-1.7-3.6-3-8-3zm0 2c3.9 0 6 1.1 6 1s-2.1 1-6 1-6-1.1-6-1 2.1-1 6-1zm6 13c0 .1-2.1 1-6 1s-6-.9-6-1v-2.3c1.5.8 3.6 1.3 6 1.3s4.5-.5 6-1.3zm0-5c0 .1-2.1 1-6 1s-6-.9-6-1v-2.3c1.5.8 3.6 1.3 6 1.3s4.5-.5 6-1.3z',
  wallet: 'M3 6a2 2 0 0 1 2-2h13v3h1a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2zm13 7a1.5 1.5 0 1 0 3 0 1.5 1.5 0 0 0-3 0z',
  cap: 'M12 3 1 9l11 6 9-4.9V17h2V9L12 3zm-6.8 9.6v3.9L12 20l6.8-3.5v-3.9L12 16.3l-6.8-3.7z',
  doc: 'M6 2h9l5 5v15H6zm8 1v5h5',
  pass: 'M6 2h12a2 2 0 0 1 2 2v16a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2zm6 4a4 4 0 1 0 0 8 4 4 0 0 0 0-8zm-4 12v1h8v-1z',
  phone: 'M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1A17 17 0 0 1 3 4c0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.3 0 .7-.2 1z',
  pin: 'M12 2a7 7 0 0 0-7 7c0 5.2 7 13 7 13s7-7.8 7-13a7 7 0 0 0-7-7zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5z',
};
const svg = k => `<svg viewBox="0 0 24 24"><path d="${I[k]}"/></svg>`;
// words -> masked spans; *x* = highlighted keyword, _x_ = sky colour
const W = t => t.split(' ').map(w => {
  let cls = '';
  if (/^\*.*\*[.,?!—]*$/.test(w)) { cls = 'hl'; w = w.replace(/\*/g, ''); }
  else if (/^_.*_[.,?!—]*$/.test(w)) { cls = 'sky'; w = w.replace(/_/g, ''); }
  return `<span class="w"><span class="${cls}">${w}</span></span>`;
}).join(' ');
$$('#enum .ic').forEach(e => e.innerHTML = svg('phone')); $('#eaddr .ic').innerHTML = svg('pin');

// ---------------------------------------------------------------- scenes
const VISAS = [['visa1', 'MALTA'], ['visa2', 'IRELAND'], ['visa3', 'ROMANIA'], ['visa4', 'MALTA'], ['visa5', 'MALTA'], ['visa6', 'MALTA']];
const card = (k, t, x, y) => `<div class="card" style="left:${x}px;top:${y}px"><div class="ci">${svg(k)}</div><b>${t}</b><div class="ln" style="width:85%"></div><div class="ln" style="width:60%"></div></div>`;
const rows = n => Array.from({ length: n }, (_, i) => `<div class="row3"><div class="bk" style="width:${70 + (i * 37) % 30}%"></div><div class="${i % 3 === 1 ? 'in' : 'bk'}" style="width:${50 + (i * 23) % 40}%"></div><div class="bk" style="width:${45 + (i * 31) % 45}%"></div></div>`).join('');

$('#scenes').innerHTML = `
<div class="scn" id="s1">
  <div class="abs c pad h1" id="h1a" style="top:640px">${W('European Student Visa')}</div>
  <div class="abs c pad h1 sky" id="h1b" style="top:930px">${W('Rejections!')}</div>
  <div class="abs c pad b2" id="h1c" style="top:1110px;color:var(--mute)">${W('A growing concern among students.')}</div>
</div>
<div class="scn" id="s1b">
  <div class="abs c pad b1" id="t1" style="top:760px">${W('Everywhere, students seem to be talking about _visa_ _rejections._')}</div>
</div>
<div class="scn" id="s1c">
  <div class="abs c pad b2" id="t2" style="top:560px">${W('But have you ever wondered what makes the difference between a')}</div>
  <div class="abs c h2" id="vsA" style="top:860px;color:rgba(214,232,255,.45)">${W('Rejected')}</div>
  <div class="abs c h3 sky" id="vsX" style="top:985px">${W('— or —')}</div>
  <div class="abs c h2" id="vsB" style="top:1080px">${W('_Successful_')}</div>
  <div class="abs c pad b2" id="t3" style="top:1230px">${W('application?')}</div>
</div>
<div class="scn" id="s2">
  <div class="abs c pad h2" id="g1" style="top:250px">${W('Yes, European study visas are _still_ _being_ _granted._')}</div>
  <div class="abs c pad b2" id="g2" style="top:640px;color:var(--mute)">${W('Congratulations to our successful students.')}</div>
  ${VISAS.map(([f], i) => `<div class="visa" id="v${i}"><img src="assets/visas/${f}.jpg"></div>`).join('')}
  ${VISAS.map(([, c], i) => `<div class="vtag" id="vt${i}"><span class="pill c1">${c}</span><span class="pill c2">${svg('check')}STUDENT VISA APPROVED</span></div>`).join('')}
  <div class="abs c" id="privacy">Personal details hidden to protect our students' privacy</div>
</div>
<div class="scn" id="s2b">
  <div class="abs c pad b1" id="m1" style="top:430px">${W("When you see a student's European study visa approved,")}</div>
  <div class="abs c pad b1" id="m2" style="top:700px;color:var(--mute)">${W("don't just look at the university or admission letter.")}</div>
  <div class="abs c pad h3" id="m3" style="top:1000px;line-height:1.15">${W('Look at how *strong,* *consistent* and *properly* *documented* their _financial_ _profile_ is.')}</div>
</div>
<div class="scn" id="s3">
  <div class="abs" style="top:420px;left:0;width:1080px">
    <div class="chk" id="c1"><i>${svg('check')}</i><span>University selection matters.</span></div>
    <div class="chk" id="c2"><i>${svg('check')}</i><span>Admission matters.</span></div>
    <div class="chk" id="c3"><i>${svg('check')}</i><span>Scholarships matter.</span></div>
  </div>
  <div class="abs" id="mag" style="left:470px;top:880px"><div class="ico" style="width:140px;height:140px">${svg('search')}</div></div>
  <div class="abs c pad b1" id="c4" style="top:1070px">${W("But have you looked closely at the applicant's _financial_ _profile?_")}</div>
</div>
<div class="scn" id="s3b">
  <div class="abs c pad h3" id="c5" style="top:640px;line-height:1.15">${W('A *strong,* *genuine* and *properly* *documented* financial profile plays an important role in student visa assessment.')}</div>
</div>
${[1, 2, 3].map(n => `<div class="scn" id="p${n}">
  <div class="abs c eyebrow" style="top:170px" id="p${n}e">PILLAR</div>
  <div class="abs c pnum" style="top:225px" id="p${n}n">0${n}</div>
  <div class="abs c ptitle pad" style="top:505px" id="p${n}t"></div>
  <div class="abs" style="left:450px;top:640px" id="p${n}b"><div class="bar"></div></div>
  <div class="abs c pad b2" style="top:690px" id="p${n}x"></div>
  <div class="abs full" id="p${n}g" style="pointer-events:none"></div>
</div>`).join('')}
<div class="scn" id="s5">
  <div class="abs c pad h3" id="r1" style="top:300px;line-height:1.12">${W('A strong bank balance _alone_ does not mean you have a strong financial profile.')}</div>
  <div class="abs" style="top:760px;left:0;width:1080px">
    ${['Unexplained bank deposits', 'Inconsistent income records', 'Weak sponsorship evidence', 'Incomplete tax documentation', 'Unclear sources of funds'].map((t, i) => `<div class="flag" id="f${i}"><i>!</i><span>${t}</span></div>`).join('')}
  </div>
</div>
<div class="scn" id="s5b">
  <div class="abs c pad h2" id="r2" style="top:520px">${W('Your financial documents are _not_ _just_ _paperwork._')}</div>
  <div class="abs c pad b2" id="r3" style="top:930px">${W('They help demonstrate your *financial* *capacity* and the *credibility* of your application.')}</div>
  <div class="abs c pad note" id="r4" style="top:1330px">Visa decisions consider many factors — admission, academic background, accommodation, insurance and more. Requirements differ from country to country.</div>
</div>
<div class="scn" id="s6">
  <div class="abs c eyebrow" id="o0" style="top:330px">AT ORBISNEXA CONSULTANCY</div>
  <div class="abs c pad h2" id="o1" style="top:410px">${W('Our goal goes _beyond_ _university_ _admission._')}</div>
  <div class="abs c pad b3" id="o2" style="top:760px">${W("Our focus isn't limited to admissions or scholarships. We also guide students through visa preparation, including the review and organisation of their supporting documentation.")}</div>
  <div class="jn" style="top:1160px" id="jn">
    <div class="st" id="j0"><div class="ico">${svg('cap')}</div><b>University<br>Selection</b></div>
    <div class="arrow ar" id="ja0"></div>
    <div class="st" id="j1"><div class="ico">${svg('doc')}</div><b>Financial<br>Documentation</b></div>
    <div class="arrow ar" id="ja1"></div>
    <div class="st" id="j2"><div class="ico">${svg('pass')}</div><b>Visa<br>Preparation</b></div>
  </div>
  <div class="abs c pad h3 sky" id="o3" style="top:1560px">${W('We focus on your complete journey.')}</div>
</div>
<div class="scn" id="s7">
  <div class="abs c pad h1" id="k1" style="top:420px">${W('Planning to study in _Europe?_')}</div>
  <div class="abs c pad b1" id="k2" style="top:930px">${W("Don't focus only on your admission. Understand the *strength* of your *visa* *profile* too.")}</div>
  <div class="abs c pad b2" id="k3" style="top:1330px;color:var(--sky)">${W('Get your profile professionally assessed by OrbisNexa Consultancy.')}</div>
</div>`;

// pillar contents
const P = [
  { t: 'Source of Income', x: 'Who is financing your education — and is that income <span class="sky">genuine, documented and verifiable?</span>',
    g: `${card('brief', 'Salary & employment evidence', 110, 1000)}${card('store', 'Business income documents', 570, 1000)}
        ${card('user', "Sponsor's income evidence", 110, 1290)}${card('tax', 'Income tax records', 570, 1290)}
        <div class="abs c" id="p1k" style="top:1610px;opacity:0"><span class="pill c2" style="font-size:36px;padding:16px 28px">${svg('check')}DECLARED INCOME MATCHES THE DOCUMENTS</span></div>` },
  { t: 'Proof of Funds', x: 'Show <span class="sky">sufficient financial resources</span> for your tuition and living expenses.',
    g: `<div class="mlab" style="left:120px;top:900px" id="ml0">AVAILABLE FUNDS</div><div class="mlab" style="right:120px;top:900px" id="ml1">TUITION + LIVING COSTS</div>
        <div class="meter" style="top:950px" id="mt"><i></i></div>
        <div class="abs c pad b2" id="p2y" style="top:1100px;opacity:0">…and be able to explain the <span class="sky">genuine, lawful source</span> of those funds.</div>
        <div class="flow" style="top:1290px">
          <div class="node" id="n0">${svg('brief')}INCOME</div><div class="arrow" id="a0"></div>
          <div class="node" id="n1">${svg('coins')}SAVINGS</div><div class="arrow" id="a1"></div>
          <div class="node" id="n2">${svg('bank')}ACCOUNT</div></div>
        <div class="abs c pad note" id="p2n" style="top:1560px;opacity:0">Amounts and formats differ by country — e.g. a blocked account (Germany), minimum annual means (Italy), a monthly minimum (Malta). Always follow the official checklist of your destination.</div>` },
  { t: 'Bank Statements & Tax Records', x: 'They must present a <span class="sky">clear and consistent</span> financial picture.',
    g: `<div class="doc" id="bs" style="left:90px;top:900px;width:560px;height:560px"><div class="dh">BANK STATEMENT<small>ILLUSTRATION</small></div>
          <div class="row3 hd"><span>DESCRIPTION</span><span>CREDIT</span><span>BALANCE</span></div>${rows(7)}<div class="scanline" id="scan" style="top:150px"></div></div>
        <div class="doc" id="tx" style="left:610px;top:1000px;width:380px;height:440px"><div class="dh">TAX RETURN<small>ILLUSTRATION</small></div>
          <div style="padding:30px 34px">${'<div class="ln" style="height:14px;border-radius:7px;background:#dfe6f1;margin-bottom:22px"></div>'.repeat(6)}</div></div>
        <div class="stamp" id="vf" style="left:640px;top:1320px">VERIFIED</div>
        <div class="abs pad" style="left:0;width:1080px;top:1490px">
          <div class="q" id="q0"><div class="ico">${svg('bank')}</div><p>Do your banking transactions support your declared income?</p></div>
          <div class="q" id="q1"><div class="ico">${svg('doc')}</div><p>Are your records properly documented and supported by evidence?</p></div>
        </div>` },
];
P.forEach((p, i) => { const n = i + 1; $(`#p${n}t`).innerHTML = W(p.t); $(`#p${n}x`).innerHTML = p.x; $(`#p${n}g`).innerHTML = p.g; });
// pillar 3: two-line title, so the strapline and graphics move down
$('#p3b').style.top = '735px'; $('#p3x').style.top = '780px';
$('#bs').style.top = '960px'; $('#tx').style.top = '1060px'; $('#vf').style.top = '1380px';
$('#q0').parentElement.style.top = '1545px';

// ---------------------------------------------------------------- timeline
const DUR = 127.5, TE = 118.5;
window.DUR = DUR;
const tl = gsap.timeline({ paused: true });
tl.set({}, {}, DUR);
tl.fromTo('#grid', { backgroundPosition: '0px 0px' }, { backgroundPosition: '0px -300px', duration: DUR, ease: 'none' }, 0);
tl.fromTo('#glow', { scale: .9, opacity: .7 }, { scale: 1.15, opacity: 1, duration: 6, yoyo: true, repeat: 20, ease: 'sine.inOut' }, 0);

const rise = (sel, t, st = .05, du = .6) => tl.fromTo(`${sel} .w > span`, { yPercent: 110 }, { yPercent: 0, duration: du, stagger: st, ease: 'power4.out' }, t);
const fadeUp = (sel, t, du = .6) => tl.fromTo(sel, { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: du, ease: 'power3.out' }, t);
const hl = (sel, t) => $$(`${sel} .hl`).forEach((e, i) => tl.fromTo(e, { '--k': 0 }, { '--k': 1, duration: .45, ease: 'power2.out' }, t + i * .18));
const scene = (id, a, b) => { tl.set(id, { visibility: 'visible', opacity: 1, scale: 1, filter: 'blur(0px)' }, a);
  tl.to(id, { opacity: 0, scale: .97, filter: 'blur(10px)', duration: .4, ease: 'power2.in' }, b - .4); tl.set(id, { visibility: 'hidden' }, b); };
const wipe = t => { tl.fromTo('#wA', { x: 1300 }, { x: -1800, duration: .9, ease: 'power3.inOut' }, t);
  tl.fromTo('#wB', { x: 1300 }, { x: -1800, duration: .9, ease: 'power3.inOut' }, t + .07); S('whoosh', t + .05, .5); };

// SCENE 1 — hook
scene('#s1', 0, 4.9);
rise('#h1a', .25, .08, .7); S('whoosh', .25, .5); S('impact_soft', .55, .8);
tl.fromTo('#h1b .w > span', { scale: 2.4, opacity: 0 }, { scale: 1, opacity: 1, duration: .45, ease: 'expo.out' }, 1.1); S('punch', 1.15, .7);
tl.fromTo('#h1b', { x: 0 }, { x: 8, duration: .05, yoyo: true, repeat: 5 }, 1.2);
rise('#h1c', 2.1, .05); S('swoosh_up', 2.1, .35);
scene('#s1b', 5.0, 8.4);
rise('#t1', 5.1, .07, .55); S('swoosh_up', 5.1, .35); hl('#t1', 6.2);
scene('#s1c', 8.5, 13.3);
rise('#t2', 8.6, .05); S('swoosh_up', 8.6, .35);
rise('#vsA', 10.0, 0, .5); S('whoosh', 10.0, .35);
tl.fromTo('#vsX', { opacity: 0 }, { opacity: 1, duration: .3 }, 10.45);
tl.fromTo('#vsB .w > span', { yPercent: 110 }, { yPercent: 0, duration: .5, ease: 'power4.out' }, 10.75); S('impact_soft', 10.8, .55);
rise('#t3', 11.3, 0, .5); S('ping', 11.6, .4);

// SCENE 2 — success stories
wipe(13.0);
scene('#s2', 13.45, 25.7);
tl.set('#badge', { opacity: 1 }, 13.45);
rise('#g1', 13.6, .06, .6); S('impact_soft', 13.9, .7);
rise('#g2', 15.0, .05); S('shimmer', 15.0, .45);
VISAS.forEach((_, i) => {
  const t = 16.0 + i * 1.55;
  tl.fromTo(`#v${i}`, { opacity: 0, x: 500, rotation: 8, scale: .9 }, { opacity: 1, x: 0, rotation: (i % 2 ? 1.5 : -1.5), scale: 1, duration: .55, ease: 'power3.out' }, t);
  tl.fromTo(`#vt${i}`, { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: .4, ease: 'back.out(2)' }, t + .3);
  S('whoosh', t, .38); S('stamp', t + .35, .5);
  if (i < VISAS.length - 1) { tl.to(`#v${i}`, { opacity: 0, x: -500, rotation: -8, duration: .45, ease: 'power3.in' }, t + 1.15); tl.to(`#vt${i}`, { opacity: 0, duration: .25 }, t + 1.15); }
});
tl.fromTo('#privacy', { opacity: 0 }, { opacity: 1, duration: .5 }, 16.4);
scene('#s2b', 25.8, 34.4);
rise('#m1', 25.9, .05); S('swoosh_up', 25.9, .4);
rise('#m2', 27.8, .05); S('swoosh_up', 27.8, .35);
rise('#m3', 29.8, .06, .6); S('impact_soft', 30.0, .8); hl('#m3', 31.0); S('shimmer', 31.0, .45);
tl.fromTo('#m3', { scale: 1 }, { scale: 1.03, duration: 2.5, ease: 'sine.inOut' }, 31.2);

// SCENE 3 — what really matters
wipe(34.0);
scene('#s3', 34.45, 42.0);
['#c1', '#c2', '#c3'].forEach((id, i) => { const t = 34.7 + i * 1.15;
  tl.fromTo(id, { opacity: 0, x: -60 }, { opacity: 1, x: 0, duration: .5, ease: 'power3.out' }, t);
  tl.fromTo(`${id} i`, { scale: .2 }, { scale: 1, duration: .45, ease: 'back.out(2.6)' }, t); S('pop', t + .05, .6); });
tl.fromTo('#mag', { opacity: 0, scale: .4, rotation: -30 }, { opacity: 1, scale: 1, rotation: 0, duration: .6, ease: 'back.out(2)' }, 38.3); S('ping', 38.35, .45);
rise('#c4', 38.8, .05); S('swoosh_up', 38.8, .35);
tl.to(['#c1', '#c2', '#c3'], { opacity: .35, duration: .5 }, 38.8);
scene('#s3b', 42.1, 46.9);
rise('#c5', 42.2, .05, .6); S('impact_soft', 42.4, .65); hl('#c5', 43.6);

// SCENE 4 — the three pillars
const pillar = (n, a) => {
  wipe(a - .45);
  scene(`#p${n}`, a, a + 12.6);
  tl.fromTo(`#p${n}e`, { opacity: 0, letterSpacing: '30px' }, { opacity: 1, letterSpacing: '12px', duration: .6, ease: 'power3.out' }, a + .1);
  tl.fromTo(`#p${n}n`, { opacity: 0, scale: 1.6, filter: 'blur(14px)' }, { opacity: 1, scale: 1, filter: 'blur(0px)', duration: .6, ease: 'expo.out' }, a + .2);
  S('impact_soft', a + .3, .8);
  rise(`#p${n}t`, a + .6, .06); S('whoosh', a + .6, .45);
  tl.to(`#p${n}b .bar`, { scaleX: 1, duration: .5, ease: 'power3.out' }, a + 1.0); S('swoosh_up', a + 1.0, .3);
  fadeUp(`#p${n}x`, a + 1.3, .7);
};
// pillar 1 — source of income
pillar(1, 47.0);
$$('#p1 .card').forEach((c, i) => { const t = 49.4 + i * .55;
  tl.fromTo(c, { opacity: 0, y: 70, rotation: i % 2 ? 4 : -4 }, { opacity: 1, y: 0, rotation: 0, duration: .55, ease: 'back.out(1.5)' }, t); S('page', t, .5); });
tl.fromTo('#p1k', { opacity: 0, scale: .8 }, { opacity: 1, scale: 1, duration: .5, ease: 'back.out(2)' }, 52.6); S('ding', 52.7, .5);
tl.to('#p1 .card', { boxShadow: '0 26px 70px rgba(92,188,255,.55)', duration: .35, yoyo: true, repeat: 1, stagger: .08 }, 52.6);
// pillar 2 — proof of funds
pillar(2, 60.0);
fadeUp('#ml0', 62.2, .4); fadeUp('#ml1', 62.2, .4);
tl.fromTo('#mt i', { width: '0%' }, { width: '100%', duration: 1.4, ease: 'power2.inOut' }, 62.5); S('rise', 62.5, .45);
for (let j = 1; j <= 8; j++) S('tick', 62.5 + j * .16, .3);
S('ding', 63.95, .5);
tl.fromTo('#p2y', { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: .6, ease: 'power3.out' }, 64.6); S('swoosh_up', 64.6, .35);
['#n0', '#a0', '#n1', '#a1', '#n2'].forEach((id, i) => { const t = 65.9 + i * .35;
  if (id.startsWith('#a')) tl.to(id, { scaleX: 1, duration: .35, ease: 'power2.out' }, t);
  else { tl.fromTo(id, { opacity: 0, y: 40, scale: .9 }, { opacity: 1, y: 0, scale: 1, duration: .45, ease: 'back.out(1.8)' }, t); S('pop', t, .5); } });
tl.fromTo('#p2n', { opacity: 0 }, { opacity: 1, duration: .6 }, 68.4);
// pillar 3 — bank statements & tax records
pillar(3, 73.0);
tl.fromTo('#bs', { opacity: 0, y: 80, rotation: -3 }, { opacity: 1, y: 0, rotation: -1.5, duration: .6, ease: 'power3.out' }, 75.2); S('page', 75.2, .55);
tl.fromTo('#tx', { opacity: 0, y: 80, rotation: 4 }, { opacity: 1, y: 0, rotation: 2.5, duration: .6, ease: 'power3.out' }, 75.6); S('page', 75.6, .5);
tl.fromTo('#scan', { top: 150 }, { top: 470, duration: 1.4, ease: 'sine.inOut', yoyo: true, repeat: 1 }, 76.3); S('scan', 76.3, .45);
tl.fromTo('#vf', { opacity: 0, scale: 2 }, { opacity: 1, scale: 1, duration: .3, ease: 'power4.in' }, 79.1); S('stamp', 79.4, .65);
[['#q0', 80.0], ['#q1', 81.7]].forEach(([id, t]) => { tl.fromTo(id, { opacity: 0, x: -50 }, { opacity: 1, x: 0, duration: .55, ease: 'power3.out' }, t); S('swoosh_up', t, .35); });

// SCENE 5 — reality check
wipe(85.6);
scene('#s5', 86.05, 94.2);
rise('#r1', 86.2, .05, .6); S('impact_soft', 86.4, .65);
$$('#s5 .flag').forEach((f, i) => { const t = 89.0 + i * .7;
  tl.fromTo(f, { opacity: 0, x: -50 }, { opacity: 1, x: 0, duration: .45, ease: 'power3.out' }, t);
  tl.fromTo(f.querySelector('i'), { scale: .2 }, { scale: 1, duration: .4, ease: 'back.out(2.6)' }, t); S('tick', t + .05, .5); });
scene('#s5b', 94.3, 101.9);
rise('#r2', 94.4, .06, .6); S('impact_soft', 94.6, .6);
rise('#r3', 96.0, .04); S('swoosh_up', 96.0, .35); hl('#r3', 97.2);
tl.fromTo('#r4', { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: .7 }, 98.6); S('shimmer', 98.6, .3);

// SCENE 6 — OrbisNexa positioning
wipe(101.5);
scene('#s6', 101.95, 111.9);
tl.fromTo('#o0', { opacity: 0, letterSpacing: '30px' }, { opacity: 1, letterSpacing: '12px', duration: .6, ease: 'power3.out' }, 102.1); S('swoosh_up', 102.1, .35);
rise('#o1', 102.4, .06); S('impact_soft', 102.7, .6);
rise('#o2', 104.0, .025, .5); S('swoosh_up', 104.0, .3);
['#j0', '#ja0', '#j1', '#ja1', '#j2'].forEach((id, i) => { const t = 106.6 + i * .4;
  if (id.startsWith('#ja')) tl.to(id, { scaleX: 1, duration: .4, ease: 'power2.out' }, t);
  else { tl.fromTo(id, { opacity: 0, y: 40 }, { opacity: 1, y: 0, duration: .5, ease: 'back.out(1.8)' }, t); S('pop', t + .05, .55); } });
rise('#o3', 108.9, .05); S('ding', 109.1, .45);

// SCENE 7 — call to action
scene('#s7', 112.0, 118.9);
rise('#k1', 112.1, .07, .65); S('whoosh', 112.1, .45); S('impact_soft', 112.4, .7);
rise('#k2', 113.7, .04); S('swoosh_up', 113.7, .35); hl('#k2', 114.9);
rise('#k3', 115.9, .04); S('shimmer', 115.9, .4);

// ENDING — logo rotates down into the centre; contacts
tl.to('#white', { y: 0, duration: .6, ease: 'power3.inOut' }, TE); S('whoosh', TE, .5);
tl.set(['#badge', '#grid', '#glow', '#scenes'], { visibility: 'hidden' }, TE + .6);
tl.fromTo('#elogo', { y: -1000, rotation: -360, scale: .55, opacity: 1 }, { y: 0, rotation: 0, scale: 1, duration: 1.4, ease: 'power3.out' }, TE + .3);
S('swoosh_up', TE + .3, .45); S('impact_soft', TE + 1.25, .75); S('shimmer', TE + 1.3, .5);
$$('#enum span').forEach((el, i) => { const t = TE + 1.9 + i * .3;
  tl.fromTo(el, { opacity: 0, y: 30, filter: 'blur(8px)' }, { opacity: 1, y: 0, filter: 'blur(0px)', duration: .5, ease: 'power3.out' }, t);
  tl.fromTo(el.querySelector('.ic'), { scale: .2 }, { scale: 1, duration: .5, ease: 'back.out(2.4)' }, t); S('pop', t + .05, .6); });
tl.fromTo('#eaddr', { opacity: 0, y: 26, filter: 'blur(8px)' }, { opacity: 1, y: 0, filter: 'blur(0px)', duration: .5, ease: 'power3.out' }, TE + 2.6);
tl.fromTo('#eaddr .ic', { scale: .2 }, { scale: 1, duration: .5, ease: 'back.out(2.4)' }, TE + 2.6); S('pop', TE + 2.65, .55);
tl.to('#elogo', { y: -10, duration: 5, ease: 'sine.inOut' }, TE + 1.8);

window.renderAt = t => { tl.seek(t, false); return true; };
window.ready = (async () => { await document.fonts.ready;
  await Promise.all(['900 100px BC', '800 100px BC', '700 60px P', '600 40px P', '500 30px P'].map(f => document.fonts.load(f, 'A')));
  await Promise.all($$('img').map(i => i.decode().catch(() => console.error('img fail ' + i.src)))); tl.seek(0); return true; })();
