// OrbisNexa · Visa interview: the key questions. Every animation registers its matching sound in window.SFX.
const $ = s => document.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
window.SFX = []; const S = (k, t, g = 1) => window.SFX.push([k, +t.toFixed(3), g]);
const I = {
  check: 'M9 16.2 4.8 12l-1.4 1.4L9 19 21 7l-1.4-1.4z',
  cross: 'M19 6.4 17.6 5 12 10.6 6.4 5 5 6.4 10.6 12 5 17.6 6.4 19 12 13.4 17.6 19 19 17.6 13.4 12z',
  flag: 'M5 3h2v18H5zm3 1h10l-2.5 4L18 12H8z',
  save: 'M6 2h12a1 1 0 0 1 1 1v19l-7-4-7 4V3a1 1 0 0 1 1-1z',
  chat: 'M4 3h16a2 2 0 0 1 2 2v11a2 2 0 0 1-2 2H8l-5 4V5a2 2 0 0 1 2-2zm3 7a1.5 1.5 0 1 0 0 .01zm5 0a1.5 1.5 0 1 0 0 .01zm5 0a1.5 1.5 0 1 0 0 .01z',
  bulb: 'M12 2a7 7 0 0 0-4 12.7V17a1 1 0 0 0 1 1h6a1 1 0 0 0 1-1v-2.3A7 7 0 0 0 12 2zM9 20h6v1a1 1 0 0 1-1 1h-4a1 1 0 0 1-1-1z',
  phone: 'M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1A17 17 0 0 1 3 4c0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.3 0 .7-.2 1z',
  pin: 'M12 2a7 7 0 0 0-7 7c0 5.2 7 13 7 13s7-7.8 7-13a7 7 0 0 0-7-7zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5z',
  wa: 'M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm5.3 14.2c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .2-3.3-.7-2.8-1.1-4.5-3.9-4.7-4.1-.1-.2-1.1-1.5-1.1-2.8 0-1.4.7-2 1-2.3.2-.3.5-.3.7-.3h.5c.2 0 .4 0 .6.5l.8 2c.1.2.1.3 0 .5l-.4.6-.3.4c-.1.1-.3.3-.1.6.1.3.7 1.2 1.6 1.9 1.1 1 2 1.3 2.3 1.4.3.1.4.1.6-.1l.8-1c.2-.3.4-.2.6-.1l1.9.9c.3.1.5.2.5.3.1.2.1.7-.1 1.2z',
};
const svg = k => `<svg viewBox="0 0 24 24"><path d="${I[k]}"/></svg>`;
$$('.ph').forEach(e => e.innerHTML = svg('phone')); $$('.pin').forEach(e => e.innerHTML = svg('pin')); $$('.ic.wa').forEach(e => e.innerHTML = svg('wa'));
const W = t => t.split(' ').map(w => { let c = ''; if (/^_.*_[.,?!]*$/.test(w)) { c = 'sky'; w = w.replace(/_/g, ''); } return `<span class="w"><span class="${c}">${w}</span></span>`; }).join(' ');

