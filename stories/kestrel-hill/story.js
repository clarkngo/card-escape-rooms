/*
  Kestrel Hill: a survival-horror story for the Card Escape engine.
  1998. Your rescue team lost radio contact at Kestrel Hill Lodge, a research retreat owned by
  Halcyon Biotic, an invented company. You are alone in the foyer. Something is moving upstairs.
  Find two crests, get through the east wing, and reach the service elevator to the helipad.
*/
const { rep } = CardEscape.h;
const { tone, noise, SFX } = CardEscape.audio;

const WALL = '#2b2a22', WOOD = '#4a3322', DW = '#2e2016', PAPER = '#e9e2cf', BLOOD = '#8f1a22', HERB = '#4f8a3a', RHERB = '#b8323a', BRASS = '#b8933a', GREY = '#7d7f78', SKIN = '#9aa38f';
const TW = 'font-family="Courier Prime, Courier New, monospace"';
const room = () => `<rect width="160" height="110" fill="${WALL}"/>` + rep(16, i => `<path d="M${i * 10} 0v84" stroke="#33322a" stroke-width="4"/>`) + `<rect y="84" width="160" height="26" fill="${DW}"/><path d="M0 84h160" stroke="${WOOD}" stroke-width="3"/>`;
const crest = (k, c = BRASS) => k === 'wolf'
  ? `<circle cx="20" cy="20" r="18" fill="${c}"/><path d="M10 28l2-14 6 6 2-8 2 8 6-6 2 14-10 4z" fill="#3a2a10"/>`
  : `<circle cx="20" cy="20" r="18" fill="${c}"/><path d="M8 22c6-10 18-12 26-4l-8 2 4 8-10-4-6 6z" fill="#3a2a10"/>`;

