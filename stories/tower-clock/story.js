/*
  The Tower Clock: a learning room about levers and gears, for the Card Escape engine.
  Stannard town hall, New Year's Eve 1899. The clockmaker, Agnes Pell, is in bed with flu, and the tower clock
  has stopped at a quarter past eleven. You balance a lever to open the trapdoor, work out how many teeth the
  missing hour wheel needs, and check which way every wheel of the bell train turns before you ring midnight.
  Each lock is a real piece of mechanics, so playing it is the lesson. Everything here is original.
*/
const { rep } = CardEscape.h;
const { tone, noise, SFX } = CardEscape.audio;

const NIGHT = '#141826', STONE = '#4a4640', DSTONE = '#34302c', BRASS = '#d0a040', DBRASS = '#8a6420', STEEL = '#8a929a';
const PAPER = '#f2ead6', INK = '#221c14', RED = '#b8402c', WOOD = '#7a5030', DWOOD = '#4a3018', CHALK = '#f4f4f0';
const D = 'font-family="Fraunces, Georgia, serif"';
const S = 'font-family="Work Sans, Arial, sans-serif"';

const lines = (rows, x, y0, dy, size, fill = INK, extra = '') => rows.map((t, i) => `<text x="${x}" y="${y0 + i * dy}" font-size="${size}" fill="${fill}" ${S} ${extra}>${t}</text>`).join('');
const label = (x, y, t, size = 4.6, fill = INK, anchor = 'middle') => `<text x="${x}" y="${y}" font-size="${size}" text-anchor="${anchor}" fill="${fill}" ${S} font-weight="700" stroke="${PAPER}" stroke-width="1.4" paint-order="stroke">${t}</text>`;
/* a toothed wheel: n teeth on radius r */
const gear = (x, y, r, n, fill = BRASS, stroke = DBRASS, op = 1) => {
  const pts = rep(n * 2, k => { const a = Math.PI * k / n, rr = k % 2 ? r : r + Math.min(2, r * .18); return `${k ? 'L' : 'M'}${(x + rr * Math.cos(a)).toFixed(1)} ${(y + rr * Math.sin(a)).toFixed(1)}`; });
  return `<path d="${pts}Z" fill="${fill}" stroke="${stroke}" stroke-width=".6" opacity="${op}"/><circle cx="${x}" cy="${y}" r="${Math.max(1.4, r * .16)}" fill="${stroke}"/>`;
};
const arrowArc = (x, y, r, cw, col) => { const a0 = -150, a1 = -30, p = a => [(x + r * Math.cos(a * Math.PI / 180)).toFixed(1), (y + r * Math.sin(a * Math.PI / 180)).toFixed(1)], [x0, y0] = cw ? p(a0) : p(a1), [x1, y1] = cw ? p(a1) : p(a0);
  const ae = (cw ? a1 : a0) * Math.PI / 180, dx = cw ? -Math.sin(ae) : Math.sin(ae), dy = cw ? Math.cos(ae) : -Math.cos(ae), nx2 = Math.cos(ae), ny2 = Math.sin(ae), f = v => (+v).toFixed(1);
  const head = `M${f(+x1 + dx * 3.2)} ${f(+y1 + dy * 3.2)}L${f(+x1 + nx2 * 2.2)} ${f(+y1 + ny2 * 2.2)}L${f(+x1 - nx2 * 2.2)} ${f(+y1 - ny2 * 2.2)}Z`;
  return `<path d="M${x0} ${y0}A${r} ${r} 0 0 ${cw ? 1 : 0} ${x1} ${y1}" stroke="${col}" stroke-width="1.4" fill="none"/><path d="${head}" fill="${col}"/>`; };
/* light labels for the dark cards */
const tag = (x, y, t, size = 4.8, anchor = 'middle') => `<text x="${x}" y="${y}" font-size="${size}" text-anchor="${anchor}" fill="${PAPER}" ${S} font-weight="700">${t}</text>`;

