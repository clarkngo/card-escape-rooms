/*
  The Lamp Code: a learning room about binary numbers, for the Card Escape engine.
  Gannet Rock lighthouse, 1952. The keeper, Ruth Ammon, signalled to boats with a bar of five lamps worth
  16, 8, 4, 2 and 1: a lit lamp adds its number, a dark one adds nothing. That is binary, the way computers
  count with switches. Every lock in the room is solved by reading, comparing or writing a binary number,
  so playing it is the lesson. Everything here is original.
*/
const { rep } = CardEscape.h;
const { tone, noise, SFX } = CardEscape.audio;

const NIGHT = '#0f1b2e', SEA = '#16344f', WALL = '#26344a', LAMP = '#ffd75a', DARK = '#3a465a', BRASS = '#c8a04a', DBRASS = '#8a6a26';
const PAPER = '#f2ead8', INK = '#1b2230', RED = '#c2412f', WOOD = '#7a4e2e', DWOOD = '#4e3018';
const D = 'font-family="Fraunces, Georgia, serif"';
const S = 'font-family="Work Sans, Arial, sans-serif"';
const M = 'font-family="Courier New, monospace"';

/* ---------- binary helpers ---------- */
const VAL = [16, 8, 4, 2, 1];
const bits = n => VAL.map(v => (n & v ? 1 : 0));
const str = n => bits(n).join('');
/* one lamp: lit and glowing, or dark glass */
const lamp = (x, y, r, on) => on ? `<circle cx="${x}" cy="${y}" r="${r * 2}" fill="${LAMP}" opacity=".18"/><circle cx="${x}" cy="${y}" r="${r}" fill="${LAMP}" stroke="${BRASS}" stroke-width="${r / 5}"/><circle cx="${x - r * .3}" cy="${y - r * .3}" r="${r * .3}" fill="#fff" opacity=".7"/>` :
  `<circle cx="${x}" cy="${y}" r="${r}" fill="${DARK}" stroke="${BRASS}" stroke-width="${r / 5}"/><circle cx="${x - r * .3}" cy="${y - r * .3}" r="${r * .25}" fill="#fff" opacity=".15"/>`;
/* a number written in ink as Ruth writes it: a filled dot for a lit lamp, a ring for a dark one */
const dots = (n, x, y, r = 3.4, gap = 10) => bits(n).map((b, i) => `<circle cx="${x + i * gap}" cy="${y}" r="${r}" fill="${b ? INK : 'none'}" stroke="${INK}" stroke-width=".9"/>`).join('');
const lines = (rows, x, y0, dy, size, fill = INK, extra = '') => rows.map((t, i) => `<text x="${x}" y="${y0 + i * dy}" font-size="${size}" fill="${fill}" ${S} ${extra}>${t}</text>`).join('');
const room = () => `<rect width="160" height="110" fill="${WALL}"/>` + rep(8, i => `<path d="M0 ${i * 14}h160" stroke="#2e3e56" stroke-width="1"/>`) + `<rect y="92" width="160" height="18" fill="${DWOOD}"/>` + rep(8, i => `<path d="M${i * 20} 92v18" stroke="#3a2412"/>`);

/* the chest word, as it sits in the logbook */
const WORD = [20, 9, 4, 5];
/* the four tide-table volumes, numbered in binary; in order, smallest first, when the shelf is right */
const VOLS = [[7, '#3a6a8a'], [9, '#8a3a3a'], [12, '#3a7a5a'], [16, '#6a5a8a']];
const START = [3, 1, 0, 2];
const books = order => order.map((k, i) => { const [n, c] = VOLS[k], x = i * 40 + 6;
  return `<rect x="${x}" y="14" width="28" height="78" rx="2" fill="${c}" stroke="#0006"/><path d="M${x} 22h28M${x} 84h28" stroke="${BRASS}" stroke-width="1.2"/>` +
    `<text x="${x + 14}" y="34" font-size="5" text-anchor="middle" fill="${PAPER}" ${S} font-weight="700">TIDES</text><text x="${x + 14}" y="43" font-size="4" text-anchor="middle" fill="${PAPER}" ${S}>VOL.</text>` +
    `<rect x="${x + 2}" y="50" width="24" height="12" fill="${PAPER}"/><text x="${x + 14}" y="58.6" font-size="6.6" text-anchor="middle" fill="${INK}" ${M} font-weight="700">${str(n)}</text>`; }).join('');
