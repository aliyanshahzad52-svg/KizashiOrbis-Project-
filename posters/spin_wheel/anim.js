// Animated "Spin your way to your future" poster (1080x1350). The wheel faces the viewer and turns slowly.
// Every animation registers its sound in window.SFX.
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
window.SFX = []; const S = (k, t, g = 1) => window.SFX.push([k, +t.toFixed(3), g]);
const PH = '<svg viewBox="0 0 24 24"><path d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1A17 17 0 0 1 3 4c0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.3 0 .7-.2 1z"/></svg>';
const PIN = '<svg viewBox="0 0 24 24"><path d="M12 2a7 7 0 0 0-7 7c0 5.2 7 13 7 13s7-7.8 7-13a7 7 0 0 0-7-7zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5z"/></svg>';
$$('.ph').forEach(e => e.innerHTML = PH); $$('.pin').forEach(e => e.innerHTML = PIN);
const BK = Array.from({ length: 14 }, (_, i) => ({ x: (i * 173) % 1080, y: (i * 389) % 1350, r: 5 + (i * 7) % 10, s: 5 + (i % 5) * 2, o: .025 + (i % 4) * .012 }));
$('#bokeh').innerHTML = BK.map((b, i) => `<circle id="bk${i}" cx="${b.x}" cy="${b.y}" r="${b.r}" fill="rgba(170,215,255,${b.o})"/>`).join('');

const DUR = 20.0, IN = 0.35;
window.DUR = DUR;
const tl = gsap.timeline({ paused: true });
tl.set({}, {}, DUR);

// 1. background settles in
tl.fromTo(['#dots', '#rings', '#bokeh'], { opacity: 0 }, { opacity: 1, duration: 1.2, ease: 'power1.out' }, 0);
tl.fromTo('#glow', { opacity: 0, scale: .8 }, { opacity: 1, scale: 1, duration: 1.6, ease: 'power2.out' }, .1);
S('sub_drop', .05, .25);
// 2. the wheel comes forward to the centre, facing the viewer
tl.fromTo('#wheelG', { opacity: 0, scale: .72 }, { opacity: 1, scale: 1, duration: 1.3, ease: 'back.out(1.25)' }, IN);
tl.fromTo('#wshadow', { opacity: 0 }, { opacity: 1, duration: 1.0 }, IN + .3);
tl.fromTo('#pointer', { y: -60, opacity: 0 }, { y: 0, opacity: 1, duration: .55, ease: 'bounce.out' }, IN + 1.0);
S('whoosh_in', IN - .05, .35); S('impact_soft', IN + .75, .5); S('sub_drop', IN + .75, .3); S('stamp', IN + 1.15, .25);
// 3. logo frame turns in, logo inside, a soft sheen
tl.fromTo('#logoF', { opacity: 0, rotationY: -85, transformPerspective: 900 }, { opacity: 1, rotationY: 0, duration: 1.0, ease: 'power3.out' }, 1.2); S('swoosh_up', 1.2, .3);
tl.fromTo('#logoC img', { opacity: 0, scale: .9 }, { opacity: 1, scale: 1, duration: .6, ease: 'power2.out' }, 1.6);
[2.2, 10.2, 17.6].forEach((t, i) => { tl.fromTo('#logoSheen', { left: '-60%', opacity: 1 }, { left: '160%', duration: .9, ease: 'power2.inOut' }, t); S('shimmer', t, i ? .16 : .26); });
// 4. headline lines tip up into place, then the supporting line
$$('#hl .ln > span').forEach((e, i) => { const t = 1.75 + i * .25;
  tl.fromTo(e, { yPercent: 105, rotationX: -75, opacity: 0 }, { yPercent: 0, rotationX: 0, opacity: 1, duration: .9, ease: 'power3.out' }, t); S('swoosh_up', t, .26); S('click', t + .06, .16); });
