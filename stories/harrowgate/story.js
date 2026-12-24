/*
  The Long Night at Harrowgate: a long gothic story for the Card Escape engine (45–60 minutes, five chapters).
  You are house-sitting Harrowgate Hall when the great clock strikes midnight and drops you into the
  Midwinter Ball of 1790, the night Agnes Harrow vanished. Midnight comes five times: 1790, 1840, 1890,
  1940 and now. Every room is the same great hall in a different year. What you do in an earlier year
  changes the later ones, and the only thing that never changes is the clock. Everything here is original.
*/
const { rep } = CardEscape.h;
const { tone, noise, SFX } = CardEscape.audio;

const NIGHT = '#120c10', WOOD = '#4a2e1e', DWOOD = '#2e1c12', GOLD = '#d8a84a', CANDLE = '#ffcf6a', IVY = '#3a6a34', STONE = '#6a6470', PAPER = '#efe4cc', INK = '#2a1e18', WINE = '#7a1e2e', BLUE = '#1c2a44', DUST = '#8a8478';
const F = 'font-family="IM Fell English, Georgia, serif"';
const B = 'font-family="EB Garamond, Georgia, serif"';
const YEAR = { A: 1790, B: 1840, C: 1890, D: 1940, E: 'Now' };
/* the same hall, a different year */
const hall = sc => {
  const bg = { A: '#2a1a14', B: '#24180f', C: '#1c2418', D: '#121826', E: '#1e1c1e' }[sc] || NIGHT;
  return `<rect width="160" height="110" fill="${bg}"/>` + rep(5, i => `<rect x="${i * 34}" y="0" width="4" height="110" fill="${sc === 'E' ? '#2a2628' : DWOOD}"/>`) + `<rect y="94" width="160" height="16" fill="${sc === 'E' ? '#2a2628' : DWOOD}"/>` +
    (sc === 'A' ? rep(4, i => `<circle cx="${20 + i * 40}" cy="14" r="10" fill="${CANDLE}" opacity=".12"/>`) : '') +
    (sc === 'C' ? rep(8, i => `<path d="M${i * 22} 0c6 14-4 22 4 36" stroke="${IVY}" stroke-width="3" fill="none" opacity=".7"/>`) : '') +
    (sc === 'E' ? rep(6, i => `<path d="M${10 + i * 26} ${(i * 13) % 30}l8 18" stroke="#4a4446" stroke-width="1"/>`) : '');
};
const candle = (x, y) => `<rect x="${x - 2}" y="${y}" width="4" height="12" fill="${PAPER}"/><path d="M${x} ${y - 7}c-3 3-2 6 0 7 2-1 3-4 0-7z" fill="${CANDLE}"/><circle cx="${x}" cy="${y - 3}" r="9" fill="${CANDLE}" opacity=".15"/>`;
/* Agnes, as painted in 1790 */
const agnes = (o = 1) => `<g opacity="${o}"><circle cx="80" cy="40" r="12" fill="#e8c8a8"/><path d="M66 38c0-20 28-20 28 0v6c-6-8-22-8-28 0z" fill="#6a3a1e"/><path d="M58 96c0-30 44-30 44 0z" fill="${WINE}"/><circle cx="80" cy="64" r="3" fill="${GOLD}"/></g>`;
const NOTES = { c: 262, d: 294, e: 330, g: 392 };

