/*
  The Sorting Machine: a learning room about how machines learn from examples, for the Card Escape engine.
  Halloway Orchard packhouse, a September dawn. Pip, the sorting robot, learned "ripe" from last year's labelled
  photos and is now throwing every apple into the cider bin. You find out what Pip really learned (the crate, not
  the apple: shortcut learning), retrain it on a measurement of the apple itself, and test it on apples it has
  never seen. Each lock is a step of real machine learning, so playing it is the lesson. Everything here is original.
*/
const { rep } = CardEscape.h;
const { tone, noise, SFX } = CardEscape.audio;

const SHED = '#2e3a36', DSHED = '#1e2826', STEEL = '#9aa4a8', DSTEEL = '#5a6468', SCREEN = '#0e1a16', GLOW = '#7af0b0';
const RED = '#c8302a', GREEN = '#8ab83a', CRATE_R = '#b8402e', CRATE_G = '#8a8e90', PAPER = '#f2eee2', INK = '#1e2420', HEAT = '#ff8a1a';
const D = 'font-family="Fraunces, Georgia, serif"';
const S = 'font-family="Work Sans, Arial, sans-serif"';
const M = 'font-family="Courier New, monospace"';

const lines = (rows, x, y0, dy, size, fill = INK, extra = '') => rows.map((t, i) => `<text x="${x}" y="${y0 + i * dy}" font-size="${size}" fill="${fill}" ${S} ${extra}>${t}</text>`).join('');
const apple = (x, y, r, c) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/><circle cx="${x - r * .35}" cy="${y - r * .35}" r="${r * .28}" fill="#fff" opacity=".35"/><path d="M${x} ${y - r}q1-${r * .4} ${r * .3}-${r * .5}" stroke="#5a3a1a" stroke-width="${r * .14}" fill="none"/><path d="M${x + r * .1} ${y - r * 1.05}q${r * .5}-${r * .4} ${r * .8} 0q-${r * .4} ${r * .3}-${r * .8} 0z" fill="#4a8a2a"/>`;
const crate = (x, y, w, h, c) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${c}" stroke="#0004"/>` + rep(3, i => `<path d="M${x} ${y + (i + 1) * h / 4}h${w}" stroke="#0003" stroke-width=".8"/>`);

/* last year's training photos: [apple colour, ripe?]. Every ripe apple was photographed in a red market crate. */
const PHOTOS = [[RED, 1], [GREEN, 1], [RED, 0], [GREEN, 0], [RED, 1], [GREEN, 0]];
const PX = i => 6 + (i % 3) * 50, PY = i => 8 + Math.floor(i / 3) * 48;
const photos = () => PHOTOS.map(([c, ripe], i) => { const x = PX(i), y = PY(i);
  return `<rect x="${x}" y="${y}" width="46" height="42" fill="#dcd8cc" stroke="${PAPER}" stroke-width="1.6"/>` + crate(x + 7, y + 20, 32, 16, ripe ? CRATE_R : CRATE_G) + apple(x + 23, y + 17, 7, c) +
    `<rect x="${x + 2}" y="${y + 2}" width="${ripe ? 15 : 24}" height="7" rx="1" fill="${INK}"/><text x="${x + 3.4}" y="${y + 7.2}" font-size="4.6" fill="${PAPER}" ${S} font-weight="700">${ripe ? 'RIPE' : 'NOT RIPE'}</text>`; }).join('');
/* what Pip pays attention to: the crate, every time */
const heat = () => PHOTOS.map((p, i) => { const x = PX(i), y = PY(i);
  return `<ellipse cx="${x + 23}" cy="${y + 30}" rx="18" ry="8" fill="${HEAT}" opacity=".55"/><ellipse cx="${x + 23}" cy="${y + 29}" rx="11" ry="4.6" fill="#ffd84a" opacity=".7"/><ellipse cx="${x + 23}" cy="${y + 17}" rx="5" ry="4" fill="${HEAT}" opacity=".12"/>`; }).join('');

