/*
  The Lantern Shrine: a storybook dungeon for the Card Escape engine.
  You followed a fox spirit into the Mossgate Shrine and the stone door sealed behind you.
  Deep inside, the moss Warden guards the Dawn Lantern. Turn statues, bend sunlight,
  burn cobwebs, and find out what the Warden is afraid of.
*/
const { rep } = CardEscape.h;
const { tone, noise, SFX } = CardEscape.audio;

const MOSS = '#3f7d4a', DMOSS = '#24503a', STONE = '#8d9a8f', DSTONE = '#5d6a60', GOLD = '#f2b705', SUNC = '#ffe27a', PARCH = '#fbf4dc', INK = '#1f3a2a', FOX = '#e0662a';
const PX = 'font-family="Pixelify Sans, Nunito, sans-serif"';
const floor = `<rect width="160" height="110" fill="#2c3b32"/>` + rep(8, i => `<path d="M0 ${14 * i}h160M${(i % 2) * 20} ${14 * i}v14M${40 + (i % 2) * 20} ${14 * i}v14M${80 + (i % 2) * 20} ${14 * i}v14M${120 + (i % 2) * 20} ${14 * i}v14" stroke="#24302a" stroke-width="1"/>`);
const torch = (x, y, lit = true) => `<rect x="${x - 2}" y="${y}" width="4" height="14" fill="#6b4a2a"/>` + (lit ? `<path d="M${x} ${y - 10}c5 5 4 10 0 10s-5-5 0-10z" fill="${GOLD}"/><path d="M${x} ${y - 5}c2 2 2 5 0 5s-2-3 0-5z" fill="#fff6c0"/>` : '');
/* the fox statue faces up (north) until the player turns the card */
const foxStatue = () => `<path d="M54 100h52v-10H54z" fill="${DSTONE}"/><path d="M62 90c-4-20 0-40 18-52 18 12 22 32 18 52z" fill="${STONE}"/><path d="M66 44l-6-20 14 10M94 44l6-20-14 10" fill="${STONE}"/><path d="M70 34c4-8 16-8 20 0l-10 14z" fill="${STONE}"/><path d="M80 48l-3-6h6z" fill="${INK}"/><circle cx="74" cy="40" r="1.6" fill="${INK}"/><circle cx="86" cy="40" r="1.6" fill="${INK}"/><path d="M98 84c14-4 20-20 12-30" stroke="${STONE}" stroke-width="8" fill="none" stroke-linecap="round"/><path d="M80 14v-8M76 10l4-4 4 4" stroke="${FOX}" stroke-width="2" fill="none"/>`;