const A = {
  clock: s => hall(s.sc) + `<rect x="58" y="6" width="44" height="96" rx="4" fill="${s.sc === 'E' ? '#3a2a22' : WOOD}" stroke="${GOLD}" stroke-width="1.4"/><circle cx="80" cy="26" r="15" fill="${s.sc === 'E' ? '#c8c0a8' : PAPER}" stroke="${GOLD}" stroke-width="2"/>` + rep(12, i => `<circle cx="${80 + Math.sin(i * Math.PI / 6) * 12}" cy="${26 - Math.cos(i * Math.PI / 6) * 12}" r=".9" fill="${INK}"/>`) +
    (s.done ? `<path d="M80 26V15M80 26V16" stroke="${INK}" stroke-width="1.6"/>` : s.f.hands ? `<path d="M80 26l-1.6-9.4M80 26V14" stroke="${INK}" stroke-width="1.4"/>` : `<path d="M80 26l-1.6-9.4M80 26l-1.2-11.6" stroke="${INK}" stroke-width="1.4"/>`) +
    `<text x="80" y="36" font-size="3.6" text-anchor="middle" fill="${INK}" ${F}>HARROW · MDCCXII</text>` +
    (s.sc === 'E' && s.f.case ? `<rect x="64" y="46" width="32" height="50" fill="${NIGHT}"/><path d="M80 46v30" stroke="${GOLD}" stroke-width="1.5"/><circle cx="80" cy="78" r="5" fill="${GOLD}"/>` : `<rect x="66" y="48" width="28" height="46" rx="2" fill="${DWOOD}"/><path d="M80 50v26" stroke="${GOLD}" stroke-width="1.2"/><circle cx="80" cy="78" r="4" fill="${GOLD}"/>`) +
    (s.sc === 'C' ? `<path d="M58 70c10-6 6 12 16 8s4 14 14 10" stroke="${IVY}" stroke-width="3" fill="none"/>` : '') +
    (s.sc === 'D' && !s.f.unlocked ? `<rect x="74" y="64" width="12" height="10" rx="2" fill="#7a7a7a"/><path d="M76 64v-4a4 4 0 0 1 8 0v4" stroke="#7a7a7a" stroke-width="2" fill="none"/>` : '') +
    `<text x="148" y="104" font-size="8" text-anchor="end" fill="${GOLD}" ${F}>${YEAR[s.sc]}</text>`,
  edmund: s => hall('A') + `<circle cx="80" cy="34" r="11" fill="#e8c8a8"/><path d="M70 30c2-12 18-12 20 0" fill="#f0f0f0"/><path d="M60 100c0-36 40-36 40 0z" fill="#1e2a4a"/><path d="M72 70l8 8 8-8" stroke="${GOLD}" stroke-width="1.4" fill="none"/>` + (s.f.saw ? '' : `<circle cx="88" cy="78" r="3" fill="${GOLD}"/>`) + `<rect x="100" y="54" width="6" height="18" fill="${WINE}"/><circle cx="103" cy="52" r="4" fill="${WINE}" opacity=".6"/>`,
  portrait: s => hall(s.sc) + `<rect x="50" y="8" width="60" height="84" fill="${GOLD}"/><rect x="55" y="13" width="50" height="74" fill="${s.sc === 'E' ? '#4a4440' : '#3a2a3a'}"/>` + `<g transform="translate(80 50) scale(.62) translate(-80 -55)">${agnes(s.sc === 'E' ? .25 : 1)}</g>` + `<text x="80" y="101" font-size="5" text-anchor="middle" fill="${GOLD}" ${F}>AGNES MARY HARROW</text>`,
  garden: s => `<rect width="160" height="110" fill="#1a1e2a"/><rect x="30" y="8" width="100" height="70" fill="#0e1420" stroke="${WOOD}" stroke-width="6"/><path d="M80 8v70M30 43h100" stroke="${WOOD}" stroke-width="3"/>` + rep(10, i => `<circle cx="${40 + (i * 37) % 84}" cy="${16 + (i * 23) % 50}" r=".7" fill="#fff"/>`) + `<rect x="20" y="84" width="120" height="16" fill="#3a2a1e"/>` + (s.f.oak ? `<path d="M80 92v-6" stroke="${IVY}" stroke-width="2"/><path d="M80 86c-3-3-6-2-6 0M80 86c3-3 6-2 6 0" stroke="${IVY}" stroke-width="1.6" fill="none"/>` : '') + `<text x="80" y="108" font-size="5" text-anchor="middle" fill="${PAPER}" ${B}>a bare bed below the window</text>`,
  musicians: () => hall('A') + rep(3, i => `<circle cx="${40 + i * 40}" cy="${44}" r="8" fill="#e8c8a8"/><path d="M${28 + i * 40} 96c0-30 24-30 24 0z" fill="${['#2a4a2a', WINE, '#2a3a5a'][i]}"/>`) + `<path d="M28 60l24-16" stroke="${GOLD}" stroke-width="2"/><path d="M120 50v40c10-4 14-20 0-40z" fill="none" stroke="${GOLD}" stroke-width="1.6"/>`,
  acorn: () => `<rect width="160" height="110" fill="${PAPER}"/><ellipse cx="80" cy="64" rx="18" ry="24" fill="#a8743a"/><path d="M60 50c0-16 40-16 40 0z" fill="#6a4a2a"/><path d="M80 34v-10" stroke="#6a4a2a" stroke-width="3"/><text x="80" y="104" font-size="7" text-anchor="middle" fill="${INK}" ${B}>picked up on the drive, 2026</text>`,
  knife: () => `<rect width="160" height="110" fill="${PAPER}"/><rect x="30" y="50" width="60" height="14" rx="6" fill="${WINE}"/><path d="M90 52h44l-6 10H90z" fill="#bfc4c8"/>`,
  dancecard: () => `<rect width="160" height="110" fill="${PAPER}"/><rect x="8" y="8" width="144" height="94" fill="none" stroke="${GOLD}" stroke-width="1.4"/><text x="80" y="24" font-size="9" text-anchor="middle" fill="${WINE}" ${F}>Midwinter Ball · MDCCXC</text><text x="80" y="40" font-size="7" text-anchor="middle" fill="${INK}" ${B}>The last dance: “The Harrowgate Air”,</text><text x="80" y="50" font-size="7" text-anchor="middle" fill="${INK}" ${B}>Miss Agnes Harrow’s favourite.</text>` + rep(5, i => `<path d="M24 ${64 + i * 5}h112" stroke="${INK}" stroke-width=".5"/>`) + [['E', 50, 79], ['G', 72, 74], ['C', 94, 84], ['D', 116, 81.5]].map(([n, x, y]) => `<ellipse cx="${x}" cy="${y}" rx="3.4" ry="2.6" fill="${INK}"/><path d="M${x + 3.2} ${y}v-14" stroke="${INK}" stroke-width=".8"/><text x="${x}" y="98" font-size="7" text-anchor="middle" fill="${WINE}" ${B}>${n}</text>`).join(''),
  note: () => `<rect width="160" height="110" fill="${PAPER}"/>` + ['Midwinter, 1790.', 'My brother means to have Harrowgate,', 'and I stand between him and it.', 'If I vanish tonight, look to the clock.', 'It will keep my time.', '                                    — A.M.H.'].map((t, i) => `<text x="12" y="${22 + i * 13}" font-size="7.6" fill="${INK}" ${F}>${t}</text>`).join('') + `<text x="150" y="104" font-size="6" text-anchor="end" fill="${WINE}" ${B}>(over)</text>`,
  noteBack: () => `<rect width="160" height="110" fill="${PAPER}"/><circle cx="80" cy="48" r="30" fill="none" stroke="${INK}" stroke-width="1.4"/>` + rep(12, i => `<circle cx="${80 + Math.sin(i * Math.PI / 6) * 25}" cy="${48 - Math.cos(i * Math.PI / 6) * 25}" r="1.4" fill="${INK}"/>`) + `<path d="M80 48l-3.2-19.6M80 48l-2.6-24" stroke="${WINE}" stroke-width="2"/><text x="80" y="96" font-size="8" text-anchor="middle" fill="${INK}" ${F}>one minute to midnight</text>`,
  newel: s => hall('B') + `<path d="M20 100l50-50h70" stroke="${WOOD}" stroke-width="8" fill="none"/><rect x="52" y="40" width="18" height="60" fill="${WOOD}" stroke="${GOLD}" stroke-width="1"/><circle cx="61" cy="36" r="8" fill="${WOOD}" stroke="${GOLD}" stroke-width="1"/>` + (s.f.locket ? `<rect x="55" y="54" width="12" height="16" fill="${NIGHT}"/>` : ''),
  piano: s => hall('B') + `<path d="M20 50h120l-10 30H20z" fill="${DWOOD}"/><rect x="24" y="56" width="100" height="14" fill="${PAPER}"/>` + rep(14, i => `<path d="M${24 + i * 7.2} 56v14" stroke="${INK}" stroke-width=".6"/>`) + rep(10, i => (i % 7 === 2 || i % 7 === 6) ? '' : `<rect x="${28 + i * 7.2}" y="56" width="4" height="8" fill="${INK}"/>`) + (s.f.drawer ? `<rect x="60" y="80" width="40" height="8" fill="${NIGHT}"/>` : '') + candle(130, 36),
  desk: s => hall('B') + `<rect x="24" y="56" width="112" height="10" fill="${WOOD}"/><path d="M30 66v30M130 66v30" stroke="${WOOD}" stroke-width="5"/><rect x="60" y="68" width="40" height="14" fill="${DWOOD}" stroke="${GOLD}" stroke-width=".8"/><circle cx="80" cy="75" r="2" fill="${s.f.journal ? NIGHT : GOLD}"/>` + rep(4, i => `<rect x="${34 + i * 8}" y="${40 - i}" width="6" height="${16 + i}" fill="${[WINE, '#2a4a2a', '#2a3a5a', '#6a4a2a'][i]}"/>`) + candle(120, 40),
  locket: () => `<rect width="160" height="110" fill="${PAPER}"/><path d="M80 10v26" stroke="${GOLD}" stroke-width="1.4"/><ellipse cx="80" cy="60" rx="22" ry="26" fill="${GOLD}"/><ellipse cx="80" cy="60" rx="16" ry="20" fill="#3a2a3a"/><g transform="translate(80 58) scale(.36) translate(-80 -55)">${agnes()}</g>`,
  deskkey: () => `<rect width="160" height="110" fill="${PAPER}"/><circle cx="56" cy="55" r="10" fill="none" stroke="${GOLD}" stroke-width="4"/><path d="M66 55h44M100 55v8" stroke="${GOLD}" stroke-width="4"/><text x="80" y="88" font-size="7" text-anchor="middle" fill="${INK}" ${B}>a small key from the pianoforte</text>`,
  journal: () => `<rect width="160" height="110" fill="${PAPER}"/><text x="8" y="12" font-size="7" fill="${WINE}" ${F}>Thomas Harrow, his journal, 1840</text>` + ['Father would never speak of Aunt Agnes.', 'The servants say she was walled up in the', 'clock tower the night of the 1790 ball.', 'The tower stair fell in 1815. Now the tower', 'can be reached only by its high window,', 'and there is no tree by it, and no ladder', 'long enough. Every midnight, the house', 'remembers.'].map((t, i) => `<text x="8" y="${24 + i * 10.4}" font-size="6.6" fill="${INK}" ${B}>${t}</text>`).join('') + `<text x="152" y="106" font-size="5.4" text-anchor="end" fill="${WINE}" ${B}>(over)</text>`,
  journalBack: () => `<rect width="160" height="110" fill="${PAPER}"/>` + ['From the clockmaker’s book: the clock', 'was made with a locked case. Its key', 'hangs in the tower, by the works.', '', 'To lay her to rest: open the case with', 'its key, set the hands to the minute', 'she was lost, and give back to her', 'what was taken.'].map((t, i) => `<text x="8" y="${18 + i * 11}" font-size="6.8" fill="${INK}" ${B}>${t}</text>`).join(''),
  oak: s => `<rect width="160" height="110" fill="#1c2a24"/><rect x="0" y="0" width="56" height="110" fill="${STONE}"/><rect x="18" y="14" width="20" height="26" fill="${NIGHT}" stroke="${PAPER}" stroke-width="1"/>` + (s.f.oak ? `<path d="M110 110V60c0-10-6-20-20-30M110 70c8-10 20-14 30-14M104 50c-20-8-40-14-60-20" stroke="#4a3a2a" stroke-width="7" fill="none"/><circle cx="110" cy="36" r="26" fill="${IVY}" opacity=".85"/><circle cx="70" cy="28" r="18" fill="${IVY}" opacity=".8"/>` + (s.f.climb ? `<path d="M46 30c10 4 20 2 30 0" stroke="#c8b078" stroke-width="2" fill="none"/>` : '') : `<path d="M60 100h100" stroke="#2e4a26" stroke-width="12"/><text x="108" y="70" font-size="6.6" text-anchor="middle" fill="${PAPER}" ${B}>bare lawn</text>`),
  tower: s => `<rect width="160" height="110" fill="#1c2a24"/><rect x="40" y="0" width="80" height="110" fill="${STONE}"/>` + rep(10, i => `<path d="M40 ${i * 11}h80" stroke="#5a5460" stroke-width="1"/>`) + `<rect x="64" y="16" width="32" height="40" rx="16" fill="${s.f.key ? '#3a3020' : NIGHT}" stroke="${PAPER}" stroke-width="1"/><text x="80" y="104" font-size="6" text-anchor="middle" fill="${PAPER}" ${B}>forty feet up</text>`,
  shed: s => `<rect width="160" height="110" fill="#1c2a24"/><path d="M30 50l50-26 50 26v50H30z" fill="#4a3a2a"/><rect x="66" y="62" width="28" height="38" fill="${s.f.shed ? NIGHT : '#3a2a1e'}"/>` + (s.f.shed ? '' : `<path d="M100 70c6 0 10 4 10 10s-4 10-10 10-10-4-10-10" stroke="#c8b078" stroke-width="3" fill="none"/>`),
  rope: () => `<rect width="160" height="110" fill="${PAPER}"/>` + rep(4, i => `<ellipse cx="80" cy="55" rx="${30 - i * 6}" ry="${20 - i * 4}" fill="none" stroke="#a88a4a" stroke-width="4"/>`) + `<path d="M110 55c10 10 20 30 30 40" stroke="#a88a4a" stroke-width="4" fill="none"/>`,
  oldkey: s => `<rect width="160" height="110" fill="${PAPER}"/><circle cx="46" cy="55" r="14" fill="none" stroke="${s.f.keyok ? GOLD : '#8a5a3a'}" stroke-width="6"/><path d="M60 55h66M114 55v14M124 55v10" stroke="${s.f.keyok ? GOLD : '#8a5a3a'}" stroke-width="6"/>` + (s.f.keyok ? '' : rep(8, i => `<circle cx="${62 + i * 8}" cy="${52 + (i % 3) * 3}" r="2" fill="#a0461e" opacity=".8"/>`)) + `<text x="80" y="96" font-size="7" text-anchor="middle" fill="${INK}" ${B}>${s.f.keyok ? 'clean, and it turns freely' : 'rusted solid'}</text>`,
  matron: s => hall('D') + `<rect x="20" y="56" width="120" height="10" fill="#5a5a50"/><circle cx="60" cy="36" r="10" fill="#e8c8a8"/><path d="M50 30h20l-4-8h-12z" fill="#f0f0f0"/><path d="M42 96c0-30 36-30 36 0z" fill="#2a4a6a"/><path d="M56 60h8M60 56v8" stroke="#c83030" stroke-width="2"/><rect x="96" y="44" width="30" height="12" fill="${PAPER}"/>` + (s.f.matron ? '' : `<rect x="110" y="38" width="10" height="8" fill="#7a7a7a"/>`),
  blackout: s => hall('D') + `<rect x="34" y="8" width="92" height="80" fill="#0a0a10"/><path d="M34 8h46v80H34zM80 8h46v80H80z" fill="#14141c" stroke="#2a2a34"/><text x="80" y="100" font-size="6" text-anchor="middle" fill="${PAPER}" ${B}>BLACKOUT · BY ORDER</text>`,
  oilcan: () => `<rect width="160" height="110" fill="${PAPER}"/><path d="M50 50h40v40H50z" fill="#4a6a4a"/><path d="M90 60l30-20" stroke="#4a6a4a" stroke-width="5"/><rect x="58" y="40" width="24" height="10" fill="#3a3a3a"/><text x="70" y="74" font-size="6" text-anchor="middle" fill="${PAPER}" ${B}>OIL</text>`,
  logbook: () => `<rect width="160" height="110" fill="${PAPER}"/><text x="8" y="12" font-size="7" fill="#2a4a6a" ${B} font-weight="600">WARD LOG · HARROWGATE AUX. HOSPITAL</text>` + ['3 Dec 1940. Patients complain the hall', 'clock strikes midnight at all hours.', 'Major Ames has had it padlocked.', 'Combination is the year on its face', '(“for the sake of history”, he says).', 'Sister Pike swears she saw a lady in', 'red standing by it. Prescribed: tea.'].map((t, i) => `<text x="8" y="${26 + i * 11}" font-size="6.6" fill="${INK}" ${B}>${t}</text>`).join(''),
  door: () => hall('E') + `<rect x="46" y="10" width="68" height="86" rx="34" fill="#2a1e18"/><rect x="52" y="16" width="56" height="80" rx="28" fill="#3a2a20"/><circle cx="98" cy="60" r="3" fill="${DUST}"/><text x="80" y="104" font-size="6" text-anchor="middle" fill="${PAPER}" ${B}>always opens onto 11:59</text>`,
  cover: () => `<rect width="160" height="110" fill="#14101e"/><circle cx="124" cy="22" r="12" fill="#e8e0c8" opacity=".8"/><path d="M20 110V54l30-24 30 24h20V40l14-10 14 10v70z" fill="#0a0810"/>` + rep(6, i => `<rect x="${30 + i * 12}" y="${60 + (i % 2) * 14}" width="5" height="8" fill="${i === 2 ? CANDLE : '#1e1a2a'}"/>`) + `<circle cx="114" cy="50" r="5" fill="${PAPER}" opacity=".7"/><path d="M114 50v-3M114 50h2" stroke="${INK}" stroke-width=".8"/>`,
  dawn: () => `<rect width="160" height="110" fill="#e8c8a0"/><circle cx="40" cy="70" r="18" fill="#fff0c8"/><path d="M0 84h160v26H0z" fill="#5a6a4a"/><path d="M70 84V50l30-24 30 24v34z" fill="#4a4048"/><rect x="96" y="56" width="8" height="12" fill="#e8c8a0"/><path d="M30 84c0-20 10-30 12-40" stroke="#3a3020" stroke-width="3" fill="none"/>`
};

