/*
  The Waggle Dance: a learning room about how honeybees tell each other where food is, for the Card Escape engine.
  Hollin Hill bee station, a June evening. A forager bee comes home and dances on the comb: the angle of her
  waggle run from straight up is the angle of the food from the sun, and the length of the run is the distance.
  You watch the dance without disturbing it (bees barely see red), find the sun, and read the dance on a map,
  so playing it is the lesson. Everything here is original; the science is real (Karl von Frisch, 1940s).
*/
const { rep } = CardEscape.h;
const { tone, noise, SFX } = CardEscape.audio;

const GRASS = '#7aa45a', DGRASS = '#5a8a44', FIELD = '#a8c47a', WAX = '#c8962e', DWAX = '#7a5418', HONEY = '#e8b440';
const PAPER = '#f4eedc', INK = '#2a2418', RED = '#d23a2a', WOOD = '#8a6038', DWOOD = '#5a3c20', SKY = '#f2c890', DUSK = '#e88a5a';
const D = 'font-family="Fraunces, Georgia, serif"';
const S = 'font-family="Work Sans, Arial, sans-serif"';

/* ---------- geometry: bearings in degrees clockwise from north, distances in map units ---------- */
const rad = b => b * Math.PI / 180;
const at = (b, d, cx = 80, cy = 55) => [+(cx + d * Math.sin(rad(b))).toFixed(1), +(cy - d * Math.cos(rad(b))).toFixed(1)];
const SUN = 270;           /* the sun is in the west this evening */
const TILT = 60;           /* the dancer's run: 60 degrees right of straight up */
const WAGGLES = 12;        /* 12 waggles at 50 m each: 600 m */
const UNIT = 6;            /* map units per 100 m */
const ANSWER = at(SUN + TILT, 6 * UNIT);
/* the meadows on the map: the right one, and the four you get from the usual slips */
const MEADOWS = [ANSWER, at(SUN - TILT, 6 * UNIT), at(SUN, 6 * UNIT), at(TILT, 6 * UNIT), at(SUN + TILT, 3 * UNIT)];

const lines = (rows, x, y0, dy, size, fill = INK, extra = '') => rows.map((t, i) => `<text x="${x}" y="${y0 + i * dy}" font-size="${size}" fill="${fill}" ${S} ${extra}>${t}</text>`).join('');
const hex = (x, y, r) => `M${[0, 1, 2, 3, 4, 5].map(k => { const a = Math.PI / 3 * k + Math.PI / 6; return `${(x + r * Math.cos(a)).toFixed(1)} ${(y + r * Math.sin(a)).toFixed(1)}`; }).join('L')}Z`;
const comb = (fill, stroke) => `<path d="${rep(11, row => rep(17, col => hex(col * 10.4 + (row % 2) * 5.2 - 2, row * 9 + 6, 5.6)))}" fill="${fill}" stroke="${stroke}" stroke-width=".8"/>`;
const bee = (x, y, a, s = 1) => `<g transform="translate(${x} ${y}) rotate(${a}) scale(${s})"><ellipse cx="-3" cy="-2.6" rx="2.4" ry="1.6" fill="#fff" opacity=".7"/><ellipse cx="-3" cy="2.6" rx="2.4" ry="1.6" fill="#fff" opacity=".7"/><ellipse rx="4.4" ry="2.4" fill="${HONEY}"/><path d="M-1.6-2.2v4.4M1-2.3v4.6" stroke="${INK}" stroke-width="1"/><circle cx="4.6" r="1.6" fill="${INK}"/></g>`;