const shelfArt = () => `<rect width="160" height="110" fill="#3a2a1e"/>` + books([0, 1, 2, 3]) + `<rect y="92" width="160" height="6" fill="${WOOD}"/><rect y="98" width="160" height="12" fill="${DWOOD}"/>`;

/* the lamps that make 19 for the Kittiwake: 16, 2 and 1, in the order of the search spots */
const SPOT_LAMP = [0, 3, 4];
const LX = i => 24 + i * 28;

const A = {
  lampbar: s => { const lit = (s.sr[2] || []).map(k => SPOT_LAMP[k]);
    return `<rect width="160" height="110" fill="${NIGHT}"/>` + rep(14, i => `<circle cx="${(i * 37) % 156 + 2}" cy="${(i * 13) % 20 + 3}" r=".7" fill="#fff" opacity=".5"/>`) +
      `<rect x="8" y="30" width="144" height="40" rx="6" fill="#1e2a3e" stroke="${BRASS}" stroke-width="2"/>` + VAL.map((v, i) => lamp(LX(i), 50, 11, lit.includes(i)) + `<text x="${LX(i)}" y="81" font-size="8" text-anchor="middle" fill="${BRASS}" ${D}>${v}</text>`).join('') +
      `<rect x="120" y="90" width="30" height="14" rx="2" fill="#1e2a3e" stroke="${DBRASS}"/><circle cx="130" cy="97" r="2" fill="${INK}"/><circle cx="142" cy="97" r="2.4" fill="${s.f.power ? '#4ac46a' : RED}"/>` +
      `<text x="12" y="101" font-size="5" fill="${PAPER}" ${S}>${s.f.power ? 'POWER ON' : 'SWITCH BOX LOCKED'}</text>`; },
  logbook: () => room() + `<path d="M14 22h64v66H14zM82 22h64v66H82z" fill="${PAPER}" stroke="#c8bca0"/><path d="M80 22v66" stroke="#b8ac90" stroke-width="2"/>` +
    lines(['14 Oct 1952.', 'Glass falling. Big', 'blow by midnight.', 'Spare lamp key is', 'in the sea chest.', 'Chest word in', 'lamp code, as ever:'], 18, 32, 7.6, 5.2, INK, 'font-style="italic"') +
    WORD.map((n, i) => `<text x="88" y="${37 + i * 13}" font-size="5" fill="${INK}" ${S}>${i + 1}.</text>` + dots(n, 98, 35 + i * 13)).join('') + `<text x="140" y="84" font-size="5.6" text-anchor="end" fill="${INK}" ${S} font-style="italic">— R.A.</text>`,
  chest: s => room() + (s.f.chest ? `<path d="M30 52l8-30h84l8 30z" fill="${WOOD}" stroke="${DWOOD}" stroke-width="1.4"/><rect x="30" y="52" width="100" height="38" fill="${WOOD}" stroke="${DWOOD}" stroke-width="1.4"/><rect x="36" y="52" width="88" height="10" fill="#1a1008"/>` :
    `<path d="M30 50q50-22 100 0z" fill="${WOOD}" stroke="${DWOOD}" stroke-width="1.4"/><rect x="30" y="50" width="100" height="40" fill="${WOOD}" stroke="${DWOOD}" stroke-width="1.4"/><path d="M30 62h100" stroke="${DWOOD}" stroke-width="2"/>` +
      `<rect x="60" y="54" width="40" height="16" rx="2" fill="${BRASS}" stroke="${DBRASS}"/>` + rep(4, i => `<rect x="${63 + i * 9}" y="57" width="7" height="10" rx="1" fill="${INK}"/><text x="${66.5 + i * 9}" y="64.6" font-size="6" text-anchor="middle" fill="${PAPER}" ${M}>A</text>`)) +
    `<path d="M30 70h100M30 82h100" stroke="${DWOOD}" stroke-width=".8"/>`,
  shelf: s => `<rect width="160" height="110" fill="#3a2a1e"/>` + books(s.ar[4] || START) + `<rect y="92" width="160" height="6" fill="${WOOD}"/><rect y="98" width="160" height="12" fill="${DWOOD}"/>` +
    (s.f.shelf ? `<rect x="54" y="98" width="52" height="10" fill="#5a3a1e" stroke="${BRASS}"/><path d="M60 100h40" stroke="${PAPER}" stroke-width="2"/>` : ''),
  boat: s => `<rect width="160" height="110" fill="${s.done ? '#e8a878' : NIGHT}"/><rect y="56" width="160" height="54" fill="${s.done ? '#3a6a8a' : SEA}"/>` + (s.done ? '' : rep(10, i => `<path d="M${(i * 31) % 150} ${60 + (i * 7) % 40}q6-4 12 0" stroke="#6a8aa8" fill="none" opacity=".6"/>`)) +
    `<path d="M96 62h30l-4 7h-22z" fill="#d8d0c0"/><path d="M108 62V44l12 14z" fill="#e8e0d0"/><circle cx="108" cy="42" r="2" fill="${LAMP}"/>` + (s.done ? '' : `<circle cx="108" cy="42" r="6" fill="${LAMP}" opacity=".25"/>`) +
    `<path d="M18 70l10-6 8 5 10-7 9 8" stroke="#8a9aa8" fill="none" opacity=".5"/><rect x="0" y="0" width="160" height="110" fill="none" stroke="${WOOD}" stroke-width="10"/><path d="M80 5v100M5 55h150" stroke="${WOOD}" stroke-width="4"/>`,
  primer: () => `<rect width="160" height="110" fill="${PAPER}"/><text x="80" y="14" font-size="8" text-anchor="middle" fill="${INK}" ${D}>THE LAMP CODE</text>` +
    `<rect x="16" y="20" width="128" height="30" rx="4" fill="#1e2a3e"/>` + VAL.map((v, i) => lamp(32 + i * 24, 35, 8, i === 1 || i === 4) + `<text x="${32 + i * 24}" y="60" font-size="8" text-anchor="middle" fill="${INK}" ${D}>${v}</text>`).join('') +
    lines(['A lit lamp adds its number. A dark one adds nothing.', 'Each lamp is worth double the one on its right.', 'Above: 8 + 1 = 9.'], 12, 74, 9, 5.6) + `<text x="150" y="104" font-size="5" text-anchor="end" fill="${DBRASS}" ${S}>(over)</text>`,
  primerBack: () => `<rect width="160" height="110" fill="${PAPER}"/><text x="80" y="13" font-size="6.6" text-anchor="middle" fill="${INK}" ${D}>Worked out, for the new keeper</text>` +
    dots(13, 20, 26, 4.2, 12) + `<text x="82" y="28" font-size="6" fill="${INK}" ${S}>= 8 + 4 + 1 = 13 = M</text>` +
    lines(['Write lit as 1 and dark as 0, and 13 is 01101.', 'Computers count the same way, with switches.', 'Letters are numbers too: A is 1, B is 2 … Z is 26.', 'Five lamps can show every number from 0 to 31.'], 12, 42, 8.4, 5.3) +
    rep(26, i => `<text x="${12 + (i % 13) * 11}" y="${84 + Math.floor(i / 13) * 10}" font-size="4.6" fill="${INK}" ${M}>${String.fromCharCode(65 + i)}${i + 1}</text>`),
  key: () => `<rect width="160" height="110" fill="#1e2a3e"/><circle cx="44" cy="55" r="15" fill="none" stroke="${BRASS}" stroke-width="5"/><path d="M59 52h66v6h-5v10h-6v-6h-6v8h-6v-12H59z" fill="${BRASS}"/>` +
    `<text x="96" y="90" font-size="6" text-anchor="middle" fill="${PAPER}" ${S} font-style="italic">LAMP SWITCH · SPARE</text>`,
  chart: () => `<rect width="160" height="110" fill="#e8dcc0"/><path d="M0 70q30-10 50 4t50-6 60 10v32H0z" fill="#b8c8a0"/><path d="M0 0h160v40q-40 10-80 4T0 48z" fill="#a8c4d8" opacity=".6"/>` +
    rep(5, i => `<path d="M${30 + i * 24} 70v-16" stroke="${INK}" stroke-width="1.4"/><text x="${30 + i * 24}" y="50" font-size="6" text-anchor="middle" fill="${INK}" ${S} font-weight="700">${[11, 15, 19, 22, 26][i]}</text>`) +
    `<path d="M78 46q2-16 18-22" stroke="${RED}" stroke-width="1" fill="none" stroke-dasharray="2 2"/><text x="100" y="22" font-size="6.4" fill="${RED}" ${S} font-weight="700">KITTIWAKE</text>` +
    `<text x="10" y="96" font-size="5.4" fill="${INK}" ${S} font-style="italic">Boats ask “which berth?” Answer on the lamps. — R.A.</text><text x="10" y="12" font-size="6" fill="${INK}" ${D}>GANNET HARBOUR · BERTHS</text>`,
  cover: () => `<rect width="160" height="110" fill="${NIGHT}"/>` + rep(18, i => `<circle cx="${(i * 37) % 156 + 2}" cy="${(i * 13) % 40 + 3}" r=".7" fill="#fff" opacity=".6"/>`) +
    `<path d="M70 30l90-16v26z" fill="${LAMP}" opacity=".18"/><rect y="84" width="160" height="26" fill="${SEA}"/><path d="M58 92l6-60h16l6 60z" fill="#e8e0d0"/><path d="M60 72h24M62 52h20" stroke="${RED}" stroke-width="6"/>` +
    `<rect x="62" y="22" width="20" height="10" fill="#1e2a3e" stroke="${BRASS}"/>` + rep(5, i => lamp(64.5 + i * 3.8, 27, 1.5, [1, 0, 0, 1, 1][i])) + `<path d="M60 22h24l-12-8z" fill="${DARK}"/>`,
  dawn: () => A.boat({ done: true, f: {} }) + `<text x="80" y="100" font-size="6" text-anchor="middle" fill="#fff" ${S}>KITTIWAKE · BERTH 19</text>`
};

