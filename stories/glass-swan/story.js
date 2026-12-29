/*
  The Glass Swan: a museum heist in reverse, for the Card Escape engine.
  The swan on show at the Halloran Museum is a fake. The director swapped it for the real one in 1962 and hid the
  original somewhere in the building. You break in at night, with the museum cat for company, not to steal the swan
  but to put the real one back. Everything here is original.
*/
const { rep } = CardEscape.h;
const { tone, noise, SFX } = CardEscape.audio;

const WALL = '#2a3246', DWALL = '#1e2434', MARBLE = '#d8d2c6', GOLD = '#c9a24a', INK = '#1e1a16', CREAM = '#f2ead8', GLASS = '#cfe6f2';
const WOOD = '#5a3a22', GREEN = '#2e4a3a', SKIN = '#ecc8a4', SKIN3 = '#7a4e30', GINGER = '#d8823a', BRICK = '#6a3a2e';
const D = 'font-family="Playfair Display, Georgia, serif"';
const S = 'font-family="Source Sans 3, Arial, sans-serif"';
const H = 'font-family="Caveat, cursive"';

/* ---------- drawing helpers ---------- */
const hall = () => `<rect width="160" height="110" fill="${WALL}"/>` + rep(2, i => `<path d="M${30 + i * 90} 0l-14 88h28z" fill="#b8c8e8" opacity=".07"/>`) +
  rep(4, i => `<rect x="${4 + i * 50}" y="6" width="9" height="82" fill="#3a4258"/><rect x="${2 + i * 50}" y="4" width="13" height="4" fill="#4a5268"/>`) +
  `<rect y="88" width="160" height="22" fill="${MARBLE}"/>` + rep(10, i => `<path d="M${i * 18 - 4} 110l${8 + i * 2} -22" stroke="#bab4a8" stroke-width=".6"/>`) + `<path d="M0 88h160" stroke="#a8a298" stroke-width="1.4"/>`;
const study = () => `<rect width="160" height="110" fill="${GREEN}"/>` + rep(16, i => `<path d="M${i * 10 + 5} 0v58" stroke="#3a5a48" stroke-width="1.6" stroke-dasharray="2 4"/>`) +
  `<rect y="58" width="160" height="32" fill="${WOOD}"/>` + rep(5, i => `<rect x="${4 + i * 31}" y="62" width="28" height="24" fill="none" stroke="#3a2412" stroke-width="1"/>`) + `<rect y="90" width="160" height="20" fill="#3a2a22"/>`;
const cellar = () => `<rect width="160" height="110" fill="#2a1e1a"/>` + rep(8, r => rep(9, c => `<rect x="${c * 19 - (r % 2) * 9}" y="${r * 11}" width="18" height="10" fill="${BRICK}" opacity="${.35 + ((r * 7 + c * 3) % 5) * .06}"/>`)) +
  `<rect y="90" width="160" height="20" fill="#3a3430"/>`;
const face = (x, y, m = 'smile') => `<circle cx="${x - 3.5}" cy="${y - 1}" r="1.1" fill="${INK}"/><circle cx="${x + 3.5}" cy="${y - 1}" r="1.1" fill="${INK}"/>` +
  (m === 'smile' ? `<path d="M${x - 4} ${y + 4}q4 3 8 0" stroke="${INK}" stroke-width="1" fill="none"/>` : m === 'sleep' ? `<path d="M${x - 5} ${y - 1}q1.5 1.5 3 0M${x + 2} ${y - 1}q1.5 1.5 3 0" stroke="${INK}" stroke-width="1" fill="none"/><ellipse cx="${x}" cy="${y + 5}" rx="2" ry="1.4" fill="${INK}"/>` : `<path d="M${x - 3.5} ${y + 4.5}h7" stroke="${INK}" stroke-width="1"/>`);
const hairS = (x, y, c) => `<path d="M${x - 10} ${y - 1}c0-13 20-13 20 0c-5-6-15-6-20 0z" fill="${c}"/>`;
const who = (x, y, skin, hair, shirt, m) => `<path d="M${x - 17} ${y + 44}c0-36 34-36 34 0z" fill="${shirt}"/><circle cx="${x}" cy="${y}" r="10" fill="${skin}"/>` + hair + face(x, y, m);
/* a glass swan, facing left, scale k; star: the maker's bubble in the left wing */
const swan = (x, y, k = 1, star = false) => `<g transform="translate(${x} ${y}) scale(${k})"><path d="M-14 6c-4-10 6-16 16-12 6 2 12 2 16-4-2 10-6 18-16 20h-12c-2 0-4-2-4-4z" fill="${GLASS}" opacity=".85" stroke="#fff" stroke-width=".8"/>` +
  `<path d="M-8 -2c-6-4-6-16 0-20 4-3 8 0 6 4-1 3-6 2-6 8 0 3 1 6 2 8z" fill="${GLASS}" opacity=".9" stroke="#fff" stroke-width=".8"/><path d="M-2 -18l-6 2 6 1z" fill="#f0c040"/><circle cx="-3" cy="-18" r=".8" fill="${INK}"/>` +
  `<path d="M0 0c4-4 10-4 14 0" stroke="#fff" stroke-width=".8" fill="none" opacity=".7"/>` +
  (star ? `<path d="M5 3l1.2 2.6 2.8.3-2.1 1.9.6 2.8-2.5-1.4-2.5 1.4.6-2.8-2.1-1.9 2.8-.3z" fill="#fff8c0"/><circle cx="5" cy="6" r="5" fill="#fff8c0" opacity=".25"/>` : '') + `</g>`;
const cat = (x, y, k = 1) => `<g transform="translate(${x} ${y}) scale(${k})"><path d="M-12 18c-2-14 2-24 12-24s14 10 12 24z" fill="${GINGER}"/><path d="M12 14c8 0 10 6 4 8" stroke="${GINGER}" stroke-width="3" fill="none" stroke-linecap="round"/>` +
  `<circle cx="0" cy="-10" r="9" fill="${GINGER}"/><path d="M-8 -14l-1-9 6 5zM8 -14l1-9-6 5z" fill="${GINGER}"/><path d="M-7 -15l0-5 3 3zM7 -15l0-5-3 3z" fill="#f0b8a0"/>` +
  `<ellipse cx="-3.4" cy="-11" rx="1.4" ry="2" fill="#2a4a1a"/><ellipse cx="3.4" cy="-11" rx="1.4" ry="2" fill="#2a4a1a"/><path d="M-1 -7.4h2l-1 1.2z" fill="#c06060"/>` +
  `<path d="M-9 -8h-6M-9 -6.4h-6M9 -8h6M9 -6.4h6" stroke="#fff" stroke-width=".4"/>` + rep(3, i => `<path d="M${-8 + i * 6} 0q3 3 6 0" stroke="#b8642a" stroke-width="1.2" fill="none"/>`) + `</g>`;
const lines = (rows, x, y0, dy, size, fill = INK, font = S, extra = '') => rows.map((t, i) => `<text x="${x}" y="${y0 + i * dy}" font-size="${size}" fill="${fill}" ${font} ${extra}>${t}</text>`).join('');

