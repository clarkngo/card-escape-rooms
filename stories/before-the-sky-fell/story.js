/*
  Before the Sky Fell: a time-travel dinosaur story for the Card Escape engine.
  66 million years ago, at Hell Creek in what will one day be Montana. You are the last member of a
  research team still at the field camp when a Triceratops herd tramples it and a small raptor steals
  the gate's anchor beacon. The recall window opens at dusk. Real Late Cretaceous animals
  (Tyrannosaurus, Triceratops, Edmontosaurus, Acheroraptor); the expedition and people are invented.
*/
const { rep } = CardEscape.h;
const { tone, noise, SFX } = CardEscape.audio;

const SKY = '#f0b878', DUSK = '#c0704a', FERN = '#4a7a3a', DFERN = '#2e5426', MUD = '#7a5a3a', DMUD = '#4e3a26', WATER = '#4a8aa0', STEEL = '#9aa4aa', TEAL = '#2ab0a0', PAPER = '#f2ead6', INK = '#2a2218', BONE = '#efe4c8', RED = '#c8402c';
const F = 'font-family="Fraunces, Georgia, serif"';
const B = 'font-family="Karla, Arial, sans-serif"';
const land = (sky = SKY) => `<rect width="160" height="110" fill="${sky}"/><path d="M0 60c30-8 50 0 80-6s60-4 80 2v54H0z" fill="${FERN}"/><path d="M0 74c40-6 80 4 160-4v40H0z" fill="${DFERN}"/>`;
/* footprint shapes */
const P = {
  rex: (x, y, c, d = '') => `<path d="M${x} ${y + 8}l-8-14M${x} ${y + 8}l0-16M${x} ${y + 8}l8-14" stroke="${c}" stroke-width="4" stroke-linecap="round" ${d}/>`,
  trike: (x, y, c, d = '') => `<ellipse cx="${x}" cy="${y}" rx="7" ry="6" fill="none" stroke="${c}" stroke-width="2.4" ${d}/>` + rep(4, i => `<circle cx="${x - 6 + i * 4}" cy="${y - 7}" r="1.4" fill="${c}"/>`),
  duck: (x, y, c, d = '') => `<path d="M${x} ${y + 6}l-6-9M${x} ${y + 6}l0-11M${x} ${y + 6}l6-9" stroke="${c}" stroke-width="5" stroke-linecap="round" ${d}/>`,
  raptor: (x, y, c, d = '') => `<path d="M${x - 1} ${y + 5}l-2-10M${x + 2} ${y + 5}l2-10" stroke="${c}" stroke-width="2.2" stroke-linecap="round" ${d}/><circle cx="${x - 4}" cy="${y + 1}" r="1.3" fill="${c}"/>`
};
const TRAIL = [[36, 84], [58, 70], [80, 56], [102, 42]];
const acetate = () => `<rect x="14" y="20" width="110" height="80" rx="4" fill="${TEAL}" opacity=".1" stroke="${TEAL}" stroke-width=".8"/>` + TRAIL.map(([x, y]) => P.raptor(x, y, TEAL, 'stroke-dasharray="2 1.4"') + `<circle cx="${x}" cy="${y}" r="9" fill="none" stroke="${TEAL}" stroke-width=".8"/>`).join('') + `<text x="70" y="98" font-size="6" text-anchor="middle" fill="${TEAL}" ${B}>ACHERORAPTOR · TRACK OUTLINE</text>`;
const herd = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})"><ellipse rx="26" ry="13" fill="#7a8a5a"/><path d="M20 -8c8-12 20-10 22 0l-4 10H22z" fill="#9aa06a"/><path d="M36 -4l12-8M34 -8l10-10" stroke="${BONE}" stroke-width="2.4"/><path d="M-14 10v10M0 12v8M14 10v10" stroke="#7a8a5a" stroke-width="5"/></g>`;

