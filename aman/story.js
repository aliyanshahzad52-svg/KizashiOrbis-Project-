// OrbisNexa · Meet Aman — story reel. Every animation registers its sound in window.SFX.
const $ = s => document.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
window.SFX = []; const S = (k, t, g = 1) => window.SFX.push([k, +t.toFixed(3), g]);
const I = {
  phone: 'M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1A17 17 0 0 1 3 4c0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.3 0 .7-.2 1z',
  wa: 'M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm5.3 14.2c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .2-3.3-.7-2.8-1.1-4.5-3.9-4.7-4.1-.1-.2-1.1-1.5-1.1-2.8 0-1.4.7-2 1-2.3.2-.3.5-.3.7-.3h.5c.2 0 .4 0 .6.5l.8 2c.1.2.1.3 0 .5l-.4.6-.3.4c-.1.1-.3.3-.1.6.1.3.7 1.2 1.6 1.9 1.1 1 2 1.3 2.3 1.4.3.1.4.1.6-.1l.8-1c.2-.3.4-.2.6-.1l1.9.9c.3.1.5.2.5.3.1.2.1.7-.1 1.2z',
  pin: 'M12 2a7 7 0 0 0-7 7c0 5.2 7 13 7 13s7-7.8 7-13a7 7 0 0 0-7-7zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5z',
};
const svg = k => `<svg viewBox="0 0 24 24"><path d="${I[k]}"/></svg>`;
$$('.ic.p').forEach(e => e.innerHTML = svg('phone')); $$('.ic.wa').forEach(e => e.innerHTML = svg('wa')); $$('.ic.pin').forEach(e => e.innerHTML = svg('pin'));
const W = t => t.split(' ').map(w => { let c = ''; if (/^_.*_[.,?!…]*$/.test(w)) { c = 'o'; w = w.replace(/_/g, ''); } return `<span class="w"><span class="${c}">${w}</span></span>`; }).join(' ');
const arrow = (id, d, head, color = '#0b1f45', sw = 5, dash = '') => `<svg class="abs" id="${id}" width="1080" height="1350" style="left:0;top:0;overflow:visible">
  <path class="ln" d="${d}" fill="none" stroke="${color}" stroke-width="${sw}" stroke-linecap="round" ${dash ? `stroke-dasharray="${dash}"` : ''}/>
  <path class="hd" d="${head}" fill="none" stroke="${color}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
const wave = `<svg class="abs wave" width="1080" height="1350" style="left:0;top:0"><path d="M0 1010 C 90 990 140 1080 210 1150 C 290 1230 420 1250 560 1350 H0Z" fill="#5cbcff" opacity=".55"/>
  <path d="M0 1080 C 80 1070 130 1150 200 1210 C 270 1270 380 1290 470 1350 H0Z" fill="#1b86d6" opacity=".75"/><path d="M0 1160 C 70 1160 120 1230 180 1270 C 240 1310 320 1330 380 1350 H0Z" fill="#0a4f9e"/></svg>`;

$('#scenes').innerHTML = `
<div class="scn" id="s1">${wave}
  <div class="abs grunge" id="ma" style="left:0;width:1080px;text-align:center;top:150px">Meet Aman</div>
  ${arrow('a1', 'M262 360 C 240 420 250 470 300 480 C 350 490 330 420 290 440 C 250 470 290 540 390 540', 'M370 522 L393 540 L366 552')}
  <img class="img" id="p1" src="assets/p1.png" style="left:250px;top:430px;width:780px">
  <div class="abs hand" id="dr" style="left:630px;top:390px;font-size:40px">aur iska dream hai</div>
  <div class="abs serif" id="sa" style="left:660px;top:452px">Study<br>Abroad</div>