/* the clock face, stopped at 4:35 */
const clockFace = (cx, cy, r) => `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${CREAM}" stroke="${GOLD}" stroke-width="1.6"/>` +
  rep(12, i => { const a = i * Math.PI / 6; return `<path d="M${cx + Math.sin(a) * r * .8} ${cy - Math.cos(a) * r * .8}L${cx + Math.sin(a) * r * .94} ${cy - Math.cos(a) * r * .94}" stroke="${INK}" stroke-width="${i % 3 ? .6 : 1.2}"/>`; }) +
  [['XII', 0], ['III', 3], ['VI', 6], ['IX', 9]].map(([t, h]) => { const a = h * Math.PI / 6; return `<text x="${cx + Math.sin(a) * r * .62}" y="${cy - Math.cos(a) * r * .62 + 1.6}" font-size="${r * .26}" text-anchor="middle" fill="${INK}" ${D}>${t}</text>`; }).join('') +
  `<path d="M${cx} ${cy}L${cx + Math.sin(137.5 * Math.PI / 180) * r * .5} ${cy - Math.cos(137.5 * Math.PI / 180) * r * .5}" stroke="${INK}" stroke-width="1.6" stroke-linecap="round"/>` +
  `<path d="M${cx} ${cy}L${cx + Math.sin(210 * Math.PI / 180) * r * .8} ${cy - Math.cos(210 * Math.PI / 180) * r * .8}" stroke="${INK}" stroke-width="1" stroke-linecap="round"/><circle cx="${cx}" cy="${cy}" r="1.2" fill="${GOLD}"/>`;

/* the portrait's bookshelf: two rows of eight lettered spines */
const SPINES = ['HSATELRM', 'ODBUNICK'];
const SPX = i => 12 + i * 11, SPY = r => 14 + r * 36;
/* the director's stencil: five holes, in order, over B R I S K */
const HOLES = [[1, 2], [0, 6], [1, 5], [0, 1], [1, 7]];
const stencilArt = () => `<path d="M4 4h152v102H4z` + HOLES.map(([r, i]) => `M${SPX(i) + 1.5} ${SPY(r) + 10}v14h8v-14z`).join('') + `" fill="#e6dfcc" fill-rule="evenodd" stroke="#9a8e70" stroke-width="1"/>` +
  HOLES.map(([r, i], n) => `<text x="${SPX(i) + 5.5}" y="${SPY(r) + 29}" font-size="4.6" text-anchor="middle" fill="#a02a2a" ${S} font-weight="700">${n + 1}</text>`).join('') +
  `<text x="128" y="44" font-size="16" text-anchor="middle" fill="#6a5a3a" ${D} font-style="italic">E.F.</text><text x="128" y="56" font-size="4.6" text-anchor="middle" fill="#6a5a3a" ${S}>PRIVATE</text>` +
  `<text x="80" y="98" font-size="5" text-anchor="middle" fill="#6a5a3a" ${S}>FOR THE WING DOOR · READ IN ORDER</text>`;

/* crates in the cellar: [number, origin, year, fragile, kg] */
const CRATES = [[14, 'VENEZIA', 1962, 1, 40], [27, 'VENEZIA', 1962, 0, 85], [31, 'LISBOA', 1962, 0, 12], [46, 'VENEZIA', 1962, 0, 9], [52, 'VENEZIA', 1958, 0, 8], [68, 'OSLO', 1962, 1, 6]];