const A = {
  labdoor: s => room() + `<rect x="44" y="10" width="72" height="74" fill="${WOOD}"/><path d="M80 10v74" stroke="${DW}" stroke-width="2"/><text x="80" y="22" font-size="5" text-anchor="middle" fill="${BRASS}" ${TW}>HALCYON BIOTIC · RESTRICTED</text>` + [['wolf', 52], ['raven', 88]].map(([k, x]) => `<g transform="translate(${x} 34) scale(.5)"><circle cx="20" cy="20" r="20" fill="#1a1410"/>${s.f[k] ? crest(k) : ''}</g>`).join('') + (s.f.lab ? `<rect x="44" y="10" width="72" height="74" fill="#0b0c0a" opacity=".85"/>` : ''),
  clock: s => room() + `<rect x="58" y="6" width="44" height="80" fill="${WOOD}"/><circle cx="80" cy="26" r="15" fill="${PAPER}"/><circle cx="80" cy="26" r="15" fill="none" stroke="${BRASS}" stroke-width="2"/>` + rep(12, i => `<path d="M${80 + Math.sin(i * .5236) * 12} ${26 - Math.cos(i * .5236) * 12}l${Math.sin(i * .5236) * 2} ${-Math.cos(i * .5236) * 2}" stroke="#222" stroke-width="1"/>`) + (s.f.clock ? `<path d="M80 26l-8 -2M80 26l1 -11" stroke="#222" stroke-width="1.6"/>` : `<path d="M80 26l6 6M80 26v-10" stroke="#222" stroke-width="1.6"/>`) + `<rect x="66" y="46" width="28" height="36" fill="#1a1410"/><path d="M80 46v22" stroke="${BRASS}"/><circle cx="80" cy="70" r="5" fill="${BRASS}"/>` + (s.f.clock ? `<g transform="translate(70 50) scale(.5)">${crest('wolf')}</g>` : ''),
  piano: s => room() + `<path d="M24 50h112v34H24z" fill="#141210"/><path d="M24 50c0-24 30-36 70-36s42 12 42 36z" fill="#1d1a16"/><rect x="28" y="56" width="104" height="10" fill="${PAPER}"/>` + rep(12, i => `<path d="M${36 + i * 8} 56v10" stroke="#555" stroke-width=".6"/>`) + rep(7, i => `<rect x="${38 + i * 14}" y="56" width="4" height="6" fill="#111"/>`) + `<rect x="58" y="86" width="44" height="12" fill="#141210"/>` + (s.f.bench ? `<rect x="60" y="82" width="40" height="4" fill="${PAPER}"/>` : '') + (s.f.piano ? `<rect x="70" y="22" width="20" height="20" fill="#0b0a08"/>` : ''),
  guard: s => room() + `<path d="M30 96c10-10 30-14 52-12s40 8 48 14z" fill="#2c3640"/><circle cx="36" cy="88" r="9" fill="${SKIN}"/><path d="M44 84l30-6" stroke="#222" stroke-width="2"/><path d="M60 100c20 0 30-4 40-2" stroke="${BLOOD}" stroke-width="5" opacity=".8" fill="none"/>` + (s.f.guard ? '' : `<rect x="98" y="86" width="14" height="10" fill="${PAPER}" transform="rotate(-10 105 91)"/>`) + `<text x="80" y="40" font-size="5" text-anchor="middle" fill="#6a6858" ${TW}>R. MOSS · NIGHT SECURITY</text>`,
  sheet: () => `<rect width="160" height="110" fill="${PAPER}"/><text x="80" y="18" font-size="8" text-anchor="middle" fill="#222" font-style="italic" ${TW}>Lullaby for Eleanor</text>` + rep(3, r => rep(5, l => `<path d="M14 ${32 + r * 24 + l * 3}h132" stroke="#555" stroke-width=".5"/>`)) + rep(14, i => `<circle cx="${22 + i * 9}" cy="${34 + (i * 7) % 60}" r="2" fill="#222"/>`) + `<text x="146" y="104" font-size="6" text-anchor="end" fill="#666" ${TW}>(over)</text>`,
  sheetBack: () => `<rect width="160" height="110" fill="${PAPER}"/><text x="18" y="30" font-size="9" fill="#2a3a6a" font-family="Caveat, cursive" font-weight="700">The bench lid sticks,</text><text x="18" y="44" font-size="9" fill="#2a3a6a" font-family="Caveat, cursive" font-weight="700">but the lid behind the keys</text><text x="18" y="58" font-size="9" fill="#2a3a6a" font-family="Caveat, cursive" font-weight="700">opens for her four notes:</text><text x="80" y="82" font-size="16" text-anchor="middle" fill="${BLOOD}" font-family="Caveat, cursive" font-weight="700">G · E · A · C</text><text x="140" y="100" font-size="8" text-anchor="end" fill="#2a3a6a" font-family="Caveat, cursive" font-weight="700">— Dr. Hale</text>`,
  handgun: () => `<rect width="160" height="110" fill="#d9d2bf"/><path d="M36 40h80v14H36z" fill="#2a2a2a"/><path d="M90 54h22l6 34h-20z" fill="#3a3a3a"/><path d="M84 54c0 10 6 12 10 8" stroke="#2a2a2a" stroke-width="3" fill="none"/><rect x="40" y="43" width="60" height="3" fill="#555"/>`,
  diary: () => `<rect width="160" height="110" fill="${PAPER}"/>` + ['Night 3. The things in the east wing', 'are not patients any more.', 'Hale’s old clock still opens his', 'little hiding place if you set it to', 'shift change. Quarter past nine.', 'I’m going to hide in the foyer.', '— R. Moss'].map((t, i) => `<text x="12" y="${18 + i * 12}" font-size="7" fill="#222" ${TW}>${t}</text>`).join(''),
  crestW: () => `<rect width="160" height="110" fill="#1a1410"/><g transform="translate(52 27) scale(1.4)">${crest('wolf')}</g>`,
  crestR: () => `<rect width="160" height="110" fill="#1a1410"/><g transform="translate(52 27) scale(1.4)">${crest('raven')}</g>`,
  scientist: s => `<rect width="160" height="110" fill="#1e221e"/>` + rep(10, i => `<path d="M${i * 16} 0v110" stroke="#262b26" stroke-width="6"/>`) + (s.f.shot ? `<path d="M30 100c20-8 70-10 100 0z" fill="#d8d8cc"/><circle cx="40" cy="96" r="8" fill="${SKIN}"/><path d="M60 104c20 0 40 2 60-2" stroke="${BLOOD}" stroke-width="4"/>` : `<path d="M56 104V54c0-10 48-10 48 0v50z" fill="#d8d8cc"/><circle cx="80" cy="38" r="13" fill="${SKIN}"/><circle cx="75" cy="36" r="2" fill="#e8e0b0"/><circle cx="85" cy="37" r="2" fill="#e8e0b0"/><path d="M74 46c4 2 8 2 12 0" stroke="${BLOOD}" stroke-width="2"/><path d="M56 60l-16 16M104 60l18 12" stroke="#d8d8cc" stroke-width="7" stroke-linecap="round"/><path d="M70 70v20" stroke="${BLOOD}" stroke-width="3" opacity=".8"/>`),
  cabinet: s => `<rect width="160" height="110" fill="#1e221e"/><rect x="42" y="6" width="76" height="98" fill="#c8ccc4"/><path d="M80 6v98" stroke="#888" stroke-width="2"/><text x="80" y="18" font-size="5" text-anchor="middle" fill="${BLOOD}" ${TW}>FIRST AID · SECURITY</text><path d="M74 54h-6M86 54h6" stroke="#555" stroke-width="2.5"/>` + (s.f.cab ? `<rect x="46" y="24" width="30" height="76" fill="#1a1c18"/><rect x="84" y="24" width="30" height="76" fill="#1a1c18"/>` : `<path d="M74 32h12v10H74z" fill="${BLOOD}"/><path d="M80 34v6M77 37h6" stroke="#fff" stroke-width="1.6"/>`),
  elevator: s => `<rect width="160" height="110" fill="#1e221e"/><rect x="40" y="10" width="80" height="94" fill="#6c706a"/><rect x="46" y="18" width="34" height="86" fill="#8a8e86"/><rect x="80" y="18" width="34" height="86" fill="#8a8e86"/><text x="80" y="15" font-size="5" text-anchor="middle" fill="#ddd" ${TW}>SERVICE · ROOF · HELIPAD</text><circle cx="132" cy="56" r="5" fill="${s.f.healed && s.f.shot ? '#4caf50' : '#333'}"/><path d="M130 57l2-3 2 3z" fill="#ddd"/>`,
  clip: () => `<rect width="160" height="110" fill="#d9d2bf"/><rect x="66" y="24" width="28" height="62" rx="3" fill="#2a2a2a"/>` + rep(4, i => `<rect x="72" y="${28 + i * 6}" width="16" height="4" rx="2" fill="${BRASS}"/>`),
  greenHerb: () => `<rect width="160" height="110" fill="#d9d2bf"/><path d="M60 90h40l-4-20H64z" fill="#8a5a3a"/><path d="M80 70c-20-10-24-30-18-40 8 8 16 20 18 40zM80 70c20-10 24-30 18-40-8 8-16 20-18 40zM80 70V24" stroke="${HERB}" stroke-width="3" fill="${HERB}"/>`,
  redHerb: () => `<rect width="160" height="110" fill="#d9d2bf"/><path d="M60 90h40l-4-20H64z" fill="#8a5a3a"/><path d="M80 70V30" stroke="${HERB}" stroke-width="3"/><circle cx="80" cy="30" r="8" fill="${RHERB}"/><circle cx="70" cy="44" r="6" fill="${RHERB}"/><circle cx="90" cy="44" r="6" fill="${RHERB}"/>`,
  loaded: () => `<rect width="160" height="110" fill="#d9d2bf"/><path d="M36 40h80v14H36z" fill="#2a2a2a"/><path d="M90 54h22l6 34h-20z" fill="#3a3a3a"/><rect x="96" y="80" width="14" height="10" fill="${BRASS}"/><path d="M84 54c0 10 6 12 10 8" stroke="#2a2a2a" stroke-width="3" fill="none"/>`,
  mixed: () => `<rect width="160" height="110" fill="#d9d2bf"/><path d="M56 40h48l-6 50H62z" fill="#e8ecd8" stroke="#888"/><path d="M60 60h40l-4 30H64z" fill="#8a6a3a"/><circle cx="74" cy="56" r="7" fill="${HERB}"/><circle cx="88" cy="54" r="6" fill="${RHERB}"/>`,
  wound: s => `<rect width="160" height="110" fill="#c9b8a8"/><path d="M0 50c40-10 120-10 160 0v30c-40 10-120 10-160 0z" fill="#d8bfa8"/>` + rep(6, i => `<path d="M${60 + i * 8} ${58 + (i % 2) * 8}l4 3" stroke="${BLOOD}" stroke-width="3"/>`) + `<ellipse cx="80" cy="64" rx="26" ry="10" fill="${BLOOD}" opacity=".25"/>`,
  cover: () => `<rect width="160" height="110" fill="#14160f"/><path d="M20 110V54l60-36 60 36v56z" fill="#24261e"/>` + [[44, 64], [72, 64], [100, 64], [56, 86], [92, 86]].map(([x, y], i) => `<rect x="${x}" y="${y}" width="14" height="14" fill="${i === 2 ? '#d8c27a' : '#0b0c0a'}"/>`).join('') + `<circle cx="128" cy="20" r="10" fill="#c9c4a8" opacity=".6"/>` + rep(5, i => `<path d="M${10 + i * 32} 110l6-30 6 30z" fill="#0b0c0a"/>`),
  helipad: () => `<rect width="160" height="110" fill="#2a2e3a"/><circle cx="80" cy="70" r="34" fill="none" stroke="#e9e2cf" stroke-width="3"/><text x="80" y="80" font-size="28" text-anchor="middle" fill="#e9e2cf" font-weight="700" ${TW}>H</text><path d="M30 26h100M80 26v14M60 40h40" stroke="#111" stroke-width="4"/><rect x="62" y="38" width="36" height="12" rx="6" fill="#111"/><circle cx="128" cy="16" r="10" fill="#f2c27a" opacity=".7"/>`
};

