/*
  Card Escape engine.
  A story file calls CardEscape.run(story). See README.md for the story format.
  Everything here is shared by every story: table, deck, hand, drag and drop,
  locks, pipe puzzles, hints, timer, scoring, saving and sound.
*/
(function () {
'use strict';
const $ = s => document.querySelector(s);
const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---------- drawing helpers stories can use ---------- */
const svg = (i, vb = '0 0 160 110') => `<svg viewBox="${vb}" aria-hidden="true">${i}</svg>`;
const rep = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join('');
const petals = (cx, cy, n, r, fill) => rep(n, i => `<ellipse cx="${cx}" cy="${cy - r}" rx="${(r * Math.min(.42, 2.2 / n)).toFixed(2)}" ry="${r}" fill="${fill}" stroke="#00000030" stroke-width=".6" transform="rotate(${i * 360 / n} ${cx} ${cy})"/>`);

/* ---------- sound: synthesized with Web Audio, no files ---------- */
const MUTE_KEY = 'card-escape:mute';
let AC = null, muted = false, OUT = null; // OUT: when set, tone() and noise() play into it instead of the speakers
try { muted = localStorage.getItem(MUTE_KEY) === '1'; } catch (e) {}
function ac() {
  if (muted) return null;
  try { AC = AC || new (window.AudioContext || window.webkitAudioContext)(); if (AC.state === 'suspended') AC.resume(); return AC; } catch (e) { return null; }
}
function tone(f, t = 0, d = .15, type = 'sine', v = .12, f2) {
  const a = ac(); if (!a) return;
  const o = a.createOscillator(), g = a.createGain(), s = a.currentTime + t;
  o.type = type; o.frequency.setValueAtTime(f, s); if (f2) o.frequency.exponentialRampToValueAtTime(f2, s + d);
  g.gain.setValueAtTime(0, s); g.gain.linearRampToValueAtTime(v, s + .01); g.gain.exponentialRampToValueAtTime(.001, s + d);
  o.connect(g).connect(OUT || a.destination); o.start(s); o.stop(s + d + .05);
}
function noise(t = 0, d = .12, v = .2, freq = 2000, q = 1, type = 'bandpass', f2) {
  const a = ac(); if (!a) return;
  const n = Math.ceil(a.sampleRate * d), b = a.createBuffer(1, n, a.sampleRate), c = b.getChannelData(0);
  for (let i = 0; i < n; i++) c[i] = Math.random() * 2 - 1;
  const src = a.createBufferSource(), fl = a.createBiquadFilter(), g = a.createGain(), s = a.currentTime + t;
  src.buffer = b; fl.type = type; fl.frequency.setValueAtTime(freq, s); if (f2) fl.frequency.exponentialRampToValueAtTime(f2, s + d); fl.Q.value = q;
  g.gain.setValueAtTime(v, s); g.gain.exponentialRampToValueAtTime(.001, s + d);
  src.connect(fl).connect(g).connect(OUT || a.destination); src.start(s);
}
const SFX = {
  flip: () => noise(0, .1, .28, 3200, .8, 'bandpass', 1200),
  lift: () => noise(0, .07, .16, 2400, .8, 'bandpass', 3600),
  deal: n => { for (let i = 0; i < n; i++) noise(.05 + i * .16, .15, .24, 1600, .7, 'bandpass', 4200); },
  click: () => { noise(0, .03, .35, 4200, 4); tone(1900, 0, .03, 'square', .025); },
  turn: () => { tone(210, 0, .09, 'triangle', .12, 150); noise(0, .06, .16, 900, 2); },
  good: () => [523, 659, 784, 1047].forEach((f, i) => tone(f, i * .09, .55, 'sine', .1)),
  bad: () => { tone(150, 0, .4, 'sawtooth', .07, 85); tone(156, 0, .4, 'sawtooth', .05, 88); noise(0, .15, .2, 300, 1, 'lowpass'); },
  nope: () => tone(330, 0, .2, 'triangle', .08, 250),
  door: () => { noise(0, .14, .5, 260, 1, 'lowpass'); tone(62, .12, 1, 'sawtooth', .05, 48); noise(.12, 1, .13, 420, 7, 'bandpass', 230); },
  water: () => { noise(0, 1.6, .14, 1300, .5, 'bandpass', 600); for (let i = 0; i < 16; i++) tone(600 + Math.random() * 900, i * .07 + Math.random() * .04, .08, 'sine', .05, 1500 + Math.random() * 700); },
  pour: () => { noise(0, .9, .12, 900, .6, 'bandpass', 1800); for (let i = 0; i < 8; i++) tone(500 + i * 90, i * .09, .07, 'sine', .04, 900 + i * 120); },
  bloom: () => [392, 494, 587, 784, 988].forEach((f, i) => tone(f, i * .12, .9, 'sine', .07)),
  shimmer: () => [1319, 1568, 1976].forEach((f, i) => tone(f, i * .06, .5, 'sine', .05)),
  hint: () => { noise(0, .1, .25, 3000, .8, 'bandpass', 1200); tone(880, .08, .45, 'sine', .06, 1320); },
  win: () => { [523, 659, 784, 1047, 1319, 1568].forEach((f, i) => tone(f, .15 + i * .15, 1.4, 'sine', .09)); [131, 196, 262].forEach(f => tone(f, .15, 2.4, 'triangle', .05)); }
};
const sfx = (k, ...a) => { if (muted || !SFX[k]) return; try { SFX[k](...a); } catch (e) {} };

/* ---------- ambience: looping background soundscapes, also synthesized ----------
   A story gives ambience(state) => [layers]. Each layer has an id and a type:
     noise  {color:'white'|'pink'|'brown', filter, freq, q, gain, swell, sweep}  wind, rain, hum, surf
     drone  {notes:[Hz], wave, detune, freq, q, gain, swell, sweep}             held tones and pads
     events {every:[min,max] seconds, play:(tone, noise, layer) => {}}         drips, creaks, crows
   play only sees the layer's own fields, so put anything it depends on in the layer (e.g. near: true).
   swell and sweep are slow wobbles {rate (Hz), depth (0..1)} on the volume and the filter.
   The engine asks again after every move. New layers fade in, missing ones fade out, and a
   layer whose settings changed crossfades, so a story can change its sound by room or progress. */
const AMB_KEY = 'card-escape:ambience';
let ambOn = true;
try { ambOn = localStorage.getItem(AMB_KEY) !== '0'; } catch (e) {}
const NOISE = {};
function noiseBuf(a, color) {
  if (NOISE[color]) return NOISE[color];
  const n = a.sampleRate * 4, b = a.createBuffer(1, n, a.sampleRate), c = b.getChannelData(0);
  let l = 0, b0 = 0, b1 = 0, b2 = 0;
  for (let i = 0; i < n; i++) {
    const w = Math.random() * 2 - 1;
    if (color === 'brown') { l = (l + .02 * w) / 1.02; c[i] = l * 3.5; }
    else if (color === 'pink') { b0 = .99765 * b0 + w * .099046; b1 = .963 * b1 + w * .2965164; b2 = .57 * b2 + w * 1.0526913; c[i] = (b0 + b1 + b2 + w * .1848) * .18; }
    else c[i] = w;
  }
  return (NOISE[color] = b);
}
const Amb = {
  bus: null, layers: new Map(), live: false, vol: 1,
  start() {
    if (this.live) return true;
    const a = ac(); if (!a) return false;
    if (!this.bus) { this.bus = a.createGain(); this.bus.connect(a.destination); }
    this.bus.gain.value = .6 * this.vol;
    return (this.live = true);
  },
  stop() {
    if (!this.live) return;
    for (const L of this.layers.values()) this.kill(L, .6);
    this.layers.clear(); this.live = false;
  },
  set(specs) {
    if (!this.live) return;
    const want = new Map();
    for (const sp of specs || []) if (sp && sp.id) want.set(sp.id, { sp, key: JSON.stringify(sp) });
    for (const [id, L] of this.layers) if (!want.has(id) || want.get(id).key !== L.key) { this.kill(L, 2); this.layers.delete(id); }
    for (const [id, w] of want) if (!this.layers.has(id)) { try { this.layers.set(id, this.make(w.sp, w.key)); } catch (e) { console.error('Card Escape: ambience layer ' + id + ' failed', e); } }
  },
  make(sp, key) {
    const a = AC, now = a.currentTime, fade = a.createGain(), L = { key, fade, stops: [], timer: 0, dead: false };
    fade.gain.setValueAtTime(0, now); fade.gain.linearRampToValueAtTime(1, now + (sp.fadeIn ?? 2.5)); fade.connect(this.bus);
    const wobble = (param, base, o) => {
      if (!o) return;
      const os = a.createOscillator(), g = a.createGain();
      os.frequency.value = o.rate || .1; g.gain.value = base * (o.depth ?? .5);
      os.connect(g).connect(param); os.start(now + Math.random()); L.stops.push(os);
    };
    const chain = () => {
      const f = a.createBiquadFilter(), g = a.createGain();
      f.type = sp.filter || 'lowpass'; f.frequency.value = sp.freq || (sp.type === 'drone' ? 900 : 800); f.Q.value = sp.q ?? .7;
      g.gain.value = sp.gain ?? (sp.type === 'drone' ? .03 : .08);
      f.connect(g).connect(fade);
      wobble(g.gain, g.gain.value, sp.swell); wobble(f.frequency, f.frequency.value, sp.sweep);
      return f;
    };
    if (sp.type === 'noise') {
      const src = a.createBufferSource(); src.buffer = noiseBuf(a, sp.color || 'white'); src.loop = true;
      src.connect(chain()); src.start(now, Math.random() * 3); L.stops.push(src);
    } else if (sp.type === 'drone') {
      const f = chain(), dt = sp.detune ?? 5;
      for (const hz of sp.notes || []) for (const d of [-dt, dt]) {
        const o = a.createOscillator(); o.type = sp.wave || 'sine'; o.frequency.value = hz; o.detune.value = d;
        o.connect(f); o.start(now); L.stops.push(o);
      }
    } else if (sp.type === 'events') {
      const [lo, hi] = sp.every || [4, 10];
      const next = first => {
        L.timer = setTimeout(() => {
          if (L.dead) return;
          OUT = fade; try { sp.play(tone, noise, sp); } catch (e) {} OUT = null;
          next();
        }, ((first ? Math.random() : 0) * lo + lo + Math.random() * (hi - lo)) * 1000);
      };
      next(true);
    }
    return L;
  },
  kill(L, t) {
    L.dead = true; clearTimeout(L.timer);
    const now = AC.currentTime;
    L.fade.gain.cancelScheduledValues(now); L.fade.gain.setValueAtTime(L.fade.gain.value, now); L.fade.gain.linearRampToValueAtTime(0, now + t);
    setTimeout(() => { for (const o of L.stops) { try { o.stop(); } catch (e) {} } try { L.fade.disconnect(); } catch (e) {} }, t * 1000 + 150);
  }
};
// Nobody wants a background tab humming at them.
document.addEventListener('visibilitychange', () => { if (!AC) return; if (document.hidden) AC.suspend(); else if (!muted) AC.resume(); });

/* ---------- shared bits ---------- */
const ICON = {
  music: '<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M8 15V5l9-2v10" stroke="currentColor" stroke-width="1.6" fill="none" stroke-linejoin="round"/><circle cx="6" cy="15" r="2.4" fill="currentColor"/><circle cx="15" cy="13" r="2.4" fill="currentColor"/><path class="ax" d="M3 3l14 14" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>',
  time: '<svg viewBox="0 0 20 20" aria-hidden="true"><circle cx="10" cy="10" r="8" fill="none" stroke="currentColor" stroke-width="2"/><path d="M10 5v5l3 2" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round"/></svg>',
  miss: '<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M4 16C4 8 9 4 17 3c0 8-4 13-12 13z" fill="#c8a24c"/><path d="M4 16l8-8" stroke="#0a241e" stroke-width="1.5"/></svg>',
  hint: '<svg viewBox="0 0 20 20" aria-hidden="true"><circle cx="10" cy="8" r="5.5" fill="#f4f1df"/><rect x="7.5" y="13" width="5" height="4" rx="1" fill="#a7c3b7"/></svg>',
  sound: '<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M3 8h3l4-4v12l-4-4H3z" fill="currentColor"/><path class="wv" d="M13 7c1.5 1.5 1.5 4.5 0 6M15.5 5c3 3 3 7 0 10" stroke="currentColor" stroke-width="1.6" fill="none" stroke-linecap="round"/></svg>'
};
const HOW = [
  ['M3 5h9v14H3zM12 9l6-3 3 12-6 3z', 'Tap any card to look closer, search it, or work its lock.'],
  ['M4 12h12M12 6l6 6-6 6', 'Drag a card from your hand onto another card to use them together.'],
  ['M4 16C4 8 9 4 17 3c0 8-4 13-12 13z', 'A wrong code counts against you. Each hint adds one to your count.']
];
const star = on => svg(`<path d="M20 3l5 11 12 1-9 8 3 12-11-6-11 6 3-12-9-8 12-1z" fill="${on ? 'var(--acc)' : '#14302a1f'}"/>`, '0 0 40 40');
const DIRS = [[1, 4, -1, 0], [2, 8, 0, 1], [4, 1, 1, 0], [8, 2, 0, -1]]; // N E S W bit, opposite bit, row step, col step
const rot1 = m => ((m << 1) | (m >> 3)) & 15;
const fmt = ms => { const s = Math.floor(ms / 1000); return Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0'); };
const btn = (act, label, cls = '') => `<button class="btn ${cls}" data-act="${act}">${label}</button>`;
const chev = up => `<svg viewBox="0 0 20 20" width="18" height="18" aria-hidden="true"><path d="${up ? 'M5 12l5-5 5 5' : 'M5 8l5 5 5-5'}" stroke="currentColor" stroke-width="2.4" fill="none" stroke-linecap="round"/></svg>`;

function run(S) {
  const KEY = 'card-escape:' + S.id;
  const SK = Object.keys(S.scenes);
  const DECK = S.deckSize || Object.keys(S.cards).length + (S.end ? 1 : 0);
  const par = Object.assign({ mistakes: 2, hints: 3, minutes: 25 }, S.par);
  const KIND = Object.assign({ loc: 'Place', item: 'Item', clue: 'Clue' }, S.kinds);
  const C = S.cards;

  document.body.innerHTML = `
<header class="wrap top">
  <div class="brand">${S.logo || ''}<div><a class="home" href="${S.home || '../../'}">All stories</a><h1>${S.title}</h1><p>${S.tagline || 'An escape room played with cards'}</p></div></div>
  <div class="stats">
    <span class="pill" title="Time">${ICON.time}<b id="time">0:00</b></span>
    <span class="pill" title="Wrong codes">${ICON.miss}<b id="mis">0</b> ${S.mistakeWord || 'wrong'}</span>
    <span class="pill" title="Hints used">${ICON.hint}<b id="hn">0</b> hints</span>
    <button class="pill" id="mute" data-act="mute" aria-pressed="true">${ICON.sound}<span>Sound on</span></button>
    ${S.ambience ? `<button class="pill" id="amb" data-act="amb" aria-pressed="true" title="Background sound">${ICON.music}<span>Ambience on</span></button>` : ''}
    <button class="pill" data-act="reset">Start over</button>
  </div>
</header>
<main class="wrap">
  <div class="tabs" role="tablist" aria-label="Rooms"${SK.length < 2 ? ' data-one' : ''}>${SK.map(k => `<button id="t-${k}" role="tab" data-act="sc" data-s="${k}">${S.scenes[k].name}<span class="lk"> · locked</span></button>`).join('')}<p id="scn"></p></div>
  <section class="tbl" aria-label="Table">
    <div class="side"><div id="deck" class="deck" aria-hidden="true"><div class="cb"></div><div class="cb"></div><div class="cb"></div></div><p id="dcount"></p><p id="msg" class="msg" aria-live="polite"></p></div>
    <div id="locs" class="locs"></div>
  </section>
  <section class="handw" aria-label="Your hand"><div class="hh"><h2>Your hand</h2><p>Drag a card from here and drop it on a card on the table, or on another card in your hand.</p></div><div id="tip" class="tip" hidden><b>You found a card.</b> To use it, drag it up and drop it on the card you want to use it on. A label shows what you are about to do. Or tap it and press “Use on a card…” to pick from a list.</div><div id="hand" class="hand"></div></section>
</main>
<div id="sel" class="selbar" hidden><span id="selt"></span><button data-act="cancel">Cancel</button></div>
<div id="toast" class="toast" role="status"></div><div id="dlab" class="dlab" hidden></div>
<div id="ov" class="ov" hidden><div id="fc" class="fc" tabindex="-1" role="dialog" aria-modal="true"></div></div>`;

  /* ---------- state ---------- */
  const st0 = () => ({ v: 1, sv: S.saveVersion || 1, on: false, sc: S.start.scene || SK[0], hand: [...(S.start.hand || [])], dealt: [...S.start.dealt], f: {}, lk: {}, pz: {}, sq: {}, rot: {}, al: {}, sr: {}, srw: {}, ar: {}, rv: {}, tried: false, nope: 0, mis: 0, hn: 0, hs: {}, ch: {}, el: 0, done: false, msg: S.start.msg || 'Tap a card to look closer.' });
  let st = st0(), t0 = performance.now();
  const ui = { pf: null, focus: null, sel: null, flip: false, nw: [], shake: false, side: 'f', al: null, rv: null, cur: null, arSel: null };

  const elapsed = () => st.el + (st.on && !st.done ? performance.now() - t0 : 0);
  const desc = id => { const d = C[id].d; return typeof d === 'function' ? d(st) : d; };
  const solved = id => !!(S.solved && S.solved[id] && S.solved[id](st));
  const isOpen = k => !S.scenes[k].open || S.scenes[k].open(st);
  const spec = id => { const p = S.panels && S.panels[id]; return (p && p(st)) || null; };
  const chip = id => { const m = C[id].chip && C[id].chip(st); return m ? `<i class="chip ${m[0]}">${m[1]}</i>` : ''; };

  /* ---------- the API story handlers receive ---------- */
  let tt;
  function say(t) { st.msg = t; const el = $('#toast'); el.textContent = t; el.classList.add('on'); clearTimeout(tt); tt = setTimeout(() => el.classList.remove('on'), 3800); }
  function deal(ids, toHand = true) {
    if (!S.end || !ids.includes(S.end.no)) sfx('deal', Math.min(ids.length, 4));
    for (const id of ids) { if (!st.dealt.includes(id)) st.dealt.push(id); if (toHand && !st.hand.includes(id)) st.hand.push(id); }
    ui.nw.push(...ids);
  }
  const drop = id => { st.hand = st.hand.filter(x => x !== id); };
  function miss(t) { sfx('bad'); st.mis++; ui.shake = true; say(t); }
  function win() { sfx('win'); st.el = elapsed(); st.done = true; if (S.end) deal([S.end.no], false); }
  const api = {
    get s() { return st; }, get f() { return st.f; },
    say, deal, drop, miss, win, sfx,
    has: id => st.hand.includes(id),
    scene: k => { st.sc = k; }
  };

  /* ---------- rendering ---------- */
  function card(id) {
    const c = C[id];
    return `<div class="card" data-id="${id}" data-drop tabindex="0" role="button" aria-label="${c.t}, card ${id}"><div class="face ${c.k}"><div class="ch"><span class="no">${id}</span><b>${c.t}</b></div><div class="art">${artSvg(id, c.art(st))}${chip(id)}${c.back ? '<i class="mark">2 sides</i>' : ''}</div><p>${desc(id)}</p></div><div class="cb"></div></div>`;
  }
  /* a card's art, turned by however many quarter turns the player has given it */
  const turnCss = id => { const r = st.rot[id] || 0, q = ((r % 4) + 4) % 4; return `transform:rotate(${r * 90}deg)${q % 2 ? ' scale(.6875)' : ''}`; };
  const artSvg = (id, inner) => st.rot[id] ? svg(inner).replace('<svg ', `<svg style="${turnCss(id)}" `) : svg(inner);
  /* a code panel's wheels; give the panel a `lock` name when one card has more than one code lock */
  const lock = (id, p) => { const k = p.lock ? id + ':' + p.lock : id; return st.lk[k] || (st.lk[k] = Array(String(p.answer).length).fill(0)); };
  const chars = p => p.chars === 'letters' ? v => String.fromCharCode(65 + v) : v => String(v);
  /* each wheel is a drum: drag or swipe it up and down, scroll it, use the arrow keys, or tap the buttons */
  const drum = (v, m, ch) => `<i>${ch((v + m - 1) % m)}</i><span aria-live="polite">${ch(v)}</span><i>${ch((v + 1) % m)}</i>`;
  function dials(vals, ch, label, m) {
    return `<div class="dials">${vals.map((v, i) => `<div class="dl"><button data-act="dial" data-i="${i}" data-d="1" aria-label="${label} ${i + 1} up">${chev(1)}</button><div class="drum" data-i="${i}" tabindex="0" role="spinbutton" aria-label="${label} ${i + 1}" aria-valuenow="${v}" aria-valuetext="${ch(v)}"><div class="dw">${drum(v, m, ch)}</div></div><button data-act="dial" data-i="${i}" data-d="-1" aria-label="${label} ${i + 1} down">${chev(0)}</button></div>`).join('')}</div>`;
  }
  /* turn wheel i by dir, and redraw just that wheel so a drag in progress is not interrupted */
  function dialStep(i, dir, still) {
    const p = ui.focus && ui.focus !== 'reset' ? spec(ui.focus) : null; if (!p || p.type !== 'code') return;
    const L = lock(ui.focus, p), m = p.chars === 'letters' ? 26 : 10, ch = chars(p);
    if (!(i in L)) return;
    L[i] = (L[i] + dir + m) % m; sfx('click'); save();
    const d = document.querySelector(`.drum[data-i="${i}"]`); if (!d) return;
    const w = d.querySelector('.dw'); w.innerHTML = drum(L[i], m, ch);
    d.setAttribute('aria-valuenow', L[i]); d.setAttribute('aria-valuetext', ch(L[i]));
    if (!still && !RM && w.animate) w.animate([{ transform: `translateY(${dir * 14}px)` }, { transform: 'none' }], { duration: 130, easing: 'ease-out' });
  }
  const opt = o => typeof o === 'string' ? { id: o, label: o } : o;
  const N = p => Math.round(Math.sqrt(p.base.length));
  const pz = (id, p) => st.pz[id] || (st.pz[id] = [...p.start]);
  function flow(id, p) {
    const n = N(p), R = pz(id, p);
    const m = p.base.map((b, i) => { let x = b; for (let k = 0; k < ((R[i] % 4) + 4) % 4; k++) x = rot1(x); return x; });
    const [it, is] = p.inlet, [ot, os] = p.outlet, wet = new Set();
    if (!(m[it] & is)) return { wet, ok: false };
    const q = [it]; wet.add(it);
    while (q.length) {
      const i = q.shift(), r = i / n | 0, c = i % n;
      for (const [d, o, dr, dc] of DIRS) {
        if (!(m[i] & d)) continue;
        const nr = r + dr, nc = c + dc; if (nr < 0 || nr >= n || nc < 0 || nc >= n) continue;
        const j = nr * n + nc; if (m[j] & o && !wet.has(j)) { wet.add(j); q.push(j); }
      }
    }
    return { wet, ok: wet.has(ot) && !!(m[ot] & os) };
  }
  function stub(tile, side, n) {
    const r = tile / n | 0, c = tile % n, pos = v => 8 + v * 76 + 29;
    if (side === 8) return `left:-14px;top:${pos(r)}px;width:18px;height:14px`;
    if (side === 2) return `right:-14px;top:${pos(r)}px;width:18px;height:14px`;
    if (side === 1) return `top:-14px;left:${pos(c)}px;width:14px;height:18px`;
    return `bottom:-14px;left:${pos(c)}px;width:14px;height:18px`;
  }
  function tileSvg(b, r, wet) {
    const L = { 1: 'M36 36V0', 2: 'M36 36H72', 4: 'M36 36V72', 8: 'M36 36H0' }; let d = '';
    for (const k of [1, 2, 4, 8]) if (b & k) d += L[k];
    const w = wet ? '#58c4ff' : '#16302a';
    return `<svg viewBox="0 0 72 72" width="72" height="72" style="transform:rotate(${r * 90}deg)"><path d="${d}" stroke="#9fb3ab" stroke-width="22"/><path class="w" d="${d}" stroke="${w}" stroke-width="10"/><circle cx="36" cy="36" r="13" fill="#9fb3ab"/><circle class="wc" cx="36" cy="36" r="5" fill="${w}"/></svg>`;
  }
  function pipesHTML(id, p) {
    const n = N(p), R = pz(id, p), { wet } = flow(id, p);
    return `<p>${p.done ? p.donePrompt || 'Connected.' : p.prompt || 'Turn the tiles to connect the inlet to the outlet.'}</p><div class="pipes" style="grid-template-columns:repeat(${n},72px)"><span class="stub" style="${stub(...p.inlet, n)}"></span><span class="stub" style="${stub(...p.outlet, n)}"></span>${p.base.map((b, i) => `<button class="tile" data-act="pipe" data-i="${i}" aria-label="Pipe tile ${i + 1}, turn it"${p.done ? ' disabled' : ''}>${tileSvg(b, R[i], wet.has(i))}</button>`).join('')}</div>`;
  }
  /* search: tap the right spot in the card's own picture */
  const found = id => st.sr[id] || (st.sr[id] = []);
  const ring = (x, y, r, cls) => `<circle class="${cls}" cx="${x}" cy="${y}" r="${r}"/>`;
  function searchArt(id, p, inner) {
    const f = found(id), c = ui.cur || [80, 55];
    return `<svg id="srsvg" viewBox="0 0 160 110" tabindex="0" role="img" aria-label="Search the picture: tap where you want to look. Arrow keys move the magnifier and Enter looks there.">${inner}<g class="rings">${p.spots.map((sp, i) => f.includes(i) ? ring(sp.x, sp.y, sp.r || 8, 'hit') : '').join('')}</g><circle id="srcur" cx="${c[0]}" cy="${c[1]}" r="7" style="display:${ui.cur ? 'inline' : 'none'}"/></svg>`;
  }
  function look(x, y) {
    const id = ui.focus, p = id && id !== 'reset' ? spec(id) : null; if (!p || p.type !== 'search') return;
    const f = found(id), g = $('#srsvg .rings'), near = (sp, k) => Math.hypot(sp.x - x, sp.y - y) <= (sp.r || 8) + 2;
    const i = p.spots.findIndex((sp, k) => !f.includes(k) && near(sp, k));
    if (i < 0) {
      if (p.spots.some((sp, k) => f.includes(k) && near(sp, k))) return say('You have already found that.');
      sfx('nope'); g?.insertAdjacentHTML('beforeend', ring(x, y, 6, 'no')); setTimeout(() => $('#srsvg .no')?.remove(), 650);
      st.srw[id] = (st.srw[id] || 0) + 1;
      if (st.srw[id] >= (p.tries || 4)) { st.srw[id] = 0; miss(p.fail || 'You have been poking at it for a while. Look more carefully.'); const n = $('.pn'); n?.classList.remove('shake'); void n?.offsetWidth; n?.classList.add('shake'); $('#mis').textContent = st.mis; }
      else say(p.nothing || 'Nothing there.');
      save(); return;
    }
    const sp = p.spots[i]; f.push(i); st.srw[id] = 0; sfx(sp.sfx || 'good'); save();
    g?.insertAdjacentHTML('beforeend', ring(sp.x, sp.y, sp.r || 8, 'hit new'));
    const all = f.length === p.spots.length;
    setTimeout(() => { if (sp.ok) sp.ok(api); if (all) { if (ui.focus === id) ui.focus = null; if (p.ok) p.ok(api); } render(); }, 500);
  }
  const svgPt = (sv, e) => { const m = sv.getScreenCTM(); if (!m) return null; const q = new DOMPoint(e.clientX, e.clientY).matrixTransform(m.inverse()); return [Math.max(0, Math.min(160, q.x)), Math.max(0, Math.min(110, q.y))]; };

  /* arrange: strips cut from one picture, to be put back in order */
  const ord = (id, p) => { const n = p.strips || 4; return st.ar[id] || (st.ar[id] = p.start ? [...p.start] : Array.from({ length: n }, (_, i) => (i + 1) % n)); };
  function arrangeHTML(id, p) {
    const n = p.strips || 4, w = 160 / n, A = ord(id, p), sel = ui.arSel;
    return `<p>${p.prompt || 'Put the strips back in order.'} <span class="sub">Tap two strips to swap them, or drag one onto another.</span></p><div class="arr">${A.map((k, i) => `<button class="strip${sel === i ? ' on' : ''}" data-act="arr" data-i="${i}" style="aspect-ratio:${w}/110" aria-label="Strip in place ${i + 1} of ${n}${sel === i ? ', picked up' : ''}. Arrow keys move it.">${svg(p.art(st), `${k * w} 0 ${w} 110`).replace('<svg ', '<svg preserveAspectRatio="none" ')}</button>`).join('')}</div>`;
  }
  function arrSwap(a, b) {
    const id = ui.focus, p = id && id !== 'reset' ? spec(id) : null; if (!p || p.type !== 'arrange') return;
    const A = ord(id, p); if (a !== b) { [A[a], A[b]] = [A[b], A[a]]; sfx('flip'); }
    ui.arSel = null; save();
    if (A.every((k, i) => k === i)) {
      sfx(p.okSound || 'good'); renderOv(); $('.arr')?.classList.add('ok');
      setTimeout(() => { if (ui.focus === id) ui.focus = null; p.ok(api); render(); }, 800);
    } else { renderOv(); $(`.strip[data-i="${b}"]`)?.focus({ preventScroll: true }); }
  }

  /* reveal: shine a light card across another card to see what is hidden in it */
  const revs = id => { const R = C[id] && C[id].reveal; return !R ? [] : Array.isArray(R) ? R : [R]; };
  const revOn = (a, b) => revs(a).find(R => R.on === b);
  function revealHTML() {
    const { l, t, x, y } = ui.rv, R = revOn(l, t), r = R.r || 20, done = st.rv[l + '>' + t], c = `cx="${x}" cy="${y}" r="${r}"`;
    return `<div class="fl ${C[t].k}"><div class="fr"><div class="fh"><span class="no">${t}</span><h2 id="ftitle">${C[l].t} on ${C[t].t.toLowerCase()}</h2></div><p class="fd" style="margin-top:8px">${R.prompt || `Move the ${C[l].t.toLowerCase()} slowly across the card.`}</p><div class="art big rvw${done ? ' ok' : ''}"><svg id="rvsvg" viewBox="0 0 160 110" tabindex="0" aria-label="Drag across the card to move the light. Arrow keys also move it.">${C[t].art(st)}<defs><radialGradient id="rvgi"><stop offset=".55" stop-color="#fff"/><stop offset="1" stop-color="#000"/></radialGradient><radialGradient id="rvgo"><stop offset=".55" stop-color="#000"/><stop offset="1" stop-color="#fff"/></radialGradient><mask id="rvin" maskUnits="userSpaceOnUse" x="0" y="0" width="160" height="110"><rect width="160" height="110" fill="#000"/><circle class="rvc" ${c} fill="url(#rvgi)"/></mask><mask id="rvout" maskUnits="userSpaceOnUse" x="0" y="0" width="160" height="110"><rect width="160" height="110" fill="#fff"/><circle class="rvc" ${c} fill="url(#rvgo)"/></mask></defs><rect width="160" height="110" fill="#000" opacity="${R.dark ?? .6}" mask="url(#rvout)"/><circle class="rvc" ${c} fill="${R.tint || '#ffd98a'}" opacity=".16"/><g mask="url(#rvin)">${R.art(st)}</g></svg></div><div class="fa">${btn('close', 'Put it down', 'alt')}</div></div><div class="bk"></div></div>`;
  }
  function rvMove(x, y) {
    if (!ui.rv) return; ui.rv.x = x; ui.rv.y = y;
    document.querySelectorAll('#rvsvg .rvc').forEach(c => { c.setAttribute('cx', x); c.setAttribute('cy', y); });
    const { l, t } = ui.rv, R = revOn(l, t), k = l + '>' + t;
    if (R.at && !st.rv[k] && Math.hypot(R.at[0] - x, R.at[1] - y) <= (R.within || 10)) {
      st.rv[k] = 1; sfx(R.sfx || 'good'); $('.rvw')?.classList.add('ok');
      if (R.ok) { R.ok(api); $('#msg').textContent = st.msg; }
      save();
    }
  }
  let rvDrag = false;

  function panelHTML(id) {
    const p = spec(id); if (!p) return '';
    const pr = p.prompt ? `<p>${p.prompt}</p>` : '';
    if (p.type === 'button' || p.type === 'goto') return pr + btn('panel', p.label, 'go');
    if (p.type === 'code') return pr + dials(lock(id, p), chars(p), p.chars === 'letters' ? 'Letter' : 'Digit', p.chars === 'letters' ? 26 : 10) + btn('try', p.tryLabel || 'Try it', 'go');
    if (p.type === 'pipes') return pipesHTML(id, p);
    if (p.type === 'arrange') return arrangeHTML(id, p);
    if (p.type === 'search') { const n = p.spots.length, f = found(id).length; return `<p>${p.prompt || 'Tap the picture where you want to look.'}</p>` + (n > 1 ? `<p class="sub">Found ${f} of ${n}.</p>` : ''); }
    if (p.type === 'sequence') {
      const done = st.sq[id] || [];
      return pr + `<div class="seq">${p.options.map(opt).map(o => { const k = done.indexOf(o.id); return `<button class="sq${k >= 0 ? ' on' : ''}" data-act="seq" data-v="${o.id}"${k >= 0 ? ' disabled' : ''}><b>${k >= 0 ? k + 1 : ''}</b>${o.label}</button>`; }).join('')}</div>` + (done.length ? btn('seqReset', 'Start again', 'alt') : '');
    }
    return pr;
  }
  function focusHTML(id) {
    const c = C[id], inHand = st.hand.includes(id), H = S.hints && S.hints[id], n = st.hs[id] || 0, p = panelHTML(id);
    const bs = ui.side === 'b' && c.back, art = bs ? c.back.art(st) : c.art(st), P = !bs && spec(id), srch = P && P.type === 'search';
    const d = bs ? (typeof c.back.d === 'function' ? c.back.d(st) : c.back.d || '') : desc(id);
    const handle = (c.back ? btn('side', bs ? 'Turn to the front' : 'Turn it over', 'alt') : '') + (c.turn ? btn('rot', 'Rotate', 'alt') : '');
    const front = `<div class="fh"><span class="no">${id}</span><h2 id="ftitle">${c.t}${bs ? ', back' : ''}</h2><span class="kd">${KIND[c.k]}</span></div><div class="art big${srch ? ' srch' : ''}">${srch ? searchArt(id, P, art) : artSvg(id, art)}</div><p class="fd">${d}</p>${p && !bs ? `<div class="pn${ui.shake ? ' shake' : ''}">${p}</div>` : ''}<div class="fa">${inHand ? btn('pick', c.pick || (c.overlay ? 'Lay it over a card…' : c.reveal ? 'Shine it on a card…' : 'Use on a card…'), 'go') : ''}${handle}${H && !solved(id) ? btn('hint', n ? 'See hints' : 'Hint (adds one)', 'alt') : ''}${btn('close', 'Close', 'alt')}</div>`;
    const back = H ? `<h3>Hints · ${c.t}</h3><ol>${H.slice(0, n).map(h => `<li>${h}</li>`).join('')}</ol><div class="fa">${n < H.length ? btn('more', 'Another hint (adds one)', 'alt') : ''}${btn('unflip', 'Back to the card')}</div>` : '';
    return `<div class="fl ${c.k}${ui.flip ? ' on' : ''}"><div class="fr">${front}</div><div class="bk">${back}</div></div>`;
  }
  /* "Use on a card…": a plain list of every card this one can be used on */
  function useHTML() {
    const a = ui.pf, lay = !!C[a].overlay;
    const item = id => `<button class="pk" data-act="useOn" data-v="${id}"><span class="art">${artSvg(id, C[id].art(st))}</span><b>${C[id].t}</b></button>`;
    const table = S.scenes[st.sc].cards, hand = st.hand.filter(id => id !== a);
    return `<div class="fl ${C[a].k}"><div class="fr"><div class="fh"><span class="no">${a}</span><h2 id="ftitle">${lay ? 'Lay' : 'Use'} ${C[a].t} ${lay ? 'over' : 'on'}…</h2></div><p class="fd" style="margin-top:8px">Pick a card.</p><h3 class="pkh">On the table · ${S.scenes[st.sc].name}</h3><div class="pks">${table.map(item).join('')}</div>${hand.length ? `<h3 class="pkh">In your hand</h3><div class="pks">${hand.map(item).join('')}</div>` : ''}<div class="fa">${btn('back', 'Back to the card', 'alt')}${btn('close', 'Close', 'alt')}</div></div><div class="bk"></div></div>`;
  }
  function alignHTML() {
    const { o, t, x, y, r } = ui.al, O = C[o].overlay, [px, py] = O.pivot || [80, 55];
    return `<div class="fl ${C[t].k}"><div class="fr"><div class="fh"><span class="no">${t}</span><h2 id="ftitle">${C[o].t} on ${C[t].t.toLowerCase()}</h2></div><p class="fd" style="margin-top:8px">${ui.al.done ? 'Lined up.' : `Drag the ${C[o].t.toLowerCase()} to line it up${O.prompt ? '. ' + O.prompt : '.'}`}</p><div class="art big aln${ui.al.done ? ' ok' : ''}"><svg id="alsvg" viewBox="0 0 160 110" aria-label="Drag to move the ${C[o].t.toLowerCase()}; arrow keys also move it, R rotates it" tabindex="0">${C[t].art(st)}<g id="alg" transform="translate(${x} ${y}) rotate(${r} ${px} ${py})">${O.art(st)}</g></svg></div><div class="fa">${ui.al.done ? '' : btn('alRot', 'Rotate it', 'go') + btn('close', 'Put it down', 'alt')}</div></div><div class="bk"></div></div>`;
  }
  function alPlace() {
    const { x, y, r } = ui.al, O = C[ui.al.o].overlay, [px, py] = O.pivot || [80, 55];
    $('#alg')?.setAttribute('transform', `translate(${x} ${y}) rotate(${r} ${px} ${py})`);
    const tol = O.tol || 4, rr = ((r % 360) + 360) % 360;
    if (!ui.al.done && Math.abs(x) <= tol && Math.abs(y) <= tol && rr === 0) {
      ui.al.done = true; ui.al.x = 0; ui.al.y = 0; alDrag = null; sfx('good'); st.al[ui.al.o] = 1; renderOv();
      setTimeout(() => { ui.focus = null; ui.al = null; O.ok(api); render(); }, 900);
    }
  }
  let alDrag = null;
  function introHTML() {
    const I = S.intro;
    return `<div class="fl"><div class="fr">${I.art ? `<div class="art big">${svg(I.art())}</div>` : ''}<h2 id="ftitle" style="font-size:clamp(28px,6vw,38px)">${I.title || S.title}</h2><p class="fd" style="margin-top:10px">${I.text}</p><ul class="how">${(I.how || HOW).map(([d, t]) => `<li>${svg(`<path d="${d}" fill="none" stroke="#c8793d" stroke-width="2" stroke-linejoin="round"/>`, '0 0 22 22')}<span>${t}</span></li>`).join('')}</ul><div class="fa">${Q && !st.pre ? btn('quizPre', 'Quick check first', 'go') + btn('begin', 'Skip it and play', 'alt') : btn('begin', I.button || 'Turn the first card', 'go')}</div></div><div class="bk"></div></div>`;
  }
  /* learning rooms: the same few questions before and after, so a player can see what the room taught */
  const L = S.learn, Q = L && L.quiz, score = a => a ? a.filter((v, i) => v === Q[i].a).length : null;
  function quizHTML() {
    const post = ui.qz === 'post', shown = post && st.post, A = shown ? st.post : ui.qa, all = Q.every((_, i) => A[i] != null);
    const head = post ? (shown ? `Before: ${st.pre ? score(st.pre) + ' of ' + Q.length : 'skipped'} · Now: ${score(st.post)} of ${Q.length}` : 'The same questions as at the start. What stuck?') : 'A few quick questions before you play. Guess if you are not sure: this shows what the room teaches, not how good you are. The answers come at the end.';
    return `<div class="fl"><div class="fr"><p class="kick">${post ? 'After' : 'Before'} you play</p><h2 id="ftitle">${post ? (shown ? 'How you did' : 'Check what stuck') : 'Quick check'}</h2><p class="fd" style="margin-top:8px">${head}</p><ol class="qz">${Q.map((q, i) => `<li><p>${q.q}</p><div class="qo" role="group" aria-label="Question ${i + 1}">${q.options.map((o, j) => `<button data-act="qpick" data-q="${i}" data-v="${j}" class="${A[i] === j ? 'on' : ''}${shown && j === q.a ? ' ok' : ''}${shown && A[i] === j && j !== q.a ? ' no' : ''}" aria-pressed="${A[i] === j}"${shown ? ' disabled' : ''}>${o}</button>`).join('')}</div>${shown ? `<p class="why">${A[i] === q.a ? 'Right. ' : 'Not quite. '}${q.why}</p>` : ''}</li>`).join('')}</ol><div class="fa">${shown ? btn('qback', 'Back', 'go') : `<button class="btn go" data-act="qdone"${all ? '' : ' disabled'}>${post ? 'Check my answers' : 'Done, start playing'}</button>`}${post && !shown ? btn('qback', 'Not now', 'alt') : ''}</div></div><div class="bk"></div></div>`;
  }
  function rating() {
    if (S.rating) return S.rating(st);
    let r = 3; if (st.mis > par.mistakes) r--; if (st.hn > par.hints) r--; if (st.el > par.minutes * 60000) r--; return Math.max(1, r);
  }
  function endHTML() {
    const E = S.end, r = rating(), icon = S.ratingIcon || star;
    return `<div class="fl"><div class="fr"><div class="fh"><span class="no">${E.no}</span><h2 id="ftitle">${E.title}</h2><span class="kd">The end</span></div>${E.art ? `<div class="art big">${svg(E.art())}</div>` : ''}<p class="fd">${E.text}</p><div class="rate" aria-label="${r} of 3 ${S.ratingName || 'stars'}">${[0, 1, 2].map(i => icon(i < r)).join('')}</div><div class="res"><div><b>${fmt(st.el)}</b><span>time</span></div><div><b>${st.mis}</b><span>${S.mistakeWord ? S.mistakeWord + ' ' : 'wrong '}${S.mistakeNoun || 'codes'}</span></div><div><b>${st.hn}</b><span>hints</span></div></div>${L ? `<p class="kick">What you just did</p><ul class="ideas">${L.ideas.map(t => `<li>${t}</li>`).join('')}</ul>` + (Q ? `<p class="fd">${st.post ? `Quick check: ${st.pre ? score(st.pre) + ' of ' + Q.length + ' before, ' : ''}${score(st.post)} of ${Q.length} after.` : 'Now try the quick check again, to see what stuck.'}</p>` : '') : ''}<div class="fa">${Q ? btn('quizPost', st.post ? 'See the answers' : 'Check what stuck', 'go') : ''}${btn('doReset', 'Play again', Q ? 'alt' : 'go')}<a class="btn alt" style="display:inline-grid;place-items:center;text-decoration:none" href="${S.home || '../../'}">All stories</a></div></div><div class="bk"></div></div>`;
  }
  /* a room's chapter card, shown once, the first time the player arrives in it */
  const chapterDue = () => st.on && !st.done && S.scenes[st.sc].chapter && !(st.ch || {})[st.sc];
  function chapterHTML() {
    const c = S.scenes[st.sc].chapter, n = SK.indexOf(st.sc) + 1;
    return `<div class="fl chap"><div class="fr">${c.art ? `<div class="art big">${svg(c.art(st))}</div>` : ''}<p class="kick">${c.kicker || 'Chapter ' + n}</p><h2 id="ftitle" style="font-size:clamp(26px,5.6vw,36px)">${c.title || S.scenes[st.sc].name}</h2><p class="fd" style="margin-top:10px">${c.text}</p><div class="fa">${btn('chapter', c.button || 'Go on', 'go')}</div></div><div class="bk"></div></div>`;
  }
  function resetHTML() {
    return `<div class="fl"><div class="fr"><h2 id="ftitle">Start over?</h2><p class="fd" style="margin-top:10px">The deck is gathered up and shuffled back. Your time, mistakes and hints reset to zero.</p><div class="fa">${btn('doReset', 'Start over', 'go')}${btn('close', 'Keep playing', 'alt')}</div></div><div class="bk"></div></div>`;
  }
  function renderOv() {
    const ov = $('#ov'), fc = $('#fc');
    let h = '';
    if (!st.on) h = ui.qz === 'pre' ? quizHTML() : introHTML(); else if (st.done) h = ui.qz === 'post' ? quizHTML() : endHTML(); else if (chapterDue()) h = chapterHTML(); else if (ui.focus === 'reset') h = resetHTML(); else if (ui.focus === 'align') h = alignHTML(); else if (ui.focus === 'reveal') h = revealHTML(); else if (ui.focus === 'use') h = useHTML(); else if (ui.focus) h = focusHTML(ui.focus);
    ui.shake = false;
    if (!h) { ov.hidden = true; fc.innerHTML = ''; return; }
    const was = ov.hidden; ov.hidden = false; fc.innerHTML = h; fc.setAttribute('aria-labelledby', 'ftitle');
    if (was) fc.focus({ preventScroll: true });
  }
  function render() {
    $('#mis').textContent = st.mis; $('#hn').textContent = st.hn; tick();
    for (const k of SK) { const b = $('#t-' + k); b.setAttribute('aria-selected', st.sc === k); b.disabled = !isOpen(k); b.querySelector('.lk').hidden = isOpen(k); }
    const sc = S.scenes[st.sc];
    $('#scn').textContent = sc.desc || '';
    $('#locs').style.setProperty('--n', Math.min(4, sc.cards.length));
    $('#locs').innerHTML = sc.cards.map(card).join('');
    $('#hand').innerHTML = st.hand.length ? st.hand.map(card).join('') : '<p class="empty">Cards you find land here.</p>';
    const left = DECK - st.dealt.length; $('#dcount').textContent = left === 1 ? '1 card left' : left + ' cards left';
    $('#deck').style.visibility = left ? 'visible' : 'hidden';
    $('#msg').textContent = st.msg;
    $('#tip').hidden = !(st.on && !st.done && st.hand.length && !st.tried);
    $('#sel').hidden = !ui.sel; if (ui.sel) $('#selt').textContent = `Choose a card to use the ${C[ui.sel].t} on.`;
    document.body.classList.toggle('picking', !!ui.sel);
    renderOv();
    requestAnimationFrame(fly);
    save();
    ambSync();
  }
  function fly() {
    const d = $('#deck').getBoundingClientRect(); let i = 0;
    for (const id of ui.nw) {
      const el = document.querySelector(`#locs .card[data-id="${id}"],#hand .card[data-id="${id}"]`); if (!el || RM || !el.animate) continue;
      const r = el.getBoundingClientRect(), dx = d.left + d.width / 2 - (r.left + r.width / 2), dy = d.top + d.height / 2 - (r.top + r.height / 2), s = d.width / r.width;
      el.animate([{ transform: `translate(${dx}px,${dy}px) scale(${s}) rotateY(180deg) rotate(-6deg)` }, { transform: 'none' }], { duration: 750, delay: i++ * 160, easing: 'cubic-bezier(.2,.8,.2,1)', fill: 'backwards' });
    }
    ui.nw = [];
  }
  function open(id) { sfx('flip'); ui.focus = id; ui.flip = false; ui.side = 'f'; ui.cur = null; ui.arSel = null; render(); }
  function close() { ui.focus = null; ui.flip = false; ui.side = 'f'; ui.al = null; alDrag = null; ui.rv = null; rvDrag = false; ui.cur = null; ui.arSel = null; render(); }
  function use(a, b) {
    ui.sel = null; ui.focus = null;
    if (a === b) return render();
    st.tried = true;
    const ov = C[a].overlay && C[a].overlay.on === b ? a : C[b].overlay && C[b].overlay.on === a ? b : null;
    if (ov && !st.al[ov]) {
      const O = C[ov].overlay, s0 = O.start || {};
      sfx('lift'); ui.focus = 'align'; ui.al = { o: ov, t: ov === a ? b : a, x: s0.x ?? -24, y: s0.y ?? -14, r: s0.r || 0, done: false };
      return render();
    }
    const rv = revOn(a, b) ? [a, b] : revOn(b, a) ? [b, a] : null;
    if (rv) { sfx('lift'); ui.focus = 'reveal'; ui.rv = { l: rv[0], t: rv[1], x: 80, y: 55 }; return render(); }
    const f = S.uses && S.uses[a + '>' + b];
    if (f) { st.nope = 0; try { f(api); } catch (e) { console.error('Card Escape: the handler for ' + a + '>' + b + ' failed', e); } }
    else {
      sfx('nope'); st.nope = (st.nope || 0) + 1;
      const t = S.noEffect ? S.noEffect(C[a], C[b]) : `You try the ${C[a].t.toLowerCase()} on the ${C[b].t.toLowerCase()}. Nothing happens.`;
      say(st.nope >= 3 && S.hints ? t + ' Stuck? Open the card you are trying to solve and press Hint.' : t);
    }
    render();
  }
  // Browsers only allow sound after the player has clicked or pressed a key on the page.
  let gesture = false;
  function ambSync() {
    if (!S.ambience) return;
    Amb.vol = S.ambienceVolume ?? 1;
    if (ambOn && !muted && st.on && gesture && Amb.start()) { let L = []; try { L = S.ambience(st); } catch (e) { console.error('Card Escape: ambience() failed', e); } Amb.set(L); }
    else Amb.stop();
  }
  for (const ev of ['pointerdown', 'keydown']) addEventListener(ev, () => { if (!gesture) { gesture = true; ambSync(); } }, { capture: true });
  function setAmb(on) {
    ambOn = on; try { localStorage.setItem(AMB_KEY, on ? '1' : '0'); } catch (e) {}
    const b = $('#amb'); if (!b) return;
    b.setAttribute('aria-pressed', String(on)); b.querySelector('span').textContent = on ? 'Ambience on' : 'Ambience off'; b.querySelector('.ax').style.display = on ? 'none' : '';
  }
  function setMute(m) {
    muted = m; try { localStorage.setItem(MUTE_KEY, m ? '1' : '0'); } catch (e) {}
    const b = $('#mute'); b.setAttribute('aria-pressed', String(!m)); b.querySelector('span').textContent = m ? 'Sound off' : 'Sound on'; b.querySelector('.wv').style.display = m ? 'none' : '';
  }

  function act(a, d) {
    const i = +d.i, dir = +d.d, p = ui.focus && ui.focus !== 'reset' ? spec(ui.focus) : null;
    switch (a) {
      case 'begin': sfx('flip'); st.on = true; t0 = performance.now(); if (S.start.say) say(S.start.say); render(); break;
      case 'close': close(); break;
      case 'quizPre': sfx('flip'); ui.qz = 'pre'; ui.qa = []; render(); break;
      case 'quizPost': sfx('flip'); ui.qz = 'post'; ui.qa = []; render(); break;
      case 'qpick': if (!ui.qz || (ui.qz === 'post' && st.post)) return; sfx('click'); ui.qa[+d.q] = +d.v; renderOv(); $(`[data-act=qpick][data-q="${d.q}"][data-v="${d.v}"]`)?.focus({ preventScroll: true }); break;
      case 'qdone': if (!Q.every((_, k) => ui.qa[k] != null)) return; if (ui.qz === 'pre') { st.pre = [...ui.qa]; ui.qz = null; save(); return act('begin', {}); } st.post = [...ui.qa]; sfx('good'); save(); render(); break;
      case 'qback': ui.qz = null; render(); break;
      case 'chapter': sfx('flip'); (st.ch || (st.ch = {}))[st.sc] = 1; ui.focus = null; render(); break;
      case 'mute': setMute(!muted); if (!muted) sfx('click'); ambSync(); break;
      case 'amb': setAmb(!ambOn); sfx('click'); ambSync(); break;
      case 'sc': if (!isOpen(d.s)) return; st.sc = d.s; render(); break;
      case 'reset': ui.focus = 'reset'; renderOv(); break;
      case 'doReset': st = st0(); t0 = performance.now(); ui.focus = null; ui.sel = null; ui.flip = false; render(); break;
      case 'pick': sfx('click'); ui.pf = ui.focus; ui.focus = 'use'; render(); break;
      case 'useOn': use(ui.pf, +d.v); break;
      case 'back': sfx('flip'); ui.focus = ui.pf; render(); break;
      case 'cancel': ui.sel = null; render(); break;
      case 'panel':
        if (!p) return;
        ui.focus = null;
        if (p.type === 'goto') st.sc = p.scene; else p.run(api);
        render(); break;
      case 'dial': dialStep(i, dir); break;
      case 'try': {
        if (!p) return;
        const v = lock(ui.focus, p).map(chars(p)).join('');
        if (v === String(p.answer).toUpperCase()) { sfx('good'); ui.focus = null; p.ok(api); }
        else miss(p.fail || 'That isn’t it.');
        render(); break;
      }
      case 'pipe': {
        if (!p || p.done) return; sfx('turn');
        const id = ui.focus, R = pz(id, p); R[i]++;
        const { wet, ok } = flow(id, p);
        document.querySelectorAll('.tile').forEach((b, k) => { const s = b.querySelector('svg'); s.style.transform = `rotate(${R[k] * 90}deg)`; const w = wet.has(k) ? '#58c4ff' : '#16302a'; s.querySelector('.w').setAttribute('stroke', w); s.querySelector('.wc').setAttribute('fill', w); });
        save();
        if (ok) { sfx(p.okSound || 'good'); p.ok(api); setTimeout(render, 650); }
        break;
      }
      case 'seq': {
        if (!p) return;
        const id = ui.focus, o = p.options.map(opt).find(x => x.id === d.v), done = st.sq[id] || (st.sq[id] = []);
        if (!o || done.includes(o.id)) return;
        sfx(o.sfx || 'click'); done.push(o.id);
        if (done.length === p.answer.length) {
          st.sq[id] = [];
          if (done.join() === p.answer.join()) { ui.focus = null; p.ok(api); }
          else miss(p.fail || 'Nothing happens. Try a different order.');
        }
        render(); break;
      }
      case 'arr': {
        if (!p || p.type !== 'arrange') return;
        if (ui.arSel == null) { ui.arSel = i; sfx('lift'); renderOv(); $(`.strip[data-i="${i}"]`)?.focus({ preventScroll: true }); }
        else arrSwap(ui.arSel, i);
        break;
      }
      case 'seqReset': sfx('flip'); st.sq[ui.focus] = []; renderOv(); save(); break;
      case 'hint': { sfx('hint'); const id = ui.focus; if (!st.hs[id]) { st.hs[id] = 1; st.hn++; } ui.flip = false; render(); requestAnimationFrame(() => requestAnimationFrame(() => { ui.flip = true; $('.fl')?.classList.add('on'); })); break; }
      case 'more': { sfx('hint'); const id = ui.focus; st.hs[id] = (st.hs[id] || 0) + 1; st.hn++; ui.flip = true; render(); break; }
      case 'side': {
        sfx('flip'); ui.side = ui.side === 'b' ? 'f' : 'b'; renderOv();
        const n = $('.fr'); if (n && n.animate && !RM) n.animate([{ transform: 'rotateY(90deg)' }, { transform: 'none' }], { duration: 260, easing: 'ease-out' });
        $('[data-act=side]')?.focus({ preventScroll: true });
        break;
      }
      case 'rot': {
        const id = ui.focus; sfx('turn'); st.rot[id] = (st.rot[id] || 0) + 1;
        const el = $('.art.big svg'); if (el) el.style.cssText = turnCss(id);
        if (C[id].onTurn) { C[id].onTurn(((st.rot[id] % 4) + 4) % 4, api); $('#msg').textContent = st.msg; if (ui.nw.length) setTimeout(render, 320); }
        save(); break;
      }
      case 'alRot': if (!ui.al || ui.al.done) return; sfx('turn'); ui.al.r += 90; alPlace(); break;
      case 'unflip': sfx('flip'); ui.flip = false; $('.fl')?.classList.remove('on'); break;
    }
  }

  /* ---------- events ---------- */
  document.addEventListener('click', e => {
    const a = e.target.closest('[data-act]'); if (a) { act(a.dataset.act, a.dataset); return; }
    const sv = e.target.closest('#srsvg'); if (sv) { const q = svgPt(sv, e); if (q) { ui.cur = null; $('#srcur') && ($('#srcur').style.display = 'none'); look(q[0], q[1]); } return; }
    if (e.target.id === 'ov' && st.on && !st.done) { close(); return; }
    const c = e.target.closest('#locs .card'); if (c) { const id = +c.dataset.id; if (ui.sel) use(ui.sel, id); else open(id); }
  });
  addEventListener('keydown', e => {
    if (e.key === 'Escape' && ui.al && ui.al.done) return;
    if (e.key === 'Escape' && chapterDue()) return act('chapter', {});
    if (e.key === 'Escape') { if (ui.sel) { ui.sel = null; render(); } else if (ui.focus) close(); return; }
    const dr = e.target.closest && e.target.closest('.drum');
    if (dr && (e.key === 'ArrowUp' || e.key === 'ArrowDown')) { e.preventDefault(); dialStep(+dr.dataset.i, e.key === 'ArrowUp' ? 1 : -1); return; }
    const mv4 = { ArrowLeft: [-4, 0], ArrowRight: [4, 0], ArrowUp: [0, -4], ArrowDown: [0, 4] }[e.key];
    if (e.target.id === 'srsvg') {
      if (mv4) { e.preventDefault(); const c = ui.cur || [80, 55]; ui.cur = [Math.max(0, Math.min(160, c[0] + mv4[0])), Math.max(0, Math.min(110, c[1] + mv4[1]))]; const k = $('#srcur'); k.setAttribute('cx', ui.cur[0]); k.setAttribute('cy', ui.cur[1]); k.style.display = 'inline'; return; }
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); const c = ui.cur || [80, 55]; ui.cur = c; look(c[0], c[1]); return; }
    }
    if (ui.focus === 'reveal' && ui.rv && mv4) { e.preventDefault(); rvMove(Math.max(0, Math.min(160, ui.rv.x + mv4[0])), Math.max(0, Math.min(110, ui.rv.y + mv4[1]))); return; }
    const sp = e.target.closest && e.target.closest('.strip');
    if (sp && (e.key === 'ArrowLeft' || e.key === 'ArrowRight')) { e.preventDefault(); const i = +sp.dataset.i, j = i + (e.key === 'ArrowLeft' ? -1 : 1); if (j >= 0 && j < document.querySelectorAll('.strip').length) arrSwap(i, j); return; }
    if (ui.focus === 'align' && ui.al && !ui.al.done) {
      const mv = { ArrowLeft: [-2, 0], ArrowRight: [2, 0], ArrowUp: [0, -2], ArrowDown: [0, 2] }[e.key];
      if (mv) { e.preventDefault(); ui.al.x += mv[0]; ui.al.y += mv[1]; alPlace(); return; }
      if (e.key === 'r' || e.key === 'R') { act('alRot', {}); return; }
    }
    const c = e.target.classList && e.target.classList.contains('card') ? e.target : null;
    if (c && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); const id = +c.dataset.id; if (ui.sel && ui.sel !== id) use(ui.sel, id); else if (ui.sel === id) { ui.sel = null; render(); } else open(id); }
  });
  /* rolling a wheel: every STEP pixels of drag turns it one place; dragging up brings up the next value */
  const STEP = 22; let roll = null, wheelAcc = 0;
  document.addEventListener('pointerdown', e => {
    const d = e.target.closest && e.target.closest('.drum'); if (!d || e.button > 0) return;
    e.preventDefault(); d.focus({ preventScroll: true }); try { d.setPointerCapture(e.pointerId); } catch (x) {}
    roll = { i: +d.dataset.i, y: e.clientY, el: d };
  });
  addEventListener('pointermove', e => {
    if (!roll) return; e.preventDefault();
    let dy = roll.y - e.clientY;
    while (Math.abs(dy) >= STEP) { const s = Math.sign(dy); dialStep(roll.i, s, true); roll.y -= s * STEP; dy -= s * STEP; }
    const w = document.querySelector(`.drum[data-i="${roll.i}"] .dw`); if (w) w.style.transform = `translateY(${-dy * .6}px)`;
  }, { passive: false });
  const endRoll = () => { if (!roll) return; const w = document.querySelector(`.drum[data-i="${roll.i}"] .dw`); if (w) w.style.transform = ''; roll = null; };
  addEventListener('pointerup', endRoll); addEventListener('pointercancel', endRoll);
  document.addEventListener('wheel', e => {
    const d = e.target.closest && e.target.closest('.drum'); if (!d) return;
    e.preventDefault(); wheelAcc += e.deltaMode ? e.deltaY * 30 : e.deltaY;
    while (Math.abs(wheelAcc) >= 40) { const s = Math.sign(wheelAcc); dialStep(+d.dataset.i, s); wheelAcc -= s * 40; }
  }, { passive: false });
  /* the light in a reveal view follows the mouse, or a finger dragged across the card */
  document.addEventListener('pointerdown', e => {
    const sv = e.target.closest && e.target.closest('#rvsvg'); if (!sv) return;
    e.preventDefault(); rvDrag = true; try { sv.setPointerCapture(e.pointerId); } catch (x) {}
    const q = svgPt(sv, e); if (q) rvMove(...q);
  });
  addEventListener('pointermove', e => {
    if (ui.focus !== 'reveal') return; const sv = $('#rvsvg'); if (!sv) return;
    if (rvDrag || (e.pointerType === 'mouse' && sv.contains(e.target))) { const q = svgPt(sv, e); if (q) rvMove(...q); }
  });
  /* dragging one strip onto another swaps them */
  let arDrag = null;
  document.addEventListener('pointerdown', e => { const b = e.target.closest && e.target.closest('.strip'); if (b) arDrag = { i: +b.dataset.i, x: e.clientX, y: e.clientY, el: b }; });
  addEventListener('pointermove', e => {
    if (!arDrag) return;
    if (Math.hypot(e.clientX - arDrag.x, e.clientY - arDrag.y) > 10) { arDrag.moved = true; arDrag.el.classList.add('drag'); }
    if (arDrag.moved) { arDrag.el.style.transform = `translate(${e.clientX - arDrag.x}px,${e.clientY - arDrag.y}px)`; const t = document.elementsFromPoint(e.clientX, e.clientY).find(x => x.classList.contains('strip') && x !== arDrag.el); document.querySelectorAll('.strip.tgt').forEach(x => x !== t && x.classList.remove('tgt')); t?.classList.add('tgt'); }
  });
  addEventListener('pointerup', e => {
    const d = arDrag; arDrag = null; rvDrag = false; if (!d || !d.moved) return;
    d.el.style.transform = ''; d.el.classList.remove('drag');
    const t = document.elementsFromPoint(e.clientX, e.clientY).find(x => x.classList.contains('strip') && x !== d.el);
    document.querySelectorAll('.strip.tgt').forEach(x => x.classList.remove('tgt'));
    if (t) { ui.arSel = null; arrSwap(d.i, +t.dataset.i); } else renderOv();
  });
  let drag = null;
  $('#hand').addEventListener('pointerdown', e => { const c = e.target.closest('.card'); if (!c || e.button > 0) return; drag = { id: +c.dataset.id, x: e.clientX, y: e.clientY, el: c, g: null, ov: null }; });
  document.addEventListener('pointerdown', e => {
    const sv = e.target.closest && e.target.closest('#alsvg'); if (!sv || !ui.al || ui.al.done) return;
    e.preventDefault(); sfx('lift');
    alDrag = { sx: e.clientX, sy: e.clientY, x0: ui.al.x, y0: ui.al.y, k: 160 / sv.getBoundingClientRect().width };
  });
  addEventListener('pointermove', e => {
    if (alDrag && ui.al) { ui.al.x = alDrag.x0 + (e.clientX - alDrag.sx) * alDrag.k; ui.al.y = alDrag.y0 + (e.clientY - alDrag.sy) * alDrag.k; alPlace(); return; }
    if (!drag) return;
    if (!drag.g) {
      if (Math.hypot(e.clientX - drag.x, e.clientY - drag.y) < 8) return;
      const r = drag.el.getBoundingClientRect(), g = drag.el.cloneNode(true);
      g.classList.add('ghost'); g.removeAttribute('data-drop'); g.style.width = r.width + 'px'; g.style.height = r.height + 'px';
      sfx('lift'); document.body.append(g); drag.g = g; drag.el.classList.add('lift'); document.body.classList.add('dragging');
    }
    e.preventDefault();
    drag.g.style.left = e.clientX + 16 + 'px'; drag.g.style.top = e.clientY + 16 + 'px';
    if (e.clientY < 70) scrollBy(0, -14); else if (e.clientY > innerHeight - 70) scrollBy(0, 14);
    const tid = dropTarget(e.clientX, e.clientY, drag.id);
    if (drag.ov !== tid) { drag.ov?.classList.remove('over'); tid?.classList.add('over'); drag.ov = tid; }
    const lab = $('#dlab'), a = C[drag.id], b = tid && C[+tid.dataset.id];
    lab.hidden = false; lab.classList.toggle('on', !!b);
    const lay = b && a.overlay && a.overlay.on === +tid.dataset.id, shine = b && revOn(drag.id, +tid.dataset.id);
    lab.textContent = b ? `${lay ? 'Lay' : shine ? 'Shine' : 'Use'} ${a.t} ${lay ? 'over' : 'on'} ${b.t}` : 'Drop it on a card';
    lab.style.left = e.clientX + 'px'; lab.style.top = e.clientY - 18 + 'px';
  }, { passive: false });
  /* the card under the pointer, or failing that the nearest one within 28px */
  function dropTarget(x, y, self) {
    const hit = document.elementFromPoint(x, y)?.closest('[data-drop]');
    if (hit && +hit.dataset.id !== self) return hit;
    let best = null, bd = 28;
    for (const el of document.querySelectorAll('#locs [data-drop],#hand [data-drop]')) {
      if (+el.dataset.id === self) continue;
      const r = el.getBoundingClientRect(), dx = Math.max(r.left - x, 0, x - r.right), dy = Math.max(r.top - y, 0, y - r.bottom), dd = Math.hypot(dx, dy);
      if (dd < bd) { bd = dd; best = el; }
    }
    return best;
  }
  const endDrag = cancel => {
    if (!drag) return; const d = drag; drag = null;
    if (d.g) {
      d.g.remove(); d.el.classList.remove('lift'); d.ov?.classList.remove('over'); document.body.classList.remove('dragging'); $('#dlab').hidden = true;
      if (cancel) return;
      if (d.ov) use(d.id, +d.ov.dataset.id); else say(`Drop the ${C[d.id].t.toLowerCase()} on a card to use it. Cards light up while you drag.`);
      return;
    }
    if (cancel) return;
    if (ui.sel) { if (ui.sel !== d.id) use(ui.sel, d.id); else { ui.sel = null; render(); } } else open(d.id);
  };
  addEventListener('pointerup', () => { alDrag = null; endDrag(false); });
  addEventListener('pointercancel', () => endDrag(true));

  /* ---------- time and saving ---------- */
  function tick() { $('#time').textContent = fmt(elapsed()); }
  function save() { try { localStorage.setItem(KEY, JSON.stringify({ ...st, el: elapsed() })); } catch (e) {} }
  let saved = null; try { saved = JSON.parse(localStorage.getItem(KEY) || 'null'); } catch (e) {}
  /* a story whose puzzles changed sets a higher saveVersion, so old saves start fresh instead of breaking */
  st = saved && saved.v === 1 && (saved.sv || 1) === (S.saveVersion || 1) ? { ...st0(), ...saved } : st0(); t0 = performance.now();
  setMute(muted); setAmb(ambOn);
  render();
  setInterval(tick, 1000);
}

window.CardEscape = { run, h: { svg, rep, petals }, audio: { tone, noise, sfx, SFX, amb: Amb } };
})();