const A = {
  pell: s => hall() + `<rect x="30" y="64" width="100" height="24" fill="${WOOD}"/><rect x="30" y="64" width="100" height="4" fill="#7a5232"/>` +
    `<path d="M108 64l6-16h12l-2 16" fill="#2a2a2e"/><path d="M110 48h16" stroke="${GOLD}" stroke-width="1.4"/><path d="M104 46l14 10" stroke="#3a3a3e" stroke-width="1.4"/><path d="M98 44h24l-6 10h-12z" fill="#ffe8a0" opacity=".25"/>` +
    `<rect x="40" y="56" width="20" height="9" rx="2" fill="#6a3a2a"/><circle cx="46" cy="60.5" r="2.4" fill="#3a2a22"/><path d="M52 58h6M52 61h6" stroke="#c8a060" stroke-width=".6"/>` +
    who(80, 40, SKIN3, `<path d="M69 36h22v-6q-11-6-22 0z" fill="#1e2a4a"/><rect x="67" y="35" width="26" height="2.4" fill="#141c34"/><rect x="77" y="31" width="6" height="3" fill="${GOLD}"/>`, '#1e2a4a', 'sleep') +
    `<path d="M72 64h16" stroke="#1e2a4a" stroke-width="6" stroke-linecap="round"/>` + (s.f.keys ? cat(104, 72, .5) : `<circle cx="70" cy="74" r="4" fill="none" stroke="${GOLD}" stroke-width="1.4"/><path d="M68 78l-2 6M71 78l1 6M73 77l4 5" stroke="${GOLD}" stroke-width="1.4"/>`) +
    `<text x="96" y="30" font-size="7" fill="${CREAM}" ${D} font-style="italic">z</text><text x="102" y="22" font-size="9" fill="${CREAM}" ${D} font-style="italic">z</text><text x="110" y="13" font-size="11" fill="${CREAM}" ${D} font-style="italic">Z</text>`,
  plinth: s => hall() + `<rect x="54" y="62" width="52" height="26" fill="${MARBLE}" stroke="#a8a298"/><rect x="50" y="58" width="60" height="5" fill="#e8e2d6"/><rect x="64" y="72" width="32" height="8" fill="${GOLD}"/><text x="80" y="77.6" font-size="4.4" text-anchor="middle" fill="${INK}" ${D}>THE GLASS SWAN</text>` +
    swan(80, 44, 1.1, s.done) + `<rect x="54" y="14" width="52" height="44" fill="#cfe6f2" opacity="${s.f.case && !s.done ? .05 : .14}" stroke="#e8f4fa" stroke-width="1"/>` + (s.f.case && !s.done ? `<path d="M54 14l-8-6h52l8 6" fill="#cfe6f2" opacity=".2" stroke="#e8f4fa" stroke-width=".8"/>` : '') +
    `<circle cx="100" cy="66" r="1.8" fill="${s.f.case ? '#3ac46a' : '#e0302a'}"/><rect x="77" y="58.6" width="6" height="3" fill="#3a3a3e"/>`,
  clock: s => hall() + `<path d="M62 22q18-16 36 0v66H62z" fill="#4a2a18" stroke="#2a1608" stroke-width="1.4"/><rect x="58" y="84" width="44" height="6" fill="#3a2010"/>` + clockFace(80, 26, 13) +
    `<rect x="68" y="44" width="24" height="38" rx="2" fill="${s.f.clock ? '#1a0e08' : '#5a3420'}" stroke="${GOLD}" stroke-width=".8"/>` +
    (s.f.clock ? `<path d="M80 44v22" stroke="${GOLD}" stroke-width=".8"/><circle cx="80" cy="70" r="5" fill="${GOLD}"/><path d="M68 44l-8 4v38l8-4z" fill="#5a3420"/>` : `<rect x="74" y="50" width="12" height="26" fill="#2a1a10" opacity=".6"/><path d="M80 50v20" stroke="${GOLD}" stroke-width=".8"/><circle cx="80" cy="72" r="4.4" fill="${GOLD}"/><circle cx="88" cy="64" r="1.6" fill="${GOLD}"/><rect x="87.5" y="64" width="1" height="2.4" fill="${INK}"/>`),
  portrait: s => `<rect width="160" height="110" fill="${WALL}"/><rect x="2" y="2" width="156" height="106" fill="${GOLD}"/><rect x="6" y="6" width="148" height="98" fill="#2e2a22"/>` +
    rep(2, r => `<rect x="10" y="${SPY(r) + 30}" width="92" height="4" fill="#4a3220"/>` + rep(8, i => `<rect x="${SPX(i)}" y="${SPY(r) + (i % 3)}" width="11" height="${30 - (i % 3)}" fill="${['#6a2a2a', '#2a4a5a', '#4a5a2a', '#5a3a5a', '#7a5a2a'][(i + r * 3) % 5]}" stroke="#1a1410" stroke-width=".5"/>` +
      `<text x="${SPX(i) + 5.5}" y="${SPY(r) + 20}" font-size="8" text-anchor="middle" fill="#e8c870" ${D} font-weight="700">${SPINES[r][i]}</text>`)) +
    `<rect x="10" y="84" width="92" height="16" fill="#5a1e1e"/>` + who(128, 46, SKIN, hairS(128, 46, '#8a8a8a'), '#1e1a22', 'flat') + `<path d="M124 58l4 8 4-8z" fill="#f4f0e8"/>` + swan(129, 76, .55) +
    `<rect x="104" y="92" width="48" height="9" fill="${GOLD}"/><text x="128" y="98.4" font-size="4.2" text-anchor="middle" fill="${INK}" ${D}>EDMUND FAIRLIE</text>`,
  wingDoor: s => hall() + `<rect x="48" y="10" width="64" height="78" fill="#3a2414" stroke="${GOLD}" stroke-width="1.4"/>` + (s.f.wing ? `<path d="M48 10l16 6v66l-16 6z" fill="#5a3a22"/><rect x="64" y="16" width="48" height="72" fill="#0e0c0a"/>` :
    `<rect x="54" y="16" width="52" height="30" fill="#4a3020"/><rect x="54" y="52" width="52" height="30" fill="#4a3020"/><rect x="56" y="22" width="48" height="9" fill="${GOLD}"/><text x="80" y="28.2" font-size="4.2" text-anchor="middle" fill="${INK}" ${D}>PRIVATE · DIRECTOR</text>` +
    `<rect x="58" y="58" width="44" height="12" rx="2" fill="#8a7a5a"/>` + rep(5, i => `<rect x="${60.5 + i * 8.4}" y="59.5" width="6.4" height="9" fill="#e8dcc0"/><text x="${63.7 + i * 8.4}" y="66.4" font-size="5.4" text-anchor="middle" fill="${INK}" ${D}>A</text>`) + `<circle cx="102" cy="76" r="2.4" fill="${GOLD}"/>`),
  biscuit: () => `<rect width="160" height="110" fill="${DWALL}"/><path d="M60 0l-20 110h80L100 0z" fill="#b8c8e8" opacity=".07"/><rect y="88" width="160" height="22" fill="${MARBLE}" opacity=".9"/>` + cat(80, 66, 1.6) +
    `<text x="80" y="104" font-size="6" text-anchor="middle" fill="${INK}" ${D} font-style="italic">Biscuit</text>`,
  letter: () => `<rect width="160" height="110" fill="#f4eedc"/><rect x="6" y="6" width="148" height="98" fill="none" stroke="#c8b888" stroke-width=".6"/>` +
    lines(['Dear friend,', 'The swan on the plinth is a fake. Edmund Fairlie,', 'the director, swapped my grandfather’s swan in 1962,', 'and has kept the real one hidden in the museum ever', 'since. You will know it: Grandfather always left one', 'star-shaped bubble in the left wing.', 'Please put it back where everyone can see it.'], 12, 20, 9.4, 5.2) +
    `<text x="148" y="94" font-size="10" text-anchor="end" fill="#2a3a6a" ${H}>Ida Brisk</text><text x="150" y="103" font-size="4.6" text-anchor="end" fill="#8a7a5a" ${S}>(over)</text>`,
  letterBack: () => `<rect width="160" height="110" fill="#f4eedc"/>` + lines(['P.S. Biscuit, the museum cat, knows every corner.', 'Old Pell, the night guard, sleeps from one till three.', 'He keeps all his keys on one ring.', 'Please be gentle with them both.'], 12, 26, 11, 5.6) +
    `<path d="M120 76c4-8 14-8 18 0" stroke="#2a3a6a" stroke-width="1" fill="none"/><circle cx="124" cy="82" r="2" fill="#2a3a6a" opacity=".6"/><circle cx="130" cy="84" r="2" fill="#2a3a6a" opacity=".6"/><circle cx="136" cy="82" r="2" fill="#2a3a6a" opacity=".6"/><ellipse cx="130" cy="92" rx="5" ry="4" fill="#2a3a6a" opacity=".6"/>`,
  keyring: () => `<rect width="160" height="110" fill="#1e2434"/><circle cx="80" cy="30" r="16" fill="none" stroke="${GOLD}" stroke-width="2.4"/>` +
    [[56, 'brass', '#d0a040', 'clock'], [80, 'silver', '#c8ccd4', 'swan'], [104, 'iron', '#6a6e76', 'mop']].map(([x, , col, tag], i) => `<g transform="rotate(${(i - 1) * 14} 80 44)"><circle cx="80" cy="50" r="5" fill="none" stroke="${col}" stroke-width="2.4"/><path d="M78.6 55h2.8v26h-2.8zM81 72h5v3h-5zM81 77h4v3h-4z" fill="${col}"/></g>` +
      `<rect x="${x - 10}" y="88" width="20" height="14" rx="2" fill="${CREAM}"/>` + (tag === 'clock' ? `<circle cx="${x}" cy="95" r="4.4" fill="none" stroke="${INK}"/><path d="M${x} 95v-3M${x} 95h2" stroke="${INK}" stroke-width=".8"/>` : tag === 'swan' ? `<path d="M${x - 5} 98h9c2-1 3-3 3-5-2 2-4 2-6 1l-1-5c0-2 2-2 2-1l2-1c-1-2-4-2-5 0l1 6c-2 0-4 1-5 5z" fill="${INK}"/>` : `<path d="M${x} 90v9M${x - 3} 99h6l-1 2h-4z" stroke="${INK}" stroke-width=".8" fill="${INK}"/>`)).join(''),
  stencil: () => `<rect width="160" height="110" fill="#1e2434"/>` + stencilArt(),
  desk: s => study() + `<rect x="20" y="10" width="36" height="28" fill="${GOLD}"/><rect x="23" y="13" width="30" height="22" fill="#3a3a3a"/>` + swan(40, 28, .4) +
    `<rect x="14" y="50" width="132" height="10" fill="#6a4228"/><rect x="20" y="60" width="120" height="28" fill="#5a3820"/><rect x="64" y="66" width="32" height="10" fill="#4a2c18" stroke="#2a1608"/><circle cx="80" cy="71" r="1.6" fill="${GOLD}"/>` +
    `<path d="M112 50v-14M104 36h16l-3-8h-10z" stroke="#2a4a2a" fill="#2e6a3a"/><path d="M100 38l24 12" fill="none"/><rect x="28" y="44" width="30" height="6" fill="${CREAM}" transform="rotate(-4 43 47)"/>` +
    (s.f.desk ? `<rect x="62" y="76" width="36" height="8" fill="#3a2010"/>` : ''),
  painting: s => study() + (s.f.safe ? `<rect x="46" y="10" width="54" height="40" fill="#3a3a3e" stroke="#2a2a2e" stroke-width="2"/><circle cx="73" cy="30" r="9" fill="#5a5e66"/><rect x="50" y="14" width="46" height="32" fill="#14161a"/><path d="M100 8l24 6v40l-24 2z" fill="${GOLD}"/>` :
    `<rect x="40" y="6" width="80" height="50" fill="${GOLD}"/><rect x="44" y="10" width="72" height="42" fill="#6a8aa8"/><rect x="44" y="34" width="72" height="18" fill="#3a5a78"/><path d="M44 34q36-6 72 0" stroke="#8aa8c0" stroke-width="1" fill="none"/>` +
      `<path d="M44 30l12-10 8 6 10-10 14 12 10-6 18 10v2H44z" fill="#3a5a3a" opacity=".7"/>` + swan(66, 42, .45) + swan(92, 44, .35) + `<circle cx="117" cy="31" r="1.6" fill="#8a7a5a"/>`),
  lift: s => study() + `<rect x="46" y="6" width="68" height="84" fill="#1a1a1e"/>` + rep(9, i => `<path d="M${48 + i * 8} 8v80" stroke="#8a8070" stroke-width="1.2"/>`) + rep(5, i => `<path d="M${48 + i * 16} 8l8 80M${56 + i * 16} 8l-8 80" stroke="#6a6050" stroke-width=".5"/>`) +
    `<rect x="62" y="-1" width="36" height="9" fill="${GOLD}"/><path d="M70 4h20" stroke="${INK}" stroke-width=".6"/><path d="M80 4l${s.f.down ? 6 : -6} -2" stroke="#a02a2a" stroke-width="1"/>` +
    `<rect x="120" y="40" width="12" height="20" rx="2" fill="#4a3a2a" stroke="${GOLD}" stroke-width=".6"/><circle cx="126" cy="46" r="2.4" fill="${s.f.power ? '#ffd060' : '#5a5040'}"/><rect x="124" y="52" width="4" height="5" fill="#1a1a1e"/>`,
  fuse: s => study() + `<rect x="40" y="8" width="80" height="78" rx="3" fill="#8a8e88" stroke="#5a5e58" stroke-width="2"/><rect x="48" y="16" width="64" height="40" fill="#6a6e68"/>` +
    rep(6, i => `<rect x="${52 + (i % 3) * 20}" y="${20 + Math.floor(i / 3) * 18}" width="16" height="12" rx="2" fill="#d8d0b8"/><rect x="${57 + (i % 3) * 20}" y="${23 + Math.floor(i / 3) * 18}" width="6" height="6" fill="#3a3a3e"/>`) +
    `<rect x="54" y="62" width="52" height="10" fill="#e0d8c0"/><text x="80" y="69" font-size="5" text-anchor="middle" fill="#a02a2a" ${S} font-weight="700">LIFT · OFF BY ORDER · E.F.</text>` +
    `<circle cx="66" cy="79" r="2.4" fill="${s.f.power ? '#3ac46a' : '#4a4e48'}"/><circle cx="94" cy="79" r="2.4" fill="${s.f.power ? '#4a4e48' : '#e0302a'}"/>`,
  photo: () => `<rect width="160" height="110" fill="#1e2434"/><g transform="rotate(-3 80 55)"><rect x="24" y="8" width="112" height="94" fill="#f4f0e4"/><rect x="30" y="14" width="100" height="70" fill="#8a8a86"/>` +
    `<path d="M92 84V24q10-10 20 0v60z" fill="#4a4a48"/><circle cx="102" cy="32" r="6" fill="#d8d8d4"/>` + who(62, 44, '#c8c8c4', hairS(62, 44, '#3a3a38'), '#2a2a2a', 'smile') + swan(64, 70, .6) +
    `<text x="80" y="94" font-size="6" text-anchor="middle" fill="${INK}" ${H}>11 May 1962</text></g><text x="150" y="105" font-size="4.6" text-anchor="end" fill="${CREAM}" ${S}>(over)</text>`,
  photoBack: () => `<rect width="160" height="110" fill="#1e2434"/><g transform="rotate(-3 80 55)"><rect x="24" y="8" width="112" height="94" fill="#ece6d6"/>` +
    lines(['Home at last, and mine alone.', 'I stopped the great clock', 'at the very minute', 'it came home.'], 34, 32, 14, 9, '#2a2a3a', H) + `<text x="124" y="92" font-size="9" text-anchor="end" fill="#2a2a3a" ${H}>— E.F.</text></g>`,
  liftKey: () => `<rect width="160" height="110" fill="#1e2434"/><rect x="34" y="40" width="22" height="30" rx="4" fill="#2a2a2e"/><path d="M56 51h52v8h-5v6h-5v-6h-5v4h-5v-4H56z" fill="#c8ccd4"/><circle cx="45" cy="55" r="5" fill="#1a1a1e"/>` +
    `<rect x="100" y="70" width="36" height="20" rx="2" fill="${CREAM}" transform="rotate(8 118 80)"/><text x="118" y="83" font-size="6" text-anchor="middle" fill="${INK}" ${D} transform="rotate(8 118 80)">LIFT · B</text>`,
  ledger: () => `<rect width="160" height="110" fill="#efe8d4"/>` + rep(10, i => `<path d="M8 ${16 + i * 9.4}h144" stroke="#a8c0d8" stroke-width=".5"/>`) + `<path d="M22 6v100" stroke="#d89090" stroke-width=".6"/>` +
    lines(['The bird is safe below,', 'among the 1962 arrivals. Venetian crate, of course.', 'Not marked fragile: nobody looks twice at a crate', 'that isn’t fragile. And not the heavy one:', 'that is the chandelier.'], 26, 22, 15, 7.2, '#2a2a3a', H) + `<text x="148" y="100" font-size="8" text-anchor="end" fill="#2a2a3a" ${H}>E.F.</text>`,
  crates: s => cellar() + CRATES.map(([n, o, y, fr, kg], i) => {
    const x = 6 + (i % 3) * 51, yy = 8 + Math.floor(i / 3) * 44, open = s.f.swan && n === 46;
    return `<rect x="${x}" y="${yy}" width="47" height="40" fill="${open ? '#2a1a10' : '#b8925a'}" stroke="#6a4a22" stroke-width="1"/>` + (open ? `<path d="M${x} ${yy}l6-6h41l-6 6z" fill="#b8925a" stroke="#6a4a22"/>` + rep(8, j => `<path d="M${x + 4 + j * 5} ${yy + 34}l3-8" stroke="#d8c088" stroke-width="1"/>`) :
      rep(3, j => `<path d="M${x} ${yy + 10 + j * 10}h47" stroke="#8a6a3a" stroke-width=".6"/>`) +
      `<text x="${x + 6}" y="${yy + 10}" font-size="9" fill="${INK}" ${S} font-weight="700">${n}</text><text x="${x + 44}" y="${yy + 9}" font-size="4.4" text-anchor="end" fill="${INK}" ${S}>${kg} kg</text>` +
      `<rect x="${x + 4}" y="${yy + 14}" width="26" height="8" fill="none" stroke="#2a3a6a" stroke-width=".8"/><text x="${x + 17}" y="${yy + 20}" font-size="4.6" text-anchor="middle" fill="#2a3a6a" ${S} font-weight="700">${o}</text>` +
      `<text x="${x + 6}" y="${yy + 34}" font-size="6" fill="${INK}" ${S}>${y}</text>` +
      (fr ? `<g transform="rotate(-8 ${x + 34} ${yy + 30})"><rect x="${x + 22}" y="${yy + 25}" width="24" height="9" fill="none" stroke="#b02020" stroke-width=".9"/><text x="${x + 34}" y="${yy + 31.6}" font-size="4.6" text-anchor="middle" fill="#b02020" ${S} font-weight="700">FRAGILE</text></g>` : ''));
  }).join(''),
  bench: s => cellar() + `<rect x="14" y="58" width="132" height="8" fill="#7a5a32"/><rect x="20" y="66" width="6" height="24" fill="#5a3a22"/><rect x="134" y="66" width="6" height="24" fill="#5a3a22"/>` +
    rep(4, i => `<path d="M${30 + i * 12} 58l3-10" stroke="#d8c088" stroke-width="1"/>`) + `<rect x="96" y="46" width="22" height="12" fill="#e8e0c8"/><path d="M98 48h18M98 51h14" stroke="#8a8a86" stroke-width=".6"/>` +
    (s.f.bar ? '' : `<path d="M60 54l44-6" stroke="#5a5e66" stroke-width="3" stroke-linecap="round"/><path d="M104 48q6-2 4 4" stroke="#5a5e66" stroke-width="3" fill="none"/>`) + `<circle cx="140" cy="18" r="6" fill="#ffe8a0" opacity=".5"/><path d="M140 0v12" stroke="#3a3a3e"/>`,
  crowbar: () => `<rect width="160" height="110" fill="#2a1e1a"/><path d="M28 80l96-48" stroke="#5a5e66" stroke-width="6" stroke-linecap="round"/><path d="M124 32q14-6 10 8l-4 2" stroke="#5a5e66" stroke-width="6" fill="none" stroke-linecap="round"/><path d="M28 80l-8 2" stroke="#5a5e66" stroke-width="5" stroke-linecap="round"/>`,
  realSwan: () => `<rect width="160" height="110" fill="#1e2434"/><ellipse cx="80" cy="92" rx="46" ry="7" fill="#d8c088" opacity=".5"/>` + rep(12, i => `<path d="M${40 + i * 7} 94l3-8" stroke="#d8c088" stroke-width="1"/>`) + swan(84, 60, 2.2, true) +
    `<text x="80" y="104" font-size="5" text-anchor="middle" fill="${CREAM}" ${S}>a star in the left wing</text>`,
  cover: () => `<rect width="160" height="110" fill="#141a2a"/>` + rep(20, i => `<circle cx="${(i * 37) % 156 + 2}" cy="${(i * 17) % 40 + 3}" r=".7" fill="#fff" opacity=".6"/>`) + `<circle cx="132" cy="20" r="9" fill="#f0ead8" opacity=".85"/>` +
    `<path d="M30 54l50-22 50 22z" fill="#2a3246"/><rect x="34" y="54" width="92" height="44" fill="#2a3246"/>` + rep(6, i => `<rect x="${40 + i * 15}" y="58" width="6" height="36" fill="#3a4258"/>`) + `<rect x="74" y="72" width="12" height="22" fill="#ffcf6a" opacity=".7"/>` +
    `<text x="80" y="50" font-size="5" text-anchor="middle" fill="${GOLD}" ${D}>HALLORAN</text><rect y="98" width="160" height="12" fill="#1a1e2a"/>` + swan(56, 50, .7) + cat(118, 92, .45),
  morning: () => `<rect width="160" height="110" fill="#e8dcc0"/><path d="M30 0l-14 88h28zM120 0l-14 88h28z" fill="#fff" opacity=".35"/><rect y="88" width="160" height="22" fill="${MARBLE}"/>` +
    `<rect x="62" y="62" width="36" height="26" fill="${MARBLE}" stroke="#a8a298"/><rect x="58" y="58" width="44" height="5" fill="#f0ece4"/>` + swan(80, 42, 1, true) + `<rect x="60" y="22" width="40" height="36" fill="#cfe6f2" opacity=".14" stroke="#fff" stroke-width=".8"/>` +
    [16, 38, 122, 144].map((x, i) => who(x, 64, [SKIN, SKIN3, SKIN, '#c08a5e'][i], hairS(x, 64, ['#3a2a1e', '#1a1210', '#c8a040', '#1a1210'][i]), ['#6a3a5a', '#3a5a7a', '#7a6a3a', '#3a6a4a'][i], 'smile')).join('') + cat(100, 100, .4)
};

