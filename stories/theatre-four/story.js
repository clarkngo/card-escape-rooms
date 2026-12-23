/*
  Theatre Four: a hospital story for the Card Escape engine.
  You are the on-call service engineer for Corvane Medical, an invented device maker.
  A power surge locked you in the equipment depot, and an operating theatre must be ready by six.
  It uses the hands-on card features: a clear template laid over a card, a two-sided manual,
  and an X-ray that has to be turned the right way up.
*/
const { rep } = CardEscape.h;
const { tone, noise, SFX } = CardEscape.audio;

const TEAL = '#0f3d48', MINT = '#4fd1c5', CORAL = '#ff6b4a', WH = '#f6fafb', GR = '#c8d6da', ST = '#8fa3aa', DK = '#12323c', AMB = '#ffb020', RED = '#e5484d', GRN = '#2fbf71';
const T = 'font-family="IBM Plex Sans, Helvetica, sans-serif"';
const floor = `<rect y="96" width="160" height="14" fill="#0b2b33"/>`;

/* Whiteboard of asset tag numbers. The template's four windows sit over 2, 6, 0, 4. */
const GRID = ['718063', '291547', '306814', '456921'];
const WIN = [[1, 0], [3, 2], [0, 3], [2, 5]]; // [row, col]: reads 2, 6, 0, 4 left to right
const gx = c => 30 + c * 20, gy = r => 38 + r * 16;
const box = (x, y, w, h) => `M${x} ${y}h${w}v${h}h${-w}z`;
const boardBase = () => `<rect x="6" y="4" width="148" height="100" rx="3" fill="#fdfefe" stroke="${ST}" stroke-width="2"/><text x="80" y="17" font-size="7" text-anchor="middle" fill="${TEAL}" font-weight="700" ${T}>ASSET TAGS · RETURN TO DEPOT</text>` +
  GRID.map((row, r) => [...row].map((d, c) => `<text x="${gx(c)}" y="${gy(r) + 4}" font-size="11" text-anchor="middle" fill="${r % 2 ? '#2c5aa0' : '#1d6b5f'}" font-family="Caveat, Comic Sans MS, cursive" font-weight="700">${d}</text>`).join('')).join('') +
  `<path d="M120 98c6-3 12 3 18 0" stroke="${CORAL}" stroke-width="1.5" fill="none"/>`;
const template = () => `<path fill-rule="evenodd" d="${box(16, 22, 128, 74)}${WIN.map(([r, c]) => box(gx(c) - 7, gy(r) - 7, 14, 14)).join('')}" fill="#dbe9ee" fill-opacity=".95" stroke="${TEAL}" stroke-width="1"/>` + WIN.map(([r, c]) => `<rect x="${gx(c) - 7}" y="${gy(r) - 7}" width="14" height="14" fill="none" stroke="${CORAL}" stroke-width="1.4"/>`).join('') + `<text x="80" y="29" font-size="5.5" text-anchor="middle" fill="${TEAL}" font-weight="700" ${T}>CORVANE · DOOR OVERRIDE TEMPLATE</text><text x="80" y="92" font-size="4.6" text-anchor="middle" fill="${TEAL}" ${T}>Read the windows left to right</text>`;

/* Charging rack bays: what each status light shows */
const BAYS = [['g', 'Bay 1'], ['a', 'Bay 2'], ['gd', 'Bay 3'], ['r', 'Bay 4']];
const light = (k, x, y, r = 4) => k === 'g' ? `<circle cx="${x}" cy="${y}" r="${r}" fill="${GRN}"/>` : k === 'gd' ? `<circle cx="${x}" cy="${y}" r="${r}" fill="${GRN}"/><circle cx="${x}" cy="${y}" r="${r * .38}" fill="#fff"/>` : `<circle cx="${x}" cy="${y}" r="${r}" fill="${k === 'a' ? AMB : RED}"/>`;
const battery = (x, y) => `<rect x="${x}" y="${y}" width="22" height="30" rx="3" fill="${DK}"/><rect x="${x + 6}" y="${y - 4}" width="10" height="5" rx="1" fill="${ST}"/><path d="M${x + 12} ${y + 8}l-5 9h5l-2 7 6-10h-5l2-6z" fill="${MINT}"/>`;
const check = on => `<svg viewBox="0 0 40 40" aria-hidden="true"><circle cx="20" cy="20" r="16" fill="${on ? MINT : '#12323c18'}"/><path d="M12 20l6 6 11-12" stroke="${on ? DK : '#12323c22'}" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>`;