const A = {
  fox: s => floor + foxStatue() + (s.f.alcove ? `<rect x="118" y="20" width="22" height="26" rx="2" fill="#141c17"/>` : `<rect x="118" y="20" width="22" height="26" rx="2" fill="${DSTONE}"/>`),
  mural: () => `<rect width="160" height="110" fill="#6f7d72"/><rect x="10" y="8" width="140" height="94" rx="4" fill="#d9d2b6"/><circle cx="80" cy="54" r="28" fill="none" stroke="${INK}" stroke-width="1.4"/><text x="80" y="22" font-size="8" text-anchor="middle" fill="${INK}" ${PX}>N</text><text x="80" y="94" font-size="8" text-anchor="middle" fill="${INK}" ${PX}>S</text><text x="44" y="57" font-size="8" text-anchor="middle" fill="${INK}" ${PX}>W</text><text x="116" y="57" font-size="8" text-anchor="middle" fill="${INK}" ${PX}>E</text><circle cx="134" cy="54" r="7" fill="${SUNC}" stroke="${GOLD}"/>` + rep(8, i => `<path d="M${134 + Math.cos(i * .785) * 9} ${54 + Math.sin(i * .785) * 9}l${Math.cos(i * .785) * 3} ${Math.sin(i * .785) * 3}" stroke="${GOLD}" stroke-width="1.5"/>`) + `<path d="M72 60l8-18 8 18-8-5z" fill="${FOX}"/><text x="80" y="104" font-size="6" text-anchor="middle" fill="${INK}" ${PX}>THE FOX GREETS THE DAWN</text>`,
  gate: s => floor + `<rect x="36" y="8" width="88" height="92" fill="#141c17"/>` + (s.f.gate ? `<path d="M36 8h88v10H36z" fill="#3a4038"/>` + rep(7, i => `<path d="M${42 + i * 12} 8v8" stroke="#7a8076" stroke-width="3"/>`) : rep(7, i => `<path d="M${42 + i * 12} 8v92" stroke="#7a8076" stroke-width="3.5"/>`) + `<path d="M36 40h88M36 76h88" stroke="#7a8076" stroke-width="3"/><rect x="72" y="50" width="16" height="16" rx="2" fill="${GOLD}"/><circle cx="80" cy="56" r="2.5" fill="${INK}"/><path d="M79 58h2v5h-2z" fill="${INK}"/>`) + torch(24, 40) + torch(136, 40),
  pots: s => floor + (s.f.pots ? `<path d="M40 94l8-10 6 8 8-12 6 14zM90 96l10-14 6 10 10-8 4 12z" fill="#b0643a"/><path d="M76 86l4-30" stroke="#6b4a2a" stroke-width="4"/>` : [40, 80, 120].map((x, i) => `<ellipse cx="${x}" cy="96" rx="15" ry="4" fill="#000" opacity=".3"/><path d="M${x - 12} ${60 - i * 4}c-6 10-6 26 0 34h24c6-8 6-24 0-34z" fill="#b0643a"/><rect x="${x - 8}" y="${54 - i * 4}" width="16" height="7" rx="2" fill="#8a4a2a"/><path d="M${x - 10} ${76 - i * 4}h20" stroke="#d98a5a" stroke-width="2"/>`).join('')),
  torch: () => `<rect width="160" height="110" fill="#203028"/><circle cx="80" cy="40" r="30" fill="${GOLD}" opacity=".15"/><g transform="translate(80 40) scale(3) translate(-80 -46)">${torch(80, 46)}</g>`,
  key: () => `<rect width="160" height="110" fill="#203028"/><circle cx="56" cy="55" r="14" fill="none" stroke="${GOLD}" stroke-width="7"/><rect x="68" y="51" width="48" height="8" rx="2" fill="${GOLD}"/><rect x="104" y="58" width="6" height="12" fill="${GOLD}"/><rect x="112" y="58" width="5" height="8" fill="${GOLD}"/>`,
  mirrors: s => floor + `<rect x="2" y="44" width="12" height="20" fill="${SUNC}" opacity=".8"/>` + (s.f.beam ? `<path d="M14 54h56V24h52V4" stroke="${SUNC}" stroke-width="5" fill="none" opacity=".9"/>` : `<path d="M14 54h30" stroke="${SUNC}" stroke-width="5" opacity=".9"/>`) + [[40, 40], [70, 46], [70, 16], [110, 16], [110, 60], [40, 78]].map(([x, y]) => `<rect x="${x - 7}" y="${y - 7}" width="14" height="14" fill="#c6d3cf" stroke="${DSTONE}" transform="rotate(45 ${x} ${y})"/>`).join('') + `<path d="M118 4l6-4 6 4-6 8z" fill="${s.f.beam ? SUNC : '#4a5a60'}"/>`,
  chest: s => floor + `<ellipse cx="80" cy="96" rx="48" ry="5" fill="#000" opacity=".3"/>` + (s.f.chest ? `<path d="M36 50l6-34h76l6 34z" fill="#6b3a1a" stroke="${GOLD}" stroke-width="2"/><rect x="36" y="50" width="88" height="44" fill="#7a4420" stroke="${GOLD}" stroke-width="2"/><circle cx="80" cy="40" r="22" fill="${SUNC}" opacity=".35"/>` : `<path d="M36 50c0-26 88-26 88 0z" fill="#7a4420" stroke="${GOLD}" stroke-width="2"/><rect x="36" y="50" width="88" height="44" fill="#7a4420" stroke="${GOLD}" stroke-width="2"/><path d="M50 30v64M110 30v64" stroke="${GOLD}" stroke-width="3"/><path d="M80 52l8 10-8 10-8-10z" fill="${s.f.beam ? SUNC : '#3a4a52'}" stroke="${GOLD}"/>`),
  webdoor: s => floor + `<rect x="40" y="10" width="80" height="90" rx="40" fill="#141c17"/>` + (s.f.web ? `<path d="M44 96c10-6 20 0 30-4" stroke="#5a5a5a" stroke-width="1" fill="none"/>` : rep(8, i => `<path d="M80 50L${80 + Math.cos(i * .785) * 44} ${50 + Math.sin(i * .785) * 44}" stroke="#e8ece6" stroke-width=".8"/>`) + rep(4, i => `<circle cx="80" cy="50" r="${8 + i * 9}" fill="none" stroke="#e8ece6" stroke-width=".7"/>`)),
  bow: () => `<rect width="160" height="110" fill="#203028"/><path d="M60 10c40 20 40 70 0 90" stroke="#a0683a" stroke-width="6" fill="none"/><path d="M60 10v90" stroke="#eee" stroke-width="1.4"/><path d="M40 55h86" stroke="#c8a060" stroke-width="3"/><path d="M126 55l-8-5v10z" fill="#ccc"/><path d="M40 55l-6-5M40 55l-6 5" stroke="${FOX}" stroke-width="2"/>`,
  tablet: () => `<rect width="160" height="110" fill="#5d6a60"/><rect x="14" y="6" width="132" height="98" rx="6" fill="#c9cdbf"/><circle cx="80" cy="40" r="14" fill="${MOSS}"/><circle cx="80" cy="40" r="5" fill="${SUNC}"/><path d="M50 60c0-10 10-16 30-16s30 6 30 16v20H50z" fill="${MOSS}"/><circle cx="44" cy="66" r="10" fill="${DMOSS}"/><circle cx="116" cy="66" r="10" fill="${DMOSS}"/><text x="80" y="96" font-size="6.5" text-anchor="middle" fill="${INK}" ${PX}>ITS FISTS GUARD ITS EYE</text>`,
  tabletBack: () => `<rect width="160" height="110" fill="#5d6a60"/><rect x="14" y="6" width="132" height="98" rx="6" fill="#c9cdbf"/>` + ['Strike first the hand', 'it eats with,', 'then the hand it fights with,', 'then the eye.', '', 'The Warden eats moss', 'with its left.'].map((t, i) => `<text x="80" y="${22 + i * 11}" font-size="7.5" text-anchor="middle" fill="${INK}" ${PX}>${t}</text>`).join(''),
  warden: s => `<rect width="160" height="110" fill="#1a2620"/>` + (s.f.warden ? `<path d="M30 100c10-20 30-26 50-26s40 6 50 26z" fill="${DMOSS}"/><circle cx="80" cy="84" r="5" fill="#3a4a40"/>` + rep(6, i => `<circle cx="${40 + i * 16}" cy="${96 - (i % 2) * 6}" r="6" fill="${MOSS}"/>`) : `<path d="M44 104V56c0-18 16-30 36-30s36 12 36 30v48z" fill="${MOSS}"/><circle cx="80" cy="46" r="12" fill="${DMOSS}"/><circle cx="80" cy="46" r="5" fill="${s.f.armed ? '#ff5a3a' : SUNC}"/><circle cx="34" cy="74" r="14" fill="${DMOSS}"/><circle cx="126" cy="74" r="14" fill="${DMOSS}"/>` + rep(9, i => `<path d="M${48 + i * 8} ${60 + (i % 3) * 10}l4 -6" stroke="#7fb06a" stroke-width="2"/>`)),
  pedestal: s => `<rect width="160" height="110" fill="#1a2620"/><path d="M60 100h40l-6-40H66z" fill="${STONE}"/><rect x="56" y="56" width="48" height="6" fill="${DSTONE}"/>` + (s.done ? '' : `<circle cx="80" cy="34" r="${s.f.warden ? 26 : 16}" fill="${SUNC}" opacity="${s.f.warden ? .45 : .15}"/><path d="M72 54V30h16v24z" fill="${GOLD}"/><path d="M70 30h20l-4-6h-12z" fill="#b8860b"/><rect x="75" y="34" width="10" height="16" fill="#fff6c0"/>`),
  cover: () => `<rect width="160" height="110" fill="${DMOSS}"/><path d="M0 110V60l30-30 20 20 30-40 30 40 20-20 30 30v50z" fill="${MOSS}"/><rect x="60" y="56" width="40" height="54" rx="20" fill="#141c17"/><circle cx="80" cy="80" r="8" fill="${SUNC}"/><path d="M118 92c6-10 14-12 18-8l-8 8 8 6c-6 4-14 2-18-6z" fill="${FOX}"/>`,
  dawn: () => `<rect width="160" height="110" fill="#ffd98a"/><circle cx="80" cy="74" r="40" fill="#fff1c2"/><path d="M0 110V76l40-20 40 14 40-18 40 18v40z" fill="${MOSS}"/><path d="M72 76V56h16v20z" fill="${GOLD}"/><circle cx="80" cy="66" r="12" fill="#fff6c0" opacity=".7"/><path d="M112 92c6-10 14-12 18-8l-8 8 8 6c-6 4-14 2-18-6z" fill="${FOX}"/>`
};