/* follow Biscuit: the cat drifts toward the next useful thing */
const nudge = f => !f.keys ? 'Biscuit pads over to Pell’s desk and looks back at you. Then at Pell’s lap, which is warm, and unoccupied.' :
  !f.clock ? 'Biscuit sits under the grand clock and stares up at the little brass keyhole in its case.' :
  !f.read ? 'Biscuit sharpens her claws on the frame of the director’s portrait, right beside the books.' :
  !f.wing ? 'Biscuit sits by the director’s door and looks at the lettered wheels. Then back at the portrait.' :
  !f.desk ? 'Biscuit hops onto the director’s desk and lies down across the drawer.' :
  !f.safe ? 'Biscuit stares at the painting of the swans. Then she trots back to the great hall, sits under the stopped clock, and waits for you.' :
  !f.power ? 'Biscuit sits on top of the fuse box and flicks her tail at the little red light.' :
  !f.down ? 'Biscuit steps into the lift cage and looks at the keyhole.' :
  !f.crate ? 'Biscuit walks along the crates, sniffing each one, then sits and looks at the ledger page in your hand.' :
  !f.bar ? 'Biscuit bats at something heavy on the packing bench.' :
  !f.swan ? 'Biscuit sits on the chalked crate and purrs.' :
  !f.case ? 'Biscuit leads you back up to the great hall, to the swan’s glass case, and paws at its little lock.' :
  'Biscuit sits beside the open case, looking at the swan in your arms. Go on.';
