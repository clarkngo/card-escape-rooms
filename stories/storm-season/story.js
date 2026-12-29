/*
  Storm Season: a dinosaur-park story for the Card Escape engine.
  Verdance Island, a preserve of cloned dinosaurs run by Halvorsen Biotic. A tropical storm has cut
  the power, the fences are dead, and the Utahraptor pack is out. You are the night vet, sealed in the
  veterinary station with a sick Triceratops. The last boat leaves the dock at midnight.
  The dinosaurs are real animals; the island, company and people are invented.
*/
const { rep } = CardEscape.h;
const { tone, noise, SFX } = CardEscape.audio;

const JUNGLE = '#0f2418', LEAF = '#2e6a3a', DLEAF = '#1c4426', MUD = '#5a4630', CONC = '#8a8a80', DCONC = '#4a4a44', YEL = '#f2c230', RED = '#d8402c', SKIN = '#8a9a5a', RAPTOR = '#7a5a3a', PAPER = '#eee6d0', INK = '#1e1a14', NIGHT = '#0a1410';
const F = 'font-family="Oswald, Arial Narrow, sans-serif"';
const M = 'font-family="Courier Prime, Courier New, monospace"';
const rain = (n = 30) => rep(n, i => `<path d="M${(i * 37) % 160} ${(i * 23) % 100}l-4 10" stroke="#9ab0b8" stroke-width=".7" opacity=".5"/>`);
const ferns = (y = 92) => rep(9, i => `<path d="M${i * 19} ${y + 18}c4-16 10-22 18-26-6 8-8 16-6 26z" fill="${i % 2 ? LEAF : DLEAF}"/>`);
/* a Utahraptor, side view, at (x, y) facing right */
const raptor = (x, y, s = 1, c = RAPTOR) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-30 -4c10-6 26-8 36-4l10-8c6-2 12 0 14 4l-6 4-8 0-6 8c-2 8-10 12-16 12l-4 14h-4l2-14-6 0-6 14h-4l4-16c-6-2-10-6-12-14z" fill="${c}"/><path d="M-30 -4l-16 2 16 4z" fill="${c}"/><circle cx="24" cy="-10" r="1.4" fill="${YEL}"/>` + rep(4, i => `<path d="M${-20 + i * 8} -6l-2 -6" stroke="${DLEAF}" stroke-width="2"/>`) + `</g>`;
const trike = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><ellipse cx="0" cy="0" rx="34" ry="18" fill="${SKIN}"/><path d="M28 -10c10-16 26-14 30 0l-6 14H30z" fill="#a8b070"/><path d="M48 -6l18-10M44 -10l14-14M58 4l10 2" stroke="#efe6c8" stroke-width="3" stroke-linecap="round"/><path d="M-20 14v14M-6 16v12M10 16v12M22 14v14" stroke="${SKIN}" stroke-width="7"/></g>`;

const A = {
  door: s => `<rect width="160" height="110" fill="${DCONC}"/><rect x="40" y="10" width="80" height="90" fill="${CONC}"/><rect x="48" y="18" width="64" height="82" fill="${s.f.door ? NIGHT : '#6a6a62'}"/>` + (s.f.door ? rain(16) : rep(6, i => `<path d="M48 ${24 + i * 12}h64" stroke="${DCONC}" stroke-width="2"/>`)) + `<rect x="124" y="44" width="12" height="18" fill="${INK}"/><circle cx="130" cy="50" r="2" fill="#333"/><circle cx="58" cy="60" r="5" fill="${DCONC}" stroke="${YEL}" stroke-width="1.5"/><text x="80" y="8" font-size="6" text-anchor="middle" fill="${YEL}" ${F}>VET STATION · NO POWER</text>`,
  bramble: s => `<rect width="160" height="110" fill="${DCONC}"/><rect y="88" width="160" height="22" fill="${MUD}"/>` + trike(76, 70, 1.1) + `<path d="M118 62c4 0 6-3 6-6" stroke="${INK}" stroke-width="1.4" fill="none"/><path d="M10 30h40v24H10z" fill="${PAPER}"/><text x="30" y="40" font-size="6" text-anchor="middle" fill="${INK}" ${M}>BRAMBLE</text><text x="30" y="49" font-size="5" text-anchor="middle" fill="${INK}" ${M}>${s.f.chart ? 'CHART TAKEN' : 'CHART →'}</text>`,
  safe: s => `<rect width="160" height="110" fill="${DCONC}"/><rect x="40" y="16" width="80" height="80" rx="4" fill="#5a5f66" stroke="${CONC}" stroke-width="3"/>` + (s.f.safe ? `<rect x="48" y="24" width="64" height="64" fill="${INK}"/>` + (s.f.darts ? '' : rep(3, i => `<path d="M${60 + i * 14} 70v-30" stroke="${YEL}" stroke-width="4"/><path d="M${57 + i * 14} 40h6l-3-6z" fill="${RED}"/>`)) : `<rect x="62" y="40" width="36" height="22" fill="${INK}"/><text x="80" y="55" font-size="9" text-anchor="middle" fill="${RED}" ${M}>____</text><text x="80" y="84" font-size="6" text-anchor="middle" fill="${PAPER}" ${F}>DRUG SAFE · PATIENT ID</text>`),
  bench: s => `<rect width="160" height="110" fill="${DCONC}"/><rect x="14" y="58" width="132" height="8" fill="${MUD}"/><path d="M22 66v34M138 66v34" stroke="${MUD}" stroke-width="5"/>` + (s.f.bench ? '' : `<path d="M30 50h60l6 4-6 4H30z" fill="#3a3a36"/><rect x="34" y="54" width="12" height="10" fill="${MUD}"/><path d="M104 56c0-12 12-12 12 0v-2h10" stroke="${CONC}" stroke-width="4" fill="none"/><rect x="120" y="36" width="20" height="16" fill="${PAPER}"/>`),
  crank: () => `<rect width="160" height="110" fill="${NIGHT}"/><path d="M40 70V40h60" stroke="${CONC}" stroke-width="8" fill="none" stroke-linejoin="round"/><rect x="96" y="34" width="20" height="12" rx="3" fill="${YEL}"/><path d="M40 70h-10" stroke="${CONC}" stroke-width="10"/>`,
  rifle: s => `<rect width="160" height="110" fill="${NIGHT}"/><path d="M20 52h90l20 4v6H80l-12 16H50l6-16H20z" fill="#3a3a36"/><rect x="96" y="44" width="30" height="6" fill="${CONC}"/><text x="80" y="96" font-size="8" text-anchor="middle" fill="${s.f.loaded ? YEL : RED}" ${M}>${s.f.loaded ? 'LOADED: 1 DART' : 'EMPTY'}</text>`,
  chart: () => `<rect width="160" height="110" fill="${PAPER}"/><rect width="160" height="14" fill="${LEAF}"/><text x="80" y="10" font-size="7.4" text-anchor="middle" fill="#fff" ${F}>HALVORSEN BIOTIC · PATIENT CHART</text>` + ['Name: Bramble', 'Species: Triceratops horridus', 'Weight: 6.2 t      Age: 9', 'Complaint: colic (ate a fence post)', 'Sedated 21:30. Recheck 23:00.', 'Patient ID on the back.'].map((t, i) => `<text x="10" y="${28 + i * 12}" font-size="6.8" fill="${INK}" ${M}>${t}</text>`).join(''),
  chartBack: () => `<rect width="160" height="110" fill="${PAPER}"/><rect x="20" y="16" width="120" height="44" rx="4" fill="none" stroke="${INK}" stroke-width="1.4"/><text x="80" y="32" font-size="7" text-anchor="middle" fill="${INK}" ${F}>PATIENT ID</text><text x="80" y="52" font-size="16" text-anchor="middle" fill="${INK}" ${M} font-weight="700">TR-0417</text><text x="80" y="82" font-size="6.4" text-anchor="middle" fill="${INK}" ${M}>Drug safe opens to the</text><text x="80" y="92" font-size="6.4" text-anchor="middle" fill="${INK}" ${M}>patient ID digits.</text>`,
  darts: () => `<rect width="160" height="110" fill="${NIGHT}"/>` + rep(3, i => `<path d="M${50 + i * 26} 86V36" stroke="${YEL}" stroke-width="6"/><path d="M${44 + i * 26} 36h12l-6-14z" fill="${RED}"/><path d="M${50 + i * 26} 86l-6 8h12z" fill="${CONC}"/>`),
  notes: () => `<rect width="160" height="110" fill="${PAPER}"/><text x="10" y="14" font-size="8" fill="${RED}" ${F}>KEEPER’S NOTES · UTAHRAPTOR PACK</text>` + ['Five of them. Smart. Patient.', 'They come running for the feed', 'hopper, every time, like dogs.', 'One dart drops one raptor.', 'Never more than one in the rifle.', 'NEVER walk the service road', 'unless they are fed AND penned.'].map((t, i) => `<text x="10" y="${28 + i * 11}" font-size="6.8" fill="${INK}" ${M}>${t}</text>`).join(''),
  pack: s => `<rect width="160" height="110" fill="${JUNGLE}"/>` + rain() + (s.f.fence ? `<path d="M0 60h160" stroke="${YEL}" stroke-width="2"/>` + rep(8, i => `<path d="M${i * 22 + 6} 40v40" stroke="${CONC}" stroke-width="2"/>`) + raptor(50, 70, .7, '#5a4630') + raptor(110, 74, .7, '#5a4630') : s.f.fed ? raptor(120, 70, .6) + raptor(140, 74, .5) : raptor(40, 66, .9) + raptor(90, 74, 1) + raptor(130, 62, .7)) + ferns(),
  hopper: s => `<rect width="160" height="110" fill="${JUNGLE}"/>` + rain() + `<rect x="50" y="14" width="60" height="50" fill="${CONC}"/><path d="M50 64l20 20h20l20-20z" fill="${DCONC}"/><rect x="72" y="84" width="16" height="8" fill="${s.f.fed ? RED : DCONC}"/><text x="80" y="42" font-size="8" text-anchor="middle" fill="${INK}" ${F}>FEED · PEN 3</text><rect x="116" y="30" width="16" height="20" fill="${INK}"/><circle cx="124" cy="40" r="4" fill="${s.f.fed ? '#333' : RED}"/>` + ferns(),
  shed: s => `<rect width="160" height="110" fill="${JUNGLE}"/>` + rain(20) + `<path d="M30 40l50-24 50 24v60H30z" fill="${DCONC}"/><rect x="62" y="56" width="36" height="44" fill="${s.f.power ? YEL : INK}" opacity="${s.f.power ? .8 : 1}"/><path d="M80 62l-8 16h8l-4 14 12-20h-8z" fill="${s.f.power ? INK : YEL}"/><text x="80" y="38" font-size="7" text-anchor="middle" fill="${YEL}" ${F}>FENCE POWER</text>`,
  dock: s => `<rect width="160" height="110" fill="${NIGHT}"/>` + rain() + `<rect y="70" width="160" height="40" fill="#1a2a3a"/><path d="M0 70h90v8H0z" fill="${MUD}"/><path d="M100 66l40-4 10 10-46 4z" fill="${PAPER}"/><rect x="112" y="54" width="18" height="10" fill="${PAPER}"/><circle cx="140" cy="58" r="2" fill="${YEL}"/>` + (s.f.straggler && !s.f.down ? raptor(50, 56, .8) + (s.f.spotted ? '' : rep(8, i => `<path d="M${2 + i * 11} 82c2-24 8-36 20-46-5 12-7 30-5 46z" fill="${i % 2 ? LEAF : DLEAF}"/>`) + `<circle cx="69" cy="48" r="1.5" fill="${YEL}"/>`) : s.f.down ? `<path d="M30 66c10-6 30-6 40 0" stroke="${RAPTOR}" stroke-width="8" stroke-linecap="round"/>` : ''),
  cover: () => `<rect width="160" height="110" fill="${NIGHT}"/>` + rain(40) + `<path d="M0 90c30-10 60-4 80-12s50-10 80-2v34H0z" fill="${DLEAF}"/><path d="M40 20h80v10H40z" fill="${YEL}"/><text x="80" y="28" font-size="7" text-anchor="middle" fill="${INK}" ${F}>VERDANCE ISLAND</text><path d="M44 30v50M116 30v50" stroke="${CONC}" stroke-width="5"/>` + raptor(82, 66, .9) + ferns(),
  out: () => `<rect width="160" height="110" fill="#2a3a4a"/><circle cx="130" cy="24" r="10" fill="#f2e6c0" opacity=".8"/><rect y="66" width="160" height="44" fill="#1a2a3a"/><path d="M40 62l50-4 12 10-56 4z" fill="${PAPER}"/><rect x="56" y="50" width="22" height="10" fill="${PAPER}"/><path d="M110 66c10-20 30-24 50-20v20z" fill="${DLEAF}"/>`
};

/* ---------- story-only sounds ---------- */
SFX.thunder = () => { noise(0, 2.6, .35, 160, .6, 'lowpass', 60); tone(40, 0, 2, 'sine', .05, 30); };
SFX.hoot = () => [0, .35].forEach(t => tone(520, t, .25, 'triangle', .05, 380));
SFX.screech = () => { tone(1500, 0, .5, 'sawtooth', .04, 2400); noise(0, .4, .15, 2600, 2); };
SFX.crank = () => { for (let i = 0; i < 6; i++) { noise(i * .18, .06, .18, 900, 3); tone(160, i * .18, .06, 'square', .03); } };
SFX.dart = () => { noise(0, .08, .3, 2400, 1.5); tone(900, .05, .2, 'sine', .04, 500); };
SFX.hum = () => tone(60, 0, 1.6, 'sawtooth', .05, 120);
SFX.horn = () => tone(110, 0, 1.6, 'sawtooth', .06);

CardEscape.run({
  id: 'storm-season',
  saveVersion: 2,
  title: 'Storm Season',
  tagline: 'An escape room played with cards',
  logo: '<svg viewBox="0 0 64 56" aria-hidden="true"><path d="M6 36c8-6 20-8 30-4l8-6c4-2 10 0 12 4l-6 4h-6l-6 8c-2 6-8 8-14 8l-4 6H14l4-8c-6-2-10-6-12-12z" fill="#f2c230"/><path d="M6 36l-6 2 6 2z" fill="#f2c230"/></svg>',
  mistakeWord: 'scares',
  mistakeNoun: 'near misses',
  ratingName: 'eggs',
  par: { mistakes: 2, hints: 3, minutes: 20 },
  noEffect: (a, b) => `You try the ${a.t.toLowerCase()} on the ${b.t.toLowerCase()}. Outside, the rain roars on.`,

  // Background sound: layers chosen from the game state (see engine.js, "ambience").
  ambienceVolume: 1.5,
  ambience: s => s.done ? [
    { id: 'sea', type: 'noise', color: 'brown', freq: 380, gain: .07, swell: { rate: .1, depth: .6 } },
    { id: 'drizzle', type: 'noise', color: 'pink', filter: 'highpass', freq: 3000, gain: .01 }
  ] : [
    { id: 'rain', type: 'noise', color: 'pink', filter: 'bandpass', freq: 2200, q: .4, gain: s.sc === 'A' ? .025 : .05, swell: { rate: .07, depth: .4 } },
    { id: 'wind', type: 'noise', color: 'brown', freq: 300, gain: .05, swell: { rate: .05, depth: .7 } },
    { id: 'thunder', type: 'events', every: [12, 25], play: (tone, noise) => { noise(0, 3, .08, 140, .6, 'lowpass', 50); tone(38, 0, 2, 'sine', .015, 30); } },
    !s.f.fence && { id: 'pack', type: 'events', every: s.sc === 'B' ? [4, 9] : [9, 18], play: tone => { const f = 440 + Math.random() * 200; tone(f, 0, .22, 'triangle', .012, f * .7); tone(f, .3, .22, 'triangle', .01, f * .7); } },
    s.sc === 'A' && { id: 'bramble', type: 'drone', notes: [41.2], wave: 'sine', freq: 200, gain: .03, swell: { rate: .15, depth: .9 } },
    s.f.power && { id: 'fence', type: 'drone', notes: [60, 120], wave: 'sawtooth', freq: 400, gain: .006 }
  ],

  start: { scene: 'A', dealt: [2, 3, 4, 5], say: 'Thunder, and the lights die. The door locks fail closed. Somewhere out in the rain, something hoots twice and is answered.' },

  scenes: {
    A: { name: 'Vet station', cards: [2, 3, 4, 5], desc: 'A concrete treatment bay: a sleeping Triceratops, a drug safe, a workbench, and a door with no power.' },
    B: { name: 'Service road', cards: [10, 11, 12, 13], desc: 'Rain, ferns, the feed hopper, the fence-power shed, and the dock road. And the pack.', open: s => s.f.door }
  },

  cards: {
    2: { k: 'loc', t: 'Station door', art: A.door, d: s => s.f.door ? 'Cranked open onto the rain.' : 'A heavy powered door, dead with the rest of the island. There is a socket for a manual crank.', chip: s => s.f.door ? ['ok', 'Open'] : ['', 'Shut'] },
    3: { k: 'loc', t: 'Bramble', art: A.bramble, d: 'A six-tonne Triceratops, sedated and snoring, with colic. Her chart hangs on the wall.', chip: s => s.f.chart && ['ok', 'Chart taken'] },
    4: { k: 'loc', t: 'Drug safe', art: A.safe, d: s => s.f.safe ? (s.f.darts ? 'Open and empty.' : 'Open. Three sedative darts.') : 'Locked. A sticker reads: CODE = PATIENT ID DIGITS.', chip: s => s.f.safe ? ['ok', 'Open'] : ['', 'Locked'] },
    5: { k: 'loc', t: 'Workbench', art: A.bench, d: s => s.f.bench ? 'Cleared.' : 'A dart rifle, a crank handle, and a page of notes.', chip: s => s.f.bench && ['ok', 'Taken'] },
    6: { k: 'item', t: 'Crank handle', art: A.crank, d: 'For opening powered doors by hand when the power is out.' },
    7: { k: 'clue', t: 'Bramble’s chart', art: A.chart, d: 'Bramble’s patient chart.', back: { art: A.chartBack, d: 'The back of the chart.' } },
    8: { k: 'item', t: 'Dart rifle', art: A.rifle, d: s => s.f.loaded ? 'Loaded with one sedative dart.' : 'A sedative dart rifle. Empty.' },
    9: { k: 'item', t: 'Sedative darts', art: A.darts, d: 'Sized for something big.' },
    15: { k: 'clue', t: 'Keeper’s notes', art: A.notes, d: 'The raptor keeper’s notes, pinned above the bench.' },
    10: { k: 'loc', t: 'The pack', art: A.pack, d: s => s.f.fence ? 'Shut in the feed pen behind a humming fence. Four of them. Four?' : s.f.fed ? 'In the feed pen, tearing at the meat. The gate is open and the fence is dead.' : 'Five Utahraptors in the ferns by the road, heads up, listening. Between you and everything.', chip: s => s.f.fence ? ['ok', 'Penned'] : s.f.fed ? ['', 'Feeding'] : ['', 'Hunting'] },
    11: { k: 'loc', t: 'Feed hopper', art: A.hopper, d: s => s.f.fed ? 'Empty. The pack is in pen 3.' : 'The pen 3 feed hopper. A manual release lever, painted red.', chip: s => s.f.fed && ['ok', 'Released'] },
    12: { k: 'loc', t: 'Power shed', art: A.shed, d: s => s.f.power ? 'The fences are live.' : 'The backup generator for the paddock fences. The cables inside have been shaken loose.', chip: s => s.f.power ? ['ok', 'Live'] : ['', 'Dead'] },
    13: { k: 'loc', t: 'Dock road', art: A.dock, d: s => s.f.down ? 'The straggler is asleep in the mud. The boat’s lights are on.' : s.f.straggler ? (s.f.spotted ? 'The fifth raptor, crouched by the dock road, between you and the boat.' : 'Somewhere in the ferns by the dock road, the fifth raptor is hooting softly. You can’t see it. Yet.') : 'The road to the dock. The last boat, lights on, engine running.', chip: s => s.f.down ? ['ok', 'Clear'] : s.f.straggler ? ['', 'Blocked'] : null }
  },

  panels: {
    3: s => !s.f.chart && { type: 'button', label: 'Take the chart', run: g => { g.f.chart = 1; g.deal([7]); g.say('Bramble snores like a lorry. Her chart says something about a fence post.'); } },
    5: s => !s.f.bench && { type: 'button', label: 'Take everything', run: g => { g.f.bench = 1; g.deal([6, 8, 15]); g.say('A crank handle, an empty dart rifle, and the raptor keeper’s notes.'); } },
    4: s => s.f.safe ? !s.f.darts && { type: 'button', label: 'Take the darts', run: g => { g.f.darts = 1; g.deal([9]); g.say('Three darts. The keeper’s notes say one at a time.'); } } : { type: 'code', chars: 'digits', answer: '0417', prompt: 'Patient ID digits.', fail: 'The safe beeps loudly. Outside, the hooting stops, listening.', ok: g => { g.sfx('click'); g.f.safe = 1; g.say('The safe clicks open.'); } },
    11: s => !s.f.fed && { type: 'button', label: 'Pull the release', run: g => { g.sfx('hoot'); g.f.fed = 1; g.say('Meat thunders down into pen 3. Five heads turn at once, and the pack streams past you into the pen, close enough to smell.'); } },
    12: s => s.f.fed ? { type: 'pipes', done: !!s.f.power, okSound: 'hum', base: [5, 6, 9, 6, 9, 3, 9, 12, 10], start: [2, 1, 3, 1, 2, 1, 3, 2, 1], inlet: [6, 8], outlet: [2, 1], prompt: 'Reconnect the cables from the generator (bottom left) to the fence line (top right).', donePrompt: 'The fences hum.', ok: g => { g.f.power = 1; g.f.fence = 1; g.f.straggler = 1; g.say('The generator catches and the pen 3 gate slams shut. Four raptors inside. Four. Down on the dock road, something hoots.'); } } : { type: 'button', label: 'Run to the shed', run: g => { g.sfx('screech'); g.miss('Five heads come up out of the ferns. You are back inside the station door before you know you moved.'); } },
    13: s => s.f.straggler && !s.f.spotted && !s.f.down ? { type: 'search', prompt: 'Find the fifth raptor before it finds you.', spots: [{ x: 69, y: 48, r: 9, sfx: 'hoot' }], tries: 3, nothing: 'Just ferns, dripping.', fail: 'A frond moves behind you. You spin round: nothing. Your heart takes a while to slow down.', ok: g => { g.f.spotted = 1; g.say('There: one yellow eye in the ferns, not blinking. The fifth raptor, crouched and watching the boat.'); } } : !s.done && { type: 'button', label: s.f.down ? 'Run for the boat' : 'Go down to the dock', run: g => {
      if (!g.f.fence) { g.sfx('screech'); return g.miss('The pack is still loose. You get ten steps before the hooting starts behind you, and you run back.'); }
      if (!g.f.down) { g.sfx('screech'); return g.miss('The fifth raptor rises out of the mud and you scramble back. It needs to sleep first.'); }
      g.sfx('horn'); g.win();
    } }
  },

  uses: {
    '6>2': g => { g.sfx('crank'); g.f.door = 1; g.drop(6); g.scene('B'); g.deal([10, 11, 12, 13], false); g.say('Forty turns of the crank and the door grinds open on the storm. The service road. And, in the ferns, the pack.'); },
    '9>8': g => { g.sfx('click'); g.f.loaded = 1; g.drop(9); g.say('One dart in the chamber. The other two in your pocket for luck.'); },
    '8>10': g => { if (!g.f.loaded) { g.sfx('nope'); return g.say('The rifle is empty.'); } g.sfx('screech'); g.miss('You raise the rifle and do the sum: one dart, five raptors. All five heads turn toward you. You back inside without firing.'); },
    '8>13': g => {
      if (!g.f.straggler) { g.sfx('nope'); return g.say('There is nothing on the dock road to shoot. Yet.'); }
      if (!g.f.loaded) { g.sfx('nope'); return g.say('The rifle is empty.'); }
      if (!g.f.spotted) { g.sfx('nope'); return g.say('You can hear it, but you can’t see it. Find it first.'); }
      g.sfx('dart'); g.f.down = 1; g.f.loaded = 0; g.drop(8); g.say('Thwip. The straggler spins, takes two steps toward you, and folds into the mud, asleep.');
    }
  },

  hints: {
    5: ['Take what is on the workbench.'],
    3: ['Take Bramble’s chart and turn it over.'],
    4: ['The safe opens to the patient ID. It is on the back of Bramble’s chart.', 'TR-0417: the code is 0417.'],
    2: ['Use the crank handle on the station door.'],
    11: ['The keeper’s notes say the pack comes running for the feed hopper.', 'Pull the hopper release.'],
    12: ['Only go to the shed once the pack is feeding. Then reconnect the cables from bottom left to top right.'],
    13: ['Once the fence is live, search the dock road for the fifth raptor: look for an eye in the ferns.', 'Load the dart rifle with the darts. Save the dart for the one raptor on its own.', 'Shoot the straggler on the dock road, then run for the boat.']
  },
  solved: { 5: s => s.f.bench, 3: s => s.f.chart, 4: s => s.f.darts, 2: s => s.f.door, 11: s => s.f.fed, 12: s => s.f.power, 13: s => s.done },

  intro: {
    art: A.cover,
    title: 'Storm Season',
    text: 'Verdance Island, a preserve of cloned dinosaurs, two days before it opens to the public. You are the night vet, keeping an eye on a Triceratops with a stomach ache, when the storm hits and every light on the island goes out. The last boat to the mainland leaves the dock at midnight. The fences are dead. And out in the rain, the Utahraptors are talking to each other.',
    how: [
      ['M3 5h9v14H3zM12 9l6-3 3 12-6 3z', 'Tap a card to look closer. Some cards can be turned over.'],
      ['M4 12h12M12 6l6 6-6 6', 'Drag a card from your hand onto another card to use them together.'],
      ['M12 3a5 5 0 0 1 5 5c0 4-5 5-5 9 0-4-5-5-5-9a5 5 0 0 1 5-5z', 'Wrong moves are near misses. Each hint adds one to your count.']
    ],
    button: 'Grab a torch'
  },
  end: {
    no: 16, title: 'Last boat', art: A.out,
    text: 'You sprint the length of the dock and jump the gap as the boat pulls away. Behind you, Verdance Island disappears into the rain, its fences humming, its pack penned, one raptor snoring in the mud. Somewhere back there, Bramble wakes up, feeling much better, and wonders where everyone has gone.'
  }
});
