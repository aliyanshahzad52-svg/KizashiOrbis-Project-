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
const VISAS = [['visa1'], ['visa2'], ['visa3'], ['visa4'], ['visa5'], ['visa6']];   // no country names on screen
const card = (k, t, x, y) => `<div class="card" style="left:${x}px;top:${y}px"><div class="ci">${svg(k)}</div><b>${t}</b><div class="ln" style="width:85%"></div><div class="ln" style="width:60%"></div></div>`;
const rows = n => Array.from({ length: n }, (_, i) => `<div class="row3"><div class="bk" style="width:${70 + (i * 37) % 30}%"></div><div class="${i % 3 === 1 ? 'in' : 'bk'}" style="width:${50 + (i * 23) % 40}%"></div><div class="bk" style="width:${45 + (i * 31) % 45}%"></div></div>`).join('');

$('#scenes').innerHTML = `
<div class="scn" id="s1">
  <div class="abs c pad h1" id="h1a" style="top:640px">${W('European Student Visa')}</div>
  <div class="abs c pad h1 sky" id="h1b" style="top:930px">${W('Rejections!')}</div>
  <div class="abs c pad b2" id="h1c" style="top:1110px;color:var(--mute)">${W('Everyone is talking about it.')}</div>
</div>
<div class="scn" id="s1b">
  <div class="abs c pad h2" id="t1a" style="top:560px">${W('Visa _rejected._')}</div>
  <div class="abs c pad h2" id="t1b" style="top:690px">${W('File _returned._')}</div>
  <div class="abs c pad b1" id="t1c" style="top:1000px;color:var(--mute)">${W('Students are worried.')}</div>
  <div class="abs c pad b1" id="t1d" style="top:1100px">${W('Parents are concerned.')}</div>
</div>
<div class="scn" id="s1c">
  <div class="abs c pad b2" id="t2" style="top:560px">${W('But have you ever wondered what makes the difference between a')}</div>
  <div class="abs c h2" id="vsA" style="top:860px;color:rgba(214,232,255,.45)">${W('Rejected')}</div>
  <div class="abs c h3 sky" id="vsX" style="top:985px">${W('— or —')}</div>
  <div class="abs c h2" id="vsB" style="top:1080px">${W('_Successful_')}</div>
  <div class="abs c pad b2" id="t3" style="top:1230px">${W('application?')}</div>
</div>
<div class="scn" id="s2">
  <div class="abs c pad h2" id="g1" style="top:230px">${W('Yes, European study visas are _still_ _being_ _granted._')}</div>
  <div class="abs c pad b3" id="g2" style="top:578px">${W('Our successful students are the proof.')}</div>
  <div class="abs c pad b3 sky" id="g2b" style="top:578px">${W('Congratulations to all our students!')}</div>
  ${VISAS.map(([f], i) => `<div class="visa" id="v${i}"><img src="assets/visas/${f}.jpg"></div>`).join('')}
  ${VISAS.map((_, i) => `<div class="vtag" id="vt${i}"><span class="pill c2">${svg('check')}STUDENT VISA APPROVED</span></div>`).join('')}
  <div class="abs c" id="privacy">Personal details hidden to protect our students' privacy</div>
</div>
<div class="scn" id="s2b">
  <div class="abs c eyebrow" id="m0" style="top:300px">LISTEN CAREFULLY</div>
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
<div class="scn" id="s3c">
  <div class="abs c eyebrow" id="z0" style="top:420px">LET'S BREAK IT DOWN</div>
  <div class="abs c pnum" id="z1" style="top:520px">3</div>
  <div class="abs c h3" id="z2" style="top:790px">${W('Key _areas_')}</div>
  <div class="abs" style="top:990px;left:0;width:1080px">
    ${['Source of Income', 'Proof of Funds', 'Bank Statements & Tax Records'].map((t, i) => `<div class="chk" id="z${3 + i}"><i style="font:900 46px/1 BC">${i + 1}</i><span style="font-size:62px">${t}</span></div>`).join('')}
  </div>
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
  <div class="abs c eyebrow" id="r0" style="top:190px">REALITY CHECK</div>
  <div class="abs c pad h3" id="r1" style="top:300px;line-height:1.12">${W('A strong bank balance _alone_ does not mean you have a strong financial profile.')}</div>
  <div class="abs" style="top:760px;left:0;width:1080px">
    ${['Unexplained bank deposits', 'Inconsistent income records', 'Weak sponsorship evidence', 'Incomplete tax documentation', 'Unclear sources of funds'].map((t, i) => `<div class="flag" id="f${i}"><i>!</i><span>${t}</span></div>`).join('')}
  </div>
  <div class="abs c pad h3 sky" id="r1b" style="top:1330px">${W('All of these can weaken your profile.')}</div>
</div>
<div class="scn" id="s5b">
  <div class="abs c pad h2" id="r2" style="top:300px">${W('Your financial documents are _not_ _just_ _paperwork._')}</div>
  <div class="abs c pad b2" id="r3" style="top:640px">${W('They help demonstrate your *financial* *capacity* and the *credibility* of your application.')}</div>
  <div class="abs c pad h3" id="r4" style="top:960px">${W('Visa decisions consider _many_ _factors_')}</div>
  <div class="abs c" id="r5" style="top:1150px;display:flex;flex-wrap:wrap;justify-content:center;gap:22px;padding:0 70px">
    ${['Admission', 'Academic background', 'Accommodation', 'Insurance', 'And more'].map((t, i) => `<span class="pill ${i === 4 ? 'c1' : 'c2'}" id="r5${i}" style="font-size:42px;opacity:0">${t}</span>`).join('')}
  </div>
  <div class="abs c pad b2" id="r6" style="top:1430px;color:var(--mute)">${W('Requirements differ from country to country.')}</div>
</div>
<div class="scn" id="s6">
  <div class="abs c eyebrow" id="o0" style="top:330px">AT ORBISNEXA CONSULTANCY</div>
  <div class="abs c pad h2" id="o1" style="top:410px">${W('Our goal goes _beyond_ _university_ _admission._')}</div>
  <div class="abs c pad b3" id="o2" style="top:760px">${W("Our focus isn't limited to admissions or scholarships. We also guide students through visa preparation, including the review and organisation of their supporting documentation.")}</div>
  <div class="jn" style="top:1080px" id="jn">
    <div class="st" id="j0"><div class="ico">${svg('cap')}</div><b>University<br>Selection</b></div>
    <div class="arrow ar" id="ja0"></div>
    <div class="st" id="j1"><div class="ico">${svg('doc')}</div><b>Financial<br>Documentation</b></div>
    <div class="arrow ar" id="ja1"></div>
    <div class="st" id="j2"><div class="ico">${svg('pass')}</div><b>Visa<br>Preparation</b></div>
  </div>
  <div class="abs c pad h3 sky" id="o3" style="top:1345px">${W('We focus on your complete journey.')}</div>
</div>
<div class="scn" id="s7">
  <div class="abs c pad h1" id="k1" style="top:420px">${W('Planning to study in _Europe?_')}</div>
  <div class="abs c pad b1" id="k2" style="top:930px">${W("Don't focus only on your admission. Understand the *strength* of your *visa* *profile* too.")}</div>
  <div class="abs c pad b2" id="k3" style="top:1330px;color:var(--sky)">${W('Get your profile professionally assessed by OrbisNexa Consultancy.')}</div>
</div>`;