</div>
<div class="scn" id="s2">${wave}
  <img class="img" id="p2" src="assets/p2.png" style="left:640px;top:96px;width:400px">
  <div class="abs grunge" id="am" style="left:70px;top:300px;font-size:200px;text-transform:none">Aman</div>
  <div class="abs hand" id="fc" style="left:76px;top:500px;font-size:48px">ka focus clear hai…</div>
  <svg class="abs" id="deg" width="230" height="200" viewBox="0 0 230 200" style="left:180px;top:640px">
    <rect x="18" y="40" width="190" height="130" rx="10" fill="#fff" stroke="#0b1f45" stroke-width="5"/>
    <path d="M44 76 H180 M44 102 H160 M44 128 H130" stroke="#5cbcff" stroke-width="8" stroke-linecap="round"/>
    <circle cx="170" cy="150" r="24" fill="#1b86d6"/><path d="M158 170 l-8 26 l20 -10 l20 10 l-8 -26" fill="#0a4f9e"/>
    <polygon points="115,0 175,22 115,44 55,22" fill="#0b1f45"/><path d="M150 22 V44" stroke="#f7c948" stroke-width="4"/></svg>
  ${arrow('a2', 'M690 760 C 650 690 560 690 480 740', 'M500 712 L474 744 L512 752', '#0b1f45', 9)}
  <div class="abs hand" id="fd" style="left:660px;top:770px">foreign<br>degree</div>
  ${arrow('a3', 'M640 960 C 700 1010 780 980 760 930 C 740 880 680 930 740 990 C 800 1050 900 1050 980 1020', 'M948 996 L984 1018 L950 1046', '#0b1f45', 9)}
  <div class="abs hand" id="bc" style="left:820px;top:1080px">better<br>career</div>
</div>
<div class="scn" id="s3">
  <div class="abs h1 n" id="hw" style="left:70px;top:120px;font-size:84px">${W('He wants to')}</div>
  <div class="abs h1 o" id="sab" style="left:70px;top:210px;font-size:130px">${W('study abroad')}</div>
  <svg class="abs" id="globe" width="620" height="620" viewBox="0 0 620 620" style="left:20px;top:560px">
    <circle cx="310" cy="310" r="260" fill="#e8f3fe"/><g fill="none" stroke="#5cbcff" stroke-width="3">${[60, 130, 200, 260].map(r => `<ellipse cx="310" cy="310" rx="${r}" ry="260"/>`).join('')}
    ${[-180, -90, 0, 90, 180].map(d => `<ellipse cx="310" cy="${310 + d}" rx="${Math.sqrt(260 * 260 - d * d).toFixed(0)}" ry="${(Math.sqrt(260 * 260 - d * d) * .16).toFixed(0)}"/>`).join('')}</g>
    <circle cx="310" cy="310" r="260" fill="none" stroke="#1b86d6" stroke-width="6"/></svg>
  <img class="img" id="p3" src="assets/p3.png" style="left:120px;top:470px;width:430px">
  ${arrow('a4', 'M540 690 C 500 630 540 590 580 610 C 620 630 580 690 540 670 C 590 750 640 765 690 748', 'M664 734 L694 747 L670 767', '#1b86d6', 5, '4 10')}
  <div class="abs" id="bw" style="left:720px;top:720px;font:600 66px/1 P;color:var(--azure)">${W('But wait…')}</div>
  <svg class="abs" id="ul" width="200" height="30" style="left:760px;top:800px"><path d="M6 18 C 60 6 130 8 194 14" stroke="#1b86d6" stroke-width="6" fill="none" stroke-linecap="round"/></svg>
  <div class="abs h2" id="hf" style="left:700px;top:850px;color:var(--navy)">His family has</div>
  <div class="abs" id="bc2" style="left:690px;top:916px"><span class="tag">one <b>big</b> concern</span></div>
</div>
<div class="scn" id="s4">
  <div class="abs" id="fp" style="left:0;width:1080px;text-align:center;top:180px;font:700 38px/1.2 P;color:var(--navy)">For his parents, the biggest question is</div>
  <div class="abs h1 o" id="ca" style="left:0;width:1080px;text-align:center;top:232px;font-size:104px">${W('Can we afford it?')}</div>
  <div class="bub" id="b1" style="left:50px;top:400px;width:420px;height:340px;overflow:hidden">
    <svg width="420" height="340" style="position:absolute"><rect width="420" height="340" fill="#e8f3fe"/>
      <path d="M0 260 h40 v-60 h30 v-40 h12 v40 h40 v-90 l14 -30 l14 30 v90 h30 v-50 h40 v70 h50 v-110 h20 v-20 h10 v20 h20 v110 h40 v-40 h70 V340 H0Z" fill="#9fcdf5"/></svg>
    <img src="assets/p3.png" style="position:absolute;left:120px;top:24px;width:230px"></div>
  <div class="bub" id="b2" style="left:610px;top:400px;width:420px;height:340px;display:grid;place-items:center">
    <svg width="300" height="260" viewBox="0 0 300 260"><path d="M110 60 h80 l-10 -30 h-60z" fill="#c9a56b"/><path d="M60 100 C 30 160 40 240 150 244 C 260 240 270 160 240 100 C 220 70 80 70 60 100z" fill="#d9b47a" stroke="#a8844c" stroke-width="5"/>
      <path d="M108 62 C 130 80 170 80 192 62" stroke="#8a6a38" stroke-width="8" fill="none"/>
      <text x="150" y="188" text-anchor="middle" font-family="C" font-weight="900" font-size="78" fill="#6b4e22">Rs</text>
      ${[0, 1, 2].map(i => `<rect x="${8 + i * 10}" y="${190 - i * 22}" width="70" height="40" rx="5" fill="#cfe3c4" stroke="#6f9a5a" stroke-width="3"/>`).join('')}</svg></div>
  ${[[300, 760, 20], [330, 796, 13], [760, 760, 20], [730, 796, 13]].map(([x, y, r], i) => `<div class="bub dot" style="left:${x}px;top:${y}px;width:${r * 2}px;height:${r * 2}px"></div>`).join('')}
  <img class="img" id="p4" src="assets/p4.png" style="left:100px;top:830px;width:880px">
