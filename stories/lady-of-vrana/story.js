/*
  The Lady of Vrana: a gothic winter horror story for the Card Escape engine.
  A snowbound mountain village, a castle above it, and a very tall countess who does not grow old.
  Your sister Mila took a job as a maid at the castle and stopped writing. You came to bring her home.
  Everything here is original.
*/
const { rep } = CardEscape.h;
const { tone, noise, SFX } = CardEscape.audio;

const NIGHT = '#1a2030', SNOW = '#eef2f6', SNOW2 = '#cdd6e0', STONE = '#5a5e66', DSTONE = '#3a3e46', BLOOD = '#8a1424', GOLD = '#d8b060';
const INK = '#1c1a1e', PAPER = '#efe6d2', WOOD = '#5a3a24', DWOOD = '#3a2416', SKIN = '#ead2c0', PALE = '#f4ece6', FLAME = '#ffc860';
const D = 'font-family="Cinzel, Georgia, serif"';
const S = 'font-family="EB Garamond, Georgia, serif"';

/* ---------- drawing helpers ---------- */
const flakes = (n = 30, o = .7) => rep(n, i => `<circle cx="${(i * 47) % 158 + 1}" cy="${(i * 29) % 100 + 2}" r="${.6 + (i % 3) * .35}" fill="#fff" opacity="${o}"/>`);
const village = () => `<rect width="160" height="110" fill="${NIGHT}"/>` + flakes(24, .5) + `<path d="M0 84q40-8 80-2t80-4v32H0z" fill="${SNOW}"/>`;
const hall = () => `<rect width="160" height="110" fill="#2a2228"/>` + rep(5, i => `<rect x="${8 + i * 32}" y="10" width="16" height="44" rx="8" fill="#3a3a52"/><path d="M${16 + i * 32} 10v44M${8 + i * 32} 32h16" stroke="#2a2228" stroke-width="1.2"/>`) +
  `<rect y="78" width="160" height="32" fill="#4a2a2a"/>` + rep(8, i => `<path d="M${i * 22} 78l10 32" stroke="#3a1e1e" stroke-width="1"/>`);
const lines = (rows, x, y0, dy, size, fill = INK, extra = '') => rows.map((t, i) => `<text x="${x}" y="${y0 + i * dy}" font-size="${size}" fill="${fill}" ${S} ${extra}>${t}</text>`).join('');
/* a bell of a given size, hanging from y */
const bell = (x, y, k, fill = '#b88a3a') => `<path d="M${x} ${y}v4" stroke="${INK}" stroke-width="1"/><path d="M${x - 6 * k} ${y + 4 + 13 * k}c0-4 1-5 ${2 * k}-7c0-4 1-6 ${4 * k}-6s${4 * k} 2 ${4 * k} 6c${1 * k} 2 ${2 * k} 3 ${2 * k} 7z" fill="${fill}" stroke="#5a3a10" stroke-width=".6"/><circle cx="${x}" cy="${y + 4 + 14.5 * k}" r="${1.3 * k}" fill="#5a3a10"/>`;
const BELLS = { great: 2.2, tenor: 1.7, treble: 1.3, little: .9 };
/* the Countess: very tall, in white, under a wide hat */
const lady = (x, y, h = 1) => `<path d="M${x - 16 * h} ${y + 70 * h}l${10 * h}-${50 * h}h${12 * h}l${10 * h} ${50 * h}z" fill="${PALE}" stroke="#c8bcb4" stroke-width=".6"/>` +
  `<path d="M${x - 6 * h} ${y + 22 * h}l-${4 * h} ${22 * h}M${x + 6 * h} ${y + 22 * h}l${4 * h} ${22 * h}" stroke="${INK}" stroke-width="${2.4 * h}" stroke-linecap="round"/>` +
  `<circle cx="${x}" cy="${y + 13 * h}" r="${5 * h}" fill="${SKIN}"/><ellipse cx="${x}" cy="${y + 8 * h}" rx="${15 * h}" ry="${3 * h}" fill="${INK}"/><path d="M${x - 6 * h} ${y + 8 * h}q${6 * h}-${9 * h} ${12 * h} 0z" fill="${INK}"/>` +
  `<path d="M${x - 2 * h} ${y + 14 * h}h${1.4 * h}M${x + .6 * h} ${y + 14 * h}h${1.4 * h}" stroke="${BLOOD}" stroke-width="${.8 * h}"/><path d="M${x - 1.6 * h} ${y + 16.6 * h}h${3.2 * h}" stroke="${BLOOD}" stroke-width="${.8 * h}"/>`;
const moth = (x, y, s = 1, c = '#c8bca8') => `<path d="M${x} ${y}c-${3 * s}-${4 * s}-${8 * s}-${4 * s}-${8 * s} 0s${5 * s} ${3 * s} ${8 * s} 0zM${x} ${y}c${3 * s}-${4 * s} ${8 * s}-${4 * s} ${8 * s} 0s-${5 * s} ${3 * s}-${8 * s} 0z" fill="${c}"/><path d="M${x} ${y - 2 * s}v${4 * s}M${x} ${y - 2 * s}l-${2 * s}-${3 * s}M${x} ${y - 2 * s}l${2 * s}-${3 * s}" stroke="${INK}" stroke-width="${.6 * s}" fill="none"/>`;
/* the castle crest: a crowned moth in a ring. Asymmetric, so it only fits one way up. */
const crest = (cx, cy) => `<circle cx="${cx}" cy="${cy}" r="16" fill="${GOLD}" stroke="#8a6a20" stroke-width="1.2"/><circle cx="${cx}" cy="${cy}" r="12.5" fill="#a83a3a"/>` +
  moth(cx, cy + 2, 1.15, GOLD) + `<path d="M${cx - 7} ${cy - 18}l2-7 3 4 2-6 2 6 3-4 2 7z" fill="${GOLD}" stroke="#8a6a20" stroke-width=".6"/>`;
const crestArt = () => crest(80, 52);
/* the four daughters, as the gallery hangs them */
const DAUGHTERS = [['Dorina', 1879, '#7a5aa8'], ['Agata', 1873, '#a83a3a'], ['Liliya', 1882, '#e8e0f0'], ['Kasia', 1876, '#d8a040']];
/* the plates under the portraits: the years only show by lantern light */
const years = () => DAUGHTERS.map(([, y], i) => `<text x="${22 + i * 38}" y="75" font-size="4.6" text-anchor="middle" fill="${INK}" ${S}>b. ${y}</text>`).join('');
/* the dollhouse's four little rooms, eldest to youngest when the dolls are put to bed right */
const BEDTIME = ['Agata', 'Kasia', 'Dorina', 'Liliya'];
const rooms = () => `<rect width="160" height="110" fill="#f4ece6"/>` + BEDTIME.map((n, i) => { const x = i * 40, c = DAUGHTERS.find(d => d[0] === n)[2];
  return `<rect x="${x + 2}" y="4" width="36" height="102" fill="#e8d8d0" stroke="${WOOD}" stroke-width="2"/>` + rep(3, j => `<circle cx="${x + 10 + j * 10}" cy="20" r="1.4" fill="#c8a8a8"/>`) +
    `<rect x="${x + 6}" y="66" width="28" height="12" fill="#c8a0a0"/><rect x="${x + 6}" y="60" width="6" height="22" fill="${WOOD}"/><rect x="${x + 28}" y="66" width="6" height="16" fill="${WOOD}"/>` +
    `<circle cx="${x + 16}" cy="62" r="4.4" fill="${SKIN}"/><path d="M${x + 12} 60q4-6 8 0" stroke="#2a1a14" stroke-width="2" fill="none"/><rect x="${x + 19}" y="62" width="13" height="6" rx="2" fill="${c}"/>` +
    `<rect x="${x + 8}" y="88" width="24" height="9" fill="${GOLD}"/><text x="${x + 20}" y="94.4" font-size="4.6" text-anchor="middle" fill="${INK}" ${D}>${n.toUpperCase()}</text>`; }).join('');