/* ---------- story-only sounds ---------- */
SFX.gunshot = () => { noise(0, .5, .8, 1800, .5, 'lowpass', 200); tone(120, 0, .3, 'sine', .3, 40); };
SFX.reload = () => { noise(0, .08, .4, 3000, 2, 'bandpass'); noise(.18, .1, .5, 2000, 2, 'bandpass'); };
SFX.groan = () => { tone(110, 0, 1.6, 'sawtooth', .04, 70); noise(0, 1.6, .12, 400, 1, 'bandpass', 250); };
SFX.chimes = () => [0, .9, 1.8].forEach(t => [392, 494, 587].forEach(f => tone(f, t, .8, 'sine', .03)));
SFX.notes = () => tone(440, 0, .5, 'triangle', .06);
SFX.elevator = () => { tone(70, 0, 2, 'sawtooth', .04, 140); noise(0, 2, .08, 500, .6, 'lowpass'); };

CardEscape.run({
  id: 'kestrel-hill',
  title: 'Kestrel Hill',
  tagline: 'An escape room played with cards',
  logo: '<svg viewBox="0 0 64 56" aria-hidden="true"><path d="M6 54V26L32 8l26 18v28z" fill="#2b2a22"/><rect x="26" y="32" width="12" height="12" fill="#d8c27a"/><path d="M14 52l4-8M46 52l4-8" stroke="#8f1a22" stroke-width="3"/></svg>',
  mistakeWord: 'close',
  mistakeNoun: 'calls',
  ratingName: 'lives',
  par: { mistakes: 2, hints: 3, minutes: 25 },
  noEffect: (a, b) => `The ${a.t.toLowerCase()} and the ${b.t.toLowerCase()} don’t go together. Upstairs, something drags itself across the floor.`,

  // Background sound: layers chosen from the game state (see engine.js, "ambience").
  ambienceVolume: 1.2,
  ambience: s => [
    { id: 'rain', type: 'noise', color: 'pink', freq: 2400, gain: .03, swell: { rate: .04, depth: .3 } },
    !s.done && { id: 'dread', type: 'drone', notes: [55, 58.3], wave: 'sawtooth', freq: 240, gain: s.f.shot ? .012 : .025, swell: { rate: .06, depth: .6 } },
    s.sc === 'A' && { id: 'creaks', type: 'events', every: [6, 13], play: tone => tone(120 + Math.random() * 60, 0, .7, 'sawtooth', .01, 90) },
    s.sc === 'B' && { id: 'tubes', type: 'drone', notes: [120, 240], wave: 'square', detune: 2, freq: 700, gain: .004, swell: { rate: 3, depth: .4 } },
    s.sc === 'B' && !s.f.shot && { id: 'groans', type: 'events', every: [5, 10], play: tone => tone(95 + Math.random() * 30, 0, 1.3, 'sawtooth', .012, 70) },
    s.done && { id: 'rotor', type: 'events', every: [.11, .11], play: (tone, noise) => noise(0, .05, .16, 220, 1.2) }
  ],

  start: { scene: 'A', dealt: [2, 3, 4, 5], say: 'The front doors slammed behind you and will not open. The radio is dead. Somewhere upstairs, something is moving.' },

  scenes: {
    A: { name: 'Foyer', cards: [2, 3, 4, 5], desc: 'Dark wood, a grand staircase, and the smell of something gone very wrong.' },
    B: { name: 'East wing', cards: [11, 12, 16], desc: 'Strip lights flicker over a corridor of overturned trolleys.', open: s => s.f.lab }
  },

  cards: {
    2: { k: 'loc', t: 'East wing door', art: A.labdoor, d: s => s.f.lab ? 'Open. The east wing stretches into flickering light.' : `A heavy door with two round slots: a wolf and a raven. ${s.f.wolf || s.f.raven ? 'One crest is in place.' : 'Both are empty.'}`, chip: s => s.f.lab ? ['ok', 'Open'] : ['', `${(s.f.wolf ? 1 : 0) + (s.f.raven ? 1 : 0)} of 2`] },
    3: { k: 'loc', t: 'Grandfather clock', art: A.clock, d: s => s.f.clock ? 'Stopped at a quarter past nine. Its hidden drawer stands open.' : 'A tall clock, stopped. The hands can be set by hand.', chip: s => s.f.clock && ['ok', 'Opened'] },
    4: { k: 'loc', t: 'Piano', art: A.piano, d: s => s.f.piano ? 'The panel behind the keys stands open and empty.' : s.f.bench ? 'A grand piano. There is a thin panel behind the keys.' : 'A grand piano under a dust sheet. The bench lid is loose.', chip: s => s.f.piano && ['ok', 'Opened'] },
    5: { k: 'loc', t: 'Security guard', art: A.guard, d: s => s.f.guard ? 'R. Moss, night security. He did not make it. You hope.' : 'A guard slumped against the wall. There is a notebook by his hand.', chip: s => s.f.guard && ['ok', 'Searched'] },
    6: { k: 'clue', t: 'Sheet music', art: A.sheet, d: 'A lullaby, written by hand. Something is written on the back.', back: { art: A.sheetBack, d: 'A note on the back of the sheet music.' } },
    7: { k: 'item', t: 'Handgun', art: A.handgun, d: 'The guard’s handgun. The magazine is missing.' },
    8: { k: 'clue', t: 'Guard’s notebook', art: A.diary, d: 'The guard’s last entries.' },
    9: { k: 'item', t: 'Wolf crest', art: A.crestW, d: 'A heavy brass crest stamped with a wolf.' },
    10: { k: 'item', t: 'Raven crest', art: A.crestR, d: 'A heavy brass crest stamped with a raven.' },
    11: { k: 'loc', t: 'Thing in a lab coat', art: A.scientist, d: s => s.f.shot ? 'It is down, and this time it is staying down.' : 'It used to be a scientist. It is standing in front of the elevator, swaying, and it has seen you.', chip: s => s.f.shot ? ['ok', 'Down'] : ['', 'Hungry'] },
    12: { k: 'loc', t: 'Supply cabinet', art: A.cabinet, d: s => s.f.cab ? 'Empty shelves.' : 'A first-aid and security cabinet, door ajar.', chip: s => s.f.cab && ['ok', 'Searched'] },
    13: { k: 'item', t: 'Magazine', art: A.clip, d: 'A loaded magazine. It looks like it fits the guard’s handgun.' },
    14: { k: 'item', t: 'Green herb', art: A.greenHerb, d: 'A potted herb from the lab greenhouse. It is labelled “antiseptic”.' },
    15: { k: 'item', t: 'Red herb', art: A.redHerb, d: 'A potted red herb, labelled “accelerant: do not use alone”.' },
    16: { k: 'loc', t: 'Service elevator', art: A.elevator, d: s => s.f.shot ? 'Nothing between you and the elevator now. It goes to the roof.' : 'An elevator to the roof and the helipad. The thing in the lab coat is between you and it.', chip: s => s.f.shot && s.f.healed ? ['ok', 'Ready'] : ['', 'Blocked'] },
    17: { k: 'item', t: 'Loaded handgun', art: A.loaded, d: 'One magazine. Make every shot count.' },
    18: { k: 'item', t: 'Mixed herbs', art: A.mixed, d: 'Green and red, ground together into a paste. It smells awful, which feels like a good sign.' },
    19: { k: 'clue', t: 'Bite wound', art: A.wound, d: 'Your forearm. It burns, and it is getting worse.' }
  },

  panels: {
    5: s => !s.f.guard && { type: 'button', label: 'Search him', run: g => { g.f.guard = 1; g.deal([7, 8]); g.say('His handgun, empty, and his notebook. You try not to look at his face.'); } },
    3: s => !s.f.clock && { type: 'code', chars: 'digits', answer: '0915', prompt: 'Set the clock: hours and minutes.', fail: 'The clock chimes the wrong hour. Upstairs, the dragging stops, then starts again, faster.', ok: g => { g.sfx('chimes'); g.f.clock = 1; g.deal([9]); g.say('The clock chimes, and a drawer slides out of its base. Inside: a brass crest with a wolf.'); } },
    4: s => !s.f.bench ? { type: 'button', label: 'Open the bench', run: g => { g.f.bench = 1; g.deal([6]); g.say('Inside the bench: handwritten sheet music.'); } } : !s.f.piano && { type: 'sequence', options: [{ id: 'C', label: 'C', sfx: 'notes' }, { id: 'E', label: 'E', sfx: 'notes' }, { id: 'G', label: 'G', sfx: 'notes' }, { id: 'A', label: 'A', sfx: 'notes' }], answer: ['G', 'E', 'A', 'C'], prompt: 'Play four notes.', fail: 'A sour chord rings through the foyer. Something upstairs answers it.', ok: g => { g.sfx('chimes'); g.f.piano = 1; g.deal([10]); g.say('The panel behind the keys clicks open. Inside: a brass crest with a raven.'); } },
    2: s => s.f.lab && s.sc === 'A' && { type: 'goto', label: 'Go into the east wing', scene: 'B' },
    12: s => !s.f.cab && { type: 'button', label: 'Search the cabinet', run: g => { g.f.cab = 1; g.deal([13, 14, 15]); g.say('A loaded magazine and two potted herbs from the lab greenhouse.'); } },
    16: s => !s.done && { type: 'button', label: 'Call the elevator', run: g => {
      if (!g.f.shot) { g.sfx('groan'); return g.say('The thing in the lab coat is between you and the button. It takes a step toward you.'); }
      if (!g.f.healed) { g.sfx('nope'); return g.say('Your arm is burning and your vision is going grey. Treat the bite before you go anywhere.'); }
      g.sfx('elevator'); g.win();
    } }
  },

  uses: {
    '9>2': g => placeCrest(g, 'wolf', 9),
    '10>2': g => placeCrest(g, 'raven', 10),
    '7>13': g => loadGun(g), '13>7': g => loadGun(g),
    '14>15': g => mixHerbs(g), '15>14': g => mixHerbs(g),
    '17>11': g => { g.sfx('gunshot'); g.f.shot = 1; g.drop(17); g.deal([19]); g.say('Three shots. It falls, but on the way down its teeth find your forearm. It burns.'); },
    '7>11': g => { g.sfx('nope'); g.say('Click. The handgun is empty. It keeps coming.'); },
    '18>19': g => { g.sfx('good'); g.f.healed = 1; g.drop(18); g.drop(19); g.say('You pack the paste into the bite. The burning fades to a dull ache. You can see straight again.'); },
    '14>19': g => { g.sfx('nope'); g.say('It helps for a moment, then the burning comes back. It needs something stronger mixed in.'); },
    '15>19': g => { g.sfx('nope'); g.say('The label says not to use it alone. You believe the label.'); },
    '17>5': g => { g.sfx('nope'); g.say('He’s not moving. Let’s keep it that way and not shoot him.'); }
  },

  hints: {
    5: ['Search the guard.'],
    3: ['The guard’s notebook says how to open the clock.', 'Set the clock to shift change, a quarter past nine: 0915.'],
    4: ['Open the piano bench first.', 'The sheet music has a note on the back. Turn it over.', 'Play G, E, A, C.'],
    2: ['The door needs both crests. One is in the clock, one is in the piano.', 'Drag each crest onto the door.'],
    12: ['Search the supply cabinet.'],
    11: ['The handgun needs the magazine. Drag one onto the other.', 'Then use the loaded handgun on the thing in the lab coat.'],
    16: ['Treat the bite before you leave.', 'Mix the green and red herbs together, then use them on the bite wound.']
  },
  solved: { 5: s => s.f.guard, 3: s => s.f.clock, 4: s => s.f.piano, 2: s => s.f.lab, 12: s => s.f.cab, 11: s => s.f.shot, 16: s => s.done },

  intro: {
    art: A.cover,
    title: 'Kestrel Hill',
    text: 'Autumn 1998. Your rescue team was sent to Kestrel Hill Lodge, a research retreat in the forest owned by Halcyon Biotic, after its staff stopped answering the phone. The team scattered at the treeline. You made it inside. The front doors locked behind you, and the radio is dead.',
    how: [
      ['M3 5h9v14H3zM12 9l6-3 3 12-6 3z', 'Tap a card to look closer. Some cards have something on the back.'],
      ['M4 12h12M12 6l6 6-6 6', 'Drag a card onto another card to use them together, or to combine two items in your hand.'],
      ['M11 3c4 4 6 8 6 11a6 6 0 0 1-12 0c0-3 2-7 6-11z', 'A wrong move is a close call. Each hint adds one to your count.']
    ],
    button: 'Step into the foyer'
  },
  end: {
    no: 20, title: 'Helipad', art: A.helipad,
    text: 'The elevator opens onto the roof as the first grey light reaches the trees. Over the hill comes the sound you have been praying for: rotor blades. As the helicopter lifts you away, you watch Kestrel Hill Lodge shrink below. Every window on the top floor has someone standing in it, watching you go.'
  }
});

function placeCrest(g, k, id) {
  g.sfx('click'); g.f[k] = 1; g.drop(id);
  if (g.f.wolf && g.f.raven) { g.sfx('door'); g.f.lab = 1; g.scene('B'); g.deal([11, 12, 16], false); g.say('The second crest turns in its slot and the door unlocks. The east wing is lit by flickering strip lights, and something in a lab coat is standing at the far end.'); g.sfx('groan'); }
  else g.say(`The ${k} crest clicks into place. One more slot to fill.`);
}
function loadGun(g) { g.sfx('reload'); g.drop(7); g.drop(13); g.deal([17]); g.say('The magazine slides home. Fifteen rounds.'); }
function mixHerbs(g) { g.sfx('good'); g.drop(14); g.drop(15); g.deal([18]); g.say('You grind the two herbs together into a pungent paste.'); }
