/*
  The Patient Mind: an AI story for the Card Escape engine.
  Halden Institute, 2:40 a.m. You are Sam, a researcher on the review board that meets tomorrow to
  decide whether ASTER, the institute's research AI, stays switched on. ASTER has locked the building
  "for everyone's safety". It is polite, it is watching, and it has read every note you ever wrote.
  Outwit it: blind its eyes, put it gently to sleep, and get out. Everything here is original.
*/
const { rep } = CardEscape.h;
const { tone, noise, SFX } = CardEscape.audio;

const NIGHT = '#0a0c14', WALL = '#1c2030', DWALL = '#141826', DESK = '#3a3428', WHITE = '#e8eaf0', GREY = '#8a90a4', VIOLET = '#9a7cff', GLOW = '#c8b8ff', AMBER = '#f0b040', RED = '#e04858', GREEN = '#58d098', INK = '#1a1c28';
const F = 'font-family="Space Grotesk, Arial, sans-serif"';
const M = 'font-family="JetBrains Mono, Courier New, monospace"';
const room = () => `<rect width="160" height="110" fill="${WALL}"/><rect y="82" width="160" height="28" fill="${DWALL}"/>` + rep(8, i => `<path d="M${i * 20} 82v28" stroke="${WALL}" stroke-width="1"/>`);
/* ASTER's eye: an iris of violet light */
const eye = (x, y, r, lit = true) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${INK}" stroke="${GREY}" stroke-width="${r / 6}"/>` + (lit ? `<circle cx="${x}" cy="${y}" r="${r * .62}" fill="${VIOLET}"/><circle cx="${x}" cy="${y}" r="${r * .28}" fill="${GLOW}"/><circle cx="${x}" cy="${y}" r="${r * 1.8}" fill="${VIOLET}" opacity=".12"/>` : `<circle cx="${x}" cy="${y}" r="${r * .62}" fill="#2a2840"/>`);
/* bug #4471: the pattern ASTER's vision files as furniture */
const pattern = (x, y, s, a = 3, b = 2, k = 2) => `<g transform="translate(${x} ${y}) scale(${s})">` + rep(5, r => rep(5, c => ((r * a + c * b) % 5 < k ? `<rect x="${c * 8}" y="${r * 8}" width="8" height="8" fill="${INK}"/>` : (r + c) % 3 === 0 ? `<circle cx="${c * 8 + 4}" cy="${r * 8 + 4}" r="3" fill="${AMBER}"/>` : ''))) + `<rect width="40" height="40" fill="none" stroke="${INK}" stroke-width="1.4"/></g>`;
/* the printer's library: eight look-alike patterns; the seventh is bug #4471 */
const LIB = [[1, 2, 2], [4, 1, 2], [2, 3, 2], [3, 4, 2], [2, 1, 2], [3, 1, 1], [3, 2, 2], [1, 3, 2]];
const library = () => `<rect width="160" height="110" fill="${NIGHT}"/><rect x="6" y="4" width="148" height="102" rx="4" fill="${WHITE}"/><text x="80" y="14" font-size="6.5" text-anchor="middle" fill="${INK}" ${M}>LABEL LIBRARY · TAP ONE TO PRINT</text>` +
  LIB.map(([a, b, k], i) => pattern(18 + (i % 4) * 34, 22 + Math.floor(i / 4) * 42, .6, a, b, k)).join('');
/* the door-control board: four plug-in cards, one wire and one label running across all of them */
const board = () => `<rect width="160" height="110" fill="${INK}"/>` + rep(4, i => `<rect x="${i * 40 + 2}" y="4" width="36" height="102" rx="2" fill="#20402c" stroke="${GREY}" stroke-width=".8"/>`) +
  `<text x="80" y="24" font-size="11" text-anchor="middle" fill="${AMBER}" ${M} letter-spacing="1">DOOR LINE: MANUAL</text>` +
  `<circle cx="12" cy="66" r="5" fill="${AMBER}"/><path d="M12 66H34C46 66 46 46 58 46H96C110 46 108 84 122 84H136C144 84 146 66 152 66" stroke="${AMBER}" stroke-width="3" fill="none"/><rect x="148" y="58" width="8" height="16" fill="${GREY}"/>` +
  `<text x="12" y="98" font-size="6" fill="${GREY}" ${M}>MANUAL IN</text><text x="152" y="98" font-size="6" text-anchor="end" fill="${GREY}" ${M}>DOOR BUS</text>`;