// ---------------------------------------------------------------- content
const Q = [
  { q: 'Why pursue a Master’s degree now?', s: 'They want to see a logical career progression.', l: 'Strong answers explain',
    good: ['Your academic background', 'Skills or knowledge you want to gain', 'Why this programme fits your future plans'],
    bad: ['“I just want to study abroad.”', '“Life is better there.”'] },
  { q: 'Why did you choose this university?', s: 'Your decision should be backed by research.', l: 'Good responses mention',
    good: ['Course relevance', 'Faculty or curriculum strengths', 'How it supports your long-term goals'],
    note: ['flag', 'Simply saying “It has a high ranking” is rarely enough.'] },
  { q: 'How will you pay for your education?', s: 'This checks your financial preparedness.', l: 'Officers may verify',
    good: ['Your sponsor or funding source', 'Availability of sufficient funds', 'Whether your documents support your explanation'],
    note: ['bulb', 'Inconsistent information can raise concerns.'] },
  { q: 'What do your parents or sponsors do?', s: 'This helps validate your financial profile.', l: 'They often compare',
    good: ['Family income and occupation', 'Ability to support your studies', 'Information in affidavits and bank records'],
    note: ['bulb', 'Every detail should tell the same story.'] },
];
const qScene = (d, k) => `<div class="scn" id="q${k}">
  <div class="abs tab l" style="top:236px"></div><div class="abs tab r" style="top:236px"></div>
  <div class="abs qn" style="top:238px">Question <b>#${k + 1}</b></div>
  <div class="abs col" style="left:100px;top:420px;width:880px;display:flex;flex-direction:column;gap:24px">
    <div class="qt">${W(d.q)}</div>
    <div class="qs">${d.s}</div>
    <div class="ql" style="margin-top:14px">${d.l}:</div>
    ${d.good.map(t => `<div class="row"><i>${svg('check')}</i><span>${t}</span></div>`).join('')}
    ${d.bad ? `<div class="ql" style="margin-top:18px;color:#ff9b9b">Weak reasons:</div>${d.bad.map(t => `<div class="row x"><i>${svg('cross')}</i><span>${t}</span></div>`).join('')}` : ''}
    ${d.note ? `<div class="note" style="margin-top:30px"><i>${svg(d.note[0])}</i><span>${d.note[1]}</span></div>` : ''}
  </div>
</div>`;
$('#scenes').innerHTML = `
<div class="scn" id="s0">
  <div class="abs c big" id="h1" style="top:470px">${W('Got your')}<br>${W('_visa_ _interview_')}<br>${W('scheduled?')}</div>
  <div class="abs c mid" id="h2" style="top:960px">${W('Don’t memorise')}</div>
  <div class="abs c mid" id="h3" style="top:1050px"><span class="pill">rehearsed answers.</span></div>
</div>
<div class="scn" id="s1">
  <div class="abs c big" id="b1" style="top:440px;font-size:112px">${W('Build a')} ${W('_genuine_ _and_')}<br>${W('_convincing_')} ${W('story.')}</div>
  <div class="abs c mid" id="b2" style="top:900px;font-weight:600;font-size:48px;color:var(--mute)">${W('Here are 4 key questions')}<br>${W('visa officers often ask —')}<br>${W('and what strong answers look like.')}</div>
  <svg class="abs" id="b3" style="left:500px;top:1260px" width="80" height="120" viewBox="0 0 24 36"><path d="M12 2v28M3 22l9 10 9-10" fill="none" stroke="#6cc4ff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>
</div>
${Q.map(qScene).join('')}
<div class="scn" id="wm">
  <div class="abs qn" id="wm0" style="top:300px;color:var(--sky);font-size:104px">What really matters</div>
  <div class="abs col" style="left:100px;top:480px;width:880px;display:flex;flex-direction:column;gap:46px">
    <div class="wm" id="wm1">Visa interviews are not designed to test perfect English.</div>
    <div class="wm" id="wm2">They are meant to assess your <em>credibility and intentions.</em></div>
    <div class="wm" id="wm3">When your education, experience and future plans <em>align</em>, your profile becomes much stronger.</div>
    <div class="wm" id="wm4" style="color:#ff9b9b">Confusing or inconsistent answers can reduce confidence.</div>
  </div>
</div>
<div class="scn" id="cta">
  <div class="abs c big" id="c1" style="top:430px;font-size:116px">${W('Prepare with')}<br>${W('_confidence._')}</div>
  <div class="abs c" id="c2" style="top:760px"><div class="note" style="position:static;width:auto;justify-content:center"><i>${svg('save')}</i><span>Save this post for your preparation.</span></div></div>
  <div class="abs c" id="c3" style="top:880px"><div class="note" style="position:static;width:auto;justify-content:center;text-align:left"><i>${svg('chat')}</i><span>Comment <b style="color:var(--sky)">VISA</b> or message <b style="color:var(--sky)">OrbisNexa</b><br>for expert guidance.</span></div></div>
  <div class="abs c" id="c4" style="top:1120px;text-align:center"><span class="pill" style="font:700 46px/1.4 P;padding:18px 46px">BOOK A FREE CONSULTATION</span></div>
</div>`;

// ---------------------------------------------------------------- timeline
const T0 = 12.2, QL = 8.6, WM = T0 + 4 * QL + .2, CTA = WM + 8.4, END = CTA + 5.6, DUR = END + 6.8;
window.DUR = DUR;
const tl = gsap.timeline({ paused: true });
tl.set({}, {}, DUR);
tl.fromTo('#grid', { backgroundPosition: '0px 0px' }, { backgroundPosition: '0px -360px', duration: DUR, ease: 'none' }, 0);
tl.fromTo('#glow', { scale: .9, opacity: .7 }, { scale: 1.15, opacity: 1, duration: 6, yoyo: true, repeat: 11, ease: 'sine.inOut' }, 0);
const rise = (sel, t, st = .06, du = .6) => tl.fromTo(`${sel} .w > span`, { yPercent: 110 }, { yPercent: 0, duration: du, stagger: st, ease: 'power4.out' }, t);
const scene = (id, a, b) => { tl.set(id, { visibility: 'visible', opacity: 1, y: 0, filter: 'blur(0px)' }, a);
  tl.to(id, { opacity: 0, y: -40, filter: 'blur(10px)', duration: .4, ease: 'power2.in' }, b - .4); tl.set(id, { visibility: 'hidden' }, b); };
