/*
  The Last Whelp: a dragon-blood fantasy adventure for the Card Escape engine.
  You are the last child of an old dragon line, caught by miners who thought you were a lizard worth money.
  Three blood-stones each wake a different shape in you. Moss, a cave sprite, is your only friend.
  Everything here is original.
*/
const { rep } = CardEscape.h;
const { tone, noise, SFX } = CardEscape.audio;

const ROCK = '#4a3e36', DROCK = '#2e2622', LAMP = '#ffc860', INK = '#1e1a16', PAPER = '#f0e4c8', WOOD = '#7a5030', DWOOD = '#4a2e1a';
const LEAF = '#4a8a3a', DLEAF = '#2a5a2a', WATER = '#3a7aa0', SKY = '#9ac8e0', SKIN = '#f0c8a0', HAIR = '#3a5aa0';
const EMBER = '#e0502a', GRANITE = '#8a8a90', GALE = '#5ab0d8', SPRITE = '#b8f0a0';
const D = 'font-family="Alegreya SC, Georgia, serif"';
const S = 'font-family="Alegreya Sans, Arial, sans-serif"';
const FORM = { ember: [EMBER, '#ffb040'], granite: [GRANITE, '#5a5a60'], gale: [GALE, '#e8f8ff'] };

/* ---------- drawing helpers ---------- */
const mine = () => `<rect width="160" height="110" fill="${DROCK}"/>` + rep(12, i => `<path d="M${(i * 41) % 160} ${(i * 23) % 90}l8 4-3 7-9-2z" fill="${ROCK}"/>`) +
  `<path d="M14 0v96M146 0v96M8 10h144" stroke="${WOOD}" stroke-width="5"/><rect y="96" width="160" height="14" fill="#3a2e26"/>`;
const woods = () => `<rect width="160" height="110" fill="${SKY}"/>` + rep(7, i => `<path d="M${i * 26 - 6} 80l14-50 14 50z" fill="${i % 2 ? DLEAF : LEAF}"/>`) + `<rect y="78" width="160" height="32" fill="#6aa04a"/>`;
const lines = (rows, x, y0, dy, size, fill = INK, extra = '') => rows.map((t, i) => `<text x="${x}" y="${y0 + i * dy}" font-size="${size}" fill="${fill}" ${S} ${extra}>${t}</text>`).join('');
const stone = (x, y, c, glow) => `<circle cx="${x}" cy="${y}" r="20" fill="${glow}" opacity=".25"/><path d="M${x} ${y - 16}l12 8v16l-12 8-12-8V${y - 8}z" fill="${c}" stroke="${INK}" stroke-width=".8"/><path d="M${x} ${y - 16}v32M${x - 12} ${y - 8}l24 16M${x + 12} ${y - 8}l-24 16" stroke="#ffffff50" stroke-width=".6"/>`;
/* a small dragon: body colour c, light colour l */
const drake = (x, y, c, l, k = 1, wings = 0) => `<g transform="translate(${x} ${y}) scale(${k})">` +
  (wings ? `<path d="M-4-6l-30-22 6 14-12-4 10 12-10 0 34 8zM4-6l30-22-6 14 12-4-10 12 10 0-34 8z" fill="${l}" stroke="${c}" stroke-width="1.2"/>` : `<path d="M-2-8l-10-10 2 10z" fill="${l}"/>`) +
  `<path d="M-14 16q-6-20 6-26q12-4 18 6q6 10-2 20z" fill="${c}"/><path d="M8 18q16 0 22-10" stroke="${c}" stroke-width="5" fill="none" stroke-linecap="round"/>` +
  `<circle cx="-4" cy="-16" r="9" fill="${c}"/><path d="M-10-22l-4-8 6 4M0-24l2-8 2 7" fill="${l}" stroke="${l}" stroke-width="1.4"/><circle cx="-7" cy="-17" r="1.6" fill="#ffe040"/><path d="M-12-12q-2 2 0 3" stroke="${INK}" fill="none"/>` +
  `<path d="M-8 4q4 4 10 2M-6 10q4 3 8 1" stroke="${l}" stroke-width="1.2" fill="none"/></g>`;
const kid = (x, y) => `<path d="M${x - 14} ${y + 38}c0-30 28-30 28 0z" fill="#6a5a8a"/><path d="M${x - 10} ${y + 10}q10 8 20 0l-2 6q-8 4-16 0z" fill="${EMBER}"/>` +
  `<circle cx="${x}" cy="${y}" r="10" fill="${SKIN}"/><path d="M${x - 11} ${y - 2}c0-14 22-14 22 0c-3-5-8-7-11-3c-3-4-8-2-11 3z" fill="${HAIR}"/><path d="M${x - 6} ${y - 9}l-3-6 5 3M${x + 6} ${y - 9}l3-6-5 3" fill="#d8d0b8" stroke="#d8d0b8"/>` +
  `<circle cx="${x - 3.5}" cy="${y + 1}" r="1.6" fill="#e8a020"/><circle cx="${x + 3.5}" cy="${y + 1}" r="1.6" fill="#e8a020"/><path d="M${x - 3.5} ${y}v2M${x + 3.5} ${y}v2" stroke="${INK}" stroke-width=".7"/><path d="M${x - 3} ${y + 6}q3 2 6 0" stroke="${INK}" fill="none"/>`;
const fairy = (x, y, k = 1) => `<g transform="translate(${x} ${y}) scale(${k})"><circle r="10" fill="${SPRITE}" opacity=".3"/><path d="M0 0c-8-10-14-4-10 2s8 2 10-2zm0 0c8-10 14-4 10 2s-8 2-10-2z" fill="#e0fff0" opacity=".85" stroke="#8ad070" stroke-width=".5"/>` +
  `<path d="M-3 8l3-10 3 10z" fill="#5ab04a"/><circle cy="-4" r="3" fill="#f8e0c0"/><path d="M-3-6q3-4 6 0" fill="#8ad070"/></g>`;
const moon = (x, y) => `<path d="M${x} ${y - 4}a4 4 0 1 0 0 8a3 3 0 1 1 0-8z" fill="#fff4c0"/>`;
/* the shrine mural: three shapes of the dragon, each panel marked with moons */
const MURAL = [['gale', 3], ['ember', 1], ['granite', 2]];