S('chime', 2.35, .26);
tl.fromTo('#sub', { opacity: 0, y: 14, filter: 'blur(6px)' }, { opacity: 1, y: 0, filter: 'blur(0px)', duration: .8, ease: 'power2.out' }, 2.55);
// 5. the question
tl.fromTo('#q .s', { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: .7, ease: 'power2.out' }, 3.2); S('swoosh_up', 3.2, .24);
tl.fromTo('#q .l', { opacity: 0, rotationX: -60, scale: .92, letterSpacing: '10px' }, { opacity: 1, rotationX: 0, scale: 1, letterSpacing: '-0.5px', duration: 1.0, ease: 'power3.out' }, 3.4);
S('impact_soft', 3.55, .32); S('shimmer', 3.7, .2);
// 6. buttons, rule, contacts
['#b1', '#b2'].forEach((id, i) => { const t = 4.2 + i * .16;
  tl.fromTo(id, { opacity: 0, rotationX: 75, y: 30 }, { opacity: 1, rotationX: 0, y: 0, duration: .75, ease: 'back.out(1.6)' }, t); S('pop', t + .1, .36); });
tl.fromTo('#rule', { scaleX: 0 }, { scaleX: 1, duration: .8, ease: 'power3.inOut' }, 4.7);
tl.fromTo('#contact .r', { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: .6, ease: 'power2.out' }, 4.9); S('click', 4.95, .2);
tl.fromTo('#contact .r2', { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: .6, ease: 'power2.out' }, 5.1);
// 7. quiet accents while it holds
[5.8, 11.8, 17.0].forEach(t => { tl.fromTo('#hl .fut', { backgroundPosition: '100% 0' }, { backgroundPosition: '0% 0', duration: 1.4, ease: 'power2.inOut' }, t); S('shimmer', t + .2, .15); });
[7.0, 13.0, 18.4].forEach(t => { tl.fromTo('#b2 i', { left: '-40%' }, { left: '140%', duration: .9, ease: 'power2.inOut' }, t); S('sparkle', t + .2, .13);
  tl.to('#b2', { boxShadow: '0 14px 34px rgba(0,10,40,.35), 0 0 0 8px rgba(124,198,255,.18), inset 0 0 0 2px rgba(255,255,255,.35)', duration: .5, yoyo: true, repeat: 1, ease: 'sine.inOut' }, t); });
// a soft tick as each segment edge passes the pointer (one full, slow turn over the video)
for (let k = 0; k < 6; k++) { const t = (30 + 60 * k) / 360 * DUR; if (t > IN + 1.4) S('tick', t, .12); }

window.renderAt = t => {
  tl.seek(t, false);
  $('#disc').style.transform = `rotate(${(360 * t / DUR).toFixed(3)}deg)`;          // slow, constant, front-facing
  $('#sheen').style.transform = `translate(${(10 * Math.sin(2 * Math.PI * t / 10)).toFixed(2)}px, ${(6 * Math.cos(2 * Math.PI * t / 10)).toFixed(2)}px)`;
  $('#glow').style.translate = `0 ${(6 * Math.sin(2 * Math.PI * t / 8)).toFixed(2)}px`;
  $('#q').style.translate = `0 ${(2.5 * Math.sin(2 * Math.PI * t / 7 + 1.5)).toFixed(2)}px`;
  $('#rg2').setAttribute('transform', `rotate(${(t * 4).toFixed(2)} 540 610)`);
  $('#rg3').setAttribute('transform', `rotate(${(-t * 2.5).toFixed(2)} 540 610)`);
  BK.forEach((b, i) => { const y = ((b.y - t * b.s) % 1350 + 1350) % 1350; $(`#bk${i}`).setAttribute('cy', y.toFixed(1)); });
  return true;
};
window.ready = (async () => { await document.fonts.ready; await Promise.all(['800 100px P', '700 50px P', '600 30px P', '500 30px P'].map(f => document.fonts.load(f, 'A')));
  await Promise.all($$('img').map(i => i.decode())); window.renderAt(0); return true; })();
