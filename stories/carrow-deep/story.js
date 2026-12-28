/*
  Carrow Deep: a creature-horror story for the Card Escape engine.
  A mining colony on a storm moon went silent. Your contract squad went in; you got separated and are
  sealed in the colony's med lab. Something with a glassy back is in the vents. It hunts by heat.
  Get to the landing pad and call the dropship. Everything here is original.
*/
const { rep } = CardEscape.h;
const { tone, noise, SFX } = CardEscape.audio;

const DARK = '#0b0f0c', MET = '#3c4640', LMET = '#6c7a70', GRIME = '#2a302b', HAZ = '#e8b020', RED = '#d8382c', TRK = '#7cff9a', GLASS = '#a8d8d0', SLIME = '#9fc27a', PAPER = '#dfe3d6', INK = '#1a201c';
const F = 'font-family="Saira Condensed, Arial Narrow, sans-serif"';
const M = 'font-family="VT323, Courier New, monospace"';
const wall = () => `<rect width="160" height="110" fill="${GRIME}"/>` + rep(5, i => `<rect x="${i * 34}" y="0" width="30" height="110" fill="${MET}" opacity="${.5 + (i % 2) * .2}"/>`) + rep(5, i => `<path d="M${i * 34 + 4} 6v98" stroke="${DARK}" stroke-width="1" opacity=".5"/>`) + `<path d="M0 100h160" stroke="${HAZ}" stroke-width="6" stroke-dasharray="8 8"/>`;
const glassback = (x, y, sc = 1, o = 1) => `<g transform="translate(${x} ${y}) scale(${sc})" opacity="${o}"><path d="M-18 6c0-16 10-24 22-22s18 10 16 20z" fill="${GLASS}" opacity=".55"/><path d="M-14 4c4-10 16-14 26-6" stroke="#e8fffa" stroke-width="1" fill="none" opacity=".7"/>` + rep(3, i => `<path d="M${-12 + i * 10} 6l-6 14M${-8 + i * 10} 6l4 14" stroke="#1a2a26" stroke-width="2"/>`) + `<path d="M20 2c6 0 10 4 8 8" stroke="#1a2a26" stroke-width="2" fill="none"/></g>`;
/* the tracker face, drawn with FORWARD at the top; blips north, east and south, west clear */
const scope = () => `<circle cx="80" cy="55" r="40" fill="#08200f"/>` + rep(3, i => `<circle cx="80" cy="55" r="${12 + i * 13}" fill="none" stroke="${TRK}" stroke-width=".7" opacity=".5"/>`) + `<path d="M80 15v80M40 55h80" stroke="${TRK}" stroke-width=".5" opacity=".4"/><path d="M80 55L80 15A40 40 0 0 1 108 27z" fill="${TRK}" opacity=".12"/>` + [[80, 26], [110, 52], [84, 84], [70, 30]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="3.4" fill="${TRK}"/><circle cx="${x}" cy="${y}" r="7" fill="${TRK}" opacity=".25"/>`).join('') + `<path d="M74 10l6-7 6 7z" fill="${HAZ}"/><text x="80" y="108" font-size="8" text-anchor="middle" fill="${HAZ}" ${M}>FWD ▲</text>`;

/* the coolant plant: four valve wheels on a steel wall; the pipes behind it only show to the heat tracker */
const VALVES = [40, 66, 94, 120];
const heat = () => [['M24 10V40H60V58H40V68', '#ff6a2a'], ['M70 10V28H112V48H66V68', '#ff8a3a'], ['M100 10V20H138V60H120V68', '#ff6a2a'], ['M132 10V34H84V54H94V68', '#6ad8ff']]
  .map(([d, c]) => `<path d="${d}" stroke="${c}" stroke-width="5" fill="none" opacity=".95"/><path d="${d}" stroke="#fff" stroke-width="1" fill="none" opacity=".5"/>`).join('');

const A = {
  labdoor: s => wall() + `<rect x="30" y="10" width="100" height="86" fill="${LMET}"/><path d="M80 10v86" stroke="${DARK}" stroke-width="3"/>` + rep(5, i => `<path d="M${34 + i * 20} 14l12 12" stroke="${HAZ}" stroke-width="4" opacity=".6"/>`) + (s.f.door ? `<rect x="74" y="10" width="12" height="86" fill="${DARK}"/><path d="M76 20v70M84 20v70" stroke="#ff8a3c" stroke-width="1.4"/>` : `<rect x="64" y="40" width="32" height="22" fill="${DARK}"/><text x="80" y="55" font-size="9" text-anchor="middle" fill="${RED}" ${M}>SEALED</text>`),
  tanks: s => `<rect width="160" height="110" fill="${DARK}"/>` + rep(3, i => `<rect x="${16 + i * 46}" y="14" width="36" height="78" rx="6" fill="${i === 1 ? '#0e1a18' : '#1d4a40'}" stroke="${LMET}" stroke-width="3"/>` + (i === 1 ? `<path d="M${30 + i * 46} 30l8 12-6 6 10 14" stroke="${GLASS}" stroke-width="1.4" fill="none"/>` : glassback(34 + i * 46, 50, .55, .8))) + `<path d="M50 96c10 6 30 6 40 0" stroke="${SLIME}" stroke-width="3" fill="none" opacity=".6"/>` + (s.f.cell ? '' : `<rect x="64" y="94" width="18" height="10" fill="${HAZ}"/>`),
  terminal: s => wall() + `<rect x="26" y="16" width="108" height="70" rx="4" fill="${INK}" stroke="${LMET}" stroke-width="3"/>` + ['CARROW DEEP MED', '> LOG: HALLORAN, I.', '> 41 ENTRIES', s.f.log ? '> READ' : '> UNREAD ▮'].map((t, i) => `<text x="34" y="${32 + i * 12}" font-size="9" fill="${TRK}" ${M}>${t}</text>`).join(''),
  rack: s => wall() + `<rect x="24" y="12" width="112" height="84" fill="${DARK}" stroke="${LMET}" stroke-width="2"/><path d="M24 54h112" stroke="${LMET}" stroke-width="2"/>` + (s.f.rack ? '' : `<rect x="34" y="22" width="30" height="24" rx="3" fill="${MET}"/><circle cx="49" cy="34" r="8" fill="#08200f"/><path d="M84 36h40l4 6h-40z" fill="${HAZ}"/><rect x="84" y="30" width="20" height="6" fill="${MET}"/>`) + `<text x="80" y="76" font-size="9" text-anchor="middle" fill="${HAZ}" ${M}>EMERGENCY KIT</text>`,
  tracker: () => `<rect width="160" height="110" fill="${MET}"/><rect x="34" y="8" width="92" height="94" rx="10" fill="${GRIME}"/><g transform="rotate(-90 80 55) translate(80 55) scale(.92) translate(-80 -55)">${scope()}</g>`,
  cutter: s => `<rect width="160" height="110" fill="${DARK}"/><path d="M30 50h80l10 6-10 6H30z" fill="${HAZ}"/><rect x="40" y="62" width="16" height="30" rx="3" fill="${MET}"/><path d="M120 56h20" stroke="${s.f.charged ? '#ff8a3c' : LMET}" stroke-width="${s.f.charged ? 4 : 2}"/><text x="70" y="44" font-size="9" text-anchor="middle" fill="${s.f.charged ? TRK : RED}" ${M}>${s.f.charged ? 'CELL 100%' : 'NO CELL'}</text>`,
  cell: () => `<rect width="160" height="110" fill="${DARK}"/><rect x="50" y="28" width="60" height="54" rx="6" fill="${HAZ}"/><rect x="70" y="20" width="20" height="10" fill="${LMET}"/><path d="M82 38l-10 18h10l-6 16 14-22h-10z" fill="${INK}"/>`,
  notes: () => `<rect width="160" height="110" fill="${PAPER}"/><text x="10" y="14" font-size="10" fill="${RED}" ${M}>HALLORAN · LOG 41</text>` + ['They are not blind. They see heat.', 'We call them glassbacks. Cold hides', 'you: one walked past Dacosta in the', 'freezer and never turned its head.', 'Tracker blips are body heat.', 'Hold the tracker FWD-up, matched', 'to the north-up corridor map.'].map((t, i) => `<text x="10" y="${28 + i * 11}" font-size="8.6" fill="${INK}" ${M}>${t}</text>`).join('') + `<text x="150" y="106" font-size="7" text-anchor="end" fill="${RED}" ${M}>(over)</text>`,
  notesBack: () => `<rect width="160" height="110" fill="${PAPER}"/>` + ['If you are reading this, the', 'dropship still answers on the', 'colony channel. The channel is', 'the year Carrow Deep was founded.', '', 'They nest on the landing pad,', 'where the reactor vents are warm.', 'Freeze the pad before you run.', '                  — I. Halloran'].map((t, i) => `<text x="10" y="${16 + i * 10.6}" font-size="8.6" fill="${INK}" ${M}>${t}</text>`).join(''),
  junction: s => `<rect width="160" height="110" fill="${DARK}"/><path d="M60 0h40v110H60zM0 36h160v38H0z" fill="${GRIME}"/>` + [['N', 80, 10], ['E', 150, 58], ['S', 80, 104], ['W', 10, 58]].map(([d, x, y]) => `<text x="${x}" y="${y}" font-size="10" text-anchor="middle" fill="${HAZ}" ${M}>${d}</text>`).join('') + `<rect x="68" y="44" width="24" height="22" fill="${PAPER}"/><path d="M80 46v18M70 55h20" stroke="${INK}" stroke-width="1.2"/><text x="80" y="52" font-size="5" text-anchor="middle" fill="${INK}" ${M}>N</text>` + (s.f.path ? `<path d="M0 55h60" stroke="${TRK}" stroke-width="2" stroke-dasharray="4 3"/>` : ''),
  plaque: () => wall() + `<rect x="22" y="24" width="116" height="56" rx="3" fill="#8a7a4a"/><rect x="26" y="28" width="108" height="48" rx="2" fill="none" stroke="#c8b878" stroke-width="1"/><text x="80" y="44" font-size="11" text-anchor="middle" fill="#2a2414" ${F} font-weight="700">CARROW DEEP</text><text x="80" y="56" font-size="7" text-anchor="middle" fill="#2a2414" ${F}>EPHRA MINING CONSORTIUM · BASE ONE</text><text x="80" y="69" font-size="8" text-anchor="middle" fill="#2a2414" ${F}>FOUNDED 2197 · POP. 112</text>`,
  coolant: s => wall() + `<rect x="18" y="8" width="124" height="80" rx="3" fill="${LMET}" stroke="${DARK}" stroke-width="2"/>` + rep(12, i => `<circle cx="${24 + (i % 6) * 22}" cy="${i < 6 ? 13 : 83}" r="1.4" fill="${DARK}"/>`) +
    VALVES.map((x, i) => `<circle cx="${x}" cy="74" r="7" fill="none" stroke="${s.f.cold && i === 2 ? '#9ad8ff' : RED}" stroke-width="2.4"/><path d="M${x - 7} 74h14M${x} 67v14" stroke="${s.f.cold && i === 2 ? '#9ad8ff' : RED}" stroke-width="1.6"/><path d="M${x} 68v-6" stroke="${MET}" stroke-width="4"/>`).join('') +
    `<rect x="38" y="93" width="84" height="13" rx="2" fill="${DARK}"/><text x="80" y="102.5" font-size="9" text-anchor="middle" fill="${HAZ}" ${M}>${s.f.cold ? 'PAD VENTS: −80°C' : 'COOLANT: IDLE'}</text>`,
  mast: s => `<rect width="160" height="110" fill="#1c2420"/>` + rep(20, i => `<path d="M${(i * 37) % 160} ${(i * 19) % 100}l-6 12" stroke="#5a6a64" stroke-width=".8"/>`) + `<path d="M80 10l-16 90h32z" fill="none" stroke="${LMET}" stroke-width="3"/><path d="M72 46h16M68 70h24" stroke="${LMET}" stroke-width="2"/>` + `<circle cx="80" cy="10" r="4" fill="${s.f.called ? TRK : RED}"/><rect x="96" y="76" width="44" height="26" fill="${DARK}"/><text x="118" y="93" font-size="9" text-anchor="middle" fill="${s.f.called ? TRK : HAZ}" ${M}>${s.f.called ? 'INBOUND' : 'CH ____'}</text>`,
  nest: s => `<rect width="160" height="110" fill="#1c2420"/><path d="M0 70h160v40H0z" fill="${GRIME}"/>` + rep(6, i => `<path d="M${10 + i * 26} 70c4-20 12-30 18-40" stroke="${SLIME}" stroke-width="3" fill="none" opacity=".5"/>`) + (s.f.cold ? rep(12, i => `<path d="M${(i * 29) % 160} ${60 + (i * 7) % 40}l4 4m0-4l-4 4" stroke="#cfeaff" stroke-width="1"/>`) + glassback(60, 84, .8, .5) + glassback(110, 88, .7, .5) : glassback(50, 80, .9) + glassback(100, 84, 1) + glassback(130, 70, .6) + `<path d="M0 100h160" stroke="#ff8a3c" stroke-width="10" opacity=".2"/>`),
  dropship: s => `<rect width="160" height="110" fill="#1c2420"/><path d="M20 60l30-20h70l20 16-10 10H30z" fill="${LMET}"/><path d="M50 40l10-14h40l10 14z" fill="${MET}"/><rect x="60" y="62" width="30" height="14" fill="${s.done ? DARK : '#f0d080'}"/>` + rep(2, i => `<path d="M${40 + i * 70} 66l-6 30" stroke="${LMET}" stroke-width="3"/>`) + `<path d="M30 76c10 10 90 10 100 0" stroke="#ff8a3c" stroke-width="3" opacity=".5"/>`,
  cover: () => `<rect width="160" height="110" fill="#1c2420"/>` + rep(24, i => `<path d="M${(i * 37) % 160} ${(i * 23) % 100}l-6 12" stroke="#5a6a64" stroke-width=".8"/>`) + `<path d="M0 80h160v30H0z" fill="${GRIME}"/><rect x="20" y="50" width="60" height="30" fill="${MET}"/><rect x="90" y="40" width="40" height="40" fill="${MET}"/><rect x="30" y="60" width="8" height="6" fill="${HAZ}"/>` + glassback(118, 30, .9),
  out: () => `<rect width="160" height="110" fill="#2a3a44"/>` + rep(16, i => `<circle cx="${(i * 41) % 160}" cy="${(i * 17) % 60}" r=".7" fill="#fff" opacity=".6"/>`) + `<path d="M0 110c20-30 140-30 160 0z" fill="#4a5a50"/><path d="M60 50l14-8h24l10 8-4 4H64z" fill="${LMET}"/><path d="M84 54l-4 20h8z" fill="#ff8a3c" opacity=".8"/>`
};

/* ---------- story-only sounds ---------- */
SFX.ping = () => { tone(1320, 0, .12, 'sine', .07); tone(1320, .5, .12, 'sine', .04); };
SFX.screech = () => { tone(1800, 0, .6, 'sawtooth', .04, 2600); noise(0, .5, .2, 3000, 2); };
SFX.cutter = () => { noise(0, 1.6, .25, 2400, 1.2); tone(200, 0, 1.6, 'sawtooth', .04, 260); };
SFX.freeze = () => noise(0, 2, .2, 5000, .4, 'highpass', 1200);
SFX.engines = () => { noise(0, 3, .35, 300, .6, 'lowpass', 1200); tone(60, 0, 3, 'sawtooth', .05, 110); };

CardEscape.run({
  id: 'carrow-deep',
  saveVersion: 2,
  title: 'Carrow Deep',
  tagline: 'An escape room played with cards',
  logo: '<svg viewBox="0 0 64 56" aria-hidden="true"><circle cx="32" cy="28" r="22" fill="#08200f" stroke="#7cff9a" stroke-width="2"/><circle cx="32" cy="28" r="12" fill="none" stroke="#7cff9a" stroke-width="1"/><circle cx="40" cy="18" r="3" fill="#7cff9a"/><circle cx="22" cy="34" r="3" fill="#7cff9a"/></svg>',
  mistakeWord: 'close calls',
  mistakeNoun: 'logged',
  ratingName: 'dog tags',
  par: { mistakes: 2, hints: 3, minutes: 20 },
  noEffect: (a, b) => `You try the ${a.t.toLowerCase()} on the ${b.t.toLowerCase()}. Nothing. Somewhere in the vents, something shifts its weight.`,

  // Background sound: layers chosen from the game state (see engine.js, "ambience").
  ambienceVolume: 1.6,
  ambience: s => s.done ? [
    { id: 'flight', type: 'noise', color: 'brown', freq: 260, gain: .06, swell: { rate: .1, depth: .3 } }
  ] : [
    { id: 'storm', type: 'noise', color: 'pink', filter: 'bandpass', freq: 600, q: .7, gain: s.sc === 'C' ? .06 : .025, sweep: { rate: .06, depth: .5 }, swell: { rate: .1, depth: .6 } },
    { id: 'air', type: 'noise', color: 'brown', freq: 160, gain: .06 },
    { id: 'vents', type: 'events', every: [5, 12], play: (tone, noise) => { noise(0, .08, .06, 700, 2); noise(.25, .08, .04, 500, 2); } },
    (s.hand || []).includes(6) && { id: 'tracker', type: 'events', every: [1.6, 1.6], play: tone => tone(1320, 0, .08, 'sine', .008) },
    s.sc === 'B' && { id: 'siren', type: 'drone', notes: [440], wave: 'triangle', freq: 1200, gain: .006, sweep: { rate: .5, depth: .3 }, swell: { rate: .5, depth: .9 } },
    !s.f.cold && { id: 'chitter', type: 'events', every: s.sc === 'C' ? [2, 5] : [8, 16], play: (tone, noise) => { for (let i = 0; i < 4; i++) noise(i * .07, .04, .03, 3500 + Math.random() * 1500, 3); } }
  ],

  start: { scene: 'A', dealt: [2, 3, 4, 5], say: 'The med lab door seals behind you. Your squad’s voices cut out on the radio. In the ceiling, something taps twice.' },

  scenes: {
    A: { name: 'Med lab', cards: [2, 3, 4, 5], desc: 'White tile gone grey, three specimen tanks, a doctor’s terminal, and a sealed blast door.' },
    B: { name: 'Operations', cards: [10, 11, 12], desc: 'A corridor junction under a turning red light, a bronze plaque, and the coolant plant.', open: s => s.f.door },
    C: { name: 'Landing pad', cards: [13, 14, 15], desc: 'Rain, wind, a comms mast, and the warm reactor vents where they nest.', open: s => s.f.path }
  },

  cards: {
    2: { k: 'loc', t: 'Blast door', art: A.labdoor, d: s => s.f.door ? 'Cut open along the seam.' : 'Lockdown has sealed it. Only cutting will open it now.', chip: s => s.f.door ? ['ok', 'Cut'] : ['', 'Sealed'] },
    3: { k: 'loc', t: 'Specimen tanks', art: A.tanks, d: s => s.f.cell ? 'The pumps have stopped. The middle tank is empty and cracked from the inside.' : 'Two tanks hold pale, glassy-backed things in green fluid. The middle tank is cracked open from the inside. A power cell sits in the pump housing below.', chip: s => s.f.cell && ['ok', 'Searched'] },
    4: { k: 'loc', t: 'Doctor’s terminal', art: A.terminal, d: 'The colony doctor’s log, still on screen.', chip: s => s.f.log && ['ok', 'Read'] },
    5: { k: 'loc', t: 'Emergency kit', art: A.rack, d: s => s.f.rack ? 'Empty clips.' : 'A wall rack with a motion tracker and a plasma cutter.', chip: s => s.f.rack && ['ok', 'Taken'] },
    6: { k: 'item', t: 'Motion tracker', art: A.tracker, turn: true, d: 'It reads heat, not motion, whatever the label says. FORWARD is marked by a yellow arrow.',
      reveal: { on: 12, art: heat, r: 24, tint: TRK, at: [94, 60], within: 14, prompt: 'Hold the tracker flat against the wall and sweep it across. It sees heat through steel.', ok: g => { g.f.seen = 1; g.say('Three lines in the wall glow hot. One is ice-cold: it runs from the coolant tank down to the third valve.'); } },
      onTurn: (q, g) => {
        if (q === 1) { g.sfx('ping'); g.f.read = 1; g.say('FWD-up, matched to the map: heat to the north, east and south. Nothing to the west.'); }
        else g.say('Hold it with FORWARD pointing up to match a north-up map.');
      } },
    7: { k: 'item', t: 'Plasma cutter', art: A.cutter, d: s => s.f.charged ? 'Charged and humming.' : 'A heavy cutting torch. The cell slot is empty.' },
    8: { k: 'item', t: 'Power cell', art: A.cell, d: 'A heavy-duty power cell, still nearly full.' },
    9: { k: 'clue', t: 'Halloran’s log', art: A.notes, d: 'The doctor’s last log entry, printed out.', back: { art: A.notesBack, d: 'The rest of the entry.' } },
    10: { k: 'loc', t: 'Corridor junction', art: A.junction, d: s => s.f.path ? 'You know which way is clear: west, to the landing pad.' : 'Four corridors, north, east, south and west, under a turning red light. A map on the wall has north at the top. Every route reaches the landing pad. Only one is empty.', chip: s => s.f.path && ['ok', 'Clear'] },
    11: { k: 'loc', t: 'Founders’ plaque', art: A.plaque, d: 'A bronze plaque by the operations door.' },
    12: { k: 'loc', t: 'Coolant plant', art: A.coolant, d: s => s.f.cold ? 'Coolant is flooding the landing-pad vents at minus eighty.' : 'The reactor coolant plant: four valve wheels on a steel wall. The pipes run inside the wall, out of sight. One of them carries coolant to the vents under the landing pad; the others carry reactor heat.', chip: s => s.f.cold ? ['ok', 'Venting'] : ['', 'Idle'] },
    13: { k: 'loc', t: 'Comms mast', art: A.mast, d: s => s.f.called ? 'The dropship is inbound.' : 'The colony transmitter. It wants a four-digit channel.', chip: s => s.f.called && ['ok', 'Called'] },
    14: { k: 'loc', t: 'The nest', art: A.nest, d: s => s.f.cold ? 'Frost over everything. The glassbacks are still, blind in the cold.' : 'Glassbacks, a dozen at least, curled around the warm reactor vents between you and the pad.', chip: s => s.f.cold ? ['ok', 'Frozen'] : ['', 'Warm'] },
    15: { k: 'loc', t: 'Dropship', art: A.dropship, d: 'Your ride, ramp down, engines screaming. Forty metres of open pad away.' }
  },

  panels: {
    5: s => !s.f.rack && { type: 'button', label: 'Take the kit', run: g => { g.f.rack = 1; g.deal([6, 7]); g.say('A motion tracker and a plasma cutter. The cutter’s cell slot is empty.'); } },
    3: s => !s.f.cell && { type: 'button', label: 'Pull the power cell', run: g => { g.f.cell = 1; g.deal([8]); g.say('The pumps die as the cell comes out. In the left-hand tank, something twitches.'); } },
    4: s => !s.f.log && { type: 'button', label: 'Print the last entry', run: g => { g.f.log = 1; g.deal([9]); g.say('The printer chatters. Halloran’s last entry. Someone has written on the back of it.'); } },
    10: s => !s.f.path && { type: 'sequence', prompt: 'Which corridor do you take?', options: [{ id: 'north', label: 'North' }, { id: 'east', label: 'East' }, { id: 'south', label: 'South' }, { id: 'west', label: 'West' }], answer: ['west'], fail: 'Ten metres in, the ceiling unfolds. You fire blind and run back to the junction. Wrong way.', ok: g => { g.sfx('door'); g.f.path = 1; g.scene('C'); g.deal([13, 14, 15], false); g.say('West is empty, all the way. The corridor ends at an airlock, and beyond it, rain on the landing pad.'); } },
    12: s => !s.f.cold && { type: 'search', prompt: 'Open the valve on the coolant line. Which one?', spots: [{ x: 94, y: 74, r: 9 }], tries: 2, nothing: 'Bare steel. Pick a valve.', fail: 'You crank the wrong wheel. Superheated steam screams out of a joint, and something in the vents screams back.', ok: g => { g.sfx('freeze'); g.f.cold = 1; g.say('Somewhere below the landing pad, valves bang open. The vents start breathing frost.'); } },
    13: s => !s.f.called && { type: 'code', chars: 'digits', answer: '2197', prompt: 'Colony channel.', fail: 'Static. Then, on the wrong channel, something that sounds like breathing.', ok: g => { g.sfx('engines'); g.f.called = 1; g.say('“Carrow Deep, this is Kite Two-One, we hear you. Sixty seconds. Be on that pad.”'); } },
    15: s => s.f.called && !s.done && { type: 'button', label: 'Run for it', run: g => {
      if (!g.f.cold) { g.sfx('screech'); return g.miss('You take three steps and the nest wakes, a dozen heads turning to your heat. You throw yourself back into the airlock.'); }
      g.sfx('engines'); g.win();
    } }
  },

  uses: {
    '8>7': g => { g.sfx('click'); g.f.charged = 1; g.drop(8); g.say('The cell clicks home. The cutter hums.'); },
    '7>2': g => {
      if (!g.f.charged) { g.sfx('nope'); return g.say('Nothing. The cutter has no cell.'); }
      g.sfx('cutter'); g.f.door = 1; g.drop(7); g.scene('B'); g.deal([10, 11, 12], false); g.say('White fire down the seam. The door sags open onto operations. The cutter’s cell is spent.');
    },
    '7>3': g => { g.sfx('nope'); g.say('You are not cutting those tanks open. Not on purpose.'); }
  },

  hints: {
    5: ['Take what is on the emergency rack.'],
    3: ['There is a power cell in the pump housing under the tanks.'],
    2: ['The cutter needs a cell. Use the power cell on the cutter, then the cutter on the door.'],
    4: ['Print the doctor’s last log entry. Read both sides.'],
    10: ['Halloran says to hold the tracker FORWARD-up to match the north-up map.', 'Rotate the motion tracker in your hand until the yellow arrow points up.', 'Heat north, east and south. Take the west corridor.'],
    12: ['The glassbacks see heat. Freeze the landing pad.', 'The pipes are inside the wall. Drag your motion tracker onto the coolant plant: it sees heat through steel.', 'The one cold line runs to the third valve from the left. Tap that valve.'],
    13: ['The channel is the year the colony was founded. Look at the plaque.', 'The plaque says 2197.'],
    15: ['Do not run until the nest is frozen.']
  },
  solved: { 5: s => s.f.rack, 3: s => s.f.cell, 2: s => s.f.door, 4: s => s.f.log, 10: s => s.f.path, 12: s => s.f.cold, 13: s => s.f.called, 15: s => s.done },

  intro: {
    art: A.cover,
    title: 'Carrow Deep',
    text: 'Carrow Deep, a mining colony on a storm moon, stopped answering three weeks ago. Your contract squad went in to find out why. In the dark of the medical block you got separated, a lockdown door came down, and the radio went to static. You are alone, and something is moving in the ceiling.',
    how: [
      ['M3 5h9v14H3zM12 9l6-3 3 12-6 3z', 'Tap a card to look closer. Some cards can be turned over or rotated.'],
      ['M4 12h12M12 6l6 6-6 6', 'Drag a card from your hand onto another card to use them together.'],
      ['M12 3a5 5 0 0 1 5 5c0 4-5 5-5 9 0-4-5-5-5-9a5 5 0 0 1 5-5z', 'Wrong moves are close calls. Each hint adds one to your count.']
    ],
    button: 'Check your rifle'
  },
  end: {
    no: 16, title: 'Dust off', art: A.out,
    text: 'You run across forty metres of frozen pad, past shapes that do not move, and up the ramp as it closes. The dropship lifts into the storm. Below, the vents run dry, the frost starts to melt, and one by one the glassbacks lift their heads to the empty sky. Not your problem any more.'
  }
});