const A = {
  door: s => floor + `<rect x="34" y="6" width="92" height="90" fill="${GR}"/><rect x="38" y="10" width="40" height="86" fill="${WH}" stroke="${ST}"/><rect x="82" y="10" width="40" height="86" fill="${WH}" stroke="${ST}"/><rect x="46" y="20" width="24" height="18" fill="#bfe3ea"/><rect x="90" y="20" width="24" height="18" fill="#bfe3ea"/><path d="M72 56v10M88 56v10" stroke="${ST}" stroke-width="3" stroke-linecap="round"/><rect x="46" y="44" width="68" height="8" fill="${TEAL}"/><text x="80" y="50" font-size="5.6" text-anchor="middle" fill="#fff" font-weight="700" ${T}>EQUIPMENT DEPOT</text><rect x="132" y="34" width="20" height="34" rx="2" fill="${DK}"/>` + light(s.f.depot ? 'g' : 'r', 142, 40, 2.4) + rep(9, i => `<rect x="${135 + (i % 3) * 5}" y="${46 + (i / 3 | 0) * 6}" width="4" height="4" rx=".6" fill="${GR}"/>`),
  stretcher: s => floor + `<ellipse cx="80" cy="100" rx="64" ry="3" fill="#000" opacity=".3"/><rect x="18" y="38" width="124" height="10" rx="4" fill="${MINT}"/><rect x="14" y="48" width="132" height="5" rx="2" fill="${ST}"/><path d="M22 34v-12M138 34v-12" stroke="${ST}" stroke-width="3"/><path d="M22 26h20M118 26h20" stroke="${ST}" stroke-width="3"/><path d="M40 53l-10 34M120 53l10 34M40 53l40 30M120 53l-40 30" stroke="${GR}" stroke-width="3"/><rect x="44" y="66" width="72" height="14" rx="2" fill="none" stroke="${ST}" stroke-width="2"/>` + (s.f.basket ? '' : `<rect x="54" y="62" width="30" height="16" fill="#fff" stroke="${ST}" transform="rotate(-6 69 70)"/><path d="M58 68h20M58 72h16" stroke="${TEAL}" stroke-width="1.2" transform="rotate(-6 69 70)"/>`) + [30, 130].map(x => `<circle cx="${x}" cy="90" r="6" fill="${DK}"/><circle cx="${x}" cy="90" r="2" fill="${ST}"/>`).join('') + `<path d="M138 40h6" stroke="${CORAL}" stroke-width="3"/><text x="80" y="45.5" font-size="5" text-anchor="middle" fill="${DK}" font-weight="700" ${T}>CORVANE GLIDE</text>`,
  rack: s => floor + `<rect x="10" y="22" width="140" height="70" rx="5" fill="${GR}"/><rect x="10" y="22" width="140" height="12" rx="5" fill="${TEAL}"/><text x="18" y="31" font-size="6.5" fill="#fff" font-weight="700" ${T}>CORVANE CR-4 CHARGER</text>` + BAYS.map(([k, n], i) => { const x = 18 + i * 34; return `<rect x="${x}" y="40" width="28" height="46" rx="3" fill="#e9f1f3" stroke="${ST}"/>` + (s.f.battery && i === 2 ? '' : battery(x + 3, 48)) + light(k, x + 14, 82, 3) + `<text x="${x + 14}" y="44.5" font-size="4" text-anchor="middle" fill="${DK}" ${T}>${i + 1}</text>`; }).join(''),
  board: s => boardBase() + (s.f.sheet ? '' : `<rect x="112" y="6" width="38" height="30" fill="#dbe9ee" stroke="${TEAL}" transform="rotate(8 131 21)"/><rect x="126" y="2" width="10" height="6" rx="1" fill="${CORAL}"/>`),
  manualFront: () => `<rect x="14" y="4" width="132" height="102" rx="2" fill="#fff" stroke="${GR}"/><rect x="14" y="4" width="132" height="14" fill="${TEAL}"/><text x="22" y="14" font-size="7" fill="#fff" font-weight="700" ${T}>CR-4 CHARGER · STATUS LIGHTS</text>` + light('a', 30, 34) + `<text x="40" y="36.5" font-size="7.5" fill="${DK}" ${T}>Amber: charging. Wait.</text>` + light('r', 30, 54) + `<text x="40" y="56.5" font-size="7.5" fill="${DK}" ${T}>Red: fault. Do not use.</text>` + light('g', 30, 74) + `<text x="40" y="76.5" font-size="7.5" fill="${DK}" ${T}>Green: see over.</text><text x="138" y="100" font-size="6.5" text-anchor="end" fill="${CORAL}" font-weight="700" ${T}>OVER ›</text>`,
  manualBack: () => `<rect x="14" y="4" width="132" height="102" rx="2" fill="#fff" stroke="${GR}"/><rect x="14" y="4" width="132" height="14" fill="${TEAL}"/><text x="22" y="14" font-size="7" fill="#fff" font-weight="700" ${T}>GREEN LIGHTS</text>` + light('g', 30, 36) + `<text x="40" y="34" font-size="7.5" fill="${DK}" ${T}>Plain green: calibrating.</text><text x="40" y="43" font-size="7.5" fill="${DK}" ${T}>Leave it in the bay.</text>` + light('gd', 30, 64) + `<text x="40" y="62" font-size="7.5" fill="${DK}" ${T}>Green with a white dot:</text><text x="40" y="71" font-size="7.5" fill="${DK}" font-weight="700" ${T}>full and ready to use.</text><text x="22" y="98" font-size="5.5" fill="${ST}" ${T}>Corvane Medical · Service manual p. 14</text>`,
  template: () => `<g transform="rotate(-90 80 59) scale(.9) translate(9 6)">${template()}</g>`,
  lined: () => boardBase() + template(),
  battery: () => `<ellipse cx="80" cy="98" rx="30" ry="4" fill="#000" opacity=".3"/>` + `<g transform="translate(80 54) scale(2.3) translate(-11 -15)">${battery(0, 0)}</g>` + light('gd', 102, 34, 4),
  lights: s => `<rect width="160" height="110" fill="${s.f.lit ? '#e8f6f8' : '#163c46'}"/><path d="M80 0v14M80 14l-34 20M80 14l34 20" stroke="${ST}" stroke-width="4"/>` + [46, 114].map(x => (s.f.lit ? `<path d="M${x - 22} 40l-14 66h72l-14-66z" fill="#fffbe0" opacity=".55"/>` : '') + `<ellipse cx="${x}" cy="40" rx="26" ry="10" fill="${GR}"/><ellipse cx="${x}" cy="42" rx="22" ry="7" fill="${s.f.lit ? '#fffbe0' : '#56707a'}"/>` + rep(3, i => `<circle cx="${x - 10 + i * 10}" cy="42" r="2.6" fill="${s.f.lit ? '#fff' : '#3f5963'}"/>`)).join(''),
  table: s => floor + `<ellipse cx="80" cy="100" rx="58" ry="3" fill="#000" opacity=".3"/><rect x="70" y="58" width="20" height="34" fill="${ST}"/><rect x="48" y="90" width="64" height="6" rx="2" fill="${GR}"/><rect x="22" y="48" width="70" height="10" rx="3" fill="${MINT}"/><rect x="16" y="46" width="12" height="10" rx="3" fill="${MINT}"/>` + (s.f.table
    ? `<rect x="92" y="50" width="42" height="7" rx="3" fill="${MINT}" transform="rotate(-14 92 54)"/><rect x="94" y="58" width="42" height="7" rx="3" fill="${GR}"/><text x="114" y="40" font-size="7" text-anchor="middle" fill="${CORAL}" font-weight="700" ${T}>LEFT</text>`
    : `<rect x="92" y="50" width="42" height="7" rx="3" fill="${GR}"/><rect x="92" y="58" width="42" height="7" rx="3" fill="${GR}"/>`),
  drill: s => floor + `<rect x="18" y="60" width="124" height="6" rx="2" fill="${GR}"/><path d="M30 66v30M130 66v30" stroke="${ST}" stroke-width="3"/><path d="M44 30h52a10 10 0 0 1 0 20H72l-6 0z" fill="${s.f.drill ? CORAL : '#d9dfe1'}"/><rect x="106" y="36" width="20" height="8" fill="${ST}"/><path d="M126 40h10" stroke="${DK}" stroke-width="2.5"/><path d="M62 50l-6 10h18l2-10z" fill="${DK}"/>` + (s.f.drill ? `<g transform="translate(55 30) scale(.55)">${battery(0, 28)}</g>` : `<rect x="55" y="45" width="20" height="10" fill="none" stroke="${RED}" stroke-dasharray="2 2"/>`) + `<text x="70" y="42" font-size="5.4" text-anchor="middle" fill="#fff" font-weight="700" ${T}>DRIVEWELL</text>`,
  folder: s => `<rect width="160" height="110" fill="#1b4a55"/><rect x="34" y="10" width="92" height="94" rx="3" fill="${MINT}"/><rect x="66" y="6" width="28" height="10" rx="2" fill="${ST}"/><rect x="42" y="20" width="76" height="76" fill="#fff"/><text x="80" y="32" font-size="7" text-anchor="middle" fill="${DK}" font-weight="700" ${T}>THEATRE 4 · 06:00</text>` + rep(5, i => `<path d="M50 ${42 + i * 8}h${56 - (i % 2) * 14}" stroke="${GR}" stroke-width="2"/>`) + (s.f.folder ? '' : `<rect x="96" y="70" width="40" height="30" fill="#111c20" stroke="${ST}" transform="rotate(-12 116 85)"/>`),
  xray: () => `<rect width="160" height="110" fill="#0d1417"/><g transform="rotate(180 80 55)"><path d="M30 34c10-16 40-18 50-6 10-12 40-10 50 6-4 18-20 22-30 18-6 4-14 6-20 6s-14-2-20-6c-10 4-26 0-30-18z" fill="none" stroke="#cfe3e8" stroke-width="3"/><circle cx="54" cy="52" r="8" fill="none" stroke="#cfe3e8" stroke-width="3"/><circle cx="106" cy="52" r="8" fill="none" stroke="#cfe3e8" stroke-width="3"/><path d="M58 58l6 44M102 58l-6 44" stroke="#cfe3e8" stroke-width="6" stroke-linecap="round"/><circle cx="106" cy="52" r="10" fill="none" stroke="${CORAL}" stroke-width="1.5" stroke-dasharray="3 2"/><rect x="132" y="8" width="18" height="18" fill="#fff"/><text x="141" y="22" font-size="14" text-anchor="middle" fill="#000" font-weight="700" ${T}>L</text><text x="10" y="98" font-size="7" fill="#e8f2f4" font-weight="700" ${T}>OKAFOR, J · LEFT HIP</text><text x="10" y="106" font-size="5" fill="#9fb6bc" ${T}>St Aldric’s Radiology</text></g>`,
  cover: () => `<rect width="160" height="110" fill="${TEAL}"/><path d="M80 0v18M80 18l-36 22M80 18l36 22" stroke="${ST}" stroke-width="4"/>` + [44, 116].map(x => `<path d="M${x - 20} 44l-14 66h68l-14-66z" fill="#fffbe0" opacity=".25"/><ellipse cx="${x}" cy="44" rx="24" ry="9" fill="${GR}"/><ellipse cx="${x}" cy="46" rx="20" ry="6" fill="#fffbe0"/>`).join('') + `<rect x="56" y="84" width="48" height="8" rx="3" fill="${MINT}"/><text x="80" y="104" font-size="9" text-anchor="middle" fill="#fff" font-weight="800" ${T}>4</text>`,
  ready: () => `<rect width="160" height="110" fill="#e8f6f8"/><path d="M80 0v14M80 14l-34 20M80 14l34 20" stroke="${ST}" stroke-width="4"/>` + [46, 114].map(x => `<path d="M${x - 22} 40l-14 66h72l-14-66z" fill="#fffbe0" opacity=".7"/><ellipse cx="${x}" cy="40" rx="26" ry="10" fill="${GR}"/><ellipse cx="${x}" cy="42" rx="22" ry="7" fill="#fffbe0"/>`).join('') + `<rect x="40" y="78" width="80" height="10" rx="3" fill="${MINT}"/><circle cx="132" cy="22" r="13" fill="${DK}"/><text x="132" y="25" font-size="7" text-anchor="middle" fill="#fff" font-weight="700" ${T}>5:52</text>`
};