const A = {
  cart: s => mine() + `<path d="M0 100h160M0 104h160" stroke="#8a8a90" stroke-width="1.4"/>` + rep(10, i => `<path d="M${4 + i * 16} 98v8" stroke="${DWOOD}" stroke-width="3"/>`) +
    `<path d="M34 62h92l-8 32H42z" fill="#5a5048" stroke="#3a322c" stroke-width="2"/><circle cx="54" cy="96" r="6" fill="#3a3a3e"/><circle cx="106" cy="96" r="6" fill="#3a3a3e"/>` +
    (s.f.free ? `<path d="M40 62V30h80v32" stroke="#6a6a70" stroke-width="2" fill="none"/>` + rep(4, i => `<path d="M${56 + i * 16} 30v${i === 1 ? 8 : 32}" stroke="#6a6a70" stroke-width="2"/>`) + `<path d="M72 38q4 6 0 10" stroke="${EMBER}" stroke-width="1.4" fill="none"/>` :
      kid(80, 46) + `<path d="M40 62V30h80v32" stroke="#6a6a70" stroke-width="2" fill="none"/>` + rep(5, i => `<path d="M${48 + i * 16} 30v32" stroke="#6a6a70" stroke-width="2"/>`) + `<rect x="112" y="40" width="12" height="11" rx="2" fill="#8a7a3a"/><path d="M114 40v-4a4 4 0 0 1 8 0v4" stroke="#8a7a3a" stroke-width="2" fill="none"/>`),
  harlan: s => mine() + `<path d="M100 96c4-14 20-14 24 0z" fill="${EMBER}" opacity=".9"/><path d="M104 96c3-10 13-10 16 0z" fill="#ffd060"/>` + rep(3, i => `<path d="M${96 + i * 10} 98l14-6" stroke="${DWOOD}" stroke-width="3"/>`) +
    `<path d="M26 96c0-30 44-30 44 0z" fill="#5a4a3a"/><circle cx="48" cy="54" r="12" fill="#e0a880"/><path d="M36 50q12-16 24 0z" fill="#d8a030"/><rect x="34" y="47" width="28" height="4" fill="#d8a030"/><circle cx="48" cy="45" r="2.4" fill="${LAMP}"/>` +
    `<path d="M38 62q10 10 20 0q-2 8-10 9q-8-1-10-9z" fill="#8a6a4a"/><path d="M42 56h4M50 56h4" stroke="${INK}" stroke-width="1.2"/>` + `<text x="66" y="40" font-size="7" fill="#e8e0d0" ${S} font-style="italic">zzz</text>` +
    (s.f.stone ? '' : `<circle cx="58" cy="80" r="4" fill="${EMBER}" opacity=".5"/><path d="M54 76h8v8h-8z" fill="#3a2e22"/><circle cx="58" cy="80" r="2" fill="${EMBER}"/>`),
  turntable: s => mine() + `<circle cx="80" cy="55" r="40" fill="#5a5048" stroke="#3a322c" stroke-width="3"/><circle cx="80" cy="55" r="34" fill="#4a4038"/>` +
    `<path d="M44 49h72M44 61h72" stroke="#9a9aa0" stroke-width="2.4"/>` + rep(8, i => `<path d="M${48 + i * 9} 46v18" stroke="${DWOOD}" stroke-width="2.4"/>`) +
    `<path d="M58 55h40" stroke="${LAMP}" stroke-width="2"/><path d="M50 55l10-6v12z" fill="${LAMP}"/><circle cx="80" cy="55" r="3" fill="#2a2a2e"/>` +
    `<text x="80" y="20" font-size="6" text-anchor="middle" fill="#c8b890" ${D}>main line</text>`,
  gate: s => mine() + `<rect x="40" y="18" width="80" height="78" fill="${s.f.out ? '#9ac8e0' : '#1e1814'}"/>` +
    (s.f.out ? `<path d="M40 96l20-30 30 10 30-20v40z" fill="#6aa04a"/>` + rep(4, i => `<path d="M${46 + i * 20} ${20 + (i % 2) * 10}l6 50" stroke="${WOOD}" stroke-width="3" transform="rotate(${i * 13 - 20} ${50 + i * 20} 60)"/>`) :
      rep(5, i => `<path d="M${46 + i * 17} 18v78" stroke="${WOOD}" stroke-width="5"/>`) + `<path d="M40 40h80M40 74h80" stroke="${DWOOD}" stroke-width="5"/><rect x="70" y="50" width="20" height="14" fill="${PAPER}"/><text x="80" y="59" font-size="5" text-anchor="middle" fill="${INK}" ${S}>KEEP OUT</text>`),
  you: s => {
    const f = FORM[s.f.form] ? s.f.form : '';
    return `<rect width="160" height="110" fill="${f ? FORM[f][0] + '30' : '#3a3044'}"/>` + rep(14, i => `<circle cx="${(i * 37) % 156 + 2}" cy="${(i * 19) % 100 + 4}" r="1" fill="#fff" opacity=".3"/>`) +
      (f === 'ember' ? drake(76, 64, EMBER, '#ffb040', 1.4) + `<path d="M42 44q-14-2-24 4q12 2 24 2" fill="#ffd060"/>` :
        f === 'granite' ? drake(80, 60, GRANITE, '#5a5a60', 1.7) + rep(6, i => `<path d="M${50 + i * 12} 96l3-5 3 5z" fill="#5a5a60"/>`) :
        f === 'gale' ? drake(80, 64, GALE, '#e8f8ff', 1.2, 1) + rep(4, i => `<path d="M${10 + i * 6} ${30 + i * 14}q10-4 20 0" stroke="#fff" stroke-width="1" fill="none" opacity=".6"/>`) :
        kid(80, 48)) +
      `<text x="80" y="104" font-size="6" text-anchor="middle" fill="#fff" ${D}>${f ? f + ' shape' : 'a boy, mostly'}</text>`;
  },
  moss: () => `<rect width="160" height="110" fill="#1e2a22"/>` + rep(20, i => `<circle cx="${(i * 37) % 156 + 2}" cy="${(i * 23) % 104 + 3}" r="${.6 + (i % 3) * .4}" fill="${SPRITE}" opacity=".5"/>`) + fairy(80, 52, 3.2) +
    `<text x="80" y="102" font-size="6" text-anchor="middle" fill="${SPRITE}" ${S} font-style="italic">small, green, and very rude</text>`,
  ember: () => `<rect width="160" height="110" fill="#2a1a14"/>` + stone(80, 52, EMBER, '#ffb040') + `<text x="80" y="96" font-size="7" text-anchor="middle" fill="#ffb040" ${D}>ember stone</text>`,
  gale: () => `<rect width="160" height="110" fill="#1a2a3a"/>` + stone(80, 52, GALE, '#e8f8ff') + `<text x="80" y="96" font-size="7" text-anchor="middle" fill="#e8f8ff" ${D}>gale stone</text>`,
  granite: () => `<rect width="160" height="110" fill="#26262a"/>` + stone(80, 52, GRANITE, '#c8c8d0') + `<text x="80" y="96" font-size="7" text-anchor="middle" fill="#c8c8d0" ${D}>granite stone</text>`,
  pond: s => woods() + `<ellipse cx="80" cy="88" rx="70" ry="16" fill="${WATER}"/><ellipse cx="80" cy="88" rx="60" ry="11" fill="#4a8ab0"/>` +
    (s.f.gill ? rep(3, i => `<ellipse cx="80" cy="88" rx="${8 + i * 8}" ry="${2 + i * 2}" fill="none" stroke="#fff" stroke-width=".6" opacity="${.6 - i * .15}"/>`) :
      `<path d="M52 86q28-14 56 0q-28 6-56 0z" fill="#5a6a4a"/><path d="M98 84l14-6v10z" fill="#5a6a4a"/><circle cx="62" cy="84" r="1.8" fill="#ffe040"/><path d="M70 82q6-3 12 0q6-3 12 0" stroke="#3a4a2a" fill="none"/>`) +
    `<path d="M126 78l-4-24 3 24M136 80l2-22 1 22" stroke="#4a7a3a" stroke-width="1.6"/><ellipse cx="124" cy="52" rx="2" ry="5" fill="#7a5030"/>`,
  hut: s => woods() + `<rect x="44" y="50" width="72" height="40" fill="${WOOD}"/><path d="M36 52l44-28 44 28z" fill="#7a6a4a"/><rect x="72" y="64" width="16" height="26" fill="${DWOOD}"/>` +
    rep(4, i => `<path d="M44 ${56 + i * 9}h72" stroke="${DWOOD}" stroke-width=".8"/>`) + `<rect x="92" y="60" width="16" height="12" fill="#2a2a2e"/>` +
    (s.f.hut ? rep(8, i => `<path d="M${40 + i * 11} 92l3-6 3 6" stroke="#3a3a3a" stroke-width="1.4" fill="none"/>`) :
      rep(14, i => `<path d="M${38 + i * 6} 92q${(i % 2) * 8 - 4}-${18 + (i % 4) * 5} ${(i % 3) * 6 - 3}-${28 + (i % 3) * 6}" stroke="#4a3a2a" stroke-width="1.6" fill="none"/>`) + rep(10, i => `<circle cx="${42 + i * 8}" cy="${66 + (i % 3) * 8}" r="1.6" fill="#a83a3a"/>`)) +
    `<text x="80" y="20" font-size="5.6" text-anchor="middle" fill="${INK}" ${S}>GONE FISHING · B.</text>`,
  queen: s => `<rect width="160" height="110" fill="#1e3a2a"/><path d="M50 110V60q-30-6-40-30q30 10 44 22q-6-30 26-50q32 20 26 50q14-12 44-22q-10 24-40 30v50z" fill="#5a3a22"/>` +
    `<ellipse cx="80" cy="30" rx="70" ry="26" fill="${LEAF}" opacity=".85"/>` + rep(16, i => `<circle cx="${20 + (i * 29) % 120}" cy="${10 + (i * 13) % 40}" r="1.4" fill="${s.f.lantern ? '#fff8a0' : SPRITE}" opacity="${s.f.lantern ? .95 : .4}"/>`) +
    `<ellipse cx="80" cy="72" rx="14" ry="18" fill="#2a1a10"/>` + fairy(80, 70, 1.6) + `<path d="M74 58l2-5 2 3 2-4 2 4 2-3 2 5z" fill="#ffe060"/>` +
    (s.f.lantern ? `<circle cx="80" cy="90" r="5" fill="#fff8a0"/><circle cx="80" cy="90" r="12" fill="#fff8a0" opacity=".25"/>` : ''),
  gorge: s => `<rect width="160" height="110" fill="${SKY}"/><path d="M0 40h52v70H0zM108 46h52v64h-52z" fill="#7a6a5a"/><path d="M52 40l6 70h44l6-64" fill="#2a2a34"/>` +
    rep(6, i => `<path d="M${60 + i * 7} ${60 + i * 6}c4-2 4 2 8 0" stroke="#fff" stroke-width=".8" fill="none" opacity=".4"/>`) + `<path d="M0 40h52M108 46h52" stroke="${LEAF}" stroke-width="4"/>` +
    `<path d="M124 46V24l10-4 10 4v22z" fill="#8a7a6a"/><path d="M126 30h16" stroke="#5a4a3a"/>` + `<text x="134" y="16" font-size="5" text-anchor="middle" fill="${INK}" ${D}>shrine</text>` +
    (s.f.across ? `<path d="M30 36q50-40 100 0" stroke="#fff" stroke-width="1" stroke-dasharray="3 3" fill="none"/>` : ''),
  rod: () => `<rect width="160" height="110" fill="#2a3a2a"/><path d="M20 96L140 14" stroke="${WOOD}" stroke-width="3" stroke-linecap="round"/><circle cx="44" cy="80" r="7" fill="#5a5a60"/><circle cx="44" cy="80" r="3" fill="#8a8a90"/>` +
    `<path d="M140 14q8 30-4 60" stroke="#e8e0d0" stroke-width=".6" fill="none"/><path d="M136 74q3 4 0 6" stroke="#8a8a90" stroke-width="1.2" fill="none"/>`,
  note: () => `<rect width="160" height="110" fill="${PAPER}"/><rect x="5" y="5" width="150" height="100" fill="none" stroke="${WOOD}"/>` +
    lines(['Gone fishing for good.', 'If you want Old Gill, do it my way,', 'and the way is on the back.', 'He took my best lantern, too.'], 14, 26, 12, 7.4, INK, 'font-style="italic"') +
    `<text x="140" y="92" font-size="9" text-anchor="end" fill="${INK}" ${S} font-style="italic">— Bertil</text><text x="150" y="102" font-size="5" text-anchor="end" fill="${WOOD}" ${S}>(over)</text>`,
  noteBack: () => `<rect width="160" height="110" fill="${PAPER}"/>` +
    [['worm', 1], ['bread', 0], ['far', 2], ['near', 0], ['run', 4], ['strike', 3], ['reel', 5]].map(([k, n], i) => {
      const x = 14 + (i % 4) * 38, y = 14 + Math.floor(i / 4) * 46;
      const pic = k === 'worm' ? `<path d="M${x} ${y + 20}q4-8 8 0t8 0t8 0" stroke="#c86a6a" stroke-width="3" fill="none" stroke-linecap="round"/>` :
        k === 'bread' ? `<rect x="${x + 2}" y="${y + 12}" width="20" height="12" rx="5" fill="#d8a860"/>` :
        k === 'far' ? `<path d="M${x} ${y + 26}q12-28 26-4" stroke="${INK}" stroke-width="1.2" fill="none" stroke-dasharray="2 1.5"/><circle cx="${x + 26}" cy="${y + 22}" r="2" fill="${EMBER}"/>` :
        k === 'near' ? `<path d="M${x} ${y + 26}q4-10 8 0" stroke="${INK}" stroke-width="1.2" fill="none" stroke-dasharray="2 1.5"/><circle cx="${x + 8}" cy="${y + 26}" r="2" fill="${EMBER}"/>` :
        k === 'strike' ? `<path d="M${x + 4} ${y + 26}l10-18" stroke="${WOOD}" stroke-width="2.4"/><text x="${x + 22}" y="${y + 22}" font-size="14" fill="${EMBER}" ${D}>!</text>` :
        k === 'run' ? `<path d="M${x} ${y + 18}q8-6 14 0q-6 6-14 0z" fill="#5a6a4a"/><path d="M${x + 14} ${y + 18}l6-4v8z" fill="#5a6a4a"/><path d="M${x + 20} ${y + 18}h8m-3-3l3 3-3 3" stroke="${INK}"/>` :
        `<circle cx="${x + 12}" cy="${y + 18}" r="8" fill="none" stroke="${INK}" stroke-width="1.4"/><path d="M${x + 12} ${y + 18}l5-5" stroke="${INK}" stroke-width="1.4"/><path d="M${x + 20} ${y + 10}a8 8 0 0 1 0 16" stroke="${EMBER}" stroke-width="1" fill="none"/>`;
      return `<rect x="${x - 4}" y="${y}" width="34" height="34" fill="#fff8e8" stroke="#c8b890"/>` + pic +
        (n ? rep(n, j => `<path d="M${x + 13 - (n - 1) * 3.5 + j * 7 - 2} ${y + 40}l2-3 2 3-2 3z" fill="${INK}"/>`) : `<path d="M${x - 4} ${y}l34 34M${x + 30} ${y}l-34 34" stroke="${EMBER}" stroke-width="1.6"/>`);
    }).join('') + `<text x="134" y="96" font-size="6" text-anchor="middle" fill="${INK}" ${S} font-style="italic">count the</text><text x="134" y="103" font-size="6" text-anchor="middle" fill="${INK}" ${S} font-style="italic">pebbles</text>`,
  lantern: () => `<rect width="160" height="110" fill="#1e2a22"/><circle cx="80" cy="56" r="34" fill="#fff8a0" opacity=".18"/><path d="M80 14v10" stroke="#8a7a3a" stroke-width="1.4"/>` +
    `<path d="M66 26h28l6 14-6 34H66l-6-34z" fill="#fff8a0" opacity=".55" stroke="#8a7a3a" stroke-width="1.6"/><path d="M60 40h40" stroke="#8a7a3a"/><circle cx="80" cy="54" r="6" fill="#fffde0"/>` +
    `<text x="80" y="98" font-size="6" text-anchor="middle" fill="${SPRITE}" ${S} font-style="italic">a little slimy</text>`,
  pillar: s => `<rect width="160" height="110" fill="#c8b8a0"/><rect y="88" width="160" height="22" fill="#9a8a78"/><rect x="40" y="10" width="80" height="80" fill="#3a3030"/><path d="M40 10l40-10 40 10" fill="#8a7a6a"/>` +
    (s.f.pillar ? rep(10, i => `<path d="M${20 + i * 13} ${92 + (i % 3) * 4}l6-4 5 3-2 5z" fill="#a89888"/>`) :
      `<g transform="rotate(-22 80 60)"><rect x="18" y="50" width="124" height="22" fill="#b8a890" stroke="#8a7a6a"/>` + rep(6, i => `<path d="M${26 + i * 20} 50v22" stroke="#8a7a6a" stroke-width=".8"/>`) + `</g>`) +
    `<text x="80" y="104" font-size="5.6" text-anchor="middle" fill="#3a3030" ${D}>the shrine of the old line</text>`,
  altar: s => `<rect width="160" height="110" fill="#3a3030"/>` + MURAL.map(([k, n], i) => {
      const x = 28 + i * 52; return `<rect x="${x - 22}" y="8" width="44" height="58" fill="#c8b8a0" stroke="#8a7a6a"/><rect x="${x - 22}" y="8" width="44" height="13" fill="#2a2240"/>` + drake(x, 48, FORM[k][0], FORM[k][1], .75, k === 'gale') + rep(n, j => moon(x - (n - 1) * 5 + j * 10, 14.5));
    }).join('') +
    `<rect x="30" y="76" width="100" height="26" fill="#8a7a6a"/>` + rep(3, i => `<path d="M${54 + i * 26} 82l7 5v8l-7 5-7-5v-8z" fill="${s.done ? FORM[['ember', 'granite', 'gale'][i]][0] : '#5a4a40'}" stroke="#3a3030"/>`),
  cover: () => `<rect width="160" height="110" fill="#2a1e3a"/>` + rep(24, i => `<circle cx="${(i * 37) % 156 + 2}" cy="${(i * 17) % 60 + 3}" r=".8" fill="#fff" opacity=".7"/>`) +
    `<path d="M0 110V70l30-20 26 16 30-30 30 26 44-20v68z" fill="#1a1428"/>` + drake(84, 44, EMBER, '#ffb040', 1.2, 1) +
    `<path d="M0 110V90q40-8 80 0t80 0v20z" fill="#2a3a2a"/>` + fairy(122, 30, 1),
  dawn: () => `<rect width="160" height="110" fill="#f8c890"/><rect width="160" height="50" fill="#a8c8e8"/><circle cx="130" cy="56" r="14" fill="#fff0c0"/>` +
    `<path d="M0 70l30-12 30 8 40-18 30 12 30-6v56H0z" fill="#6a8a5a"/><path d="M0 84q40-10 80 0t80 0v26H0z" fill="#4a7a3a"/>` + drake(64, 36, '#c84a8a', '#ffd0f0', 1.3, 1) + fairy(92, 26, .8) +
    `<path d="M10 100l8-12 8 12M22 100l8-14 8 14" fill="#3a5a2a"/>`
};