/* the dance as Mira draws it: the waggle run, its tilt from straight up, and the loops back to the start */
function dance(col, w = 1.4) {
  const L = 28, u = [Math.sin(rad(TILT)), -Math.cos(rad(TILT))], n = [Math.cos(rad(TILT)), Math.sin(rad(TILT))];
  const p = t => [80 + u[0] * L * t, 55 + u[1] * L * t];
  const zig = rep(WAGGLES * 2 + 1, k => { const [x, y] = p(-1 + 2 * k / (WAGGLES * 2)), o = k % 2 ? 3.6 : 0; return `${k ? 'L' : 'M'}${(x + n[0] * o).toFixed(1)} ${(y + n[1] * o).toFixed(1)}`; });
  const [sx, sy] = p(-1), [ex, ey] = p(1);
  return `<path d="M80 22V88" stroke="${col}" stroke-width=".8" stroke-dasharray="2 2" opacity=".8"/>` +
    `<path d="M80 41A14 14 0 0 1 ${at(TILT, 14).join(' ')}" stroke="${col}" fill="none" stroke-width=".9"/>` +
    `<path d="M${ex} ${ey}C${ex - 30} ${ey - 30} ${sx - 40} ${sy - 6} ${sx} ${sy}M${ex} ${ey}C${ex + 26} ${ey + 22} ${sx + 18} ${sy + 34} ${sx} ${sy}" stroke="${col}" fill="none" stroke-width=".9" stroke-dasharray="3 2"/>` +
    `<path d="${zig}" stroke="${col}" fill="none" stroke-width="${w}" stroke-linejoin="round"/>` + bee(ex + u[0] * 5, ey + u[1] * 5, TILT - 90, 1.1) +
    bee(62, 40, 20, .8) + bee(104, 76, 200, .8) + bee(58, 78, 300, .8);
}

/* the dance protractor, drawn where it sits when it is lined up on the map: centred on the hive, SUN to the west */
const protractor = () => `<circle cx="80" cy="55" r="50" fill="#e8f4ff" opacity=".28" stroke="#1d4f7a" stroke-width=".8"/>` +
  [1, 2, 3, 4].map(k => `<circle cx="80" cy="55" r="${k * 2 * UNIT}" fill="none" stroke="#1d4f7a" stroke-width=".6" stroke-dasharray="${k % 2 ? '1.5 1.5' : 'none'}"/>` + `<text x="${at(135, k * 2 * UNIT + 1.5)[0]}" y="${at(135, k * 2 * UNIT + 1.5)[1]}" font-size="3.6" fill="#1d4f7a" ${S}>${k * 200} m</text>`).join('') +
  [-90, -60, -30, 30, 60, 90].map(a => { const [x, y] = at(SUN + a, 48), [lx, ly] = at(SUN + a, 44); return `<path d="M80 55L${x} ${y}" stroke="#1d4f7a" stroke-width=".5" opacity=".7"/><text x="${lx}" y="${ly + 1.4}" font-size="4" text-anchor="middle" fill="#1d4f7a" ${S} font-weight="700" stroke="#e8f4ff" stroke-width="1.6" paint-order="stroke">${Math.abs(a)}${a > 0 ? 'R' : 'L'}</text>`; }).join('') +
  `<path d="M80 55H34" stroke="${RED}" stroke-width="1.4"/><path d="M30 55l6-3v6z" fill="${RED}"/><text x="42" y="51" font-size="5" fill="${RED}" ${S} font-weight="700">SUN</text><circle cx="80" cy="55" r="1.4" fill="#1d4f7a"/>`;