/* Sam's measurements of the same apples: filled dot = ripe, ring = not ripe */
const ROWS = [
  { n: 1, name: 'COLOUR', unit: 'how red, 0–10', lo: 0, hi: 10, ripe: [2, 8, 9, 3.4], not: [7, 1, 8.4, 2.6], ticks: [0, 5, 10] },
  { n: 2, name: 'SIZE', unit: 'mm', lo: 55, hi: 85, ripe: [62, 70, 78, 74], not: [66, 72, 60, 80], ticks: [55, 70, 85] },
  { n: 3, name: 'SUGAR', unit: '°Brix', lo: 6, hi: 18, ripe: [12, 13, 14, 15], not: [8, 9, 10, 11], ticks: [6, 8, 10, 12, 14, 16, 18] },
  { n: 4, name: 'CRATE', unit: 'camera', lo: 0, hi: 10, ripe: [8, 8.6, 9.2, 9.8], not: [0.6, 1.2, 1.8, 2.4], ticks: [], ends: ['grey', 'red'] }
];
const X0 = 46, X1 = 150, lx = (r, v) => X0 + (v - r.lo) / (r.hi - r.lo) * (X1 - X0);
const chart = () => `<rect width="160" height="110" fill="${PAPER}"/><text x="80" y="10" font-size="6.4" text-anchor="middle" fill="${INK}" ${D}>Last year’s apples, measured</text>` +
  ROWS.map((r, j) => { const y = 26 + j * 22;
    return `<text x="4" y="${y + 1.6}" font-size="5" fill="${INK}" ${S} font-weight="700">${r.n} ${r.name}</text><text x="4" y="${y + 7.6}" font-size="3.6" fill="${INK}" ${S}>${r.unit}</text>` +
      `<path d="M${X0} ${y}H${X1}" stroke="${INK}" stroke-width=".7"/>` + r.ticks.map(t => `<path d="M${lx(r, t)} ${y - 1.6}v3.2" stroke="${INK}" stroke-width=".6"/><text x="${lx(r, t)}" y="${y + 8}" font-size="4" text-anchor="middle" fill="${INK}" ${S}>${t}</text>`).join('') +
      (r.ends ? `<text x="${X0}" y="${y + 8}" font-size="4" fill="${INK}" ${S}>${r.ends[0]}</text><text x="${X1}" y="${y + 8}" font-size="4" text-anchor="end" fill="${INK}" ${S}>${r.ends[1]}</text>` : '') +
      r.ripe.map((v, k) => `<circle cx="${lx(r, v).toFixed(1)}" cy="${y - 4 - (k % 2) * 3.4}" r="1.9" fill="${INK}"/>`).join('') +
      r.not.map((v, k) => `<circle cx="${lx(r, v).toFixed(1)}" cy="${y - 4 - ((k + 1) % 2) * 3.4}" r="1.9" fill="${PAPER}" stroke="${INK}" stroke-width=".8"/>`).join(''); }).join('') +
  `<circle cx="104" cy="104" r="1.9" fill="${INK}"/><text x="108" y="105.6" font-size="4.2" fill="${INK}" ${S}>ripe</text><circle cx="126" cy="104" r="1.9" fill="${PAPER}" stroke="${INK}" stroke-width=".8"/><text x="130" y="105.6" font-size="4.2" fill="${INK}" ${S}>not ripe</text>`;

/* this morning's test apples: [colour, sugar reading]; the market ones read 12 or more */
const BELT = [[GREEN, 14], [RED, 10], [GREEN, 12], [GREEN, 9], [RED, 15], [RED, 11]];
const BX = i => 16 + i * 26, BY = 60;
const MARKET = BELT.map((b, i) => b[1] >= 12 ? i : -1).filter(i => i >= 0);