/* Moss, in your ear: a nudge toward the next thing to do */
const nudge = (f, g) => !f.stone ? 'Moss: “The foreman took your stone and put it in his pocket. He’s asleep. I’m small. You see where I’m going.”' :
  !f.form ? 'Moss: “It’s YOUR stone. Your family’s blood is in it. Hold it close and see what you turn into.”' :
  !f.free ? 'Moss: “Ember shape breathes fire. That padlock is only iron.”' :
  !f.out ? 'Moss: “The turntable sends the cart down one line or the other. Point the arrow up the main line, toward the gate, and ride.”' :
  !f.hut ? 'Moss: “The queen says Old Gill swallowed our lantern. Bertil the fisherman could catch him, but his hut’s all over briars. Burn them!”' :
  !g.has(13) ? 'Moss: “Search Bertil’s hut. He must have left his rod.”' :
  !f.gill ? 'Moss: “Bertil drew how to catch Old Gill on the back of his note. Count the pebbles.”' :
  !f.lantern ? 'Moss: “Give the queen her lantern back!”' :
  !f.across ? 'Moss: “The shrine is across the gorge. You can’t jump it. You could fly it.”' :
  !f.pillar ? 'Moss: “A pillar fell across the door. Something heavy could shove it.”' :
  'Moss: “The mural shows the three shapes. The moons say which comes first.”';