const nudge = f => !f.chest ? 'The Kittiwake circles beyond the reef, dark and patient. You will need the lamps lit before she can ask anything. Ruth’s logbook says where the spare key is.' :
  !f.power ? 'The Kittiwake is still waiting. You have the lamp key now: the switch box is on the lamp bar.' :
  !f.shelf ? 'The Kittiwake’s lamp blinks: a question. Ruth’s boats always ask the same thing: which berth? Ruth keeps her harbour chart somewhere on the tide-table shelf.' :
  'The Kittiwake is watching the lamp bar, waiting for a number.';
const nm = c => 'the ' + c.t.replace(/^The /, '').replace(/^Ruth’s /, 'Ruth’s ').replace(/^./, x => x.toLowerCase());

/* ---------- story-only sounds ---------- */
SFX.lampon = () => { tone(660, 0, .25, 'sine', .05); tone(990, .05, .3, 'sine', .03); };
SFX.horn = () => { tone(98, 0, 1.6, 'sawtooth', .03); tone(147, 0, 1.6, 'triangle', .03); };

CardEscape.run({
  id: 'lamp-code',
  title: 'The Lamp Code',
  tagline: 'A learning room about binary numbers',
  logo: '<svg viewBox="0 0 64 56" aria-hidden="true"><rect x="4" y="18" width="56" height="20" rx="4" fill="#1e2a3e" stroke="#c8a04a" stroke-width="2"/><circle cx="14" cy="28" r="4" fill="#ffd75a"/><circle cx="23" cy="28" r="4" fill="#3a465a"/><circle cx="32" cy="28" r="4" fill="#3a465a"/><circle cx="41" cy="28" r="4" fill="#ffd75a"/><circle cx="50" cy="28" r="4" fill="#ffd75a"/></svg>',
  mistakeWord: 'false',
  mistakeNoun: 'signals',
  ratingName: 'lamps',
  par: { mistakes: 2, hints: 3, minutes: 15 },
  noEffect: (a, b) => `You try ${nm(a)} with ${nm(b)}. Nothing happens. Outside, the wind leans on the glass.`,

  learn: {
    ideas: [
      'You read binary. Each lamp is worth double the one on its right (16, 8, 4, 2, 1), and a lit lamp adds its number. Computers do exactly this with switches: on is 1, off is 0.',
      'You turned numbers into letters (A = 1, B = 2 …). Computers store text the same way, as numbers, using a shared table. The real one is called Unicode, where A is 65.',
      'You put binary numbers in order. The leftmost digit is worth more than all the digits to its right together (16 is more than 8 + 4 + 2 + 1 = 15), so you compare from the left, like words in a dictionary.',
      'You wrote a number in binary: take the biggest lamp that fits, subtract it, and repeat with what is left. 19 = 16 + 2 + 1 = 10011.',
      'Five lamps give 32 patterns, the numbers 0 to 31. Every extra lamp doubles that. A byte is eight of them: 256 patterns, 0 to 255.'
    ],
    quiz: [
      { q: 'A row of lamps is worth 16, 8, 4, 2, 1. Which lamps are lit to show 6?', options: ['8 and 2', '4 and 2', '4, 1 and 1', '16 and 6'], a: 1, why: '4 + 2 = 6, so 00110. Each lamp is used at most once.' },
      { q: 'What number is 10010?', options: ['10', '12', '18', '2'], a: 2, why: 'The lit places are 16 and 2: 16 + 2 = 18.' },
      { q: 'Which of these is the biggest?', options: ['01111', '10000', '01011', '00111'], a: 1, why: '10000 is 16. 01111 is only 15: the leftmost place outweighs all the places to its right together.' },
      { q: 'How many different patterns can five lamps show, counting all of them dark?', options: ['5', '10', '25', '32'], a: 3, why: 'Each lamp doubles the count: 2 × 2 × 2 × 2 × 2 = 32, the numbers 0 to 31.' }
    ]
  },

  ambienceVolume: 1.4,
  ambience: s => s.done ? [
    { id: 'calm', type: 'noise', color: 'pink', filter: 'lowpass', freq: 500, gain: .03, swell: { rate: .1, depth: .5 } },
    { id: 'gulls', type: 'events', every: [4, 9], play: tone => { tone(1400, 0, .25, 'sine', .006, 1100); tone(1300, .3, .3, 'sine', .005, 1000); } }
  ] : [
    { id: 'wind', type: 'noise', color: 'pink', filter: 'bandpass', freq: 700, q: .7, gain: .05, swell: { rate: .13, depth: .6 } },
    { id: 'sea', type: 'noise', color: 'brown', freq: 220, gain: .08, swell: { rate: .07, depth: .5 } },
    { id: 'horn', type: 'events', every: [18, 30], play: tone => { tone(98, 0, 1.6, 'sawtooth', .006); tone(147, 0, 1.6, 'triangle', .006); } }
  ],

  start: { scene: 'A', dealt: [2, 3, 4, 5, 6, 7], hand: [7], say: 'The storm has the lighthouse by the shoulders. Beyond the reef, a single small light: the Kittiwake, waiting for Gannet Rock to tell her where to go.' },

  scenes: {
    A: { name: 'The watch room', cards: [2, 6, 3, 5, 4], desc: 'The watch room at the top of Gannet Rock: Ruth’s lamp bar, her desk and logbook, her sea chest, her shelf of tide tables, and the window on the bay.' }
  },

  cards: {
    2: { k: 'loc', t: 'Lamp bar', art: A.lampbar, d: s => s.done ? 'Three lamps lit: 16, 2 and 1. Nineteen.' : s.f.power ? 'Ruth’s signal bar: five lamps, worth 16, 8, 4, 2 and 1. The power is on.' : 'Ruth’s signal bar on the gallery: five lamps, each with its number engraved below it: 16, 8, 4, 2, 1. The switch box is locked.', chip: s => s.done ? ['ok', 'Signalled'] : s.f.power ? ['ok', 'Power on'] : ['', 'Locked'] },
    3: { k: 'loc', t: 'Ruth’s logbook', art: A.logbook, d: 'Ruth’s logbook, open at her last entry. The chest word is written in lamp code: a filled dot for a lit lamp, a ring for a dark one.' },
    4: { k: 'loc', t: 'Tide tables', art: A.shelf, d: s => s.f.shelf ? 'The tide tables, in order at last. A drawer has slid out under the shelf.' : 'Four volumes of tide tables, numbered on their spines in Ruth’s code: 1 for lit, 0 for dark. They have been put back in the wrong order, and Ruth was particular.', chip: s => s.f.shelf && ['ok', 'In order'] },
    5: { k: 'loc', t: 'Sea chest', art: A.chest, d: s => s.f.chest ? 'Ruth’s sea chest, open.' : 'Ruth’s sea chest, with a lock of four letter wheels.', chip: s => s.f.chest ? ['ok', 'Open'] : ['', 'Locked'] },
    6: { k: 'loc', t: 'The Kittiwake', art: A.boat, d: 'Through the window: the fishing boat Kittiwake, riding out the storm beyond the reef, waiting to be told which berth is safe.' },
    7: { k: 'clue', t: 'Ruth’s primer', art: A.primer, d: 'Ruth’s card for new keepers: how the lamp code works.', back: { art: A.primerBack, d: 'A worked example, and the alphabet by number.' } },
    9: { k: 'item', t: 'Lamp key', art: A.key, d: 'The spare key to the lamp bar’s switch box.' },
    10: { k: 'clue', t: 'Harbour chart', art: A.chart, d: 'Ruth’s chart of Gannet Harbour, with each boat’s berth marked.' }
  },

  panels: {
    2: s => !s.done && (!s.f.power ? { type: 'button', label: 'Switch on the lamps', run: g => { g.sfx('nope'); g.say('The switch box is locked. Ruth kept a spare key somewhere safe.'); } } :
      !s.f.shelf ? { type: 'button', label: 'Light a lamp', run: g => { g.sfx('nope'); g.say('Which number would you signal? Boats ask for their berth, and Ruth’s harbour chart has them. Find the chart first.'); } } :
      { type: 'search', prompt: 'Signal berth 19 to the Kittiwake: light the lamps that add up to exactly 19. Tap a lamp to light it.', spots: [0, 3, 4].map(i => ({ x: LX(i), y: 50, r: 11, sfx: 'lampon' })), tries: 3,
        nothing: 'Not that one. Its number would take you past 19, or there is nothing there. Start with the biggest lamp that fits.', fail: 'Wrong lamps flash out over the water. The Kittiwake swings toward the reef, then hesitates. Count again: the lit lamps must add up to exactly 19.',
        ok: g => { g.sfx('horn'); g.say('Sixteen, two and one blaze out over the water: nineteen.'); g.win(); } }),
    5: s => !s.f.chest && { type: 'code', chars: 'letters', answer: 'TIDE', prompt: 'Four letter wheels: Ruth’s chest word.', tryLabel: 'Open it', fail: 'The lock holds. Check one row of the logbook at a time: add up the lit lamps, then count that far into the alphabet (A = 1).',
      ok: g => { g.sfx('click'); g.f.chest = 1; g.deal([9]); g.say('T, I, D, E. The lid comes up: oilskins, a tin of biscuits, and on a hook inside the lid, the spare lamp key.'); } },
    4: s => !s.f.shelf && { type: 'arrange', art: shelfArt, strips: 4, start: START, okSound: 'click', prompt: 'Put the tide tables back in order: smallest number on the left.',
      ok: g => { g.f.shelf = 1; g.deal([10]); g.say('With the last volume in place, something clicks behind the shelf and a shallow drawer slides out: Ruth’s harbour chart.'); } },
    6: s => !s.done && { type: 'button', label: 'Watch the boat', run: g => { g.say(nudge(g.f)); } }
  },

  uses: {
    '9>2': g => { if (g.f.power) return g.say('The power is already on.'); g.sfx('click'); g.f.power = 1; g.drop(9); g.say('The key turns. The bar hums, all five lamps flicker once, then go dark again, ready.'); },
    '9>5': g => { g.sfx('nope'); g.say('It is the lamp bar’s key. It came out of the chest.'); },
    '10>2': g => { g.say(g.f.power ? 'The chart says berth 19. Open the lamp bar and light the lamps that make 19.' : 'The lamps have no power yet.'); },
    '7>3': g => { g.say('Hold the primer next to the logbook: each dot column is one lamp, worth 16, 8, 4, 2 and 1 from the left.'); }
  },

  hints: {
    5: ['The chest word is in Ruth’s logbook, in lamp code. Her primer says what each lamp is worth: 16, 8, 4, 2, 1 from the left.', 'Row 1 is lit, dark, lit, dark, dark: 16 + 4 = 20, and the 20th letter is T. Do the other rows the same way.', 'TIDE: 20, 9, 4, 5.'],
    4: ['The leftmost digit is worth the most (16), more than all the others together (8 + 4 + 2 + 1 = 15). Compare the volumes from the left, like words in a dictionary.', 'Their values: 00111 = 7, 01001 = 9, 01100 = 12, 10000 = 16.', 'Left to right: 00111, 01001, 01100, 10000. Tap two volumes to swap them.'],
    2: ['Use the lamp key on the lamp bar. Then find out which berth the Kittiwake needs: it is on Ruth’s harbour chart.', 'To make 19, start with the biggest lamp that fits: 16. That leaves 3. The biggest that fits in 3 is 2, which leaves 1.', 'Light 16, 2 and 1.']
  },
  solved: { 5: s => s.f.chest, 4: s => s.f.shelf, 2: s => s.done },

  intro: {
    art: A.cover,
    title: 'The Lamp Code',
    text: 'Gannet Rock lighthouse, October 1952. For thirty years the keeper, Ruth Ammon, has talked to boats with a bar of five lamps and a code of her own. Tonight Ruth is in hospital on the mainland, the radio is drowned, and the fishing boat Kittiwake is circling outside the reef, waiting to be told which berth is safe. You are the new keeper. Ruth left you her notes.',
    how: [
      ['M3 5h9v14H3zM12 9l6-3 3 12-6 3z', 'This is a learning room: every lock is opened with binary numbers, the way computers count. Ruth’s primer, in your hand, explains the code. Turn it over too.'],
      ['M4 12h12M12 6l6 6-6 6', 'Tap a card to look closer. Drag a card from your hand onto another to use them together.'],
      ['M12 3a5 5 0 0 1 5 5c0 4-5 5-5 9 0-4-5-5-5-9a5 5 0 0 1 5-5z', 'Hints explain the idea, not just the answer. Take the quick check before you play, and again at the end, to see what you learned.']
    ],
    button: 'Climb to the watch room'
  },
  end: {
    no: 11, title: 'Berth nineteen', art: A.dawn,
    text: 'Sixteen, two and one. Out on the water, the Kittiwake’s lamp blinks twice, understood, and she threads the gap in the reef and runs for berth 19. By dawn the storm has blown itself out, and the boat is tied up safe in the harbour below. On the mainland, someone reads Ruth the news. She is pleased you used her code.'
  }
});
