/*
  The Night Train to Vell: a story for the Card Escape engine.
  You wake on an empty sleeper train racing toward a broken bridge.
  Art first (SVG strings in a 160x110 box), then sounds, then the story.
*/
const { rep } = CardEscape.h;
const { tone, noise, SFX } = CardEscape.audio;

/* ---------- shared drawing bits ---------- */
const FONT = 'font-family="Josefin Sans, Work Sans, sans-serif"';
const wall = '<rect width="160" height="110" fill="#3a1d22"/>' + rep(9, i => `<rect x="${i * 18}" y="0" width="1.5" height="110" fill="#ffffff0c"/>`);
const floor = y => `<rect y="${y}" width="160" height="${110 - y}" fill="#1a0b0e"/>`;
const circ = (cx, cy, r) => `M${cx - r} ${cy}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0z`;

/* Timetable grid: 4 stations x 6 columns. The ticket's holes sit over three cells. */
const STATIONS = ['Arlen', 'Brask', 'Kessel', 'Vell'];
const GRID = ['231508', '746293', '058147', '629351'];
const HOLES = [[1, 1], [2, 3], [1, 4]]; // [row, col]: reads 4, 1, 9 left to right
const cx = c => 56 + c * 16, cy = r => 44 + r * 15;
const digits = () => GRID.map((row, r) => [...row].map((d, c) => `<text x="${cx(c)}" y="${cy(r) + 3.5}" font-size="10" text-anchor="middle" fill="#1d1416" ${FONT}>${d}</text>`).join('')).join('');
const timetableBase = () => `<rect x="4" y="6" width="152" height="98" rx="3" fill="#fbfaf7" stroke="#c9c2b6"/><text x="80" y="20" font-size="9" text-anchor="middle" fill="#7a2230" ${FONT} font-weight="600">Night service · platform codes</text><path d="M8 28h144" stroke="#c9c2b6"/>` + STATIONS.map((n, r) => `<text x="10" y="${cy(r) + 3}" font-size="8" fill="#4a3a3c" ${FONT}>${n}</text>`).join('') + digits();

/* Pictograms on the driver's note, each in a 30x30 box */
const IC = {
  whistle: (x, y) => `<g transform="translate(${x} ${y})"><path d="M8 4c-3-2-3-5 0-6M22 4c3-2 3-5 0-6M15 2V-4" stroke="#8d989c" stroke-width="1.6" fill="none"/><path d="M9 8h12l-2-4h-8z" fill="#d9b24c"/><rect x="11" y="8" width="8" height="16" rx="1" fill="#b8902f"/><rect x="13" y="24" width="4" height="5" fill="#8a6a1f"/></g>`,
  steam: (x, y) => `<g transform="translate(${x} ${y})"><path d="M6 22c-5 0-5-7 0-7 0-6 8-7 9-3 2-5 11-3 10 3 5 1 4 7-1 7z" fill="#b9c3c7"/><path d="M4 28 26 2" stroke="#d8342e" stroke-width="3" stroke-linecap="round"/></g>`,
  sand: (x, y) => `<g transform="translate(${x} ${y})"><path d="M8 2h14l-3 8h-8z" fill="#7d5a3c"/>${rep(6, i => `<circle cx="${12 + (i % 3) * 3}" cy="${13 + (i / 3 | 0) * 4}" r="1.1" fill="#c9a26e"/>`)}<path d="M3 29c4-7 20-7 24 0z" fill="#d9b88a"/></g>`,
  brake: (x, y) => `<g transform="translate(${x} ${y})"><circle cx="11" cy="20" r="8" fill="none" stroke="#8d989c" stroke-width="3"/><path d="M24 2l-5 15" stroke="#d9b24c" stroke-width="3.2" stroke-linecap="round"/><rect x="18" y="14" width="6" height="11" rx="1" fill="#6a4a3a"/></g>`
};
const ORDER = ['whistle', 'steam', 'sand', 'brake'];
const noteSlots = from => ORDER.map((k, i) => i < from[0] || i >= from[1] ? '' : `<circle cx="${33 + i * 32}" cy="40" r="6" fill="#7a2230"/><text x="${33 + i * 32}" y="43.5" font-size="9" text-anchor="middle" fill="#fff" ${FONT}>${i + 1}</text>${IC[k](18 + i * 32, 54)}`).join('');
const NOTE_L = 'M10 18H84l-4 9 5 9-6 10 5 9-4 10 5 9-4 10 4 8H10z';
const NOTE_R = 'M84 18H150v74H83l4-8-5-10 4-9-5-10 4-9-5-10 5-9-4-9z';