const nm = c => /^(Biscuit|Pell|Ida)/.test(c.t) ? c.t : 'the ' + c.t.replace(/^The /, '').replace(/^./, x => x.toLowerCase());

/* ---------- story-only sounds ---------- */
SFX.purr = () => { for (let i = 0; i < 10; i++) noise(i * .11, .08, .05, 180, 1); };
SFX.meow = () => { tone(520, 0, .35, 'triangle', .03, 780); tone(780, .3, .3, 'triangle', .025, 480); };
SFX.chime = () => [523, 659, 784, 1047].forEach((f, i) => tone(f, i * .2, 1.6, 'sine', .03));
SFX.elevator = () => { tone(70, 0, 2.2, 'sawtooth', .02, 90); noise(0, 2.2, .03, 400, .8); tone(880, 2.2, .3, 'sine', .03); };
SFX.creak = () => { tone(140, 0, .5, 'sawtooth', .02, 90); noise(.1, .4, .05, 600, 3); };
SFX.ting = () => [2093, 2637, 3136].forEach((f, i) => tone(f, i * .08, 1.4, 'sine', .02));
SFX.snort = () => { noise(0, .3, .08, 220, 2); tone(90, 0, .3, 'sawtooth', .03, 60); };

CardEscape.run({
  id: 'glass-swan',
  title: 'The Glass Swan',
  tagline: 'A museum heist in reverse, played with cards',
  logo: '<svg viewBox="0 0 64 56" aria-hidden="true"><path d="M14 36c-4-10 6-16 16-12 6 2 12 2 16-4-2 10-6 18-16 20H18c-2 0-4-2-4-4z" fill="#cfe6f2"/><path d="M20 28c-6-4-6-16 0-20 4-3 8 0 6 4-1 3-6 2-6 8 0 3 1 6 2 8z" fill="#cfe6f2"/><path d="M26 10l-6 2 6 1z" fill="#c9a24a"/><path d="M36 30l1.2 2.6 2.8.3-2.1 1.9.6 2.8-2.5-1.4-2.5 1.4.6-2.8-2.1-1.9 2.8-.3z" fill="#fff3a0"/></svg>',
  saveVersion: 2,
  mistakeWord: 'creaks',
  mistakeNoun: 'heard',
  ratingName: 'stars',
  kinds: { cat: 'Cat' },
  par: { mistakes: 3, hints: 4, minutes: 25 },
  noEffect: (a, b) => a.t === 'Biscuit' ? `Biscuit sniffs ${nm(b)}, decides it is beneath her, and sits down to wash.` :
    b.t === 'Biscuit' ? `You show ${nm(a)} to Biscuit. She blinks at you slowly, which is either love or pity.` :
    `You try ${nm(a)} with ${nm(b)}. Nothing, except a long echo down the marble hall.`,

  // Background sound: layers chosen from the game state (see engine.js, "ambience").
  ambienceVolume: 1.5,
  ambience: s => s.done ? [
    { id: 'morning', type: 'noise', color: 'pink', filter: 'bandpass', freq: 600, q: .8, gain: .03, swell: { rate: .2, depth: .4 } },
    { id: 'birds', type: 'events', every: [1.5, 4], play: tone => { const b = 2400 + Math.random() * 1200; tone(b, 0, .12, 'sine', .01, b * 1.3); tone(b * 1.2, .16, .1, 'sine', .008, b); } }
  ] : [
    { id: 'rain', type: 'noise', color: 'pink', filter: 'highpass', freq: 2200, gain: .025, swell: { rate: .05, depth: .3 } },
    s.sc === 'A' && { id: 'hall', type: 'noise', color: 'brown', freq: 220, gain: .05 },
    s.sc === 'A' && { id: 'snore', type: 'events', every: [4, 6], play: (tone, noise) => { noise(0, .9, .04, 200, 1.5); tone(80, 0, .9, 'sawtooth', .008, 70); } },
    s.sc === 'B' && { id: 'tick', type: 'events', every: [.9, 1.1], play: (tone, noise) => noise(0, .01, .03, 3000, 4) },
    s.sc === 'B' && { id: 'radiator', type: 'events', every: [8, 16], play: (tone, noise) => [0, .3, .5].forEach(t => noise(t, .03, .04, 900, 3)) },
    s.sc === 'C' && { id: 'deep', type: 'noise', color: 'brown', freq: 140, gain: .08, swell: { rate: .06, depth: .3 } },
    s.sc === 'C' && { id: 'drip', type: 'events', every: [2, 5], play: tone => tone(1100 + Math.random() * 700, 0, .14, 'sine', .012, 560) },
    { id: 'night', type: 'drone', notes: [110, 164.8, 196], wave: 'sine', freq: 600, gain: .008, detune: 5 }
  ],

  start: { scene: 'A', dealt: [2, 3, 4, 5, 6, 7, 8], hand: [7, 8], say: 'Two in the morning. You climb out of the broom cupboard where you hid at closing time. The great hall is silver with moonlight, the guard is snoring, and a ginger cat is sitting at your feet as if she has been expecting you.' },

  scenes: {
    A: { name: 'The great hall', cards: [2, 3, 4, 5, 6], desc: 'The great hall of the Halloran Museum: marble, moonlight, a stopped clock, and the famous Glass Swan under its case.' },
    B: { name: 'Director’s wing', cards: [11, 12, 13, 14], desc: 'The director’s private wing: his desk, his paintings, a fuse box, and an old service lift going down.', open: s => s.f.wing },
    C: { name: 'The cellar', cards: [18, 19], desc: 'The museum cellar: brick, crates, and a packing bench, under one bare bulb.', open: s => s.f.down }
  },

  cards: {
    2: { k: 'loc', t: 'Pell', art: A.pell, d: s => s.f.keys ? 'Pell, the night guard, fast asleep with a purring cat on his lap. He has never slept better.' : 'Pell, the night guard, asleep at his desk with the radio murmuring. His keyring hangs from his belt.', chip: s => s.f.keys && ['ok', 'Sound asleep'] },
    3: { k: 'loc', t: 'The Glass Swan', art: A.plinth, d: s => s.done ? 'The Glass Swan, the real one, with a star in its left wing.' : s.f.case ? 'The Glass Swan’s case, unlocked, its alarm light green. The fake swan sits inside, perfect and wrong.' : 'The Glass Swan, the museum’s treasure, under a locked glass case with a little alarm light.', chip: s => s.done ? ['ok', 'Home'] : s.f.case ? ['', 'Unlocked'] : ['', 'Locked'] },
    4: { k: 'loc', t: 'Grand clock', art: A.clock, d: s => s.f.clock ? 'The grand clock, its case door open. Still stopped.' : 'A tall clock at the end of the hall. It is not ticking. Its case door has a small brass keyhole.', chip: s => s.f.clock && ['ok', 'Open'] },
    5: { k: 'loc', t: 'Portrait of the director', art: A.portrait, d: 'Edmund Fairlie, Director, painted in front of a shelf of gold-lettered books, holding a little model of the swan.', chip: s => s.f.read && ['ok', 'Read'] },
    6: { k: 'loc', t: 'Director’s door', art: A.wingDoor, d: s => s.f.wing ? 'The door to the director’s wing, open.' : 'The door to the director’s private wing. Instead of a keyhole, a lock with five lettered wheels.', chip: s => s.f.wing ? ['ok', 'Open'] : ['', 'Locked'] },
    7: { k: 'cat', t: 'Biscuit', art: A.biscuit, d: 'Biscuit, the museum cat. She goes where she likes, and tonight she likes to go wherever you are going.' },
    8: { k: 'clue', t: 'Ida’s letter', art: A.letter, d: 'The letter that brought you here, from Ida Brisk, granddaughter of the man who made the swan.', back: { art: A.letterBack, d: 'Ida’s postscript.' } },
    9: { k: 'item', t: 'Pell’s keyring', art: A.keyring, d: 'Pell’s keyring: a brass key tagged with a clock, a silver one tagged with a swan, and an iron one tagged with a mop.' },
    10: { k: 'item', t: 'Stencil', art: A.stencil, d: 'A stiff card with five little windows cut in it, numbered, initialled E.F. It was tucked behind the clock’s pendulum.',
      overlay: { on: 5, art: stencilArt, pivot: [80, 55], start: { x: -16, y: 12, r: 270 }, tol: 3, prompt: 'Turn the stencil the right way up and line it up with the edges of the portrait.', ok: g => { g.f.read = 1; g.sfx('good'); g.say('Through the five windows, one gold letter each, in order: B, R, I, S, K. The director’s password is the name of the man he stole from.'); } } },
    11: { k: 'loc', t: 'Director’s desk', art: A.desk, d: s => s.f.desk ? 'The director’s desk, the drawer open.' : 'The director’s desk: a green lamp, a framed photograph of the swan, and one locked-looking drawer that turns out not to be locked.', chip: s => s.f.desk && ['ok', 'Searched'] },
    12: { k: 'loc', t: 'Painting of swans', art: A.painting, d: s => s.f.safe ? 'The painting swung aside, and the wall safe behind it, open.' : 'A painting of swans on a lake. The frame sits a little proud of the wall, as if it were on hinges.', chip: s => s.f.safe ? ['ok', 'Open'] : ['', 'Locked'] },
    13: { k: 'loc', t: 'Service lift', art: A.lift, d: s => s.f.down ? 'The old service lift. It goes down to the cellar.' : 'An old cage lift for moving exhibits. It needs power, and a key.', chip: s => s.f.down ? ['ok', 'Working'] : ['', s.f.power ? 'Needs a key' : 'No power'] },
    14: { k: 'loc', t: 'Fuse box', art: A.fuse, d: s => s.f.power ? 'The fuse box. The lift has power again.' : 'The fuse box. A label: LIFT · OFF BY ORDER · E.F. Inside, the wiring has been pulled about.', chip: s => s.f.power ? ['ok', 'On'] : ['', 'Off'] },
    15: { k: 'clue', t: 'Photograph', art: A.photo, d: 'A photograph from the drawer: the director, younger, holding the swan. Dated 11 May 1962.', back: { art: A.photoBack, d: 'On the back, in the director’s hand.' } },
    16: { k: 'item', t: 'Lift key', art: A.liftKey, d: 'A key for the service lift, from the wall safe.' },
    17: { k: 'clue', t: 'Ledger page', art: A.ledger, d: 'A page torn from the director’s private ledger, from the wall safe.' },
    18: { k: 'loc', t: 'Crates', art: A.crates, d: s => s.f.swan ? 'The crates. Number 46 stands open, empty except for straw.' : s.f.crate ? 'The crates. You have chalked an X on number 46. It is nailed shut.' : 'Six crates, stencilled with numbers, ports, years and weights. Some are stamped FRAGILE.', chip: s => s.f.swan ? ['ok', 'Open'] : s.f.crate && ['', 'Chalked'] },
    19: { k: 'loc', t: 'Packing bench', art: A.bench, d: s => s.f.bar ? 'The packing bench: straw, string, and nothing else useful.' : 'A packing bench with straw, string, and a crowbar.', chip: s => s.f.bar && ['ok', 'Taken'] },
    20: { k: 'item', t: 'Crowbar', art: A.crowbar, d: 'A crowbar from the packing bench. For crates only.' },
    21: { k: 'item', t: 'The real swan', art: A.realSwan, d: 'The real Glass Swan, wrapped in straw, with a star-shaped bubble glowing in its left wing.' }
  },

  panels: {
    2: s => !s.f.keys && { type: 'button', label: 'Ease the keys off his belt', run: g => { g.sfx('snort'); g.miss('Pell snorts and shifts in his chair, hand sliding to the keys. You freeze for a full minute until he settles. Ida did say to be gentle.'); } },
    3: s => !s.f.case && { type: 'button', label: 'Look closer', run: g => { g.say('Under the glass, the swan glows in the moonlight. No bubble in the left wing. No star. It is perfect, and that is how you know it is a fake.'); } },
    4: s => !s.f.clock && { type: 'button', label: 'Listen', run: g => { g.say('Silence. The great clock has been stopped for years, and nobody has ever been allowed to wind it. Its case door has a small brass keyhole.'); } },
    5: s => !s.f.read && { type: 'button', label: 'Study the portrait', run: g => { g.say('Fairlie looks down at you, pleased with himself. Behind him, two shelves of books with single gold letters on their spines. They spell nothing at all.'); } },
    6: s => s.sc === 'A' && (s.f.wing ? { type: 'goto', label: 'Go into the director’s wing', scene: 'B' } :
      !s.f.read ? { type: 'button', label: 'Try the wheels', run: g => { g.sfx('nope'); g.say('Five lettered wheels, twenty-six letters each. You could be here till dawn. The password must be written somewhere in this hall.'); } } :
      { type: 'button', label: 'Spell out the password', run: g => { g.sfx('door'); g.f.wing = 1; g.scene('B'); g.deal([11, 12, 13, 14], false); g.say('B, R, I, S, K. The wheels click and the door swings open on the director’s wing: green walls, a ticking radiator, and the smell of pipe smoke.'); } }),
    7: s => !s.done && { type: 'button', label: 'Follow Biscuit', run: g => { g.sfx('meow'); g.say(nudge(g.f)); } },
    11: s => !s.f.desk && { type: 'button', label: 'Search the desk', run: g => { g.sfx('flip'); g.f.desk = 1; g.deal([15]); g.say('In the drawer, under a pile of gala invitations: a photograph of a younger Fairlie, holding the swan as if it were a baby.'); } },
    12: s => !s.f.safe && { type: 'code', chars: 'digits', answer: '435', prompt: 'Behind the painting, on hinges: a wall safe with three number wheels.', fail: 'The safe stays shut. The radiator ticks, very loudly.',
      ok: g => { g.sfx('click'); g.f.safe = 1; g.deal([16, 17]); g.say('Four, three, five. The safe opens: a lift key on a tag, and a page torn from a ledger, in the director’s hand.'); } },
    13: s => s.sc === 'B' && (s.f.down ? { type: 'goto', label: 'Take the lift down', scene: 'C' } : { type: 'button', label: 'Press the call button', run: g => { g.sfx('nope'); g.say(g.f.power ? 'The button lights, but the lift will not move without its key.' : 'Nothing. The lift has no power.'); } }),
    14: s => !s.f.power && { type: 'pipes', done: false, okSound: 'elevator', base: [12, 6, 12, 3, 9, 5, 10, 6, 3], start: [1, 2, 3, 2, 1, 1, 3, 2, 3], inlet: [0, 8], outlet: [8, 2], prompt: 'Turn the fuses so the power runs from the mains (top left) to the lift (bottom right).',
      ok: g => { g.f.power = 1; g.say('Somewhere in the walls, an old motor wakes up and hums. The light on the lift’s panel glows amber.'); } },
    18: s => !s.f.crate && { type: 'search', prompt: 'Which crate? Tap it to chalk an X.', spots: [{ x: 29, y: 72, r: 18, sfx: 'click' }], tries: 2, nothing: 'You chalk an X, look again at the ledger, and rub it out. No, not that one.', fail: 'You chalk and rub out one X too many. Upstairs, a floorboard creaks.',
      ok: g => { g.f.crate = 1; g.say('Crate 46: from Venice, 1962, not fragile, and light as a feather. You chalk an X on it. It is nailed shut.'); } },
    19: s => !s.f.bar && { type: 'button', label: 'Take the crowbar', run: g => { g.f.bar = 1; g.deal([20]); g.say('A crowbar. For crates, you tell yourself, and nothing else.'); } }
  },

  uses: {
    '7>2': g => { if (g.f.keys) return g.say('Biscuit is already asleep on Pell.'); g.sfx('purr'); g.f.keys = 1; g.deal([9]); g.say('Biscuit hops up onto Pell’s lap, turns round three times, and settles, purring like an engine. Pell sighs and sinks deeper into sleep than you have ever seen a man go. The keyring slides off his belt into your hand.'); },
    '9>4': g => { if (g.f.clock) return g.say('The case is already open.'); g.sfx('click'); g.f.clock = 1; g.deal([10]); g.say('The brass key turns. Behind the still pendulum, tucked in the case where no one would look: a stiff card with five little windows cut in it, initialled E.F.'); },
    '9>3': g => { if (g.f.case) return g.say('The case is already unlocked.'); g.sfx('click'); g.f.case = 1; g.say('The silver key turns, and the little light on the plinth turns from red to green. The case is unlocked. Inside, the fake swan waits.'); },
    '9>6': g => { g.sfx('nope'); g.say('There is no keyhole to try. Pell has never been allowed into the director’s wing.'); },
    '9>13': g => { g.sfx('nope'); g.say('None of Pell’s keys fit the lift.'); },
    '16>13': g => { if (g.f.down) return g.say('The lift is already working.'); if (!g.f.power) { g.sfx('nope'); return g.say('The key turns, and nothing happens. The lift has no power.'); } g.sfx('elevator'); g.f.down = 1; g.drop(16); g.scene('C'); g.deal([18, 19], false); g.say('The cage rattles shut and the lift groans down into the dark. Biscuit rides on your shoulder. At the bottom: a brick cellar, a bare bulb, and crates.'); },
    '20>18': g => { if (g.f.swan) return g.say('Crate 46 is already open.'); if (!g.f.crate) { g.sfx('nope'); return g.say('Which one? Prying them all open would take until Tuesday. Work out which crate first.'); } g.sfx('creak'); g.f.swan = 1; g.drop(20); g.deal([21]); g.say('The nails squeal, and the lid comes up. Inside, in straw: a glass swan. You lift it into the light, and there, in the left wing, a tiny bubble shaped like a star.'); },
    '21>3': g => { if (!g.f.case) { g.sfx('nope'); return g.say('The case is locked, and its little light is red.'); } g.sfx('ting'); g.win(); },
    '20>3': g => { g.sfx('bad'); g.miss('You raise the crowbar to the glass case, and stop. Ida said gentle. Biscuit looks at you with deep disappointment.'); },
    '15>4': g => { g.say('In the photograph, the clock behind Fairlie is still ticking. Tonight it is stopped at the very minute he wrote about on the back.'); },
    '17>18': g => { g.say('You go crate by crate with the ledger in your hand: the 1962 arrivals, from Venice, not fragile, and not the heavy one.'); },
    '21>2': g => { g.sfx('purr'); g.say('You show Pell the real swan. Pell, asleep, smiles.'); }
  },

  hints: {
    2: ['Ida asked you to be gentle with Pell. Biscuit is very good at making people sleep.', 'Drag Biscuit onto Pell.'],
    4: ['Pell’s keyring has a key tagged with a clock.'],
    5: ['The card from the clock has five windows. Lay it over the portrait.', 'Drag the stencil onto the portrait, turn it the right way up and line it up with the frame. Read the letters through windows 1 to 5.'],
    6: ['The password is five letters, read through the stencil over the portrait. Do that first.', 'BRISK.'],
    11: ['Search the director’s desk.'],
    12: ['Turn the photograph over. He stopped the great clock at the minute the swan came home.', 'Look at the grand clock’s hands: twenty-five to five.', '435.'],
    14: ['Turn the fuses so one line runs from the mains at the top left to the lift at the bottom right.'],
    13: ['The lift needs power from the fuse box, then the lift key from the safe.'],
    18: ['Read the ledger page and check each crate against it: 1962, from Venice, not marked fragile, not the heavy one.', 'Crate 46, bottom row on the left.'],
    19: ['Take the crowbar, then use it on the crates once you know which one.'],
    3: ['The silver key on Pell’s ring is tagged with a swan. It opens the case.', 'Then put the real swan in the case: drag it onto the Glass Swan.']
  },
  solved: { 2: s => s.f.keys, 4: s => s.f.clock, 5: s => s.f.read, 6: s => s.f.wing, 11: s => s.f.desk, 12: s => s.f.safe, 14: s => s.f.power, 13: s => s.f.down, 18: s => s.f.swan, 19: s => s.f.bar, 3: s => s.done },

  intro: {
    art: A.cover,
    title: 'The Glass Swan',
    text: 'For sixty years the Glass Swan has been the treasure of the Halloran Museum, and for sixty years it has been a fake. In 1962 the director, Edmund Fairlie, swapped it for a copy and hid the real one somewhere in the building. Ida Brisk, granddaughter of the man who made it, has asked you to do something no thief has ever done here: break in, find the real swan, and put it back where everyone can see it.',
    how: [
      ['M3 5h9v14H3zM12 9l6-3 3 12-6 3z', 'Tap a card to look closer. Some cards can be turned over, rotated, or laid over another card.'],
      ['M4 12h12M12 6l6 6-6 6', 'Drag a card from your hand onto another card to use them together. Biscuit the cat is in your hand too: follow her when you are stuck.'],
      ['M12 3a5 5 0 0 1 5 5c0 4-5 5-5 9 0-4-5-5-5-9a5 5 0 0 1 5-5z', 'Wrong moves make the old building creak. Each hint adds one to your count.']
    ],
    button: 'Climb out of the cupboard'
  },
  end: {
    no: 22, title: 'Opening time', art: A.morning,
    text: 'You set the real swan on its plinth, lock the case, and slip the fake under your coat. By three, Pell is awake and none the wiser, and you are gone. At nine, the first visitor of the day stops in front of the case and leans closer: there is a tiny star in the swan’s left wing, glowing in the morning light. In the director’s office, on his desk, the fake swan and a ledger page are waiting for him, and so are two reporters, sent by Ida. Biscuit, curled on the warm plinth, does not get up for anyone.'
  }
});