</div>
<div class="scn" id="s5">
  <div class="abs" id="tc" style="left:0;width:1080px;text-align:center;top:180px;font:600 46px/1.2 P;color:var(--navy)">Then they connected with</div>
  <div class="abs" id="on" style="left:0;width:1080px;text-align:center;top:240px;font:700 120px/1 P;letter-spacing:-3px"><span style="color:var(--navy)">Orbis</span><span class="o">Nexa</span></div>
  <svg class="abs" id="rl" width="560" height="20" style="left:260px;top:386px"><path d="M0 10 H560" stroke="#5cbcff" stroke-width="2"/><circle cx="280" cy="10" r="8" fill="#1b86d6"/></svg>
  <div class="abs" id="us" style="left:0;width:1080px;text-align:center;top:420px;font:600 38px/1.35 P;color:var(--navy)">and understood the <span class="o">right countries, courses,<br>scholarships,</span> and <span class="o">admission options.</span></div>
  <img class="img" id="p5" src="assets/p5.png" style="left:140px;top:590px;width:800px">
</div>
<div class="scn" id="s6">
  <div class="abs" id="na" style="left:0;width:1080px;text-align:center;top:190px;font:700 48px/1.2 P;color:var(--navy)">Now Aman and his family feel</div>
  <div class="abs h1 o" id="cc" style="left:0;width:1080px;text-align:center;top:256px;font-size:80px">${W('clear, confident, and ready')}</div>
  <div class="abs" id="fj" style="left:0;width:1080px;text-align:center;top:360px;font:700 52px/1.2 P;color:var(--navy)">for his <span class="o">study abroad journey.</span></div>
  <img class="img" id="p6" src="assets/p6.png" style="left:130px;top:490px;width:820px">
</div>
<div class="scn" id="s7">
  <div class="abs" id="pan" style="left:100px;top:0;width:880px;height:1350px;background:linear-gradient(180deg,#1b86d6,#0a4f9e)"></div>
  <div class="abs" id="cir" style="left:-110px;top:-640px;width:1300px;height:1300px;border-radius:50%;background:#0b1f45"></div>
  <div class="abs" id="lgw" style="left:390px;top:300px;width:300px;height:300px;border-radius:50%;background:#fff;display:grid;place-items:center;box-shadow:0 20px 50px rgba(0,0,0,.35)"><img src="assets/logo.png" style="width:236px"></div>
  <div class="abs" id="q1" style="left:140px;width:800px;text-align:center;top:720px;font:600 46px/1.32 P;color:#fff">Planning to study abroad but confused about fees, scholarships, or admission?</div>
  <div class="abs" id="tt" style="left:0;width:1080px;text-align:center;top:960px;font:600 62px/1 P;color:#fff">Talk to</div>
  <div class="abs" id="ot" style="left:0;width:1080px;text-align:center;top:1048px"><span style="display:inline-block;padding:14px 40px 18px;border-radius:24px;background:#f7c948;color:#0b1f45;font:700 66px/1.1 P">OrbisNexa today</span></div>
