/*
  The Penitent Gull: a grim pirate story for the Card Escape engine.
  The captain borrowed gold from something under the sea. Eight bells have rung.
  You are what is left of the crew, and you are in the brig.
  Art first (SVG in a 160x110 box, mostly black, bone and acid yellow), then sounds, then the story.
*/
const { rep } = CardEscape.h;
const { tone, noise, SFX } = CardEscape.audio;

const Y = '#ffe500', K = '#0b0b0b', W = '#f2efe4', P = '#ff2e93', D = '#2a2a2a', WOOD = '#3b2a12';
const TXT = 'font-family="Special Elite, Courier New, monospace"';

/* deterministic scratches so the art looks hand-hacked but never changes between renders */
function scratch(x, y, w, h, n, color = W, seed = 1) {
  let s = seed * 9301 + 49297;
  const r = () => (s = (s * 9301 + 49297) % 233280) / 233280;
  return rep(n, () => { const a = x + r() * w, b = y + r() * h, l = 3 + r() * 6; return `<path d="M${a.toFixed(1)} ${b.toFixed(1)}l${l.toFixed(1)} ${(l * (r() - .5)).toFixed(1)}" stroke="${color}" stroke-width=".7" opacity=".55"/>`; });
}
const rain = (n = 30, seed = 3) => scratch(0, 0, 160, 100, n, '#9aa0a0', seed).replace(/l([\d.]+) (-?[\d.]+)/g, (m, l) => `l-2 ${l * 1.6}`);

/* the four symbols scratched on the brig wall and carved over the chest dials */
const SYM = {
  anchor: c => `<circle cx="10" cy="3" r="2.2" fill="none" stroke="${c}" stroke-width="1.6"/><path d="M10 5v14M6 8h8M3 13c0 4 3 6 7 6s7-2 7-6" stroke="${c}" stroke-width="1.6" fill="none"/>`,
  skull: c => `<path d="M3 9a7 7 0 0 1 14 0v4h-3v4H6v-4H3z" fill="${c}"/><circle cx="7.3" cy="9" r="1.8" fill="${K}"/><circle cx="12.7" cy="9" r="1.8" fill="${K}"/><path d="M8 17v-2M10 17v-2M12 17v-2" stroke="${K}" stroke-width=".8"/>`,
  fish: c => `<ellipse cx="9" cy="10" rx="7" ry="4" fill="${c}"/><path d="M15 10l5-5v10z" fill="${c}"/><circle cx="5.5" cy="9" r="1" fill="${K}"/>`,
  crown: c => `<path d="M2 16V6l4.5 5L10 4l3.5 7L18 6v10z" fill="${c}"/>`
};
const sym = (k, x, y, s = 1, c = W) => `<g transform="translate(${x} ${y}) scale(${s})">${SYM[k](c)}</g>`;
const tally = (n, x, y) => rep(Math.ceil(n / 5), g => { const k = Math.min(5, n - g * 5), gy = y + g * 18; return rep(Math.min(4, k), i => `<path d="M${x + i * 4} ${gy}v14" stroke="${W}" stroke-width="1.6"/>`) + (k === 5 ? `<path d="M${x - 2} ${gy + 12}l16-10" stroke="${W}" stroke-width="1.6"/>` : ''); });
const WALL = [['anchor', 7], ['skull', 3], ['fish', 9], ['crown', 2]];
const CHEST = ['skull', 'crown', 'anchor', 'fish'];

/* the drowned crew, in the order they stand on deck, with the letter tattooed on each */
const CREW = [['Hob', 'S'], ['Wick', 'R'], ['Abel', 'N'], ['Cutty', 'H'], ['Merrow', 'O'], ['Pell', 'G'], ['Jim', 'A']];
const skull = on => `<svg viewBox="0 0 40 40" aria-hidden="true"><path d="M6 18a14 14 0 0 1 28 0v8h-6v8H12v-8H6z" fill="${on ? P : '#0b0b0b22'}"/><circle cx="14.5" cy="18" r="3.6" fill="${on ? K : '#0b0b0b11'}"/><circle cx="25.5" cy="18" r="3.6" fill="${on ? K : '#0b0b0b11'}"/></svg>`;