const wipe = t => { tl.fromTo('#wA', { x: 1300 }, { x: -1800, duration: .85, ease: 'power3.inOut' }, t);
  tl.fromTo('#wB', { x: 1300 }, { x: -1800, duration: .85, ease: 'power3.inOut' }, t + .07); S('whoosh', t + .05, .5); };

// brand furniture
tl.fromTo('#logo', { opacity: 0, y: -24, scale: .9 }, { opacity: 1, y: 0, scale: 1, duration: .6, ease: 'power3.out' }, .1); S('swoosh_up', .1, .3);
tl.fromTo('#strip', { opacity: 0, y: 160 }, { opacity: 1, y: 0, duration: .7, ease: 'power3.out' }, .5); S('whoosh', .5, .3); S('click', .95, .25);
tl.fromTo('#strip .si', { scale: .3 }, { scale: 1, duration: .45, stagger: .08, ease: 'back.out(2.4)' }, .85);

// 0 — hook
scene('#s0', 0, 6.0);
rise('#h1', .55, .09, .7); S('sub_drop', .55, .35); S('swoosh_up', .6, .35); S('impact_soft', 1.3, .55);
rise('#h2', 2.9, .06); S('swoosh_up', 2.9, .3);
tl.fromTo('#h3 .pill', { scaleX: 0, opacity: 0 }, { scaleX: 1, opacity: 1, duration: .5, ease: 'power3.out' }, 3.6); S('stamp', 3.8, .45);
tl.to('#h3 .pill', { scale: 1.05, duration: .35, yoyo: true, repeat: 1, ease: 'sine.inOut' }, 4.6);
// 1 — build a story
wipe(5.6);
scene('#s1', 6.05, 11.9);
rise('#b1', 6.2, .07, .65); S('impact_soft', 6.5, .55); S('chime', 7.3, .3);
rise('#b2', 8.2, .03, .55); S('swoosh_up', 8.2, .3);
tl.fromTo('#b3', { opacity: 0, y: -30 }, { opacity: 1, y: 0, duration: .5, ease: 'power2.out' }, 9.9); S('pop', 9.95, .4);
tl.to('#b3', { y: 22, duration: .55, yoyo: true, repeat: 2, ease: 'sine.inOut' }, 10.4);

// 2-5 — the questions
Q.forEach((d, k) => {
  const a = T0 + k * QL, id = `#q${k}`;
  wipe(a - .45);
  scene(id, a, a + QL - .1);
  tl.fromTo(`${id} .tab.l`, { x: -140 }, { x: 0, duration: .55, ease: 'power3.out' }, a + .05);
  tl.fromTo(`${id} .tab.r`, { x: 320 }, { x: 0, duration: .55, ease: 'power3.out' }, a + .05);
  tl.fromTo(`${id} .qn`, { opacity: 0, x: -60 }, { opacity: 1, x: 0, duration: .55, ease: 'power3.out' }, a + .2); S('impact_soft', a + .3, .55); S('sub_drop', a + .3, .25);
  rise(`${id} .qt`, a + .6, .06, .6); S('swoosh_up', a + .6, .3);
  tl.fromTo(`${id} .qs`, { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: .5, ease: 'power2.out' }, a + 1.6);
  const labels = $$(`${id} .ql`), rows = $$(`${id} .row`), note = $(`${id} .note`);
  let t = a + 2.3;
  tl.fromTo(labels[0], { opacity: 0, x: -30 }, { opacity: 1, x: 0, duration: .4 }, t); S('click', t, .25); t += .4;
  rows.forEach(r => {
    if (r.classList.contains('x') && labels[1] && !r.previousElementSibling.classList.contains('row')) {
      t += .25; tl.fromTo(labels[1], { opacity: 0, x: -30 }, { opacity: 1, x: 0, duration: .4 }, t); S('click', t, .25); t += .4; }
    tl.fromTo(r, { opacity: 0, x: -80, scale: .96 }, { opacity: 1, x: 0, scale: 1, duration: .5, ease: 'back.out(1.5)' }, t);
    tl.fromTo($('i', r), { scale: 0, rotation: -60 }, { scale: 1, rotation: 0, duration: .4, ease: 'back.out(2.4)' }, t + .12);
    S(r.classList.contains('x') ? 'punch' : 'pop', t + .1, r.classList.contains('x') ? .35 : .45); S('tick', t + .15, .2);
    t += .5;
  });
  if (note) { tl.fromTo(note, { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: .55, ease: 'power3.out' }, t + .25); S('ding', t + .3, .35); }
});

