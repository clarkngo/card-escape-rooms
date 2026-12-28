/*
  Cold Orbit: a space-station story for the Card Escape engine.
  You wake from a sleep shift on Anselm Ring, a small research station, to alarms. A debris strike
  has holed the hab ring, the crew is gone, and the station's orbit is decaying. Patch the leak,
  get through the bulkhead, power the last escape pod and launch it. Everything here is original.
*/
const { rep } = CardEscape.h;
const { tone, noise, SFX } = CardEscape.audio;

const VOID = '#05080f', HULL = '#c9d2de', DHULL = '#7e8a9c', PANEL = '#1a2232', AMBER = '#f0a020', RED = '#e0383c', CYAN = '#4fd8f0', GREEN = '#5fd08a', INK = '#16202e', PAPER = '#e9eef4';
const F = 'font-family="Exo 2, Arial, sans-serif"';
const M = 'font-family="Share Tech Mono, Courier New, monospace"';
const wall = () => `<rect width="160" height="110" fill="${PANEL}"/>` + rep(4, r => rep(5, c => `<rect x="${c * 32 + 2}" y="${r * 27 + 2}" width="28" height="23" rx="2" fill="#222c3e"/>`)) + rep(10, i => `<circle cx="${4 + i * 17}" cy="108" r="1" fill="${DHULL}"/>`);
const lamp = (x, y, c, on = true) => `<circle cx="${x}" cy="${y}" r="3" fill="${on ? c : '#333'}"/>` + (on ? `<circle cx="${x}" cy="${y}" r="8" fill="${c}" opacity=".18"/>` : '');
const STARS = [[38, 26], [122, 34], [58, 74]], BEACON = [82, 52];
const space = () => `<rect width="160" height="110" fill="${VOID}"/>` + rep(26, i => `<circle cx="${(i * 47) % 158 + 1}" cy="${(i * 29) % 106 + 2}" r=".7" fill="#fff" opacity=".5"/>`) + STARS.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2.2" fill="#fff"/><path d="M${x - 5} ${y}h10M${x} ${y - 5}v10" stroke="#fff" stroke-width=".5" opacity=".6"/>`).join('') + `<circle cx="${BEACON[0]}" cy="${BEACON[1]}" r="1.8" fill="${RED}"/><circle cx="${BEACON[0]}" cy="${BEACON[1]}" r="5" fill="${RED}" opacity=".3"/>`;
const grid = () => rep(6, i => `<path d="M${20 + i * 24} 10v90M20 ${10 + i * 18}h120" stroke="${CYAN}" stroke-width=".7" opacity=".8"/>`) + rep(5, i => `<text x="${32 + i * 24}" y="8" font-size="5.5" text-anchor="middle" fill="${CYAN}" ${M}>${25 + i}</text><text x="14" y="${21 + i * 18}" font-size="5.5" text-anchor="middle" fill="${CYAN}" ${M}>${39 + i}</text>`) + STARS.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="5" fill="none" stroke="${AMBER}" stroke-width="1.2"/>`).join('') + `<rect x="18" y="0" width="124" height="102" fill="${CYAN}" opacity=".06"/>`;

/* the power junction's breaker board: 16 breakers, three tripped when the fuse blew */
const TRIP = [[0, 2], [2, 0], [3, 3]];
const breakers = s => {
  const fixed = (s.sr && s.sr[11]) || [];
  return rep(4, r => rep(4, c => {
    const x = 30 + c * 28, y = 22 + r * 18, t = TRIP.findIndex(([tr, tc]) => tr === r && tc === c), down = t >= 0 && !s.f.power && !fixed.includes(t);
    return `<rect x="${x}" y="${y}" width="16" height="14" rx="1.5" fill="#2a3448" stroke="${DHULL}" stroke-width=".6"/><rect x="${x + 5}" y="${y + (down ? 7 : 2)}" width="6" height="5" fill="${HULL}"/>` + lamp(x + 21, y + 7, down ? RED : GREEN).replace(/r="8"/, 'r="4"').replace(/r="3"/, 'r="1.8"');
  }));
};

const A = {
  bulkhead: s => wall() + `<rect x="34" y="8" width="92" height="94" rx="10" fill="${DHULL}"/><rect x="42" y="16" width="76" height="78" rx="6" fill="${s.f.door ? VOID : '#5e6a7c'}"/>` + (s.f.door ? `<path d="M42 55h76" stroke="${DHULL}" stroke-width="1"/>` + lamp(80, 30, GREEN) : `<path d="M42 55h76" stroke="${INK}" stroke-width="2"/>` + rep(6, i => `<path d="M${48 + i * 12} 20l10 10" stroke="${AMBER}" stroke-width="3" opacity=".7"/>`) + `<rect x="64" y="64" width="32" height="20" rx="2" fill="${INK}"/><text x="80" y="76" font-size="6" text-anchor="middle" fill="${s.f.patch ? CYAN : RED}" ${M}>${s.f.patch ? 'GRID REF?' : 'ΔP LOCK'}</text>`) + lamp(26, 20, s.f.door ? GREEN : RED),
  lockers: s => wall() + rep(4, i => `<rect x="${14 + i * 34}" y="10" width="30" height="90" rx="2" fill="${i === 1 && s.f.locker ? INK : '#3a4658'}"/><path d="M${18 + i * 34} 20h22M${18 + i * 34} 24h22" stroke="${DHULL}" stroke-width="1"/><text x="${29 + i * 34}" y="96" font-size="5" text-anchor="middle" fill="${HULL}" ${M}>${['OKOYE', 'YOU', 'LINDQVIST', 'ARAUJO'][i]}</text>`),
  viewport: s => space() + `<path d="M6 96c40-18 108-18 148 0v8H6z" fill="#2a5a8a" opacity=".9"/><path d="M6 96c40-18 108-18 148 0" stroke="#8ac8f0" stroke-width="1.4" fill="none"/><path d="M0 0h160v110H0zM20 4h120a16 16 0 0 1 16 16v70a16 16 0 0 1-16 16H20A16 16 0 0 1 4 90V20A16 16 0 0 1 20 4z" fill-rule="evenodd" fill="${DHULL}"/>`,
  gauge: s => wall() + `<circle cx="80" cy="50" r="32" fill="${INK}" stroke="${DHULL}" stroke-width="4"/><path d="M58 66a26 26 0 0 1 44 0" stroke="#333" stroke-width="5" fill="none"/><path d="M58 66a26 26 0 0 1 14-24" stroke="${RED}" stroke-width="5" fill="none"/><path d="M86 34a26 26 0 0 1 16 32" stroke="${GREEN}" stroke-width="5" fill="none"/>` + `<path d="M80 52L${s.f.patch ? 98 : 62} ${s.f.patch ? 40 : 58}" stroke="${HULL}" stroke-width="2.4"/><circle cx="80" cy="52" r="3" fill="${HULL}"/><text x="80" y="76" font-size="6.4" text-anchor="middle" fill="${HULL}" ${M}>${s.f.patch ? '101 kPa' : '61 kPa ▼'}</text>` + (s.f.patch ? `<path d="M128 74l10 10" stroke="#ddd" stroke-width="7" stroke-linecap="round"/>` : `<circle cx="134" cy="80" r="3" fill="${VOID}"/>` + rep(4, i => `<path d="M134 80l${-8 - i * 3} ${-6 + i * 4}" stroke="#bfe" stroke-width=".8" opacity=".6"/>`)),
  sealant: () => `<rect width="160" height="110" fill="${PANEL}"/><rect x="34" y="40" width="70" height="26" rx="6" fill="${AMBER}"/><path d="M104 48h30l6 5-6 5h-30z" fill="${DHULL}"/><path d="M52 66l-6 28h14l4-28z" fill="#3a4658"/><text x="69" y="57" font-size="7" text-anchor="middle" fill="${INK}" ${M}>SEAL-FAST</text>`,
  manual: () => `<rect width="160" height="110" fill="${PAPER}"/><rect width="160" height="16" fill="${RED}"/><text x="80" y="11" font-size="7.4" text-anchor="middle" fill="#fff" ${F} font-weight="700">HAB RING · BREACH PROCEDURE</text>` + ['1. Seal the breach. Wait for 100 kPa.', '2. Bulkheads stay locked while the', '   pressure is unequal.', '3. Station-wide override: the grid ref', '   of the nav relay beacon (col, row).', '   Lay the nav grid over a viewport.', '4. Go to the pod bay. Checks overleaf.'].map((t, i) => `<text x="10" y="${30 + i * 11}" font-size="6.6" fill="${INK}" ${M}>${t}</text>`).join(''),
  manualBack: () => `<rect width="160" height="110" fill="${PAPER}"/><rect width="160" height="16" fill="${INK}"/><text x="80" y="11" font-size="7.4" text-anchor="middle" fill="${AMBER}" ${F} font-weight="700">ESCAPE POD · LAUNCH CHECKS</text>` + ['The checks may be done in any order', 'that obeys these rules:', '', '• Ignite only after the clamps', '  are released.', '• Never release clamps while the', '  hatch is open.', '• The hatch has no power until', '  pod power is on.'].map((t, i) => `<text x="10" y="${28 + i * 9.4}" font-size="6.4" fill="${INK}" ${M}>${t}</text>`).join(''),
  navgrid: () => `<rect width="160" height="110" fill="#0b1626"/>` + grid() + `<text x="150" y="106" font-size="5" text-anchor="end" fill="${CYAN}" ${M}>NAV GRID · TRANSPARENT</text>`,
  pod: s => wall() + `<path d="M40 100V44c0-30 80-30 80 0v56z" fill="${HULL}"/><circle cx="80" cy="52" r="16" fill="${s.f.power ? '#1e3a54' : INK}" stroke="${DHULL}" stroke-width="3"/>` + lamp(52, 86, s.f.power ? GREEN : RED) + lamp(108, 86, s.f.power ? GREEN : RED, s.f.power) + rep(3, i => `<rect x="${30 + i * 46}" y="98" width="8" height="8" fill="${AMBER}"/>`) + (s.done ? `<rect width="160" height="110" fill="${VOID}" opacity=".6"/>` : ''),
  junction: s => wall() + `<rect x="20" y="16" width="120" height="78" rx="4" fill="${INK}"/>` + (s.f.fuse ? breakers(s) : '') + `<text x="80" y="102" font-size="6" text-anchor="middle" fill="${HULL}" ${M}>${s.f.power ? 'POD BAY: POWERED' : s.f.fuse ? 'RESET TRIPPED BREAKERS' : 'FUSE MISSING'}</text>` + (s.f.fuse ? '' : `<rect x="72" y="44" width="16" height="22" fill="${VOID}" stroke="${RED}"/>`),
  crew: s => `<rect width="160" height="110" fill="${PANEL}"/><path d="M20 94c20-18 70-26 120-8v14H20z" fill="#2a3446"/><path d="M46 82c8-16 40-20 60-10l10 14H40z" fill="${HULL}"/><circle cx="48" cy="72" r="13" fill="#dfe6ee" stroke="${DHULL}" stroke-width="2"/><circle cx="48" cy="72" r="9" fill="#1e3a54" opacity=".8"/><text x="96" y="82" font-size="5.5" fill="${INK}" ${M}>ARAUJO</text>` + (s.f.card ? '' : `<rect x="104" y="86" width="16" height="10" rx="1" fill="${CYAN}"/>`),
  cabinet: s => wall() + `<rect x="44" y="14" width="72" height="84" rx="3" fill="#3a4658" stroke="${DHULL}" stroke-width="2"/>` + (s.f.cab ? `<rect x="50" y="20" width="60" height="72" fill="${INK}"/>` + (s.f.took ? '' : `<rect x="74" y="44" width="12" height="22" rx="2" fill="${AMBER}"/>`) : `<rect x="96" y="50" width="12" height="18" rx="2" fill="${INK}"/>` + lamp(102, 46, RED)) + `<text x="80" y="10" font-size="5.5" text-anchor="middle" fill="${HULL}" ${M}>SPARES · CREW ID</text>`,
  keycard: () => `<rect width="160" height="110" fill="${PANEL}"/><rect x="40" y="24" width="80" height="54" rx="6" fill="${CYAN}"/><rect x="48" y="34" width="22" height="26" fill="${INK}"/><text x="76" y="44" font-size="7" fill="${INK}" ${M}>ARAUJO, R.</text><text x="76" y="54" font-size="6" fill="${INK}" ${M}>CHIEF ENG.</text><rect x="40" y="66" width="80" height="6" fill="${INK}"/>`,
  fuse: () => `<rect width="160" height="110" fill="${PANEL}"/><rect x="66" y="22" width="28" height="66" rx="5" fill="${AMBER}"/><rect x="70" y="14" width="20" height="10" fill="${DHULL}"/><rect x="70" y="86" width="20" height="10" fill="${DHULL}"/><text x="80" y="58" font-size="7" text-anchor="middle" fill="${INK}" ${M}>400A</text>`,
  cover: () => space() + `<circle cx="80" cy="60" r="34" fill="none" stroke="${HULL}" stroke-width="8"/><path d="M80 26v68M46 60h68" stroke="${DHULL}" stroke-width="3"/><circle cx="80" cy="60" r="8" fill="${DHULL}"/><path d="M106 38l8-6" stroke="${RED}" stroke-width="3"/>` + rep(5, i => `<circle cx="${112 + i * 5}" cy="${34 - i * 3}" r="1" fill="${HULL}"/>`),
  out: () => `<rect width="160" height="110" fill="${VOID}"/><path d="M0 110c30-40 130-40 160 0z" fill="#2a5a8a"/><path d="M0 110c30-40 130-40 160 0" stroke="#8ac8f0" stroke-width="2" fill="none"/><path d="M70 50c0-10 20-10 20 0v14H70z" fill="${HULL}"/><path d="M80 64l-4 14h8z" fill="${AMBER}"/><circle cx="130" cy="22" r="6" fill="${HULL}" opacity=".4"/>`
};

/* ---------- story-only sounds ---------- */
SFX.hiss = () => noise(0, 1.2, .18, 6000, .5, 'highpass', 3000);
SFX.klaxon = () => [0, .5].forEach(t => tone(520, t, .4, 'square', .05, 380));
SFX.seal = () => { noise(0, .6, .2, 900, .8, 'lowpass', 300); tone(140, 0, .5, 'sine', .06, 90); };
SFX.hatch = () => { tone(90, 0, .8, 'sawtooth', .04, 60); noise(0, .5, .2, 500, .8); };
SFX.launch = () => { noise(0, 3, .35, 200, .6, 'lowpass', 1600); tone(45, 0, 3, 'sawtooth', .06, 90); };

CardEscape.run({
  id: 'cold-orbit',
  saveVersion: 2,
  title: 'Cold Orbit',
  tagline: 'An escape room played with cards',
  logo: '<svg viewBox="0 0 64 56" aria-hidden="true"><circle cx="32" cy="28" r="20" fill="none" stroke="#c9d2de" stroke-width="5"/><path d="M32 8v40M12 28h40" stroke="#7e8a9c" stroke-width="2"/><circle cx="50" cy="12" r="4" fill="#e0383c"/></svg>',
  mistakeWord: 'alarms',
  mistakeNoun: 'alarms tripped',
  ratingName: 'stars',
  par: { mistakes: 2, hints: 3, minutes: 20 },
  noEffect: (a, b) => `You try the ${a.t.toLowerCase()} on the ${b.t.toLowerCase()}. The station hums, unimpressed.`,

  // Background sound: layers chosen from the game state (see engine.js, "ambience").
  ambienceVolume: 1.6,
  ambience: s => s.done ? [
    { id: 'quiet', type: 'drone', notes: [110, 165, 220], wave: 'sine', freq: 900, gain: .012, swell: { rate: .05, depth: .5 } }
  ] : [
    { id: 'hum', type: 'noise', color: 'brown', freq: 220, gain: .08 },
    { id: 'life', type: 'drone', notes: [55, 82.4], wave: 'triangle', freq: 300, gain: .02, swell: { rate: .08, depth: .3 } },
    !s.f.patch && { id: 'leak', type: 'noise', color: 'white', filter: 'highpass', freq: 4000, gain: .012, swell: { rate: .3, depth: .5 } },
    !s.f.patch && { id: 'alarm', type: 'events', every: [4, 7], play: tone => { tone(520, 0, .35, 'square', .012, 400); tone(520, .5, .35, 'square', .012, 400); } },
    { id: 'creaks', type: 'events', every: [5, 12], play: (tone, noise) => { tone(70 + Math.random() * 40, 0, 1.2, 'sawtooth', .01, 50); noise(0, .3, .03, 600, 1); } },
    s.sc === 'B' && { id: 'reactor', type: 'drone', notes: [36.7, 73.4], wave: 'sawtooth', freq: 220, gain: s.f.power ? .03 : .015, swell: { rate: .12, depth: .4 } },
    s.sc === 'B' && { id: 'beeps', type: 'events', every: [2, 5], play: tone => tone(1400 + Math.random() * 600, 0, .06, 'sine', .01) }
  ],

  start: { scene: 'A', dealt: [2, 3, 4, 5], say: 'Alarms. Your ears pop. Somewhere in the hab ring, air is whistling out into space.' },

  scenes: {
    A: { name: 'Hab ring', cards: [2, 3, 4, 5], desc: 'Bunks, lockers, a viewport full of stars, and a pressure needle falling.' },
    B: { name: 'Pod bay', cards: [10, 11, 12, 13], desc: 'One escape pod left, a dead power junction, a spares cabinet, and someone who didn’t make it.', open: s => s.f.door }
  },

  cards: {
    2: { k: 'loc', t: 'Bulkhead', art: A.bulkhead, d: s => s.f.door ? 'Open onto the pod bay.' : s.f.patch ? 'The pressure lock has cleared. The panel asks for a station override: GRID REF?' : 'Locked by the pressure difference. It will not open while the hab ring is leaking.', chip: s => s.f.door ? ['ok', 'Open'] : ['', 'Locked'] },
    3: { k: 'loc', t: 'Crew lockers', art: A.lockers, d: s => s.f.locker ? 'Your locker hangs open.' : 'Four crew lockers. Okoye, Lindqvist and Araujo were in the pod bay when the alarms began. The second locker is yours.', chip: s => s.f.locker && ['ok', 'Searched'] },
    4: { k: 'loc', t: 'Viewport', art: A.viewport, d: 'The planet below, too close. Three bright stars, and a red light blinking among them: the nav relay beacon.' },
    5: { k: 'loc', t: 'Pressure gauge', art: A.gauge, d: s => s.f.patch ? 'Back to 101 kPa. The patch holds.' : 'The needle is sinking. Frost is forming round a small hole in the wall beside it.', chip: s => s.f.patch ? ['ok', 'Sealed'] : ['', 'Leaking'] },
    6: { k: 'item', t: 'Sealant gun', art: A.sealant, d: 'Fast-setting hull sealant. Every crew locker has one, by regulation.' },
    7: { k: 'clue', t: 'Breach card', art: A.manual, d: 'The laminated emergency card from your locker door.', back: { art: A.manualBack, d: 'The escape pod launch checks.' } },
    8: { k: 'item', t: 'Nav grid', art: A.navgrid, d: 'A clear plastic star grid, numbered by column and row, with three stars ringed in amber.',
      overlay: { on: 4, art: grid, pivot: [80, 55], start: { x: 24, y: -14, r: 90 }, prompt: 'Turn it the right way up, then line up the three amber rings with the three bright stars.', ok: g => { g.sfx('good'); g.f.grid = 1; g.say('The rings sit on the three stars. The red beacon blinks in column 27, row 41.'); } } },
    10: { k: 'loc', t: 'Escape pod', art: A.pod, d: s => s.f.power ? 'Powered. The launch panel is waiting for its checks.' : 'The last escape pod. Its panel is dark: no power reaches the pod bay.', chip: s => s.f.power ? ['ok', 'Powered'] : ['', 'Dark'] },
    11: { k: 'loc', t: 'Power junction', art: A.junction, d: s => s.f.power ? 'The reactor feeds the pod bay.' : s.f.fuse ? 'The fuse is in, but breakers tripped all over the board when it blew.' : 'The main fuse has blown out of its socket and drifted off somewhere.', chip: s => s.f.power ? ['ok', 'Live'] : ['', 'Dead'] },
    12: { k: 'loc', t: 'Araujo', art: A.crew, d: s => s.f.card ? 'Chief Engineer Araujo. You close the visor gently.' : 'Chief Engineer Araujo, in a suit that tore. Her ID card is still clipped to her belt.' },
    13: { k: 'loc', t: 'Spares cabinet', art: A.cabinet, d: s => s.f.cab ? s.f.took ? 'Empty shelves.' : 'Open. A 400-amp fuse sits in a clip.' : 'Locked. The reader wants a crew ID with engineering access.', chip: s => s.f.cab ? ['ok', 'Open'] : ['', 'Locked'] },
    14: { k: 'item', t: 'Araujo’s ID', art: A.keycard, d: 'Chief engineer’s access card.' },
    15: { k: 'item', t: 'Main fuse', art: A.fuse, d: 'A 400-amp fuse. Exactly what the junction is missing.' }
  },

  panels: {
    3: s => !s.f.locker && { type: 'button', label: 'Open your locker', run: g => { g.f.locker = 1; g.deal([6, 7, 8]); g.say('A sealant gun, the breach card from the door, and the nav grid you were using to log star sightings.'); } },
    2: s => s.f.door ? s.sc === 'A' && { type: 'goto', label: 'Go to the pod bay', scene: 'B' } : s.f.patch ? { type: 'code', chars: 'digits', answer: '2741', prompt: 'Station override: grid ref of the nav relay beacon, column then row.', fail: 'OVERRIDE REJECTED. A second alarm joins the first.', ok: g => { g.sfx('hatch'); g.f.door = 1; g.scene('B'); g.deal([10, 11, 12, 13], false); g.say('The bulkhead grinds open. The pod bay: one pod left, and the lights are out.'); } } : { type: 'button', label: 'Force the bulkhead', run: g => { g.sfx('nope'); g.say('It won’t budge. The pressure lock holds it shut while the hab ring is leaking.'); } },
    12: s => !s.f.card && { type: 'button', label: 'Take her ID card', run: g => { g.f.card = 1; g.deal([14]); g.say('Sorry, chief. You unclip her ID card.'); } },
    13: s => s.f.cab && !s.f.took && { type: 'button', label: 'Take the fuse', run: g => { g.f.took = 1; g.deal([15]); g.say('One 400-amp fuse. It looks right for the junction.'); } },
    11: s => s.f.fuse && !s.f.power && { type: 'search', prompt: 'Find the tripped breakers and reset them.', spots: TRIP.map(([r, c]) => ({ x: 38 + c * 28, y: 29 + r * 18, r: 9, sfx: 'click' })), nothing: 'That one is fine.', fail: 'You flick a good breaker off and on. Somewhere a fan stutters. Look for the red lamps.', ok: g => { g.sfx('good'); g.f.power = 1; g.say('Lights come up one by one across the pod bay. The pod’s panel glows.'); } },
    10: s => !s.done && (s.f.power ? { type: 'sequence', prompt: 'Run the launch checks in a safe order.', options: [{ id: 'ignite', label: 'Ignite' }, { id: 'clamps', label: 'Release clamps' }, { id: 'power', label: 'Pod power' }, { id: 'seal', label: 'Seal hatch' }], answer: ['power', 'seal', 'clamps', 'ignite'], fail: 'LAUNCH ABORT. The panel resets with a shriek of alarms.', ok: g => { g.sfx('launch'); g.win(); } } : { type: 'button', label: 'Try the launch panel', run: g => { g.sfx('nope'); g.say('Dead. No power is reaching the pod bay.'); } })
  },

  uses: {
    '6>5': g => { g.sfx('hiss'); g.f.patch = 1; g.drop(6); g.say('The sealant foams over the hole and sets hard. The needle climbs back to 101 kPa. The alarms stop.'); },
    '14>13': g => { g.sfx('click'); g.f.cab = 1; g.drop(14); g.say('ACCESS: ARAUJO, CHIEF ENG. The spares cabinet unlocks.'); },
    '15>11': g => { g.sfx('seal'); g.f.fuse = 1; g.drop(15); g.say('The fuse clicks home. Nothing happens: some of the breakers tripped when it blew.'); },
    '6>4': g => { g.sfx('nope'); g.say('The viewport is fine. The leak is somewhere else.'); }
  },

  hints: {
    3: ['Open your locker.'],
    5: ['There is a hole by the gauge. You have something that seals holes.', 'Use the sealant gun on the pressure gauge.'],
    2: ['Read the breach card: the override is the grid ref of the nav relay beacon.', 'Lay the nav grid over the viewport and line up the amber rings with the bright stars.', 'Column 27, row 41. The code is 2741.'],
    12: ['Araujo’s ID card might open something.'],
    13: ['Use Araujo’s ID on the spares cabinet, then take the fuse.'],
    11: ['Put the fuse in the junction.', 'Three breakers have tripped: their switches are down and their lamps are red. Tap each one.'],
    10: ['The launch checks are on the back of the breach card.', 'Power comes first, because the hatch needs it. The hatch must be sealed before the clamps release. Ignition comes last.', 'Pod power, seal hatch, release clamps, ignite.']
  },
  solved: { 3: s => s.f.locker, 5: s => s.f.patch, 2: s => s.f.door, 12: s => s.f.card, 13: s => s.f.took, 11: s => s.f.power, 10: s => s.done },

  intro: {
    art: A.cover,
    title: 'Cold Orbit',
    text: 'Anselm Ring, a four-person research station in low orbit. You were asleep between shifts when something small and fast went through the hab ring. Now the alarms are going, nobody answers the intercom, and the station is starting to fall. There is one escape pod left. Get to it.',
    how: [
      ['M3 5h9v14H3zM12 9l6-3 3 12-6 3z', 'Tap a card to look closer. Some cards can be turned over, or laid over another card.'],
      ['M4 12h12M12 6l6 6-6 6', 'Drag a card from your hand onto another card to use them together.'],
      ['M12 3a5 5 0 0 1 5 5c0 4-5 5-5 9 0-4-5-5-5-9a5 5 0 0 1 5-5z', 'Wrong moves trip alarms. Each hint adds one to your count.']
    ],
    button: 'Unclip your bunk straps'
  },
  end: {
    no: 16, title: 'Away', art: A.out,
    text: 'The clamps let go and the pod falls away from Anselm Ring. Through the little window you watch the station turn once, slowly, against the planet, and then you are past it, and the rescue beacon is chirping, and there is nothing to do but wait and breathe.'
  }
});