const A = {
  hive: s => `<rect width="160" height="110" fill="${DWOOD}"/><rect x="6" y="5" width="148" height="100" fill="#1a1208"/>` + comb(s.f.dance ? '#3a1410' : '#241a0c', s.f.dance ? '#5a2018' : '#3a2a14') +
    (s.f.dance ? `<rect x="6" y="5" width="148" height="100" fill="${RED}" opacity=".12"/>` + dance('#ff9a80') : rep(9, i => bee(20 + (i * 47) % 124, 18 + (i * 29) % 76, i * 40, .8).replace(HONEY, '#5a4420'))) +
    `<rect x="0" y="0" width="160" height="110" fill="none" stroke="${WOOD}" stroke-width="8"/><path d="M151 14v-7M148 10l3-4 3 4" stroke="${PAPER}" stroke-width="1.2" fill="none"/><text x="151" y="21" font-size="4" text-anchor="middle" fill="${PAPER}" ${S}>UP</text>`,
  danceLit: () => dance('#ffd0c0', 1.6),
  notebook: () => `<rect width="160" height="110" fill="${PAPER}"/><text x="80" y="13" font-size="7.4" text-anchor="middle" fill="${INK}" ${D}>Reading a dance</text>` +
    `<rect x="10" y="20" width="44" height="58" rx="2" fill="#e8dcc0" stroke="${WAX}"/><path d="M32 70V28M28 32l4-5 4 5" stroke="${INK}" stroke-width="1" fill="none"/><text x="32" y="76" font-size="3.8" text-anchor="middle" fill="${INK}" ${S}>straight up</text>` +
    `<path d="M32 49l-16 0" stroke="${RED}" stroke-width="1.2"/><path d="M16 49l3-2v4z" fill="${RED}"/><text x="18" y="45" font-size="3.6" fill="${RED}" ${S}>90L</text>` +
    lines(['On the comb, straight up stands for the sun.', 'A run straight up: fly toward the sun.', 'A run tilted right of up: fly that many', 'degrees to the right of the sun.', 'The example (red) is 90° left of up: fly', 'with the sun on your right hand.', 'The longer the run, the farther the food.', 'Each zig-zag in the run is one waggle.'], 60, 26, 7.2, 4.4) +
    `<text x="150" y="104" font-size="4.6" text-anchor="end" fill="${DWAX}" ${S}>(over) — M.I.</text>`,
  notebookBack: () => `<rect width="160" height="110" fill="${PAPER}"/><text x="80" y="13" font-size="7" text-anchor="middle" fill="${INK}" ${D}>Calibration, 12 June</text>` +
    lines(['I moved the sugar feeder out from the hive', 'and counted the waggles of the bees that found it.'], 14, 24, 7, 4.6) +
    `<path d="M20 40h120M20 52h120M20 64h120M20 76h120M80 34v48" stroke="${DWAX}" stroke-width=".6"/><text x="50" y="38" font-size="4.8" text-anchor="middle" fill="${INK}" ${S} font-weight="700">feeder</text><text x="110" y="38" font-size="4.8" text-anchor="middle" fill="${INK}" ${S} font-weight="700">waggles in a run</text>` +
    [[100, 2], [200, 4], [400, 8]].map(([m, w], i) => `<text x="50" y="${49 + i * 12}" font-size="5.4" text-anchor="middle" fill="${INK}" ${S}>${m} m</text><text x="110" y="${49 + i * 12}" font-size="5.4" text-anchor="middle" fill="${INK}" ${S}>${w}</text>`).join('') +
    `<text x="80" y="96" font-size="4.6" text-anchor="middle" fill="${INK}" ${S} font-style="italic">Twice as far, twice as many waggles.</text>`,
  redlamp: () => `<rect width="160" height="110" fill="#2a2018"/><path d="M60 30h40l6 40H54z" fill="#3a3a3a"/><ellipse cx="80" cy="30" rx="20" ry="6" fill="${RED}"/><ellipse cx="80" cy="30" rx="14" ry="3.6" fill="#ff8a70"/><path d="M76 70h8v20h-8z" fill="#555"/>` +
    `<path d="M80 24l-30-20h60z" fill="${RED}" opacity=".18"/><text x="80" y="102" font-size="5.6" text-anchor="middle" fill="${PAPER}" ${S}>RED LAMP</text>`,
  torch: () => `<rect width="160" height="110" fill="#2a2018"/><path d="M40 50h60l14-8v26l-14-8H40z" fill="#c8c8c8" stroke="#888"/><rect x="40" y="50" width="60" height="10" fill="#9a9a9a"/><ellipse cx="114" cy="55" rx="3" ry="13" fill="#fffbe0"/>` +
    `<path d="M116 44l40-20v62l-40-20z" fill="#fffbe0" opacity=".2"/><text x="70" y="82" font-size="5.6" text-anchor="middle" fill="${PAPER}" ${S}>WHITE TORCH</text>`,
  yard: () => `<rect width="160" height="110" fill="#b8b0a0"/>` + rep(8, i => `<path d="M0 ${i * 14}h160M${(i * 23) % 160} 0v110" stroke="#a49c8a" stroke-width=".6"/>`) +
    `<circle cx="80" cy="55" r="34" fill="none" stroke="#6a6252" stroke-width="1.2"/><path d="M80 21v68M46 55h68" stroke="#6a6252" stroke-width=".6"/>` +
    [['N', 80, 16], ['S', 80, 99], ['E', 121, 57], ['W', 39, 57]].map(([t, x, y]) => `<text x="${x}" y="${y}" font-size="7" text-anchor="middle" fill="#4a4236" ${D}>${t}</text>`).join('') +
    `<path d="M80 55L150 51L150 59z" fill="#3a342a" opacity=".55"/><circle cx="80" cy="55" r="3" fill="#ddd" stroke="#555"/>` +
    `<circle cx="6" cy="55" r="10" fill="#ffe08a" opacity=".5"/><text x="4" y="10" font-size="4.6" fill="#4a4236" ${S}>Station yard, from the roof</text>`,
  map: s => `<rect width="160" height="110" fill="${GRASS}"/>` + rep(9, i => `<path d="M${(i * 41) % 160} 0q${10 + i} 55 ${-6 + i * 3} 110" stroke="${DGRASS}" stroke-width=".7" fill="none" opacity=".6"/>`) +
    `<path d="M0 96q40-8 80 2t80-6" stroke="#d8c8a0" stroke-width="3" fill="none"/>` +
    MEADOWS.map(([x, y], i) => `<ellipse cx="${x}" cy="${y}" rx="7" ry="5" fill="${FIELD}" stroke="${DGRASS}" stroke-width=".6"/>` + rep(5, k => `<circle cx="${(x - 4 + (k * 7 + i * 3) % 9).toFixed(1)}" cy="${(y - 2.5 + (k * 5 + i) % 5).toFixed(1)}" r=".9" fill="${['#f4f0f8', '#c890e0', '#ffe060'][(k + i) % 3]}"/>`)).join('') +
    `<rect x="76" y="51" width="8" height="8" fill="${HONEY}" stroke="${DWAX}"/><path d="M75 51h10l-5-4z" fill="${DWAX}"/>` +
    `<path d="M148 24V8M144 13l4-6 4 6" stroke="${INK}" stroke-width="1.2" fill="none"/><text x="148" y="30" font-size="6" text-anchor="middle" fill="${INK}" ${D}>N</text>` +
    (s.f.sun ? protractor() : '') + `<text x="4" y="106" font-size="4.4" fill="${INK}" ${S}>HOLLIN HILL · MEADOWS</text>`,
  protractor: () => `<rect width="160" height="110" fill="#d8e4ec"/>` + protractor(),
  cover: () => `<rect width="160" height="110" fill="${SKY}"/><circle cx="26" cy="70" r="14" fill="#ffe08a"/><path d="M0 74q40-14 80-4t80-8v48H0z" fill="${DGRASS}"/><path d="M0 86q50-10 100 0t60-4v28H0z" fill="${GRASS}"/>` +
    `<rect x="98" y="58" width="22" height="20" fill="#f4eedc" stroke="${DWOOD}"/><path d="M96 58h26l-13-8z" fill="${WOOD}"/><path d="M103 66h12M103 70h12" stroke="${DWOOD}" stroke-width=".8"/>` +
    `<path d="M70 40q14-10 28 0" stroke="${INK}" stroke-width=".6" fill="none" stroke-dasharray="1.5 1.5"/>` + bee(66, 44, 200, 1.4) + bee(118, 34, 340, 1.1) + bee(40, 50, 160, 1),
  meadow: () => `<rect width="160" height="110" fill="${SKY}"/><path d="M0 50q80-14 160 0v60H0z" fill="${GRASS}"/>` +
    rep(60, i => `<circle cx="${(i * 37) % 158 + 1}" cy="${54 + (i * 13) % 52}" r="${1.2 + (i % 3) * .5}" fill="${['#c890e0', '#f4f0f8', '#ffe060', '#e07ab0'][i % 4]}"/>`) +
    bee(60, 40, 20, 1.3) + bee(100, 32, 160, 1.1) + `<text x="80" y="18" font-size="7" text-anchor="middle" fill="${INK}" ${D}>Spared</text>`
};