/* ---------- story-only sounds ---------- */
SFX.strike = () => [0, 1, 2, 3].forEach(i => { tone(220, i * .55, 1.4, 'sine', .07); tone(440, i * .55, 1, 'sine', .03); });
SFX.note_c = () => tone(NOTES.c, 0, 1.2, 'triangle', .07); SFX.note_d = () => tone(NOTES.d, 0, 1.2, 'triangle', .07);
SFX.note_e = () => tone(NOTES.e, 0, 1.2, 'triangle', .07); SFX.note_g = () => tone(NOTES.g, 0, 1.2, 'triangle', .07);
SFX.air = () => ['e', 'g', 'c', 'd'].forEach((n, i) => tone(NOTES[n], i * .35, .9, 'triangle', .05));
SFX.whisper = () => noise(0, 1.6, .1, 1800, 2);
SFX.rest = () => [523, 659, 784, 1047].forEach((f, i) => tone(f, i * .3, 2.4, 'sine', .035));

const STRIKE = { A: 'B', B: 'C', C: 'D', D: 'E' };
const READY = { A: f => f.saw, B: f => f.locket && f.journal, C: f => f.key, D: f => f.unlocked && f.keyok };
const ARRIVE = { B: [11, 12, 13], C: [16, 17, 18], D: [23, 24], E: [29] };
const SAYS = {
  B: 'The clock strikes. Candles gutter and become oil lamps. Fifty years have passed: the hall is a library now.',
  C: 'The clock strikes. The lamps die. Ivy has come in through the windows: nobody has lived here for years.',
  D: 'The clock strikes. Iron beds in rows, the smell of carbolic. The hall is a hospital, and the windows are blacked out.',
  E: 'The clock strikes. Dust sheets, a torch on the floor where you left it. Your own time. The clock reads 11:59.'
};