</div>`;

// ---------------------------------------------------------------- timeline
// scene starts locked to the English voice-over (faster-whisper word timings)
const SC = [0, 6.45, 11.55, 17.1, 23.1, 31.6, 38.9], END = 45.5, DUR = END + 6.6;
window.DUR = DUR;
const tl = gsap.timeline({ paused: true });
tl.set({}, {}, DUR);
tl.fromTo('#grid', { backgroundPosition: '0px 0px' }, { backgroundPosition: '-128px -128px', duration: DUR, ease: 'none' }, 0);
const rise = (sel, t, st = .06, du = .6) => tl.fromTo(`${sel} .w > span`, { yPercent: 110 }, { yPercent: 0, duration: du, stagger: st, ease: 'power4.out' }, t);
const fade = (sel, t, y = 24, du = .55) => tl.fromTo(sel, { opacity: 0, y }, { opacity: 1, y: 0, duration: du, ease: 'power3.out' }, t);
const draw = (id, t, du = .9) => { const ln = $(`#${id} .ln`), L = ln.getTotalLength();
  tl.fromTo(ln, { strokeDasharray: ln.getAttribute('stroke-dasharray') ? null : L, strokeDashoffset: L }, { strokeDashoffset: 0, duration: du, ease: 'power2.inOut' }, t);
  tl.fromTo(`#${id} .hd`, { opacity: 0 }, { opacity: 1, duration: .2 }, t + du - .1); S('scan', t, .14); };
const scene = (id, a, b) => { tl.set(id, { visibility: 'visible', opacity: 1 }, a); tl.set(id, { visibility: 'hidden' }, b); };
const wipe = t => { tl.fromTo('#wA', { x: 1300 }, { x: -1800, duration: .85, ease: 'power3.inOut' }, t);
  tl.fromTo('#wB', { x: 1300 }, { x: -1800, duration: .85, ease: 'power3.inOut' }, t + .07); S('whoosh', t + .05, .4); };
const pop = (sel, t, from = { opacity: 0, y: 70, scale: .94 }) => tl.fromTo(sel, from, { opacity: 1, y: 0, x: 0, scale: 1, duration: .8, ease: 'power3.out' }, t);
const breathe = (sel, t, d) => tl.to(sel, { scale: 1.025, transformOrigin: '50% 100%', duration: d, ease: 'sine.inOut' }, t);

tl.fromTo('#logo', { opacity: 0, y: -20 }, { opacity: 1, y: 0, duration: .6, ease: 'power3.out' }, .1);
tl.fromTo('#strip', { opacity: 0, y: 60 }, { opacity: 1, y: 0, duration: .6, ease: 'power3.out' }, .4); S('swoosh_up', .4, .25);