// pillar contents
const P = [
  { t: 'Source of Income', x: 'Who is financing your education — and is that income <span class="sky">genuine, documented and verifiable?</span>',
    g: `${card('brief', 'Salary & employment evidence', 110, 920)}${card('store', 'Business income documents', 570, 920)}
        ${card('user', "Sponsor's income evidence", 110, 1195)}${card('tax', 'Income tax records', 570, 1195)}
        <div class="abs c" id="p1k" style="top:1470px;opacity:0"><span class="pill c2" style="font-size:36px;padding:16px 28px">${svg('check')}DECLARED INCOME MATCHES THE DOCUMENTS</span></div>` },
  { t: 'Proof of Funds', x: 'Show <span class="sky">sufficient financial resources</span> for your tuition and living expenses.',
    g: `<div class="mlab" style="left:120px;top:900px" id="ml0">AVAILABLE FUNDS</div><div class="mlab" style="right:120px;top:900px" id="ml1">TUITION + LIVING COSTS</div>
        <div class="meter" style="top:950px" id="mt"><i></i></div>
        <div class="abs c pad b2" id="p2y" style="top:1100px;opacity:0">…and be able to explain the <span class="sky">genuine, lawful source</span> of those funds.</div>
        <div class="flow" style="top:1290px">
          <div class="node" id="n0">${svg('brief')}INCOME</div><div class="arrow" id="a0"></div>
          <div class="node" id="n1">${svg('coins')}SAVINGS</div><div class="arrow" id="a1"></div>
          <div class="node" id="n2">${svg('bank')}ACCOUNT</div></div>
        <div class="abs full" id="p2r">
          <div class="abs c pad h3" id="p2r0" style="top:905px">${W('Requirements _differ_ _by_ _country_')}</div>
          <div class="abs" style="top:1070px;left:0;width:1080px">
            ${['A blocked account', 'Minimum annual means', 'A monthly minimum'].map((t, i) => `<div class="flag" id="p2c${i}"><i>${i + 1}</i><span>${t}</span></div>`).join('')}
          </div>
          <div class="abs c pad b2" id="p2r1" style="top:1365px">${W('Always follow the _official_ _checklist_ of your destination.')}</div>
        </div>` },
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
$('#bs').style.top = '915px'; $('#bs').style.height = '420px'; $('#tx').style.top = '985px'; $('#tx').style.height = '340px'; $('#vf').style.top = '1220px';
$('#q0').parentElement.style.top = '1335px'; Object.assign($('#q1').style, { marginTop: '0', position: 'absolute', top: '34px', left: '80px' });

// ---------------------------------------------------------------- timeline
const DUR = 304.5, TE = 294.4;   // locked to the Urdu voice-over (assets/vo.wav)
window.DUR = DUR;
const tl = gsap.timeline({ paused: true });
tl.set({}, {}, DUR);
tl.fromTo('#grid', { backgroundPosition: '0px 0px' }, { backgroundPosition: '0px -300px', duration: DUR, ease: 'none' }, 0);
tl.fromTo('#glow', { scale: .9, opacity: .7 }, { scale: 1.15, opacity: 1, duration: 6, yoyo: true, repeat: 50, ease: 'sine.inOut' }, 0);

const rise = (sel, t, st = .05, du = .6) => tl.fromTo(`${sel} .w > span`, { yPercent: 110 }, { yPercent: 0, duration: du, stagger: st, ease: 'power4.out' }, t);
const fadeUp = (sel, t, du = .6) => tl.fromTo(sel, { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: du, ease: 'power3.out' }, t);
const hl = (sel, t) => $$(`${sel} .hl`).forEach((e, i) => tl.fromTo(e, { '--k': 0 }, { '--k': 1, duration: .45, ease: 'power2.out' }, t + i * .18));
const scene = (id, a, b) => { tl.set(id, { visibility: 'visible', opacity: 1, scale: 1, filter: 'blur(0px)' }, a);
  tl.to(id, { opacity: 0, scale: .97, filter: 'blur(10px)', duration: .4, ease: 'power2.in' }, b - .4); tl.set(id, { visibility: 'hidden' }, b); };
const wipe = t => { tl.fromTo('#wA', { x: 1300 }, { x: -1800, duration: .9, ease: 'power3.inOut' }, t);
  tl.fromTo('#wB', { x: 1300 }, { x: -1800, duration: .9, ease: 'power3.inOut' }, t + .07); S('whoosh', t + .05, .5); };

// SCENE 1 — hook  (narration: "European student visa rejections! …")
scene('#s1', 0, 6.3);
rise('#h1a', 1.05, .08, .7); S('whoosh', 1.05, .5); S('impact_soft', 1.35, .8);
tl.fromTo('#h1b .w > span', { scale: 2.4, opacity: 0 }, { scale: 1, opacity: 1, duration: .45, ease: 'expo.out' }, 2.7); S('punch', 2.75, .7);
tl.fromTo('#h1b', { x: 0 }, { x: 8, duration: .05, yoyo: true, repeat: 5 }, 2.8);
rise('#h1c', 3.6, .05); S('swoosh_up', 3.6, .35);
scene('#s1b', 6.35, 14.5);
rise('#t1a', 7.3, .08, .5); S('punch', 7.7, .55);
rise('#t1b', 9.5, .08, .5); S('punch', 9.65, .5);
rise('#t1c', 10.8, .05); S('swoosh_up', 10.8, .3);
rise('#t1d', 13.0, .05); S('swoosh_up', 13.0, .3);
scene('#s1c', 14.55, 24.2);
rise('#t2', 14.6, .05); S('swoosh_up', 14.6, .35);
rise('#vsA', 18.0, 0, .5); S('whoosh', 18.0, .35);
tl.fromTo('#vsX', { opacity: 0 }, { opacity: 1, duration: .3 }, 19.6);
tl.fromTo('#vsB .w > span', { yPercent: 110 }, { yPercent: 0, duration: .5, ease: 'power4.out' }, 20.6); S('impact_soft', 20.7, .55);
rise('#t3', 21.8, 0, .5); S('ping', 22.8, .4);

// SCENE 2 — success stories  ("Yes, European study visas are still being granted …")
wipe(23.85);
scene('#s2', 24.3, 40.9);
tl.set('#badge', { opacity: 1 }, 24.3);
rise('#g1', 24.4, .06, .6); S('impact_soft', 24.7, .7);
const V0 = 28.2, VS = 2.05;
VISAS.forEach((_, i) => {
  const t = V0 + i * VS;
  tl.fromTo(`#v${i}`, { opacity: 0, x: 500, rotation: 8, scale: .9 }, { opacity: 1, x: 0, rotation: (i % 2 ? 1.5 : -1.5), scale: 1, duration: .55, ease: 'power3.out' }, t);
  tl.fromTo(`#vt${i}`, { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: .4, ease: 'back.out(2)' }, t + .3);
  tl.to(`#v${i}`, { scale: 1.025, duration: VS - .5, ease: 'none' }, t + .55);
  S('whoosh', t, .38); S('stamp', t + .35, .5);
  if (i < VISAS.length - 1) { tl.to(`#v${i}`, { opacity: 0, x: -500, rotation: -8, duration: .45, ease: 'power3.in' }, t + VS - .45); tl.to(`#vt${i}`, { opacity: 0, duration: .25 }, t + VS - .45); }
});
tl.fromTo('#privacy', { opacity: 0 }, { opacity: 1, duration: .5 }, 28.8);
rise('#g2', 31.6, .05); S('shimmer', 31.6, .4);
tl.to('#g2', { opacity: 0, duration: .35 }, 36.3);
rise('#g2b', 36.7, .05); S('sparkle', 36.8, .5);

// core message  ("But listen carefully … look at how strong, consistent and properly documented …")
scene('#s2b', 41.0, 65.5);
tl.fromTo('#m0', { opacity: 0, letterSpacing: '30px' }, { opacity: 1, letterSpacing: '12px', duration: .6, ease: 'power3.out' }, 41.2); S('ping', 41.3, .4);
rise('#m1', 44.0, .05); S('swoosh_up', 44.0, .4);
rise('#m2', 48.5, .05); S('swoosh_up', 48.5, .35);
rise('#m3', 54.7, .06, .6); S('impact_soft', 54.9, .8);
[[58.4, 0], [60.4, 1], [62.5, 2], [63.5, 3]].forEach(([t, k]) => { tl.fromTo($$('#m3 .hl')[k], { '--k': 0 }, { '--k': 1, duration: .45, ease: 'power2.out' }, t); });
S('shimmer', 58.4, .35); S('shimmer', 62.5, .35);
tl.fromTo('#m3', { scale: 1 }, { scale: 1.03, duration: 9, ease: 'sine.inOut' }, 56);

// SCENE 3 — what really matters
wipe(65.4);
scene('#s3', 65.85, 79.8);
[['#c1', 66.0], ['#c2', 68.7], ['#c3', 70.5]].forEach(([id, t]) => {
  tl.fromTo(id, { opacity: 0, x: -60 }, { opacity: 1, x: 0, duration: .5, ease: 'power3.out' }, t);
  tl.fromTo(`${id} i`, { scale: .2 }, { scale: 1, duration: .45, ease: 'back.out(2.6)' }, t); S('pop', t + .05, .4); });
tl.fromTo('#mag', { opacity: 0, scale: .4, rotation: -30 }, { opacity: 1, scale: 1, rotation: 0, duration: .6, ease: 'back.out(2)' }, 72.3); S('ping', 72.35, .45);
tl.to('#mag', { x: 30, y: -10, duration: 1.6, yoyo: true, repeat: 3, ease: 'sine.inOut' }, 73.0);
rise('#c4', 73.4, .05); S('swoosh_up', 73.4, .35);
tl.to(['#c1', '#c2', '#c3'], { opacity: .35, duration: .5 }, 73.4);
scene('#s3b', 79.9, 89.95);
rise('#c5', 80.0, .05, .6); S('impact_soft', 80.2, .65);
[[80.5, 0], [81.2, 1], [82.5, 2], [83.6, 3]].forEach(([t, k]) => tl.fromTo($$('#c5 .hl')[k], { '--k': 0 }, { '--k': 1, duration: .45, ease: 'power2.out' }, t));
tl.fromTo('#c5', { scale: 1 }, { scale: 1.03, duration: 8, ease: 'sine.inOut' }, 81);
scene('#s3c', 90.0, 93.7);
tl.fromTo('#z0', { opacity: 0, letterSpacing: '30px' }, { opacity: 1, letterSpacing: '12px', duration: .5, ease: 'power3.out' }, 90.0); S('swoosh_up', 90.0, .35);
tl.fromTo('#z1', { opacity: 0, scale: 1.8, filter: 'blur(14px)' }, { opacity: 1, scale: 1, filter: 'blur(0px)', duration: .55, ease: 'expo.out' }, 91.5); S('impact_soft', 91.6, .7);
rise('#z2', 91.9, .06, .5);
['#z3', '#z4', '#z5'].forEach((id, i) => { const t = 92.2 + i * .35;
  tl.fromTo(id, { opacity: 0, x: -60 }, { opacity: 1, x: 0, duration: .4, ease: 'power3.out' }, t); S('pop', t, .5); });

// SCENE 4 — the three pillars
const pillar = (n, a, b, x) => {
  wipe(a - .45);
  scene(`#p${n}`, a, b);
  tl.fromTo(`#p${n}e`, { opacity: 0, letterSpacing: '30px' }, { opacity: 1, letterSpacing: '12px', duration: .6, ease: 'power3.out' }, a + .1);
  tl.fromTo(`#p${n}n`, { opacity: 0, scale: 1.6, filter: 'blur(14px)' }, { opacity: 1, scale: 1, filter: 'blur(0px)', duration: .6, ease: 'expo.out' }, a + .2);
  S('impact_soft', a + .3, .8);
  rise(`#p${n}t`, a + .6, .06); S('whoosh', a + .6, .45);
  tl.to(`#p${n}b .bar`, { scaleX: 1, duration: .5, ease: 'power3.out' }, a + 1.0); S('swoosh_up', a + 1.0, .3);
  fadeUp(`#p${n}x`, x, .7); S('swoosh_up', x, .3);
};
// pillar 1 — source of income ("First, source of income …")
pillar(1, 94.1, 132.4, 96.0);
[107.3, 112.0, 116.0, 120.6].forEach((t, i) => { const c = $$('#p1 .card')[i];
  tl.fromTo(c, { opacity: 0, y: 70, rotation: i % 2 ? 4 : -4 }, { opacity: 1, y: 0, rotation: 0, duration: .55, ease: 'back.out(1.5)' }, t); S('page', t, .5); });
tl.to('#p1 .card', { boxShadow: '0 26px 70px rgba(92,188,255,.55)', duration: .35, yoyo: true, repeat: 1, stagger: .12 }, 124.8); S('shimmer', 124.8, .35);
tl.fromTo('#p1k', { opacity: 0, scale: .8 }, { opacity: 1, scale: 1, duration: .5, ease: 'back.out(2)' }, 129.2); S('ding', 129.3, .22);
// pillar 2 — proof of funds
pillar(2, 132.55, 168.4, 135.2);
fadeUp('#ml0', 137.4, .4); fadeUp('#ml1', 137.4, .4);
tl.fromTo('#mt i', { width: '0%' }, { width: '100%', duration: 2.6, ease: 'power2.inOut' }, 138.0); S('rise', 138.0, .45);
for (let j = 1; j <= 10; j++) S('tick', 138.0 + j * .25, .28);
S('ding', 140.8, .5);
tl.fromTo('#p2y', { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: .6, ease: 'power3.out' }, 143.4); S('swoosh_up', 143.4, .35);
['#n0', '#a0', '#n1', '#a1', '#n2'].forEach((id, i) => { const t = 146.0 + i * .45;
  if (id.startsWith('#a')) tl.to(id, { scaleX: 1, duration: .4, ease: 'power2.out' }, t);
  else { tl.fromTo(id, { opacity: 0, y: 40, scale: .9 }, { opacity: 1, y: 0, scale: 1, duration: .45, ease: 'back.out(1.8)' }, t); S('pop', t, .5); } });
tl.to(['#ml0', '#ml1', '#mt', '#p2y', '#p2 .flow'], { opacity: 0, y: -30, duration: .45, ease: 'power2.in' }, 152.7);
rise('#p2r0', 153.4, .06); S('whoosh', 153.4, .4);
[157.2, 159.4, 162.1].forEach((t, i) => { const f = `#p2c${i}`;
  tl.fromTo(f, { opacity: 0, x: -50 }, { opacity: 1, x: 0, duration: .45, ease: 'power3.out' }, t);
  tl.fromTo(`${f} i`, { scale: .2 }, { scale: 1, duration: .4, ease: 'back.out(2.6)' }, t); S('pop', t + .05, .5); });
rise('#p2r1', 163.0, .05); S('ding', 166.4, .45); hl('#p2r1', 166.4);
// pillar 3 — bank statements & tax records
pillar(3, 168.55, 191.3, 171.5);
tl.fromTo('#bs', { opacity: 0, y: 80, rotation: -3 }, { opacity: 1, y: 0, rotation: -1.5, duration: .6, ease: 'power3.out' }, 172.0); S('page', 172.0, .55);
tl.fromTo('#tx', { opacity: 0, y: 80, rotation: 4 }, { opacity: 1, y: 0, rotation: 2.5, duration: .6, ease: 'power3.out' }, 173.2); S('page', 173.2, .5);
tl.fromTo('#scan', { top: 150 }, { top: 470, duration: 1.2, ease: 'sine.inOut', yoyo: true, repeat: 1 }, 174.0); S('scan', 174.0, .45);
tl.fromTo('#vf', { opacity: 0, scale: 2 }, { opacity: 1, scale: 1, duration: .3, ease: 'power4.in' }, 176.4); S('stamp', 176.7, .65);
[['#q0', 178.7], ['#q1', 184.0]].forEach(([id, t]) => { tl.fromTo(id, { opacity: 0, x: -50 }, { opacity: 1, x: 0, duration: .55, ease: 'power3.out' }, t); S('swoosh_up', t, .35); });
tl.to('#q0', { opacity: 0, x: 50, duration: .35, ease: 'power2.in' }, 183.6);

// SCENE 5 — reality check
wipe(191.0);
scene('#s5', 191.45, 216.45);
tl.fromTo('#r0', { opacity: 0, letterSpacing: '30px' }, { opacity: 1, letterSpacing: '12px', duration: .6, ease: 'power3.out' }, 191.5); S('ping', 191.6, .45);
rise('#r1', 193.7, .05, .6); S('impact_soft', 193.9, .65);
[199.7, 202.7, 205.0, 207.6, 210.0].forEach((t, i) => { const f = $$('#s5 .flag')[i];
  tl.fromTo(f, { opacity: 0, x: -50 }, { opacity: 1, x: 0, duration: .45, ease: 'power3.out' }, t);
  tl.fromTo(f.querySelector('i'), { scale: .2 }, { scale: 1, duration: .4, ease: 'back.out(2.6)' }, t); S('tick', t + .05, .3); });
rise('#r1b', 212.5, .05); S('impact_soft', 212.6, .5);
scene('#s5b', 216.5, 242.9);
rise('#r2', 216.6, .06, .6); S('impact_soft', 216.8, .6);
rise('#r3', 220.2, .04); S('swoosh_up', 220.2, .35);
[[221.0, 0], [221.3, 1], [223.6, 2]].forEach(([t, k]) => tl.fromTo($$('#r3 .hl')[k], { '--k': 0 }, { '--k': 1, duration: .45, ease: 'power2.out' }, t));
rise('#r4', 226.3, .05); S('whoosh', 226.3, .2);
[232.4, 233.3, 234.8, 235.8, 237.6].forEach((t, i) => {
  tl.fromTo(`#r5${i}`, { opacity: 0, y: 30, scale: .85 }, { opacity: 1, y: 0, scale: 1, duration: .45, ease: 'back.out(2)' }, t); S('pop', t + .03, .5); });
rise('#r6', 239.9, .04); S('shimmer', 239.9, .3);

// SCENE 6 — OrbisNexa positioning
wipe(242.75);
scene('#s6', 243.2, 276.85);
tl.fromTo('#o0', { opacity: 0, letterSpacing: '30px' }, { opacity: 1, letterSpacing: '12px', duration: .6, ease: 'power3.out' }, 243.25); S('swoosh_up', 243.25, .35);
rise('#o1', 245.4, .06); S('impact_soft', 245.7, .6);
rise('#o2', 249.6, .04, .5); S('swoosh_up', 249.6, .3);
[['#j0', 267.3], ['#ja0', 268.9], ['#j1', 269.7], ['#ja1', 271.3], ['#j2', 272.0]].forEach(([id, t]) => {
  if (id.startsWith('#ja')) tl.to(id, { scaleX: 1, duration: .4, ease: 'power2.out' }, t);
  else { tl.fromTo(id, { opacity: 0, y: 40 }, { opacity: 1, y: 0, duration: .5, ease: 'back.out(1.8)' }, t); S('pop', t + .05, .55); } });
rise('#o3', 273.6, .05); S('ding', 273.8, .45);

// SCENE 7 — call to action
scene('#s7', 277.0, 294.6);
rise('#k1', 277.0, .07, .65); S('whoosh', 277.0, .45); S('impact_soft', 277.3, .7);
rise('#k2', 281.4, .04); S('swoosh_up', 281.4, .35); hl('#k2', 284.4);
rise('#k3', 288.4, .04); S('shimmer', 288.4, .4);
tl.fromTo('#k3', { scale: 1 }, { scale: 1.04, duration: 1.2, yoyo: true, repeat: 1, ease: 'sine.inOut' }, 290.4);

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
// "contact us now": the numbers pulse on the last line of the narration
tl.to('#enum span', { scale: 1.07, duration: .3, yoyo: true, repeat: 1, stagger: .12, ease: 'power2.out' }, 299.4); S('ping', 299.45, .5);

// runs of Latin words (OrbisNexa Consultancy, Source of Income …) are isolated as one left-to-right group
const LAT = w => !/[\u0600-\u06FF]/.test(w.replace(/[۔،؟…]/g, ''));
const capHTML = ws => { let out = [], run = [];
  const flush = () => { if (run.length) { out.push(`<bdi dir="ltr">${run.join(' ')}</bdi>`); run = []; } };
  ws.forEach(([w]) => {
    if (!LAT(w)) { flush(); out.push(`<span>${w}</span>`); return; }
    const m = w.match(/^(.*?)([۔،؟…]*)$/); run.push(`<span>${m[1]}</span>`);
    if (m[2]) { flush(); out[out.length - 1] += `<i style="font-style:normal">${m[2]}</i>`; }   // Urdu stop stays on the RTL side
  });
  flush(); return out.join(' '); };
// CAPTIONS — the exact script, word-synced to the recording (captions.js, built by tools/captions.py)
$('#caps').innerHTML = window.CAPS.map((c, i) => `<div class="cap" id="cap${i}"${/[\u0600-\u06FF]/.test(c.w.map(x => x[0]).join('')) ? '' : ' style="direction:ltr"'}>${capHTML(c.w)}</div>`).join('');
window.CAPS.forEach((c, i) => {
  const el = $(`#cap${i}`), sp = $$('span', el);
  tl.fromTo(el, { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: .16, ease: 'power2.out' }, c.t0);
  tl.to(el, { opacity: 0, duration: .12, ease: 'power1.in' }, c.t1 - .12);
  let prev = c.t0 - .01;
  c.w.forEach(([, wt], k) => {
    const t = Math.max(wt, prev + .02); prev = t;          // word times strictly increasing
    if (k > 0) tl.set(sp[k - 1], { color: '#ffffff' }, t);
    tl.set(sp[k], { color: '#5cbcff' }, t);
  });
});

window.renderAt = t => { tl.seek(t, false); return true; };
window.ready = (async () => { await document.fonts.ready;
  await Promise.all(['700 52px NU', '900 100px BC', '800 100px BC', '700 60px P', '600 40px P', '500 30px P'].map(f => document.fonts.load(f, f.includes('NU') ? 'اردو' : 'A')));
  await Promise.all($$('img').map(i => i.decode().catch(() => console.error('img fail ' + i.src)))); tl.seek(0); return true; })();