const A = {
  chapel: s => `<rect width="160" height="110" fill="#2a2a34"/><path d="M10 12h140M10 12l70-10 70 10" stroke="${DWOOD}" stroke-width="3" fill="none"/>` + rep(4, i => `<path d="M${22 + i * 38} 12v6" stroke="${DWOOD}" stroke-width="2"/>`) +
    [['treble', 22], ['great', 60], ['little', 98], ['tenor', 136]].map(([k, x]) => bell(x, 18, BELLS[k], s.f.bells ? '#d8aa4a' : '#b88a3a') + `<text x="${x}" y="${18 + 4 + 18 * BELLS[k] + 10}" font-size="5.4" text-anchor="middle" fill="${SNOW2}" ${D}>${k.toUpperCase()}</text>`).join('') +
    `<path d="M0 96h160" stroke="${DWOOD}" stroke-width="4"/>` + rep(4, i => `<path d="M${22 + i * 38 + 6} ${22 + 18 * [1.3, 2.2, .9, 1.7][i]}v${60 - 18 * [1.3, 2.2, .9, 1.7][i]}" stroke="#c8b89a" stroke-width=".8" stroke-dasharray="2 1"/>`) +
    (s.f.bells ? rep(3, i => `<path d="M${6 + i * 3} ${40 + i * 8}q-4 4 0 8M${154 - i * 3} ${40 + i * 8}q4 4 0 8" stroke="${GOLD}" stroke-width="1" fill="none"/>`) : ''),
  well: s => village() + `<ellipse cx="80" cy="70" rx="34" ry="9" fill="${s.f.well ? '#1a2a3a' : '#b8d4e8'}"/><path d="M46 70v16q34 12 68 0V70" fill="${STONE}" stroke="${DSTONE}"/>` + rep(5, i => `<path d="M${50 + i * 14} 74v12" stroke="${DSTONE}" stroke-width=".8"/>`) +
    `<path d="M48 70V30M112 70V30M44 30h72" stroke="${DWOOD}" stroke-width="4"/><path d="M42 30l38-14 38 14z" fill="${DWOOD}" opacity=".9"/><path d="M80 30v${s.f.well ? 22 : 34}" stroke="#c8b89a" stroke-width="1"/>` +
    (s.f.well ? `<path d="M72 52h16l-2 12h-12z" fill="${WOOD}"/>` : `<path d="M74 64h12l-1 5h-10z" fill="${WOOD}"/>` + rep(6, i => `<path d="M${56 + i * 9} ${68 + (i % 2) * 2}l4 3" stroke="#fff" stroke-width=".8" opacity=".8"/>`)) +
    rep(4, i => `<path d="M${48 + i * 20} 86l2 6 1-5 2 5" stroke="#d8eef8" stroke-width="1" fill="none"/>`),
  zora: s => village() + `<path d="M30 84V44l50-26 50 26v40z" fill="#4a3a30"/><path d="M24 46l56-32 56 32" stroke="${SNOW}" stroke-width="6" fill="none" stroke-linecap="round"/>` +
    `<rect x="44" y="52" width="18" height="16" fill="${s.f.zora ? FLAME : '#2a1e18'}"/><path d="M44 52l-6 2v16l6-2zM62 52l6 2v16l-6-2z" fill="${WOOD}"/>` + (s.f.zora ? '' : `<path d="M44 56h18M44 62h18" stroke="${WOOD}" stroke-width="2"/>`) +
    `<rect x="90" y="54" width="20" height="30" fill="${s.f.zora ? FLAME : WOOD}"/>` +
    (s.f.zora ? `<path d="M90 54l-8 3v30l8-3z" fill="${DWOOD}"/><path d="M94 84c0-14 12-14 12 0z" fill="#2a2a30"/><circle cx="100" cy="66" r="4.4" fill="#d8b8a0"/><path d="M95 66q5-9 10 0" fill="#5a5a60"/>` : `<circle cx="106" cy="70" r="1.4" fill="${GOLD}"/>` + rep(3, i => `<path d="M90 ${60 + i * 8}h20" stroke="${DWOOD}" stroke-width="1.4"/>`)) +
    rep(3, i => `<path d="M${120 - i * 6} 26c-2-3 2-5 0-8" stroke="#ffffff40" stroke-width="1.4" fill="none"/>`),
  wolves: s => village() + `<path d="M60 84L76 40h8l16 44z" fill="${SNOW2}"/><path d="M76 40h8" stroke="${STONE}"/><path d="M78 40v-14h4v14" fill="${DSTONE}"/>` +
    (s.f.bells ? rep(8, i => `<path d="M${74 + (i % 2) * 8} ${80 - i * 5}l1-2 1 2" stroke="${DSTONE}" stroke-width=".8" fill="none"/>`) + `<text x="80" y="100" font-size="6" text-anchor="middle" fill="${STONE}" ${S} font-style="italic">the road is empty</text>` :
      [[34, 70, 1], [124, 72, -1], [60, 66, 1], [100, 64, -1]].map(([x, y, d]) => `<g transform="translate(${x} ${y}) scale(${d} 1)"><path d="M-12 8q-2-10 6-12l4-8 2 5 3-5 1 8q6 4 4 12z" fill="#3a3a44"/><circle cx="2" cy="-5" r="1.2" fill="#ffd040"/></g>`).join('')),
  gate: s => `<rect width="160" height="110" fill="${NIGHT}"/>` + flakes(12, .5) + `<rect x="10" y="20" width="140" height="90" fill="${STONE}"/>` + rep(6, r => rep(8, c => `<rect x="${10 + c * 18 + (r % 2) * 9}" y="${20 + r * 15}" width="18" height="15" fill="none" stroke="${DSTONE}" stroke-width=".8"/>`)) +
    `<path d="M10 20v-8h12v8M138 20v-8h12v8M40 20v-8h12v8M108 20v-8h12v8" fill="${STONE}" stroke="${DSTONE}"/>` +
    `<path d="M42 110V60a38 38 0 0 1 76 0v50z" fill="${s.f.gate ? '#0e0a10' : '#2a2226'}"/>` +
    (s.f.gate ? '' : rep(7, i => `<path d="M${48 + i * 11} 110V${44 + Math.abs(3 - i) * 4}" stroke="#16141a" stroke-width="3"/>`) + `<path d="M44 86h72" stroke="#16141a" stroke-width="3"/>`) +
    `<circle cx="80" cy="52" r="18" fill="#1e1a1e" stroke="#8a8a90" stroke-width="1.4"/><path d="M73 34l2-7 3 4 2-6 2 6 3-4 2 7z" fill="none" stroke="#8a8a90" stroke-width=".8" stroke-dasharray="1.5 1"/>` +
    (s.f.crest ? crest(80, 52) : `<circle cx="80" cy="52" r="16" fill="none" stroke="#5a5a60" stroke-width=".6" stroke-dasharray="2 1.5"/>`) +
    `<path d="M0 104h160v6H0z" fill="${SNOW}"/>`,
  lantern: () => `<rect width="160" height="110" fill="${NIGHT}"/>` + flakes(14, .4) + `<circle cx="80" cy="58" r="34" fill="${FLAME}" opacity=".14"/><path d="M80 14v10" stroke="${INK}" stroke-width="2"/><circle cx="80" cy="12" r="4" fill="none" stroke="#3a3a3e" stroke-width="2"/>` +
    `<path d="M66 28h28l-4 6H70z" fill="#3a3a3e"/><rect x="68" y="34" width="24" height="40" fill="#ffe8a0" opacity=".5" stroke="#3a3a3e" stroke-width="2"/><path d="M80 34v40M68 54h24" stroke="#3a3a3e" stroke-width="1.2"/>` +
    `<path d="M80 62c-4-4-2-10 0-14 2 4 4 10 0 14z" fill="${FLAME}"/><path d="M64 74h32l-3 6H67z" fill="#3a3a3e"/>`,
  letter: () => `<rect width="160" height="110" fill="#2a2228"/><rect x="18" y="8" width="124" height="96" fill="${PAPER}" transform="rotate(-2 80 56)"/>` +
    `<g transform="rotate(-2 80 56)">` + lines(['Dear Ana,', 'The castle pays well and the Countess is kind', 'to me. She asks after you. She asks so often.', 'Please do not come here. Whatever they write', 'in my name, do not come. If you do come,', 'go to old Zora first. Show her this letter.', 'She knows my hand.'], 26, 22, 10, 6.4, INK, 'font-style="italic"') +
    `<text x="130" y="96" font-size="8" text-anchor="end" fill="${INK}" ${S} font-style="italic">— Mila</text><text x="134" y="102" font-size="5" text-anchor="end" fill="${BLOOD}" ${S}>(over)</text></g>`,
  letterBack: () => `<rect width="160" height="110" fill="#2a2228"/><rect x="18" y="8" width="124" height="96" fill="${PAPER}" transform="rotate(2 80 56)"/><g transform="rotate(2 80 56)">` +
    `<g transform="translate(-30 -6) scale(.8)">` + crest(80, 52) + `<path d="M80 30v46" stroke="${PAPER}" stroke-width="2" stroke-dasharray="3 2"/></g>` +
    lines(['The castle gate has no keyhole,', 'only a crest, and the crest was broken', 'in two the night the old gatekeeper', 'drowned in the village well.', 'His widow kept one half.'], 72, 26, 9, 5.6, INK, 'font-style="italic"') +
    lines(['The grey ones on the road run from', 'one thing: the bells rung for the dead.'], 26, 86, 9, 5.6, BLOOD, 'font-style="italic"') + `</g>`,
  hymn: () => `<rect width="160" height="110" fill="${PAPER}"/><rect x="5" y="5" width="150" height="100" fill="none" stroke="${BLOOD}" stroke-width=".8"/>` +
    `<text x="80" y="20" font-size="9" text-anchor="middle" fill="${BLOOD}" ${D}>For the Dead</text><text x="80" y="29" font-size="5" text-anchor="middle" fill="${INK}" ${S} font-style="italic">rung once, so the grey ones remember their manners</text>` +
    ['tenor', 'great', 'little', 'treble'].map((k, i) => `<text x="${26 + i * 36}" y="44" font-size="7" text-anchor="middle" fill="${INK}" ${D}>${['I', 'II', 'III', 'IV'][i]}</text>` + bell(26 + i * 36, 48, BELLS[k], INK)).join('') +
    `<path d="M14 98h132" stroke="${INK}" stroke-width=".4"/>` + rep(4, i => `<path d="M14 ${88 + i * 2.5}h132" stroke="${INK}" stroke-width=".3"/>`),
  crestL: () => `<rect width="160" height="110" fill="#1e2830"/>` + rep(10, i => `<circle cx="${20 + (i * 31) % 120}" cy="${(i * 17) % 100 + 5}" r="2" fill="#4a6a80" opacity=".4"/>`) +
    `<clipPath id="vrL"><path d="M0 0h80v110H0z"/></clipPath><g transform="translate(92 52) scale(2) translate(-80 -52)"><g clip-path="url(#vrL)">` + crest(80, 52) + `</g></g><path d="M92 8l-4 10 4 8-4 9 4 8-4 9 4 8-4 9 4 8-4 9" stroke="#1e2830" stroke-width="2.4" fill="none"/>` +
    `<text x="80" y="102" font-size="5.6" text-anchor="middle" fill="#9ab4c8" ${S} font-style="italic">wet, and very cold</text>`,
  crestR: () => `<rect width="160" height="110" fill="#3a2a22"/><clipPath id="vrR"><path d="M80 0h80v110H80z"/></clipPath><g transform="translate(68 52) scale(2) translate(-80 -52)"><g clip-path="url(#vrR)">` + crest(80, 52) + `</g></g>` +
    `<path d="M68 8l-4 10 4 8-4 9 4 8-4 9 4 8-4 9 4 8-4 9" stroke="#3a2a22" stroke-width="2.4" fill="none"/><text x="80" y="102" font-size="5.6" text-anchor="middle" fill="${GOLD}" ${S} font-style="italic">kept wrapped in a black shawl</text>`,
  crest: () => `<rect width="160" height="110" fill="#2a2228"/>` + crest(80, 54) + `<text x="80" y="100" font-size="6" text-anchor="middle" fill="${GOLD}" ${D}>VRANA</text>`,
  hallA: s => hall() + `<rect x="58" y="40" width="44" height="38" fill="#1a1416" stroke="${GOLD}" stroke-width="1.4"/><path d="M54 40h52" stroke="${GOLD}" stroke-width="3"/>` +
    (s.f.heat ? rep(5, i => `<path d="M${66 + i * 7} 78l2-4" stroke="#6a6a70" stroke-width="1.4"/>`) + rep(14, i => `<path d="M${(i * 23) % 150 + 4} ${14 + (i * 13) % 40}l2 2-2 2-2-2z" fill="#d8eef8" opacity=".5"/>`) :
      `<path d="M64 78c2-14 8-6 10-20 4 10 6 2 8 14 2-10 8-8 8 6z" fill="${FLAME}"/><path d="M70 78c2-8 6-4 8-12 2 6 4 4 6 12z" fill="#ff7a30"/>`) +
    `<path d="M14 98V64h18v34M12 64h22l-2-6H14z" fill="#5a1e24"/>` +
    (s.f.heat ? `<path d="M110 98V74h28v24M110 74V50q14-6 28 0v24" fill="#5a1e24"/><text x="124" y="40" font-size="5.6" text-anchor="middle" fill="${SNOW2}" ${S} font-style="italic">the chair is empty</text>` :
      `<path d="M110 98V74h28v24M110 74V50q14-6 28 0v24" fill="#5a1e24"/>` + lady(124, 22, .95) + moth(98, 30) + moth(146, 40, .8) + moth(108, 14, .7)),
  cellar: s => `<rect width="160" height="110" fill="#22181a"/>` + rep(7, i => `<path d="M0 ${12 + i * 14}h160" stroke="#2e2224" stroke-width="5"/>`) +
    `<rect x="20" y="32" width="50" height="60" rx="6" fill="#2a2a2e" stroke="#4a4a50" stroke-width="2"/><rect x="30" y="56" width="30" height="20" rx="3" fill="${s.f.heat ? '#ffb040' : '#ff7a20'}"/>` + rep(4, i => `<path d="M${33 + i * 7} 56v20" stroke="#2a2a2e" stroke-width="2"/>`) +
    `<path d="M70 44h20v-20h50M70 62h40v30h40M45 32V14h30" stroke="#8a6a4a" stroke-width="4" fill="none"/>` + [[90, 24], [110, 62], [75, 14]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="5" fill="none" stroke="${BLOOD}" stroke-width="1.6"/><path d="M${x - 5} ${y}h10M${x} ${y - 5}v10" stroke="${BLOOD}" stroke-width="1"/>`).join('') +
    `<text x="140" y="20" font-size="5" text-anchor="end" fill="${SNOW2}" ${S}>GREAT HALL</text><text x="148" y="88" font-size="5" text-anchor="end" fill="${SNOW2}" ${S}>NURSERY</text>` +
    rep(3, i => `<path d="M${120 + i * 8} ${s.f.heat ? 98 : 44}c-2-3 2-5 0-8" stroke="#ffffff30" stroke-width="1.4" fill="none"/>`),
  gallery: s => `<rect width="160" height="110" fill="#3a2028"/>` + rep(20, i => `<path d="M${i * 8} 0v110" stroke="#44262e" stroke-width="3"/>`) +
    DAUGHTERS.map(([n, y, c], i) => { const x = 22 + i * 38; return `<rect x="${x - 15}" y="16" width="30" height="40" fill="${GOLD}"/><rect x="${x - 12}" y="19" width="24" height="34" fill="#2a2030"/>` +
      `<path d="M${x - 9} 53c0-12 18-12 18 0z" fill="${c}"/><circle cx="${x}" cy="35" r="6" fill="${SKIN}"/><path d="M${x - 7} 35q7-12 14 0q-2-7-7-7t-7 7z" fill="#2a1a14"/>` +
      `<rect x="${x - 14}" y="62" width="28" height="15" fill="${GOLD}"/><text x="${x}" y="69" font-size="5.4" text-anchor="middle" fill="${INK}" ${D}>${n.toUpperCase()}</text>`; }).join('') + (s.f.years ? years() : '') +
    `<rect y="90" width="160" height="20" fill="#2a161c"/>`,
  nursery: s => `<rect width="160" height="110" fill="#d8c8c8"/>` + rep(10, i => rep(7, j => `<circle cx="${8 + i * 16}" cy="${8 + j * 16}" r="1.4" fill="#b89a9a"/>`)) +
    `<rect x="10" y="10" width="38" height="20" fill="#3a3436"/><text x="29" y="18" font-size="4.4" text-anchor="middle" fill="#fff" ${S}>Bedtime:</text><text x="29" y="25" font-size="4.4" text-anchor="middle" fill="#fff" ${S}>eldest first.</text>` +
    `<path d="M60 40l40-26 40 26z" fill="${BLOOD}"/><rect x="62" y="40" width="76" height="56" fill="#f4ece6" stroke="${WOOD}" stroke-width="1.4"/><path d="M100 40v56M62 68h76" stroke="${WOOD}" stroke-width="1.4"/>` +
    [[68, 46], [104, 46], [68, 74], [104, 74]].map(([x, y], i) => `<rect x="${x}" y="${y + 12}" width="28" height="7" fill="#c8a0a0"/><rect x="${x}" y="${y + 9}" width="6" height="10" fill="${WOOD}"/>` +
      (s.f.dolls ? `<circle cx="${x + 10}" cy="${y + 11}" r="3" fill="${SKIN}"/><rect x="${x + 13}" y="${y + 10}" width="15" height="4" fill="${DAUGHTERS.find(d => d[0] === ['Agata', 'Kasia', 'Dorina', 'Liliya'][i])[2]}"/>` : '')).join('') +
    (s.f.dolls ? `<rect x="62" y="96" width="76" height="8" fill="${WOOD}"/><rect x="88" y="98" width="24" height="10" fill="${DWOOD}"/>` : `<rect x="62" y="96" width="76" height="8" fill="${WOOD}"/>` + DAUGHTERS.map(([, , c], i) => `<circle cx="${18 + i * 9}" cy="${80}" r="3" fill="${SKIN}"/><path d="M${15 + i * 9} 92l3-9 3 9z" fill="${c}"/>`).join('')),
  key: () => `<rect width="160" height="110" fill="#2a2228"/><circle cx="44" cy="55" r="16" fill="none" stroke="#6a6a70" stroke-width="6"/>` + moth(44, 55, .8, '#6a6a70') +
    `<path d="M60 52h70v6h-4v14h-6v-8h-6v10h-6V58H60z" fill="#6a6a70"/><text x="96" y="92" font-size="6" text-anchor="middle" fill="${GOLD}" ${S} font-style="italic">from the dollhouse drawer</text>`,
  box: () => `<rect width="160" height="110" fill="#2a2228"/><path d="M40 60h80v34H40z" fill="${WOOD}" stroke="${GOLD}" stroke-width="1.2"/><path d="M40 60l10-8h60l10 8z" fill="#7a4e30"/>` +
    `<path d="M80 52v-12" stroke="${GOLD}" stroke-width="1.2"/>` + moth(80, 32, 1.6, PALE) + `<circle cx="80" cy="34" r="3" fill="${SKIN}"/>` +
    `<path d="M120 76h10m-4-4v8" stroke="${GOLD}" stroke-width="2"/><text x="150" y="104" font-size="5" text-anchor="end" fill="${GOLD}" ${S}>(over)</text>`,
  boxBack: () => `<rect width="160" height="110" fill="#2a2228"/><rect x="30" y="18" width="100" height="74" fill="${WOOD}" stroke="${GOLD}" stroke-width="1.2"/>` +
    `<g transform="rotate(180 80 55)"><text x="80" y="42" font-size="7" text-anchor="middle" fill="${GOLD}" ${D}>ILSABET</text><text x="80" y="54" font-size="5" text-anchor="middle" fill="${GOLD}" ${S} font-style="italic">who stopped the clocks in</text>` +
    `<text x="80" y="76" font-size="18" text-anchor="middle" fill="${GOLD}" ${D}>1869</text></g>` + rep(4, i => `<circle cx="${36 + (i % 2) * 88}" cy="${24 + Math.floor(i / 2) * 62}" r="2" fill="${GOLD}"/>`),
  chamber: s => `<rect width="160" height="110" fill="#2a1a22"/><rect x="56" y="8" width="48" height="74" fill="${s.f.cold ? NIGHT : '#1a1014'}"/>` +
    (s.f.cold ? flakes(30, .9).replace(/<circle cx="(\d+)/g, (m, x) => `<circle cx="${56 + (+x % 48)}`) + `<path d="M56 8l-16 6v66l16-6zM104 8l16 6v66l-16-6z" fill="${WOOD}"/>` + rep(20, i => `<circle cx="${(i * 37) % 150 + 4}" cy="${84 + (i * 7) % 20}" r="1.2" fill="#fff"/>`) :
      `<path d="M56 8h24v74H56zM80 8h24v74H80z" fill="${WOOD}" stroke="${DWOOD}"/>` + rep(4, i => `<path d="M58 ${20 + i * 16}h44" stroke="${DWOOD}" stroke-width="1.4"/>`) + lady(28, 22, .95) + moth(14, 26) + moth(46, 16, .8) + moth(22, 12, .6)) +
    `<rect y="88" width="160" height="22" fill="#3a2028"/><path d="M118 88V56h30v32" fill="#5a1e24"/>`,
  cage: s => `<rect width="160" height="110" fill="#2a1a22"/><path d="M80 6v8" stroke="#6a6a70" stroke-width="2"/><path d="M40 96V40q40-30 80 0v56z" fill="${s.done ? 'none' : '#1a1014'}"/>` +
    (s.done ? `<text x="80" y="64" font-size="7" text-anchor="middle" fill="${SNOW2}" ${S} font-style="italic">open, and empty</text>` : `<path d="M74 96c0-16 12-16 12 0z" fill="#3a3a44"/><circle cx="80" cy="72" r="5" fill="${SKIN}"/><path d="M74 72q6-11 12 0" fill="#8a5a3a"/>`) +
    rep(9, i => `<path d="M${44 + i * 9} 96V${40 - Math.sin((i + .5) / 9 * Math.PI) * 14}" stroke="#6a6a70" stroke-width="1.6"/>`) + `<path d="M40 40q40-30 80 0M38 96h84" stroke="#6a6a70" stroke-width="3" fill="none"/>` +
    `<rect x="${s.done ? 120 : 72}" y="${s.done ? 98 : 84}" width="16" height="12" rx="2" fill="${GOLD}"/><path d="M${s.done ? 124 : 76} ${s.done ? 98 : 84}v-4a4 4 0 0 1 8 0" stroke="${GOLD}" stroke-width="2" fill="none"/>`,
  cover: () => `<rect width="160" height="110" fill="${NIGHT}"/>` + flakes(36, .7) + `<circle cx="126" cy="22" r="10" fill="#e8e0d0" opacity=".85"/>` +
    `<path d="M50 60V30h8v-8h6v8h12V18l6-10 6 10v12h12v-8h6v8h8v30z" fill="#14121a"/>` + rep(4, i => `<rect x="${60 + i * 12}" y="38" width="3" height="5" fill="${FLAME}" opacity=".7"/>`) +
    `<path d="M0 74q30-20 56-14t50-4 54 10v44H0z" fill="${SNOW2}"/><path d="M0 88q40-8 80-2t80-4v28H0z" fill="${SNOW}"/>` +
    rep(6, i => `<path d="M${14 + i * 24} 88v-8l4-5 4 5v8z" fill="#2a2228"/><rect x="${17 + i * 24}" y="82" width="2" height="2.6" fill="${FLAME}"/>`),
  dawn: () => `<rect width="160" height="110" fill="#e8b8a8"/><rect width="160" height="50" fill="#8aa0c8"/><circle cx="40" cy="58" r="16" fill="#fff0d0"/>` +
    `<path d="M0 60l30-16 30 10 30-18 30 14 40-8v40H0z" fill="#8a8aa0"/><path d="M0 82q40-8 80-2t80-4v34H0z" fill="${SNOW}"/>` +
    `<path d="M110 56V40h4v-4h3v4h6v-8l3-5 3 5v8h6v-4h3v4h4v16z" fill="#4a4a5a"/>` +
    `<path d="M70 92c0-10 8-10 8 0zM82 92c0-10 8-10 8 0z" fill="#3a3a44"/><circle cx="74" cy="80" r="3.4" fill="${SKIN}"/><circle cx="86" cy="80" r="3.4" fill="${SKIN}"/>` +
    rep(10, i => `<path d="M${78 - i * 3} ${96 + i}l1 1" stroke="${STONE}" stroke-width="1"/>`)
};