// 1 — Meet Aman
scene('#s1', 0, SC[1]);
tl.fromTo('#s1 .wave path', { x: -500 }, { x: 0, duration: 1.0, stagger: .1, ease: 'power3.out' }, .2);
tl.fromTo('#ma', { scale: 1.6, opacity: 0, filter: 'url(#rough) blur(10px)' }, { scale: 1, opacity: 1, filter: 'url(#rough) blur(0px)', duration: .55, ease: 'expo.out' }, .5);
S('punch', .55, .5); S('sub_drop', .55, .3);
draw('a1', 1.2); pop('#p1', 1.5, { opacity: 0, x: -120, scale: .96 }); S('whoosh', 1.5, .3);
fade('#dr', 2.4); S('swoosh_up', 2.4, .25);
tl.fromTo('#sa', { opacity: 0, x: 60 }, { opacity: 1, x: 0, duration: .7, ease: 'power3.out' }, 2.8); S('chime', 2.95, .25);
tl.to('#p1', { rotation: -1.2, transformOrigin: '40% 90%', duration: 1.6, yoyo: true, repeat: 1, ease: 'sine.inOut' }, 3.4);
// 2 — focus clear
wipe(SC[1] - .45); scene('#s2', SC[1], SC[2]);
pop('#p2', SC[1] + .1, { opacity: 0, y: -60, scale: .96 }); S('page', SC[1] + .2, .3);
tl.fromTo('#am', { opacity: 0, x: -80 }, { opacity: 1, x: 0, duration: .6, ease: 'power3.out' }, SC[1] + .5); S('impact_soft', SC[1] + .6, .35);
fade('#fc', SC[1] + 1.1);
tl.fromTo('#deg', { opacity: 0, scale: .4, rotation: -20 }, { opacity: 1, scale: 1, rotation: 0, duration: .55, ease: 'back.out(2)' }, SC[1] + 1.9); S('pop', SC[1] + 2.0, .35);
draw('a2', SC[1] + 2.4, .6); fade('#fd', SC[1] + 2.8); S('click', SC[1] + 2.85, .2);
draw('a3', SC[1] + 3.5, 1.0); fade('#bc', SC[1] + 4.4); S('ding', SC[1] + 4.45, .3);
// 3 — wants to study abroad … but wait
wipe(SC[2] - .45); scene('#s3', SC[2], SC[3]);
rise('#hw', SC[2] + .1, .07); rise('#sab', SC[2] + .5, .08, .7); S('impact_soft', SC[2] + .7, .4);
tl.fromTo('#globe', { opacity: 0, scale: .6, rotation: -30 }, { opacity: 1, scale: 1, rotation: 0, duration: .9, ease: 'power3.out' }, SC[2] + 1.1);
pop('#p3', SC[2] + 1.4); S('whoosh', SC[2] + 1.4, .3);
tl.to('#globe', { rotation: 25, duration: 4, ease: 'none' }, SC[2] + 2.0);
draw('a4', SC[2] + 2.3, .8);
rise('#bw', SC[2] + 3.0, .1); S('punch', SC[2] + 3.05, .35);
tl.fromTo('#ul path', { strokeDasharray: 200, strokeDashoffset: 200 }, { strokeDashoffset: 0, duration: .4 }, SC[2] + 3.4);
fade('#hf', SC[2] + 3.8); tl.fromTo('#bc2', { opacity: 0, scale: .6 }, { opacity: 1, scale: 1, duration: .45, ease: 'back.out(2.2)' }, SC[2] + 4.3); S('stamp', SC[2] + 4.45, .4);
// 4 — can we afford it?
wipe(SC[3] - .45); scene('#s4', SC[3], SC[4]);
fade('#fp', SC[3] + .1); rise('#ca', SC[3] + .5, .07, .65); S('impact_soft', SC[3] + .7, .4);
pop('#p4', SC[3] + 1.1); S('whoosh', SC[3] + 1.1, .25);
$$('#s4 .dot').forEach((d, i) => { tl.fromTo(d, { opacity: 0, scale: 0 }, { opacity: 1, scale: 1, duration: .3, ease: 'back.out(2)' }, SC[3] + 2.0 + (i % 2) * .15 + (i > 1 ? .9 : 0)); });
tl.fromTo('#b1', { opacity: 0, scale: .3 }, { opacity: 1, scale: 1, duration: .55, ease: 'back.out(1.8)' }, SC[3] + 2.35); S('pop', SC[3] + 2.4, .35);
tl.fromTo('#b2', { opacity: 0, scale: .3 }, { opacity: 1, scale: 1, duration: .55, ease: 'back.out(1.8)' }, SC[3] + 3.25); S('chaching', SC[3] + 3.35, .3);
tl.to(['#b1', '#b2'], { y: -10, duration: 1.2, yoyo: true, repeat: 1, ease: 'sine.inOut', stagger: .3 }, SC[3] + 3.9);
// 5 — connected with OrbisNexa
wipe(SC[4] - .45); scene('#s5', SC[4], SC[5]);
fade('#tc', SC[4] + .1);
tl.fromTo('#on', { opacity: 0, scale: 1.4, filter: 'blur(12px)' }, { opacity: 1, scale: 1, filter: 'blur(0px)', duration: .6, ease: 'expo.out' }, SC[4] + .6); S('impact_soft', SC[4] + .7, .45); S('shimmer', SC[4] + .8, .25);
tl.fromTo('#rl', { scaleX: 0 }, { scaleX: 1, duration: .6, ease: 'power3.out' }, SC[4] + 1.2);
fade('#us', SC[4] + 1.6); S('swoosh_up', SC[4] + 1.6, .25);
pop('#p5', SC[4] + 2.2); S('ding', SC[4] + 2.6, .3);
// 6 — clear, confident, ready
wipe(SC[5] - .45); scene('#s6', SC[5], SC[6]);
fade('#na', SC[5] + .1); rise('#cc', SC[5] + .5, .1, .6); S('chime', SC[5] + .7, .3);
fade('#fj', SC[5] + 1.3);
pop('#p6', SC[5] + 1.8); S('whoosh', SC[5] + 1.8, .25); S('sparkle', SC[5] + 2.6, .3);
breathe('#p6', SC[5] + 2.6, 3.0);
// 7 — CTA panel
wipe(SC[6] - .45); scene('#s7', SC[6], END + .05); tl.set('#logo', { opacity: 0 }, SC[6]);
tl.fromTo('#pan', { scaleY: 0, transformOrigin: '50% 100%' }, { scaleY: 1, duration: .6, ease: 'power3.out' }, SC[6] + .05);
tl.fromTo('#cir', { y: -700 }, { y: 0, duration: .8, ease: 'power3.out' }, SC[6] + .2); S('impact_soft', SC[6] + .6, .4);
tl.fromTo('#lgw', { opacity: 0, scale: .3, rotation: -180 }, { opacity: 1, scale: 1, rotation: 0, duration: .8, ease: 'back.out(1.6)' }, SC[6] + .7); S('pop', SC[6] + 1.1, .35);
fade('#q1', SC[6] + 1.5); S('swoosh_up', SC[6] + 1.5, .25);
fade('#tt', SC[6] + 2.8);
tl.fromTo('#ot span', { opacity: 0, scale: .5 }, { opacity: 1, scale: 1, duration: .5, ease: 'back.out(2.2)' }, SC[6] + 3.2); S('stamp', SC[6] + 3.35, .45);
tl.to('#ot span', { scale: 1.05, duration: .35, yoyo: true, repeat: 3, ease: 'sine.inOut' }, SC[6] + 3.9);