const nudge = f => !f.dance ? 'Mira’s note, pinned by the hive: “The dancers will tell you. Watch carefully: they stop if they are disturbed.”' :
  !f.sun ? 'You have the dance. Now you need the sun: the dance measures its angle from the sun, not from north. The yard will show you where it is.' :
  'Everything is on the map now. Read the angle off the protractor, then count the rings.';
const nm = c => 'the ' + c.t.replace(/^The /, '').replace(/^Mira’s /, 'Mira’s ').replace(/^./, x => x.toLowerCase());

SFX.buzz = () => { tone(220, 0, .45, 'sawtooth', .02, 250); tone(330, .1, .35, 'sawtooth', .012, 300); };

CardEscape.run({
  id: 'waggle-dance',
  title: 'The Waggle Dance',
  tagline: 'A learning room about how honeybees share directions',
  logo: '<svg viewBox="0 0 64 56" aria-hidden="true"><ellipse cx="32" cy="28" rx="13" ry="7" fill="#e8b440"/><path d="M27 21v14M33 21v14" stroke="#2a2418" stroke-width="2.4"/><circle cx="46" cy="28" r="4.4" fill="#2a2418"/><ellipse cx="28" cy="18" rx="7" ry="4" fill="#fff" opacity=".8"/></svg>',
  mistakeWord: 'wrong',
  mistakeNoun: 'guesses',
  ratingName: 'bees',
  par: { mistakes: 2, hints: 3, minutes: 15 },
  noEffect: (a, b) => `You try ${nm(a)} with ${nm(b)}. Nothing comes of it. A bee bumps against the window.`,

  learn: {
    ideas: [
      'Honeybees see blue, green and ultraviolet, but red looks close to darkness to them. That is why beekeepers watch observation hives by red light: the bees carry on as if nobody were there.',
      'A forager tells the hive where food is by dancing on the comb. In the dark hive she uses gravity for the sun: the angle of her waggle run from straight up is the angle of the food from the sun.',
      'The longer the waggle run, the farther the food. Mira worked out how much each waggle is worth by moving a sugar feeder and counting, the way Karl von Frisch did in the 1940s. He shared a Nobel Prize in 1973 for decoding the dance.',
      'A measurement only means something once it is calibrated: known distances in, a rule out (here, about 50 m per waggle), then the rule reads the unknown dance.',
      'The sun moves across the sky, so the same meadow is danced at a different angle in the morning and the evening. Bees allow for this; a person reading the dance has to know the time of day.'
    ],
    quiz: [
      { q: 'A bee’s waggle run points straight down the comb. Where is the food?', options: ['Toward the sun', 'Directly away from the sun', 'Underground', 'At right angles to the sun'], a: 1, why: 'Straight up stands for the sun, so straight down means the opposite way: fly with the sun behind you.' },
      { q: 'In one hive, 4 waggles meant 200 m. A dancer does 10 waggles. How far is the food?', options: ['100 m', '250 m', '500 m', '1,000 m'], a: 2, why: '200 m ÷ 4 = 50 m per waggle, and 10 × 50 m = 500 m.' },
      { q: 'Why do beekeepers watch observation hives under red light?', options: ['It keeps the bees warm', 'Bees barely see red, so it does not disturb them', 'Red attracts bees to the glass', 'Bees only dance in red light'], a: 1, why: 'Bee eyes are tuned to ultraviolet, blue and green. Red is close to darkness for them.' },
      { q: 'The sun is in the west. The waggle run points 90° to the right of straight up. Which way is the food?', options: ['North', 'South', 'East', 'West'], a: 0, why: 'Right of up means right of the sun. Facing west, a quarter turn to the right is north.' }
    ]
  },

  ambienceVolume: 1.3,
  ambience: s => [
    { id: 'breeze', type: 'noise', color: 'pink', filter: 'lowpass', freq: 900, gain: .025, swell: { rate: .08, depth: .5 } },
    { id: 'hum', type: 'drone', notes: [220, 221.5, 330], wave: 'sawtooth', freq: 420, gain: s.done ? .004 : .009, detune: 8 },
    { id: 'birds', type: 'events', every: [3, 8], play: tone => { const f = 2200 + Math.random() * 900; tone(f, 0, .09, 'sine', .006, f * 1.2); tone(f * 1.1, .14, .08, 'sine', .005, f); } }
  ],

  start: { scene: 'A', dealt: [2, 3, 5, 6, 7, 8, 9], hand: [3, 5, 6, 9], say: 'The hive hums behind its glass. Somewhere out on Hollin Hill the bees have found something new, and the mowers come at six tomorrow morning.' },

  scenes: {
    A: { name: 'The bee station', cards: [2, 7, 8], desc: 'Mira’s bee station on Hollin Hill: the observation hive in its dark cabinet, the yard seen from the roof hatch, and the meadow map on the wall.' }
  },

  cards: {
    2: { k: 'loc', t: 'Observation hive', art: A.hive, d: s => s.f.dance ? 'Under the red lamp, the dancer is still going: a straight waggling run, tilted to the right of straight up, then a loop back to the start, again and again. Count her waggles.' : 'A glass-sided hive in a dark cabinet. Bees crowd the comb, busy in the dark. A label on the frame: “Watch with care. Dancers are easily disturbed.”', chip: s => s.f.dance ? ['ok', 'Watched'] : ['', 'Dark'] },
    3: { k: 'clue', t: 'Mira’s notebook', art: A.notebook, d: 'Mira’s field notebook, open at how to read a dance.', back: { art: A.notebookBack, d: 'Her calibration: how many waggles a bee does for a feeder at a known distance.' } },
    5: { k: 'item', t: 'Red lamp', art: A.redlamp, d: 'A small lamp with a deep red glass.',
      reveal: { on: 2, art: A.danceLit, r: 22, at: [80, 55], within: 14, tint: '#ff4a3a', dark: .8, sfx: 'buzz', prompt: 'Move the red lamp slowly across the comb.',
        ok: g => { g.f.dance = 1; g.say('The bees carry on as if you were not there. In the middle of the comb, one bee is dancing: a waggling run, tilted right of straight up, then a loop back, over and over.'); } } },
    6: { k: 'item', t: 'White torch', art: A.torch, d: 'A bright white torch.' },
    7: { k: 'loc', t: 'Station yard', art: A.yard, d: 'The yard seen from the roof hatch, with a compass painted on the flagstones around the flagpole. It is evening, and the flagpole’s shadow is long.' },
    8: { k: 'loc', t: 'Meadow map', art: A.map, d: s => s.f.sun ? 'Mira’s map of the meadows round the hive, with the dance protractor laid over it: SUN toward the sun, rings every 200 m.' : 'Mira’s map of the meadows round the hive, north at the top. The council mows all of them at six tomorrow, except the one flagged.', chip: s => s.done ? ['ok', 'Flagged'] : s.f.sun && ['ok', 'Protractor on'] },
    9: { k: 'clue', t: 'Dance protractor', art: A.protractor, d: 'A clear plastic disc: an arrow marked SUN, angle lines every 30° to its left (L) and right (R), and rings every 200 m.', pick: 'Lay it over a card…',
      overlay: { on: 8, art: protractor, start: { x: 22, y: -10, r: 90 }, tol: 5, prompt: 'Centre it on the hive, and turn it so SUN points at the sun.',
        ok: g => { g.f.sun = 1; g.drop(9); g.sfx('good'); g.say('SUN points west, where the sun is sinking. The protractor sits snugly over the hive.'); } } }
  },

  panels: {
    2: s => !s.f.dance && { type: 'button', label: 'Look at the comb', run: g => { g.say('It is too dark in the cabinet to see what the bees are doing. You need a light, but the label on the frame says dancers are easily disturbed.'); } },
    7: s => !s.done && { type: 'button', label: 'Look at the sky', run: g => { g.say('The sun is low and gold, just above the hills. The flagpole’s shadow points away from it, across the compass.'); } },
    8: s => !s.done && (!s.f.dance ? { type: 'button', label: 'Flag a meadow', run: g => { g.sfx('nope'); g.say('Which one? Five meadows, and only the bees know. Watch a dance first.'); } } :
      !s.f.sun ? { type: 'button', label: 'Flag a meadow', run: g => { g.sfx('nope'); g.say('The dance gives an angle from the sun, not from north. Lay Mira’s dance protractor on the map with SUN pointing at the sun.'); } } :
      { type: 'search', prompt: 'Flag the meadow the dancer described: tap it.', spots: [{ x: ANSWER[0], y: ANSWER[1], r: 7, sfx: 'buzz' }], tries: 3,
        nothing: 'Not that one. Check the angle and which side of SUN it is (L or R), then count the rings: each ring is 200 m.',
        fail: 'You hesitate over the wrong meadow. Read the dance again: how far from straight up, which side, and how many waggles?',
        ok: g => { g.sfx('win'); g.say('You push the red flag into the meadow 60° to the right of the sun, 600 m out.'); g.win(); } })
  },

  uses: {
    '6>2': g => { if (g.f.dance) return g.say('You have what you need. Leave them in peace.'); g.sfx('bad'); g.miss('White light floods the comb. The dancer stops, and the crowd scatters. On the frame, a second label in Mira’s hand: “Red light only. Bees see blue, green and ultraviolet; red barely registers.”'); },
    '5>8': g => { g.say('The map looks the same in red light. The lamp is for the bees.'); },
    '3>2': g => { g.say(g.f.dance ? 'Hold the notebook up to the glass: straight up stands for the sun, and each zig-zag is one waggle.' : 'The notebook explains the dance, but you cannot see one yet.'); }
  },

  hints: {
    2: ['Bees dance in the dark, and the label warns that a bright light disturbs them. Which colour of light can bees barely see?', 'Bees see blue, green and ultraviolet; red looks almost dark to them. Use the red lamp on the hive.', 'Use the red lamp on the observation hive and move it over the middle of the comb.'],
    8: ['The dance gives an angle from the sun and a distance. First find the sun: the flagpole’s shadow points away from it.', 'The shadow points east, so the sun is in the west. Lay the protractor on the map with SUN pointing west. The run tilts 60° right of up, and 12 waggles × 50 m = 600 m, the third ring.', 'Tap the meadow on the 60R line at the 600 m ring: up and to the left of the hive.']
  },
  solved: { 2: s => s.f.dance, 8: s => s.done },

  intro: {
    art: A.cover,
    title: 'The Waggle Dance',
    text: 'Hollin Hill bee station, a June evening. Dr Mira Ito’s bees have found a meadow nobody had mapped, and at six tomorrow morning the council mows every meadow on the hill, except the one with a red flag in it. Mira is stuck on a train with no signal. Her note says: “The dancers will tell you where it is.”',
    how: [
      ['M3 5h9v14H3zM12 9l6-3 3 12-6 3z', 'This is a learning room: you open it by reading a real bee dance, the way scientists do. Mira’s notebook, in your hand, explains how. Turn it over too.'],
      ['M4 12h12M12 6l6 6-6 6', 'Tap a card to look closer. Drag a card from your hand onto another to use them together.'],
      ['M12 3a5 5 0 0 1 5 5c0 4-5 5-5 9 0-4-5-5-5-9a5 5 0 0 1 5-5z', 'Hints explain the idea, not just the answer. Take the quick check before you play, and again at the end, to see what you learned.']
    ],
    button: 'Open the hive cabinet'
  },
  end: {
    no: 10, title: 'The flag in the meadow', art: A.meadow,
    text: 'At six the mowers come up the lane, cut the hay on every side, and swing wide around a red flag. Inside it, a meadow of wild thyme and knapweed hums with Mira’s bees. When her train finally gets in, she walks up to see it, and counts the waggles of the next dancer home. Twelve.'
  }
});