/* old Zora, through the shutters: a nudge toward the next thing */
const nudge = f => !f.zora ? 'Through the shutters, a cracked old voice: “If Mila sent you, prove it. She writes a lovely hand.”' :
  !f.well ? 'Zora: “My husband went into the well with the other half of the crest. The ice has had him for six winters. Bring a flame.”' :
  !f.crest ? 'Zora: “Two halves make the crest. Put them together, then lay it in the gate, the right way up.”' :
  !f.bells ? 'Zora: “The grey ones are on the road. Ring the chapel bells for the dead, the way the hymn sheet says, and they will go.”' :
  'Zora: “The road is clear and the gate knows its crest. Go, child. Bring her home.”';
const nm = c => /^(Zora|Mila|The )/.test(c.t) ? c.t.replace(/^The /, 'the ') : 'the ' + c.t.replace(/^./, x => x.toLowerCase());

/* ---------- story-only sounds ---------- */
SFX.toll = () => { [110, 220, 330, 440].forEach((f, i) => tone(f * (1 + i * .003), 0, 2.4 - i * .4, 'sine', .07 / (i + 1))); noise(0, .05, .1, 3000, 2); };
SFX.howl = () => { tone(380, 0, 1.4, 'sine', .04, 620); tone(620, 1.3, .9, 'sine', .03, 300); };
SFX.flutter = () => { for (let i = 0; i < 10; i++) noise(i * .04, .03, .08, 1400, 2); };
SFX.crack = () => { noise(0, .08, .4, 2600, 1); noise(.08, .2, .15, 900, 1); for (let i = 0; i < 5; i++) tone(3000 + Math.random() * 1400, .1 + i * .05, .05, 'sine', .02); };
SFX.musicbox = () => [1047, 1319, 1175, 1568, 1319, 1047, 988, 1047].forEach((f, i) => tone(f, i * .22, .6, 'sine', .04));
SFX.furnace = () => { noise(0, 1.2, .1, 400, .7, 'lowpass', 160); tone(70, 0, 1.2, 'sawtooth', .03, 50); };