// ENDING — white card, logo comes down from the top with a full turn into the centre, contacts underneath
S('reverse_swell', END - 1.15, .25);
tl.to(['#strip', '#logo'], { opacity: 0, duration: .35 }, END - .35);
tl.to('#white', { y: 0, duration: .6, ease: 'power3.inOut' }, END); S('whoosh', END, .35);
tl.fromTo('#elogo', { opacity: 1, y: -1000, rotation: -360, scale: .55 }, { y: 0, rotation: 0, scale: 1, duration: 1.4, ease: 'power3.out' }, END + .3); S('swoosh_up', END + .3, .4);
S('impact_soft', END + 1.25, .6); S('sub_drop', END + 1.25, .3); S('shimmer', END + 1.3, .3);
$$('.num').forEach((el, i) => { const t = END + 1.9 + i * .3;
  tl.fromTo(el, { opacity: 0, y: 30, filter: 'blur(8px)' }, { opacity: 1, y: 0, filter: 'blur(0px)', duration: .45, ease: 'power3.out' }, t);
  tl.fromTo($$('.ic', el), { scale: .3 }, { scale: 1, duration: .45, stagger: .07, ease: 'back.out(2.2)' }, t); S('pop', t + .05, .35); });
tl.fromTo('#eaddr', { opacity: 0, y: 26, filter: 'blur(8px)' }, { opacity: 1, y: 0, filter: 'blur(0px)', duration: .5, ease: 'power3.out' }, END + 2.6);
tl.fromTo('#eaddr .ic', { scale: .2 }, { scale: 1, duration: .5, ease: 'back.out(2.4)' }, END + 2.6); S('pop', END + 2.65, .35);
tl.to('#elogo', { y: -10, duration: 4, ease: 'sine.inOut' }, END + 1.8);

// captions
$('#caps').innerHTML = window.CAPS.map((c, i) => `<div class="cap" id="cap${i}">${c.w.map(([w]) => `<span>${w}</span>`).join(' ')}</div>`).join('');
window.CAPS.forEach((c, i) => { const el = $(`#cap${i}`), sp = $$('span', el);
  tl.fromTo(el, { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: .15, ease: 'power2.out' }, Math.max(.05, c.t0));
  tl.to(el, { opacity: 0, duration: .12 }, Math.min(c.t1, END - .1) - .12);
  let prev = c.t0 - .01;
  c.w.forEach(([, wt], k) => { const t = Math.max(wt, prev + .02); prev = t;
    if (k > 0) tl.set(sp[k - 1], { color: '#ffffff' }, t); tl.set(sp[k], { color: '#5cbcff' }, t); }); });

window.renderAt = t => { tl.seek(t, false); return true; };
window.ready = (async () => { await document.fonts.ready;
  await Promise.all(['900 100px C', '500 100px B', '700 60px P', '600 40px P', '500 20px P'].map(f => document.fonts.load(f, 'A')));
  await Promise.all($$('img').map(i => i.decode().catch(() => {}))); tl.seek(0); return true; })();
