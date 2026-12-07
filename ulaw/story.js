// OrbisNexa x The University of Law — animated poster. The last frame before the ending is the poster itself.
const $ = s => document.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
window.SFX = []; const S = (k, t, g = 1) => window.SFX.push([k, +t.toFixed(3), g]);
const I = {
  chat: 'M4 3h11a2 2 0 0 1 2 2v6a2 2 0 0 1-2 2H9l-4 3v-3H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2zm15 5h1a2 2 0 0 1 2 2v6a2 2 0 0 1-2 2h-1v3l-4-3h-4a2 2 0 0 1-2-2v-1h5a3 3 0 0 0 3-3z',
  cap: 'M12 3 1 9l11 6 9-4.9V17h2V9L12 3zm-6.8 9.6v3.9L12 20l6.8-3.5v-3.9L12 16.3l-6.8-3.7z',
  coins: 'M12 3c-4.4 0-8 1.3-8 3v12c0 1.7 3.6 3 8 3s8-1.3 8-3V6c0-1.7-3.6-3-8-3zm6 15c0 .1-2.1 1-6 1s-6-.9-6-1v-2.3c1.5.8 3.6 1.3 6 1.3s4.5-.5 6-1.3zm0-5c0 .1-2.1 1-6 1s-6-.9-6-1v-2.3c1.5.8 3.6 1.3 6 1.3s4.5-.5 6-1.3zm-6-3c-3.9 0-6-.9-6-1s2.1-1 6-1 6 .9 6 1-2.1 1-6 1z',
  phone: 'M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1A17 17 0 0 1 3 4c0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.3 0 .7-.2 1z',
  pin: 'M12 2a7 7 0 0 0-7 7c0 5.2 7 13 7 13s7-7.8 7-13a7 7 0 0 0-7-7zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5z',
  wa: 'M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm5.3 14.2c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .2-3.3-.7-2.8-1.1-4.5-3.9-4.7-4.1-.1-.2-1.1-1.5-1.1-2.8 0-1.4.7-2 1-2.3.2-.3.5-.3.7-.3h.5c.2 0 .4 0 .6.5l.8 2c.1.2.1.3 0 .5l-.4.6-.3.4c-.1.1-.3.3-.1.6.1.3.7 1.2 1.6 1.9 1.1 1 2 1.3 2.3 1.4.3.1.4.1.6-.1l.8-1c.2-.3.4-.2.6-.1l1.9.9c.3.1.5.2.5.3.1.2.1.7-.1 1.2z',
};
const svg = k => `<svg viewBox="0 0 24 24"><path d="${I[k]}"/></svg>`;
$$('[data-i]').forEach(e => e.innerHTML = svg(e.dataset.i));
$$('.ic.p').forEach(e => e.innerHTML = svg('phone')); $$('.ic.wa').forEach(e => e.innerHTML = svg('wa')); $$('.ic.pin').forEach(e => e.innerHTML = svg('pin'));

// soft light streaks in the sky behind the header
$('#sky').innerHTML = `<defs><radialGradient id="g1"><stop offset="0" stop-color="#6cc4ff" stop-opacity=".35"/><stop offset="1" stop-color="#6cc4ff" stop-opacity="0"/></radialGradient></defs>
  <circle id="orb" cx="540" cy="240" r="420" fill="url(#g1)"/>
  ${[0, 1, 2, 3, 4].map(i => `<path class="arc" d="M-40 ${470 - i * 26} Q540 ${300 - i * 30} 1120 ${470 - i * 26}" fill="none" stroke="rgba(160,210,255,${.08 + i * .02})" stroke-width="1.5"/>`).join('')}`;

// campus illustration: a UK university facade (line art) over a London-style skyline at dusk
const C = `<defs><linearGradient id="dusk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1b5aa8"/><stop offset="1" stop-color="#0c2a5a"/></linearGradient></defs>
  <rect width="424" height="260" fill="url(#dusk)"/>
  <circle cx="320" cy="70" r="34" fill="#f2c14e" opacity=".9"/>
  <path class="sk" d="M0 196 V160 h26 v-22 h18 v30 h24 v-48 h10 v-14 h6 v14 h10 v48 h22 v-30 h30 v38 h20 V150 h8 l6 -28 l6 28 h8 v46 h30 v-34 h26 v-18 h22 v52 h30 v-40 h24 v40 h34 V196 Z" fill="#0b2350" opacity=".9"/>
  <g class="bld" fill="none" stroke="#cfe6ff" stroke-width="2.4" stroke-linejoin="round">
    <path d="M70 230 V130 L212 84 L354 130 V230"/><path d="M60 130 H364"/><path d="M80 120 L212 78 L344 120"/>
    ${[96, 140, 184, 228, 272, 316].map(x => `<path d="M${x} 230 V140"/><path d="M${x + 12} 230 V140"/>`).join('')}
    <path d="M60 230 H364"/><path d="M188 230 V196 a24 24 0 0 1 48 0 V230"/><circle cx="212" cy="108" r="11"/>
  </g>
  <rect y="230" width="424" height="30" fill="#0a1f45"/>
  <text x="212" y="252" text-anchor="middle" font-family="P" font-weight="600" font-size="15" letter-spacing="3" fill="#9fd0ff">STUDY IN THE UK</text>`;
