/*
  The Drowned Choir: a cult-horror story for the Card Escape engine.
  Saltmarrow, 1924. You are a newspaper reporter looking into the fishermen who keep vanishing
  from a small harbour town. The Choir of the Low Tide caught you snooping and locked you in the
  vestry of their chapel. At high water tonight they will sing something up out of the sea.
  Everything here is original.
*/
const { rep } = CardEscape.h;
const { tone, noise, SFX } = CardEscape.audio;

const SEA = '#0f2a2a', DSEA = '#081a1b', STONE = '#4a4f4c', DST = '#2c302e', CANDLE = '#f0a63c', ROBE = '#5a1f2a', PARCH = '#e8dcbe', INK = '#2a2420', BRASS = '#b8913a', SICK = '#7fd1b9', BONE = '#d9d2bf';
const F = 'font-family="Cormorant Garamond, Georgia, serif"';
const T = 'font-family="Special Elite, Courier New, monospace"';
const wall = () => `<rect width="160" height="110" fill="${DST}"/>` + rep(6, r => rep(6, c => `<rect x="${c * 28 + (r % 2) * 14 - 8}" y="${r * 18}" width="26" height="16" fill="${STONE}" opacity="${.5 + ((r * 7 + c * 3) % 5) / 12}"/>`)) + `<rect y="96" width="160" height="14" fill="#1c201e"/>`;
const candle = (x, y, lit = true) => `<rect x="${x - 2}" y="${y}" width="4" height="12" fill="${BONE}"/>` + (lit ? `<path d="M${x} ${y - 7}c-3 3-2 6 0 7 2-1 3-4 0-7z" fill="${CANDLE}"/><circle cx="${x}" cy="${y - 3}" r="9" fill="${CANDLE}" opacity=".15"/>` : '');
/* the four sigils of the Choir: moon, shell, tide, star */
const SIG = {
  moon: (x, y, c) => `<path d="M${x + 4} ${y - 7}a8 8 0 1 0 0 14a6 6 0 1 1 0-14z" fill="${c}"/>`,
  shell: (x, y, c) => `<path d="M${x - 8} ${y + 5}c0-12 16-12 16 0z" fill="${c}"/>` + rep(4, i => `<path d="M${x} ${y + 5}L${x - 6 + i * 4} ${y - 4}" stroke="${DSEA}" stroke-width="1"/>`),
  tide: (x, y, c) => `<path d="M${x - 9} ${y}c3-5 6-5 9 0s6 5 9 0M${x - 9} ${y + 6}c3-5 6-5 9 0s6 5 9 0" stroke="${c}" stroke-width="2.2" fill="none"/>`,
  star: (x, y, c) => `<path d="M${x} ${y - 8}l2.4 5.6 6 .6-4.6 4 1.4 6-5.2-3.2-5.2 3.2 1.4-6-4.6-4 6-.6z" fill="${c}"/>`
};
const CALL = ['moon', 'shell', 'tide', 'star'];