const A = {
  pip: s => `<rect width="160" height="110" fill="${SHED}"/><rect y="78" width="160" height="32" fill="${DSHED}"/><rect x="0" y="70" width="160" height="10" fill="#3a3a3a"/>` + rep(16, i => `<path d="M${i * 10} 70v10" stroke="#2a2a2a"/>`) +
    `<rect x="64" y="6" width="32" height="10" rx="2" fill="${DSTEEL}"/><path d="M80 16v14l24 16" stroke="${STEEL}" stroke-width="6" stroke-linecap="round" fill="none"/><circle cx="80" cy="30" r="5" fill="${DSTEEL}"/>` +
    `<rect x="98" y="42" width="16" height="12" rx="2" fill="${DSTEEL}"/><circle cx="106" cy="48" r="3.6" fill="${SCREEN}" stroke="${GLOW}" stroke-width=".8"/><circle cx="106" cy="48" r="1.4" fill="${s.done ? GLOW : '#f05a3a'}"/>` +
    apple(106, 64, 5, GREEN) + `<rect x="128" y="74" width="28" height="22" fill="#5a3a22"/><text x="142" y="104" font-size="4.6" text-anchor="middle" fill="${PAPER}" ${S}>CIDER</text>` +
    `<rect x="4" y="74" width="28" height="22" fill="#3a5a2a"/><text x="18" y="104" font-size="4.6" text-anchor="middle" fill="${PAPER}" ${S}>MARKET</text>` +
    (s.done ? '' : rep(5, i => apple(134 + (i % 3) * 7, 76 - Math.floor(i / 3) * 5, 3.4, [RED, GREEN][i % 2]))) + `<text x="80" y="4.8" font-size="4" text-anchor="middle" fill="${PAPER}" ${S}>PIP · SORTER 2</text>`,
  notes: () => `<rect width="160" height="110" fill="${PAPER}"/><text x="80" y="13" font-size="7" text-anchor="middle" fill="${INK}" ${D}>How Pip learned</text>` +
    lines(['Last autumn I showed Pip 400 photos of apples, each', 'labelled RIPE or NOT RIPE by our tasters.', 'I never told it what ripe means. It found a rule', 'that sorted the examples, and it uses that rule', 'on every apple since.', '', 'That is machine learning: a rule learned from', 'examples, instead of written by a person.'], 10, 26, 8, 4.8) +
    `<text x="150" y="104" font-size="4.6" text-anchor="end" fill="#6a6a5a" ${S}>(over) — Sam</text>`,
  notesBack: () => `<rect width="160" height="110" fill="${PAPER}"/><text x="80" y="13" font-size="7" text-anchor="middle" fill="${INK}" ${D}>If Pip goes wrong</text>` +
    lines(['1. Find out what it is really looking at.', '    Hold the attention lens over its training photos.', '    It lights up whatever Pip’s decisions depend on.', '2. A model learns whatever separates its examples,', '    even something that has nothing to do with apples.', '3. Retrain it on a measurement of the apple itself,', '    one where ripe and unripe never overlap.', '4. Test it on apples it has never seen.'], 8, 26, 8.6, 4.6),
  photos: s => `<rect width="160" height="110" fill="${DSHED}"/>` + photos() + (s.f.shortcut ? `<g opacity=".8">${heat()}</g>` : '') + `<text x="80" y="107" font-size="4" text-anchor="middle" fill="${PAPER}" ${S}>${s.f.shortcut ? 'ATTENTION: THE CRATE, NOT THE APPLE' : 'TRAINING SET · 6 OF 400'}</text>`,
  heat,
  lens: () => `<rect width="160" height="110" fill="${DSHED}"/><circle cx="70" cy="50" r="28" fill="#1a2a26" stroke="${STEEL}" stroke-width="5"/>` +
    `<ellipse cx="66" cy="54" rx="14" ry="8" fill="${HEAT}" opacity=".6"/><ellipse cx="66" cy="54" rx="7" ry="4" fill="#ffd84a" opacity=".8"/><path d="M90 70l26 26" stroke="${STEEL}" stroke-width="8" stroke-linecap="round"/>` +
    `<text x="80" y="104" font-size="5" text-anchor="middle" fill="${PAPER}" ${S}>ATTENTION LENS</text>`,
  chart,
  console: s => `<rect width="160" height="110" fill="${DSTEEL}"/><rect x="10" y="8" width="140" height="74" rx="4" fill="${SCREEN}" stroke="#000"/>` +
    lines(['PIP · RETRAIN', '', 'SENSOR:  1 COLOUR  2 SIZE', '         3 SUGAR   4 CRATE', '', s.f.trained ? 'RULE: SENSOR 3 ≥ 12  · TRAINED' : 'RULE: SENSOR [_]  RIPE IF ≥ [__]'], 16, 20, 9, 5.4, GLOW, M) +
    rep(6, i => `<rect x="${16 + i * 22}" y="90" width="16" height="10" rx="2" fill="#3a4448"/>`),
  belt: s => `<rect width="160" height="110" fill="${SHED}"/><rect x="0" y="66" width="160" height="12" fill="#3a3a3a"/>` + rep(16, i => `<path d="M${i * 10 + 4} 66v12" stroke="#2a2a2a"/>`) +
    BELT.map(([c, v], i) => apple(BX(i), BY, 8, c) + `<rect x="${BX(i) - 7}" y="${BY - 22}" width="14" height="8" rx="1" fill="${PAPER}"/><text x="${BX(i)}" y="${BY - 16.2}" font-size="5.6" text-anchor="middle" fill="${INK}" ${M} font-weight="700">${v}</text>`).join('') +
    `<text x="80" y="94" font-size="5" text-anchor="middle" fill="${PAPER}" ${S}>SUGAR READING ON EACH TAG · °Brix</text><text x="80" y="12" font-size="5" text-anchor="middle" fill="${PAPER}" ${S}>THIS MORNING’S APPLES · NEVER SEEN BY PIP</text>`,
  cover: () => `<rect width="160" height="110" fill="#f0b878"/><path d="M0 70q40-12 80-2t80-6v48H0z" fill="#5a7a3a"/>` + rep(5, i => `<path d="M${14 + i * 32} 72v-22" stroke="#5a3a1a" stroke-width="3"/><circle cx="${14 + i * 32}" cy="44" r="12" fill="#4a7a2a"/>` + apple(10 + i * 32, 46, 2.6, RED) + apple(19 + i * 32, 40, 2.6, GREEN)) +
    `<rect x="96" y="70" width="56" height="34" fill="${SHED}"/><path d="M92 70h64l-32-14z" fill="${DSHED}"/><rect x="116" y="84" width="14" height="20" fill="#e8c070"/>`,
  truck: () => `<rect width="160" height="110" fill="#f4d4a0"/><rect y="80" width="160" height="30" fill="#7a7a72"/><rect x="20" y="44" width="80" height="38" fill="#3a5a2a"/><path d="M100 54h26l12 14v14h-38z" fill="#4a6a3a"/><rect x="106" y="58" width="16" height="10" fill="#cde"/>` +
    `<circle cx="40" cy="84" r="8" fill="#222"/><circle cx="118" cy="84" r="8" fill="#222"/>` + rep(8, i => apple(28 + (i % 4) * 18, 40 - Math.floor(i / 4) * 8, 4, [RED, GREEN][i % 2])) +
    `<text x="60" y="66" font-size="6.4" text-anchor="middle" fill="${PAPER}" ${D}>HALLOWAY</text><text x="80" y="104" font-size="5" text-anchor="middle" fill="${INK}" ${S}>7:00 · TO MARKET</text>`
};

