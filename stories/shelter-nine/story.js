/*
  Shelter Nine: a retro-futurist survival story for the Card Escape engine.
  Brightside Shelters, Inc. promised a cheerful tomorrow underground. Generations later, you are
  the last resident awake in Shelter Nine. The air scrubber is failing, the overseer is long gone,
  and the great round door has never been opened. Today it will be. Everything here is original.
*/
const { rep } = CardEscape.h;
const { tone, noise, SFX } = CardEscape.audio;

const TEAL = '#2f8a8a', DTEAL = '#1d5656', CREAM = '#f1e6c8', MUST = '#e0a82e', RUST = '#b5532e', STEEL = '#7d8a8c', DST = '#3d4648', INK = '#22282a', GREEN = '#7dff8a';
const F = 'font-family="Righteous, system-ui, sans-serif"';
const M = 'font-family="Courier Prime, monospace"';
const wall = () => `<rect width="160" height="110" fill="${DTEAL}"/>` + rep(6, i => `<path d="M${i * 30 + 10} 0v110" stroke="#174848" stroke-width="2"/>`) + `<rect y="92" width="160" height="18" fill="${DST}"/>` + rep(16, i => `<circle cx="${i * 10 + 5}" cy="96" r="1" fill="${STEEL}"/>`);
const crt = (lines, c = GREEN) => `<rect x="34" y="16" width="92" height="64" rx="10" fill="#0a1410"/>` + lines.map((t, i) => `<text x="42" y="${30 + i * 11}" font-size="7" fill="${c}" ${M}>${t}</text>`).join('') + rep(14, i => `<path d="M36 ${18 + i * 4.5}h88" stroke="#fff" stroke-width=".3" opacity=".05"/>`);