const A = {
  cell: s => `<rect y="96" width="160" height="14" fill="#151515"/>` + (s.f.cell
    ? `<rect x="22" y="8" width="116" height="88" fill="none" stroke="${D}" stroke-width="4"/>` + rep(3, i => `<path d="M${30 + i * 12} 10v86" stroke="${W}" stroke-width="3.5"/>`) + `<path d="M26 30h40M26 70h40" stroke="${W}" stroke-width="3"/><path d="M90 96l30-60" stroke="${Y}" stroke-width="2" opacity=".5"/>`
    : `<rect x="22" y="8" width="116" height="88" fill="none" stroke="${D}" stroke-width="4"/>` + rep(8, i => `<path d="M${30 + i * 14} 10v86" stroke="${W}" stroke-width="3.5"/>`) + `<path d="M24 30h112M24 70h112" stroke="${W}" stroke-width="3"/><rect x="112" y="44" width="16" height="16" fill="${D}" stroke="${Y}" stroke-width="1.5"/><path d="M118.5 50h3l.8 6h-4.6z" fill="${K}"/><circle cx="146" cy="24" r="2" fill="${Y}"/><circle cx="146" cy="34" r="7" fill="none" stroke="${Y}" stroke-width="2"/><path d="M144 40l-2 9M148 40l1 8M146 41v10" stroke="${Y}" stroke-width="2"/>`) + scratch(0, 0, 160, 96, 14, W, 2),
  rat: s => `<rect y="88" width="160" height="22" fill="#151515"/><ellipse cx="80" cy="96" rx="40" ry="4" fill="#000"/><path d="M114 88c20 0 30-6 36-18" stroke="${P}" stroke-width="3" fill="none" stroke-linecap="round"/><ellipse cx="88" cy="72" rx="34" ry="20" fill="#9c9888"/><ellipse cx="56" cy="62" rx="16" ry="13" fill="#b2ae9e"/><path d="M42 64l-10 3 10 3z" fill="#b2ae9e"/><circle cx="32.5" cy="67" r="2" fill="${P}"/><circle cx="50" cy="59" r="2.4" fill="${P}"/><ellipse cx="60" cy="49" rx="6" ry="7" fill="#c9c4b2"/><ellipse cx="60" cy="50" rx="3" ry="4" fill="${P}" opacity=".6"/><path d="M48 50l6-26 6 26z" fill="${Y}"/><path d="M54 30v12M50 36h8" stroke="${K}" stroke-width="1.6"/><path d="M34 67h-10M34 69l-9 3" stroke="${W}" stroke-width=".8"/>` + (s.f.fed ? `<rect x="100" y="80" width="12" height="9" rx="2" fill="#d9c27a" transform="rotate(-12 106 84)"/>` : '') + scratch(0, 0, 160, 88, 10, W, 5),
  bucket: s => `<rect y="92" width="160" height="18" fill="#151515"/><ellipse cx="80" cy="98" rx="36" ry="4" fill="#000"/><path d="M50 44h60l-6 52H56z" fill="${WOOD}"/><ellipse cx="80" cy="44" rx="30" ry="7" fill="#4a5a2a"/><path d="M53 58h54M55 80h50" stroke="${Y}" stroke-width="3"/><path d="M52 44c0-30 56-30 56 0" stroke="${D}" stroke-width="3" fill="none"/>` + [[40, 30], [70, 22], [112, 28], [96, 14], [124, 40]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="1.6" fill="${W}"/><path d="M${x - 3} ${y - 2}l3 1 3-1" stroke="${W}" stroke-width=".6" fill="none"/>`).join('') + (s.f.bucket ? '' : `<rect x="70" y="38" width="12" height="7" fill="#d9c27a" transform="rotate(14 76 41)"/>`),
  wall: () => `<rect width="160" height="110" fill="#1b1b1b"/>` + scratch(0, 0, 160, 110, 26, '#555', 7) + WALL.map(([k, n], i) => sym(k, 10 + i * 38, 6, .9) + tally(n, 14 + i * 38, 30)).join('') + `<text x="80" y="102" font-size="8" text-anchor="middle" fill="${W}" ${TXT}>SALLOW COUNTS HIS SINS</text>`,
  hardtack: () => `<ellipse cx="80" cy="96" rx="36" ry="4" fill="#000"/><path d="M50 30h60v52H50z" fill="#d9c27a"/><path d="M104 30c-6 4-6 10 0 14s6 10 0 14" fill="${K}"/>` + rep(9, i => `<circle cx="${60 + (i % 3) * 14}" cy="${42 + (i / 3 | 0) * 13}" r="2" fill="#8a7440"/>`) + `<path d="M58 66l10-6 6 8" stroke="#8a7440" stroke-width="1.2" fill="none"/>`,
  keys: () => `<ellipse cx="80" cy="98" rx="40" ry="4" fill="#000"/><circle cx="64" cy="40" r="16" fill="none" stroke="${Y}" stroke-width="4"/>` + [[-30, 0], [0, 1], [30, 2]].map(([a, i]) => `<g transform="rotate(${a} 64 40)"><rect x="61" y="56" width="6" height="34" fill="${Y}"/><rect x="67" y="${80 - i * 4}" width="8" height="5" fill="${Y}"/><rect x="67" y="${86 - i * 2}" width="6" height="4" fill="${Y}"/></g>`).join(''),
  captain: s => `<rect y="94" width="160" height="16" fill="#151515"/><path d="M40 94V30c0-12 80-12 80 0v64z" fill="#3a1a1a"/><path d="M48 94V40c0-8 64-8 64 0v54z" fill="#4a2020"/><path d="M58 94V62c0-8 44-8 44 0v32z" fill="${D}"/>` + rep(4, i => `<circle cx="80" cy="${68 + i * 6}" r="1.6" fill="${Y}"/>`) + `<path d="M66 50a14 14 0 0 1 28 0v6h-5v5h-18v-5h-5z" fill="${W}"/><circle cx="74.5" cy="50" r="3" fill="${K}"/><circle cx="85.5" cy="50" r="3" fill="${K}"/><path d="M76 60v-3M80 60v-3M84 60v-3" stroke="${K}" stroke-width="1"/><path d="M56 40c8-14 40-14 48 0l-6-2c-10-6-26-6-36 0z" fill="#1b1b1b" stroke="${Y}" stroke-width="1.2"/><path d="M104 76l20-22" stroke="${W}" stroke-width="1.5"/><path d="M124 54c4-8 10-10 12-12-2 6-6 10-12 12z" fill="${W}"/>` + (s.f.corpse ? '' : `<rect x="66" y="78" width="28" height="12" fill="#6b4a2a" stroke="${Y}" stroke-width=".8"/>`),
  chest: s => `<rect y="94" width="160" height="16" fill="#151515"/><ellipse cx="80" cy="99" rx="56" ry="4" fill="#000"/>` + (s.f.chest
    ? `<circle cx="80" cy="54" r="40" fill="${Y}" opacity=".14"/><path d="M28 56l6-40h92l6 40z" fill="#2a1d0c" stroke="${Y}" stroke-width="2"/><rect x="26" y="56" width="108" height="38" fill="${WOOD}"/><path d="M34 56c10-10 22-6 30-12s24-4 30 2 22 2 30 10z" fill="${Y}"/>`
    : `<path d="M26 50c0-26 108-26 108 0z" fill="${WOOD}"/><rect x="26" y="50" width="108" height="44" fill="${WOOD}"/><path d="M26 50h108M40 24v70M120 24v70" stroke="${Y}" stroke-width="3"/>` + CHEST.map((k, i) => `${sym(k, 47 + i * 18, 56, .55, W)}<rect x="${48 + i * 18}" y="70" width="10" height="14" rx="1" fill="${K}" stroke="${Y}" stroke-width="1"/>`).join('')),
  chart: s => `<rect y="96" width="160" height="14" fill="#151515"/><path d="M14 60h132l-6 36H20z" fill="${WOOD}"/><path d="M24 30h112v32H24z" fill="#ddd6bc" transform="rotate(-3 80 46)"/><path d="M36 50c8-10 18-8 26-2s16 4 22-4 18-6 30 4" stroke="${K}" stroke-width="1.4" fill="none" transform="rotate(-3 80 46)"/><path d="M96 40c4-6 12-6 14 0" stroke="${K}" stroke-width="1.2" fill="none"/><text x="58" y="44" font-size="5.5" fill="${K}" ${TXT} transform="rotate(-3 80 46)">HERE BE DEBT</text>` + (s.f.chart ? '' : `<path d="M110 54L132 8" stroke="${W}" stroke-width="3"/><path d="M128 14l-8-3M126 18l8 4" stroke="${Y}" stroke-width="3"/><rect x="128" y="2" width="5" height="10" fill="${P}" transform="rotate(25 130 7)"/>`),
  cabindoor: s => `<rect y="96" width="160" height="14" fill="#151515"/>` + (s.f.door
    ? `<rect x="46" y="8" width="68" height="88" fill="#121a1c"/>` + rain(26, 9).replace(/<path/g, '<path transform="translate(46 8) scale(.42 .85)"') + `<path d="M84 10l-10 26h10l-12 30" stroke="${Y}" stroke-width="3" fill="none"/><path d="M46 8h20l-6 20 8 16-10 20 6 32H46z" fill="${WOOD}"/><path d="M114 8H96l4 22-8 20 10 18-4 28h16z" fill="${WOOD}"/>`
    : `<rect x="46" y="8" width="68" height="88" fill="${WOOD}"/>` + rep(4, i => `<path d="M${46 + i * 17} 8v88" stroke="#000" stroke-width="1.5"/>`) + `<path d="M40 30l80 8M40 70l80-6" stroke="#5a4320" stroke-width="7"/>` + rep(6, i => `<circle cx="${50 + i * 13}" cy="${34 + (i % 2) * 2}" r="1.6" fill="${W}"/>`) + `<rect x="98" y="48" width="10" height="16" rx="1" fill="${Y}"/><circle cx="103" cy="54" r="2" fill="${K}"/>`),
  crew: () => `<rect width="160" height="110" fill="#10181a"/>` + rain(30, 4) + CREW.map(([n, l], i) => { const x = 13 + i * 22.4; return `<path d="M${x - 8} 96V58c0-6 16-6 16 0v38z" fill="#2c3a3a"/><circle cx="${x}" cy="44" r="8" fill="#a8b8ac"/><circle cx="${x - 3}" cy="43" r="1.5" fill="${K}"/><circle cx="${x + 3}" cy="43" r="1.5" fill="${K}"/><path d="M${x - 3} 49h6" stroke="${K}" stroke-width="1"/><text x="${x}" y="77" font-size="14" text-anchor="middle" fill="${Y}" font-weight="700" ${TXT}>${l}</text><rect x="${x - 11}" y="98" width="22" height="10" fill="${W}"/><text x="${x}" y="105.5" font-size="6.2" text-anchor="middle" fill="${K}" ${TXT}>${n}</text>`; }).join(''),
  figure: s => `<rect width="160" height="110" fill="#10181a"/>` + rain(20, 6) + `<path d="M0 92c20-8 40 8 60 0s40-8 60 0 30 6 40 0v18H0z" fill="#050808"/><path d="M150 0C110 10 96 30 92 50c-2 10 2 14 8 18l-6 4c-2 6 2 10 8 10l-4 6c4 6 14 8 22 4 14-6 30-30 30-60z" fill="${W}"/><path d="M118 20c-6-4-14-2-18 4" stroke="${K}" stroke-width="2" fill="none"/><ellipse cx="108" cy="36" rx="4" ry="2.5" fill="${K}"/>` + (s.f.named
    ? `<path d="M96 60c6-4 20-4 30 2l-2 22c-8 4-22 4-28-4z" fill="${K}"/>` + rep(5, i => `<path d="M${99 + i * 5} 61l2.5 6 2.5-6z" fill="${Y}"/><path d="M${99 + i * 5} 82l2.5-6 2.5 6z" fill="${Y}"/>`) + (s.f.paid ? `<circle cx="112" cy="72" r="3" fill="${Y}"/>` : '')
    : `<path d="M98 66c8 2 18 2 26-2" stroke="${K}" stroke-width="2.5" fill="none"/>`) + `<path d="M40 110L92 70" stroke="${WOOD}" stroke-width="10"/>`,
  boat: s => `<rect width="160" height="110" fill="#10181a"/>` + rain(20, 8) + `<path d="M34 0v30M126 0v30" stroke="${D}" stroke-width="5"/><path d="M34 30l12 14M126 30l-12 14" stroke="#8a7a5a" stroke-width="1.6"/><path d="M36 44h88c-4 14-18 22-44 22s-40-8-44-22z" fill="${WOOD}"/><path d="M40 48h80" stroke="${Y}" stroke-width="2"/><path d="M0 88c20-6 40 6 60 0s40-6 60 0 30 6 40 0v22H0z" fill="#050808"/>` + (s.f.paid ? '' : rep(7, i => `<path d="M${10 + i * 22} 90l4-12 4 12z" fill="${W}"/>`)),
  bell: s => `<rect width="160" height="110" fill="#10181a"/>` + rain(24, 2) + `<path d="M40 14h80" stroke="${WOOD}" stroke-width="8"/><path d="M80 18v8" stroke="${D}" stroke-width="4"/><path d="M62 72c0-30 6-46 18-46s18 16 18 46l6 6H56z" fill="${Y}"/><path d="M70 40c2-6 6-8 8-8" stroke="#fff6a0" stroke-width="3" fill="none"/><circle cx="80" cy="82" r="4" fill="${D}"/><path d="M80 86c-2 8 4 12 0 22" stroke="#8a7a5a" stroke-width="2" fill="none"/><text x="80" y="58" font-size="9" text-anchor="middle" fill="${K}" font-family="Pirata One, serif">${s.f.paid ? '' : 'VIII'}</text>`,
  doubloon: () => `<ellipse cx="80" cy="98" rx="30" ry="4" fill="#000"/><circle cx="80" cy="52" r="34" fill="${Y}"/><circle cx="80" cy="52" r="28" fill="none" stroke="#b8a000" stroke-width="2" stroke-dasharray="2 3"/>` + sym('skull', 64, 36, 1.6, K) + `<path d="M48 30l-6-6M112 30l6-6M46 76l-6 6" stroke="${P}" stroke-width="2"/>`,
  pistol: () => `<ellipse cx="80" cy="98" rx="50" ry="4" fill="#000"/><path d="M30 44h86v12H30z" fill="#8a8a8a"/><path d="M30 44h86" stroke="${W}" stroke-width="1.5"/><path d="M110 42h18l6 6-4 40h-16l-4-30z" fill="#5a3b1a"/><path d="M110 56c-6 8-12 8-14 4" stroke="${Y}" stroke-width="2.5" fill="none"/><path d="M104 40l6-10 4 2-4 10z" fill="${Y}"/><circle cx="31" cy="50" r="3" fill="${K}"/>`,
  cutlass: () => `<ellipse cx="80" cy="98" rx="56" ry="4" fill="#000"/><path d="M22 84C50 40 90 20 130 18c-30 10-60 34-96 74z" fill="${W}"/><path d="M28 80c-4-10 4-20 14-16-8 2-10 8-6 14z" fill="${Y}"/><path d="M14 98l18-22" stroke="#5a3b1a" stroke-width="6" stroke-linecap="round"/>`,
  logbook: () => `<rect x="12" y="4" width="136" height="102" fill="#f4f1e4" stroke="#b8b090"/>` + ['Day 1. Pell. Eaten.', 'Day 2. Abel. Also eaten.', 'Day 3. Jim. Wept first.', 'Day 4. Hob.', 'Day 5. Cutty. Bit back.', 'It wants its NAME said', 'and its GOLD returned.', 'I have the gold.', 'I lack the decency. — O.S.'].map((t, i) => `<text x="20" y="${17 + i * 10.5}" font-size="7.6" fill="${i < 5 ? K : '#8a1040'}" ${TXT}>${t}</text>`).join(''),
  cover: () => `<rect width="160" height="110" fill="${Y}"/><circle cx="120" cy="28" r="16" fill="${K}"/><path d="M60 70V20M60 24c-14 4-20 14-22 30h22M60 30c12 2 18 10 20 24H60M86 70V34M86 36c-8 4-12 10-12 20h12" stroke="${K}" stroke-width="2" fill="${K}"/><path d="M36 70h66l-8 12H44z" fill="${K}"/><path d="M0 84c20-6 40 6 60 0s40-6 60 0 30 6 40 0v26H0z" fill="${K}"/>` + rep(8, i => `<path d="M${6 + i * 20} 110l6-${18 + (i % 3) * 6} 6 ${18 + (i % 3) * 6}z" fill="${Y}"/>`),
  adrift: () => `<rect width="160" height="110" fill="${Y}"/><circle cx="34" cy="26" r="12" fill="${K}"/><path d="M0 70h160v40H0z" fill="${K}"/><path d="M112 70V40M112 44l-14 12h14" stroke="${K}" stroke-width="2.5" fill="${K}"/><path d="M104 70c4 4 12 4 16 0" stroke="${Y}" stroke-width="1.5" fill="none"/><path d="M40 66h30c-2 6-8 8-15 8s-13-2-15-8z" fill="${K}"/><path d="M50 66l-12-10M62 66l12-10" stroke="${K}" stroke-width="2"/><path d="M0 84c20-3 40 3 60 0s40-3 60 0 30 3 40 0" stroke="${Y}" stroke-width=".8" fill="none" opacity=".5"/>`
};

/* ---------- story-only sounds ---------- */
SFX.squeak = () => { tone(2400, 0, .12, 'sine', .05, 3300); tone(2900, .16, .1, 'sine', .04, 2200); };
SFX.shot = () => { noise(0, .6, .8, 1400, .5, 'lowpass', 160); tone(90, 0, .45, 'sine', .3, 38); };
SFX.bell = () => [220, 440, 554, 660].forEach((f, i) => tone(f, 0, 3 - i * .5, 'sine', .09 / (i + 1)));
SFX.gulp = () => { tone(160, 0, .6, 'sine', .18, 50); noise(.15, 1, .18, 500, 1, 'lowpass', 90); };
SFX.thunder = () => noise(0, 2.8, .4, 220, .7, 'lowpass', 50);
SFX.splash = () => noise(0, 1.3, .3, 1600, .5, 'lowpass', 250);

CardEscape.run({
  id: 'penitent-gull',
  title: 'The Penitent Gull',
  tagline: 'A doomed escape room played with cards',
  logo: '<svg viewBox="0 0 64 56" aria-hidden="true"><path d="M2 44c10-4 20 4 30 0s20-4 30 0v12H2z" fill="#ffe500"/><path d="M14 40h36l-4 6H18z" fill="#f2efe4"/><path d="M30 40V6M30 8c-8 3-12 10-12 22h12M30 12c7 2 11 8 12 18H30" stroke="#f2efe4" stroke-width="1.5" fill="#f2efe4"/><circle cx="52" cy="12" r="6" fill="#ff2e93"/></svg>',
  mistakeWord: 'cursed',
  mistakeNoun: 'tries',
  ratingName: 'skulls',
  ratingIcon: skull,
  par: { mistakes: 2, hints: 3, minutes: 25 },
  noEffect: (a, b) => `You press the ${a.t.toLowerCase()} against the ${b.t.toLowerCase()}. The universe declines to care.`,

  // Background sound: layers chosen from the game state (see engine.js, "ambience").
  ambience: s => [
    { id: 'sea', type: 'noise', color: 'brown', freq: 420, gain: .14, swell: { rate: .09, depth: .6 }, sweep: { rate: .09, depth: .4 } },
    { id: 'creaks', type: 'events', every: [3, 7], play: tone => tone(150 + Math.random() * 70, 0, .5 + Math.random() * .5, 'sawtooth', .012, 105) },
    !s.done && { id: 'dread', type: 'drone', notes: [55, 82.4], wave: 'sawtooth', freq: 260, gain: .02, swell: { rate: .05, depth: .5 } },
    s.sc === 'A' && { id: 'drips', type: 'events', every: [2, 5], play: tone => tone(800 + Math.random() * 500, 0, .15, 'sine', .02, 400) },
    s.sc === 'C' && { id: 'rigging', type: 'noise', color: 'pink', filter: 'bandpass', freq: 900, q: 1.4, gain: .04, sweep: { rate: .07, depth: .5 }, swell: { rate: .1, depth: .6 } },
    s.sc === 'C' && { id: 'bell', type: 'events', every: [14, 24], play: tone => { tone(587, 0, 3, 'sine', .018); tone(1174, 0, 2, 'sine', .006); } }
  ],

  start: { scene: 'A', dealt: [2, 3, 4, 5], say: 'Eight bells. You are in the brig. Bishop the rat is watching you.' },

  scenes: {
    A: { name: 'The brig', cards: [2, 3, 4, 5], desc: 'Wet straw, iron bars, and the smell of everyone who was here before you.' },
    B: { name: 'Captain’s cabin', cards: [8, 9, 10, 15], desc: 'Velvet, mould and a captain who has stopped breathing but not smiling.', open: s => s.f.cell },
    C: { name: 'Main deck', cards: [16, 17, 18, 19], desc: 'Rain like thrown nails, a sea full of teeth, and the drowned crew waiting to be paid.', open: s => s.f.door }
  },

  cards: {
    2: { k: 'loc', t: 'Cell door', art: A.cell, d: s => s.f.cell ? 'Open. Freedom, of a sort. The ladder goes up to the captain’s cabin.' : 'Iron bars. The key ring hangs on a nail across the brig, an arm’s length beyond your longest arm.', chip: s => s.f.cell ? ['ok', 'Open'] : ['', 'Locked'] },
    3: { k: 'loc', t: 'Bishop the rat', art: A.rat, d: s => s.f.fed ? 'Bishop is eating and wants nothing from you. Bishop is the only one aboard with any peace.' : 'A rat the size of a cat. Some earlier prisoner made him a mitre. He looks hungry, and small enough to fit between the bars.', chip: s => s.f.fed && ['ok', 'Fed'] },
    4: { k: 'loc', t: 'Slop bucket', art: A.bucket, d: s => s.f.bucket ? 'You have taken what you can from the bucket. The bucket has taken something from you.' : 'A bucket of something. Something in the something is not liquid.', chip: s => s.f.bucket && ['ok', 'Searched'] },
    5: { k: 'loc', t: 'Scratched wall', art: A.wall, d: 'Some earlier prisoner kept count of the captain’s sins. Four kinds, apparently.' },
    6: { k: 'item', t: 'Hardtack', art: A.hardtack, d: 'Ship’s biscuit. Not all of the teeth marks are human.' },
    7: { k: 'item', t: 'Key ring', art: A.keys, d: 'Three iron keys, damp with rat.' },
    8: { k: 'loc', t: 'Captain Sallow', art: A.captain, d: s => s.f.corpse ? 'Captain Odo Sallow, dead in his chair, grinning at nothing.' : 'Captain Odo Sallow, dead in his chair, grinning at nothing. A book lies on his lap.', chip: s => s.f.corpse && ['ok', 'Searched'] },
    9: { k: 'loc', t: 'Sea chest', art: A.chest, d: s => s.f.chest ? 'Empty now, except for the smell of money.' : 'A heavy chest with four dials. Over each dial, a symbol has been carved: skull, crown, anchor, fish.', chip: s => s.f.chest ? ['ok', 'Open'] : ['', 'Locked'] },
    10: { k: 'loc', t: 'Chart table', art: A.chart, d: s => s.f.chart ? 'A sea chart with a hole in it, right where you are.' : 'A sea chart, with a cutlass driven through it at the spot marked “here be debt”.', chip: s => s.f.chart && ['ok', 'Searched'] },
    11: { k: 'clue', t: 'Captain’s logbook', art: A.logbook, d: 'The last pages of Captain Sallow’s log. Short entries. A bad week.' },
    12: { k: 'item', t: 'Cursed doubloon', art: A.doubloon, d: 'One gold coin, all that is left of the borrowed fortune. It is cold, and it hums.' },
    13: { k: 'item', t: 'Flintlock', art: A.pistol, d: 'Loaded. One shot. Make it count, or at least make it loud.' },
    14: { k: 'item', t: 'Cutlass', art: A.cutlass, d: 'Notched, rusty and still somehow sharp.' },
    15: { k: 'loc', t: 'Cabin door', art: A.cabindoor, d: s => s.f.door ? 'Blown open. The storm comes in sideways.' : 'Nailed shut from outside by someone with poor carpentry and good reasons.', chip: s => s.f.door ? ['ok', 'Open'] : ['', 'Nailed'] },
    16: { k: 'loc', t: 'Drowned crew', art: A.crew, d: 'Seven dead sailors stand in the rain, patient and polite. Each has one letter tattooed on his chest.' },
    17: { k: 'loc', t: 'Figurehead', art: A.figure, d: s => s.f.paid ? 'Its mouth is shut again, and the sea is quiet.' : s.f.named ? 'Its jaw hangs open, waiting to be paid.' : 'A carved woman at the prow, her mouth tight shut. The thing below listens through her.', chip: s => s.f.paid ? ['ok', 'Paid'] : s.f.named ? ['', 'Hungry'] : ['', 'Silent'] },
    18: { k: 'loc', t: 'Jolly boat', art: A.boat, d: s => s.f.paid ? 'The little boat hangs over calm black water. The ropes still hold it.' : 'A little boat lashed over the side. Below it, the water is mostly teeth.', chip: s => s.f.paid ? ['ok', 'Calm sea'] : ['', 'Teeth'] },
    19: { k: 'loc', t: 'Ship’s bell', art: A.bell, d: s => s.f.paid ? 'The bell hangs silent. Nobody is owed anything.' : 'Eight bells have rung. When the ninth rings, the debt is collected, and you are all that is left to collect.', chip: s => s.f.paid ? ['ok', 'Silent'] : ['', '8 of 9'] }
  },

  panels: {
    4: s => !s.f.bucket && { type: 'button', label: 'Reach in. Regret it.', run: g => { g.f.bucket = 1; g.deal([6]); g.say('You find a piece of hardtack. You do not find out what else is in there, and you never will.'); } },
    2: s => s.f.cell && s.sc === 'A' && { type: 'goto', label: 'Climb to the cabin', scene: 'B' },
    8: s => !s.f.corpse && { type: 'button', label: 'Search the captain', run: g => { g.f.corpse = 1; g.deal([11]); g.say('You take the logbook from his lap. He lets you.'); } },
    9: s => !s.f.chest && { type: 'code', chars: 'digits', answer: '3279', prompt: 'Turn the four dials: skull, crown, anchor, fish.', fail: 'The dials grind back to zero. Somewhere a gull laughs at you.', ok: g => { g.f.chest = 1; g.deal([12, 13]); g.say('The lid lifts. One gold coin and a loaded flintlock. The rest of the fortune is already at the bottom of the sea.'); } },
    10: s => !s.f.chart && { type: 'button', label: 'Pull the cutlass free', run: g => { g.f.chart = 1; g.deal([14]); g.say('It comes loose with a wet sound, which is odd for paper.'); } },
    15: s => s.f.door && s.sc === 'B' && { type: 'goto', label: 'Out onto the deck', scene: 'C' },
    17: s => !s.f.named && { type: 'code', chars: 'letters', answer: 'GNASH', prompt: 'Speak its name. Set the five letters.', fail: 'The figurehead does not answer. The rain gets heavier, out of spite.', ok: g => { g.sfx('thunder'); g.f.named = 1; g.say('You say the name. The carved jaw cracks open with a sound like a dropped coffin. Now it wants its gold.'); } }
  },

  uses: {
    '6>3': g => { g.sfx('squeak'); g.f.fed = 1; g.drop(6); g.deal([7]); g.say('Bishop takes the hardtack, considers you, and squeezes out between the bars. He comes back dragging the key ring. You now owe a rat.'); },
    '7>2': g => { g.sfx('door'); g.f.cell = 1; g.drop(7); g.scene('B'); g.deal([8, 9, 10, 15], false); g.say('The lock gives. You climb the ladder into the captain’s cabin, which is worse.'); },
    '13>15': g => { g.sfx('shot'); g.sfx('thunder'); g.f.door = 1; g.drop(13); g.scene('C'); g.deal([16, 17, 18, 19], false); g.say('The flintlock goes off like the end of the world, and so does the lock. Outside: rain, lightning, and a deck full of dead men waiting politely.'); },
    '13>3': g => { g.sfx('nope'); g.say('You will not shoot Bishop. Bishop is the only one who has been kind to you.'); },
    '13>8': g => { g.sfx('nope'); g.say('He is already dead. Save the shot.'); },
    '12>17': g => {
      if (!g.f.named) { g.sfx('nope'); return g.say('The carved mouth is shut tight. It wants to hear its name first.'); }
      g.sfx('gulp'); g.sfx('bell'); g.f.paid = 1; g.drop(12);
      g.say('You drop the doubloon into the carved mouth. Far below, something swallows. The sea goes flat and silent, which is somehow worse.');
    },
    '12>16': g => { g.sfx('nope'); g.say('The drowned crew look at the gold with mild interest. It was never theirs.'); },
    '14>16': g => { g.sfx('nope'); g.say('You cannot kill them. They are already dead, and very polite about it.'); },
    '14>18': g => {
      if (!g.f.paid) { g.sfx('nope'); return g.say('You start to saw at the ropes. The water under the boat fills with teeth. Not yet.'); }
      g.sfx('splash'); g.drop(14); g.say('The ropes part. The boat drops. You row.'); g.win();
    }
  },

  hints: {
    4: ['There is something in the bucket. You will have to reach in.'],
    3: ['Bishop is hungry. Bishop is always hungry.', 'Feed him: drag the hardtack from the bucket onto Bishop.'],
    2: ['The keys are out of reach. Someone smaller could fetch them.', 'Drag the key ring onto the cell door.'],
    9: ['Each dial on the chest has a symbol over it. The brig wall counts the same four symbols.', 'Count the tally marks under each symbol on the brig wall, then read them in the chest’s order: skull, crown, anchor, fish.', 'The code is 3 2 7 9.'],
    8: ['Search the captain. He will not mind.'],
    10: ['Something is stuck through the chart.'],
    15: ['It is nailed shut from outside. You need something louder than your fists.', 'Drag the flintlock onto the cabin door.'],
    17: ['The logbook says it wants its name and its gold. The drowned crew each wear a letter.', 'The logbook lists the crew in the order they died. Read their tattoos in that order.', 'The name is GNASH. Once its mouth opens, drag the cursed doubloon onto the figurehead.'],
    18: ['The water under the boat is all teeth until the debt is paid.', 'Pay the figurehead first, then cut the boat loose with the cutlass.']
  },
  solved: { 4: s => s.f.bucket, 3: s => s.f.fed, 2: s => s.f.cell, 9: s => s.f.chest, 8: s => s.f.corpse, 10: s => s.f.chart, 15: s => s.f.door, 17: s => s.f.paid, 18: s => s.done },

  intro: {
    art: A.cover,
    title: 'The Penitent Gull',
    text: 'Captain Odo Sallow borrowed a chest of gold from something that lives under the sea. He promised to repay it at nine bells, one sailor per bell. Eight bells have rung. You are what is left of the crew, and you are in the brig. It smells exactly the way you fear.',
    how: [
      ['M3 5h9v14H3zM12 9l6-3 3 12-6 3z', 'Tap a card to look closer, search it, or work its lock.'],
      ['M4 12h12M12 6l6 6-6 6', 'Drag a card from your hand onto another card to use them together.'],
      ['M5 9a6 6 0 0 1 12 0v4h-3v4H8v-4H5z', 'Wrong codes curse you. Hints cost you. Everything costs you, eventually.']
    ],
    button: 'Wake up in the brig'
  },
  end: {
    no: 20, title: 'Adrift', art: A.adrift,
    text: 'You row into a sea that has, for now, lost interest in you. Behind you the Penitent Gull goes down all at once, like a man sitting on a chair that is not there. You have no food, no water and no chart. By the standards of this world, it is a happy ending.'
  }
});