const A = {
  berth: s => wall + floor(92) + `<rect x="14" y="58" width="132" height="22" rx="3" fill="#5a2c30"/><rect x="14" y="52" width="132" height="10" rx="4" fill="#e9e4dc"/><rect x="18" y="46" width="30" height="12" rx="5" fill="#f6f2ec"/><path d="M60 52c20-6 50-6 84 0v10H60z" fill="#7a2230"/><path d="M60 56h84" stroke="#a83a44" stroke-width="2"/><rect x="14" y="80" width="6" height="12" fill="#2a1316"/><rect x="140" y="80" width="6" height="12" fill="#2a1316"/><rect x="10" y="14" width="140" height="6" rx="2" fill="#b8902f"/><path d="M30 20v18M130 20v18" stroke="#b8902f" stroke-width="2"/>` + (s.f.berth ? '' : '<rect x="30" y="49" width="16" height="9" fill="#fbfaf7" transform="rotate(-8 38 53)"/>'),
  case: s => wall + floor(88) + `<ellipse cx="80" cy="96" rx="58" ry="5" fill="#000" opacity=".4"/>` + (s.f.case
    ? `<path d="M28 58l8-38h88l8 38z" fill="#6b3b24"/><path d="M34 56l6-30h80l6 30z" fill="#3a1d14"/><rect x="24" y="56" width="112" height="36" rx="5" fill="#7a4428"/><rect x="40" y="48" width="34" height="10" rx="2" fill="#d9b24c" transform="rotate(-10 57 53)"/><rect x="84" y="46" width="30" height="12" rx="3" fill="#8d6a3a"/>`
    : `<rect x="24" y="40" width="112" height="52" rx="5" fill="#7a4428"/><path d="M24 54h112" stroke="#5a3018" stroke-width="2"/><rect x="58" y="30" width="44" height="12" rx="5" fill="none" stroke="#5a3018" stroke-width="4"/><rect x="44" y="40" width="7" height="52" fill="#4a2414"/><rect x="109" y="40" width="7" height="52" fill="#4a2414"/><rect x="66" y="48" width="28" height="13" rx="2" fill="#d9b24c" stroke="#8a6a1f"/>` + rep(3, i => `<rect x="${69.5 + i * 7.5}" y="50.5" width="6" height="8" rx="1" fill="#2a1d0c"/>`)),
  door: s => wall + floor(98) + (s.f.door
    ? `<rect x="40" y="10" width="80" height="88" fill="#e7c46a" opacity=".85"/><path d="M40 98h80L140 110H20z" fill="#e7c46a" opacity=".3"/><rect x="104" y="10" width="44" height="88" fill="#5a2c30" stroke="#2a1316" stroke-width="2"/>`
    : `<rect x="40" y="10" width="80" height="88" fill="#5a2c30" stroke="#2a1316" stroke-width="2"/><rect x="50" y="20" width="60" height="38" rx="2" fill="#c9d2d6" opacity=".35"/><rect x="72" y="28" width="16" height="12" rx="2" fill="#d9b24c"/><text x="80" y="37.5" font-size="9" text-anchor="middle" fill="#2a1316" ${FONT} font-weight="600">7</text><rect x="104" y="60" width="8" height="14" rx="1.5" fill="#d9b24c"/><path d="M106.5 64l1.5-2 1.5 2v5h-3z" fill="#1a0b0e"/>`),
  window: s => `<rect width="160" height="110" fill="#3a1d22"/><rect x="18" y="10" width="124" height="80" rx="10" fill="#0c1424"/>` + (s.f.wiped
    ? `<circle cx="116" cy="28" r="8" fill="#f4f1df"/><path d="M18 76l26-30 18 18 22-28 28 32 14-12 16 14v10H18z" fill="#1d2a3e"/><path d="M84 70h22M84 70l4 6M106 70l-4 6M94 70v6" stroke="#6d7a90" stroke-width="1.6"/><path d="M108 70l6-5" stroke="#6d7a90" stroke-width="1.6" stroke-dasharray="2 2"/><path d="M18 82h124" stroke="#3a4a60" stroke-width="2"/>`
    : `<rect x="18" y="10" width="124" height="80" rx="10" fill="#dfe7ee" opacity=".82"/><path d="M40 30c10-8 20 4 30-2s18 6 30 0 18 4 26-2M34 56c12-6 22 6 34 0s22 4 34-2 16 6 24 2" stroke="#fff" stroke-width="2" fill="none" opacity=".8"/><rect x="122" y="76" width="18" height="10" fill="#e9dcc0" transform="rotate(10 131 81)"/>`) + `<rect x="18" y="10" width="124" height="80" rx="10" fill="none" stroke="#b8902f" stroke-width="4"/><rect x="10" y="92" width="140" height="8" rx="2" fill="#5a2c30"/>`,
  timetable: () => timetableBase(),
  ticket: () => `<rect x="44" y="28" width="104" height="70" rx="4" fill="#e9dcc0" stroke="#b9a67c"/><text x="96" y="40" font-size="7.5" text-anchor="middle" fill="#7a2230" ${FONT} font-weight="600">ARLEN – VELL · BERTH 7</text>` + rep(24, i => `<rect x="${cx(i % 6) - 7}" y="${cy(i / 6 | 0) - 6.5}" width="14" height="13" fill="none" stroke="#b9a67c" stroke-width=".5" stroke-dasharray="1.5 1.5"/>`) + HOLES.map(([r, c]) => `<circle cx="${cx(c)}" cy="${cy(r)}" r="5.5" fill="#1a0b0e"/>`).join(''),
  /* the ticket on its own, holes cut through, for laying over the timetable by hand */
  slip: () => `<path fill-rule="evenodd" d="M44 28h104v70H44z${HOLES.map(([r, c]) => circ(cx(c), cy(r), 5.5)).join('')}" fill="#e9dcc0" stroke="#b9a67c" opacity=".96"/><text x="96" y="94" font-size="7.5" text-anchor="middle" fill="#7a2230" ${FONT} font-weight="600">ARLEN – VELL · BERTH 7</text>` + HOLES.map(([r, c]) => `<circle cx="${cx(c)}" cy="${cy(r)}" r="5.5" fill="none" stroke="#7a2230" stroke-width="1"/>`).join(''),
  lined: () => timetableBase() + `<path fill-rule="evenodd" d="M44 28h104v70H44z${HOLES.map(([r, c]) => circ(cx(c), cy(r), 5.5)).join('')}" fill="#e9dcc0" stroke="#b9a67c"/><text x="96" y="94" font-size="7.5" text-anchor="middle" fill="#7a2230" ${FONT} font-weight="600">ARLEN – VELL · BERTH 7</text>`,
  key: () => `<ellipse cx="80" cy="98" rx="44" ry="4" fill="#000" opacity=".35"/><path d="M30 40h40v14H30z" fill="#b8902f"/><path d="M30 40h40" stroke="#f1d27a" stroke-width="2"/><rect x="70" y="44" width="58" height="7" rx="2" fill="#b8902f"/><path d="M128 40l10 7.5-10 7.5z" fill="#8a6a1f"/><circle cx="40" cy="47" r="3" fill="#3a1d22"/>`,
  lamp: lit => (lit ? '<circle cx="80" cy="54" r="40" fill="#e7c46a" opacity=".16"/><circle cx="80" cy="54" r="22" fill="#e7c46a" opacity=".2"/>' : '') + `<ellipse cx="80" cy="98" rx="34" ry="4" fill="#000" opacity=".35"/><path d="M72 20h16l-3-8h-10z" fill="#8a6a1f"/><path d="M80 12V4M72 6c0-6 16-6 16 0" stroke="#8a6a1f" stroke-width="2" fill="none"/><path d="M68 24h24v40H68z" fill="${lit ? '#fff3c4' : '#c9d2d6'}" opacity="${lit ? '.95' : '.45'}"/>` + (lit ? '<path d="M80 54c-5-6-1-12 0-16 2 5 5 9 0 16z" fill="#ff9d3c"/>' : '<path d="M80 54v-8" stroke="#3a2a1a" stroke-width="2"/>') + `<path d="M66 20h28M66 64h28" stroke="#b8902f" stroke-width="4"/><path d="M68 24v40M92 24v40" stroke="#b8902f" stroke-width="2"/><path d="M64 64h32l-4 30H68z" fill="#b8902f"/>`,
  bar: s => wall + floor(94) + rep(5, i => `<rect x="${22 + i * 12}" y="${18 + (i % 2) * 4}" width="7" height="${22 - (i % 2) * 4}" rx="2" fill="${['#2f5a3a', '#7a2230', '#b8902f', '#3a4a6a', '#5a2c30'][i]}"/>`) + `<path d="M14 40h132" stroke="#b8902f" stroke-width="3"/><rect x="10" y="62" width="140" height="32" fill="#5a2c30"/><rect x="10" y="58" width="140" height="6" rx="2" fill="#8a4a3a"/><rect x="98" y="34" width="40" height="24" rx="3" fill="#b8902f"/><rect x="102" y="38" width="32" height="8" rx="1" fill="#1d1416"/><text x="130" y="44.5" font-size="6.5" text-anchor="end" fill="#e8413c" ${FONT}>${s.f.till ? '16.55' : '0.00'}</text>` + rep(8, i => `<rect x="${103 + (i % 4) * 8}" y="${48 + (i / 4 | 0) * 4.5}" width="6" height="3" rx=".8" fill="#f1d27a"/>`) + (s.f.till ? '<rect x="96" y="58" width="44" height="7" rx="1" fill="#8a6a1f"/>' : ''),
  table: s => wall + floor(94) + `<rect x="62" y="18" width="36" height="26" rx="2" fill="#0c1424"/><circle cx="88" cy="26" r="3" fill="#f4f1df"/><rect x="24" y="58" width="112" height="8" rx="2" fill="#f2efe9"/><path d="M28 66h104l-4 6H32z" fill="#d9d3c8"/><rect x="76" y="72" width="8" height="22" fill="#2a1316"/><ellipse cx="54" cy="58" rx="14" ry="3.5" fill="#fff"/><ellipse cx="106" cy="58" rx="14" ry="3.5" fill="#fff"/><rect x="78" y="44" width="4" height="14" fill="#f6f2ec"/><path d="M80 44c-3-4-1-7 0-9 2 3 3 6 0 9z" fill="#ff9d3c"/><path d="M14 94V46c0-6 14-6 14 0v48zM132 94V46c0-6 14-6 14 0v48z" fill="#7a2230"/>` + (s.f.table ? '' : '<rect x="94" y="54" width="18" height="6" fill="#fbfaf7" transform="rotate(-12 103 57)"/>'),
  menu: () => `<rect width="160" height="110" fill="#3a1d22"/><rect x="18" y="6" width="124" height="98" rx="4" fill="#1d1a1a" stroke="#b8902f" stroke-width="3"/><text x="80" y="22" font-size="10" text-anchor="middle" fill="#f1d27a" ${FONT} font-weight="600">Dining car · tonight</text><path d="M30 28h100" stroke="#b8902f" stroke-width=".8"/>` + [['Tea', '1.20'], ['Coffee', '1.50'], ['Onion soup', '2.75'], ['Mountain trout', '6.40'], ['Lamb stew', '5.90'], ['Apple cake', '2.25']].map(([n, p], i) => `<text x="28" y="${42 + i * 10.5}" font-size="8" fill="#eee" ${FONT}>${n}</text><text x="132" y="${42 + i * 10.5}" font-size="8" text-anchor="end" fill="#eee" ${FONT}>${p}</text>`).join(''),
  gangway: s => wall + floor(98) + (s.f.gang
    ? `<rect x="46" y="8" width="68" height="90" fill="#e7c46a" opacity=".55"/><path d="M60 98c0-30 40-30 40 0" fill="#1a0b0e"/><rect x="56" y="30" width="48" height="40" rx="3" fill="#2a1316"/><circle cx="80" cy="50" r="10" fill="#e7c46a"/>`
    : `<rect x="46" y="8" width="68" height="90" fill="#5a2c30" stroke="#2a1316" stroke-width="2"/><rect x="56" y="18" width="48" height="36" rx="3" fill="#05070c"/><rect x="62" y="64" width="36" height="8" rx="1" fill="#d9b24c"/><text x="80" y="70" font-size="6" text-anchor="middle" fill="#2a1316" ${FONT} font-weight="600">TO ENGINE</text><rect x="104" y="56" width="5" height="14" rx="1.5" fill="#d9b24c"/>`),
  bill: () => `<rect x="34" y="6" width="92" height="98" fill="#fbfaf7" stroke="#c9c2b6"/>` + [['Table 2', 12, '#7a2230'], ['2 × onion soup', 0], ['1 × mountain trout', 0], ['1 × apple cake', 0], ['2 × tea', 0], ['Total: ________', 0]].map(([t, , c], i) => `<text x="42" y="${24 + i * 14}" font-size="${i ? 8.2 : 10}" fill="${c || '#2a2a3a'}" font-family="Georgia, serif" font-style="italic">${t}</text>`).join(''),
  noteL: () => `<path d="${NOTE_L}" fill="#fbfaf7" stroke="#c9c2b6"/>` + noteSlots([0, 2]),
  noteR: () => `<path d="${NOTE_R}" fill="#fbfaf7" stroke="#c9c2b6"/>` + noteSlots([2, 4]),
  note: () => `<rect x="10" y="18" width="140" height="74" fill="#fbfaf7" stroke="#c9c2b6"/><path d="M84 18l-4 9 5 9-6 10 5 9-4 10 5 9-4 10" stroke="#c9c2b6" fill="none"/><text x="80" y="30" font-size="7.5" text-anchor="middle" fill="#7a2230" ${FONT} font-weight="600">Emergency stop</text>` + noteSlots([0, 4]),
  matches: () => `<ellipse cx="80" cy="96" rx="40" ry="4" fill="#000" opacity=".35"/><rect x="44" y="40" width="72" height="44" rx="3" fill="#7a2230"/><rect x="44" y="40" width="72" height="8" fill="#5a1820"/><rect x="58" y="52" width="44" height="22" rx="2" fill="#f2efe9"/><path d="M80 56l6 14H74z" fill="#d8342e"/>` + rep(4, i => `<rect x="${64 + i * 8}" y="22" width="3" height="20" fill="#e9c99a" transform="rotate(${-10 + i * 6} ${65 + i * 8} 40)"/><circle cx="${65.5 + i * 8}" cy="22" r="2.6" fill="#a8282e" transform="rotate(${-10 + i * 6} ${65 + i * 8} 40)"/>`),
  controls: s => `<rect width="160" height="110" fill="#22262a"/><circle cx="34" cy="30" r="16" fill="#f2efe9" stroke="#b8902f" stroke-width="3"/><path d="M34 30l8-9" stroke="#d8342e" stroke-width="2"/><circle cx="74" cy="26" r="12" fill="#f2efe9" stroke="#b8902f" stroke-width="3"/><path d="M74 26l-7 5" stroke="#1d1416" stroke-width="2"/><rect x="100" y="12" width="44" height="28" rx="3" fill="#3a3f44"/><path d="M110 16v20M122 16v20M134 16v20" stroke="#6d7479" stroke-width="2"/><rect x="0" y="56" width="160" height="54" fill="#2e3338"/>` + [[24, '#b8902f'], [60, '#8d989c'], [96, '#d9b88a'], [132, '#d8342e']].map(([x, c], i) => `<rect x="${x - 3}" y="66" width="6" height="34" rx="2" fill="#1d1f22"/><path d="M${x} 92l${s.done ? 0 : 10} -30" stroke="${c}" stroke-width="5" stroke-linecap="round"/><circle cx="${x + (s.done ? 0 : 10)}" cy="60" r="5" fill="${c}"/>`).join(''),
  gauge: () => `<rect width="160" height="110" fill="#22262a"/><circle cx="80" cy="50" r="38" fill="#f2efe9" stroke="#b8902f" stroke-width="4"/>` + rep(11, i => { const a = (-210 + i * 24) * Math.PI / 180; return `<path d="M${(80 + 31 * Math.cos(a)).toFixed(1)} ${(50 + 31 * Math.sin(a)).toFixed(1)}L${(80 + 35 * Math.cos(a)).toFixed(1)} ${(50 + 35 * Math.sin(a)).toFixed(1)}" stroke="#1d1416" stroke-width="1.5"/>`; }) + `<path d="M80 50L104 32" stroke="#d8342e" stroke-width="3" stroke-linecap="round"/><circle cx="80" cy="50" r="4" fill="#1d1416"/><text x="80" y="72" font-size="8" text-anchor="middle" fill="#1d1416" ${FONT}>MPH</text><rect x="34" y="92" width="92" height="12" rx="2" fill="#b8902f"/><text x="80" y="100.5" font-size="7" text-anchor="middle" fill="#1d1416" ${FONT} font-weight="600">KESSEL BRIDGE 4 MI</text>`,
  cover: () => `<rect width="160" height="110" fill="#0c1424"/><circle cx="124" cy="24" r="10" fill="#f4f1df"/>` + [[16, 14], [48, 8], [84, 20], [146, 44], [30, 40], [100, 6]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="1" fill="#fff" opacity=".7"/>`).join('') + `<path d="M0 70l30-26 22 16 26-30 30 28 20-14 32 24v32H0z" fill="#1d2a3e"/><path d="M0 76h160" stroke="#3a2a2e" stroke-width="4"/>` + rep(6, i => `<path d="M${8 + i * 28} 78v32M${8 + i * 28} 92c8-12 20-12 28 0" stroke="#3a2a2e" stroke-width="3" fill="none"/>`) + `<rect x="22" y="58" width="30" height="16" rx="2" fill="#7a2230"/><rect x="56" y="58" width="30" height="16" rx="2" fill="#7a2230"/>` + rep(6, i => `<rect x="${25 + i * 10 + (i > 2 ? 4 : 0)}" y="61" width="6" height="5" fill="#e7c46a"/>`) + `<path d="M90 74V56h22l8 8v10z" fill="#2a2e34"/><rect x="96" y="48" width="6" height="8" fill="#2a2e34"/><path d="M99 46c-4-8 4-12 10-16 6-4 16-2 22-8" stroke="#c9d2d6" stroke-width="5" fill="none" opacity=".5" stroke-linecap="round"/><path d="M120 64l40-8v16z" fill="#e7c46a" opacity=".35"/>`,
  stop: () => `<rect width="160" height="110" fill="#0c1424"/><circle cx="30" cy="22" r="9" fill="#f4f1df"/><path d="M0 64h96l6 6v40H0z" fill="#1d2a3e"/><path d="M118 64h42v46h-34z" fill="#1d2a3e"/><path d="M96 64h8M118 64l-8 6" stroke="#6d7a90" stroke-width="2"/><path d="M0 62h98" stroke="#3a2a2e" stroke-width="3"/><path d="M40 62V46h24l8 8v8z" fill="#2a2e34"/><rect x="10" y="48" width="28" height="14" rx="2" fill="#7a2230"/><path d="M72 54l88-14v34z" fill="#e7c46a" opacity=".35"/><circle cx="72" cy="56" r="3" fill="#fff3c4"/><path d="M44 60c-6 0-8 4-12 4" stroke="#c9d2d6" stroke-width="4" opacity=".5" fill="none"/>`
};

/* ---------- story-only sounds, built from the engine's tone() and noise() ---------- */
SFX.whistle = () => { [466, 587, 698].forEach(f => tone(f, 0, 1.3, 'sawtooth', .025, f * .98)); noise(0, 1.3, .08, 2600, 2); };
SFX.steam = () => noise(0, 1.1, .3, 1800, .4, 'highpass', 600);
SFX.sand = () => noise(0, .8, .2, 5000, 1, 'bandpass', 2500);
SFX.screech = () => { noise(0, 2.2, .22, 3800, 14, 'bandpass', 1400); tone(2100, 0, 2, 'square', .012, 800); };
SFX.match = () => { noise(0, .25, .4, 3000, 1, 'highpass'); noise(.15, .6, .08, 600, .7, 'lowpass'); };

const lineUp = g => { g.sfx('shimmer'); g.drop(6); g.drop(7); g.deal([8]); g.say('You lay the ticket over the timetable. Three digits show through the punch holes.'); };
const lightLamp = g => { g.sfx('match'); g.drop(10); g.drop(12); g.deal([19]); g.say('The match flares and the wick takes. Warm light fills your hands.'); };
const joinNote = g => { g.sfx('shimmer'); g.drop(15); g.drop(16); g.deal([20]); g.say('The two halves fit along the tear: the driver’s emergency stop, in pictures.'); };

CardEscape.run({
  id: 'night-train',
  title: 'The Night Train to Vell',
  tagline: 'An escape room played with cards',
  logo: '<svg viewBox="0 0 64 56" aria-hidden="true"><path d="M6 44V24h30v20z" fill="#7a2230"/><path d="M38 44V20h14l6 8v16z" fill="#2a2e34"/><rect x="42" y="12" width="6" height="8" fill="#2a2e34"/><rect x="10" y="28" width="6" height="6" fill="#e7c46a"/><rect x="20" y="28" width="6" height="6" fill="#e7c46a"/><path d="M2 48h60" stroke="#b8902f" stroke-width="3"/><circle cx="16" cy="48" r="4" fill="#1a0b0e"/><circle cx="46" cy="48" r="4" fill="#1a0b0e"/><circle cx="54" cy="10" r="5" fill="#f4f1df"/></svg>',
  ratingName: 'stars',
  par: { mistakes: 2, hints: 4, minutes: 30 },

  // Background sound: layers chosen from the game state (see engine.js, "ambience").
  ambienceVolume: 1.3,
  ambience: s => s.done ? [
    { id: 'night', type: 'noise', color: 'pink', freq: 400, gain: .04, swell: { rate: .06, depth: .4 } },
    { id: 'crickets', type: 'events', every: [.5, 1.6], play: tone => { const f = 4300 + Math.random() * 500; for (let i = 0; i < 3; i++) tone(f, i * .06, .035, 'sine', .01); } }
  ] : [
    { id: 'rumble', type: 'noise', color: 'brown', freq: s.sc === 'C' ? 260 : 170, gain: s.sc === 'C' ? .2 : .15, swell: { rate: .23, depth: .25 } },
    { id: 'wind', type: 'noise', color: 'pink', filter: 'bandpass', freq: 1400, q: .6, gain: .02, sweep: { rate: .05, depth: .5 } },
    { id: 'rails', type: 'events', every: [1.15, 1.25], play: (tone, noise) => { noise(0, .05, .14, 650, 1.5); noise(.14, .05, .11, 560, 1.5); } },
    s.sc === 'B' && { id: 'glasses', type: 'events', every: [3, 7], play: tone => tone(2600 + Math.random() * 1200, 0, .25, 'sine', .01) },
    s.sc === 'C' && { id: 'firebox', type: 'noise', color: 'brown', filter: 'bandpass', freq: 500, q: .5, gain: .08, swell: { rate: .6, depth: .5 } }
  ],

  start: { scene: 'A', dealt: [2, 3, 4, 5], say: 'The wheels clatter. Find a way out of compartment 7.' },

  scenes: {
    A: { name: 'Compartment 7', cards: [2, 3, 4, 5], desc: 'A sleeper berth, a suitcase, a frosted window and a door locked from outside.' },
    B: { name: 'Dining car', cards: [11, 13, 17, 18], desc: 'Tables laid for supper, candles still burning, and nobody here.', open: s => s.f.door },
    C: { name: 'Locomotive', cards: [21, 22], desc: 'Heat, noise and an empty driver’s seat.', open: s => s.f.gang }
  },

  cards: {
    2: { k: 'loc', t: 'Berth', art: A.berth, d: s => s.f.berth ? 'Rumpled sheets and nothing else.' : 'Your sleeper berth. A corner of paper pokes out from under the pillow.', chip: s => s.f.berth && ['ok', 'Searched'] },
    3: { k: 'loc', t: 'Suitcase', art: A.case, d: s => s.f.case ? 'The suitcase lies open.' : 'Not yours. Heavy, strapped tight, with a three-digit brass lock.', chip: s => s.f.case ? ['ok', 'Open'] : ['', 'Locked'] },
    4: { k: 'loc', t: 'Compartment door', art: A.door, d: s => s.f.door ? 'The door slides open onto the corridor.' : 'Locked from the corridor side. There is a keyhole on this side too.', chip: s => s.f.door ? ['ok', 'Open'] : ['', 'Locked'] },
    5: { k: 'loc', t: 'Window', art: A.window, d: s => s.f.wiped ? 'Mountains under the moon. Far ahead, the gorge, and a bridge with a gap in it.' : 'Frosted white from the inside. Something is tucked into the frame.', chip: s => s.f.wiped && ['ok', 'Wiped'] },
    6: { k: 'clue', t: 'Timetable', art: A.timetable, d: 'The night service timetable, printed as a grid of platform codes.' },
    7: { k: 'item', t: 'Punched ticket', art: A.ticket, d: 'A ticket for berth 7, punched with three holes by the conductor.', overlay: { on: 6, art: A.slip, pivot: [96, 63], start: { x: -30, y: 16, r: 180 }, prompt: 'Turn it the right way up and slide it until a digit sits neatly in each hole.', ok: lineUp } },
    8: { k: 'clue', t: 'Ticket on timetable', art: A.lined, d: 'Lined up edge to edge, the holes show three digits.' },
    9: { k: 'item', t: 'Conductor’s key', art: A.key, d: 'A square-ended carriage key.' },
    10: { k: 'item', t: 'Oil lamp', art: () => A.lamp(0), d: 'A brass guard’s lamp, full of oil, not lit.' },
    11: { k: 'loc', t: 'Bar', art: A.bar, d: s => s.f.till ? 'The till drawer hangs open.' : 'Bottles behind brass rails, and a till with a sign: “Ring up table 2 before close.”', chip: s => s.f.till ? ['ok', 'Open'] : ['', 'Locked'] },
    12: { k: 'item', t: 'Matches', art: A.matches, d: 'A box of safety matches.' },
    13: { k: 'loc', t: 'Table for two', art: A.table, d: s => s.f.table ? 'Two cold suppers. Nothing else here.' : 'Two cold suppers, a candle, and a slip of paper under a plate.', chip: s => s.f.table && ['ok', 'Searched'] },
    14: { k: 'clue', t: 'Bill', art: A.bill, d: 'Table 2’s order. Nobody filled in the total.' },
    15: { k: 'clue', t: 'Torn note, left', art: A.noteL, d: 'The left half of a note in the driver’s hand.' },
    16: { k: 'clue', t: 'Torn note, right', art: A.noteR, d: 'The right half of a torn note.' },
    17: { k: 'loc', t: 'Menu board', art: A.menu, d: 'Tonight’s menu, chalked in gold.' },
    18: { k: 'loc', t: 'Gangway door', art: A.gangway, d: s => s.f.gang ? 'The gangway to the engine, lit by your lamp.' : 'Beyond the glass, the coupling to the engine is pitch dark and roaring.', chip: s => s.f.gang ? ['ok', 'Lit'] : ['', 'Dark'] },
    19: { k: 'item', t: 'Lit lamp', art: () => A.lamp(1), d: 'Burning steady.' },
    20: { k: 'clue', t: 'Driver’s note', art: A.note, d: 'The driver’s emergency stop, in four pictures.' },
    21: { k: 'loc', t: 'Cab controls', art: A.controls, d: s => s.done ? 'Every lever pulled.' : 'Four levers: whistle, steam regulator, sand and brake. Pulled in the wrong order, the brake just locks the wheels and skids.', chip: () => ['', 'Full speed'] },
    22: { k: 'loc', t: 'Speed gauge', art: A.gauge, d: 'Fifty-two miles an hour. A brass plate beneath reads: Kessel bridge, 4 miles.', chip: () => ['', 'Gorge ahead'] }
  },

  panels: {
    2: s => !s.f.berth && { type: 'button', label: 'Look under the pillow', run: g => { g.f.berth = 1; g.deal([6]); g.say('Under the pillow: the night service timetable.'); } },
    5: s => !s.f.wiped && { type: 'button', label: 'Wipe the frost', run: g => { g.f.wiped = 1; g.deal([7]); g.say('Through the glass: moonlit mountains, and ahead, a bridge with a gap in it. A punched ticket was tucked into the frame.'); } },
    3: s => !s.f.case && { type: 'code', chars: 'digits', answer: '419', prompt: 'Set the three digits.', fail: 'The latches stay shut.', ok: g => { g.f.case = 1; g.deal([9, 10]); g.say('The latches spring. Inside: a conductor’s key and a guard’s oil lamp.'); } },
    4: s => s.f.door && s.sc === 'A' && { type: 'goto', label: 'Go to the dining car', scene: 'B' },
    13: s => !s.f.table && { type: 'button', label: 'Look under the plates', run: g => { g.f.table = 1; g.deal([14, 15]); g.say('Under one plate, the bill. Under the other, half of a torn note.'); } },
    11: s => !s.f.till && { type: 'code', chars: 'digits', answer: '1655', prompt: 'Ring up table 2’s total, without the point.', fail: 'The till rings, then jams. Wrong total.', ok: g => { g.f.till = 1; g.deal([12, 16]); g.say('Ka-ching. The drawer shoots out: a box of matches and the other half of the note.'); } },
    18: s => s.f.gang && s.sc === 'B' && { type: 'goto', label: 'Cross to the locomotive', scene: 'C' },
    21: s => !s.done && {
      type: 'sequence',
      prompt: 'Pull the four controls in order.',
      options: [{ id: 'sand', label: 'Drop sand', sfx: 'sand' }, { id: 'brake', label: 'Apply brake', sfx: 'click' }, { id: 'steam', label: 'Shut off steam', sfx: 'steam' }, { id: 'whistle', label: 'Sound whistle', sfx: 'whistle' }],
      answer: ['whistle', 'steam', 'sand', 'brake'],
      fail: 'The wheels lock and skid, then grip again. The train is still running. Reset the levers.',
      ok: g => { g.sfx('screech'); g.say('The brakes bite and hold. The train is stopping.'); g.win(); }
    }
  },

  uses: {
    '7>6': lineUp, '6>7': lineUp,
    '9>4': g => { g.sfx('door'); g.f.door = 1; g.drop(9); g.scene('B'); g.deal([11, 13, 17, 18], false); g.say('The key turns. You slide the door open and follow the corridor into the dining car.'); },
    '10>12': lightLamp, '12>10': lightLamp,
    '15>16': joinNote, '16>15': joinNote,
    '10>18': g => { g.sfx('nope'); g.say('The lamp is not lit. It is no use in the dark like that.'); },
    '19>18': g => { g.sfx('door'); g.f.gang = 1; g.drop(19); g.scene('C'); g.deal([21, 22], false); g.say('Lamp held high, you edge across the roaring coupling and climb into the locomotive cab.'); },
    '20>21': g => { g.sfx('nope'); g.say('Follow the pictures on the note, one lever at a time.'); }
  },

  hints: {
    2: ['Look under the pillow.'],
    5: ['The window is frosted. Wipe it.'],
    3: ['The punched ticket and the timetable belong together.', 'Drag the punched ticket onto the timetable, turn it the right way up and slide it until a digit sits neatly in each hole. Then read the digits through the holes from left to right.', 'The code is 4 1 9.'],
    4: ['It locks from outside, but a conductor’s key opens it from either side.', 'Drag the conductor’s key from the suitcase onto the door.'],
    13: ['Look under the plates.'],
    11: ['The till wants table 2’s total.', 'The bill lists what table 2 ordered. The menu board has the prices.', '2 × 2.75 + 6.40 + 2.25 + 2 × 1.20 = 16.55.', 'The code is 1 6 5 5.'],
    18: ['It is pitch dark between the cars. You need light.', 'The oil lamp needs a flame. There are matches in the bar’s till.', 'Drag the matches onto the lamp, then the lit lamp onto the gangway door.'],
    21: ['The driver’s note is torn in two. Put the halves together.', 'Drag one half of the note onto the other. The pictures give the order.', 'Whistle, steam off, sand, then brake.']
  },
  solved: { 2: s => s.f.berth, 5: s => s.f.wiped, 3: s => s.f.case, 4: s => s.f.door, 13: s => s.f.table, 11: s => s.f.till, 18: s => s.f.gang, 21: s => s.done },

  intro: {
    art: A.cover,
    text: 'You fell asleep somewhere after Arlen. You wake in compartment 7 to an empty train: no conductor, no passengers, no driver, and the engine still racing toward the mountains. A telegram has been pushed under your door. KESSEL BRIDGE DOWN. STOP THE TRAIN. The door is locked from outside.'
  },
  end: {
    no: 23, title: 'Brakes', art: A.stop,
    text: 'Sand hisses onto the rails and the brakes bite with a scream of steel. The night train shudders to a stop, its headlamp shining out over empty air where Kessel bridge used to be.'
  }
});