const nudge = f => !f.shortcut ? 'Pip’s camera swivels, sees a grey crate, and flicks a perfect ripe apple into the cider bin. Then another. Sam’s notes say how to find out what it is looking at.' :
  !f.trained ? 'Pip is still flicking good apples into the cider bin. It needs a new rule, built on something about the apple itself. Sam’s chart has last year’s measurements.' :
  'Pip waits, retrained. Before you trust it with the crop, test it on the belt.';
const nm = c => 'the ' + c.t.replace(/^The /, '').replace(/^Sam’s /, 'Sam’s ').replace(/^./, x => x.toLowerCase());

SFX.beep = () => { tone(880, 0, .08, 'square', .02); tone(1320, .1, .1, 'square', .02); };
SFX.thunk = () => { noise(0, .12, .05, 300, 1); tone(110, 0, .12, 'sine', .04, 70); };

CardEscape.run({
  id: 'sorting-machine',
  title: 'The Sorting Machine',
  tagline: 'A learning room about how machines learn from examples',
  logo: '<svg viewBox="0 0 64 56" aria-hidden="true"><circle cx="24" cy="30" r="12" fill="#c8302a"/><circle cx="42" cy="30" r="12" fill="#8ab83a"/><rect x="18" y="6" width="28" height="10" rx="3" fill="#5a6468"/><circle cx="32" cy="11" r="3" fill="#7af0b0"/></svg>',
  mistakeWord: 'wrong',
  mistakeNoun: 'calls',
  ratingName: 'apples',
  par: { mistakes: 2, hints: 3, minutes: 15 },
  noEffect: (a, b) => `You try ${nm(a)} with ${nm(b)}. Nothing happens. Pip flicks another apple into the cider bin.`,

  learn: {
    ideas: [
      'Pip was never told what ripe means. It found a rule that sorted labelled examples. That is machine learning: rules learned from examples instead of written by a person.',
      'A model learns whatever separates its examples, even something that has nothing to do with the job. Every ripe training apple sat in a red crate, so Pip learned “red crate”. This is called shortcut learning, and looking at what a model pays attention to is how people catch it.',
      'Retraining chose a feature and a threshold: sugar, 12 or more. A good feature measures the thing itself and splits the examples with no overlap. Real models weigh thousands or millions of numbers, but the idea is the same: find a boundary between the examples.',
      'You only trust a model after testing it on examples it has never seen. A model that is perfect on its training examples can still be wrong about the world, as Pip was.',
      'Colour was a trap too: some ripe apples are green and some unripe ones are red. Data that leaves out part of the world (here, ripe green apples in grey crates) teaches a model the wrong lesson.'
    ],
    quiz: [
      { q: 'A model learned from photos where every wolf stood on snow. Shown a dog on snow, it says “wolf”. Why?', options: ['It learned “snow” instead of “wolf”', 'Dogs and wolves look identical', 'The camera was broken', 'It needs a faster computer'], a: 0, why: 'Snow separated the training examples perfectly, so the model used it. The same shortcut as Pip’s red crate.' },
      { q: 'To check whether a model really learned the task, you test it on…', options: ['The same examples it trained on', 'New examples it has never seen', 'Only the hardest example', 'No examples: you read its code'], a: 1, why: 'A model can memorise or take shortcuts on its training examples. New examples show whether it learned the real thing.' },
      { q: 'Ripe apples measured 13, 14 and 15; unripe ones 8, 9 and 10. Which rule sorts them all correctly?', options: ['Ripe if 7 or more', 'Ripe if 9 or more', 'Ripe if 11 or more', 'Ripe if 16 or more'], a: 2, why: 'The boundary has to fall in the gap between 10 and 13. 11 does; the others put some apples on the wrong side.' },
      { q: 'A machine sorts letters from parcels. Weights: letters 10–90 g, parcels 50–2,000 g. Thickness: letters under 5 mm, parcels over 20 mm. Which should it use?', options: ['Weight', 'Thickness', 'Either works the same', 'Neither can work'], a: 1, why: 'Weights overlap between 50 and 90 g. Thickness has a clean gap, so one threshold sorts them all.' }
    ]
  },

  ambienceVolume: 1.3,
  ambience: s => [
    { id: 'hall', type: 'noise', color: 'brown', freq: 260, gain: .05 },
    { id: 'motor', type: 'drone', notes: [98, 147], wave: 'sawtooth', freq: 300, gain: s.done ? .004 : .01 },
    { id: 'thunks', type: 'events', every: [2, 5], play: (tone, noise) => { noise(0, .1, .02, 300, 1); tone(110, 0, .1, 'sine', .012, 70); } },
    { id: 'birds', type: 'events', every: [5, 11], play: tone => { tone(2600, 0, .08, 'sine', .004, 3000); tone(2400, .12, .08, 'sine', .004, 2800); } }
  ],

  start: { scene: 'A', dealt: [2, 3, 4, 5, 7, 8], hand: [3, 5], say: 'Thunk. Thunk. Thunk. Pip is sorting this morning’s pick at full speed, and every single apple is going into the cider bin. The market truck leaves at seven.' },

  scenes: {
    A: { name: 'The packhouse', cards: [2, 4, 7, 8], desc: 'Halloway Orchard’s packhouse: Pip the sorting robot over the belt, a board of its training photos, its console, and the test belt.' }
  },

  cards: {
    2: { k: 'loc', t: 'Pip', art: A.pip, d: s => s.done ? 'Pip, retrained, sending good apples to market and the rest to cider.' : 'Pip, the sorting robot: a camera on an arm over the belt. It looks at each apple and flicks it to MARKET or CIDER. This morning, everything goes to CIDER.', chip: s => s.done ? ['ok', 'Sorting'] : ['', 'Wrong'] },
    3: { k: 'clue', t: 'Sam’s notes', art: A.notes, d: 'Notes from Sam Okafor, who set Pip up.', back: { art: A.notesBack, d: 'What Sam does when Pip goes wrong.' } },
    4: { k: 'loc', t: 'Training photos', art: A.photos, d: s => s.f.shortcut ? 'Under the lens, every photo lights up in the same place: the crate. Every ripe apple last year was photographed in a red market crate, and every unripe one in a grey field crate. This morning, every crate is grey.' : 'Six of the 400 photos Pip learned from, pinned to a board, each with the tasters’ label: RIPE or NOT RIPE.', chip: s => s.f.shortcut && ['ok', 'Shortcut found'] },
    5: { k: 'item', t: 'Attention lens', art: A.lens, d: 'Sam’s attention lens. Held over Pip’s photos, it lights up the parts of a picture Pip’s decision depends on.', pick: 'Hold it over a card…',
      reveal: { on: 4, art: heat, r: 24, at: [80, 38], within: 16, tint: HEAT, dark: .55, sfx: 'beep', prompt: 'Move the lens slowly over the photos.',
        ok: g => { g.f.shortcut = 1; g.deal([6]); g.say('The glow sits on the crates, not the apples. Pip never learned what a ripe apple looks like; it learned that ripe apples come in red crates. Pinned behind the board: Sam’s chart of last year’s measurements.'); } } },
    6: { k: 'clue', t: 'Sam’s chart', art: A.chart, d: 'Last year’s training apples, measured four ways. A filled dot is ripe, a ring is not ripe.' },
    7: { k: 'loc', t: 'Pip’s console', art: A.console, d: s => s.f.trained ? 'Pip’s new rule: sensor 3, sugar, ripe if 12 or more.' : 'Pip’s console. To retrain it, choose a sensor (1 to 4) and the lowest reading that counts as ripe.', chip: s => s.f.trained ? ['ok', 'Retrained'] : ['', 'Old rule'] },
    8: { k: 'loc', t: 'Test belt', art: A.belt, d: 'Six apples from this morning’s pick on the test belt, each tagged with its sugar reading. Pip has never seen them.', chip: s => s.done && ['ok', 'Tested'] }
  },

  panels: {
    2: s => !s.done && { type: 'button', label: 'Watch Pip sort', run: g => { g.sfx('thunk'); g.say(nudge(g.f)); } },
    7: s => !s.f.trained && (!s.f.shortcut ? { type: 'button', label: 'Retrain Pip', run: g => { g.sfx('nope'); g.say('Retrain it on what? First find out what Pip is really looking at. Sam’s notes say how.'); } } :
      { type: 'code', chars: 'digits', answer: '312', prompt: 'Sensor (1 digit), then the lowest reading that counts as ripe (2 digits).', tryLabel: 'Retrain',
        fail: 'Pip beeps twice: that rule gets some of last year’s apples wrong, or it depends on something that is not the apple. Find the sensor where ripe and unripe never overlap, and the lowest ripe reading.',
        ok: g => { g.sfx('beep'); g.f.trained = 1; g.say('Pip whirs through last year’s 400 examples: every one sorted correctly, using sugar. But that is the old data. Test it on the belt.'); } }),
    8: s => !s.done && (!s.f.trained ? { type: 'button', label: 'Start the belt', run: g => { g.sfx('thunk'); g.say('Thunk, thunk, thunk: all six into the cider bin, ripe or not. Pip still has its old rule.'); } } :
      { type: 'search', prompt: 'Test the new rule before you trust it: tap every apple Pip should now send to market.', spots: MARKET.map(i => ({ x: BX(i), y: BY, r: 10, sfx: 'beep' })), tries: 3,
        nothing: 'Pip would send that one to cider. Its rule only reads the sugar tag: 12 or more is ripe. Ignore the colour.',
        fail: 'That call disagrees with Pip’s rule. Read the sugar tags, not the colours: 12 or more goes to market.',
        ok: g => { g.sfx('win'); g.say('Three to market, three to cider, and the tasters agree with every call.'); g.win(); } })
  },

  uses: {
    '5>8': g => { g.say('Pip has not looked at these yet. The lens shows what it learned from: its training photos.'); },
    '5>2': g => { g.say('The lens works on pictures Pip has learned from. Try its training photos.'); },
    '6>7': g => { g.say('Hold the chart by the console: you need the sensor where filled dots and rings never mix, and the lowest filled dot on it.'); }
  },

  hints: {
    4: ['Sam’s notes (turn them over) say how to find out what Pip is really looking at.', 'Use the attention lens on the training photos, and move it slowly over a photo.', 'Hold the lens over the training photos: it lights up the crates. Pip learned “red crate means ripe”.'],
    7: ['Pip needs a sensor that measures the apple itself, where ripe and unripe never overlap on Sam’s chart.', 'Colour and size overlap. The crate splits them, but only because of how the photos were taken. Sugar (sensor 3) splits them: unripe read 11 or less, ripe 12 or more.', '312: sensor 3, ripe if the reading is 12 or more.'],
    8: ['Pip now sends an apple to market if its sugar reading is 12 or more. Colour does not matter.', 'The tags read 14, 10, 12, 9, 15 and 11.', 'Tap the apples tagged 14, 12 and 15.']
  },
  solved: { 4: s => s.f.shortcut, 7: s => s.f.trained, 8: s => s.done },

  intro: {
    art: A.cover,
    title: 'The Sorting Machine',
    text: 'Halloway Orchard, a September dawn. Pip, the packhouse robot, learned to tell ripe apples from unripe ones last autumn, and it has been right ever since. This morning it is throwing the whole crop into the cider bin. Sam, who set it up, is three valleys away with no signal, and the market truck leaves at seven.',
    how: [
      ['M3 5h9v14H3zM12 9l6-3 3 12-6 3z', 'This is a learning room: you fix Pip the way people fix real machine-learning systems. Sam’s notes, in your hand, explain how. Turn them over too.'],
      ['M4 12h12M12 6l6 6-6 6', 'Tap a card to look closer. Drag a card from your hand onto another to use them together.'],
      ['M12 3a5 5 0 0 1 5 5c0 4-5 5-5 9 0-4-5-5-5-9a5 5 0 0 1 5-5z', 'Hints explain the idea, not just the answer. Take the quick check before you play, and again at the end, to see what you learned.']
    ],
    button: 'Into the packhouse'
  },
  end: {
    no: 9, title: 'Seven o’clock', art: A.truck,
    text: 'Pip sorts the morning’s pick by sugar, red apples and green alike, and at seven the truck pulls out full. When Sam gets signal, there are three messages waiting: what Pip had learned, what you changed, and how you tested it. Sam writes back one line: “Next year, I’ll photograph them in every kind of crate.”'
  }
});