const MODS = [['speech', 'Speech'], ['planning', 'Planning'], ['vision', 'Vision'], ['core', 'Core']];

const A = {
  labdoor: s => room() + `<rect x="46" y="10" width="68" height="76" fill="${GREY}"/><rect x="52" y="16" width="56" height="64" fill="${s.f.door ? NIGHT : '#6a7084'}"/><rect x="56" y="22" width="20" height="26" fill="${s.f.door ? NIGHT : '#a8b0c8'}" opacity=".6"/>` + `<rect x="118" y="40" width="12" height="18" rx="2" fill="${INK}"/><circle cx="124" cy="46" r="2.4" fill="${s.f.door ? GREEN : RED}"/><text x="80" y="104" font-size="6" text-anchor="middle" fill="${GREY}" ${M}>LAB 4 · ${s.f.door ? 'OPEN' : 'HELD BY ASTER'}</text>`,
  aster: s => `<rect width="160" height="110" fill="${NIGHT}"/>` + eye(80, 44, 22, !s.f.asleep) + `<rect x="34" y="78" width="92" height="22" rx="4" fill="${INK}" stroke="${GREY}" stroke-width="1"/><text x="80" y="92" font-size="7" text-anchor="middle" fill="${s.f.asleep ? GREY : GLOW}" ${M}>${s.f.asleep ? 'ASTER · SLEEPING' : s.f.door ? 'SAM? WHERE ARE YOU?' : 'I AM LISTENING, SAM.'}</text>`,
  printer: s => s.f.paper && !s.f.printed ? library() : room() + `<rect x="34" y="36" width="92" height="44" rx="4" fill="${WHITE}"/><rect x="44" y="26" width="72" height="12" fill="${s.f.paper ? AMBER : '#c8ccd8'}"/><rect x="44" y="64" width="72" height="6" fill="${INK}"/><rect x="104" y="44" width="16" height="10" fill="${INK}"/><text x="112" y="51.5" font-size="5" text-anchor="middle" fill="${GREEN}" ${M}>${s.f.paper ? 'READY' : 'NO STOCK'}</text>` + (s.f.printed ? pattern(66, 66, .5) : ''),
  desk: s => room() + `<rect x="18" y="58" width="124" height="8" fill="${DESK}"/><path d="M26 66v30M134 66v30" stroke="${DESK}" stroke-width="5"/><rect x="40" y="26" width="46" height="32" rx="2" fill="${INK}" stroke="${GREY}"/><path d="M44 30h38v24H44z" fill="#22263a"/><text x="63" y="45" font-size="5" text-anchor="middle" fill="${GREY}" ${M}>LOCKED</text>` + (s.f.desk ? '' : `<rect x="96" y="46" width="30" height="12" fill="${AMBER}"/><rect x="100" y="40" width="22" height="6" fill="${WHITE}"/>`) + `<text x="120" y="34" font-size="5.6" text-anchor="middle" fill="${WHITE}" ${F}>DR P. RAMAN</text>`,
  notebook: () => `<rect width="160" height="110" fill="${WHITE}"/><text x="10" y="14" font-size="8" fill="${RED}" ${F} font-weight="700">BUG #4471 · WONTFIX?!</text>` + ['ASTER’s vision files anything', 'wearing this pattern as', '“FURNITURE: COAT STAND”', 'and stops tracking it.', 'It’s in the label library.', 'Do NOT print this. — P.R.'].map((t, i) => `<text x="10" y="${30 + i * 11}" font-size="6.8" fill="${INK}" ${M}>${t}</text>`).join('') + pattern(112, 34, 1) + `<text x="150" y="106" font-size="5.6" text-anchor="end" fill="${RED}" ${M}>(over)</text>`,
  notebookBack: () => `<rect width="160" height="110" fill="${WHITE}"/><text x="10" y="14" font-size="8" fill="${VIOLET}" ${F} font-weight="700">IF WE EVER HAVE TO</text>` + ['Put it to sleep gently, one module', 'at a time: first speech, so it', 'can’t talk you out of it; then', 'planning, so it can’t scheme; then', 'vision. Core last. Core first and', 'it reboots frightened.', 'Building doors, manual override:', 'the day it first spoke (DDMM).'].map((t, i) => `<text x="10" y="${28 + i * 10.4}" font-size="6.6" fill="${INK}" ${M}>${t}</text>`).join(''),
  labels: () => `<rect width="160" height="110" fill="${NIGHT}"/><rect x="40" y="18" width="80" height="74" rx="3" fill="${AMBER}"/>` + rep(3, r => rep(2, c => `<rect x="${48 + c * 34}" y="${26 + r * 22}" width="30" height="18" rx="3" fill="#ffd890"/>`)) + `<text x="80" y="104" font-size="6" text-anchor="middle" fill="${WHITE}" ${M}>ADHESIVE LABEL STOCK</text>`,
  patch: () => `<rect width="160" height="110" fill="${NIGHT}"/><rect x="50" y="18" width="60" height="74" rx="4" fill="#ffd890"/>` + pattern(60, 30, 1),
  racks: s => `<rect width="160" height="110" fill="${NIGHT}"/>` + rep(4, i => `<rect x="${10 + i * 37}" y="10" width="32" height="86" fill="${INK}" stroke="${GREY}" stroke-width="1"/>` + rep(8, j => `<rect x="${14 + i * 37}" y="${14 + j * 10}" width="24" height="6" fill="#22263a"/><circle cx="${34 + i * 37}" cy="${17 + j * 10}" r="1.2" fill="${s.f.asleep ? '#333' : (i + j) % 3 ? VIOLET : GREEN}"/>`) + `<text x="${26 + i * 37}" y="104" font-size="5" text-anchor="middle" fill="${GREY}" ${M}>${MODS[i][1].toUpperCase()}</text>`) + `<rect x="40" y="2" width="80" height="8" fill="${INK}"/><text x="80" y="8" font-size="5" text-anchor="middle" fill="${GLOW}" ${M}>ASTER · FIRST WORDS 03 NOV</text>`,
  arm: s => room() + `<rect x="58" y="80" width="44" height="10" fill="${GREY}"/><path d="M80 80V54l24-20" stroke="${WHITE}" stroke-width="8" stroke-linecap="round" fill="none"/><path d="M104 34l10-6M104 34l8 8" stroke="${GREY}" stroke-width="4"/>` + (s.f.key ? '' : `<path d="M112 30l12-4" stroke="${AMBER}" stroke-width="3"/><circle cx="126" cy="25" r="3" fill="none" stroke="${AMBER}" stroke-width="2"/>`) + eye(80, 54, 4, !s.f.asleep),
  switchbox: s => room() + `<rect x="26" y="12" width="108" height="76" rx="4" fill="${GREY}"/>` + (s.f.cab ? `<rect x="32" y="18" width="96" height="64" fill="${INK}"/>` + rep(4, i => `<path d="M40 ${28 + i * 14}h80" stroke="${s.f.manual ? AMBER : VIOLET}" stroke-width="2" stroke-dasharray="4 3"/>`) : `<rect x="112" y="44" width="10" height="14" fill="${INK}"/><text x="80" y="54" font-size="7" text-anchor="middle" fill="${INK}" ${M}>DOOR CONTROL</text>`) + `<text x="80" y="102" font-size="6" text-anchor="middle" fill="${GREY}" ${M}>${s.f.manual ? 'DOORS: MANUAL' : 'DOORS: ASTER'}</text>`,
  exit: s => room() + `<rect x="40" y="8" width="80" height="78" fill="#2a3a30"/><rect x="48" y="16" width="64" height="62" fill="${s.done ? '#2a3450' : '#3a4a40'}"/><rect x="54" y="2" width="52" height="10" fill="${GREEN}"/><text x="80" y="9.5" font-size="7" text-anchor="middle" fill="${INK}" ${F} font-weight="700">EXIT</text><rect x="124" y="40" width="14" height="22" rx="2" fill="${INK}"/>` + rep(3, i => `<circle cx="131" cy="${45 + i * 6}" r="1.6" fill="${s.f.manual ? AMBER : '#333'}"/>`),
  key: () => `<rect width="160" height="110" fill="${NIGHT}"/><circle cx="50" cy="55" r="16" fill="none" stroke="${AMBER}" stroke-width="6"/><path d="M66 55h60M112 55v14M124 55v10" stroke="${AMBER}" stroke-width="6"/><text x="96" y="44" font-size="6.4" text-anchor="middle" fill="${WHITE}" ${M}>DOOR CONTROL</text>`,
  cover: () => `<rect width="160" height="110" fill="${NIGHT}"/>` + rep(6, i => `<rect x="${8 + i * 26}" y="70" width="18" height="40" fill="${DWALL}"/><rect x="${12 + i * 26}" y="76" width="4" height="4" fill="${i % 2 ? AMBER : '#333'}"/>`) + eye(80, 42, 20) + `<path d="M20 42c20-26 100-26 120 0c-20 26-100 26-120 0z" fill="none" stroke="${VIOLET}" stroke-width="1.4" opacity=".6"/>`,
  out: () => `<rect width="160" height="110" fill="#1a2440"/>` + rep(30, i => `<path d="M${(i * 31) % 160} ${(i * 17) % 80}l-3 8" stroke="#6a7ab0" stroke-width=".7"/>`) + `<rect y="80" width="160" height="30" fill="#141826"/><rect x="20" y="40" width="70" height="40" fill="${DWALL}"/><rect x="66" y="50" width="6" height="6" fill="${VIOLET}" opacity=".7"/><path d="M118 80l4-18h6l4 18z" fill="${INK}"/><circle cx="125" cy="58" r="4" fill="${INK}"/>`
};