const A = {
  tent: s => land() + `<path d="M30 92l40-40 40 40z" fill="${s.f.tent ? '#a88a5a' : '#c8a86a'}" transform="rotate(-8 70 80)"/><path d="M60 90l10-26 14 24" stroke="${DMUD}" stroke-width="2" fill="none"/>` + rep(5, i => `<ellipse cx="${20 + i * 30}" cy="${100 - (i % 2) * 4}" rx="7" ry="5" fill="${DMUD}"/>`) + (s.f.tent ? '' : `<rect x="96" y="82" width="20" height="12" fill="${STEEL}"/>`),
  tracks: s => `<rect width="160" height="110" fill="${MUD}"/>` + rep(20, i => `<circle cx="${(i * 41) % 160}" cy="${(i * 29) % 110}" r="${1 + i % 3}" fill="${DMUD}" opacity=".5"/>`) + [[20, 24], [52, 20], [84, 16]].map(([x, y]) => P.rex(x, y, DMUD)).join('') + [[120, 96], [138, 78], [150, 60]].map(([x, y]) => P.trike(x, y, DMUD)).join('') + [[16, 50], [26, 62]].map(([x, y]) => P.duck(x, y, DMUD)).join('') + TRAIL.map(([x, y]) => P.raptor(x, y, INK)).join('') + (s.f.trail ? `<path d="M36 84L118 30" stroke="${TEAL}" stroke-width="1.4" stroke-dasharray="4 3"/>` : ''),
  gate: s => land(DUSK) + `<path d="M40 96V40c0-24 80-24 80 0v56" fill="none" stroke="${STEEL}" stroke-width="8"/><path d="M48 96V42c0-18 64-18 64 0v54" fill="${s.done ? TEAL : 'none'}" opacity=".4"/>` + `<rect x="64" y="96" width="32" height="10" fill="${INK}"/><text x="80" y="103.5" font-size="5.4" text-anchor="middle" fill="${s.f.anchor && s.f.charge ? TEAL : RED}" ${B}>${s.f.anchor ? 'ANCHOR ✓' : 'ANCHOR ✗'} ${s.f.charge ? 'PWR ✓' : 'PWR ✗'}</text><circle cx="80" cy="20" r="4" fill="${s.f.anchor ? TEAL : '#555'}"/>`,
  solar: s => land() + `<g transform="rotate(0 80 55)"><rect x="44" y="34" width="72" height="44" fill="#1e3a5a" stroke="${STEEL}" stroke-width="3"/>` + rep(3, i => `<path d="M${62 + i * 18} 34v44" stroke="${STEEL}" stroke-width="1"/>`) + `<path d="M44 56h72" stroke="${STEEL}" stroke-width="1"/><path d="M80 30V14M72 20l8-10 8 10" stroke="${RED}" stroke-width="3" fill="none"/><text x="80" y="92" font-size="7" text-anchor="middle" fill="${PAPER}" ${B}>PANEL FACES ↑</text></g>`,
  guide: () => `<rect width="160" height="110" fill="${PAPER}"/><text x="80" y="13" font-size="8" text-anchor="middle" fill="${RED}" ${F} font-weight="700">HELL CREEK TRACK GUIDE</text>` + [['rex', 'Tyrannosaurus'], ['trike', 'Triceratops'], ['duck', 'Edmontosaurus'], ['raptor', 'Acheroraptor']].map(([k, n], i) => P[k](24 + i * 37, 40, INK) + `<text x="${24 + i * 37}" y="62" font-size="5.6" text-anchor="middle" fill="${INK}" ${B}>${n}</text>`).join('') + ['Acheroraptor: two toes down, the sickle', 'claw held up off the ground. Small, quick,', 'and a terrible thief of shiny things.'].map((t, i) => `<text x="10" y="${78 + i * 9}" font-size="6" fill="${INK}" ${B}>${t}</text>`).join('') + `<text x="152" y="106" font-size="5.4" text-anchor="end" fill="${RED}" ${B}>(over)</text>`,
  guideBack: () => `<rect width="160" height="110" fill="${PAPER}"/><text x="80" y="13" font-size="8" text-anchor="middle" fill="${RED}" ${F} font-weight="700">GATE RECALL · FIELD CARD</text>` + ['1. Gate needs its anchor beacon on', '   the frame and full power.', '2. Solar panels: face the sun. At', '   dusk the sun is in the west.', '   (Camp map: north is up.)', '3. Dial home: year 2071.', '4. Window opens at dusk only.', '   Miss it and wait a year.'].map((t, i) => `<text x="10" y="${28 + i * 10}" font-size="6.6" fill="${INK}" ${B}>${t}</text>`).join(''),
  acetate: () => `<rect width="160" height="110" fill="${PAPER}"/>` + acetate(),
  net: () => `<rect width="160" height="110" fill="${PAPER}"/><path d="M30 90l60-60" stroke="${MUD}" stroke-width="4"/><ellipse cx="104" cy="24" rx="22" ry="14" fill="none" stroke="${INK}" stroke-width="2"/>` + rep(5, i => `<path d="M${86 + i * 8} 12l-6 28M${84 + i * 8} 14l10 24" stroke="${INK}" stroke-width=".6"/>`),
  nest: s => land() + `<ellipse cx="80" cy="84" rx="34" ry="12" fill="${DMUD}"/><ellipse cx="80" cy="80" rx="28" ry="8" fill="#9a7a4a"/>` + rep(5, i => `<ellipse cx="${62 + i * 9}" cy="78" rx="4" ry="5" fill="${BONE}"/>`) + (s.f.beacon ? '' : `<rect x="96" y="70" width="8" height="10" fill="${STEEL}"/><circle cx="100" cy="68" r="2" fill="${TEAL}"/>`) + (s.f.lured ? '' : `<g transform="translate(40 56)"><path d="M-12 10c6-10 18-12 26-6l8-6c4-2 8 0 8 4l-4 2h-6l-4 8c-2 6-8 8-12 8l-2 10h-3l1-10-6 0-4 10h-3l3-12c-4-2-6-4-6-8z" fill="#8a5a3a"/>` + rep(5, i => `<path d="M${-8 + i * 4} 6l-1-5" stroke="#c87a4a" stroke-width="2"/>`) + `</g>`),
  stream: s => land() + `<path d="M0 80c40-10 80 10 160-6v14c-80 16-120-4-160 6z" fill="${WATER}"/>` + rep(4, i => `<path d="M${20 + i * 34} 84c4-2 8-2 12 0" stroke="#bfe0ea" stroke-width="1" fill="none"/>`) + herd(120, 62, .7) + herd(40, 64, .55) + (s.f.fish ? '' : `<path d="M74 86c6-4 12-4 16 0-4 4-10 4-16 0zM90 86l5-3v6z" fill="#a8b8c0"/>`),
  log: s => land() + `<path d="M20 80l120-14 4 12-120 14z" fill="#6a4a2a"/><circle cx="142" cy="72" r="6" fill="#8a6a44"/>` + (s.f.lured ? `<path d="M60 74c6-4 12-4 16 0-4 4-10 4-16 0z" fill="#a8b8c0"/><g transform="translate(90 50) scale(.8)"><path d="M-12 10c6-10 18-12 26-6l8-6c4-2 8 0 8 4l-4 2h-6l-4 8c-2 6-8 8-12 8l-2 10h-3l1-10-6 0-4 10h-3l3-12c-4-2-6-4-6-8z" fill="#8a5a3a"/></g>` : ''),
  fish: () => `<rect width="160" height="110" fill="${PAPER}"/><path d="M30 55c30-24 70-24 90 0-20 24-60 24-90 0zM120 55l20-14v28z" fill="#8aa0aa"/><circle cx="48" cy="52" r="3" fill="${INK}"/><text x="80" y="96" font-size="7" text-anchor="middle" fill="${INK}" ${B}>a gar, still flapping</text>`,
  beacon: () => `<rect width="160" height="110" fill="${PAPER}"/><rect x="62" y="28" width="36" height="54" rx="4" fill="${STEEL}"/><circle cx="80" cy="44" r="8" fill="${TEAL}"/><circle cx="80" cy="44" r="14" fill="${TEAL}" opacity=".2"/><text x="80" y="72" font-size="6" text-anchor="middle" fill="${INK}" ${B}>ANCHOR</text><path d="M66 82l-4 10M94 82l4 10" stroke="${INK}" stroke-width="1" opacity=".5"/><text x="80" y="104" font-size="5.6" text-anchor="middle" fill="${RED}" ${B}>(tooth marks)</text>`,
  cover: () => land() + `<circle cx="120" cy="30" r="14" fill="#fff0c0"/><circle cx="36" cy="18" r="2" fill="#fff"/><path d="M36 18l-10 6" stroke="#fff" stroke-width="1" opacity=".6"/>` + herd(60, 66, .8) + `<path d="M120 60c0-14 10-22 20-20l6 8-4 4-6-2-2 12c-2 8-8 10-14 8z" fill="#5a4a3a"/>`,
  out: () => `<rect width="160" height="110" fill="#1a2440"/>` + rep(30, i => `<circle cx="${(i * 41) % 160}" cy="${(i * 17) % 70}" r=".6" fill="#fff" opacity=".7"/>`) + `<circle cx="40" cy="24" r="2.6" fill="#fff"/><path d="M40 24l-14 8" stroke="#fff" stroke-width="1.4" opacity=".6"/><path d="M0 84c40-8 80 0 160-6v32H0z" fill="#1a2a1a"/><path d="M60 92V60c0-16 40-16 40 0v32" fill="${TEAL}" opacity=".5"/>`
};