/* ---------- the lever: the trapdoor's chain pulls 30 kg at notch 1; Agnes's sandbag is 6 kg ---------- */
const PIV = 44, NOTCH = 16, ANSWER_NOTCH = 5;
const nx = k => PIV + k * NOTCH;

/* ---------- the bell train: A is the crank; C sits on B's arbor; F lifts the hammer ---------- */
const TRAIN = { A: [20, 82, 12], B: [44, 64, 18], C: [44, 64, 7], D: [63, 64, 12], E: [80, 47, 12], F: [106, 47, 14] };
const TEETH = { A: 12, B: 30, C: 12, D: 20, E: 20, F: 24 };
/* which way each wheel turns when the crank turns clockwise: true is clockwise */
const CW = { A: true, B: false, C: false, D: true, E: false, F: true };

/* clock hands: h in hours, m in minutes */
const hands = (cx, cy, r, h, m, loose) => { const ma = m * 6, ha = loose ? 180 : (h % 12) * 30 + m / 2;
  return `<path d="M${cx} ${cy}L${cx + r * .55 * Math.sin(ha * Math.PI / 180)} ${cy - r * .55 * Math.cos(ha * Math.PI / 180)}" stroke="${INK}" stroke-width="${r * .08}" stroke-linecap="round"/>` +
    `<path d="M${cx} ${cy}L${cx + r * .85 * Math.sin(ma * Math.PI / 180)} ${cy - r * .85 * Math.cos(ma * Math.PI / 180)}" stroke="${INK}" stroke-width="${r * .05}" stroke-linecap="round"/><circle cx="${cx}" cy="${cy}" r="${r * .06}" fill="${INK}"/>`; };
const face = (cx, cy, r) => `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${PAPER}" stroke="${DBRASS}" stroke-width="${r * .08}"/>` +
  rep(12, i => { const a = i * Math.PI / 6; return `<path d="M${(cx + r * .78 * Math.sin(a)).toFixed(1)} ${(cy - r * .78 * Math.cos(a)).toFixed(1)}L${(cx + r * .92 * Math.sin(a)).toFixed(1)} ${(cy - r * .92 * Math.cos(a)).toFixed(1)}" stroke="${INK}" stroke-width="${i % 3 ? r * .03 : r * .07}"/>`; });