CardEscape.run({
  id: 'lady-of-vrana',
  title: 'The Lady of Vrana',
  tagline: 'A winter horror story played with cards',
  logo: '<svg viewBox="0 0 64 56" aria-hidden="true"><circle cx="32" cy="30" r="20" fill="#d8b060"/><circle cx="32" cy="30" r="15" fill="#8a1424"/><path d="M32 32c-4-6-11-6-11 0s7 4 11 0zm0 0c4-6 11-6 11 0s-7 4-11 0z" fill="#d8b060"/><path d="M24 10l2-7 3 4 3-6 3 6 3-4 2 7z" fill="#d8b060"/></svg>',
  saveVersion: 2,
  mistakeWord: 'frights',
  mistakeNoun: 'survived',
  ratingName: 'bells',
  par: { mistakes: 3, hints: 4, minutes: 25 },
  noEffect: (a, b) => `You try ${nm(a)} with ${nm(b)}. Nothing, except the wind, and somewhere up the mountain, a long howl.`,

  ambienceVolume: 1.4,
  ambience: s => s.done ? [
    { id: 'dawnwind', type: 'noise', color: 'pink', filter: 'lowpass', freq: 700, gain: .04, swell: { rate: .06, depth: .4 } },
    { id: 'birds', type: 'events', every: [1.5, 4], play: tone => [0, .12, .2].forEach((t, i) => tone(2400 + i * 300 + Math.random() * 300, t, .08, 'sine', .01)) }
  ] : [
    { id: 'wind', type: 'noise', color: 'pink', filter: 'bandpass', freq: s.sc === 'A' ? 500 : 340, q: .8, gain: s.sc === 'B' ? .03 : .07, swell: { rate: .08, depth: .6 }, sweep: { rate: .05, depth: .4 } },
    s.sc === 'A' && !s.f.bells && { id: 'howls', type: 'events', every: [6, 12], play: tone => { const b = 340 + Math.random() * 80; tone(b, 0, 1.6, 'sine', .012, b * 1.6); } },
    s.sc === 'B' && !s.f.heat && { id: 'fire', type: 'events', every: [.2, .9], play: (tone, noise) => noise(0, .03, .04, 1800 + Math.random() * 1600, 2) },
    s.sc === 'B' && { id: 'organ', type: 'drone', notes: [73.4, 110, 146.8], wave: 'sawtooth', freq: 500, gain: .008, swell: { rate: .05, depth: .3 } },
    s.sc === 'C' && !s.f.cold && { id: 'moths', type: 'events', every: [1, 3], play: (tone, noise) => { for (let i = 0; i < 6; i++) noise(i * .05, .03, .02, 1400, 2); } },
    { id: 'low', type: 'drone', notes: [55, 58.3], wave: 'sine', gain: .02 }
  ],

  start: { scene: 'A', dealt: [2, 3, 4, 5, 6, 7, 8], hand: [7, 8], say: 'The last bus would not drive up the mountain. You walked the final mile in the snow. Vrana is dark, every shutter closed, and up above it, the castle has one window lit.' },

  scenes: {
    A: { name: 'The village', cards: [2, 3, 4, 5, 6], desc: 'Vrana under snow: a chapel, a frozen well, a shuttered cottage, and the road up to the castle gate.' },
    B: { name: 'Castle Vrana', cards: [13, 14, 15, 16], desc: 'Inside the castle: a great hall with a fire burning, a furnace cellar, a gallery and a nursery.', open: s => s.f.gate,
      chapter: { kicker: 'Part two', title: 'Castle Vrana', text: 'The gate swings shut behind you without a sound. The castle is warm, much too warm, and it smells of candles and old roses. Somewhere ahead, a woman laughs, softly, as if she has been expecting you.', art: A.hallA } },
    C: { name: 'The tower', cards: [19, 20], desc: 'The top of the tower: the Countess’s chamber, and a cage.', open: s => s.f.tower,
      chapter: { kicker: 'Part three', title: 'The tower', text: 'Up and up the narrow stair, two hundred steps, while the moths crowd round your lantern. At the top, a door stands open, and someone inside says your name. It is Mila.', art: s => A.cage(s) } }
  },

  cards: {
    2: { k: 'loc', t: 'Chapel bells', art: A.chapel, d: s => s.f.bells ? 'The four bells are still humming. Down on the road, the grey ones have gone.' : 'The chapel belfry, open to the wind: four bells of four sizes, each with its own rope, and each with a name.', chip: s => s.f.bells && ['ok', 'Rung'] },
    3: { k: 'loc', t: 'Frozen well', art: A.well, d: s => s.f.well ? 'The well, its ice melted through. The bucket is up.' : 'The village well, frozen solid. The bucket hangs in the ice, and something glints under it.', chip: s => s.f.well && ['ok', 'Thawed'] },
    4: { k: 'loc', t: 'Zora’s house', art: A.zora, d: s => s.f.zora ? 'Old Zora’s cottage. She stands in the doorway with a candle, watching the road.' : 'A cottage with its shutters nailed closed and a thin line of smoke from the chimney. Someone is awake in there.', chip: s => s.f.zora && ['ok', 'Friend'] },
    5: { k: 'loc', t: 'Castle gate', art: A.gate, d: s => s.f.gate ? 'The castle gate, open.' : s.f.crest ? 'The crest sits in its ring, and the bars have unlocked. Only the road stands between you and the gate.' : 'An iron gate with no keyhole. At its centre, a round empty ring, with the faint outline of a crown above it.', chip: s => s.f.gate ? ['ok', 'Open'] : s.f.crest ? ['', 'Unlocked'] : ['', 'Locked'] },
    6: { k: 'loc', t: 'The grey ones', art: A.wolves, d: s => s.f.bells ? 'The castle road, empty now. Their tracks lead away into the trees.' : 'On the castle road, grey shapes, too big for wolves, sit in the snow and watch the village with yellow eyes.', chip: s => s.f.bells ? ['ok', 'Gone'] : ['', 'Watching'] },
    7: { k: 'item', t: 'Lantern', art: A.lantern, d: 'An oil lantern, burning steadily. The only warm thing in Vrana.',
      reveal: { on: 15, art: years, r: 22, tint: '#ffcf7a', dark: .7, at: [136, 72], within: 14, prompt: 'Hold the lantern up and walk it slowly along the name plates.', ok: g => { g.f.years = 1; g.say('In the lantern light the plates show their small print: each daughter’s year of birth.'); } } },
    8: { k: 'clue', t: 'Mila’s letter', art: A.letter, d: 'The last letter from your sister, Mila, a maid at the castle.', back: { art: A.letterBack, d: 'On the back, in a hurry: a drawing of the castle crest, and a warning.' } },
    9: { k: 'clue', t: 'Hymn sheet', art: A.hymn, d: 'From Zora: an old chapel sheet, “For the Dead”. Four bells, drawn by size, numbered in the order you ring them.' },
    10: { k: 'item', t: 'Crest, left half', art: A.crestL, d: 'The left half of the castle crest, from the bottom of the well.' },
    11: { k: 'item', t: 'Crest, right half', art: A.crestR, d: 'The right half of the castle crest, from Zora.' },
    12: { k: 'item', t: 'Castle crest', art: A.crest, d: 'The crest, whole again: a crowned moth in a gold ring. It fits the empty ring in the castle gate.',
      overlay: { on: 5, art: crestArt, start: { x: 24, y: 20, r: 180 }, tol: 3, prompt: 'Turn the crest so its crown is on top, and set it in the ring.', ok: g => { g.f.crest = 1; g.sfx('good'); g.drop(12); g.say(g.f.bells ? 'The crest clicks home. Inside the gate, bolts draw back, one after another.' : 'The crest clicks home and the bolts draw back. But on the road between you and the gate, yellow eyes turn your way.'); } } },
    13: { k: 'loc', t: 'Great hall', art: A.hallA, d: s => s.f.heat ? 'The great hall, cold now, with frost on the windows. The tall chair by the fire is empty, and a small door in the corner is marked TOWER.' : 'A long hall, hot as an oven, with a fire roaring. In a tall chair beside it sits the Countess, Lady Ilsabet, nine feet tall in white silk, with moths circling her hat. She smiles at you.', chip: s => s.f.tower ? ['ok', 'Climbed'] : s.f.heat && ['ok', 'Empty'] },
    14: { k: 'loc', t: 'Furnace cellar', art: A.cellar, d: s => s.f.heat ? 'The furnace cellar. The hot water runs to the nursery now, and the pipes to the great hall are going cold.' : 'Under the hall: a roaring furnace, and a tangle of hot-water pipes that heat the great hall. The Countess cannot bear the cold.', chip: s => s.f.heat && ['ok', 'Rerouted'] },
    15: { k: 'loc', t: 'Portrait gallery', art: A.gallery, d: s => s.f.years ? 'Four portraits of the Countess’s daughters, each with her name and the year she was born. All four look a little afraid of the painter.' : 'Four portraits of the Countess’s daughters, each with her name on a brass plate. There is small print under the names, too dark to read.', chip: s => s.f.years && ['ok', 'Read'] },
    16: { k: 'loc', t: 'Nursery', art: A.nursery, d: s => s.f.dolls ? 'The dollhouse, four dolls asleep in their beds. Its little drawer stands open.' : 'A nursery nobody has played in for a hundred years. A dollhouse with four beds, and four dolls in four dresses on the floor. A slate on the wall reads: “Bedtime: eldest first.”', chip: s => s.f.dolls && ['ok', 'Asleep'] },
    17: { k: 'item', t: 'Tower key', art: A.key, d: 'A long iron key with a moth on its bow.' },
    18: { k: 'item', t: 'Music box', art: A.box, d: 'A music box from the dollhouse drawer, with a dancer who has moth wings.', turn: true, back: { art: A.boxBack, d: 'The base of the music box. The engraving is upside down to you.' } },
    19: { k: 'loc', t: 'The Countess’s chamber', art: A.chamber, d: s => s.f.cold ? 'The shutters are open and the snow blows in. The Countess has fled the cold, down the stair, with her moths behind her.' : 'A round room at the top of the tower, stifling hot, its tall shutters closed. The Countess is here before you, somehow. She is between you and the cage.', chip: s => s.f.cold && ['ok', 'Fled'] },
    20: { k: 'loc', t: 'Iron cage', art: A.cage, d: s => s.done ? 'The cage, open.' : 'An iron cage like a birdcage, and Mila inside it, thin and pale but alive. The padlock takes four numbers. “Her year,” Mila whispers. “She sets every lock to her year.”', chip: s => s.done ? ['ok', 'Open'] : ['', 'Locked'] }
  },

  panels: {
    2: s => !s.f.bells && (!s.f.zora ? { type: 'button', label: 'Ring the bells', run: g => { g.sfx('nope'); g.say('You take hold of a rope, then stop. Which bells? In what order? Ring the wrong peal in a village like this, and who knows what comes to listen.'); } } :
      { type: 'sequence', prompt: 'Ring the bells for the dead, one at a time.', options: [{ id: 'great', label: 'Ring the great bell', sfx: 'toll' }, { id: 'tenor', label: 'Ring the tenor', sfx: 'toll' }, { id: 'treble', label: 'Ring the treble', sfx: 'toll' }, { id: 'little', label: 'Ring the little bell', sfx: 'toll' }], answer: ['tenor', 'great', 'little', 'treble'],
        fail: 'The peal comes out wrong, a jangle. On the road, a grey head lifts, and something starts down toward the village. You crouch in the belfry until it loses interest.',
        ok: g => { g.f.bells = 1; g.sfx('howl'); g.say('The last note rolls down the valley. On the castle road, the grey ones stand, one by one, and go loping off into the trees with their heads low. The road is clear.'); } }),
    3: s => !s.f.well && { type: 'button', label: 'Pull up the bucket', run: g => { g.sfx('nope'); g.say('The rope is frozen into the ice like a nail into wood. You would need to melt it.'); } },
    4: s => !s.f.zora ? { type: 'button', label: 'Knock', run: g => { g.sfx('nope'); g.say('“Go away!” A cracked old voice, behind the shutters. “I know your tricks. You come with a sweet voice and grey fur under your coat. Prove you are what you say, or go.”'); } } :
      !s.done && { type: 'button', label: 'Ask Zora', run: g => { g.sfx('hint'); g.say(nudge(g.f)); } },
    5: s => s.sc === 'A' && (s.f.gate ? { type: 'goto', label: 'Go into the castle', scene: 'B' } : s.f.crest && { type: 'button', label: 'Push the gate open', run: g => {
      if (!g.f.bells) return g.miss('You start up the road. Halfway, the grey ones rise out of the snow on either side, and you run, and you make it back to the chapel door with their breath on your neck. Not while they are on the road.');
      g.sfx('door'); g.f.gate = 1; g.scene('B'); g.deal([13, 14, 15, 16], false); g.say('The gate swings open, and shuts behind you.'); } }),
    6: s => !s.f.bells && { type: 'button', label: 'Walk up the road', run: g => g.miss('Ten steps up the road, the nearest grey one stands up. It is taller than you. You back away, slowly, all the way to the chapel, and it lets you. This time.') },
    13: s => s.sc === 'B' && !s.f.tower && !s.f.heat && { type: 'button', label: 'Cross the hall', run: g => { g.sfx('flutter'); g.miss('You get three steps before a gloved hand, very long and very cold, rests on your shoulder. “Little mouse,” she says, “sit with me by the fire.” You tear free and run for the cellar stairs. She does not follow. She does not need to.'); } },
    14: s => !s.f.heat && { type: 'button', label: 'Send the hot water to the nursery',
      run: g => { g.sfx('furnace'); g.f.heat = 1; g.say('The pipes bang and shudder. Upstairs the fire dies to embers and frost creeps up the hall windows. A long sigh comes down through the floor, and then the slow tread of someone very tall, climbing to warmer rooms.'); } },
    16: s => !s.f.dolls && (!s.f.heat ? { type: 'button', label: 'Go up to the nursery', run: g => { g.sfx('nope'); g.say('The nursery is upstairs, and the only stair is in the great hall, past the Countess’s chair.'); } } :
      { type: 'arrange', art: rooms, strips: 4, start: [2, 0, 3, 1], okSound: 'musicbox', prompt: 'Move the dolls between the four little rooms until they lie the way the slate says, left to right.',
        ok: g => { g.f.dolls = 1; g.deal([17, 18]); g.say('As the youngest doll lies down, a tune begins somewhere inside the dollhouse and a little drawer slides open. Inside: a long iron key and a music box.'); } }),
    18: s => !s.done && { type: 'button', label: 'Wind it', run: g => { g.sfx('musicbox'); g.say('A lullaby, slow and sweet. Far below, the Countess begins to hum along.'); } },
    19: s => !s.f.cold && { type: 'button', label: 'Throw open the shutters', run: g => { g.sfx('door'); g.sfx('flutter'); g.f.cold = 1; g.say('You throw the shutters wide and the mountain night pours in, snow and all. The Countess shrieks and shrinks from it, her moths swirl up like ash, and she flees down the stair to find her fire.'); } },
    20: s => !s.done && (!s.f.cold ? { type: 'button', label: 'Reach for the cage', run: g => { g.sfx('flutter'); g.miss('The Countess steps between you and the cage. She is so tall that she must stoop under the beams. “Mine,” she says, gently, and moths settle on your hands until you let go.'); } } :
      { type: 'code', chars: 'digits', answer: '1869', prompt: 'The padlock: four numbers.', tryLabel: 'Pull the lock', fail: 'The lock holds. Mila presses her face to the bars. “Her year,” she says. “Ilsabet’s year. Look properly.”',
        ok: g => { g.sfx('click'); g.win(); } })
  },

  uses: {
    '8>4': g => { if (g.f.zora) return g.say('Zora has read it twice already.'); g.sfx('door'); g.f.zora = 1; g.deal([9, 11]); g.say('A shutter opens a crack. A long silence while she reads. Then the door: old Zora, with a candle. “Mila’s hand. Come in, quick.” She presses two things on you: half of a gold crest, wrapped in a shawl, and a chapel hymn sheet. “The grey ones run from the bells for the dead.”'); },
    '7>3': g => { if (g.f.well) return g.say('The ice is already gone.'); g.sfx('crack'); g.f.well = 1; g.deal([10]); g.say('You hold the lantern to the ice until it groans and cracks. The bucket comes up full of black water, and in it, half of a gold crest.'); },
    '10>11': g => { g.sfx('click'); g.drop(10); g.drop(11); g.deal([12]); g.say('The two halves fit along the break. The crest is whole again: a crowned moth in a gold ring.'); },
    '11>10': g => { g.sfx('click'); g.drop(10); g.drop(11); g.deal([12]); g.say('The two halves fit along the break. The crest is whole again: a crowned moth in a gold ring.'); },
    '7>6': g => g.miss('You lift the lantern at them. The grey ones do not care about fire. One of them yawns, showing every tooth, and you back away.'),
    '7>2': g => g.say('The lantern lights the four bells. Great, tenor, treble, little. Nothing else up here but the wind.'),
    '17>13': g => { if (!g.f.heat) return g.miss('The tower door is behind the Countess’s chair. She watches your hand on the key and laughs, and you retreat.'); if (g.f.tower) return g.say('The tower door is open.'); g.sfx('door'); g.f.tower = 1; g.drop(17); g.scene('C'); g.deal([19, 20], false); g.say('The key turns. Behind the little door, a stair winds up into the dark.'); },
    '7>19': g => g.say('The lantern shows the shutters, barred from inside but not locked.'),
    '18>20': g => g.say('The cage has a padlock that wants numbers. Perhaps the music box knows some.'),
    '12>13': g => g.say('The crest belongs in the castle gate. You are already through it.')
  },

  hints: {
    4: ['Zora wants proof you came from Mila. Give her Mila’s letter.'],
    3: ['The well is frozen. Bring a flame to it: use the lantern.'],
    10: ['Put the two halves of the crest together.'],
    2: ['The hymn sheet draws the bells by size, in the order you ring them.', 'The biggest bell is the great bell, then the tenor, the treble, and the little bell.', 'Tenor, great, little, treble.'],
    5: ['Lay the whole crest over the gate. Turn it so the crown is at the top, and line it up with the ring.', 'Then ring the bells to clear the road, and push the gate.'],
    13: ['The Countess cannot bear the cold. Make the hall cold: the furnace cellar heats it.'],
    14: ['Send the furnace’s hot water up to the nursery instead of the great hall.'],
    15: ['The small print on the name plates is too dark to read. Shine the lantern across them.'],
    16: ['The slate says eldest first. The gallery gives each daughter’s year of birth, once you light the plates.', 'Left to right: Agata 1873, Kasia 1876, Dorina 1879, Liliya 1882. Tap two rooms to swap their dolls.'],
    18: ['Turn the music box over. The engraving is upside down: rotate the card to read it.', 'Rotate it twice. The year reads 1869.'],
    19: ['The Countess hates the cold. Open the shutters.'],
    20: ['The Countess sets her locks to her year. The music box engraving gives it, once you read it the right way up.', '1869.']
  },
  solved: { 4: s => s.f.zora, 3: s => s.f.well, 10: s => s.f.crest || s.f.gate, 2: s => s.f.bells, 5: s => s.f.gate, 13: s => s.f.heat, 14: s => s.f.heat, 15: s => s.f.years, 16: s => s.f.dolls, 18: s => s.done, 19: s => s.f.cold, 20: s => s.done },

  intro: {
    art: A.cover,
    title: 'The Lady of Vrana',
    text: 'Your sister Mila went to work as a maid at Castle Vrana, high in the mountains, and her letters grew stranger and then stopped. The last one said: please do not come. So you came. The village below the castle is buried in snow, every shutter is nailed closed, and on the castle road, grey shapes sit and watch.',
    how: [
      ['M3 5h9v14H3zM12 9l6-3 3 12-6 3z', 'Tap a card to look closer. Some cards can be turned over, rotated, or laid over another card.'],
      ['M4 12h12M12 6l6 6-6 6', 'Drag a card from your hand onto another card to use them together.'],
      ['M12 3a5 5 0 0 1 5 5c0 4-5 5-5 9 0-4-5-5-5-9a5 5 0 0 1 5-5z', 'Wrong moves count as frights. Each hint adds one to your count.']
    ],
    button: 'Walk into the village'
  },
  end: {
    no: 21, title: 'Snowmelt', art: A.dawn,
    text: 'The lock falls open. Mila is light as a bird and cannot stop laughing and crying. You run together down two hundred steps, through the cold hall where the Countess crouches over her dying fire and does not look up, out through the open gate and down the empty road. The sky is grey and then pink. By the time the sun touches the castle, you are at Zora’s door, and the bells of Vrana are ringing, all four of them, for nobody dead.'
  }
});