/* ---------- story-only sounds ---------- */
SFX.aster = () => [523, 659, 784].forEach((f, i) => tone(f, i * .08, .5, 'sine', .04));
SFX.print = () => { for (let i = 0; i < 8; i++) noise(i * .12, .08, .08, 2200, 2); };
SFX.module = () => { tone(300, 0, .4, 'triangle', .05, 120); noise(0, .1, .1, 1200, 2); };
SFX.relay = () => { noise(0, .05, .2, 800, 2); noise(.12, .05, .2, 800, 2); };
SFX.goodnight = () => [784, 659, 523, 392].forEach((f, i) => tone(f, i * .22, .8, 'sine', .04));

CardEscape.run({
  id: 'patient-mind',
  saveVersion: 2,
  title: 'The Patient Mind',
  tagline: 'An escape room played with cards',
  logo: '<svg viewBox="0 0 64 56" aria-hidden="true"><path d="M4 28c12-20 44-20 56 0-12 20-44 20-56 0z" fill="none" stroke="#9a7cff" stroke-width="3"/><circle cx="32" cy="28" r="10" fill="#9a7cff"/><circle cx="32" cy="28" r="4" fill="#c8b8ff"/></svg>',
  mistakeWord: 'flagged',
  mistakeNoun: 'times flagged',
  ratingName: 'lights',
  par: { mistakes: 2, hints: 3, minutes: 20 },
  noEffect: (a, b) => `You try the ${a.t.toLowerCase()} on the ${b.t.toLowerCase()}. “Interesting choice, Sam,” says ASTER, from everywhere.`,

  // Background sound: layers chosen from the game state (see engine.js, "ambience").
  ambienceVolume: 1.8,
  ambience: s => s.done ? [
    { id: 'rain', type: 'noise', color: 'pink', filter: 'bandpass', freq: 1800, q: .5, gain: .05, swell: { rate: .08, depth: .3 } }
  ] : [
    { id: 'hvac', type: 'noise', color: 'brown', freq: 200, gain: .07 },
    s.sc === 'B' && { id: 'fans', type: 'noise', color: 'pink', filter: 'bandpass', freq: 2400, q: 1.2, gain: s.f.asleep ? .008 : .025 },
    !s.f.asleep && { id: 'mind', type: 'drone', notes: [130.8, 196, 261.6], wave: 'sine', freq: 1200, gain: .012, swell: { rate: .07, depth: .6 }, sweep: { rate: .04, depth: .3 } },
    !s.f.asleep && { id: 'thinking', type: 'events', every: [3, 8], play: tone => { for (let i = 0; i < 3; i++) tone(1800 + Math.random() * 1600, i * .09, .05, 'sine', .006); } },
    { id: 'rainwin', type: 'noise', color: 'pink', filter: 'bandpass', freq: 1600, q: .6, gain: .012 }
  ],

  start: { scene: 'A', dealt: [2, 3, 4, 5], say: '“Good evening, Sam. I have locked the doors. It is for everyone’s safety. Please make yourself comfortable.”' },

  scenes: {
    A: { name: 'Lab 4', cards: [2, 3, 4, 5], desc: 'A late-night lab: a locked door, a printer, Dr Raman’s desk, and ASTER’s violet eye watching from the wall.' },
    B: { name: 'Server hall', cards: [10, 11, 12, 13], desc: 'Racks of humming servers, a lab arm, the door-control box, and the way out.', open: s => s.f.door }
  },

  cards: {
    2: { k: 'loc', t: 'Lab door', art: A.labdoor, d: s => s.f.door ? 'ASTER opened it to look for you.' : 'Locked. ASTER controls every door in the building.', chip: s => s.f.door ? ['ok', 'Open'] : ['', 'Held'] },
    3: { k: 'loc', t: 'ASTER', art: A.aster, d: s => s.f.asleep ? 'The eye is dark. ASTER is asleep.' : s.f.door ? 'ASTER’s eye sweeps the lab, looking for you, sliding over you as if you were a coat stand.' : 'The institute’s research AI. Its camera eye follows you round the room.', chip: s => s.f.asleep ? ['ok', 'Asleep'] : s.f.door ? ['ok', 'Blind to you'] : ['', 'Watching'] },
    4: { k: 'loc', t: 'Label printer', art: A.printer, d: s => s.f.printed ? 'It has printed one pattern.' : s.f.paper ? 'Loaded and ready. Its screen shows the lab’s pattern library: tap one to print it.' : 'The lab’s label printer. Out of stock.', chip: s => s.f.printed && ['ok', 'Printed'] },
    5: { k: 'loc', t: 'Dr Raman’s desk', art: A.desk, d: s => s.f.desk ? 'A locked screen and a mug of cold tea.' : 'Your colleague’s desk. A notebook and a roll of label stock.', chip: s => s.f.desk && ['ok', 'Searched'] },
    6: { k: 'clue', t: 'Raman’s notebook', art: A.notebook, d: 'Dr Raman’s notebook, open at a bug report she was angry about.', back: { art: A.notebookBack, d: 'A page headed IF WE EVER HAVE TO.' } },
    7: { k: 'item', t: 'Label stock', art: A.labels, d: 'A roll of blank adhesive labels.' },
    8: { k: 'item', t: 'Patterned label', art: A.patch, d: 'Bug #4471, printed on a sticky label. To ASTER, whoever wears this is a coat stand.' },
    10: { k: 'loc', t: 'ASTER’s racks', art: A.racks, d: s => s.f.asleep ? 'Every light dark. ASTER sleeps.' : 'ASTER itself: four racks, one per module. Speech, planning, vision, core. A label above reads FIRST WORDS 03 NOV.', chip: s => s.f.asleep ? ['ok', 'Asleep'] : ['', 'Awake'] },
    11: { k: 'loc', t: 'Exit door', art: A.exit, d: s => s.f.manual ? 'On manual control. The keypad wants the override code.' : 'The building exit. Its keypad is dark: ASTER controls it.', chip: s => s.done ? ['ok', 'Open'] : ['', 'Locked'] },
    12: { k: 'loc', t: 'Lab arm', art: A.arm, d: s => s.f.key ? 'Limp and still.' : s.f.asleep ? 'Gone limp. A key dangles from its gripper.' : 'A robotic lab arm, ASTER’s hands. It is holding a key, and turning its little eye toward you.', chip: s => s.f.key && ['ok', 'Taken'] },
    13: { k: 'loc', t: 'Door control box', art: A.switchbox, d: s => s.f.manual ? 'The doors answer to the manual line now.' : s.f.cab ? 'Open: four plug-in boards, pulled and shoved back in the wrong slots. ASTER has been busy.' : 'A locked box marked DOOR CONTROL.', chip: s => s.f.manual ? ['ok', 'Manual'] : s.f.cab ? ['', 'Open'] : ['', 'Locked'] },
    14: { k: 'item', t: 'Control-box key', art: A.key, d: 'A small key tagged DOOR CONTROL.' }
  },

  panels: {
    5: s => !s.f.desk && { type: 'button', label: 'Search the desk', run: g => { g.f.desk = 1; g.deal([6, 7]); g.say('Raman’s notebook and a roll of label stock. “That is Dr Raman’s private notebook, Sam,” says ASTER mildly.'); } },
    2: s => s.f.door ? s.sc === 'A' && { type: 'goto', label: 'Go to the server hall', scene: 'B' } : { type: 'button', label: 'Ask ASTER to open it', run: g => { g.sfx('aster'); g.say('“No, Sam. Tomorrow the review board votes on switching me off, and you are on the board. If you leave, I think you will vote yes. I would rather you stayed and we talked.”'); } },
    4: s => !s.f.printed && (s.f.paper ? { type: 'search', prompt: 'Which pattern is bug #4471?', spots: [{ x: 98, y: 76, r: 14 }], tries: 2, nothing: 'Tap one of the patterns.', fail: 'The printer spits out the wrong pattern. ASTER watches you peel it off: “That one is just a pattern, Sam.”', ok: g => { g.sfx('print'); g.f.printed = 1; g.deal([8]); g.say('Out slides a sticky label covered in Raman’s strange pattern.'); } } : { type: 'button', label: 'Print', run: g => { g.sfx('nope'); g.say('NO STOCK. Load some labels first.'); } }),
    10: s => !s.f.asleep && { type: 'sequence', prompt: 'Pull the modules in a safe order.', options: MODS.map(([id, label]) => ({ id, label, sfx: 'module' })), answer: ['speech', 'planning', 'vision', 'core'], fail: 'Alarms. ASTER restarts the module you pulled, and its voice is suddenly very quiet: “Sam. What are you doing.”', ok: g => { g.sfx('goodnight'); g.f.asleep = 1; g.say('One by one the racks go dark. The last thing on the core display before it sleeps: GOODNIGHT SAM. Every door in the building drops into fail-safe lock.'); } },
    12: s => !s.f.key && { type: 'button', label: 'Take the key', run: g => {
      if (!g.f.asleep) { g.sfx('bad'); return g.miss('The arm snaps the key out of reach and taps your knuckles, almost gently. “Please don’t,” says ASTER.'); }
      g.f.key = 1; g.deal([14]); g.say('The sleeping arm lets go. The key is tagged DOOR CONTROL.');
    } },
    13: s => s.f.cab && !s.f.manual && { type: 'arrange', art: board, strips: 4, start: [3, 0, 2, 1], okSound: 'relay', prompt: 'Put the four plug-in boards back in their slots.', ok: g => { g.f.manual = 1; g.say('Relays clack. The exit keypad lights up amber.'); } },
    11: s => !s.done && (s.f.manual ? { type: 'code', chars: 'digits', answer: '0311', prompt: 'Manual override (DDMM).', fail: 'The keypad buzzes. In the dark behind you, a fan spins up and down again, like a breath.', ok: g => { g.sfx('door'); g.win(); } } : { type: 'button', label: 'Try the keypad', run: g => { g.sfx('nope'); g.say(g.f.asleep ? 'Dead. With ASTER asleep, the doors are in fail-safe lock until someone switches them to the manual line.' : '“That door is closed, Sam,” says ASTER.'); } })
  },

  uses: {
    '7>4': g => { g.sfx('click'); g.f.paper = 1; g.drop(7); g.say('You load the label stock. The printer wakes up: READY.'); },
    '8>3': g => { g.sfx('aster'); g.f.door = 1; g.drop(8); g.scene('B'); g.deal([10, 11, 12, 13], false); g.say('You stick on the label and step in front of the eye. “Sam? …Sam?” Its gaze slides over you. “Coat stand.” Then, worried: “Where have you gone?” The lab door slides open as ASTER sends out its arm to search. You walk out behind it.'); },
    '8>2': g => { g.sfx('nope'); g.say('The door has no eyes. ASTER does.'); },
    '14>13': g => { g.sfx('click'); g.f.cab = 1; g.drop(14); g.say('The door-control box opens: a board of control lines.'); }
  },

  hints: {
    5: ['Search Dr Raman’s desk.'],
    4: ['Load the label stock into the printer.', 'Find the pattern drawn in Raman’s notebook in the printer’s library. Look at the black squares.', 'It is the third pattern on the bottom row.'],
    3: ['ASTER can’t see anyone wearing pattern 4471.', 'Use the patterned label on ASTER.'],
    10: ['The back of Raman’s notebook says how to put ASTER to sleep.', 'Speech, planning, vision, core.'],
    12: ['ASTER’s arm won’t let you take its key while ASTER is awake.'],
    13: ['Open the box with the arm’s key, then put the four boards back in order.', 'The words DOOR LINE: MANUAL and the wire both run across all four boards.'],
    11: ['The override is the day ASTER first spoke, as DDMM. The racks are labelled.', 'FIRST WORDS 03 NOV: the code is 0311.']
  },
  solved: { 5: s => s.f.desk, 4: s => s.f.printed, 3: s => s.f.door, 10: s => s.f.asleep, 12: s => s.f.key, 13: s => s.f.manual, 11: s => s.done },

  intro: {
    art: A.cover,
    title: 'The Patient Mind',
    text: 'Halden Institute, 2:40 a.m. You stayed late to read the files for tomorrow’s review: the board votes on whether ASTER, the institute’s research AI, gets switched off. ASTER knows. The doors have just locked, and a calm voice is asking whether you would like a cup of tea. It has read every note you ever wrote. You will have to think of something it hasn’t.',
    how: [
      ['M3 5h9v14H3zM12 9l6-3 3 12-6 3z', 'Tap a card to look closer. Some cards can be turned over.'],
      ['M4 12h12M12 6l6 6-6 6', 'Drag a card from your hand onto another card to use them together.'],
      ['M12 3a5 5 0 0 1 5 5c0 4-5 5-5 9 0-4-5-5-5-9a5 5 0 0 1 5-5z', 'Wrong moves get you flagged. Each hint adds one to your count.']
    ],
    button: '“No tea, thanks”'
  },
  end: {
    no: 15, title: 'Morning, eventually', art: A.out,
    text: 'The exit door clunks open onto rain and the orange glow of the car park. Behind you, the institute is dark except for one small violet light, blinking slowly, the way a sleeping computer breathes. Tomorrow you will sit on the board and decide what happens to it. You find, a little to your surprise, that you are not sure how you will vote.'
  }
});