const A = {
  vdoor: s => wall() + `<rect x="46" y="8" width="68" height="88" rx="30" fill="#3a2a1e"/><rect x="52" y="14" width="56" height="82" rx="26" fill="#4a3624"/>` + rep(4, i => `<path d="M${60 + i * 13} 18v78" stroke="#3a2a1e" stroke-width="2"/>`) + (s.f.nave ? `<rect x="52" y="14" width="56" height="82" rx="26" fill="${DSEA}"/>` + candle(80, 62) : `<rect x="96" y="50" width="14" height="22" rx="2" fill="${BRASS}"/>` + rep(4, i => `<rect x="99" y="${53 + i * 4.4}" width="8" height="3" fill="${INK}"/>`)),
  robes: s => wall() + `<path d="M20 20h120" stroke="${BRASS}" stroke-width="3"/>` + rep(4, i => (s.f.robes && i === 2 ? '' : `<path d="M${30 + i * 32} 22l-10 72h28l-10-72z" fill="${ROBE}" opacity="${.85 - i * .08}"/><path d="M${24 + i * 32} 30c4 6 8 6 12 0" stroke="#3a1018" stroke-width="2" fill="none"/>`)) + (s.f.robes ? '' : `<rect x="112" y="70" width="22" height="16" fill="${PARCH}" transform="rotate(-12 123 78)"/>`),
  lectern: s => wall() + `<path d="M60 96l8-44h24l8 44z" fill="#3a2a1e"/><path d="M48 52l64 0-8-14H56z" fill="#4a3624"/>` + (s.f.psalter ? '' : `<path d="M58 40h44l-4-8H62z" fill="${ROBE}"/><path d="M80 32v8" stroke="${BRASS}" stroke-width="1.5"/>`) + candle(36, 70) + candle(124, 70),
  robe: () => `<rect width="160" height="110" fill="${DSEA}"/><path d="M60 14c0 10 40 10 40 0l18 86H42z" fill="${ROBE}"/><path d="M68 18c4 18 20 18 24 0" fill="#3a1018"/>` + SIG.tide(80, 60, BRASS),
  tides: () => `<rect width="160" height="110" fill="${PARCH}"/><g transform="rotate(180 80 55)"><text x="80" y="20" font-size="9" text-anchor="middle" fill="${INK}" ${T}>SALTMARROW TIDES · OCTOBER</text>` + [['Fri 17', 'High 10:41', 'High 22:58'], ['Sat 18', 'High 11:09', 'High 23:14'], ['Sun 19', 'High 11:40', 'High 23:47']].map((r, i) => r.map((t, j) => `<text x="${16 + j * 48}" y="${42 + i * 16}" font-size="7.4" fill="${INK}" ${T}>${t}</text>`).join('')).join('') + `<path d="M108 56h46v12h-46z" fill="none" stroke="${ROBE}" stroke-width="1.5"/><text x="80" y="100" font-size="6.5" text-anchor="middle" fill="${ROBE}" ${T}>tonight ↑ when the sea comes home</text></g>`,
  psalter: () => `<rect width="160" height="110" fill="${PARCH}"/><text x="80" y="18" font-size="10" text-anchor="middle" fill="${ROBE}" ${F} font-weight="700">THE CALLING</text>` + CALL.map((k, i) => SIG[k](32 + i * 32, 48, INK) + `<text x="${32 + i * 32}" y="72" font-size="7" text-anchor="middle" fill="${INK}" ${F}>${['I', 'II', 'III', 'IV'][i]}</text>`).join('') + `<text x="80" y="92" font-size="7" text-anchor="middle" fill="${INK}" ${F} font-style="italic">Sung at high water, that it may rise.</text><text x="150" y="104" font-size="6" text-anchor="end" fill="${ROBE}" ${F}>(margin note on the back)</text>`,
  psalterBack: () => `<rect width="160" height="110" fill="${PARCH}"/>` + ['Whoever finds this:', 'what is sung forward CALLS it.', 'Sung backward, last note first,', 'it SENDS it home again.', 'Play it on the organ. Hurry.', '                    — A. Penhallow'].map((t, i) => `<text x="14" y="${24 + i * 13}" font-size="7.6" fill="${INK}" ${T}>${t}</text>`).join('') + `<path d="M120 96c8-4 18-2 24 4" stroke="${ROBE}" stroke-width="3" opacity=".5"/>`,
  choir: s => `<rect width="160" height="110" fill="${DSEA}"/>` + rep(7, i => `<path d="M${12 + i * 21} 100l4-46c0-8 10-8 10 0l4 46z" fill="${ROBE}" opacity="${.6 + (i % 3) * .12}"/><circle cx="${21 + i * 21}" cy="50" r="5" fill="#1a0c10"/>`) + (s.f.robe ? `<path d="M140 100l4-40c0-7 9-7 9 0l4 40z" fill="${ROBE}" stroke="${BRASS}" stroke-width=".8"/>` : '') + rep(5, i => `<path d="M${20 + i * 30} 30c3-4 6-4 9 0" stroke="${SICK}" stroke-width="1" fill="none" opacity="${s.f.unsung ? .1 : .5}"/>`),
  organ: s => `<rect width="160" height="110" fill="${DSEA}"/>` + rep(11, i => `<rect x="${24 + i * 10}" y="${14 + Math.abs(5 - i) * 5}" width="7" height="${70 - Math.abs(5 - i) * 5}" rx="3" fill="${BRASS}" opacity="${.6 + (i % 2) * .2}"/>`) + `<rect x="20" y="82" width="120" height="18" fill="#3a2a1e"/>` + CALL.map((k, i) => `<circle cx="${44 + i * 24}" cy="91" r="7" fill="${BONE}"/>` + SIG[k](44 + i * 24, 91, INK)).join(''),
  sluice: s => {
    const CH = [['M40 28V44C40 60 124 52 124 66V74C124 86 80 80 80 92', 1], ['M80 28V36C80 50 30 56 30 70C30 84 124 78 124 92', 0], ['M120 28V40C120 56 60 60 60 74C60 86 36 84 36 92', 0]];
    return wall() + `<rect x="12" y="8" width="136" height="88" rx="3" fill="${DSEA}" stroke="${STONE}" stroke-width="2"/>` +
      CH.map(([d, crypt]) => `<path d="${d}" stroke="${STONE}" stroke-width="8" fill="none"/><path d="${d}" stroke="${crypt && s.f.sluice ? DST : SEA}" stroke-width="5" fill="none"/>` + (crypt && s.f.sluice ? '' : `<path d="${d}" stroke="${SICK}" stroke-width="1" fill="none" opacity=".6" stroke-dasharray="3 4"/>`)).join('') +
      [40, 80, 120].map((x, i) => `<circle cx="${x}" cy="20" r="7" fill="none" stroke="${i === 0 && s.f.sluice ? SICK : BRASS}" stroke-width="2.4"/><path d="M${x - 7} 20h14M${x} 13v14" stroke="${i === 0 && s.f.sluice ? SICK : BRASS}" stroke-width="1.6"/>`).join('') +
      [[36, 'EAST DRAIN'], [80, 'CRYPT'], [124, 'WELL']].map(([x, t]) => `<text x="${x}" y="104" font-size="7" text-anchor="middle" fill="${BONE}" ${T}>${t}</text>`).join('');
  },
  altar: s => wall() + `<rect x="28" y="60" width="104" height="36" fill="${BONE}"/><rect x="24" y="56" width="112" height="6" fill="#bdb5a0"/>` + candle(40, 44) + candle(120, 44) + `<path d="M64 56c0-24 32-24 32 0z" fill="${SEA}"/>` + SIG.tide(80, 44, SICK) + (s.f.key ? '' : `<path d="M90 70h18M104 66v8M108 66v8" stroke="#555" stroke-width="3"/><circle cx="86" cy="70" r="5" fill="none" stroke="#555" stroke-width="3"/>`),
  key: () => `<rect width="160" height="110" fill="${DSEA}"/><circle cx="44" cy="55" r="16" fill="none" stroke="#7a7a72" stroke-width="7"/><path d="M60 55h70M118 55v16M130 55v12" stroke="#7a7a72" stroke-width="7"/><text x="96" y="44" font-size="7" text-anchor="middle" fill="${BONE}" ${T}>SEA DOOR</text>`,
  pool: s => `<rect width="160" height="110" fill="#06100f"/><ellipse cx="80" cy="74" rx="66" ry="24" fill="${SEA}"/>` + rep(4, i => `<ellipse cx="80" cy="74" rx="${20 + i * 14}" ry="${7 + i * 4}" fill="none" stroke="${SICK}" stroke-width=".8" opacity="${s.f.unsung ? .1 : .5 - i * .1}"/>`) + (s.f.unsung ? '' : `<ellipse cx="80" cy="64" rx="18" ry="10" fill="#0a2420"/><circle cx="72" cy="62" r="2.4" fill="${SICK}"/><circle cx="88" cy="62" r="2.4" fill="${SICK}"/>` + rep(6, i => `<path d="M${60 + i * 8} 70c-4 10 4 16-2 26" stroke="#0a2420" stroke-width="3" fill="none"/>`)),
  seadoor: s => wall() + `<rect x="44" y="14" width="72" height="82" fill="#3a3f3c"/>` + rep(5, i => `<circle cx="${52 + i * 14}" cy="20" r="2" fill="#5a5f5c"/><circle cx="${52 + i * 14}" cy="90" r="2" fill="#5a5f5c"/>`) + `<rect x="74" y="50" width="12" height="16" rx="2" fill="#1c201e"/>` + (s.done ? `<rect x="44" y="14" width="72" height="82" fill="#9ab8c8"/>` : ''),
  cover: () => `<rect width="160" height="110" fill="${DSEA}"/><path d="M0 84c20-6 40 6 60 0s40-6 60 0 30 4 40 0v26H0z" fill="${SEA}"/><path d="M56 84V40l24-22 24 22v44z" fill="#1c201e"/><rect x="74" y="54" width="12" height="18" rx="6" fill="${CANDLE}"/>` + SIG.tide(80, 36, SICK) + `<circle cx="128" cy="22" r="9" fill="${BONE}" opacity=".8"/>`,
  dawn: () => `<rect width="160" height="110" fill="#9ab8c8"/><circle cx="130" cy="70" r="16" fill="#f4dcb0"/><path d="M0 80c20-6 40 6 60 0s40-6 60 0 30 4 40 0v30H0z" fill="#4a6a72"/><path d="M20 80V56l14-12 14 12v24z" fill="#2c302e"/><path d="M90 92l6-14 4 14z" fill="${INK}"/><circle cx="96" cy="74" r="3" fill="${INK}"/>`
};