CardEscape.run({
  id: 'harrowgate',
  title: 'The Long Night at Harrowgate',
  tagline: 'A long escape room played with cards',
  logo: '<svg viewBox="0 0 64 56" aria-hidden="true"><rect x="22" y="2" width="20" height="52" rx="2" fill="#4a2e1e" stroke="#d8a84a"/><circle cx="32" cy="14" r="7" fill="#efe4cc"/><path d="M32 14l-1-5M32 14l-.6-6" stroke="#2a1e18" stroke-width="1.2"/></svg>',
  mistakeWord: 'chills',
  mistakeNoun: 'chills',
  ratingName: 'candles',
  par: { mistakes: 4, hints: 6, minutes: 50 },
  noEffect: (a, b) => `You try the ${a.t.toLowerCase()} on the ${b.t.toLowerCase()}. The clock ticks on, patient as ever.`,

  // Background sound: layers chosen from the game state (see engine.js, "ambience").
  ambienceVolume: 1.8,
  ambience: s => s.done ? [
    { id: 'dawn', type: 'drone', notes: [262, 330, 392], wave: 'sine', freq: 1400, gain: .01, swell: { rate: .05, depth: .4 } },
    { id: 'birds', type: 'events', every: [2, 5], play: tone => { const f = 2200 + Math.random() * 1200; tone(f, 0, .12, 'sine', .006, f * 1.2); } }
  ] : [
    { id: 'tick', type: 'events', every: [1, 1], play: (tone, noise) => noise(0, .02, .03, 2600, 3) },
    { id: 'house', type: 'noise', color: 'brown', freq: 220, gain: .05 },
    s.sc === 'A' && { id: 'ball', type: 'drone', notes: [196, 247, 294], wave: 'triangle', freq: 700, gain: .012, swell: { rate: .2, depth: .5 } },
    s.sc === 'A' && { id: 'crowd', type: 'noise', color: 'pink', filter: 'bandpass', freq: 600, q: 1, gain: .02, swell: { rate: .3, depth: .5 } },
    s.sc === 'B' && { id: 'fire', type: 'events', every: [.2, .9], play: (tone, noise) => noise(0, .03, .02 + Math.random() * .02, 1800 + Math.random() * 1500, 1.5) },
    s.sc === 'B' && { id: 'rain', type: 'noise', color: 'pink', filter: 'highpass', freq: 2500, gain: .012 },
    s.sc === 'C' && { id: 'wind', type: 'noise', color: 'pink', filter: 'bandpass', freq: 400, q: .8, gain: .05, sweep: { rate: .05, depth: .5 }, swell: { rate: .08, depth: .6 } },
    s.sc === 'C' && { id: 'owl', type: 'events', every: [10, 20], play: tone => { tone(392, 0, .4, 'sine', .015, 370); tone(392, .6, .7, 'sine', .015, 350); } },
    s.sc === 'D' && { id: 'wireless', type: 'noise', color: 'white', filter: 'bandpass', freq: 3000, q: 2, gain: .004 },
    s.sc === 'D' && { id: 'siren', type: 'drone', notes: [330], wave: 'triangle', freq: 1000, gain: .004, sweep: { rate: .12, depth: .4 }, swell: { rate: .12, depth: .9 } },
    s.sc === 'E' && { id: 'draught', type: 'noise', color: 'pink', filter: 'bandpass', freq: 700, q: 1.4, gain: .03, swell: { rate: .06, depth: .7 } },
    { id: 'whisper', type: 'events', every: [18, 34], play: (tone, noise) => noise(0, 1.4, .02, 1800, 2) }
  ],

  start: { scene: 'A', dealt: [2, 3, 4, 5, 6, 7, 8], hand: [7, 8], say: 'The clock strikes twelve, and the dust sheets are gone. Candles, a string trio, a hall full of powdered wigs. The clock reads 11:59.' },

  scenes: {
    A: { name: '1790', cards: [2, 3, 4, 5, 6], desc: 'The Midwinter Ball, 1790: candles, a string trio, and Edmund Harrow at the foot of the stairs. Agnes is nowhere to be seen.' },
    B: { name: '1840', cards: [2, 11, 12, 13], desc: 'The hall as a library, 1840: the grand stair, a pianoforte, and Thomas Harrow’s desk.', open: s => s.f.yB,
      chapter: { kicker: 'Second midnight · 1840', title: 'The library', text: 'The candles become oil lamps, the dancers become bookcases, and fifty years go by in a single stroke of the bell. Rain against the windows. On the desk, someone has been writing about the night you just left: Thomas Harrow, Edmund’s son, who has spent his life trying to understand his family’s curse.' } },
    C: { name: '1890', cards: [2, 16, 17, 18], desc: 'The hall gone to ivy, 1890: the family has left. Through the broken windows, the garden and the tower.', open: s => s.f.yC,
      chapter: { kicker: 'Third midnight · 1890', title: 'The empty house', text: 'Wind. The library is gone, the books sold, the windows broken. Ivy hangs from the gallery. The Harrows have left Harrowgate for good, and only the clock still stands where it always has, ticking toward a midnight that never quite arrives. Through the empty window frames you can see the garden, and the old clock tower.' } },
    D: { name: '1940', cards: [2, 23, 24], desc: 'The hall as a hospital ward, 1940: iron beds, the matron’s station, blackout curtains.', open: s => s.f.yD,
      chapter: { kicker: 'Fourth midnight · 1940', title: 'The ward', text: 'Rows of iron beds and the smell of carbolic. The army has made Harrowgate a convalescent hospital. Someone has padlocked the clock and hung a sign on it: DO NOT WIND. BY ORDER. A matron in a starched cap looks up from her desk at you, and does not seem surprised.' } },
    E: { name: 'Now', cards: [2, 4, 29], desc: 'Your own time: dust sheets, a dead torch, and the faded portrait. The clock reads 11:59.', open: s => s.f.yE,
      chapter: { kicker: 'Fifth midnight · Now', title: 'Home, nearly', text: 'Dust sheets. Your torch on the floor where you dropped it. Your own century. But the clock still reads 11:59, and when you try the front door it opens, not onto the drive, but onto this same hall, at this same minute. Agnes’s portrait has faded almost to nothing. Whatever you came to do, it has to be done here.' } }
  },

  cards: {
    2: { k: 'loc', t: 'The clock', art: A.clock, d: s => s.done ? 'Midnight. At last.' : s.sc === 'E' ? (s.f.hands ? 'The case is open and the hands are set to 11:59. Something is still missing.' : s.f.case ? 'The case is open. Inside, the pendulum, and the hands waiting to be set.' : 'The same clock, in your own time. 11:59. Its case has a keyhole.') : s.sc === 'D' && !s.f.unlocked ? 'Padlocked by the army: DO NOT WIND. The padlock has four number wheels.' : 'Harrowgate’s great clock, the same in every year. Its face reads HARROW · MDCCXII, and its hands are always at one minute to midnight.', chip: s => s.done ? ['ok', 'Midnight'] : ['', '11:59'] },
    3: { k: 'loc', t: 'Edmund Harrow', art: A.edmund, d: s => s.f.saw ? 'Edmund, red-faced and smiling, toasting his own house.' : 'Master of Harrowgate, glass in hand, watching the stairs. A gold locket hangs from his watch chain: a woman’s locket.', chip: s => s.f.saw && ['ok', 'Watched'] },
    4: { k: 'loc', t: 'Agnes’s portrait', art: A.portrait, d: s => s.sc === 'E' ? 'Faded almost to nothing. In 1790 she was painted with a gold locket at her throat.' : 'A portrait of Agnes Harrow, in red, with a gold locket at her throat. The paint is barely dry.', chip: s => s.sc === 'A' && s.f.note && ['ok', 'Searched'] },
    5: { k: 'loc', t: 'Garden window', art: A.garden, d: s => s.f.oak ? 'An acorn, planted in the bed below the window, right under the old tower.' : 'A tall window over the garden. Just below it, under the clock tower, is a bare flower bed.', chip: s => s.f.oak && ['ok', 'Planted'] },
    6: { k: 'loc', t: 'The musicians', art: A.musicians, d: 'A string trio, tuning up for the last dance of the night.', chip: s => s.f.tune && ['ok', 'Heard'] },
    7: { k: 'item', t: 'Acorn', art: A.acorn, d: 'You picked it up on the drive this evening, in 2026, from under the great oak by the tower.' },
    8: { k: 'item', t: 'Pocketknife', art: A.knife, d: 'Your pocketknife. Sharp.' },
    9: { k: 'clue', t: 'Dance card', art: A.dancecard, d: 'A dance card from the ball, with the tune of the last dance written out.' },
    10: { k: 'clue', t: 'Agnes’s note', art: A.note, d: 'A note tucked behind the portrait.', back: { art: A.noteBack, d: 'A clock face drawn on the back.' } },
    11: { k: 'loc', t: 'Stair newel post', art: A.newel, d: s => s.f.locket ? 'The hollow post, cut open.' : 'The great carved post at the foot of the stair. Fifty years of varnish.', chip: s => s.f.locket && ['ok', 'Opened'] },
    12: { k: 'loc', t: 'Pianoforte', art: A.piano, d: s => s.f.drawer ? 'A hidden drawer under the keys stands open.' : 'A pianoforte. Engraved above the keys: “Play her air and I will open.” Only four keys are not stiff with damp: C, D, E and G.', chip: s => s.f.drawer && ['ok', 'Opened'] },
    13: { k: 'loc', t: 'Thomas’s desk', art: A.desk, d: s => s.f.journal ? 'The drawer is open.' : 'Thomas Harrow’s writing desk. The drawer is locked.', chip: s => s.f.journal && ['ok', 'Opened'] },
    14: { k: 'item', t: 'Agnes’s locket', art: A.locket, d: 'Agnes’s gold locket, with her portrait inside. Edmund took it from her the night she vanished.' },
    15: { k: 'item', t: 'Small key', art: A.deskkey, d: 'From the pianoforte’s hidden drawer.' },
    16: { k: 'loc', t: 'The great oak', art: A.oak, d: s => s.f.oak ? (s.f.climb ? 'Your rope hangs from a branch at the height of the tower window.' : 'A hundred-year-old oak, right under the tower. Its branches reach the tower window.') : 'Bare lawn under the tower. Nothing tall enough grows here.', chip: s => s.f.climb ? ['ok', 'Roped'] : s.f.oak ? ['ok', 'Grown'] : null },
    17: { k: 'loc', t: 'Tower window', art: A.tower, d: s => s.f.key ? 'Inside: the clockworks, and a bricked-up alcove.' : 'The clock tower’s only window, forty feet up.', chip: s => s.f.key && ['ok', 'Entered'] },
    18: { k: 'loc', t: 'Gardener’s shed', art: A.shed, d: s => s.f.shed ? 'Empty.' : 'A tumbledown shed. A coil of rope hangs inside the door.', chip: s => s.f.shed && ['ok', 'Searched'] },
    19: { k: 'item', t: 'Rope', art: A.rope, d: 'Forty feet of good rope.' },
    20: { k: 'clue', t: 'Thomas’s journal', art: A.journal, d: 'Thomas Harrow’s journal.', back: { art: A.journalBack, d: 'His notes from the clockmaker’s book.' } },
    21: { k: 'item', t: 'Clock key', art: A.oldkey, d: s => s.f.keyok ? 'The clock-case key, cleaned and oiled. It turns freely.' : 'The clock-case key, from the tower. Rusted solid.' },
    22: { k: 'item', t: 'Oil can', art: A.oilcan, d: 'For squeaky trolley wheels.' },
    23: { k: 'loc', t: 'Matron’s station', art: A.matron, d: s => s.f.matron ? 'Matron is writing up her ward log.' : 'A desk with a ward log, a lamp turned low, and a matron who looks at you as if she has seen stranger things.', chip: s => s.f.matron && ['ok', 'Spoken'] },
    24: { k: 'loc', t: 'Blackout window', art: A.blackout, d: s => s.f.oak ? 'The tall garden window, blacked out for the war. Outside, the great oak has grown huge: its branches tap against the glass.' : 'The tall garden window, blacked out for the war.' },
    25: { k: 'clue', t: 'Ward log', art: A.logbook, d: 'The ward log, open at today’s page.' },
    29: { k: 'loc', t: 'Front door', art: A.door, d: 'The front door. It opens, but only onto this hall, at 11:59.' }
  },

  panels: {
    2: s => {
      if (s.done) return false;
      const sc = s.sc, nx = STRIKE[sc];
      if (sc === 'E') return s.f.case && !s.f.hands ? { type: 'code', lock: 'hands', chars: 'digits', answer: '1159', prompt: 'Set the hands: hours and minutes.', fail: 'The hands spin back to where they were. Cold air moves past you, like a sigh.', ok: g => { g.sfx('turn'); g.f.hands = 1; g.say('11:59. The minute she was lost. The pendulum stops, and waits.'); } } : false;
      if (sc === 'D' && !s.f.unlocked) return { type: 'code', lock: 'padlock', chars: 'digits', answer: '1712', prompt: 'The army padlock: four number wheels.', fail: 'The padlock does not give. A patient in the end bed sits up: “Leave it, mate. It’s haunted.”', ok: g => { g.sfx('click'); g.f.unlocked = 1; g.say('MDCCXII: 1712. The padlock springs open.'); } };
      if (s.f['y' + nx]) return { type: 'goto', label: `Go to ${YEAR[nx]}`, scene: nx };
      return { type: 'button', label: 'Let midnight strike', run: g => {
        if (!READY[sc](g.f)) { g.sfx('nope'); return g.say('The hands will not move. Something in this year is unfinished.'); }
        g.sfx('strike'); g.f['y' + nx] = 1; g.scene(nx); g.deal(ARRIVE[nx], false); g.say(SAYS[nx]);
      } };
    },
    6: s => !s.f.tune && { type: 'button', label: 'Listen', run: g => { g.sfx('air'); g.f.tune = 1; g.deal([9]); g.say('“The Harrowgate Air”, Miss Agnes’s favourite, a guest says, handing you a dance card. “Odd that she isn’t here to dance it.” At the first notes, Edmund slips away toward the stairs.'); } },
    4: s => s.sc === 'A' && !s.f.note && { type: 'button', label: 'Look behind the frame', run: g => { g.f.note = 1; g.deal([10]); g.say('Tucked into the back of the frame, a folded note, in a hurried hand.'); } },
    3: s => !s.f.saw && { type: 'button', label: 'Follow him', run: g => {
      if (!g.f.tune) { g.sfx('nope'); return g.say('Edmund stands at the foot of the stairs, watching everyone. He won’t go anywhere while the hall is quiet.'); }
      g.sfx('whisper'); g.f.saw = 1; g.say('While the trio plays, Edmund twists the cap off the great newel post at the foot of the stair, drops Agnes’s locket inside, and screws it shut. Then he goes back to his guests, smiling.');
    } },
    12: s => !s.f.drawer && { type: 'sequence', prompt: 'Play her air.', options: [{ id: 'c', label: 'C', sfx: 'note_c' }, { id: 'd', label: 'D', sfx: 'note_d' }, { id: 'e', label: 'E', sfx: 'note_e' }, { id: 'g', label: 'G', sfx: 'note_g' }], answer: ['e', 'g', 'c', 'd'], fail: 'A sour chord. Upstairs, something heavy shifts, as if it was listening and did not like it.', ok: g => { g.f.drawer = 1; g.deal([15]); g.say('The last note hangs in the air, and a hidden drawer slides out from under the keys. Inside: a small key.'); } },
    18: s => !s.f.shed && { type: 'button', label: 'Take the rope', run: g => { g.f.shed = 1; g.deal([19]); g.say('Forty feet of rope, a little mossy, still strong.'); } },
    17: s => !s.f.key && { type: 'button', label: 'Climb in', run: g => {
      if (!g.f.climb) { g.sfx('nope'); return g.say('Forty feet of sheer stone. You would need something to climb.'); }
      g.sfx('whisper'); g.f.key = 1; g.deal([21]); g.say('You squeeze in among the great clockworks. Behind them, an alcove has been bricked up, and scratched into one brick: A.M.H. 11:59. A key hangs on a nail by the works, rusted solid. You take it, and something behind the bricks sighs.');
    } },
    23: s => !s.f.matron && { type: 'button', label: 'Speak to Matron', run: g => { g.f.matron = 1; g.deal([22, 25]); g.say('“You’re the third one this year,” says Matron, “to come out of that clock.” She pushes the ward log across, and an oil can. “For the trolleys. Help yourself.”'); } },
    24: s => ({ type: 'button', label: 'Open the curtain', run: g => { g.sfx('bad'); g.miss('A warden outside bellows: “PUT THAT LIGHT OUT!” Matron yanks the curtain shut and gives you a look.'); } }),
    29: s => !s.done && { type: 'button', label: 'Open the door', run: g => { g.sfx('door'); g.say('The door opens onto the hall. The same hall, the same minute. You are standing in the doorway you just walked through.'); } }
  },

  uses: {
    '7>5': g => { g.sfx('click'); g.f.oak = 1; g.drop(7); g.say('You push the acorn into the soft bed under the tower. It seems a small thing to do. It isn’t.'); },
    '8>3': g => { g.sfx('bad'); g.miss('You reach for the locket on Edmund’s chain. Two footmen throw you out into the snow. When you come back in, it is still 11:59, and nobody remembers.'); },
    '8>11': g => {
      if (!g.f.saw) { g.sfx('nope'); return g.say('Solid oak under fifty years of varnish. Why would you cut it?'); }
      g.sfx('click'); g.f.locket = 1; g.deal([14]); g.say('You cut through the varnish and twist the cap off the post. Inside, where Edmund dropped it fifty years ago: Agnes’s gold locket.');
    },
    '15>13': g => { g.sfx('click'); g.f.journal = 1; g.drop(15); g.deal([20]); g.say('The small key fits the desk drawer. Inside, Thomas Harrow’s journal.'); },
    '19>16': g => {
      if (!g.f.oak) { g.sfx('nope'); return g.say('There is nothing here to tie a rope to. If only someone had planted a tree here, a century ago.'); }
      g.sfx('click'); g.f.climb = 1; g.drop(19); g.say('You throw the rope over a branch of the great oak, the one you planted a hundred years ago, and climb. The tower window is right there.');
    },
    '22>21': g => { g.sfx('pour'); g.f.keyok = 1; g.drop(22); g.say('Oil, a rag, patience. The rust gives up and the key turns freely.'); },
    '21>2': g => {
      if (g.s.sc !== 'E') { g.sfx('nope'); return g.say('The key fits, but the clock shudders and the hands jerk back. Not in this year. Thomas wrote that it must be laid to rest from home.'); }
      if (!g.f.keyok) { g.sfx('nope'); return g.say('Rusted solid. It won’t turn.'); }
      g.sfx('turn'); g.f.case = 1; g.say('The case swings open. Inside, the long pendulum, and a cold breath that smells of 1790.');
    },
    '14>2': g => {
      if (g.s.sc !== 'E' || !g.f.case || !g.f.hands) { g.sfx('nope'); return g.say('Not yet. The journal says: open the case, set the hands, then give back what was taken.'); }
      g.sfx('rest'); g.drop(14); g.win();
    },
    '14>4': g => { g.sfx('whisper'); g.say('For a moment, the painted Agnes seems to look at the locket. Then at the clock.'); }
  },

  hints: {
    6: ['Listen to the musicians.'],
    4: ['Look behind the portrait’s frame.'],
    5: ['You have something to plant. A tree takes a long time to grow. Luckily, you have a century.'],
    3: ['Edmund won’t move while the hall is quiet. Let the music start first.', 'Once the trio plays, follow Edmund and watch where he hides the locket.'],
    11: ['You saw Edmund hide the locket in this post in 1790. Cut it open with the pocketknife.'],
    12: ['Play Agnes’s favourite air. The dance card from the ball has the notes.', 'E, G, C, D.'],
    13: ['The small key from the pianoforte opens the desk.'],
    16: ['A tree under the tower would let you reach its window. Did you plant one in 1790?', 'Plant the acorn in the bed under the garden window in 1790, then come back and throw the rope over the oak.'],
    17: ['Climb the oak with the rope, then go in through the window.'],
    23: ['Speak to Matron.'],
    2: ['The clock takes you to the next year once the important thing in this year is done.', 'In 1940, the padlock code is the year on the clock’s face: MDCCXII is 1712.', 'In your own time: open the case with the oiled key, set the hands to 11:59, then give Agnes back her locket.']
  },
  solved: { 6: s => s.f.tune, 4: s => s.f.note, 5: s => s.f.oak, 3: s => s.f.saw, 11: s => s.f.locket, 12: s => s.f.drawer, 13: s => s.f.journal, 16: s => s.f.climb, 17: s => s.f.key, 23: s => s.f.matron, 2: s => s.done },

  intro: {
    art: A.cover,
    title: 'The Long Night at Harrowgate',
    text: 'You agreed to house-sit Harrowgate Hall over Christmas: dust sheets, a draughty great hall, and an enormous old clock that the agent told you not to wind. At midnight it wound itself. When the twelfth stroke faded, the dust sheets were gone, and you were standing in the Midwinter Ball of 1790, on the night Agnes Harrow disappeared. This is a long story: five midnights, a century apart. Your game saves as you play, so you can stop and come back. You can always return to an earlier year.',
    how: [
      ['M3 5h9v14H3zM12 9l6-3 3 12-6 3z', 'Tap a card to look closer. Some cards can be turned over.'],
      ['M4 12h12M12 6l6 6-6 6', 'Drag a card from your hand onto another card to use them together. What you change in one year stays changed in the next.'],
      ['M12 3a5 5 0 0 1 5 5c0 4-5 5-5 9 0-4-5-5-5-9a5 5 0 0 1 5-5z', 'Wrong moves give you chills. Each hint adds one to your count.']
    ],
    button: 'Step into 1790'
  },
  end: {
    no: 30, title: 'Midnight', art: A.dawn,
    text: 'You close Agnes’s locket into the clock beside the pendulum. For a moment the hall is full of people, from every year at once: dancers, scholars, nurses in starched caps, and a young woman in red, who smiles at you. Then the clock strikes twelve, properly, for the first time in two hundred and thirty-six years, and it is morning. Outside, under the tower, the old oak tree stands in the snow.'
  }
});