const A = {
  scrubber: s => s.f.panel && !s.f.air ? wall() + `<rect x="10" y="8" width="140" height="88" rx="6" fill="${DST}" stroke="${STEEL}" stroke-width="3"/><circle cx="52" cy="46" r="24" fill="#2a3234"/>` + rep(6, i => `<path d="M52 46l${Math.round(Math.cos(i * 1.05 + .3) * 20)} ${Math.round(Math.sin(i * 1.05 + .3) * 20)}" stroke="#5a6466" stroke-width="4"/>`) +
    `<circle cx="122.5" cy="25" r="10" fill="${GREEN}" opacity=".22"/><rect x="118" y="19" width="9" height="13" rx="2" fill="${GREEN}"/><path d="M116 30h13" stroke="${STEEL}" stroke-width="3"/>` +
    ['M14 82C40 82 60 64 96 64S140 40 146 20', 'M20 16C60 20 90 30 104 50S120 92 150 90', 'M100 12V40C100 60 130 60 132 78V96', 'M12 60C30 50 34 90 70 88S110 74 146 70'].map(d => `<path d="${d}" stroke="${STEEL}" stroke-width="9" fill="none"/><path d="${d}" stroke="#9aa6a8" stroke-width="2" fill="none" opacity=".5"/>`).join('') +
    `<text x="80" y="104" font-size="6.5" text-anchor="middle" fill="${RUST}" ${M}>FAN JAMMED · O2 12%</text>` : wall() + `<rect x="30" y="14" width="100" height="78" rx="6" fill="${STEEL}"/><circle cx="64" cy="52" r="22" fill="${DST}"/>` + rep(6, i => `<path d="M64 52l${Math.round(Math.cos(i * 1.05) * 18)} ${Math.round(Math.sin(i * 1.05) * 18)}" stroke="${s.f.air ? CREAM : '#5a6466'}" stroke-width="4"/>`) + `<rect x="94" y="26" width="28" height="18" fill="#0a1410"/><text x="108" y="38" font-size="7" text-anchor="middle" fill="${s.f.air ? GREEN : RUST}" ${M}>${s.f.air ? 'O2 OK' : 'O2 12%'}</text>` + (s.f.panel ? `<rect x="94" y="52" width="28" height="30" fill="${DST}"/>` : `<rect x="94" y="52" width="28" height="30" fill="${CREAM}"/>` + [[96, 54], [118, 54], [96, 78], [118, 78]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="1.6" fill="${INK}"/>`).join('')),
  porter: s => wall() + `<ellipse cx="80" cy="92" rx="34" ry="5" fill="#0006"/>` + (s.f.porter ? `<circle cx="80" cy="48" r="22" fill="${CREAM}"/><circle cx="80" cy="48" r="13" fill="${INK}"/><circle cx="80" cy="48" r="6" fill="${GREEN}"/><path d="M58 70l-16 16M102 70l16 16" stroke="${STEEL}" stroke-width="4"/><path d="M80 70v18" stroke="${STEEL}" stroke-width="5"/><path d="M60 26l-8-10M100 26l8-10" stroke="${STEEL}" stroke-width="2"/><circle cx="52" cy="16" r="3" fill="${MUST}"/><circle cx="108" cy="16" r="3" fill="${MUST}"/>` : `<g transform="rotate(70 80 80)"><circle cx="80" cy="60" r="22" fill="${CREAM}"/><circle cx="80" cy="60" r="13" fill="${INK}"/><circle cx="80" cy="60" r="6" fill="#333"/></g><path d="M40 90l20-6M108 92l16-10" stroke="${STEEL}" stroke-width="4"/>`) + `<text x="80" y="106" font-size="6" text-anchor="middle" fill="${CREAM}" ${F}>PORTER · UNIT 3</text>`,
  terminal: s => wall() + `<rect x="26" y="8" width="108" height="84" rx="8" fill="${CREAM}"/>` + crt(s.f.term ? ['OVERSEER ACCESS', 'WELCOME, OVERSEER.', 'DOOR: UNLOCKED', '>_'] : ['BRIGHTSIDE OS 4.1', 'OVERSEER LOGIN', 'PASSWORD: _______', '>_']) + `<circle cx="120" cy="86" r="3" fill="${s.f.term ? GREEN : RUST}"/>`,
  locker: s => wall() + `<rect x="46" y="8" width="68" height="84" fill="${MUST}"/><path d="M80 8v84" stroke="#a87a1e" stroke-width="2"/>` + rep(3, i => `<path d="M${52 + i * 6} 16h0M${86 + i * 6} 16h0" stroke="#a87a1e" stroke-width="4" stroke-linecap="round"/>`) + (s.f.locker ? `<path d="M80 8l24 6v74l-24 4z" fill="#a87a1e"/><rect x="50" y="30" width="26" height="40" fill="${INK}"/>` : `<rect x="74" y="46" width="12" height="8" rx="2" fill="${STEEL}"/>`) + `<text x="80" y="104" font-size="6" text-anchor="middle" fill="${CREAM}" ${F}>SUPPLIES · RESIDENTS ONLY</text>`,
  wrench: () => `<rect width="160" height="110" fill="${DST}"/><path d="M40 86l70-62" stroke="${STEEL}" stroke-width="10" stroke-linecap="round"/><path d="M104 14c10-4 22 6 18 18l-10-2-6 6 2 10c-12 4-22-8-18-18z" fill="${STEEL}"/>`,
  pamphlet: () => `<rect width="160" height="110" fill="${CREAM}"/><rect width="160" height="24" fill="${TEAL}"/><text x="80" y="16" font-size="10" text-anchor="middle" fill="${CREAM}" ${F}>Welcome to Shelter Nine!</text><circle cx="34" cy="62" r="18" fill="${MUST}"/><path d="M26 58h0M42 58h0" stroke="${INK}" stroke-width="4" stroke-linecap="round"/><path d="M26 68c4 6 12 6 16 0" stroke="${INK}" stroke-width="2" fill="none"/>` + ['A bright tomorrow, today!', 'Your friendly Porter unit', 'will help with every chore.', 'Please keep this pamphlet.'].map((t, i) => `<text x="60" y="${48 + i * 11}" font-size="7" fill="${INK}" ${M}>${t}</text>`).join('') + `<text x="152" y="104" font-size="5.5" text-anchor="end" fill="${RUST}" ${M}>over ›</text>`,
  pamphletBack: () => `<rect width="160" height="110" fill="${CREAM}"/><text x="80" y="16" font-size="9" text-anchor="middle" fill="${TEAL}" ${F}>Secrets are Friendly!</text>` + ['Porter units never say a password', 'out loud. They use Friendly Code:', 'each letter is moved one step', 'FORWARD in the alphabet.', '', 'To read it, step each letter BACK.', 'Example:  DBU  =  CAT'].map((t, i) => `<text x="12" y="${32 + i * 10.5}" font-size="6.8" fill="${INK}" ${M}>${t}</text>`).join(''),
  cell: () => `<rect width="160" height="110" fill="${DST}"/><rect x="56" y="20" width="48" height="74" rx="8" fill="${STEEL}"/><rect x="66" y="12" width="28" height="10" rx="3" fill="${STEEL}"/><rect x="62" y="32" width="36" height="52" rx="4" fill="${GREEN}" opacity=".7"/><path d="M80 40l-8 16h8l-4 16 12-20h-8l4-12z" fill="${CREAM}"/>`,
  suit: () => `<rect width="160" height="110" fill="${DST}"/><path d="M60 30h40l10 30-8 4v40H58V64l-8-4z" fill="${MUST}"/><circle cx="80" cy="22" r="14" fill="${MUST}"/><rect x="70" y="16" width="20" height="12" rx="4" fill="${INK}" opacity=".8"/><circle cx="68" cy="56" r="5" fill="${INK}"/><path d="M64 56h8M68 52v8" stroke="${MUST}" stroke-width="1.5"/>`,
  door: s => `<rect width="160" height="110" fill="${DST}"/>` + rep(8, i => `<path d="M${i * 22} 0l12 110" stroke="${MUST}" stroke-width="5" opacity=".25"/>`) + `<circle cx="80" cy="55" r="46" fill="${STEEL}"/><circle cx="80" cy="55" r="38" fill="#8d9a9c"/>` + rep(12, i => `<path d="M80 55l${Math.round(Math.cos(i * .524) * 38)} ${Math.round(Math.sin(i * .524) * 38)}" stroke="${STEEL}" stroke-width="3"/>`) + `<circle cx="80" cy="55" r="12" fill="${MUST}"/><text x="80" y="59" font-size="11" text-anchor="middle" fill="${INK}" ${F}>9</text>` + (s.done ? `<circle cx="80" cy="55" r="46" fill="#fff8e0" opacity=".85"/>` : ''),
  rack: s => wall() + `<path d="M30 20h100" stroke="${STEEL}" stroke-width="4"/>` + rep(3, i => `<path d="M${50 + i * 30} 20v8" stroke="${STEEL}" stroke-width="2"/>` + (s.f.suit && i === 1 ? '' : `<path d="M${40 + i * 30} 30h20l4 14-4 2v40H${40 + i * 30}V46l-4-2z" fill="${i === 1 ? MUST : '#6a7476'}"/>`)) + `<text x="80" y="104" font-size="6" text-anchor="middle" fill="${CREAM}" ${F}>${s.f.suit ? '1 OF 3 TAKEN' : 'RAD SUITS'}</text>`,
  placard: () => `<rect width="160" height="110" fill="${CREAM}"/><rect x="6" y="6" width="148" height="98" fill="none" stroke="${RUST}" stroke-width="3"/><text x="80" y="22" font-size="9" text-anchor="middle" fill="${RUST}" ${F}>GREAT DOOR PROCEDURE</text>` + [['III', 'Retract the locking bolts'], ['I', 'Equalise the air pressure'], ['IV', 'Roll the door aside'], ['II', 'Sound the warning klaxon']].map(([n, t], i) => `<text x="20" y="${42 + i * 15}" font-size="9" fill="${TEAL}" ${F}>${n}</text><text x="44" y="${42 + i * 15}" font-size="7.4" fill="${INK}" ${M}>${t}</text>`).join('') + `<path d="M120 84c10 4 20 2 26 10" stroke="#8a6a3a" stroke-width="5" opacity=".4"/>`,
  cover: () => `<rect width="160" height="110" fill="${TEAL}"/>` + rep(10, i => `<path d="M80 55L${80 + Math.round(Math.cos(i * .628) * 120)} ${55 + Math.round(Math.sin(i * .628) * 120)}" stroke="${MUST}" stroke-width="8" opacity=".22"/>`) + `<circle cx="80" cy="55" r="36" fill="${STEEL}"/><circle cx="80" cy="55" r="29" fill="#8d9a9c"/><circle cx="80" cy="55" r="10" fill="${MUST}"/><text x="80" y="59" font-size="10" text-anchor="middle" fill="${INK}" ${F}>9</text>`,
  out: () => `<rect width="160" height="110" fill="#e8b878"/><circle cx="118" cy="34" r="16" fill="#fff2c8"/><path d="M0 110V76l30-10 40 8 40-12 50 8v40z" fill="#b8844a"/><path d="M14 74l6-20 4 20zM136 68l6-24 6 24z" fill="#5a4a32"/><path d="M68 110l6-26h10l6 26z" fill="${MUST}"/><circle cx="79" cy="78" r="7" fill="${MUST}"/><rect x="74" y="75" width="10" height="5" rx="2" fill="${INK}"/>`
};

/* ---------- story-only sounds ---------- */
SFX.klaxon = () => { for (let i = 0; i < 3; i++) tone(440, i * .5, .4, 'square', .05, 300); };
SFX.beep = () => [1200, 900, 1500].forEach((f, i) => tone(f, i * .1, .09, 'square', .04));
SFX.hydraulic = () => { noise(0, 2.2, .3, 300, .7, 'lowpass', 900); tone(60, 0, 2.2, 'sawtooth', .04, 45); };
SFX.whirr = () => tone(200, 0, 1.2, 'sawtooth', .03, 900);

CardEscape.run({
  id: 'shelter-nine',
  saveVersion: 2,
  title: 'Shelter Nine',
  tagline: 'An escape room played with cards',
  logo: '<svg viewBox="0 0 64 56" aria-hidden="true"><circle cx="32" cy="28" r="24" fill="#7d8a8c"/><circle cx="32" cy="28" r="8" fill="#e0a82e"/><text x="32" y="32" font-size="10" text-anchor="middle" fill="#22282a" font-family="Righteous, sans-serif">9</text></svg>',
  mistakeWord: 'rads',
  mistakeNoun: 'absorbed',
  ratingName: 'gold stars',
  par: { mistakes: 2, hints: 3, minutes: 20 },
  noEffect: (a, b) => `You try the ${a.t.toLowerCase()} on the ${b.t.toLowerCase()}. A cheerful voice from a speaker somewhere says: “Let’s try something else, resident!”`,

  // Background sound: layers chosen from the game state (see engine.js, "ambience").
  ambienceVolume: 1.4,
  ambience: s => s.done ? [
    { id: 'outside', type: 'noise', color: 'pink', freq: 700, gain: .05, swell: { rate: .07, depth: .5 } },
    { id: 'birds', type: 'events', every: [1, 3], play: tone => { const f = 2600 + Math.random() * 1400; tone(f, 0, .09, 'sine', .01, f * 1.3); tone(f * 1.1, .12, .07, 'sine', .008); } }
  ] : [
    { id: 'vents', type: 'noise', color: 'brown', freq: s.f.air ? 600 : 260, gain: s.f.air ? .1 : .07 },
    { id: 'hum', type: 'drone', notes: [60, 120], wave: 'sine', detune: 1, gain: .012 },
    !s.f.air && { id: 'rattle', type: 'events', every: [2, 4.5], play: (tone, noise) => noise(0, .12, .05, 700, 3) },
    s.f.porter && s.sc === 'A' && { id: 'porter', type: 'events', every: [7, 14], play: tone => [1200, 1500].forEach((f, i) => tone(f, i * .08, .06, 'sine', .006)) },
    { id: 'pa', type: 'events', every: [28, 45], play: tone => { tone(784, 0, .7, 'sine', .015); tone(988, .3, .9, 'sine', .015); } },
    s.sc === 'B' && { id: 'hall', type: 'drone', notes: [41.2], wave: 'triangle', freq: 200, gain: .014, swell: { rate: .05, depth: .4 } }
  ],

  start: { scene: 'A', dealt: [2, 3, 4, 5], say: 'The scrubber is failing. The oxygen readout says 12% and falling. Nobody else is awake.' },

  scenes: {
    A: { name: 'The atrium', cards: [2, 3, 4, 5], desc: 'Teal walls, a mural of a sunny tomorrow, and the hum of a dying air scrubber.' },
    B: { name: 'Great door hall', cards: [10, 11, 12], desc: 'A long steel hall ending in a door shaped like a giant cog, painted with a 9.', open: s => s.f.term }
  },

  cards: {
    2: { k: 'loc', t: 'Air scrubber', art: A.scrubber, d: s => s.f.air ? 'Humming steadily. The air smells of metal and, for once, of air.' : s.f.panel ? 'The service panel is off. Behind it, a tangle of ducts, and something is jammed in there: the fan can’t turn.' : 'The machine that makes the air. Its service panel is bolted shut.', chip: s => s.f.air ? ['ok', 'Running'] : ['', 'Failing'] },
    3: { k: 'loc', t: 'Porter unit', art: A.porter, d: s => s.f.told ? 'Porter repeats, helpfully: “The overseer’s password, in Friendly Code: T-V-O-S-J-T-F!”' : s.f.porter ? '“Good morning, resident! How may Porter help?” Its single eye glows green.' : 'A round house robot, lying on its side. Its power cell bay is empty.', chip: s => s.f.porter ? ['ok', 'Awake'] : ['', 'No power'] },
    4: { k: 'loc', t: 'Overseer terminal', art: A.terminal, d: s => s.f.term ? 'Logged in as overseer. The great door is unlocked.' : 'The overseer’s terminal. It wants a seven-letter password.', chip: s => s.f.term ? ['ok', 'Logged in'] : ['', 'Locked'] },
    5: { k: 'loc', t: 'Supply locker', art: A.locker, d: s => s.f.locker ? 'Empty now, apart from a lot of canned beans.' : 'A mustard-yellow locker. The latch is rusted, but not locked.', chip: s => s.f.locker && ['ok', 'Opened'] },
    6: { k: 'item', t: 'Wrench', art: A.wrench, d: 'A heavy adjustable wrench, stamped BRIGHTSIDE.' },
    7: { k: 'clue', t: 'Welcome pamphlet', art: A.pamphlet, d: 'A cheerful pamphlet given to every new resident. There is more on the back.', back: { art: A.pamphletBack, d: 'The back of the pamphlet.' } },
    8: { k: 'item', t: 'Fusion cell', art: A.cell, d: 'A spare power cell, still glowing. It was wedged inside the scrubber housing.' },
    9: { k: 'item', t: 'Rad suit', art: A.suit, d: 'A yellow radiation suit with a hood and visor. Nobody has worn one in a hundred years.' },
    10: { k: 'loc', t: 'The great door', art: A.door, d: 'Twelve tons of steel shaped like a cog. Beside it, four big levers, labelled in no particular order.' },
    11: { k: 'loc', t: 'Suit rack', art: A.rack, d: s => s.f.suit ? 'Two suits left, both torn.' : 'Three radiation suits on hooks. Only the middle one looks whole.', chip: s => s.f.suit && ['ok', 'Taken'] },
    12: { k: 'clue', t: 'Door placard', art: A.placard, d: 'Bolted to the wall beside the door. The steps are numbered, but not listed in order.' }
  },

  panels: {
    5: s => !s.f.locker && { type: 'button', label: 'Open the locker', run: g => { g.f.locker = 1; g.deal([6, 7]); g.say('A wrench, a welcome pamphlet, and four hundred cans of beans.'); } },
    2: s => s.f.panel && !s.f.air && { type: 'search', prompt: 'Find what is jamming the scrubber.', spots: [{ x: 122, y: 25, r: 9 }], nothing: 'Just dusty duct.', fail: 'You bark your knuckles on a hot duct. The air is getting thin.', ok: g => { g.sfx('whirr'); g.f.air = 1; g.deal([8]); g.say('The fan spins up and the readout climbs: 15%, 18%, 21%. Something rattles loose inside: a spare fusion cell.'); } },
    3: s => s.f.porter && !s.f.told && { type: 'button', label: 'Ask about the overseer', run: g => { g.sfx('beep'); g.f.told = 1; g.say('“The overseer’s password is a secret, resident! But Porter may say it in Friendly Code: T-V-O-S-J-T-F. Have a bright day!”'); } },
    4: s => !s.f.term && { type: 'code', chars: 'letters', answer: 'SUNRISE', prompt: 'Enter the overseer password.', fail: 'ACCESS DENIED. A recorded voice says: “Nice try, resident!”', ok: g => { g.sfx('beep'); g.f.term = 1; g.scene('B'); g.deal([10, 11, 12], false); g.say('WELCOME, OVERSEER. Somewhere deep in the walls, a lock you have never heard before goes clunk. The door hall is open.'); } },
    11: s => !s.f.suit && { type: 'button', label: 'Take the whole suit', run: g => { g.f.suit = 1; g.deal([9]); g.say('You take the only good suit off its hook.'); } },
    10: s => !s.done && { type: 'sequence', prompt: 'Pull the four levers in the right order.', options: [{ id: 'bolt', label: 'Retract bolts' }, { id: 'press', label: 'Equalise pressure' }, { id: 'roll', label: 'Roll door' }, { id: 'klax', label: 'Sound klaxon' }], answer: ['press', 'klax', 'bolt', 'roll'], fail: 'The door shudders and a warning light flashes. Rads leak in around the seal. Wrong order.', ok: g => {
      if (!g.has(9)) { g.sfx('klaxon'); return g.say('The door starts to roll, and the Geiger counters on the wall go wild. You slam it shut. You need a radiation suit first.'); }
      g.sfx('hydraulic'); g.say('The great door rolls aside, and daylight pours in for the first time in two hundred years.'); g.win();
    } }
  },

  uses: {
    '6>2': g => { g.sfx('turn'); g.f.panel = 1; g.drop(6); g.say('You wrench the service panel off. Behind it, a tangle of ducts. Something in there is stopping the fan.'); },
    '8>3': g => { g.sfx('whirr'); g.f.porter = 1; g.drop(8); g.say('You slot the cell in. Porter rights itself, its eye glows green, and it says: “Good morning, resident!”'); },
    '8>2': g => { g.sfx('nope'); g.say('The scrubber runs on mains power. That cell is for something smaller.'); }
  },

  hints: {
    5: ['Open the locker.'],
    2: ['Use the wrench on the scrubber to take the panel off.', 'Something is wedged in the ducts behind the panel. Look for a faint green glow.', 'It is high on the right, wedged between two ducts.'],
    3: ['Porter needs a power cell. One fell out of the scrubber when you fixed it.', 'Once Porter is awake, ask it about the overseer.'],
    4: ['Porter gave you the password in Friendly Code. The back of the pamphlet explains it.', 'Move each letter one step back: T→S, V→U...', 'The password is SUNRISE.'],
    11: ['Take the good suit.'],
    10: ['The placard lists the steps with Roman numerals, out of order.', 'I is pressure, II is the klaxon, III is the bolts, IV is the door. And wear the suit.']
  },
  solved: { 5: s => s.f.locker, 2: s => s.f.air, 3: s => s.f.told, 4: s => s.f.term, 11: s => s.f.suit, 10: s => s.done },

  intro: {
    art: A.cover,
    title: 'Shelter Nine',
    text: 'Brightside Shelters, Inc. promised a cheerful tomorrow, safe underground. That was two hundred years ago. Now you are the last resident of Shelter Nine still awake, the air scrubber is failing, and the overseer’s office has been empty for longer than you have been alive. There is only one way to breathe. Open the great door.',
    how: [
      ['M3 5h9v14H3zM12 9l6-3 3 12-6 3z', 'Tap a card to look closer. Some cards have something on the back.'],
      ['M4 12h12M12 6l6 6-6 6', 'Drag a card from your hand onto another card to use them together.'],
      ['M12 2l3 7h7l-6 5 2 7-6-4-6 4 2-7-6-5h7z', 'Wrong moves cost rads. Each hint adds one to your count.']
    ],
    button: 'Get out of bed'
  },
  end: {
    no: 13, title: 'Outside', art: A.out,
    text: 'You step out into a wide, hot, golden afternoon. The world did not end. It just went on without you: grass on the hills, a hawk overhead, and far off, smoke from somebody’s cooking fire. Behind you, Porter rolls to the door, looks out, and says, very quietly: “Oh. It is bright.”'
  }
});