// 6 — what really matters
wipe(WM - .45);
scene('#wm', WM, CTA - .1);
tl.fromTo('#wm0', { opacity: 0, x: -60 }, { opacity: 1, x: 0, duration: .55, ease: 'power3.out' }, WM + .15); S('impact_soft', WM + .25, .55);
['#wm1', '#wm2', '#wm3', '#wm4'].forEach((id, i) => { const t = WM + .9 + i * 1.6;
  tl.fromTo(id, { opacity: 0, y: 30, filter: 'blur(8px)' }, { opacity: 1, y: 0, filter: 'blur(0px)', duration: .6, ease: 'power3.out' }, t); S(i === 3 ? 'punch' : 'swoosh_up', t, i === 3 ? .3 : .3); });
S('shimmer', WM + 2.7, .25);

// 7 — call to action
wipe(CTA - .45);
scene('#cta', CTA, END + .05);
rise('#c1', CTA + .15, .08, .65); S('impact_soft', CTA + .4, .55); S('chime', CTA + .9, .3);
tl.fromTo('#c2', { opacity: 0, y: 26 }, { opacity: 1, y: 0, duration: .5, ease: 'power3.out' }, CTA + 1.3); S('pop', CTA + 1.35, .4);
tl.fromTo('#c3', { opacity: 0, y: 26 }, { opacity: 1, y: 0, duration: .5, ease: 'power3.out' }, CTA + 2.0); S('pop', CTA + 2.05, .4);
tl.fromTo('#c4 .pill', { scale: .6, opacity: 0 }, { scale: 1, opacity: 1, duration: .55, ease: 'back.out(2)' }, CTA + 2.8); S('stamp', CTA + 2.95, .45);
tl.to('#c4 .pill', { scale: 1.05, duration: .4, yoyo: true, repeat: 3, ease: 'sine.inOut' }, CTA + 3.6);

// ENDING — white card, the logo drops in from the top to the centre; numbers and office underneath
S('reverse_swell', END - 1.15, .3);
tl.to('#strip', { opacity: 0, y: 60, duration: .4, ease: 'power2.in' }, END - .4);
tl.to('#logo', { opacity: 0, y: -40, duration: .35, ease: 'power2.in' }, END - .35);
tl.to('#white', { y: 0, duration: .6, ease: 'power3.inOut' }, END); S('whoosh', END, .45);
tl.set(['#grid', '#glow', '#scenes'], { visibility: 'hidden' }, END + .6);
tl.fromTo('#elogo', { opacity: 1, y: -1000, rotation: -12, scale: .8 }, { y: 0, rotation: 0, scale: 1, duration: 1.15, ease: 'bounce.out' }, END + .3);
S('swoosh_up', END + .3, .4); S('impact_soft', END + .8, .65); S('sub_drop', END + .8, .45); S('shimmer', END + 1.05, .35);
tl.fromTo('#ecap', { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: .4 }, END + 1.5); S('chime', END + 1.5, .35);
$$('.num').forEach((el, i) => { const t = END + 1.75 + i * .2;
  tl.fromTo(el, { opacity: 0, y: 30, filter: 'blur(8px)' }, { opacity: 1, y: 0, filter: 'blur(0px)', duration: .45, ease: 'power3.out' }, t);
  tl.fromTo($$('.ic', el), { scale: .3 }, { scale: 1, duration: .45, stagger: .07, ease: 'back.out(2.2)' }, t); S('pop', t + .05, .5); });
tl.fromTo('#eaddr', { opacity: 0, y: 24, filter: 'blur(6px)' }, { opacity: 1, y: 0, filter: 'blur(0px)', duration: .45, ease: 'power3.out' }, END + 2.3);
tl.fromTo('#eaddr .ic', { scale: .3 }, { scale: 1, duration: .45, ease: 'back.out(2.2)' }, END + 2.3); S('pop', END + 2.35, .45);
tl.to('#elogo', { y: -10, duration: 3.5, ease: 'sine.inOut' }, END + 1.6);

window.renderAt = t => { tl.seek(t, false); return true; };
window.ready = (async () => { await document.fonts.ready;
  await Promise.all(['900 100px C', '800 50px C', '700 60px P', '600 40px P', '500 30px P'].map(f => document.fonts.load(f, 'A')));
  await Promise.all($$('img').map(i => i.decode().catch(() => {}))); tl.seek(0); return true; })();
