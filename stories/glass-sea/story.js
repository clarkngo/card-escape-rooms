/*
  The Glass Sea: a desert-world story for the Card Escape engine.
  Your crawler died at Kesh Well, an abandoned dew station on the edge of the Glass Sea.
  Dawn is an hour away, nobody survives the noon heat in the open, and under the dunes
  moves the Long One, which hunts by rhythm. Find water, find the way, and call the Long One away.
*/
const { rep } = CardEscape.h;
const { tone, noise, SFX } = CardEscape.audio;

const SAND = '#e8c78f', DUNE = '#c98d4c', RUST = '#8a3d1c', NIGHT = '#1d1b3a', IND = '#2b2d6e', BONE = '#efe4cc', BR = '#c9a24a', INK = '#2a1a10';
const SERIF = 'font-family="Cinzel, Georgia, serif"';
const sky = () => `<rect width="160" height="110" fill="${NIGHT}"/>` + [[14, 10], [40, 22], [70, 8], [104, 18], [130, 6], [150, 26], [24, 34], [120, 36]].map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="${i % 3 ? .8 : 1.3}" fill="#fff" opacity=".8"/>`).join('') + `<circle cx="132" cy="24" r="9" fill="${BONE}" opacity=".85"/><circle cx="136" cy="21" r="8" fill="${NIGHT}"/>`;
const dunes = (y = 70) => `<path d="M0 ${y}c30-12 50-10 80 0s50 8 80-4v44H0z" fill="${DUNE}"/><path d="M0 ${y + 14}c40-10 70-6 100 2s40 4 60-2v30H0z" fill="#b3763a"/>`;

/* glyphs carved on the mural and painted on the drums */
const GLY = {
  moon: c => `<path d="M10 2a9 9 0 1 0 8 13 7 7 0 1 1-8-13z" fill="${c}"/>`,
  stone: c => `<rect x="3" y="4" width="14" height="13" rx="2" fill="${c}"/><path d="M6 8h8M6 12h5" stroke="${INK}" stroke-width="1.2"/>`,
  sun: c => `<circle cx="10" cy="10" r="5" fill="${c}"/>` + rep(8, i => `<path d="M${10 + Math.cos(i * .785) * 7} ${10 + Math.sin(i * .785) * 7}L${10 + Math.cos(i * .785) * 10} ${10 + Math.sin(i * .785) * 10}" stroke="${c}" stroke-width="1.6"/>`),
  wind: c => `<path d="M2 7h11a3 3 0 1 0-3-3M2 12h14a3 3 0 1 1-3 3M2 17h8" stroke="${c}" stroke-width="1.8" fill="none" stroke-linecap="round"/>`
};
const gly = (k, x, y, s = 1, c = RUST) => `<g transform="translate(${x} ${y}) scale(${s})">${GLY[k](c)}</g>`;
const ORDER = ['moon', 'stone', 'sun', 'wind'];

/* the sand chart: a grid of letters. The star disk's holes sit over T A M R A. */
const CHART = ['QELNIWD', 'SBAORUC', 'KTIEPAV', 'UOYMLGE', 'HXNEDZS'];
const HOLES = [[2, 1], [1, 2], [3, 3], [1, 4], [2, 5]];
const lx = c => 26 + c * 18, ly = r => 20 + r * 17;
const chartBase = () => `<rect x="4" y="4" width="152" height="102" rx="3" fill="#e7d3a8"/><rect x="8" y="8" width="144" height="94" fill="none" stroke="${RUST}" stroke-width=".8"/><path d="M14 92c20-10 40 6 60-2s50-16 76-2" stroke="${DUNE}" stroke-width="1.2" fill="none"/>` + CHART.map((row, r) => [...row].map((ch, c) => `<text x="${lx(c)}" y="${ly(r) + 3}" font-size="8.5" text-anchor="middle" fill="${INK}" opacity=".78" ${SERIF}>${ch}</text>`).join('')).join('');
const circ = (x, y, r) => `M${x - r} ${y}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0z`;
const disk = () => `<path fill-rule="evenodd" d="${circ(80, 55, 44)}${HOLES.map(([r, c]) => circ(lx(c), ly(r), 6)).join('')}" fill="${BR}" stroke="#7a5a1a" stroke-width="1.2"/>` + HOLES.map(([r, c]) => `<circle cx="${lx(c)}" cy="${ly(r)}" r="6" fill="none" stroke="#7a5a1a" stroke-width="1.2"/>`).join('') + `<path d="M80 13l4 8h-8z" fill="${RUST}"/><text x="80" y="31" font-size="5" text-anchor="middle" fill="#5a3f10" ${SERIF}>NORTH</text><circle cx="80" cy="55" r="3" fill="#7a5a1a"/>` + rep(12, i => `<path d="M${80 + Math.cos(i * .5236) * 40} ${55 + Math.sin(i * .5236) * 40}L${80 + Math.cos(i * .5236) * 43} ${55 + Math.sin(i * .5236) * 43}" stroke="#7a5a1a" stroke-width="1"/>`);

/* the mural, whole: four signs, one per slab, under a line of words that runs across all four */
const muralWhole = () => `<rect width="160" height="110" fill="#c99d6a"/>` + rep(14, i => `<path d="M${(i * 37) % 160} ${(i * 23) % 110}l8 3" stroke="#a37848" stroke-width="1.5"/>`) +
  `<path d="M4 12c12-6 24 6 38 0s26-6 38 0 26 6 38 0 26-6 38 0" stroke="${RUST}" stroke-width="1.6" fill="none"/>` +
  ORDER.map((k, i) => gly(k, 7 + i * 40, 26, 1.3, RUST)).join('') +
  `<text x="80" y="76" font-size="8" text-anchor="middle" fill="${INK}" ${SERIF}>BEAT THUS, LEFT TO RIGHT,</text><text x="80" y="90" font-size="8" text-anchor="middle" fill="${INK}" ${SERIF}>AND IT WILL COME</text>` +
  `<path d="M4 100c12 6 24-6 38 0s26 6 38 0 26-6 38 0 26 6 38 0" stroke="${RUST}" stroke-width="1.6" fill="none"/>`;
/* the card face shows the slabs in their current order */
const slabs = order => order.map((k, pos) => `<svg x="${pos * 40}" y="0" width="40" height="110" viewBox="${k * 40} 0 40 110" preserveAspectRatio="none">${muralWhole()}</svg><path d="M${pos * 40} 0v110" stroke="#6a4626" stroke-width="2"/>`).join('');

const A = {
  condenser: s => sky() + dunes(78) + `<rect x="58" y="26" width="44" height="60" fill="#6e5a48"/><path d="M58 26l22-16 22 16z" fill="#5a4838"/>` + rep(5, i => `<path d="M62 ${34 + i * 9}h36" stroke="#4a3a2c" stroke-width="2"/>`) + `<path d="M102 70h24v14" stroke="#4a3a2c" stroke-width="4" fill="none"/>` + (s.f.flow ? `<path d="M126 84v6" stroke="#6fc2ff" stroke-width="3"/><circle cx="126" cy="92" r="2.5" fill="#6fc2ff"/>` : '') + `<circle cx="80" cy="58" r="6" fill="${s.f.flow ? '#6fc2ff' : '#3a2e24'}"/>`,
  crawler: s => sky() + dunes(74) + `<path d="M20 80V58l14-14h70l20 14v22z" fill="#7a6650"/><rect x="40" y="48" width="30" height="14" fill="#1a1830"/><path d="M20 80h104" stroke="#3a2e24" stroke-width="4"/>` + rep(6, i => `<circle cx="${30 + i * 17}" cy="86" r="7" fill="#3a2e24"/>`) + `<path d="M104 46l14-10" stroke="#3a2e24" stroke-width="3"/><path d="M118 36c4-4 10 0 6 6" stroke="${RUST}" stroke-width="2" fill="none"/>` + (s.f.crawler ? '' : `<rect x="44" y="52" width="10" height="8" fill="${BONE}"/>`),
  mural: s => slabs(s.f.mural ? [0, 1, 2, 3] : (s.ar && s.ar[4]) || [2, 0, 3, 1]),
  door: s => `<rect width="160" height="110" fill="#6e5a48"/><rect x="34" y="10" width="92" height="94" rx="46" fill="${s.f.out ? NIGHT : '#4a3a2c'}"/>` + (s.f.out ? dunes(80).replace(/<path/g, '<path opacity=".9"') : rep(5, i => `<rect x="${44 + i * 15}" y="54" width="12" height="16" rx="2" fill="${BONE}" stroke="${BR}"/>`) + `<text x="80" y="40" font-size="6" text-anchor="middle" fill="${BONE}" ${SERIF}>NAME YOUR WATER</text>`) + `<path d="M0 104h160v6H0z" fill="${SAND}"/>`,
  skin: () => `<rect width="160" height="110" fill="#efe2c6"/><path d="M58 30c-14 10-16 50 0 64 12 10 32 10 44 0 16-14 14-54 0-64z" fill="#8a6036" opacity=".7"/><path d="M70 30v-12h20v12" fill="#5a3f22"/><path d="M62 60c10 4 26 4 36 0" stroke="#5a3f22" stroke-width="1.5" fill="none"/>`,
  skinFull: () => `<rect width="160" height="110" fill="#efe2c6"/><path d="M50 30c-18 12-20 54 0 66 14 10 46 10 60 0 20-12 18-54 0-66z" fill="#8a6036"/><path d="M68 30v-12h24v12" fill="#5a3f22"/><path d="M58 50c14 8 30 8 44 0" stroke="#6fc2ff" stroke-width="2" fill="none"/><circle cx="96" cy="18" r="3" fill="#6fc2ff"/>`,
  chart: () => chartBase(),
  disk: () => `<rect width="160" height="110" fill="#efe2c6"/><g transform="rotate(90 80 55)">${disk()}</g>`,
  marked: () => chartBase() + disk(),
  thumper: s => sky() + dunes(76) + `<path d="M76 86V40h8v46z" fill="#5a4838"/><ellipse cx="80" cy="40" rx="22" ry="7" fill="#8a6036"/><rect x="58" y="40" width="44" height="22" fill="#8a6036"/><ellipse cx="80" cy="62" rx="22" ry="7" fill="#7a5030"/>` + ORDER.map((k, i) => gly(k, 60 + i * 10, 46, .45, BONE)).join('') + (s.f.lured ? rep(3, i => `<path d="M${30 - i * 10} 90c20-${8 + i * 4} 80-${8 + i * 4} 100 0" stroke="${BONE}" stroke-width="1" fill="none" opacity="${.6 - i * .15}"/>`) : '') + (s.f.mallet ? `<path d="M100 36l18-18" stroke="${BONE}" stroke-width="3"/><ellipse cx="120" cy="16" rx="5" ry="4" fill="${BONE}"/>` : ''),
  sand: s => sky() + `<path d="M0 60c30-10 60-6 90 2s50 6 70 0v48H0z" fill="${DUNE}"/>` + (s.f.lured ? `<path d="M120 60c10-4 18-4 26 0" stroke="${RUST}" stroke-width="2" fill="none"/>` : `<path d="M20 84c20-10 40-10 60 0s40 10 60 0" stroke="#7a4a1a" stroke-width="3" fill="none"/><path d="M30 96c20-8 40-8 60 0s30 8 50 0" stroke="#7a4a1a" stroke-width="2" fill="none" opacity=".6"/><ellipse cx="80" cy="84" rx="8" ry="3" fill="#2a1a10"/>`) + `<path d="M70 104l4-10 4 10" fill="${INK}"/>`,
  bones: s => sky() + dunes(70) + `<path d="M24 88c10-30 40-40 60-40s44 10 52 40" stroke="${BONE}" stroke-width="4" fill="none"/>` + rep(7, i => `<path d="M${36 + i * 13} ${66 - Math.sin(i / 2) * 6}v22" stroke="${BONE}" stroke-width="3"/>`) + `<path d="M120 88l14-8 6 6-10 8z" fill="${BONE}"/>` + (s.f.bones ? '' : `<path d="M60 92l20-6" stroke="${BONE}" stroke-width="3"/><ellipse cx="82" cy="85" rx="5" ry="4" fill="${BONE}"/>`),
  mallet: () => `<rect width="160" height="110" fill="#efe2c6"/><path d="M40 90l60-60" stroke="${BONE}" stroke-width="7" stroke-linecap="round"/><path d="M40 90l60-60" stroke="#cdbf9e" stroke-width="2"/><ellipse cx="106" cy="24" rx="14" ry="10" fill="${BONE}" transform="rotate(-45 106 24)"/><path d="M44 86l8-8" stroke="${RUST}" stroke-width="7"/>`,
  cover: () => sky() + dunes(66) + `<path d="M0 98c40-20 50 0 80-8s40-30 80-10v30H0z" fill="#9a5f2a"/><path d="M20 98c14-18 40-22 54-10" stroke="#5a3410" stroke-width="6" fill="none" stroke-linecap="round"/><circle cx="74" cy="88" r="4" fill="#2a1a10"/><path d="M110 70l3-8 3 8z" fill="${INK}"/>`,
  dawn: () => `<rect width="160" height="110" fill="#f2b86b"/><circle cx="120" cy="66" r="22" fill="#ffe2a0"/>` + dunes(70) + `<path d="M40 84l3-8 3 8M50 86l3-8 3 8" fill="${INK}"/><path d="M8 100c40-10 60 8 100-4" stroke="${RUST}" stroke-width="1.5" fill="none" stroke-dasharray="3 3"/>`
};

/* ---------- story-only sounds ---------- */
SFX.wind = () => noise(0, 2.4, .14, 700, .5, 'bandpass', 1300);
SFX.drum = () => { tone(80, 0, .5, 'sine', .3, 45); noise(0, .2, .3, 300, .8, 'lowpass'); };
SFX.rumble = () => { noise(0, 3, .45, 140, .7, 'lowpass', 40); tone(38, 0, 3, 'sine', .25, 28); };
SFX.grind = () => noise(0, 1.1, .3, 500, .6, 'lowpass', 200);

CardEscape.run({
  id: 'glass-sea',
  saveVersion: 2,
  title: 'The Glass Sea',
  tagline: 'An escape room played with cards',
  logo: '<svg viewBox="0 0 64 56" aria-hidden="true"><circle cx="44" cy="16" r="8" fill="#efe4cc"/><path d="M2 40c12-8 22-6 32 0s20 6 28-2v18H2z" fill="#c98d4c"/><path d="M8 50c8-10 22-12 30-4" stroke="#8a3d1c" stroke-width="4" fill="none" stroke-linecap="round"/></svg>',
  mistakeWord: 'wasted',
  mistakeNoun: 'breaths',
  ratingName: 'suns',
  par: { mistakes: 2, hints: 3, minutes: 25 },
  noEffect: (a, b) => `The ${a.t.toLowerCase()} and the ${b.t.toLowerCase()} have nothing to say to each other. The wind fills the silence.`,

  // Background sound: layers chosen from the game state (see engine.js, "ambience").
  ambienceVolume: 2,
  ambience: s => [
    { id: 'wind', type: 'noise', color: 'pink', filter: 'bandpass', freq: 520, q: .8, gain: s.sc === 'B' ? .11 : .08, swell: { rate: .08, depth: .5 }, sweep: { rate: .06, depth: .5 } },
    { id: 'sand', type: 'noise', color: 'white', filter: 'highpass', freq: 6000, gain: .008, swell: { rate: .11, depth: .8 } },
    s.sc === 'A' && s.f.flow && { id: 'drip', type: 'events', every: [3, 7], play: tone => tone(700 + Math.random() * 400, 0, .2, 'sine', .02, 380) },
    s.sc === 'B' && !s.done && { id: 'deep', type: 'events', every: s.f.lured ? [3, 6] : [12, 22], big: !!s.f.lured, play: (tone, noise, l) => noise(0, 3, l.big ? .3 : .12, 80, 1, 'lowpass', 50) },
    s.done && { id: 'dawn', type: 'drone', notes: [147, 220, 294], wave: 'triangle', freq: 900, gain: .012, swell: { rate: .08, depth: .4 } }
  ],

  start: { scene: 'A', dealt: [2, 3, 4, 5], say: 'One hour to dawn. After that the sun will kill you, and before that, the Long One might.' },

  scenes: {
    A: { name: 'Kesh Well', cards: [2, 3, 4, 5], desc: 'A dead dew station, half buried. The door is sealed against the sand.' },
    B: { name: 'The dune edge', cards: [11, 12, 13], desc: 'The Glass Sea stretches to the stars. Something moves under it.', open: s => s.f.out }
  },

  cards: {
    2: { k: 'loc', t: 'Dew condenser', art: A.condenser, d: s => s.f.flow ? 'Cold drops gather and fall from the spout.' : 'The station’s condenser. The dew lines inside are twisted out of place.', chip: s => s.f.flow ? ['ok', 'Dripping'] : ['', 'Dry'] },
    3: { k: 'loc', t: 'Dead crawler', art: A.crawler, d: s => s.f.crawler ? 'Your crawler, stripped of everything useful.' : 'Your crawler, cooling in the dark. Its cab still holds your things.', chip: s => s.f.crawler && ['ok', 'Searched'] },
    4: { k: 'loc', t: 'Old mural', art: A.mural, d: s => s.f.mural ? 'Four signs in a row, over the words: BEAT THUS, LEFT TO RIGHT, AND IT WILL COME.' : 'A carving on the wall, cracked into four slabs and shoved out of line by the drifting sand.', chip: s => s.f.mural && ['ok', 'Cleared'] },
    5: { k: 'loc', t: 'Sealed door', art: A.door, d: s => s.f.out ? 'Open. Beyond it, the Glass Sea.' : 'Five letter stones, and above them: NAME YOUR WATER. The wells only open for those who know where they are going.', chip: s => s.f.out ? ['ok', 'Open'] : ['', 'Sealed'] },
    6: { k: 'item', t: 'Empty water skin', art: A.skin, d: 'Bone dry. You need to fill it before you cross.' },
    7: { k: 'item', t: 'Star disk', art: A.disk, d: 'A brass disk pierced with five holes, with NORTH marked at one edge. It belongs on a chart.',
      overlay: { on: 8, art: disk, pivot: [80, 55], start: { x: -22, y: 12, r: 90 }, prompt: 'Turn it so NORTH points up, then slide it until a letter shows in every hole.', ok: g => { g.sfx('shimmer'); g.drop(7); g.drop(8); g.deal([9]); g.say('The disk settles over the chart. Five letters show through its holes.'); } } },
    8: { k: 'clue', t: 'Sand chart', art: A.chart, d: 'A chart of the Glass Sea. Instead of names, it is covered in a grid of letters.' },
    9: { k: 'clue', t: 'Chart under the disk', art: A.marked, d: 'With NORTH at the top, five letters show through the disk. Read them left to right.' },
    10: { k: 'item', t: 'Full water skin', art: A.skinFull, d: 'Heavy and cool. Enough to reach the oasis, if you walk all day.' },
    11: { k: 'loc', t: 'Thumper', art: A.thumper, d: s => s.f.lured ? 'Silent now. Far to the east, the sand is moving away from you.' : s.f.mallet ? 'A drum on a stake, with four painted skins. Your bone mallet is ready.' : 'A drum on a stake, with four painted skins. You have nothing to beat it with.', chip: s => s.f.lured ? ['ok', 'Answered'] : ['', 'Silent'] },
    12: { k: 'loc', t: 'The open sand', art: A.sand, d: s => s.f.lured ? 'The ripples are heading east, away from the oasis. The way is open.' : 'Ripples cross the dune toward the well. Whatever is under them is bigger than the station.', chip: s => s.f.lured ? ['ok', 'Clear'] : ['', 'Hunted'] },
    14: { k: 'item', t: 'Bone mallet', art: A.mallet, d: 'A mallet carved from one long bone. Made for a drum.' },
    13: { k: 'loc', t: 'Caravan bones', art: A.bones, d: s => s.f.bones ? 'Bones, and nothing more.' : 'The ribs of something huge, and the remains of the caravan that tried to cross it.', chip: s => s.f.bones && ['ok', 'Searched'] }
  },

  panels: {
    3: s => !s.f.crawler && { type: 'button', label: 'Search the cab', run: g => { g.f.crawler = 1; g.deal([6, 8]); g.say('Your water skin, empty, and a chart you bought in the last town and never understood.'); } },
    4: s => !s.f.mural && { type: 'arrange', art: muralWhole, strips: 4, start: [2, 0, 3, 1], okSound: 'shimmer', prompt: 'Shove the four slabs back into line.', ok: g => { g.sfx('wind'); g.f.mural = 1; g.deal([7]); g.say('The slabs grind back into line: four signs, and a line of words. Behind the last slab, something brass was wedged: a pierced disk.'); } },
    2: s => !s.f.flow && { type: 'button', label: 'Straighten the dew lines', run: g => { g.sfx('pour'); g.f.flow = 1; g.say('Cold drops gather at the spout. It is slow, but it is water.'); } },
    5: s => s.f.out ? s.sc === 'A' && { type: 'goto', label: 'Step out onto the dunes', scene: 'B' } : { type: 'code', chars: 'letters', answer: 'TAMRA', prompt: 'Name your water: set the five letter stones.', fail: 'The stones grind back. Sand hisses through the door seal.', ok: g => { g.sfx('grind'); g.f.out = 1; g.scene('B'); g.deal([11, 12, 13], false); g.say('Tamra, the oasis. The door grinds open onto the dune edge. Out on the sand, the ripples turn toward the sound.'); g.sfx('rumble'); } },
    13: s => !s.f.bones && { type: 'button', label: 'Dig through the bones', run: g => { g.f.bones = 1; g.deal([14]); g.say('A mallet made from a single bone, still bound with leather.'); } },
    11: s => s.f.mallet && !s.f.lured && { type: 'sequence', options: [{ id: 'sun', label: 'Sun', sfx: 'drum' }, { id: 'wind', label: 'Wind', sfx: 'drum' }, { id: 'moon', label: 'Moon', sfx: 'drum' }, { id: 'stone', label: 'Stone', sfx: 'drum' }], answer: ORDER, prompt: 'Beat the four skins in order.', fail: 'The rhythm is wrong. The ripples turn toward you instead.', ok: g => { g.sfx('rumble'); g.f.lured = 1; g.say('Far to the east, a dune lifts and collapses. The Long One has answered the drum, and it is going the wrong way, which is to say the right way.'); } },
    12: s => !s.done && { type: 'button', label: 'Walk out onto the sand', run: g => {
      if (!g.f.lured) { g.sfx('rumble'); return g.say('The sand trembles under your first step. You step back. It is waiting for you.'); }
      if (!g.has(10)) { g.sfx('nope'); return g.say('Without water you will be dead by noon. Fill your skin first.'); }
      g.sfx('wind'); g.win();
    } }
  },

  uses: {
    '6>2': g => { if (!g.f.flow) { g.sfx('nope'); return g.say('The spout is dry. Fix the dew lines first.'); } g.sfx('pour'); g.drop(6); g.deal([10]); g.say('You hold the skin under the spout until it is heavy and cold.'); },
    '14>11': g => { g.sfx('drum'); g.f.mallet = 1; g.drop(14); g.say('You heft the bone mallet over the drum. Now: what rhythm?'); },
    '14>12': g => { g.sfx('nope'); g.say('Hitting the sand is a rhythm too. A very bad idea.'); },
    '10>12': g => { g.say('Water first, then the way across. Walk out onto the sand when the way is clear.'); }
  },

  hints: {
    3: ['Your things are still in the crawler’s cab.'],
    4: ['The mural has cracked into four slabs. Put them back in line: the words and the wavy border run across all four.'],
    2: ['Straighten the condenser’s dew lines.'],
    6: ['Hold the empty skin under the condenser once it drips.'],
    5: ['The door wants the name of where you are going. The star disk belongs on the chart.', 'Drag the star disk onto the sand chart. Turn it so NORTH is at the top and slide it until a letter shows in each hole.', 'The word is TAMRA.'],
    11: ['You need something to beat the drum with. Search the bones.', 'Beat the skins in the order the mural shows them, left to right.', 'Moon, stone, sun, wind.'],
    12: ['Lure the Long One away with the thumper, and carry water.']
  },
  solved: { 3: s => s.f.crawler, 4: s => s.f.mural, 2: s => s.f.flow, 5: s => s.f.out, 13: s => s.f.bones, 11: s => s.f.lured, 12: s => s.done },

  intro: {
    art: A.cover,
    title: 'The Glass Sea',
    text: 'Your crawler died at Kesh Well, a dew station abandoned on the edge of the Glass Sea. Dawn is an hour away, and nobody lives through noon in the open. Somewhere out there is the oasis. Somewhere under the dunes is the Long One, which hunts anything that moves in rhythm.',
    how: [
      ['M3 5h9v14H3zM12 9l6-3 3 12-6 3z', 'Tap a card to look closer. Some cards can be laid over others.'],
      ['M4 12h12M12 6l6 6-6 6', 'Drag a card from your hand onto another card to use them together.'],
      ['M11 3a8 8 0 1 0 0 16 6 6 0 1 1 0-16z', 'A wrong move wastes breath. Each hint adds one to your count.']
    ],
    button: 'Climb out of the crawler'
  },
  end: {
    no: 15, title: 'Toward Tamra', art: A.dawn,
    text: 'You walk east as the sky goes from black to copper, with the water skin heavy on your back. Far behind you the drum is silent, and far to the east, a dune rises and falls like breath. By noon you can see palms. By evening, you are drinking from Tamra.'
  }
});