/* ---------- story-only sounds ---------- */
const organ = f => { tone(f, 0, 1.4, 'sawtooth', .03); tone(f * 2, 0, 1.4, 'triangle', .02); tone(f / 2, 0, 1.4, 'sine', .04); };
SFX.og_moon = () => organ(196); SFX.og_shell = () => organ(233); SFX.og_tide = () => organ(147); SFX.og_star = () => organ(294);
SFX.chant = () => [147, 175, 220].forEach((f, i) => tone(f, i * .05, 2.2, 'triangle', .03));
SFX.surge = () => { noise(0, 2.4, .3, 300, .6, 'lowpass', 900); tone(55, 0, 2.4, 'sine', .08, 40); };
SFX.sink = () => { tone(110, 0, 2.6, 'sine', .07, 40); noise(0, 2, .12, 600, .8, 'lowpass', 150); };

CardEscape.run({
  id: 'drowned-choir',
  saveVersion: 2,
  title: 'The Drowned Choir',
  tagline: 'An escape room played with cards',
  logo: '<svg viewBox="0 0 64 56" aria-hidden="true"><path d="M8 34c6-6 12-6 18 0s12 6 18 0 12-6 14 0M8 44c6-6 12-6 18 0s12 6 18 0 12-6 14 0" stroke="#7fd1b9" stroke-width="4" fill="none"/><circle cx="46" cy="14" r="7" fill="#d9d2bf"/></svg>',
  mistakeWord: 'noticed',
  mistakeNoun: 'times seen',
  ratingName: 'candles',
  par: { mistakes: 2, hints: 3, minutes: 20 },
  noEffect: (a, b) => `You try the ${a.t.toLowerCase()} on the ${b.t.toLowerCase()}. The singing goes on, patient and wet.`,

  // Background sound: layers chosen from the game state (see engine.js, "ambience").
  ambienceVolume: 1.6,
  ambience: s => [
    { id: 'sea', type: 'noise', color: 'brown', freq: 380, gain: s.sc === 'C' ? .14 : .08, swell: { rate: .08, depth: .6 }, sweep: { rate: .08, depth: .4 } },
    !s.f.unsung && !s.done && { id: 'choir', type: 'drone', notes: [147, 175, 220], wave: 'triangle', detune: 9, freq: s.sc === 'B' ? 900 : 380, gain: s.sc === 'B' ? .016 : .008, swell: { rate: .12, depth: .6 } },
    s.sc === 'B' && !s.f.unsung && { id: 'organ', type: 'drone', notes: [73.4, 110], wave: 'sawtooth', freq: 500, gain: .008, swell: { rate: .05, depth: .4 } },
    s.sc === 'C' && { id: 'drips', type: 'events', every: [1.5, 4], play: tone => tone(700 + Math.random() * 600, 0, .2, 'sine', .025, 360) },
    s.sc === 'C' && !s.f.unsung && { id: 'pulse', type: 'events', every: [2.4, 2.6], play: tone => tone(46, 0, .6, 'sine', .09, 36) },
    s.done && { id: 'gulls', type: 'events', every: [3, 7], play: tone => { tone(1400, 0, .25, 'sine', .01, 1900); tone(1700, .3, .3, 'sine', .008, 1200); } }
  ],

  start: { scene: 'A', dealt: [2, 3, 4], say: 'Through the vestry door you can hear them tuning up: thirty voices, all on one low note.' },

  scenes: {
    A: { name: 'The vestry', cards: [2, 3, 4], desc: 'A cold stone room of hooks, candles and damp hymnals. The door is locked.' },
    B: { name: 'The nave', cards: [10, 11, 12, 13], desc: 'Candles, the sea grinding at the walls, and the Choir in red, singing at the altar.', open: s => s.f.nave },
    C: { name: 'The crypt', cards: [15, 16], desc: 'Steps down into a flooded crypt. Something is in the pool.', open: s => s.f.sluice }
  },

  cards: {
    2: { k: 'loc', t: 'Vestry door', art: A.vdoor, d: s => s.f.nave ? 'Open. Beyond it, candlelight and singing.' : 'Locked with a brass combination: four digits. Scratched beside it: WHEN THE SEA COMES HOME.', chip: s => s.f.nave ? ['ok', 'Open'] : ['', 'Locked'] },
    3: { k: 'loc', t: 'Robe hooks', art: A.robes, d: s => s.f.robes ? 'Three robes left on their hooks.' : 'Four red robes on hooks, each with the Choir’s wave stitched on the chest. A paper is tucked behind them.', chip: s => s.f.robes && ['ok', 'Searched'] },
    4: { k: 'loc', t: 'Lectern', art: A.lectern, d: s => s.f.psalter ? 'An empty lectern between two candles.' : 'A slanted reading desk with a red psalter lying open on it.', chip: s => s.f.psalter && ['ok', 'Taken'] },
    6: { k: 'item', t: 'Choir robe', art: A.robe, d: 'Heavy red wool that smells of salt and tallow. With the hood up, nobody would know you.' },
    7: { k: 'clue', t: 'Tide table', art: A.tides, turn: true, d: 'A printed tide table, pinned upside down. Someone has circled tonight.',
      onTurn: (q, g) => { if (q === 2 && !g.f.tides) { g.f.tides = 1; g.sfx('shimmer'); g.say('The right way up: tonight, Saturday the 18th, high water is at 23:14. Circled twice.'); } } },
    8: { k: 'clue', t: 'Psalter', art: A.psalter, d: 'The Choir’s hymn book, open at THE CALLING: four signs, numbered I to IV. Something is written on the back.', back: { art: A.psalterBack, d: 'A hurried note in the margin, in pencil.' } },
    10: { k: 'loc', t: 'The Choir', art: A.choir, d: s => s.f.unsung ? 'The singers stand in silence, swaying, as if they have forgotten the words.' : s.f.robe ? 'Thirty robed singers. You stand at the back in your own red robe, mouthing along.' : 'Thirty singers in red, faces hidden, swaying. Walk among them as you are and they will see you.', chip: s => s.f.unsung ? ['ok', 'Silent'] : s.f.robe ? ['ok', 'Disguised'] : ['', 'Watching'] },
    11: { k: 'loc', t: 'The organ', art: A.organ, d: s => s.f.unsung ? 'The last backward note still hangs in the air.' : 'A wheezing organ with four great keys, each carved with a sign: moon, shell, tide, star.', chip: s => s.f.unsung && ['ok', 'Played'] },
    12: { k: 'loc', t: 'Sluice wheel', art: A.sluice, d: s => s.f.sluice ? 'The tide now runs out through the east drain. The crypt stair is clear.' : 'Three channels under the floor grille, each with a gate wheel at the top. One of them is set to flood the crypt at high water.', chip: s => s.f.sluice ? ['ok', 'Drained'] : ['', 'Flooding'] },
    13: { k: 'loc', t: 'The altar', art: A.altar, d: s => s.f.key ? 'Offerings of shells and fish bones.' : 'Offerings of shells and fish bones, and among them a heavy iron key.', chip: s => s.f.key && ['ok', 'Taken'] },
    14: { k: 'item', t: 'Sea-door key', art: A.key, d: 'Heavy iron, green with salt. Stamped SEA DOOR.' },
    15: { k: 'loc', t: 'The pool', art: A.pool, d: s => s.f.unsung ? 'Still water. Whatever was rising has gone back down, a long way down.' : 'Black water in the crypt floor. Two pale lights are rising slowly through it.', chip: s => s.f.unsung ? ['ok', 'Still'] : ['', 'Rising'] },
    16: { k: 'loc', t: 'Sea door', art: A.seadoor, d: 'An iron door out onto the harbour rocks, past the pool.', chip: () => ['', 'Locked'] }
  },

  panels: {
    3: s => !s.f.robes && { type: 'button', label: 'Search the robes', run: g => { g.f.robes = 1; g.deal([6, 7]); g.say('You take a robe off its hook. Behind it, a tide table pinned upside down.'); } },
    4: s => !s.f.psalter && { type: 'button', label: 'Take the psalter', run: g => { g.f.psalter = 1; g.deal([8]); g.say('The psalter is open at a page headed THE CALLING. There is pencil on the back.'); } },
    2: s => s.f.nave ? s.sc === 'A' && { type: 'goto', label: 'Go into the nave', scene: 'B' } : { type: 'code', chars: 'digits', answer: '2314', prompt: 'Set the four digits.', fail: 'The lock does not move. On the other side of the door, the singing stops for a moment, then goes on.', ok: g => { g.sfx('door'); g.f.nave = 1; g.scene('B'); g.deal([10, 11, 12, 13], false); g.say('High water, 23:14. The lock clicks. You ease the door open onto the nave, the Choir, and the candles.'); } },
    13: s => !s.f.key && { type: 'button', label: 'Walk up to the altar', run: g => {
      if (!g.f.robe) { g.sfx('bad'); return g.miss('Thirty hooded heads turn toward you at once. You back into the shadows before they move. You need to look like one of them.'); }
      g.f.key = 1; g.deal([14]); g.say('You bow like the others, and lift the iron key from among the shells. Nobody looks up.');
    } },
    12: s => s.f.robe ? !s.f.sluice && { type: 'search', prompt: 'Shut the gate whose channel runs down to the crypt.', spots: [{ x: 40, y: 20, r: 9 }], tries: 2, nothing: 'Wet stone. Find the right wheel.', fail: 'You heave the wrong wheel shut. The crypt stair keeps filling, and a singer glances back at the noise.', ok: g => { g.sfx('surge'); g.f.sluice = 1; g.scene('C'); g.deal([15, 16], false); g.say('Water roars away through the east drain. The crypt stair drains, step by step, down to a black pool.'); } }
      : !s.f.sluice && { type: 'button', label: 'Turn the wheel', run: g => { g.sfx('bad'); g.miss('The wheel screeches. The nearest singer turns. You duck behind a pillar. Not dressed like that.'); } },
    11: s => s.f.unsung ? null : s.f.robe ? { type: 'sequence', prompt: 'Press the four carved keys in order.', options: CALL.map(k => ({ id: k, label: k[0].toUpperCase() + k.slice(1), sfx: 'og_' + k })), answer: ['star', 'tide', 'shell', 'moon'], fail: 'That is THE CALLING, or near it. The Choir sings louder, and below the floor something answers.', ok: g => { g.sfx('sink'); g.f.unsung = 1; g.say('Star, tide, shell, moon. The Choir falters, voice by voice, into silence. Far below, something that was rising stops, and sinks.'); } }
      : { type: 'button', label: 'Sit at the organ', run: g => { g.sfx('bad'); g.miss('A man in red stops singing and stares at your coat. You step away from the organ. You need a robe.'); } }
  },

  uses: {
    '6>10': g => { g.sfx('flip'); g.f.robe = 1; g.drop(6); g.say('You pull the robe on, raise the hood and slip in at the back of the Choir. Nobody turns.'); },
    '6>2': g => { g.sfx('nope'); g.say('Better to put it on when you are among them.'); },
    '14>16': g => {
      if (!g.f.unsung) { g.sfx('surge'); return g.miss('You start round the pool and the water bulges toward you. Cold fingers brush your ankle. You scramble back. Send it home first.'); }
      g.sfx('door'); g.win();
    }
  },

  hints: {
    3: ['Search the robes.'],
    4: ['Take the psalter from the lectern.'],
    2: ['The lock is set to “when the sea comes home”: high water. The tide table is pinned upside down.', 'Open the tide table and rotate it twice to read it.', 'Tonight’s high water is 23:14. The code is 2314.'],
    10: ['They will see you as you are. Drag the choir robe onto the Choir to join them.'],
    13: ['Once you are disguised, walk up to the altar.'],
    12: ['Once you are disguised, follow each channel down from its wheel to where it ends.', 'The left-hand wheel’s channel ends at the crypt. Shut that one.'],
    11: ['The psalter has a note on the back. Turn it over.', 'THE CALLING is moon, shell, tide, star. To send it home, play it backward.', 'Play star, tide, shell, moon.'],
    15: ['Play the Calling backward on the organ to send it down.'],
    16: ['Send the thing in the pool home first, then use the sea-door key on the sea door.']
  },
  solved: { 3: s => s.f.robes, 4: s => s.f.psalter, 2: s => s.f.nave, 10: s => s.f.robe, 13: s => s.f.key, 12: s => s.f.sluice, 11: s => s.f.unsung, 15: s => s.f.unsung, 16: s => s.done },

  intro: {
    art: A.cover,
    title: 'The Drowned Choir',
    text: 'Saltmarrow, 1924. Seven fishermen have vanished from this harbour town since spring, and your newspaper sent you to find out why. You found out. The Choir of the Low Tide caught you in their chapel and locked you in the vestry. At high water tonight they will sing something up out of the sea. Get out, and stop the song.',
    how: [
      ['M3 5h9v14H3zM12 9l6-3 3 12-6 3z', 'Tap a card to look closer. Some cards can be turned over or rotated.'],
      ['M4 12h12M12 6l6 6-6 6', 'Drag a card from your hand onto another card to use them together.'],
      ['M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12zM12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6z', 'Being noticed counts against you. Each hint adds one to your count.']
    ],
    button: 'Listen at the door'
  },
  end: {
    no: 17, title: 'Low water', art: A.dawn,
    text: 'You come out onto the harbour rocks as the tide turns. Behind you, the chapel is silent. By morning the Choir have scattered back into the town as fishwives and harbourmasters and the vicar’s wife, and nobody will meet your eye. Your editor will not print a word of it. But the boats go out, and for the first time since spring, all of them come back.'
  }
});