const A = {
  beam: s => { const tilt = s.f.trap ? 0 : -4;
    return `<rect width="160" height="110" fill="${STONE}"/>` + rep(6, i => `<path d="M0 ${i * 20 + 8}h160" stroke="${DSTONE}"/>`) + `<rect y="92" width="160" height="18" fill="${DWOOD}"/>` +
      (s.f.trap ? `<path d="M6 92l18-30" stroke="${WOOD}" stroke-width="5"/><rect x="0" y="92" width="34" height="6" fill="#0a0806"/>` : `<rect x="2" y="88" width="34" height="5" fill="${WOOD}" stroke="${DWOOD}"/>`) +
      `<path d="M${nx(-1)} 50V${s.f.trap ? 64 : 88}" stroke="${STEEL}" stroke-width="1.2" stroke-dasharray="2 1"/>` + label(nx(-1) - 7, 74, '30 kg', 5, INK, 'middle') +
      `<g transform="rotate(${tilt} ${PIV} 50)"><rect x="${nx(-1) - 4}" y="47" width="${nx(6) - nx(-1) + 8}" height="5" rx="1" fill="${WOOD}" stroke="${DWOOD}"/>` +
      [1, 2, 3, 4, 5, 6].map(k => `<path d="M${nx(k)} 52v4" stroke="${INK}" stroke-width="1.2"/><text x="${nx(k)}" y="44" font-size="6" text-anchor="middle" fill="${PAPER}" ${D}>${k}</text>`).join('') +
      `<path d="M${nx(-1)} 52v4" stroke="${INK}" stroke-width="1.2"/><text x="${nx(-1)}" y="44" font-size="6" text-anchor="middle" fill="${PAPER}" ${D}>1</text>` +
      (s.f.trap ? `<path d="M${nx(ANSWER_NOTCH)} 56v10" stroke="${STEEL}"/><rect x="${nx(ANSWER_NOTCH) - 6}" y="66" width="12" height="12" rx="3" fill="#c8b48a" stroke="${DWOOD}"/>` : '') + `</g>` +
      `<path d="M${PIV} 52l-7 40h14z" fill="${DSTONE}" stroke="#222"/>` +
      (s.f.trap ? '' : `<path d="M150 20v40" stroke="${STEEL}"/><rect x="144" y="60" width="12" height="12" rx="3" fill="#c8b48a" stroke="${DWOOD}"/>`) + label(150, s.f.trap ? 16 : 84, s.f.trap ? '' : '6 kg', 5) +
      `<text x="80" y="104" font-size="4.8" text-anchor="middle" fill="${PAPER}" ${S}>trapdoor side</text>`; },
  notebook: () => `<rect width="160" height="110" fill="${PAPER}"/><text x="80" y="12" font-size="7" text-anchor="middle" fill="${INK}" ${D}>Rules of the trade</text>` +
    `<path d="M14 30h56" stroke="${WOOD}" stroke-width="2.4"/><path d="M42 31l-4 8h8z" fill="${INK}"/><rect x="18" y="32" width="8" height="7" fill="${STEEL}"/><rect x="56" y="32" width="10" height="9" fill="${STEEL}"/>` +
    `<text x="22" y="46" font-size="4" text-anchor="middle" fill="${INK}" ${S}>2 kg at 3</text><text x="61" y="48" font-size="4" text-anchor="middle" fill="${INK}" ${S}>3 kg at 2</text>` +
    lines(['A lever balances when', 'weight × distance is the', 'same on both sides:', '2 × 3 = 3 × 2.'], 76, 24, 6.6, 4.6) +
    gear(30, 74, 6, 12) + gear(54, 74, 18, 36, '#e0b860') + label(30, 86, '12', 4.4) + label(54, 98, '36', 4.4) +
    lines(['A wheel of 12 teeth driving', 'one of 36 turns it 3 times', 'slower, and 3 times harder.', 'Teeth ÷ teeth = how much', 'slower.'], 76, 64, 6.6, 4.6) +
    `<text x="150" y="105" font-size="4.4" text-anchor="end" fill="${DBRASS}" ${S}>(over) — A.P.</text>`,
  notebookBack: () => `<rect width="160" height="110" fill="${PAPER}"/><text x="80" y="12" font-size="7" text-anchor="middle" fill="${INK}" ${D}>Which way does it turn?</text>` +
    gear(24, 36, 10, 16) + gear(44, 36, 8, 12) + gear(62, 36, 8, 12) + arrowArc(24, 36, 14, true, RED) + arrowArc(44, 36, 12, false, RED) + arrowArc(62, 36, 12, true, RED) +
    lines(['Wheels that mesh turn', 'opposite ways.'], 80, 32, 6.6, 4.8) +
    gear(34, 76, 16, 30, '#e0b860') + gear(34, 76, 7, 12) + arrowArc(34, 76, 21, false, RED) + arrowArc(34, 76, 10, false, '#3a6aa0') +
    lines(['Two wheels on one arbor', '(the same axle) turn', 'together, the same way.', '', 'The hour hand goes round once', 'while the minute hand goes', 'round 12 times.'], 64, 66, 6.2, 4.6),
  face: s => { const t = s.done ? [12, 0] : s.f.wheel ? [11, 59] : [11, 15];
    return `<rect width="160" height="110" fill="${NIGHT}"/>` + rep(12, i => `<circle cx="${(i * 41) % 156 + 2}" cy="${(i * 17) % 30 + 3}" r=".6" fill="#fff" opacity=".5"/>`) +
      `<rect x="44" y="6" width="72" height="104" fill="${STONE}"/><path d="M40 6h80l-40-6z" fill="${DSTONE}"/>` + face(80, 46, 28) + hands(80, 46, 28, t[0], t[1], !s.f.wheel) +
      `<rect x="0" y="94" width="160" height="16" fill="#0c0e16"/>` + rep(16, i => `<circle cx="${6 + i * 10}" cy="${98 + (i % 3)}" r="2.6" fill="#2a2e3a"/>`) + `<text x="80" y="88" font-size="5" text-anchor="middle" fill="${PAPER}" ${S}>STANNARD · 1899</text>`; },
  motion: s => `<rect width="160" height="110" fill="${DSTONE}"/><circle cx="80" cy="55" r="48" fill="#2a2622" stroke="${DBRASS}"/>` +
    (s.f.wheel ? gear(80, 55, 19, 40, '#e0b860') : `<circle cx="80" cy="55" r="19" fill="none" stroke="${PAPER}" stroke-width=".8" stroke-dasharray="2 2"/><path d="M66 70l3-2 1 3zM94 38l2 3-3 0z" fill="${BRASS}"/>`) +
    gear(80, 55, 6, 12) + gear(104, 55, 18, 36, '#c89838') + gear(104, 55, 5, 10) +
    tag(80, 11, 'cannon pinion: 12 teeth (minute hand)') + `<path d="M80 13v35" stroke="${PAPER}" stroke-width=".5"/>` +
    tag(150, 86, 'minute wheel: 36', 4.8, 'end') + `<path d="M130 82l-12-12" stroke="${PAPER}" stroke-width=".5"/>` + tag(150, 28, 'minute pinion: 10', 4.8, 'end') + `<path d="M126 31l-19 21" stroke="${PAPER}" stroke-width=".5"/>` +
    tag(8, 96, s.f.wheel ? 'hour wheel: 40 (hour hand)' : 'hour wheel: ? (hour hand)', 4.8, 'start') + `<path d="M40 92l24-20" stroke="${PAPER}" stroke-width=".5"/>`,
  engine: s => `<rect width="160" height="110" fill="${STONE}"/><rect y="84" width="160" height="26" fill="${DWOOD}"/><rect x="10" y="78" width="140" height="8" fill="${WOOD}"/>` +
    `<circle cx="58" cy="44" r="32" fill="#c8a050" stroke="${DBRASS}" stroke-width="1.4"/>` + [28, 22, 16, 10].map((r, j) => rep([60, 48, 40, 30][j], i => { const a = i * 2 * Math.PI / [60, 48, 40, 30][j]; return `<circle cx="${(58 + r * Math.cos(a)).toFixed(1)}" cy="${(44 + r * Math.sin(a)).toFixed(1)}" r=".5" fill="${DBRASS}"/>`; })).join('') +
    `<path d="M58 44L92 22" stroke="${STEEL}" stroke-width="2"/><rect x="96" y="30" width="40" height="40" fill="#5a5650" stroke="#222"/><circle cx="116" cy="50" r="10" fill="${STEEL}" stroke="#333"/>` + gear(116, 50, 8, 24, '#e8c070', DBRASS, s.f.cut ? 1 : .35) +
    `<text x="58" y="94" font-size="5" text-anchor="middle" fill="${PAPER}" ${S}>dividing plate</text><text x="116" y="94" font-size="5" text-anchor="middle" fill="${PAPER}" ${S}>cutter</text>`,
  train: s => `<rect width="160" height="110" fill="${DSTONE}"/>` + rep(5, i => `<path d="M0 ${i * 24 + 10}h160" stroke="${STONE}" stroke-width=".6"/>`) +
    `<path d="M106 47L134 24" stroke="${STEEL}" stroke-width="2"/><circle cx="136" cy="22" r="3" fill="${STEEL}"/><path d="M128 6q12-4 24 0l4 20h-32z" fill="${BRASS}" stroke="${DBRASS}"/>` +
    Object.entries(TRAIN).map(([k, [x, y, r]]) => gear(x, y, r, TEETH[k], k === 'C' ? '#c8c0a8' : k === 'A' ? '#b0a890' : BRASS, DBRASS, k === 'B' ? .5 : 1)).join('') +
    `<path d="M20 82L6 100" stroke="${STEEL}" stroke-width="2.4"/><rect x="2" y="98" width="10" height="5" rx="1" fill="${WOOD}"/>` + arrowArc(20, 82, 17, true, CHALK) +
    Object.entries(TRAIN).map(([k, [x, y, r]]) => label(k === 'C' ? x : k === 'B' ? x - 12 : x, k === 'C' ? y + 2 : k === 'B' ? y - 8 : y + 2, k, 6)).join('') +
    (s.done ? ['D', 'F'].map(k => arrowArc(TRAIN[k][0], TRAIN[k][1], TRAIN[k][2] + 4, true, CHALK)).join('') : '') +
    `<text x="4" y="10" font-size="4.6" fill="${PAPER}" ${S}>crank A · C is fixed on B’s arbor, in front of B</text><text x="4" y="17" font-size="4.6" fill="${PAPER}" ${S}>D meshes with C, not B · F lifts the hammer</text>`,
  wheel: () => `<rect width="160" height="110" fill="#2a2622"/>` + gear(80, 55, 38, 40, '#e8c070') + `<circle cx="80" cy="55" r="12" fill="#2a2622" stroke="${DBRASS}"/><text x="80" y="104" font-size="5.4" text-anchor="middle" fill="${PAPER}" ${S}>NEW HOUR WHEEL · 40 TEETH</text>`,
  cover: () => `<rect width="160" height="110" fill="${NIGHT}"/>` + rep(20, i => `<circle cx="${(i * 37) % 156 + 2}" cy="${(i * 13) % 50 + 3}" r=".7" fill="#fff" opacity=".6"/>`) +
    `<rect x="60" y="16" width="40" height="94" fill="${STONE}"/><path d="M56 16h48l-24-14z" fill="${DSTONE}"/>` + face(80, 40, 15) + hands(80, 40, 15, 11, 15, true) +
    `<rect y="96" width="160" height="14" fill="#0c0e16"/>` + rep(10, i => `<circle cx="${10 + i * 16}" cy="98" r="3" fill="#2a2e3a"/>`),
  midnight: () => `<rect width="160" height="110" fill="${NIGHT}"/>` + rep(24, i => `<circle cx="${(i * 37) % 156 + 2}" cy="${(i * 13) % 60 + 3}" r=".7" fill="#fff" opacity=".7"/>`) +
    `<rect x="60" y="16" width="40" height="94" fill="${STONE}"/><path d="M56 16h48l-24-14z" fill="${DSTONE}"/>` + face(80, 40, 15) + hands(80, 40, 15, 12, 0) +
    rep(8, i => `<path d="M${20 + i * 17} ${60 - (i % 3) * 8}l2-6 2 6-6-3h8z" fill="${['#ffd75a', '#f08aa0', '#8ad0f0'][i % 3]}"/>`) +
    `<rect y="96" width="160" height="14" fill="#0c0e16"/>` + rep(10, i => `<circle cx="${10 + i * 16}" cy="98" r="3" fill="#3a3e4a"/>`) + `<text x="80" y="92" font-size="6" text-anchor="middle" fill="${PAPER}" ${D}>1900</text>`
};