$('#campus').innerHTML = C;

// ---------------------------------------------------------------- timeline
const POSTER = 20.5, END = 22.6, DUR = END + 6.6;
window.DUR = DUR;
const tl = gsap.timeline({ paused: true });
tl.set({}, {}, DUR);
tl.fromTo('#grid', { backgroundPosition: '0px 0px' }, { backgroundPosition: '0px -216px', duration: DUR, ease: 'none' }, 0);
tl.fromTo('#orb', { attr: { r: 300 }, opacity: .5 }, { attr: { r: 460 }, opacity: 1, duration: 5, yoyo: true, repeat: 5, ease: 'sine.inOut' }, 0);
$$('#sky .arc').forEach((a, i) => tl.fromTo(a, { strokeDasharray: 1300, strokeDashoffset: 1300 }, { strokeDashoffset: 0, duration: 1.6, ease: 'power2.out' }, .1 + i * .12));

// 1. header: logo, divider, University of Law
tl.fromTo('#logo', { opacity: 0, rotationY: -80, transformPerspective: 800 }, { opacity: 1, rotationY: 0, duration: .9, ease: 'power3.out' }, .2); S('whoosh', .2, .35); S('impact_soft', .7, .45);
tl.fromTo('#x', { scaleY: 0 }, { scaleY: 1, duration: .5, ease: 'power3.out' }, .8);
tl.fromTo('#uol', { opacity: 0, x: 40 }, { opacity: 1, x: 0, duration: .6, ease: 'power3.out' }, 1.0); S('swoosh_up', 1.0, .3);
tl.fromTo('#pp', { opacity: 0, letterSpacing: '10px' }, { opacity: 1, letterSpacing: '3px', duration: .6, ease: 'power3.out' }, 1.4);
// 2. headline: ONSHORE punches in, then the rest; sub line
tl.fromTo('#h1 .a', { scale: 2.2, opacity: 0, filter: 'blur(14px)' }, { scale: 1, opacity: 1, filter: 'blur(0px)', duration: .5, ease: 'expo.out' }, 1.9);
S('punch', 1.95, .5); S('sub_drop', 1.95, .35);
tl.fromTo('#h1', { clipPath: 'inset(0 50% 0 50%)' }, { clipPath: 'inset(0 0% 0 0%)', duration: .7, ease: 'power3.out' }, 2.3); S('swoosh_up', 2.3, .3);
tl.fromTo('#h2', { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: .6, ease: 'power2.out' }, 3.0); S('chime', 3.1, .25);
// 3. features flip up
$$('.f').forEach((f, i) => { const t = 3.8 + i * .35;
  tl.fromTo(f, { opacity: 0, rotationX: 80, y: 30, transformPerspective: 700 }, { opacity: 1, rotationX: 0, y: 0, duration: .65, ease: 'back.out(1.6)' }, t);
  tl.fromTo($('i', f), { scale: .2, rotation: -40 }, { scale: 1, rotation: 0, duration: .5, ease: 'back.out(2.4)' }, t + .15); S('pop', t + .1, .4); });