/* ---------- story-only sounds ---------- */
SFX.beep = () => { tone(1046, 0, .12, 'sine', .07); tone(1046, .2, .12, 'sine', .07); };
SFX.unlock = () => { tone(880, 0, .1, 'sine', .06); tone(1318, .1, .18, 'sine', .06); noise(.25, .3, .2, 900, .6, 'lowpass', 200); };
SFX.whirr = () => { tone(140, 0, .9, 'sawtooth', .035, 520); noise(0, .9, .06, 2400, 2, 'bandpass', 3600); };
SFX.hum = () => { tone(110, 0, 1.6, 'sine', .08); tone(220, .05, 1.4, 'sine', .04); tone(660, .3, .9, 'sine', .02); };
SFX.snap = () => { noise(0, .12, .4, 2600, 1, 'highpass'); tone(320, 0, .1, 'square', .03, 180); };

const lineUp = g => { g.sfx('shimmer'); g.drop(7); g.deal([8]); g.say('The template settles over the whiteboard. Each of its four windows frames exactly one number.'); };

CardEscape.run({
  id: 'theatre-four',
  title: 'Theatre Four',
  tagline: 'An escape room played with cards',
  logo: '<svg viewBox="0 0 64 56" aria-hidden="true"><rect x="6" y="6" width="52" height="44" rx="10" fill="#4fd1c5"/><path d="M32 16v24M20 28h24" stroke="#0f3d48" stroke-width="7" stroke-linecap="round"/></svg>',
  mistakeWord: 'wrong',
  mistakeNoun: 'calls',
  ratingName: 'checks',
  ratingIcon: check,
  par: { mistakes: 2, hints: 3, minutes: 20 },
  noEffect: (a, b) => `The ${a.t.toLowerCase()} and the ${b.t.toLowerCase()} have nothing to do with each other.`,

  // Background sound: layers chosen from the game state (see engine.js, "ambience").
  ambienceVolume: 1.6,
  ambience: s => [
    { id: 'hvac', type: 'noise', color: 'brown', freq: 300, gain: .09 },
    { id: 'lights', type: 'drone', notes: [120, 240], wave: 'sine', detune: 1, gain: .008 },
    s.sc === 'A' && { id: 'relays', type: 'events', every: [6, 12], play: (tone, noise) => noise(0, .08, .05, 1200, 2) },
    s.sc === 'B' && { id: 'monitor', type: 'events', every: [1, 1], on: !!s.f.lit, play: (tone, noise, l) => tone(960, 0, .07, 'sine', l.on ? .018 : .006) }
  ],

  start: { scene: 'A', dealt: [2, 3, 4, 5], say: '4:40 a.m. The depot door clicked shut behind you, and the badge reader went red.' },

  scenes: {
    A: { name: 'Equipment depot', cards: [2, 3, 4, 5], desc: 'Stretchers, chargers and a whiteboard. A power surge reset everything, including the door.' },
    B: { name: 'Theatre 4', cards: [10, 11, 12, 13], desc: 'Cold, dark and spotless. The emergency hip operation starts at six.', open: s => s.f.depot }
  },

  cards: {
    2: { k: 'loc', t: 'Depot door', art: A.door, d: s => s.f.depot ? 'Open. Theatre 4 is down the corridor.' : 'The badge reader is dead after the surge. There is a four-digit override keypad.', chip: s => s.f.depot ? ['ok', 'Open'] : ['', 'Locked'] },
    3: { k: 'loc', t: 'Stretcher', art: A.stretcher, d: s => s.f.basket ? 'A Corvane Glide stretcher, waiting for its yearly service. The basket is empty.' : 'A Corvane Glide stretcher, waiting for its yearly service. Papers in the basket underneath.', chip: s => s.f.basket && ['ok', 'Searched'] },
    4: { k: 'loc', t: 'Charging rack', art: A.rack, d: s => s.f.battery ? 'Three batteries left, charging away.' : 'Four drill batteries in a charger. Each bay has a status light. Only one battery is full.', chip: s => s.f.battery && ['ok', 'Taken'] },
    5: { k: 'loc', t: 'Whiteboard', art: A.board, d: s => s.f.sheet ? 'Rows of asset tag numbers, scrawled in two colours.' : 'Rows of asset tag numbers, scrawled in two colours. A clear sheet is clipped to one corner.', chip: s => s.f.sheet && ['ok', 'Searched'] },
    6: { k: 'clue', t: 'Charger manual', art: A.manualFront, d: 'A page from the CR-4 charger manual, about the status lights.', back: { art: A.manualBack, d: 'The back of the page: what the green lights mean.' } },
    7: { k: 'item', t: 'Clear template', art: A.template, d: 'A clear plastic sheet with four windows cut in it. Lay it over something.',
      overlay: { on: 5, art: template, pivot: [80, 59], start: { x: 24, y: -10, r: 270 }, prompt: 'Turn it so the writing reads properly, then slide it until each window frames one number.', ok: lineUp } },
    8: { k: 'clue', t: 'Template on whiteboard', art: A.lined, d: 'Lined up, each window frames one number. Read them left to right.' },
    9: { k: 'item', t: 'Charged battery', art: A.battery, d: 'A full drill battery. The white dot glows.' },
    10: { k: 'loc', t: 'Surgical lights', art: A.lights, d: s => s.f.lit ? 'Bright, even and shadowless.' : 'Two big light heads, dark. They come on with the pre-op checklist.', chip: s => s.f.lit ? ['ok', 'On'] : ['', 'Off'] },
    11: { k: 'loc', t: 'Operating table', art: A.table, d: s => s.f.table ? 'Set up for a left hip. The leg support is angled and locked.' : 'The table must be set up for the correct side before the patient arrives.', chip: s => s.f.table ? ['ok', 'Set'] : ['', 'Not set'] },
    12: { k: 'loc', t: 'Surgical drill', art: A.drill, d: s => s.f.drill ? 'A Drivewell drill with a full battery. Ready.' : 'A Corvane Drivewell drill on the instrument trolley. The battery slot is empty.', chip: s => s.f.drill ? ['ok', 'Ready'] : ['', 'No battery'] },
    13: { k: 'loc', t: 'Patient folder', art: A.folder, d: s => s.f.folder ? 'The theatre list and consent forms. All in order.' : 'The folder for the six o’clock case. A film is sticking out.', chip: s => s.f.folder && ['ok', 'Searched'] },
    14: { k: 'clue', t: 'X-ray', art: A.xray, turn: true, d: 'The patient’s hip X-ray, hung upside down by someone in a hurry.',
      onTurn: (q, g) => { if (q === 2 && !g.f.xray) { g.f.xray = 1; g.sfx('good'); g.say('The right way up, the label reads clearly: LEFT HIP.'); } } }
  },

  panels: {
    3: s => !s.f.basket && { type: 'button', label: 'Check the basket', run: g => { g.f.basket = 1; g.deal([6]); g.say('In the basket: a page torn from the charger manual. There is printing on both sides.'); } },
    5: s => !s.f.sheet && { type: 'button', label: 'Unclip the sheet', run: g => { g.sfx('snap'); g.f.sheet = 1; g.deal([7]); g.say('A clear template with four windows. It is meant to be laid over something.'); } },
    2: s => s.f.depot ? s.sc === 'A' && { type: 'goto', label: 'Go to Theatre 4', scene: 'B' } : { type: 'code', chars: 'digits', answer: '2604', prompt: 'Enter the four-digit override.', fail: 'The keypad beeps twice and stays red.', ok: g => { g.sfx('unlock'); g.f.depot = 1; g.scene('B'); g.deal([10, 11, 12, 13], false); g.say('The light turns green and the door releases. You wheel your kit down the corridor into Theatre 4. The clock says 5:12.'); } },
    4: s => !s.f.battery && { type: 'sequence', options: BAYS.map(([k, n], i) => ({ id: String(i + 1), label: n, sfx: 'click' })), answer: ['3'], prompt: 'Take one battery. Only a full one will do.', fail: 'That one is not ready. The charger beeps at you and you slot it back in.', ok: g => { g.sfx('beep'); g.f.battery = 1; g.deal([9]); g.say('Bay 3 releases a full battery with a satisfied beep.'); } },
    13: s => !s.f.folder && { type: 'button', label: 'Open the folder', run: g => { g.f.folder = 1; g.deal([14]); g.say('Inside the folder: the patient’s hip X-ray.'); } },
    11: s => !s.f.table && { type: 'sequence', options: [{ id: 'L', label: 'Set up for the left hip' }, { id: 'R', label: 'Set up for the right hip' }], answer: ['L'], prompt: 'Which side is the operation on?', fail: 'You stop before locking it: that is the wrong side. Check the X-ray.', ok: g => { g.sfx('snap'); g.f.table = 1; g.say('Leg support angled and locked, for a left hip.'); } },
    10: s => !s.f.lit && { type: 'button', label: 'Run the pre-op checklist', run: g => {
      const gaps = [!g.f.drill && 'the drill has no battery', !g.f.table && 'the table is not set up'].filter(Boolean);
      if (gaps.length) { g.sfx('nope'); return g.say('The checklist stops: ' + gaps.join(', and ') + '.'); }
      g.sfx('hum'); g.f.lit = 1; g.say('Every line on the checklist turns green, and the lights come up.'); g.win();
    } }
  },

  uses: {
    '9>12': g => { g.sfx('whirr'); g.f.drill = 1; g.drop(9); g.say('The battery clicks in. A short test run: the drill whirrs, smooth and steady.'); },
    '9>10': g => { g.sfx('nope'); g.say('The lights run on mains power. The battery is for the drill.'); },
    '7>14': g => { g.sfx('nope'); g.say('The windows don’t line up with anything on the X-ray. The template belongs to the whiteboard.'); },
    '6>4': g => { g.say('Hold the page next to the rack and compare. Turn it over for the green lights.'); },
    '14>11': g => { g.say('Pin the X-ray up and read the label. Open it and rotate it if it is upside down.'); }
  },

  hints: {
    3: ['There are papers in the stretcher’s basket.'],
    5: ['A clear sheet is clipped to the whiteboard. Take it.', 'Drag the clear template onto the whiteboard. Rotate it so the writing reads properly and slide it until each window frames one number.'],
    2: ['The door code is hidden on the whiteboard.', 'Line the template up over the whiteboard and read its four windows from left to right.', 'The code is 2 6 0 4.'],
    4: ['Only one battery is full. The manual page explains the lights.', 'Two bays show green. Turn the manual page over to see what each green means.', 'Green with a white dot means full. Take bay 3.'],
    12: ['The drill needs a battery.', 'Drag the charged battery onto the drill.'],
    13: ['Open the patient folder.'],
    11: ['The X-ray shows which side to operate on.', 'The X-ray is upside down. Open it and rotate it twice to read the label.', 'It is the left hip.'],
    10: ['Run the checklist once the drill is charged and the table is set up.']
  },
  solved: { 3: s => s.f.basket, 5: s => s.f.sheet, 2: s => s.f.depot, 4: s => s.f.battery, 12: s => s.f.drill, 13: s => s.f.folder, 11: s => s.f.table, 10: s => s.f.lit },

  intro: {
    art: A.cover,
    title: 'Theatre Four',
    text: 'You are the on-call service engineer for Corvane Medical. Theatre 4 at St Aldric’s has an emergency hip replacement booked for six. At 4:40 a power surge reset the hospital’s equipment depot, and its door locked with you inside. Get out, and get Theatre 4 ready before the team arrives.',
    how: [
      ['M3 5h9v14H3zM12 9l6-3 3 12-6 3z', 'Tap a card to look closer. Some cards can be turned over or rotated.'],
      ['M4 12h12M12 6l6 6-6 6', 'Drag a card from your hand onto another card to use them together, or to lay it on top.'],
      ['M5 12l4 4 10-10', 'A wrong call counts against you. Each hint adds one to your count.']
    ],
    button: 'Start the shift'
  },
  end: {
    no: 15, title: 'Ready at 5:52', art: A.ready,
    text: 'The lights come up white and even. The drill is charged, the table is set for a left hip, and the X-ray hangs the right way up. At 5:52 the surgical team walks into a theatre that looks as if nothing ever went wrong, which is the whole job. Nobody will know you were here. You go and find a coffee.'
  }
});