const nm = c => /^(Moss|Harlan|Old|Queen|You)/.test(c.t) ? (c.t === 'You' ? 'yourself' : c.t) : 'the ' + c.t.replace(/^./, x => x.toLowerCase());
const shape = (g, k, t) => { if (g.f.form === k) return g.say('You are already in ' + k + ' shape.'); g.sfx('shift'); g.f.form = k; g.say(t); };

/* ---------- story-only sounds ---------- */
SFX.shift = () => { [262, 330, 392, 523].forEach((f, i) => tone(f, i * .06, .5, 'triangle', .05)); noise(0, .5, .06, 1200, .6, 'bandpass', 3000); };
SFX.fire = () => { noise(0, .8, .3, 900, .6, 'lowpass', 300); tone(120, 0, .8, 'sawtooth', .03, 60); };
SFX.smash = () => { noise(0, .6, .5, 300, .7, 'lowpass', 80); tone(55, 0, .7, 'sawtooth', .08, 30); };
SFX.gust = () => noise(0, 1.2, .2, 600, .5, 'bandpass', 2400);
SFX.splash = () => { noise(0, .5, .3, 1200, .6, 'bandpass', 500); for (let i = 0; i < 8; i++) tone(500 + Math.random() * 700, .1 + i * .05, .06, 'sine', .04, 1400); };
SFX.sprite = () => [1568, 2093, 2637, 3136].forEach((f, i) => tone(f, i * .05, .3, 'sine', .03));
SFX.cart = () => { for (let i = 0; i < 8; i++) noise(i * .12, .05, .2, 800, 3); tone(90, 0, 1, 'sawtooth', .03, 70); };