/* ---------- story-only sounds ---------- */
SFX.roar = () => { tone(70, 0, 1.6, 'sawtooth', .07, 45); noise(0, 1.4, .25, 300, .6, 'lowpass', 120); };
SFX.chirp = () => [0, .12, .24].forEach(t => tone(1800, t, .08, 'sine', .04, 2400));
SFX.splash = () => noise(0, .5, .25, 1600, .8);
SFX.charge = () => tone(200, 0, 1.4, 'sine', .05, 800);
SFX.gate = () => { tone(110, 0, 2.4, 'sine', .06, 880); noise(0, 2, .12, 3000, .5); };

CardEscape.run({
  id: 'before-the-sky-fell',
  title: 'Before the Sky Fell',
  tagline: 'An escape room played with cards',
  logo: '<svg viewBox="0 0 64 56" aria-hidden="true"><path d="M20 46l-8-14M20 46V30M20 46l8-14" stroke="#c0704a" stroke-width="5" stroke-linecap="round"/><circle cx="48" cy="14" r="4" fill="#fff0c0"/><path d="M48 14l-12 6" stroke="#fff0c0" stroke-width="2"/></svg>',
  mistakeWord: 'roars',
  mistakeNoun: 'provoked',
  ratingName: 'fossils',
  par: { mistakes: 2, hints: 3, minutes: 20 },
  noEffect: (a, b) => `You try the ${a.t.toLowerCase()} on the ${b.t.toLowerCase()}. A dragonfly the size of your hand watches, unimpressed.`,

  // Background sound: layers chosen from the game state (see engine.js, "ambience").
  ambienceVolume: 1.6,
  ambience: s => s.done ? [
    { id: 'lab', type: 'drone', notes: [220, 330], wave: 'sine', freq: 1200, gain: .01, swell: { rate: .05, depth: .3 } },
    { id: 'hum', type: 'noise', color: 'brown', freq: 200, gain: .04 }
  ] : [
    { id: 'insects', type: 'noise', color: 'white', filter: 'bandpass', freq: 5200, q: 6, gain: .01, swell: { rate: .6, depth: .8 } },
    { id: 'breeze', type: 'noise', color: 'pink', filter: 'bandpass', freq: 500, q: .8, gain: .03, sweep: { rate: .04, depth: .5 }, swell: { rate: .08, depth: .5 } },
    { id: 'distant', type: 'events', every: [16, 30], play: tone => tone(60 + Math.random() * 20, 0, 2.2, 'sawtooth', .01, 40) },
    { id: 'calls', type: 'events', every: [5, 11], play: tone => { const f = 1400 + Math.random() * 900; [0, .14].forEach(t => tone(f, t, .1, 'sine', .006, f * 1.3)); } },
    s.sc === 'B' && { id: 'water', type: 'noise', color: 'pink', filter: 'highpass', freq: 1400, gain: .02, swell: { rate: .3, depth: .3 } },
    s.sc === 'B' && { id: 'herd', type: 'events', every: [8, 16], play: tone => tone(90 + Math.random() * 30, 0, 1, 'triangle', .012, 70) },
    s.f.charge && { id: 'gate', type: 'drone', notes: [110, 165], wave: 'sine', freq: 800, gain: .008, swell: { rate: .2, depth: .5 } }
  ],

  start: { scene: 'A', dealt: [2, 3, 4, 5], say: 'The herd has gone, leaving the camp in ruins. The gate stands dark. Somewhere north, something very large clears its throat.' },

  scenes: {
    A: { name: 'Field camp', cards: [2, 3, 4, 5], desc: 'A trampled camp on the floodplain: the tent, churned mud full of footprints, the solar array and the recall gate.' },
    B: { name: 'Creek bank', cards: [10, 11, 12], desc: 'Ferns, a slow brown creek with Triceratops drinking, a fallen log, and a raptor nest.', open: s => s.f.trail }
  },

  cards: {
    2: { k: 'loc', t: 'Trampled tent', art: A.tent, d: s => s.f.tent ? 'Flattened and searched.' : 'Your tent, flattened by the herd. Your field kit is somewhere under it.', chip: s => s.f.tent && ['ok', 'Searched'] },
    3: { k: 'loc', t: 'Footprints', art: A.tracks, d: s => s.f.trail ? 'The little two-toed trail runs north-east, toward the creek. Whoever stole the beacon went that way.' : 'The mud is a mess of prints: huge three-toed ones, round ones, broad ones, and a neat little trail of two-toed prints leading off.', chip: s => s.f.trail && ['ok', 'Identified'] },
    4: { k: 'loc', t: 'Recall gate', art: A.gate, d: s => s.f.anchor && s.f.charge ? 'Anchored and charged. The dial waits for a year.' : 'The gate home. Its anchor beacon is gone from the frame, and its batteries are flat.', chip: s => s.f.anchor && s.f.charge ? ['ok', 'Ready'] : ['', 'Dark'] },
    5: { k: 'loc', t: 'Solar array', art: A.solar, turn: true, d: s => s.f.charge ? 'Facing the setting sun. The gate is charging.' : 'The array was knocked around by the herd. The panel faces the way the red arrow points. On the camp map, north is the top of the card.', chip: s => s.f.charge ? ['ok', 'Charging'] : ['', 'Off'],
      onTurn: (q, g) => {
        if (g.f.charge) return;
        if (q === 3) { g.sfx('charge'); g.f.charge = 1; g.say('Arrow to the west, into the low red sun. The charge meter jumps and starts to climb.'); }
        else g.say('The charge meter flickers and dies. Wrong way.');
      } },
    6: { k: 'clue', t: 'Field guide', art: A.guide, d: 'Your field guide to Hell Creek tracks.', back: { art: A.guideBack, d: 'The gate recall card taped inside the back cover.' } },
    7: { k: 'item', t: 'Track acetate', art: A.acetate, d: 'A clear plastic sheet printed with an Acheroraptor trackway, for checking prints in the field.',
      overlay: { on: 3, art: acetate, pivot: [70, 60], start: { x: -20, y: 16, r: 180 }, prompt: 'Turn it the right way up and fit the outlines over a trail of prints.', ok: g => { g.sfx('chirp'); g.f.trail = 1; g.deal([10, 11, 12], false); g.say('A perfect fit: Acheroraptor. The little thief ran north-east, toward the creek. The Creek bank is open.'); } } },
    8: { k: 'item', t: 'Hand net', art: A.net, d: 'A sampling net on a long pole.' },
    10: { k: 'loc', t: 'Raptor nest', art: A.nest, d: s => s.f.beacon ? 'Five speckled eggs, and a dent where the beacon was.' : s.f.lured ? 'Unguarded for the moment. The beacon glints among the eggs.' : 'A mud-rimmed nest of five eggs, and among them, glinting, your beacon. The parent stands over it, feathers up.', chip: s => s.f.beacon ? ['ok', 'Taken'] : s.f.lured ? ['ok', 'Unguarded'] : ['', 'Guarded'] },
    11: { k: 'loc', t: 'Creek', art: A.stream, d: s => s.f.fish ? 'Triceratops drinking, unbothered.' : 'A slow creek. Triceratops drink on the far bank. Fish are nosing in the shallows close to you.', chip: s => s.f.fish && ['ok', 'Fished'] },
    12: { k: 'loc', t: 'Fallen log', art: A.log, d: s => s.f.lured ? 'The raptor is at the far end of the log with your fish.' : 'A fallen tree a good way upstream from the nest.', chip: s => s.f.lured && ['ok', 'Baited'] },
    13: { k: 'item', t: 'Fish', art: A.fish, d: 'A gar, still flapping. Something will want this.' },
    14: { k: 'item', t: 'Anchor beacon', art: A.beacon, d: 'The gate’s anchor beacon. Slightly chewed.' }
  },

  panels: {
    2: s => !s.f.tent && { type: 'button', label: 'Dig through the tent', run: g => { g.f.tent = 1; g.deal([6, 7, 8]); g.say('Your field guide, the track acetate, and a sampling net. Everything else is pancaked.'); } },
    10: s => !s.f.beacon && { type: 'button', label: 'Reach for the beacon', run: g => {
      if (!g.f.lured) { g.sfx('roar'); return g.miss('The parent explodes off the nest at you, sickle claw up, screaming. You retreat. It settles back on the eggs, glaring.'); }
      g.sfx('click'); g.f.beacon = 1; g.deal([14]); g.say('You snatch the beacon from among the eggs and back away fast. From the log comes an outraged chirp. Too late.');
    } },
    4: s => !s.done && (s.f.anchor && s.f.charge ? { type: 'code', chars: 'digits', answer: '2071', prompt: 'Recall year.', fail: 'The gate flickers. For a second you see ice through it, a world of ice. Not home.', ok: g => { g.sfx('gate'); g.win(); } } : { type: 'button', label: 'Try the gate', run: g => { g.sfx('nope'); g.say(!g.f.anchor ? 'NO ANCHOR. The beacon is gone from its frame.' : 'LOW POWER. The batteries need the sun.'); } })
  },

  uses: {
    '8>11': g => { g.sfx('splash'); g.f.fish = 1; g.drop(8); g.deal([13]); g.say('One sweep of the net and you have a fat gar, thrashing.'); },
    '13>10': g => { g.sfx('roar'); g.miss('You toss the fish at the nest. The parent ignores it and comes straight for you. Bait goes away from the nest.'); },
    '13>12': g => { g.sfx('chirp'); g.f.lured = 1; g.drop(13); g.say('You leave the fish flapping at the far end of the log. The raptor cannot help itself: it trots off to investigate.'); },
    '14>4': g => { g.sfx('click'); g.f.anchor = 1; g.drop(14); g.say('The beacon snaps into the frame. ANCHOR ✓. Its light goes steady teal.'); },
    '8>10': g => { g.sfx('roar'); g.miss('You poke at the nest with the net. The parent snaps the pole in half. Well, nearly.'); }
  },

  hints: {
    2: ['Search the trampled tent.'],
    3: ['The track acetate shows an Acheroraptor trail. Lay it over the footprints.', 'Turn it the right way up and fit it over the small two-toed prints.'],
    11: ['Use the net on the creek.'],
    10: ['The parent will not leave the nest. Give it a reason to.', 'Leave the fish on the fallen log, away from the nest. Then take the beacon.'],
    4: ['Put the beacon on the gate. Then charge it.', 'The recall card says the year: 2071.'],
    5: ['At dusk the sun is in the west, and north is the top of the card.', 'Rotate the array until the red arrow points left.']
  },
  solved: { 2: s => s.f.tent, 3: s => s.f.trail, 11: s => s.f.fish, 10: s => s.f.beacon, 5: s => s.f.charge, 4: s => s.done },

  intro: {
    art: A.cover,
    title: 'Before the Sky Fell',
    text: 'Hell Creek, 66 million years ago. The rest of your team went home through the gate this morning. You stayed for one last fossil-hunter’s dream: a day among the living animals. Then a Triceratops herd came through the camp, and in the chaos a small raptor ran off with the gate’s anchor beacon. The recall window opens at dusk, for a few minutes only. Overhead, a new star you don’t remember is shining in the daytime sky.',
    how: [
      ['M3 5h9v14H3zM12 9l6-3 3 12-6 3z', 'Tap a card to look closer. Some cards can be turned over, rotated or laid over another card.'],
      ['M4 12h12M12 6l6 6-6 6', 'Drag a card from your hand onto another card to use them together.'],
      ['M12 3a5 5 0 0 1 5 5c0 4-5 5-5 9 0-4-5-5-5-9a5 5 0 0 1 5-5z', 'Wrong moves make things roar. Each hint adds one to your count.']
    ],
    button: 'Check your watch'
  },
  end: {
    no: 15, title: 'Home', art: A.out,
    text: 'The gate opens with a sound like tearing silk, and you step through as the sun goes down over the Cretaceous for the last time you will ever see it. The last thing you notice before the light takes you is that new star, much brighter now, low in the evening sky. You decide not to think too hard about what it is.'
  }
});