tl.to('.f:nth-child(3) em', { color: '#ffffff', textShadow: '0 0 18px rgba(242,193,78,.9)', duration: .3, yoyo: true, repeat: 1 }, 5.3); S('coin', 5.3, .3);
// 4. programme panels slide in; list items cascade
tl.fromTo('#bus', { opacity: 0, x: -120, rotationY: 18, transformPerspective: 1200 }, { opacity: 1, x: 0, rotationY: 0, duration: .8, ease: 'power3.out' }, 6.0); S('whoosh', 6.0, .35);
tl.fromTo('#bus .pt', { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: .4 }, 6.5);
$$('#bus li').forEach((l, i) => { const t = 6.7 + i * .2; tl.fromTo(l, { opacity: 0, x: -24 }, { opacity: 1, x: 0, duration: .35, ease: 'power2.out' }, t); S('tick', t, .16); });
tl.fromTo('#sci', { opacity: 0, x: 120, rotationY: -18, transformPerspective: 1200 }, { opacity: 1, x: 0, rotationY: 0, duration: .8, ease: 'power3.out' }, 9.4); S('whoosh', 9.4, .3);
tl.fromTo('#sci .pt', { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: .4 }, 9.9);
$$('#sci li').forEach((l, i) => { const t = 10.1 + i * .25; tl.fromTo(l, { opacity: 0, x: 24 }, { opacity: 1, x: 0, duration: .35, ease: 'power2.out' }, t); S('tick', t, .16); });
tl.fromTo('#ill', { opacity: 0, y: 60, scale: .92 }, { opacity: 1, y: 0, scale: 1, duration: .7, ease: 'power3.out' }, 11.3); S('impact_soft', 11.4, .3);
tl.fromTo('#campus .bld path, #campus .bld circle', { strokeDasharray: 400, strokeDashoffset: 400 }, { strokeDashoffset: 0, duration: 1.4, stagger: .02, ease: 'power2.inOut' }, 11.6); S('scan', 11.6, .2);
// 5. fees count up; deadline lands
tl.fromTo('#fees', { opacity: 0, y: 60 }, { opacity: 1, y: 0, duration: .6, ease: 'power3.out' }, 13.4); S('whoosh', 13.4, .3);
$$('#fees b').forEach((b, i) => { const v = +b.dataset.v, o = { v: 0 }, t = 13.9 + i * .35;
  tl.to(o, { v, duration: 1.0, ease: 'power2.out', onUpdate: () => { b.textContent = '£' + (Math.round(o.v / 50) * 50).toLocaleString('en-GB'); } }, t);
  for (let j = 1; j <= 5; j++) S('coin', t + j * .15, .12); S('chaching', t + 1.0, .2); });
tl.fromTo('#dl', { opacity: 0, scale: 1.8, rotation: -8 }, { opacity: 1, scale: 1, rotation: 0, duration: .45, ease: 'power4.in' }, 16.0); S('stamp', 16.45, .5);
tl.to('#dl', { scale: 1.05, duration: .4, yoyo: true, repeat: 3, ease: 'sine.inOut' }, 16.9);
tl.fromTo('#ct', { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: .5, ease: 'power2.out' }, 17.2); S('click', 17.25, .25);
// 6. hold on the full poster with a gentle shine
tl.fromTo('#h1 .a', { textShadow: '0 0 0 rgba(108,196,255,0)' }, { textShadow: '0 0 30px rgba(108,196,255,.9)', duration: .6, yoyo: true, repeat: 1 }, 18.4); S('shimmer', 18.4, .25);

// ENDING — white card, logo drops in, deadline once, numbers and office
S('reverse_swell', END - 1.15, .25);
tl.to('#white', { y: 0, duration: .6, ease: 'power3.inOut' }, END); S('whoosh', END, .35);
tl.fromTo('#elogo', { opacity: 1, y: -900, rotation: -12, scale: .8 }, { y: 0, rotation: 0, scale: 1, duration: 1.1, ease: 'bounce.out' }, END + .3);
S('impact_soft', END + .8, .5); S('sub_drop', END + .8, .3); S('shimmer', END + 1.05, .25);
tl.fromTo('#etag', { opacity: 0, y: 20, letterSpacing: '10px' }, { opacity: 1, y: 0, letterSpacing: '3px', duration: .55, ease: 'power3.out' }, END + 1.5); S('chime', END + 1.55, .3);
$$('.num').forEach((el, i) => { const t = END + 2.0 + i * .2;
  tl.fromTo(el, { opacity: 0, y: 30, filter: 'blur(8px)' }, { opacity: 1, y: 0, filter: 'blur(0px)', duration: .45, ease: 'power3.out' }, t);
  tl.fromTo($$('.ic', el), { scale: .3 }, { scale: 1, duration: .45, stagger: .07, ease: 'back.out(2.2)' }, t); S('pop', t + .05, .35); });
tl.fromTo('#eaddr', { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: .45, ease: 'power3.out' }, END + 2.6); S('pop', END + 2.65, .3);
tl.to('#elogo', { y: -10, duration: 3.5, ease: 'sine.inOut' }, END + 1.6);

window.POSTER_T = POSTER;
window.renderAt = t => { tl.seek(t, false); return true; };
window.ready = (async () => { await document.fonts.ready;
  await Promise.all(['900 100px C', '700 30px P', '600 22px P', '500 20px P'].map(f => document.fonts.load(f, 'A')));
  await Promise.all($$('img').map(i => i.decode().catch(() => {}))); tl.seek(0); return true; })();