CardEscape.run({
  id: 'last-whelp',
  title: 'The Last Whelp',
  tagline: 'A dragon-blood adventure played with cards',
  logo: '<svg viewBox="0 0 64 56" aria-hidden="true"><path d="M32 6l14 10v20l-14 10-14-10V16z" fill="#e0502a" stroke="#ffb040" stroke-width="2"/><path d="M32 6v40M18 16l28 20M46 16L18 36" stroke="#ffffff60" stroke-width="1.2"/></svg>',
  mistakeWord: 'bruises',
  mistakeNoun: 'earned',
  ratingName: 'scales',
  kinds: { you: 'You', sprite: 'Sprite' },
  par: { mistakes: 3, hints: 4, minutes: 25 },
  noEffect: (a, b) => b.t === 'Moss' ? `Moss looks at ${nm(a)}. “And what am I supposed to do with that?”` : `You try ${nm(a)} with ${nm(b)}. Nothing happens. Moss sighs loudly.`,

  ambienceVolume: 1.4,
  ambience: s => s.done ? [
    { id: 'sky', type: 'noise', color: 'pink', filter: 'bandpass', freq: 900, gain: .04, swell: { rate: .1, depth: .5 } },
    { id: 'song', type: 'drone', notes: [262, 330, 392], wave: 'triangle', freq: 1200, gain: .006, swell: { rate: .1, depth: .4 } }
  ] : [
    s.sc === 'A' && { id: 'mine', type: 'noise', color: 'brown', freq: 200, gain: .06 },
    s.sc === 'A' && { id: 'drips', type: 'events', every: [1, 3], play: tone => tone(1200 + Math.random() * 600, 0, .12, 'sine', .015, 700) },
    s.sc === 'A' && { id: 'snore', type: 'events', every: [4, 7], play: (tone, noise) => { noise(0, 1.2, .03, 300, 1, 'lowpass'); } },
    s.sc === 'B' && { id: 'leaves', type: 'noise', color: 'pink', filter: 'bandpass', freq: 1400, q: .6, gain: .03, swell: { rate: .15, depth: .5 } },
    s.sc === 'B' && { id: 'birds', type: 'events', every: [1.2, 3.5], play: tone => { const b = 2000 + Math.random() * 1200; [0, .1].forEach(t => tone(b, t, .08, 'sine', .01, b * 1.2)); } },
    s.sc === 'B' && { id: 'sprites', type: 'events', every: [3, 6], play: tone => [0, .06, .12].forEach((t, i) => tone(2400 + i * 400, t, .3, 'sine', .006)) },
    s.sc === 'C' && { id: 'wind', type: 'noise', color: 'pink', filter: 'bandpass', freq: 500, gain: .06, sweep: { rate: .07, depth: .5 } },
    s.sc === 'C' && { id: 'choir', type: 'drone', notes: [130.8, 196, 261.6], wave: 'sine', gain: .012, swell: { rate: .05, depth: .4 } }
  ],

  start: { scene: 'A', dealt: [2, 3, 4, 5, 6, 7], hand: [6, 7], say: 'You wake in a cage on an ore cart, deep in the Gravel Hollow mine. Your blood-stone is gone. Something small and green is tugging at your ear. “Psst,” it says. “Wake up, lizard boy.”' },

  scenes: {
    A: { name: 'The mine', cards: [2, 3, 4, 5], desc: 'The bottom of the Gravel Hollow mine: your cage, a dozing foreman, a rail turntable, and the gate out.' },
    B: { name: 'Sprite Hollow', cards: [9, 10, 11, 12], desc: 'A green hollow in the woods: Old Gill’s pond, a fisherman’s hut, the sprite queen’s tree, and a gorge.', open: s => s.f.out,
      chapter: { kicker: 'Part two', title: 'Sprite Hollow', text: 'The cart bursts through the gate in a shower of planks and rolls to a stop in the morning sun. Moss whoops. Behind you, men are shouting. Ahead, the woods are full of tiny lights, and Moss says they are all her cousins.', art: A.queen } },
    C: { name: 'The shrine', cards: [18, 19], desc: 'Across the gorge: the old shrine of your family’s line.', open: s => s.f.across,
      chapter: { kicker: 'Part three', title: 'The shrine', text: 'You land hard on the far side of the gorge, and turn back into a boy, dizzy and laughing. Up the slope, half buried in grass, is a shrine built for something with wings. On the door is a shape you have seen in the mirror.', art: A.altar } }
  },

  cards: {
    2: { k: 'loc', t: 'Ore cart', art: A.cart, d: s => s.f.free ? 'The ore cart, its cage door hanging open on a melted lock. It is still on the rails.' : 'An ore cart with an iron cage bolted on, and you inside it. The padlock is the size of your fist.', chip: s => s.f.free ? ['ok', 'Open'] : ['', 'Locked'] },
    3: { k: 'loc', t: 'Harlan', art: A.harlan, d: s => s.f.stone ? 'Harlan, the foreman, snoring by the fire, one pocket lighter.' : 'Harlan, the mine foreman, asleep by the fire. He thinks you are a lizard he can sell. Your blood-stone glows through his coat pocket.', chip: s => s.f.stone && ['ok', 'Robbed'] },
    4: { k: 'loc', t: 'Turntable', art: A.turntable, d: s => s.f.tt === 1 ? 'The turntable, its arrow pointing up the main line toward the gate.' : 'A rail turntable in front of the cart. It decides which line the cart runs down. The painted arrow shows the way.', turn: true, onTurn: (q, g) => { g.f.tt = q; g.say(q === 1 ? 'The turntable clunks into place: the arrow points straight up the main line, at the gate.' : 'The turntable grinds round. The arrow points at rock.'); }, chip: s => s.f.tt === 1 && ['ok', 'Set'] },
    5: { k: 'loc', t: 'Mine gate', art: A.gate, d: s => s.f.out ? 'What is left of the mine gate.' : 'A plank gate across the mine mouth, with daylight between the planks. KEEP OUT, it says, from this side too.', chip: s => s.f.out && ['ok', 'Smashed'] },
    6: { k: 'you', t: 'You', art: A.you, d: s => FORM[s.f.form] ? `You, in ${s.f.form} shape. Use yourself on a card to do what this shape does.` : 'You: a boy with gold eyes and two little horns, the last of a very old family. Hold a blood-stone close and you change.' },
    7: { k: 'sprite', t: 'Moss', art: A.moss, d: 'Moss, a cave sprite the size of your hand. She has decided you are hers now.' },
    8: { k: 'item', t: 'Ember stone', art: A.ember, d: 'Your family’s blood-stone, warm as a coal. Hold it close and you take ember shape: a little dragon that breathes fire.' },
    9: { k: 'loc', t: 'Old Gill’s pond', art: A.pond, d: s => s.f.gill ? 'The pond, calm. Old Gill sulks on the bottom, a good deal lighter.' : 'A deep green pond. Something enormous and whiskery cruises just under the surface. That is Old Gill, the oldest fish in the hollow.', chip: s => s.f.gill && ['ok', 'Caught'] },
    10: { k: 'loc', t: 'Fisherman’s hut', art: A.hut, d: s => s.f.hut ? 'Bertil’s hut, the briars burned away. The door hangs open.' : 'A fisherman’s hut, wrapped tight in thorny briars. A sign says GONE FISHING.', chip: s => s.f.hut && ['ok', 'Cleared'] },
    11: { k: 'loc', t: 'Queen Thistle', art: A.queen, d: s => s.f.lantern ? 'The sprite queen’s tree, lit from inside again, buzzing with sprites.' : 'A huge old tree full of sprites, and in a hollow in its trunk, their queen, Thistle, in a crown of buttercup. The tree is dark: their lantern is gone.', chip: s => s.f.lantern && ['ok', 'Lit'] },
    12: { k: 'loc', t: 'River gorge', art: A.gorge, d: s => s.f.across ? 'The gorge, crossed.' : 'A deep gorge with a river at the bottom. On the far side, half hidden in grass, an old stone shrine.', chip: s => s.f.across && ['ok', 'Crossed'] },
    13: { k: 'item', t: 'Fishing rod', art: A.rod, d: 'Bertil’s best rod, line and hook still on it.' },
    14: { k: 'clue', t: 'Bertil’s note', art: A.note, d: 'A note pinned inside the hut door.', back: { art: A.noteBack, d: 'Bertil’s method, in pictures. Some have pebbles under them, some are crossed out.' } },
    15: { k: 'item', t: 'Gale stone', art: A.gale, d: 'A blood-stone, cool and light. Hold it close and you take gale shape: a dragon with wings.' },
    16: { k: 'item', t: 'Sprite lantern', art: A.lantern, d: 'A little glowing lantern, a bit slimy from the inside of a fish.' },
    17: { k: 'item', t: 'Granite stone', art: A.granite, d: 'A blood-stone, heavy as an anvil. Hold it close and you take granite shape: a dragon built like a wall.' },
    18: { k: 'loc', t: 'Fallen pillar', art: A.pillar, d: s => s.f.pillar ? 'The doorway, clear. The pillar is gravel.' : 'The shrine door, blocked by a fallen stone pillar wider than a cart.', chip: s => s.f.pillar && ['ok', 'Cleared'] },
    19: { k: 'loc', t: 'Shrine altar', art: A.altar, d: s => s.done ? 'The altar, its three sockets glowing.' : 'An altar with three six-sided sockets, under a mural of a dragon in three shapes, each with moons painted above it.', chip: s => s.done && ['ok', 'Awake'] }
  },

  panels: {
    2: s => !s.f.free && { type: 'button', label: 'Rattle the bars', run: g => { g.sfx('nope'); g.say('Harlan snorts in his sleep. “Quiet, lizard. Fetch a good price in the city, you will.” The padlock does not move.'); } },
    5: s => s.sc === 'A' && (s.f.out ? { type: 'goto', label: 'Go out to the hollow', scene: 'B' } : { type: 'button', label: 'Ride the cart out', run: g => {
      if (!g.f.free) { g.sfx('nope'); return g.say('You are in a cage. The cart is not going anywhere you want.'); }
      if (g.f.tt !== 1) return g.miss('You push off. The cart rattles across the turntable, swings down a side line and slams into the spoil heap. You climb out of the gravel, bruised, and shove it back by hand.');
      g.sfx('cart'); g.f.out = 1; g.scene('B'); g.deal([9, 10, 11, 12], false); g.say('The cart takes the main line, faster and faster, and bursts through the gate into daylight.'); } }),
    7: s => !s.done && { type: 'button', label: 'Ask Moss', run: g => { g.sfx('sprite'); g.say(nudge(g.f, g)); } },
    9: s => !s.f.gill && (!s.f.rod ? { type: 'button', label: 'Look into the pond', run: g => { g.sfx('splash'); g.say('Old Gill rolls past, as long as a boat. In his open mouth, for a moment, a little light glows. Then he is gone into the deep.'); } } :
      { type: 'sequence', prompt: 'Catch Old Gill, Bertil’s way.', options: [{ id: 'bread', label: 'Bait with bread', sfx: 'click' }, { id: 'worm', label: 'Bait with a worm', sfx: 'click' }, { id: 'near', label: 'Cast near', sfx: 'click' }, { id: 'far', label: 'Cast far', sfx: 'click' }, { id: 'strike', label: 'Strike!', sfx: 'click' }, { id: 'run', label: 'Let him run', sfx: 'click' }, { id: 'reel', label: 'Reel him in', sfx: 'click' }], answer: ['worm', 'far', 'strike', 'run', 'reel'],
        fail: 'Old Gill takes the bait, the rod and very nearly you. You land on your bottom in the shallows, wet to the horns. He swims away, smug, and you have to wade in for the rod.',
        ok: g => { g.sfx('splash'); g.f.gill = 1; g.deal([15, 16]); g.say('Worm, far, strike, let him run, and reel. Old Gill comes up out of the pond like a boat being launched, coughs twice, and spits out two things: a glowing lantern, and a cool blue stone. Then he slides back under, offended.'); } }),
    10: s => s.f.hut && !s.f.rod && { type: 'button', label: 'Search the hut', run: g => { g.sfx('door'); g.f.rod = 1; g.deal([13, 14]); g.say('Nets, floats, a smell of old fish. By the door, Bertil’s best rod, and a note pinned at eye height.'); } },
    11: s => !s.f.lantern && { type: 'button', label: 'Bow to the queen', run: g => { g.sfx('sprite'); g.say('Queen Thistle looks you up and down. “A whelp. I thought your line was gone. We have troubles of our own: Old Gill swallowed our lantern, and only Bertil ever caught him. Bring it back, and I will give you something that was your grandmother’s.”'); } },
    12: s => s.sc === 'B' && (s.f.across ? { type: 'goto', label: 'Cross to the shrine', scene: 'C' } : { type: 'button', label: 'Jump the gorge', run: g => g.miss('You take a run at it, think better of it at the last second, and slide down the near bank in a heap of gravel. Moss covers her eyes.') }),
    19: s => !s.done && (!s.f.pillar ? { type: 'button', label: 'Reach the altar', run: g => { g.sfx('nope'); g.say('The altar is inside, behind the fallen pillar.'); } } :
      { type: 'sequence', prompt: 'Set the three blood-stones in the altar, one at a time.', options: [{ id: 'ember', label: 'Set the ember stone', sfx: 'shift' }, { id: 'granite', label: 'Set the granite stone', sfx: 'shift' }, { id: 'gale', label: 'Set the gale stone', sfx: 'shift' }], answer: ['ember', 'granite', 'gale'],
        fail: 'The stones flicker and go dark, and pop out of their sockets into your hands, hot. Wrong order.',
        ok: g => { g.win(); } })
  },

  uses: {
    '7>3': g => { if (g.f.stone) return g.say('Moss pats Harlan’s pockets. Empty now, except for a sandwich.'); g.sfx('sprite'); g.f.stone = 1; g.deal([8]); g.say('Moss zips across the cave, slips into Harlan’s coat pocket, and comes out dragging a stone bigger than her head. Harlan snores on. She drops it in your lap. “Yours, I believe.”'); },
    '7>2': g => g.say('Moss tugs at the padlock with both arms. “It’s bigger than me. Do something about it.”'),
    '8>6': g => shape(g, 'ember', 'You hold the ember stone to your chest. Heat floods through you, your hands go red and scaled, and you are a small, fierce dragon with smoke in your nose.'),
    '15>6': g => shape(g, 'gale', 'You hold the gale stone close. You go light, light as a leaf, and wings open on your back, wide as a door.'),
    '17>6': g => shape(g, 'granite', 'You hold the granite stone close, and you grow, and grow heavy, until the ground creaks under you: a grey dragon like a wall.'),
    '6>2': g => {
      if (g.f.free) return g.say('The cage is open.');
      if (g.f.form !== 'ember') { g.sfx('nope'); return g.say('You push at the bars. They are iron, and you are a boy.'); }
      g.sfx('fire'); g.f.free = 1; g.say('You breathe on the padlock. It glows red, then white, then drips onto the cart floor. The cage door swings open.'); },
    '6>3': g => g.miss(g.f.form ? 'You loom over Harlan. He opens one eye, screams, and throws his sandwich at you. It is surprisingly hard. You retreat.' : 'You tiptoe over to Harlan. He grunts and rolls over, and his boot catches you in the shin.'),
    '6>10': g => {
      if (g.f.hut) return g.say('The briars are ash already.');
      if (g.f.form !== 'ember') { g.sfx('nope'); return g.say('You try to pull the briars away. They pull back. Your hands are full of thorns.'); }
      g.sfx('fire'); g.f.hut = 1; g.say('You breathe a careful line of fire along the briars. They crackle and blacken and fall away, and the hut door is free.'); },
    '6>12': g => {
      if (g.f.across) return g.say('You have crossed already.');
      if (g.f.form === 'granite') return g.miss('You stand at the edge, heavy as a house. The edge crumbles under your front feet. You back away, very, very carefully.');
      if (g.f.form !== 'gale') { g.sfx('nope'); return g.say('You look down. It is a long way. You would need wings.'); }
      g.sfx('gust'); g.f.across = 1; g.f.form = ''; g.scene('C'); g.deal([18, 19], false); g.say('You leap, and the wind catches your wings, and for one long breath you are flying.'); },
    '6>18': g => {
      if (g.f.pillar) return g.say('The door is clear.');
      if (g.f.form !== 'granite') { g.sfx('nope'); return g.say(g.f.form === 'ember' ? 'You breathe fire on the pillar. It is stone. It gets warm.' : 'You put your shoulder to the pillar. It does not notice.'); }
      g.sfx('smash'); g.f.pillar = 1; g.say('You lower your granite head and walk into the pillar. It cracks, then breaks, then is gravel. The shrine door stands open.'); },
    '16>11': g => { if (g.f.lantern) return g.say('The queen has her lantern.'); g.sfx('sprite'); g.f.lantern = 1; g.drop(16); g.deal([17]); g.say('Light pours back into the tree and a thousand sprites cheer. Queen Thistle gives you a grey stone, heavy as a sleeping cat. “Your grandmother left it with us. She said a whelp would come. The shrine is across the gorge.”'); },
    '13>9': g => g.say('Bertil’s rod in hand. Tap the pond to fish.'),
    '6>4': g => g.say('Turn the turntable by looking at it closely and rotating the card.'),
    '6>9': g => g.miss('You wade in after Old Gill. He wades out after you. You lose.')
  },

  hints: {
    3: ['Your stone is in Harlan’s pocket. Send Moss: use Moss on Harlan.'],
    8: ['Use the ember stone on yourself (the card called You).'],
    2: ['In ember shape, use yourself on the ore cart to melt the padlock.'],
    4: ['Open the turntable and rotate it until the painted arrow points up the main line, toward the top of the card.', 'One quarter turn.'],
    5: ['With the cage open and the turntable set, ride the cart at the gate.'],
    10: ['The hut is wrapped in briars. Take ember shape and use yourself on the hut. Then search it.'],
    9: ['Turn Bertil’s note over. Each picture with pebbles is a step; the pebbles count the order. Crossed out pictures are not used.', 'Worm, cast far, strike, let him run, reel in.'],
    11: ['Give Queen Thistle her lantern.'],
    12: ['Use the gale stone on yourself to grow wings, then use yourself on the gorge.'],
    18: ['Use the granite stone on yourself, then use yourself on the pillar.'],
    19: ['Count the moons over each painting on the mural. One moon first.', 'Ember, granite, gale.']
  },
  solved: { 3: s => s.f.stone, 8: s => s.f.free || !!s.f.form, 2: s => s.f.free, 4: s => s.f.tt === 1, 5: s => s.f.out, 10: s => s.f.rod, 9: s => s.f.gill, 11: s => s.f.lantern, 12: s => s.f.across, 18: s => s.f.pillar, 19: s => s.done },

  intro: {
    art: A.cover,
    title: 'The Last Whelp',
    text: 'Long ago, dragons lived in these hills, and then people decided they would rather they did not. You are what is left: a boy with gold eyes and two little horns, and a blood-stone that lets you wake the old shapes in you. The miners of Gravel Hollow caught you sleeping in a seam of ore and think you are a lizard they can sell. They are about to find out what you are.',
    how: [
      ['M3 5h9v14H3zM12 9l6-3 3 12-6 3z', 'Tap a card to look closer. Some cards can be turned over or rotated.'],
      ['M4 12h12M12 6l6 6-6 6', 'Drag a card from your hand onto another card to use them together. Use a blood-stone on yourself to change shape, then use yourself on things.'],
      ['M12 3a5 5 0 0 1 5 5c0 4-5 5-5 9 0-4-5-5-5-9a5 5 0 0 1 5-5z', 'Wrong moves count as bruises. Each hint adds one to your count.']
    ],
    button: 'Wake up'
  },
  end: {
    no: 20, title: 'All three shapes', art: A.dawn,
    text: 'Ember, granite, gale. The three stones blaze up together and the light goes into you, all of it, and you are not a little dragon any more. You are your grandmother’s size, with wings that blot out the sun, and every colour at once. Moss rides on your head, shrieking with joy. Down in Gravel Hollow, Harlan looks up from his breakfast, sees what is flying over the mine, and drops his sandwich for good.'
  }
});