/* ---------- story-only sounds ---------- */
SFX.chime = () => [784, 988, 1175, 1568].forEach((f, i) => tone(f, i * .09, .5, 'triangle', .05));
SFX.secret = () => [523, 659, 784, 1046, 1318].forEach((f, i) => tone(f, i * .11, .35, 'square', .03));
SFX.burn = () => noise(0, 1, .3, 2000, .5, 'highpass', 800);
SFX.thwip = () => { noise(0, .18, .3, 3000, 2, 'bandpass', 900); tone(220, 0, .12, 'triangle', .05, 120); };
SFX.groan = () => { tone(90, 0, 1.5, 'sawtooth', .05, 45); noise(0, 1.5, .2, 220, .7, 'lowpass', 60); };

CardEscape.run({
  id: 'lantern-shrine',
  title: 'The Lantern Shrine',
  tagline: 'An escape room played with cards',
  logo: '<svg viewBox="0 0 64 56" aria-hidden="true"><path d="M24 50V20h16v30z" fill="#f2b705"/><path d="M22 20h20l-4-8H26z" fill="#b8860b"/><rect x="28" y="24" width="8" height="20" fill="#fff6c0"/><circle cx="32" cy="32" r="18" fill="#ffe27a" opacity=".3"/></svg>',
  mistakeWord: 'lost',
  mistakeNoun: 'hearts',
  ratingName: 'hearts',
  ratingIcon: on => `<svg viewBox="0 0 40 40" aria-hidden="true"><path d="M20 34S5 24 5 14a8 8 0 0 1 15-4 8 8 0 0 1 15 4c0 10-15 20-15 20z" fill="${on ? '#e0662a' : '#1f3a2a22'}"/></svg>`,
  par: { mistakes: 2, hints: 3, minutes: 20 },
  noEffect: (a, b) => `You try the ${a.t.toLowerCase()} on the ${b.t.toLowerCase()}. Somewhere, the fox spirit giggles.`,

  // Background sound: layers chosen from the game state (see engine.js, "ambience").
  ambienceVolume: 1.5,
  ambience: s => [
    { id: 'cave', type: 'noise', color: 'brown', freq: 250, gain: .06 },
    { id: 'drips', type: 'events', every: [2, 5], play: tone => tone(1100 + Math.random() * 900, 0, .14, 'sine', .022, 550) },
    s.sc !== 'C' && !s.done && { id: 'pad', type: 'drone', notes: [220, 277.2, 329.6], wave: 'triangle', freq: 700, gain: .01, swell: { rate: .07, depth: .5 } },
    s.sc !== 'C' && { id: 'chimes', type: 'events', every: [5, 11], play: tone => { const n = [880, 988, 1109, 1319, 1480]; for (let i = 0; i < 3; i++) tone(n[Math.floor(Math.random() * 5)], i * .22, 1.2, 'sine', .012); } },
    s.sc === 'C' && !s.done && { id: 'warden', type: 'drone', notes: [110, 116.5, 165], wave: 'sawtooth', freq: 420, gain: .018, swell: { rate: .5, depth: .4 } },
    s.done && { id: 'dawn', type: 'drone', notes: [262, 330, 392, 523], wave: 'triangle', freq: 1400, gain: .012, swell: { rate: .1, depth: .3 } }
  ],

  start: { scene: 'A', dealt: [2, 3, 4, 5], say: 'The stone door grinds shut behind you. The fox spirit is gone. A small fox statue watches the hall.' },

  scenes: {
    A: { name: 'Mossgate hall', cards: [2, 3, 4, 5], desc: 'Moss on every stone, two torches, and a gate of iron bars.' },
    B: { name: 'Mirror chamber', cards: [10, 11, 12], desc: 'A shaft of sunlight falls through a gap in the roof onto a floor of tilted mirrors.', open: s => s.f.gate },
    C: { name: 'Warden’s hollow', cards: [15, 16], desc: 'A round room, roots for a ceiling, and something huge breathing in the dark.', open: s => s.f.web }
  },

  cards: {
    2: { k: 'loc', t: 'Fox statue', art: A.fox, turn: true, d: s => s.f.alcove ? 'The fox faces east now. The alcove beside it stands open.' : 'A stone fox on a turning base, nose pointing at the ceiling. Beside it, a sealed alcove.', chip: s => s.f.alcove && ['ok', 'Turned'],
      onTurn: (q, g) => { if (q === 1 && !g.f.alcove) { g.f.alcove = 1; g.sfx('secret'); g.deal([7]); g.say('The fox faces the rising sun. The alcove beside it slides open: a small key.'); } } },
    3: { k: 'loc', t: 'Old mural', art: A.mural, d: 'A compass, a fox, and a rising sun. THE FOX GREETS THE DAWN.' },
    4: { k: 'loc', t: 'Iron gate', art: A.gate, d: s => s.f.gate ? 'Open. Sunlight spills through from the room beyond.' : 'Iron bars and a small brass lock.', chip: s => s.f.gate ? ['ok', 'Open'] : ['', 'Locked'] },
    5: { k: 'loc', t: 'Clay pots', art: A.pots, d: s => s.f.pots ? 'Shards everywhere. You feel a little guilty. Only a little.' : 'Three clay pots. In shrines like this, pots are for breaking.', chip: s => s.f.pots && ['ok', 'Smashed'] },
    6: { k: 'item', t: 'Torch', art: A.torch, d: 'Still burning. Somebody was here not long ago.' },
    7: { k: 'item', t: 'Small key', art: A.key, d: 'A little brass key.' },
    10: { k: 'loc', t: 'Mirror floor', art: A.mirrors, d: s => s.f.beam ? 'The sunbeam zigzags across the floor and strikes the crystal.' : 'The sunbeam hits the first mirror and goes nowhere. The rest are turned every which way.', chip: s => s.f.beam ? ['ok', 'Lit'] : ['', 'Dark'] },
    11: { k: 'loc', t: 'Great chest', art: A.chest, d: s => s.f.chest ? 'Empty, and very pleased with itself.' : s.f.beam ? 'The crystal on its lock is glowing. The lid is loose.' : 'A huge chest. A dark crystal is set into its lock.', chip: s => s.f.chest ? ['ok', 'Open'] : ['', 'Sealed'] },
    12: { k: 'loc', t: 'Webbed door', art: A.webdoor, d: s => s.f.web ? 'Burned clear. A cold breeze comes up from below.' : 'A round doorway sealed by thick, ancient cobwebs.', chip: s => s.f.web ? ['ok', 'Clear'] : ['', 'Webbed'] },
    13: { k: 'item', t: 'Fox-wood bow', art: A.bow, d: 'A light bow, and a quiver of arrows tipped with sunstone.' },
    14: { k: 'clue', t: 'Warden’s tablet', art: A.tablet, d: 'A stone tablet carved with the Warden. There is writing on the back.', back: { art: A.tabletBack, d: 'The back of the tablet.' } },
    15: { k: 'loc', t: 'The Warden', art: A.warden, d: s => s.f.warden ? 'A heap of moss and stones, peacefully asleep.' : s.f.armed ? 'Its eye flares as you nock an arrow. Its huge fists rise to guard it.' : 'A giant of moss and stone. It has not noticed you yet.', chip: s => s.f.warden ? ['ok', 'Asleep'] : ['', 'Awake'] },
    16: { k: 'loc', t: 'Dawn Lantern', art: A.pedestal, d: s => s.f.warden ? 'The Dawn Lantern glows on its pedestal, waiting.' : 'A lantern on a pedestal, behind the Warden.', chip: s => s.f.warden ? ['ok', 'Unguarded'] : ['', 'Guarded'] }
  },

  panels: {
    5: s => !s.f.pots && { type: 'button', label: 'Smash the pots', run: g => { g.sfx('bad'); g.f.pots = 1; g.deal([6]); g.say('Smash, smash, smash. Under the last one, a torch, still burning.'); } },
    10: s => ({ type: 'pipes', done: !!s.f.beam, okSound: 'chime', base: [6, 6, 9, 10, 9, 12, 3, 5, 10], start: [1, 3, 2, 1, 2, 1, 2, 1, 3], inlet: [3, 8], outlet: [2, 1], prompt: 'Turn the mirrors so the sunbeam from the left reaches the crystal at the top right.', donePrompt: 'Sunlight strikes the crystal.', ok: g => { g.f.beam = 1; g.say('The beam zigzags across the room and the crystal lights up. Across the room, the great chest’s lock glows.'); } }),
    11: s => s.f.beam && !s.f.chest && { type: 'button', label: 'Open the great chest', run: g => { g.sfx('secret'); g.f.chest = 1; g.deal([13, 14]); g.say('You found the Fox-wood bow! And under it, a stone tablet.'); } },
    16: s => s.f.warden && { type: 'button', label: 'Lift the Dawn Lantern', run: g => { g.sfx('chime'); g.win(); } },
    15: s => s.f.armed && !s.f.warden && { type: 'sequence', options: [{ id: 'eye', label: 'Shoot the eye', sfx: 'thwip' }, { id: 'right', label: 'Shoot the right fist', sfx: 'thwip' }, { id: 'heart', label: 'Shoot the heart', sfx: 'thwip' }, { id: 'left', label: 'Shoot the left fist', sfx: 'thwip' }], answer: ['left', 'right', 'eye'], prompt: 'Three arrows. Choose your targets in order.', fail: 'The arrows bounce off. The Warden swats you across the room.', ok: g => { g.sfx('groan'); g.f.warden = 1; g.say('The left fist drops, then the right, and your last arrow strikes the eye. The Warden sinks down into a peaceful heap of moss.'); } }
  },

  uses: {
    '7>4': g => { g.sfx('door'); g.f.gate = 1; g.drop(7); g.scene('B'); g.deal([10, 11, 12], false); g.say('The gate swings up. Beyond it, a room of mirrors and one shaft of sunlight.'); },
    '6>12': g => { g.sfx('burn'); g.f.web = 1; g.scene('C'); g.deal([15, 16], false); g.say('The cobwebs flare and vanish. Below, in a round room, something made of moss and stone opens one glowing eye.'); },
    '13>15': g => { g.sfx('thwip'); g.f.armed = 1; g.drop(13); g.say('You nock a sunstone arrow. The Warden rises, fists up to guard its glowing eye.'); },
    '6>15': g => { g.sfx('nope'); g.say('Wet moss does not burn. It does get annoyed.'); },
    '6>2': g => { g.sfx('nope'); g.say('The fox looks unimpressed. Try turning it instead.'); },
    '13>16': g => { g.sfx('nope'); g.say('Shooting the thing you came for seems unwise.'); }
  },

  hints: {
    5: ['In shrines like this, pots are for breaking.'],
    2: ['The mural says the fox greets the dawn. The sun rises in the east.', 'Open the fox statue and press Rotate until it faces east (one turn).'],
    4: ['The small key fits the gate.'],
    10: ['Turn the mirrors until the beam has a path from the left side to the top right.'],
    11: ['The chest opens once sunlight reaches the crystal.'],
    12: ['Cobwebs burn. You have a torch.'],
    15: ['Use the bow on the Warden. Then the tablet tells you where to aim.', 'Turn the tablet over. The Warden eats with its left hand.', 'Left fist, right fist, then the eye.'],
    16: ['Once the Warden sleeps, take the lantern.']
  },
  solved: { 5: s => s.f.pots, 2: s => s.f.alcove, 4: s => s.f.gate, 10: s => s.f.beam, 11: s => s.f.chest, 12: s => s.f.web, 15: s => s.f.warden, 16: s => s.done },

  intro: {
    art: A.cover,
    title: 'The Lantern Shrine',
    text: 'You chased a fox spirit into the Mossgate Shrine, and the stone door rolled shut behind you. The villagers say the Dawn Lantern lies at the heart of the shrine, guarded by a Warden made of moss and stone. The only way out is through.',
    how: [
      ['M3 5h9v14H3zM12 9l6-3 3 12-6 3z', 'Tap a card to look closer. Some cards can be turned over or rotated.'],
      ['M4 12h12M12 6l6 6-6 6', 'Drag a card from your hand onto another card to use them together.'],
      ['M11 19S3 14 3 8a4 4 0 0 1 8-2 4 4 0 0 1 8 2c0 6-8 11-8 11z', 'A wrong move costs a heart. Each hint adds one to your count.']
    ],
    button: 'Enter the shrine'
  },
  end: {
    no: 17, title: 'The Dawn Lantern', art: A.dawn,
    text: 'The moment you lift the lantern, the shrine fills with warm light and every door in it rolls open. Outside, the sun is coming up over the forest. The fox spirit is sitting on the steps, looking very pleased with itself, as if this had been its plan all along. It probably was.'
  }
});