const nm = c => 'the ' + c.t.replace(/^The /, '').replace(/^Agnes’s /, 'Agnes’s ').replace(/^./, x => x.toLowerCase());

SFX.bell = () => { [0, 1.4].forEach(d => { tone(392, d, 2.6, 'sine', .05); tone(588, d, 1.6, 'sine', .02); tone(784, d, 1, 'triangle', .01); }); };
SFX.cut = () => { noise(0, .5, .04, 3000, 2, 'bandpass'); noise(.5, .4, .03, 2400, 2, 'bandpass'); };

CardEscape.run({
  id: 'tower-clock',
  title: 'The Tower Clock',
  tagline: 'A learning room about levers and gears',
  logo: '<svg viewBox="0 0 64 56" aria-hidden="true"><circle cx="32" cy="28" r="20" fill="#f2ead6" stroke="#d0a040" stroke-width="3"/><path d="M32 28V14M32 28l8 5" stroke="#221c14" stroke-width="2.6" stroke-linecap="round"/></svg>',
  mistakeWord: 'wrong',
  mistakeNoun: 'moves',
  ratingName: 'bells',
  par: { mistakes: 2, hints: 3, minutes: 15 },
  noEffect: (a, b) => `You try ${nm(a)} with ${nm(b)}. Nothing happens. Below, the crowd in the square is getting louder.`,

  learn: {
    ideas: [
      'A lever balances when weight × distance is the same on both sides of the pivot (engineers call this turning effect a moment, or torque). A small weight far out balances a big one close in: 6 kg × 5 = 30 kg × 1. That is why a long crowbar makes a heavy lid easy.',
      'Gears trade speed for force. A small wheel driving a big one turns it more slowly but more strongly, by the ratio of their teeth: 12 teeth driving 36 is 3 times slower.',
      'Ratios multiply along a gear train. A clock’s motion work slows the hour hand 3 times and then 4 times more: 3 × 4 = 12, so the hour hand goes round once for every 12 turns of the minute hand.',
      'Wheels that mesh turn opposite ways, but wheels fixed on the same arbor (axle) turn together. Engineers check the direction of every wheel before they connect a train, or something jams.',
      'The same ideas run bicycles, car gearboxes, cranes, wind-up toys and the hard-disk arm in a computer.'
    ],
    quiz: [
      { q: 'A 4 kg weight hangs 3 notches left of a pivot. Where must a 6 kg weight hang on the right to balance it?', options: ['1 notch', '2 notches', '3 notches', '4 notches'], a: 1, why: '4 × 3 = 12, and 6 × 2 = 12.' },
      { q: 'A 10-tooth gear drives a 30-tooth gear. The small one turns 6 times. How many times does the big one turn?', options: ['2', '3', '18', '60'], a: 0, why: '30 ÷ 10 = 3, so the big gear turns 3 times slower: 6 ÷ 3 = 2.' },
      { q: 'Three gears in a row, each meshing with the next. The first turns clockwise. Which way does the third turn?', options: ['Clockwise', 'Anticlockwise', 'It cannot turn', 'It depends on its size'], a: 0, why: 'Each mesh reverses the direction: clockwise, anticlockwise, clockwise.' },
      { q: 'Two gears are fixed on the same axle. How do they turn?', options: ['The same way, at the same speed', 'Opposite ways', 'The same way, but the bigger one faster', 'Opposite ways, at the same speed'], a: 0, why: 'They are one piece: same direction, same number of turns. Only their teeth move at different speeds.' }
    ]
  },

  ambienceVolume: 1.3,
  ambience: s => [
    { id: 'wind', type: 'noise', color: 'pink', filter: 'bandpass', freq: 500, q: .8, gain: .045, swell: { rate: .09, depth: .6 } },
    !s.done && { id: 'crowd', type: 'noise', color: 'brown', freq: 380, gain: .03, swell: { rate: .2, depth: .3 } },
    s.f.wheel && { id: 'tick', type: 'events', every: [1, 1], play: (tone, noise) => noise(0, .03, .03, 2600, 4, 'bandpass') }
  ],

  start: { scene: 'A', dealt: [2, 3, 7], hand: [3], say: 'The tower stair smells of oil and cold stone. Above you, the trapdoor to the clock room. Below, half the town is gathering for midnight.' },

  scenes: {
    A: { name: 'The tower stair', cards: [2, 7], desc: 'The top of the tower stair: the trapdoor to the clock room with its counterweight beam, and a window where you can lean out and see the clock face.' },
    B: { name: 'The clock room', open: s => s.f.trap, cards: [4, 5, 6], desc: 'The clock room: the motion work behind the dial, Agnes’s wheel-cutting engine, and the striking train that rings the bell.' }
  },

  cards: {
    2: { k: 'loc', t: 'Trapdoor beam', art: A.beam, d: s => s.f.trap ? 'The beam rests level, the sandbag on notch 5, and the trapdoor stands open, balanced.' : 'The trapdoor hangs from a beam on a pivot. Its chain pulls 30 kg at notch 1. On the other arm are notches 1 to 6, and on a nail hangs Agnes’s 6 kg sandbag. Chalked on the beam: “Balance it. Never let it slam.”', chip: s => s.f.trap ? ['ok', 'Open'] : ['', 'Shut'] },
    3: { k: 'clue', t: 'Agnes’s notebook', art: A.notebook, d: 'Agnes Pell’s notebook of rules for apprentices.', back: { art: A.notebookBack, d: 'Which way wheels turn.' } },
    4: { k: 'loc', t: 'Motion work', art: A.motion, d: s => s.f.wheel ? 'The new hour wheel is in place. The hands move together now, and you have set them to 11:59.' : 'The wheels behind the dial that drive the hands. The minute hand runs off the cannon pinion; the hour hand runs off the hour wheel, and the hour wheel is a ring of stripped brass.', chip: s => s.f.wheel ? ['ok', 'Fixed'] : ['', 'Broken'] },
    5: { k: 'loc', t: 'Wheel-cutting engine', art: A.engine, d: 'Agnes’s wheel-cutting engine. Set the dividing plate to a number of teeth, and it cuts a brass blank into a wheel with exactly that many.', chip: s => s.f.cut && ['ok', 'Wheel cut'] },
    6: { k: 'loc', t: 'Striking train', art: A.train, d: 'The wheels that ring the bell: crank A drives B, C is fixed on B’s arbor, C drives D, D drives E, and E drives F, which lifts the hammer. The hammer only lifts if F turns clockwise.', chip: s => s.done && ['ok', 'Rung'] },
    7: { k: 'loc', t: 'Clock face', art: A.face, d: s => s.f.wheel ? 'Through the stair window: 11:59. Both hands are where they should be.' : 'Through the stair window: the great dial, stopped at a quarter past eleven, its hour hand hanging loose straight down.' },
    8: { k: 'item', t: 'New hour wheel', art: A.wheel, d: 'A brass wheel with 40 teeth, still warm from the cutter.' }
  },

  panels: {
    2: s => !s.f.trap ? { type: 'search', prompt: 'Hang the 6 kg sandbag on the notch that balances the trapdoor: tap a notch.', spots: [{ x: nx(ANSWER_NOTCH), y: 50, r: 7, sfx: 'click' }], tries: 3,
        nothing: 'The beam tips the wrong way. Weight × distance must match on both sides: the trapdoor is 30 kg × 1 notch.',
        fail: 'The trapdoor bangs and you catch it just in time. Agnes’s rule: weight × distance, the same on both sides.',
        ok: g => { g.sfx('door'); g.f.trap = 1; g.deal([4, 5, 6], false); g.say('6 kg on notch 5: 6 × 5 = 30, the same as 30 × 1. The beam floats level and the trapdoor rises, light as a feather.'); } } :
      { type: 'goto', label: 'Climb into the clock room', scene: 'B' },
    4: s => !s.f.wheel && { type: 'button', label: 'Turn the hands', run: g => { g.sfx('nope'); g.say('The minute hand turns, but the hour hand just hangs: its wheel is stripped. The new one must make the hour hand go 12 times slower than the minute hand.'); } },
    5: s => !s.f.cut && { type: 'code', chars: 'digits', answer: '40', prompt: 'Set the dividing plate: how many teeth does the new hour wheel need?', tryLabel: 'Cut the wheel',
      fail: 'You cut a trial wheel in soft brass and offer it up: the hour hand would run at the wrong speed. The hour hand must turn 12 times slower than the minute hand. How much do the wheels already there slow it?',
      ok: g => { g.sfx('cut'); g.f.cut = 1; g.deal([8]); g.say('The cutter screams through the blank, one tooth at a time, forty times. A new hour wheel.'); } },
    6: s => !s.done && (!s.f.wheel ? { type: 'button', label: 'Turn the crank', run: g => { g.sfx('nope'); g.say('Not yet. The hands are wrong: if the bell rings now, it rings for a broken clock. Fix the motion work first.'); } } :
      { type: 'sequence', prompt: 'You will turn the crank clockwise. Agnes’s rule: chalk every wheel that will also turn clockwise, from the crank up.', options: ['B', 'C', 'D', 'E', 'F'].map(k => ({ id: k, label: 'Wheel ' + k })), answer: ['D', 'F'],
        fail: 'You trace it again and your chalk marks do not agree. Meshing wheels turn opposite ways; two wheels on the same arbor turn together.',
        ok: g => { g.sfx('bell'); g.say('D and F turn clockwise with the crank, so the hammer will lift.'); g.win(); } })
  },

  uses: {
    '8>4': g => { g.sfx('click'); g.f.wheel = 1; g.drop(8); g.say('The new wheel slides onto the cannon pinion’s tube and meshes with the minute pinion. You set the hands to 11:59, and the clock starts to tick.'); },
    '8>6': g => { g.say('It is an hour wheel. It belongs in the motion work, behind the dial.'); },
    '8>5': g => { g.say('It is already cut.'); }
  },

  hints: {
    2: ['Weight × distance must be the same on both sides of the pivot.', 'The trapdoor side: 30 kg × 1 notch = 30. The sandbag weighs 6 kg, so 6 × ? = 30.', 'Hang it on notch 5.'],
    5: ['The hour hand must turn 12 times slower than the minute hand. The first pair already slows it 3 times: the 12-tooth cannon pinion drives the 36-tooth minute wheel.', '3 × 4 = 12, so the second pair must slow it 4 more times. The minute pinion has 10 teeth.', '10 × 4 = 40 teeth. Then use the new wheel on the motion work.'],
    6: ['Meshing wheels turn opposite ways. Wheels on the same arbor turn together.', 'A turns clockwise, so B turns anticlockwise, and C is on B’s arbor, so it turns anticlockwise too. Carry on from C.', 'D and F.']
  },
  solved: { 2: s => s.f.trap, 5: s => s.f.cut, 6: s => s.done },

  intro: {
    art: A.cover,
    title: 'The Tower Clock',
    text: 'Stannard, New Year’s Eve, 1899. The town hall clock has stopped at a quarter past eleven, and the whole town wants its bell at midnight. Agnes Pell, who has kept the clock for twenty years, is in bed with flu. She has sent you, her apprentice, up the tower with her notebook and one instruction: “Think before you pull.”',
    how: [
      ['M3 5h9v14H3zM12 9l6-3 3 12-6 3z', 'This is a learning room: every lock is a real piece of mechanics, levers and gears. Agnes’s notebook, in your hand, has the rules. Turn it over too.'],
      ['M4 12h12M12 6l6 6-6 6', 'Tap a card to look closer. Drag a card from your hand onto another to use them together.'],
      ['M12 3a5 5 0 0 1 5 5c0 4-5 5-5 9 0-4-5-5-5-9a5 5 0 0 1 5-5z', 'Hints explain the idea, not just the answer. Take the quick check before you play, and again at the end, to see what you learned.']
    ],
    button: 'Climb the tower'
  },
  end: {
    no: 9, title: 'Midnight', art: A.midnight,
    text: 'The minute hand meets the hour hand at twelve. You lean on the crank, the hammer lifts, and the great bell speaks over Stannard: twelve strokes, and the square below goes up in cheers. In the morning, Agnes reads your chalk marks on the wheels and nods. “D and F,” she says. “Good.”'
  }
});
