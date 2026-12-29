/*
  The Marigold Job: a casino heist story for the Card Escape engine.
  Pallas Springs, 1967. You are the crew's inside man, in a waiter's jacket at the Marigold Casino. Tonight the crew
  empties one deposit box in the owner's vault: the deeds and debts he has squeezed out of half the town.
  Vera, the planner, is in your ear: ask her when you are stuck. Everything here is original.
*/
const { rep } = CardEscape.h;
const { tone, noise, SFX } = CardEscape.audio;

const RED = '#7a1424', DRED = '#4e0c18', GOLD = '#d4a84a', FELT = '#1f6b45', BLK = '#141012', CREAM = '#f4ead2', INK = '#1e1a16';
const STEEL = '#8a9098', DSTEEL = '#4e545c', LASER = '#ff2a3a', SKIN = '#ecc8a4', SKIN2 = '#c08a5e', SKIN3 = '#7a4e30', BLUE = '#1e3a6a';
const D = 'font-family="Limelight, Georgia, serif"';
const S = 'font-family="Josefin Sans, Arial, sans-serif"';
const REDS = [1, 3, 5, 7, 9, 12, 14, 16, 18, 19, 21, 23, 25, 27, 30, 32, 34, 36];

/* ---------- drawing helpers ---------- */
const floor = () => `<rect width="160" height="110" fill="${RED}"/>` + rep(9, i => `<path d="M${10 + i * 18} 6v82" stroke="${GOLD}" stroke-width=".6" opacity=".3"/>`) +
  `<path d="M0 6h160" stroke="${GOLD}" stroke-width="1.4"/><rect y="88" width="160" height="22" fill="#3a0a14"/>` + rep(16, i => `<path d="M${5 + i * 10} 99l3-3 3 3-3 3z" fill="${GOLD}" opacity=".35"/>`);
const back = () => `<rect width="160" height="110" fill="#dfe8df"/>` + rep(8, i => `<path d="M0 ${i * 12}h160" stroke="#c4d2c6" stroke-width=".6"/>`) + rep(10, i => `<path d="M${i * 17} 0v90" stroke="#c4d2c6" stroke-width=".6"/>`) +
  `<rect y="90" width="160" height="20" fill="#7a7e78"/><path d="M0 90h160" stroke="#5a5e58" stroke-width="1.5"/>`;
const steel = () => `<rect width="160" height="110" fill="${DSTEEL}"/>` + rep(6, i => `<rect x="${i * 27}" y="0" width="26" height="110" fill="${i % 2 ? '#545a62' : '#4a5058'}"/>`) + rep(12, i => `<circle cx="${6 + i * 13.5}" cy="5" r="1.1" fill="#6a7078"/>`);
const face = (x, y, m = 'smile') => `<circle cx="${x - 3.5}" cy="${y - 1}" r="1.1" fill="${INK}"/><circle cx="${x + 3.5}" cy="${y - 1}" r="1.1" fill="${INK}"/>` +
  (m === 'smile' ? `<path d="M${x - 4} ${y + 4}q4 3 8 0" stroke="${INK}" stroke-width="1" fill="none"/>` : m === 'o' ? `<circle cx="${x}" cy="${y + 4.5}" r="1.6" fill="${INK}"/>` : m === 'sleep' ? `<path d="M${x - 5} ${y - 1}h3M${x + 2} ${y - 1}h3M${x - 2} ${y + 5}h4" stroke="${INK}" stroke-width="1"/>` : `<path d="M${x - 3.5} ${y + 4.5}h7" stroke="${INK}" stroke-width="1"/>`);
const hairS = (x, y, c) => `<path d="M${x - 10} ${y - 1}c0-13 20-13 20 0c-5-6-15-6-20 0z" fill="${c}"/>`;
const hairL = (x, y, c) => `<path d="M${x - 11} ${y + 10}V${y - 2}c0-14 22-14 22 0v12h-4v-11c-4-3-10-3-14 0v11z" fill="${c}"/>`;
const who = (x, y, skin, hair, shirt, m) => `<path d="M${x - 17} ${y + 44}c0-36 34-36 34 0z" fill="${shirt}"/><circle cx="${x}" cy="${y}" r="10" fill="${skin}"/>` + hair + face(x, y, m);
const bow = (x, y) => `<path d="M${x - 5} ${y - 2.5}v5l5-2.5zM${x + 5} ${y - 2.5}v5l-5-2.5z" fill="${INK}"/>`;
const lines = (rows, x, y0, dy, size, fill = INK, extra = '') => rows.map((t, i) => `<text x="${x}" y="${y0 + i * dy}" font-size="${size}" fill="${fill}" ${S} ${extra}>${t}</text>`).join('');

/* slot machine reel symbols */
const sym = (k, x, y) => k === 'seven' ? `<text x="${x}" y="${y + 5}" font-size="14" text-anchor="middle" fill="#c0202a" ${D}>7</text>` :
  k === 'cherry' ? `<path d="M${x - 3} ${y + 1}q2-8 6-9M${x + 3} ${y + 1}q-1-6 0-9" stroke="#2e7a3a" stroke-width="1.2" fill="none"/><circle cx="${x - 3}" cy="${y + 3}" r="3.2" fill="#c0202a"/><circle cx="${x + 3.5}" cy="${y + 3.5}" r="3.2" fill="#c0202a"/>` :
  k === 'bell' ? `<path d="M${x - 6} ${y + 5}h12c-3-2-3-4-3-7a3 3 0 0 0-6 0c0 3 0 5-3 7z" fill="#e0b030" stroke="#8a6a10" stroke-width=".6"/><circle cx="${x}" cy="${y + 6.5}" r="1.4" fill="#8a6a10"/>` :
  k === 'bar' ? `<rect x="${x - 7}" y="${y - 3}" width="14" height="7" fill="${INK}"/><text x="${x}" y="${y + 2.6}" font-size="4.6" text-anchor="middle" fill="#fff" ${S} font-weight="700">BAR</text>` :
  `<ellipse cx="${x}" cy="${y + 1}" rx="6" ry="4.4" fill="#f0d840" stroke="#a89010" stroke-width=".6"/>`;

/* the roulette layout: twelve columns of three, as the croupier sees it */
const CX = c => 17 + c * 11, RY = r => 38 + r * 15;
const NUM = (c, r) => 3 * c + 3 - r;
/* the Duke's lucky card: four holes, over 9, 1, 7 and 3; each label sits outside its hole, away from the others */
const HOLES = [[2, 0, 3, 0], [0, 2, -1, 2], [2, 2, 3, 2], [0, 0, -1, 0]];
const luckyArt = () => `<path d="M4 4h152v102H4z` + HOLES.map(([c, r]) => `M${CX(c) + 1.5} ${RY(r) + 1.5}v12h8v-12z`).join('') + `" fill="#ead69c" fill-rule="evenodd" stroke="${GOLD}" stroke-width="1.2"/>` +
  `<rect x="8" y="8" width="144" height="94" fill="none" stroke="#a88a3a" stroke-width=".8"/><text x="80" y="24" font-size="8" text-anchor="middle" fill="${RED}" ${D}>THE DUKE</text>` +
  `<circle cx="118" cy="60" r="20" fill="none" stroke="#a88a3a" stroke-width="1.2"/><text x="118" y="66" font-size="16" text-anchor="middle" fill="${RED}" ${D}>AV</text>` +
  HOLES.map(([, , lc, lr], i) => `<text x="${CX(lc) + 5.5}" y="${RY(lr) + 10}" font-size="5.6" text-anchor="middle" fill="${RED}" ${S} font-weight="700">#${i + 1}</text>`).join('') +
  `<text x="80" y="97" font-size="5" text-anchor="middle" fill="${INK}" ${S}>SAME FOUR · IN ORDER · EVERY NIGHT</text>`;

/* the laser corridor: four frames, drawn left to right, labelled by distance */
const FRAMES = [['6 m', 'crawl'], ['2 m', 'jump'], ['8 m', 'dive'], ['4 m', 'side']];
const beams = (x, k) => k === 'crawl' ? rep(5, i => `<path d="M${x} ${28 + i * 9}h32" stroke="${LASER}" stroke-width="1.3"/>`) :
  k === 'jump' ? rep(5, i => `<path d="M${x} ${48 + i * 9}h32" stroke="${LASER}" stroke-width="1.3"/>`) :
  k === 'dive' ? [28, 37, 74, 82].map(y => `<path d="M${x} ${y}h32" stroke="${LASER}" stroke-width="1.3"/>`).join('') :
  rep(4, i => `<path d="M${x + 3 + i * 5} 24v62" stroke="${LASER}" stroke-width="1.3"/>`);

/* deposit boxes: rows by suit, columns 1 to 6 */
const SUITS = [['♠', INK], ['♥', '#c0202a'], ['♦', '#c0202a'], ['♣', INK]];
const BOXNO = [[12, 58, 31, 77, 20, 64], [45, 9, 83, 16, 52, 38], [71, 26, 60, 94, 47, 13], [35, 88, 2, 69, 23, 51]];
const pad = n => String(n).padStart(2, '0');

/* machine seven's reel drums, as the arrange puzzle cuts them: seven, cherry, bell when seated right */
const REELS = ['seven', 'cherry', 'bell'];
const drums = () => `<rect width="160" height="110" fill="#c8c8d0"/>` + REELS.map((k, i) => { const x = i * 160 / 3, c = x + 80 / 3, o = ['bar', 'lemon', 'cherry', 'seven', 'bell'];
  return `<rect x="${x + 4}" y="6" width="${160 / 3 - 8}" height="98" rx="3" fill="#fff" stroke="#8a8a94"/>` + [-1, 1].map(d => `<g opacity=".35">${sym(o[(i * 2 + d + 5) % 5], c, 55 + d * 32)}</g>`).join('') +
    `<rect x="${x + 4}" y="40" width="${160 / 3 - 8}" height="30" fill="#fff8e0" stroke="${GOLD}" stroke-width="1.2"/>` + sym(k, c, 52); }).join('') +
  `<path d="M0 55h160" stroke="#c0202a" stroke-width=".8" stroke-dasharray="3 3" opacity=".6"/>`;
/* the grid as flour shows it */
const grid = () => FRAMES.map(([, k], i) => beams(6 + i * 38, k)).join('') + rep(40, i => `<circle cx="${(i * 41) % 158 + 1}" cy="${(i * 23) % 84 + 4}" r=".9" fill="#fff" opacity=".5"/>`);

const A = {
  roulette: s => `<rect width="160" height="110" fill="${FELT}"/><circle cx="24" cy="19" r="15" fill="#5a3418"/><circle cx="24" cy="19" r="11" fill="${BLK}"/><circle cx="24" cy="19" r="11" fill="none" stroke="#c0202a" stroke-width="4" stroke-dasharray="2.88 2.88"/>` +
    `<circle cx="24" cy="19" r="6" fill="${GOLD}"/><path d="M24 13v12M18 19h12" stroke="#8a6a20" stroke-width="1.2"/><circle cx="32" cy="12" r="1.3" fill="#fff"/>` +
    `<text x="100" y="17" font-size="7" text-anchor="middle" fill="${GOLD}" ${D}>TABLE THREE</text><text x="100" y="26" font-size="4.6" text-anchor="middle" fill="${CREAM}" ${S}>MINIMUM $5 · MAXIMUM $500</text>` +
    rep(3, i => `<rect x="${136 + (i % 2) * 6}" y="${14 - i * 2.4}" width="10" height="3" rx="1.5" fill="${['#2a5aa8', '#e8e0d0', '#c0202a'][i]}" stroke="#0008" stroke-width=".3"/>`) +
    `<rect x="6" y="38" width="11" height="45" fill="#2e8a4a" stroke="${CREAM}" stroke-width=".6"/><text x="11.5" y="63" font-size="6" text-anchor="middle" fill="#fff" ${S} font-weight="700">0</text>` +
    rep(12, c => rep(3, r => { const n = NUM(c, r); return `<rect x="${CX(c)}" y="${RY(r)}" width="11" height="15" fill="${REDS.includes(n) ? '#b0202a' : BLK}" stroke="${CREAM}" stroke-width=".6"/><text x="${CX(c) + 5.5}" y="${RY(r) + 9.6}" font-size="5.6" text-anchor="middle" fill="#fff" ${S} font-weight="700">${n}</text>`; })) +
    rep(3, i => `<rect x="${17 + i * 44}" y="83" width="44" height="9" fill="none" stroke="${CREAM}" stroke-width=".6"/><text x="${39 + i * 44}" y="89.6" font-size="4.6" text-anchor="middle" fill="${CREAM}" ${S}>${['1st', '2nd', '3rd'][i]} 12</text>`) +
    `<rect y="96" width="160" height="14" fill="#3a1e10"/><path d="M0 96h160" stroke="${GOLD}" stroke-width=".8"/>`,
  brack: s => floor() + `<ellipse cx="22" cy="80" rx="22" ry="8" fill="${FELT}" opacity=".7"/><ellipse cx="140" cy="78" rx="24" ry="8" fill="${FELT}" opacity=".7"/>` +
    who(80, 44, SKIN, hairS(80, 44, '#2a2420'), BLK, 'flat') + `<path d="M75 58l5 12 5-12z" fill="#f4f0e8"/>` + bow(80, 59) + `<path d="M66 74h28" stroke="#0a0808" stroke-width="6" stroke-linecap="round"/>` +
    `<path d="M72 40h5M83 40h5" stroke="${INK}" stroke-width="1.2"/>` +
    (s.f.card ? '' : `<path d="M90 72v6" stroke="${GOLD}" stroke-width=".8"/><rect x="86" y="78" width="10" height="7" rx="1" fill="#fff"/><rect x="86" y="78" width="10" height="2.2" fill="#c0202a"/>`),
  kit: s => `<rect width="160" height="110" fill="#2a1414"/>` + rep(3, r => `<path d="M8 ${20 + r * 16}h144" stroke="${GOLD}" stroke-width="1"/>` + rep(11, i => `<rect x="${12 + i * 13}" y="${8 + r * 16 + (i % 3)}" width="5" height="${12 - (i % 3)}" rx="1.5" fill="${['#3a7a5a', '#a86a2a', '#d8d0b8', '#6a2a3a'][(i + r) % 4]}" opacity=".85"/>`)) +
    who(66, 46, SKIN2, hairL(66, 46, '#1a1210'), '#2e7a4a', 'smile') + `<path d="M58 44q8 4 16 0" stroke="#0000" fill="none"/>` +
    `<rect y="72" width="160" height="38" fill="#5a3418"/><rect y="72" width="160" height="4" fill="#7a4a24"/><path d="M0 86h160" stroke="${GOLD}" stroke-width="1.6"/>` +
    `<path d="M92 56l8 8 8-8z" fill="#cfe8e8" opacity=".8"/><path d="M100 64v8M95 72h10" stroke="#cfe8e8" stroke-width="1"/><circle cx="100" cy="60" r="1.4" fill="#6a9a3a"/>` +
    `<path d="M50 70q16-6 32 2" stroke="${SKIN2}" stroke-width="4" fill="none" stroke-linecap="round"/>`,
  staffDoor: s => floor() + `<rect x="52" y="12" width="56" height="76" fill="#241a1e" stroke="${GOLD}" stroke-width="1.2"/>` +
    (s.f.staff ? `<rect x="53" y="13" width="54" height="75" fill="#dfe8df"/><rect x="53" y="76" width="54" height="12" fill="#7a7e78"/><path d="M53 13l14 6v64l-14 5z" fill="#3a2a2e" stroke="${GOLD}" stroke-width=".8"/>` :
      `<rect x="62" y="22" width="36" height="10" fill="${GOLD}"/><text x="80" y="29.4" font-size="5.4" text-anchor="middle" fill="${INK}" ${S} font-weight="700">STAFF ONLY</text><rect x="62" y="50" width="36" height="6" rx="2" fill="#8a8a90"/>`) +
    `<rect x="114" y="42" width="10" height="16" rx="2" fill="#2a2a2e"/><rect x="116" y="46" width="6" height="1.6" fill="#6a6a70"/><circle cx="119" cy="53" r="1.8" fill="${s.f.staff ? '#3ac46a' : '#e0302a'}"/>`,
  slot: s => floor() + `<path d="M50 20a30 14 0 0 1 60 0z" fill="#c0202a"/><text x="80" y="17" font-size="7.4" text-anchor="middle" fill="${GOLD}" ${D}>LUCKY</text>` +
    `<rect x="48" y="20" width="64" height="68" rx="5" fill="#c8c8d0" stroke="#8a8a94"/><rect x="54" y="32" width="52" height="24" rx="2" fill="#2a2a2e"/>` +
    [0, 1, 2].map(i => `<rect x="${56 + i * 17}" y="34" width="14" height="20" fill="#fff"/>` + sym(s.f.card ? ['seven', 'cherry', 'bell'][i] : ['cherry', 'lemon', 'bar'][i], 63 + i * 17, 41)).join('') +
    `<rect x="70" y="60" width="20" height="8" rx="1" fill="${GOLD}"/><text x="80" y="66" font-size="5" text-anchor="middle" fill="${INK}" ${S} font-weight="700">No. 7</text><rect x="58" y="74" width="44" height="8" rx="2" fill="#6a6a74"/>` +
    `<path d="M112 46h8V22" stroke="#9a9aa4" stroke-width="3" fill="none"/><circle cx="120" cy="20" r="4.4" fill="#c0202a"/>` +
    (s.f.card ? rep(10, i => `<circle cx="${52 + i * 6.2}" cy="${24 + (i % 2) * 2}" r="1.6" fill="#ffe680"/>`) + `<text x="80" y="30" font-size="5.6" text-anchor="middle" fill="${RED}" ${D}>JACKPOT</text>` + rep(9, i => `<circle cx="${60 + (i * 7) % 42}" cy="${84 + (i % 3) * 2}" r="2.2" fill="${GOLD}" stroke="#8a6a20" stroke-width=".4"/>`) : ''),
  earpiece: () => `<rect width="160" height="110" fill="#1a1416"/><path d="M60 22c22-10 46 4 46 30 0 16-10 20-14 30-4 10-14 14-22 8" fill="${SKIN}" stroke="#b08a6a"/><path d="M74 34c12-6 22 2 22 14 0 8-6 10-8 16" stroke="#b08a6a" stroke-width="2.4" fill="none"/>` +
    `<circle cx="80" cy="52" r="4" fill="#e0c0a0" stroke="#8a6a50"/><path d="M80 56c2 14-6 24-2 36s8 14 6 18" stroke="#c8a888" stroke-width="1.2" fill="none"/>` +
    rep(3, i => `<path d="M${112 + i * 8} ${34 - i * 2}q6 18 0 36" stroke="${GOLD}" stroke-width="1.4" fill="none" opacity="${1 - i * .25}"/>`) +
    `<text x="12" y="20" font-size="7" fill="${GOLD}" ${D}>VERA</text><text x="12" y="94" font-size="4.6" fill="${CREAM}" ${S}>in the van,</text><text x="12" y="101" font-size="4.6" fill="${CREAM}" ${S}>two blocks east</text>`,
  tray: s => `<rect width="160" height="110" fill="#2a1a1e"/><ellipse cx="80" cy="66" rx="58" ry="22" fill="#b8bcc4" stroke="#8a8e96" stroke-width="2"/><ellipse cx="80" cy="64" rx="50" ry="17" fill="#d0d4da"/>` +
    (s.f.steak && !s.f.otis ? `<ellipse cx="80" cy="66" rx="30" ry="9" fill="#fff"/><path d="M52 64a28 24 0 0 1 56 0z" fill="#c8ccd4" stroke="#8a8e96"/><circle cx="80" cy="38" r="3" fill="#8a8e96"/><rect x="92" y="70" width="22" height="9" fill="#fff" transform="rotate(-8 103 74)"/><text x="103" y="76.4" font-size="4" text-anchor="middle" fill="${RED}" ${S} font-weight="700" transform="rotate(-8 103 74)">SECURITY</text>` :
      `<path d="M58 60l30-6 8 10-30 6z" fill="#fff" opacity=".9"/>`),
  plan: () => `<rect width="160" height="110" fill="${BLUE}"/>` + rep(10, i => `<path d="M${i * 16} 0v110" stroke="#ffffff14"/>`) + rep(7, i => `<path d="M0 ${i * 16}h160" stroke="#ffffff14"/>`) +
    `<text x="10" y="17" font-size="9" fill="#fff" ${D}>THE MARIGOLD JOB</text><path d="M10 21h96" stroke="#fff" stroke-width=".6"/>` +
    lines(['1 · THE FLOOR — lift Brack’s staff keycard', '2 · BACK OF HOUSE — loop the cameras', '3 · THE VAULT — the grid is invisible:', '      bring dust', '4 · THE DUKE’S BOX — and out the back'], 10, 34, 11, 5.4, '#fff') +
    `<text x="150" y="102" font-size="5" text-anchor="end" fill="${GOLD}" ${S}>(over)</text>`,
  planBack: () => `<rect width="160" height="110" fill="${BLUE}"/><text x="80" y="13" font-size="7" text-anchor="middle" fill="#fff" ${D}>THE CREW</text>` +
    [['VERA', 'the plan · the van', '#e8b070'], ['KIT', 'the hands · the bar', '#1a1210'], ['DUTCH', 'locks & wheels', '#c8a060'], ['YOU', 'the inside · a tray', '#5a3a22']].map(([n, r, h], i) => {
      const x = 22 + i * 39;
      return `<rect x="${x - 17}" y="18" width="34" height="52" fill="#ffffff10" stroke="#ffffff40"/><circle cx="${x}" cy="34" r="8" fill="${[SKIN, SKIN2, SKIN, SKIN3][i]}"/>` + (i === 1 ? hairL(x, 34, h) : hairS(x, 34, h)) +
        `<text x="${x}" y="56" font-size="6" text-anchor="middle" fill="#fff" ${S} font-weight="700">${n}</text><text x="${x}" y="64" font-size="3.6" text-anchor="middle" fill="${CREAM}" ${S}>${r}</text>`;
    }).join('') +
    lines(['Brack never leaves the floor unless money', 'falls out of something. — D.'], 10, 84, 9, 5.4, GOLD),
  matchbook: () => `<rect width="160" height="110" fill="#2a1a1e"/><rect x="40" y="14" width="80" height="84" rx="3" fill="${RED}" stroke="${GOLD}"/><rect x="40" y="80" width="80" height="18" fill="#5a0e1a"/>` +
    rep(10, i => `<ellipse cx="${80 + Math.cos(i * Math.PI / 5) * 10}" cy="${44 + Math.sin(i * Math.PI / 5) * 10}" rx="6" ry="3" fill="#f0a020" transform="rotate(${i * 36} ${80 + Math.cos(i * Math.PI / 5) * 10} ${44 + Math.sin(i * Math.PI / 5) * 10})"/>`) +
    `<circle cx="80" cy="44" r="6" fill="#c06010"/><text x="80" y="70" font-size="8" text-anchor="middle" fill="${GOLD}" ${D}>THE MARIGOLD</text><text x="150" y="104" font-size="5" text-anchor="end" fill="${GOLD}" ${S}>(over)</text>`,
  matchBack: () => `<rect width="160" height="110" fill="#f4ead2"/><rect x="6" y="6" width="148" height="98" fill="none" stroke="${RED}" stroke-width=".8"/>` +
    [['bell', 3], ['bar', 0], ['seven', 1], ['cherry', 2]].map(([k, n], i) => {
      const x = 26 + i * 36;
      return `<rect x="${x - 12}" y="22" width="24" height="26" rx="2" fill="#fff" stroke="#c8c0a8"/>` + sym(k, x, 32) +
        (n ? rep(n, j => `<circle cx="${x - (n - 1) * 3.5 + j * 7}" cy="58" r="2.2" fill="${INK}"/>`) : `<path d="M${x - 12} 22l24 26M${x + 12} 22l-24 26" stroke="${INK}" stroke-width="1.6"/>`);
    }).join('') +
    `<text x="80" y="80" font-size="8" text-anchor="middle" fill="${INK}" ${S} font-style="italic">No. 7 — reels by the dots.</text><text x="132" y="96" font-size="7" text-anchor="middle" fill="${INK}" font-style="italic" ${S}>— D.</text>`,
  keycard: () => `<rect width="160" height="110" fill="#2a1a1e"/><rect x="28" y="18" width="104" height="70" rx="6" fill="#fff"/><path d="M28 34V24a6 6 0 0 1 6-6h92a6 6 0 0 1 6 6v10z" fill="${RED}"/><text x="80" y="29.6" font-size="6.4" text-anchor="middle" fill="${GOLD}" ${D}>MARIGOLD · STAFF</text>` +
    `<rect x="36" y="40" width="26" height="34" fill="#d8d0c0"/><path d="M38 74c0-14 22-14 22 0z" fill="${BLK}"/><circle cx="49" cy="53" r="7.4" fill="${SKIN}"/>` + hairS(49, 53, '#2a2420') + face(49, 53, 'flat') +
    lines(['R. BRACK', 'PIT BOSS', 'ALL STAFF AREAS'], 68, 50, 8, 5.4) + `<rect x="28" y="80" width="104" height="4" fill="${INK}"/>`,
  security: s => back() + `<rect x="26" y="8" width="108" height="44" fill="#2a2e32"/>` +
    rep(6, i => { const x = 30 + (i % 3) * 35, y = 12 + Math.floor(i / 3) * 20; return `<rect x="${x}" y="${y}" width="31" height="17" fill="${s.f.loop ? '#3a4a4a' : '#4a5a5a'}"/><path d="M${x + 4} ${y + 14}l8-8 6 5 5-4 5 7" stroke="#8aa0a0" fill="none"/>` + (s.f.loop ? `<text x="${x + 27}" y="${y + 6}" font-size="3.4" text-anchor="end" fill="#e0302a" ${S}>LOOP</text>` : `<circle cx="${x + 27}" cy="${y + 4}" r="1.2" fill="#e0302a"/>`); }) +
    `<rect x="16" y="60" width="128" height="30" fill="#6a5a4a"/><rect x="24" y="54" width="36" height="8" fill="#3a3a3e"/><circle cx="32" cy="58" r="2.4" fill="#8a8a90"/><circle cx="52" cy="58" r="2.4" fill="#8a8a90"/>` +
    (s.f.otis ? `<rect x="96" y="48" width="22" height="24" rx="3" fill="#3a3a3e"/><text x="107" y="44" font-size="4.4" text-anchor="middle" fill="${INK}" ${S}>(back in 20)</text>` :
      `<rect x="96" y="48" width="22" height="24" rx="3" fill="#3a3a3e"/>` + who(107, 46, SKIN3, hairS(107, 46, '#1a1210'), '#6a5030', 'flat') + `<rect x="99" y="62" width="16" height="4" fill="${GOLD}"/>`),
  office: s => back() + `<rect x="50" y="14" width="60" height="76" fill="#5a3418" stroke="#3a2010" stroke-width="2"/>` + (s.f.desk ? `<path d="M50 14l12 5v66l-12 5z" fill="#2a1a10"/><rect x="62" y="19" width="48" height="71" fill="#1a1010"/>` : '') +
    `<rect x="64" y="28" width="32" height="10" fill="${GOLD}"/><text x="80" y="35.4" font-size="5.6" text-anchor="middle" fill="${INK}" ${D}>A. VANCE</text><circle cx="102" cy="56" r="2.6" fill="${GOLD}"/>` +
    `<path d="M128 10h14l-2 6h-10z" fill="#3a3a3e"/><rect x="126" y="15" width="16" height="9" rx="2" fill="#4a4a4e"/><circle cx="130" cy="19.5" r="2.6" fill="#1a1a1e"/><circle cx="139" cy="18" r="1.2" fill="${s.f.loop ? '#3ac46a' : '#e0302a'}"/>`,
  vaultDoor: s => steel() + (s.f.vault ? `<circle cx="70" cy="56" r="40" fill="#14161a"/><path d="M70 22h12v68H70z" fill="#1e2024"/>` + `<ellipse cx="124" cy="56" rx="14" ry="40" fill="#9aa0a8" stroke="#5a6068" stroke-width="2"/><ellipse cx="124" cy="56" rx="6" ry="16" fill="#6a7078"/>` :
    `<circle cx="80" cy="56" r="42" fill="#9aa0a8" stroke="#5a6068" stroke-width="3"/><circle cx="80" cy="56" r="34" fill="#b0b6be"/>` + rep(12, i => `<circle cx="${80 + Math.cos(i * Math.PI / 6) * 38}" cy="${56 + Math.sin(i * Math.PI / 6) * 38}" r="2" fill="#6a7078"/>`) +
    `<circle cx="80" cy="56" r="14" fill="#d8dce0" stroke="#5a6068"/>` + rep(20, i => `<path d="M${80 + Math.cos(i * Math.PI / 10) * 11} ${56 + Math.sin(i * Math.PI / 10) * 11}L${80 + Math.cos(i * Math.PI / 10) * 14} ${56 + Math.sin(i * Math.PI / 10) * 14}" stroke="${INK}" stroke-width=".6"/>`) +
    `<circle cx="80" cy="56" r="4" fill="${GOLD}"/><path d="M80 40v-4" stroke="#c0202a" stroke-width="1.4"/>` + rep(4, i => `<path d="M${80 + Math.cos(i * Math.PI / 2 + .8) * 22} ${56 + Math.sin(i * Math.PI / 2 + .8) * 22}l${Math.cos(i * Math.PI / 2 + .8) * 9} ${Math.sin(i * Math.PI / 2 + .8) * 9}" stroke="#5a6068" stroke-width="3" stroke-linecap="round"/>`)),
  kitchen: s => back() + `<rect y="60" width="160" height="30" fill="#b8bcc4"/><rect y="56" width="160" height="5" fill="#d8dce0"/>` + rep(4, i => `<path d="M${22 + i * 38} 0v22" stroke="#4a4a4e"/><path d="M${14 + i * 38} 22h16l-3 6h-10z" fill="#3a3a3e"/><path d="M${16 + i * 38} 28l-6 26h36l-6-26z" fill="#ffa040" opacity=".14"/>`) +
    `<path d="M10 36h140" stroke="#8a8e96" stroke-width="1.4"/>` + rep(5, i => `<rect x="${16 + i * 26}" y="36" width="14" height="16" fill="#fff" stroke="#c8c8c8" transform="rotate(${(i % 2) * 4 - 2} ${23 + i * 26} 36)"/>`) +
    who(124, 58, SKIN2, `<rect x="114" y="34" width="20" height="14" rx="6" fill="#fff"/>`, '#f4f4f0', 'o') +
    (s.f.steak ? '' : `<ellipse cx="62" cy="58" rx="16" ry="4" fill="#fff"/><path d="M48 57a14 11 0 0 1 28 0z" fill="#c8ccd4" stroke="#8a8e96"/><rect x="56" y="63" width="18" height="7" fill="#fff"/><text x="65" y="68" font-size="3.4" text-anchor="middle" fill="${RED}" ${S} font-weight="700">SECURITY</text>`) +
    (s.f.flour ? '' : `<path d="M14 88v-18q0-4 4-4h12q4 0 4 4v18z" fill="#f0ead8" stroke="#b8b0a0"/><text x="24" y="80" font-size="4" text-anchor="middle" fill="${INK}" ${S} font-weight="700">FLOUR</text>`),
  lucky: () => `<rect width="160" height="110" fill="#3a0c16"/>` + luckyArt(),
  flour: () => `<rect width="160" height="110" fill="#2a1a1e"/><path d="M50 96V36q0-10 10-12l4-10h32l4 10q10 2 10 12v60z" fill="#f0ead8" stroke="#b8b0a0" stroke-width="1.4"/><path d="M64 14q16 6 32 0" stroke="#b8b0a0" fill="none"/>` +
    `<text x="80" y="58" font-size="10" text-anchor="middle" fill="${RED}" ${D}>FLOUR</text><text x="80" y="70" font-size="5" text-anchor="middle" fill="${INK}" ${S}>ALL PURPOSE · 5 LB</text>` + rep(14, i => `<circle cx="${40 + (i * 37) % 84}" cy="${96 + (i * 7) % 10}" r="${.8 + (i % 3) * .4}" fill="#fff" opacity=".7"/>`),
  boxKey: () => `<rect width="160" height="110" fill="#2a1a1e"/><circle cx="40" cy="44" r="12" fill="none" stroke="${GOLD}" stroke-width="4"/><path d="M52 44h56v6h-5v7h-5v-7h-5v5h-5v-5H52z" fill="${GOLD}"/>` +
    `<path d="M32 54l-8 22" stroke="#c8c0a8" stroke-width=".8"/><g transform="rotate(-14 26 82)"><rect x="8" y="72" width="40" height="22" rx="2" fill="#f4ead2" stroke="#c8c0a8"/><circle cx="13" cy="83" r="1.6" fill="#2a1a1e"/><text x="30" y="80.4" font-size="4.4" text-anchor="middle" fill="${RED}" ${D}>MARIGOLD</text><text x="30" y="89" font-size="6" text-anchor="middle" fill="${INK}" ${D}>AV</text></g>` +
    `<text x="150" y="104" font-size="5" text-anchor="end" fill="${GOLD}" ${S}>(over)</text>`,
  boxKeyBack: () => `<rect width="160" height="110" fill="#2a1a1e"/><g transform="rotate(4 80 55)"><rect x="34" y="22" width="92" height="64" rx="4" fill="#f4ead2" stroke="#c8c0a8" stroke-width="1.4"/><circle cx="44" cy="54" r="3" fill="#2a1a1e"/>` +
    `<text x="88" y="70" font-size="40" text-anchor="middle" fill="#c0202a">♦</text><text x="112" y="70" font-size="24" text-anchor="middle" fill="${INK}" ${D}>5</text><text x="80" y="80" font-size="4" text-anchor="middle" fill="${INK}" ${S}>(row, then column)</text></g>`,
  lasers: s => steel() + `<rect y="88" width="160" height="22" fill="#3a3e44"/>` + (s.f.dust ? rep(40, i => `<circle cx="${(i * 41) % 158 + 1}" cy="${(i * 23) % 84 + 4}" r=".9" fill="#fff" opacity=".35"/>`) : '') +
    FRAMES.map(([d, k], i) => { const x = 6 + i * 38; return `<rect x="${x}" y="22" width="32" height="64" fill="#1e2024" stroke="#8a9098" stroke-width="2"/><text x="${x + 16}" y="16" font-size="6" text-anchor="middle" fill="${CREAM}" ${S} font-weight="700">${d}</text>` +
      (s.f.dust ? `<g opacity="${s.f.lasers ? .25 : 1}">${beams(x, k)}</g>` : `<text x="${x + 16}" y="58" font-size="12" text-anchor="middle" fill="#5a6068" ${D}>?</text>`); }).join('') +
    `<text x="80" y="102" font-size="4.6" text-anchor="middle" fill="${CREAM}" ${S}>${s.f.dust ? 'DISTANCE FROM THE DOOR' : 'THE AIR IS PERFECTLY CLEAR'}</text>`,
  boxes: s => steel() + rep(6, c => `<text x="${36 + c * 21}" y="15" font-size="6" text-anchor="middle" fill="${CREAM}" ${S} font-weight="700">${c + 1}</text>`) +
    SUITS.map(([g, col], r) => `<text x="14" y="${33 + r * 20}" font-size="10" text-anchor="middle" fill="${col === INK ? CREAM : '#ff5a5a'}">${g}</text>` +
      rep(6, c => { const x = 26 + c * 21, y = 20 + r * 20, open = s.done && r === 2 && c === 4; return `<rect x="${x}" y="${y}" width="20" height="19" fill="${open ? '#14161a' : '#b0b6be'}" stroke="#5a6068"/>` + (open ? `<rect x="${x + 3}" y="${y + 6}" width="14" height="10" fill="#f4ead2"/>` :
        `<rect x="${x + 4}" y="${y + 3}" width="12" height="6" fill="${GOLD}"/><text x="${x + 10}" y="${y + 7.8}" font-size="4.6" text-anchor="middle" fill="${INK}" ${S} font-weight="700">${pad(BOXNO[r][c])}</text><circle cx="${x + 10}" cy="${y + 14}" r="1.6" fill="#3a3e44"/>`); })).join(''),
  cover: () => `<rect width="160" height="110" fill="#0e0a1a"/>` + rep(16, i => `<circle cx="${(i * 37) % 156 + 2}" cy="${(i * 13) % 30 + 3}" r=".7" fill="#fff" opacity=".6"/>`) +
    `<rect x="24" y="40" width="112" height="56" fill="#2a1420"/>` + rep(12, i => `<rect x="${30 + (i % 6) * 18}" y="${62 + Math.floor(i / 6) * 14}" width="10" height="7" fill="#ffcf6a" opacity="${.4 + (i % 3) * .2}"/>`) +
    `<rect x="34" y="28" width="92" height="22" rx="4" fill="#1a0a12" stroke="${GOLD}" stroke-width="1.4"/><text x="80" y="44" font-size="13" text-anchor="middle" fill="#ff6a7a" ${D}>MARIGOLD</text>` +
    rep(10, i => `<ellipse cx="${80 + Math.cos(i * Math.PI / 5) * 6}" cy="${18 + Math.sin(i * Math.PI / 5) * 6}" rx="4" ry="2" fill="#ffb030" transform="rotate(${i * 36} ${80 + Math.cos(i * Math.PI / 5) * 6} ${18 + Math.sin(i * Math.PI / 5) * 6})"/>`) +
    `<circle cx="80" cy="18" r="3.4" fill="#ff6a20"/><rect y="96" width="160" height="14" fill="#1a141a"/><path d="M0 100h160" stroke="${GOLD}" stroke-width=".6" stroke-dasharray="6 6"/>`,
  dawn: () => `<rect width="160" height="110" fill="#f0a870"/><rect width="160" height="44" fill="#6a7ab0"/><rect y="44" width="160" height="18" fill="#e89a6a"/><circle cx="118" cy="64" r="14" fill="#ffe0a0"/>` +
    `<path d="M0 64l30-12 24 8 30-14 26 10 22-6 28 12v8H0z" fill="#8a4a4a"/><rect y="70" width="160" height="40" fill="#c8945a"/><path d="M80 70L40 110h80z" fill="#4a4a4e"/><path d="M80 74v6M80 86v8M80 100v10" stroke="${GOLD}" stroke-width="1.4"/>` +
    `<rect x="62" y="74" width="34" height="16" rx="2" fill="#e8e4da"/><rect x="88" y="78" width="10" height="12" rx="2" fill="#e8e4da"/><rect x="90" y="80" width="6" height="5" fill="#9ab0c8"/><text x="76" y="84" font-size="4.6" text-anchor="middle" fill="${BLUE}" ${S} font-weight="700">LAUNDRY</text>` +
    `<circle cx="70" cy="91" r="3" fill="${INK}"/><circle cx="92" cy="91" r="3" fill="${INK}"/>`
};

/* Vera, in your ear: a nudge toward the next thing to do */
const nudge = (f, g) => !f.kit ? 'Vera, in your ear: “Kit’s at the bar. Go and take her order.”' :
  !f.card ? 'Vera: “Brack only moves when money falls out of something. Dutch rigged machine seven, and Kit gave you the how.”' :
  !f.staff ? 'Vera: “You’ve got Brack’s keycard. Staff door. Walk, don’t run.”' :
  !f.steak && !f.otis ? 'Vera: “Security’s dinner is sitting at the kitchen pass. You’re a waiter. Bring a tray.”' :
  !f.otis ? 'Vera: “Otis doesn’t leave his post without his dinner. Take it to him.”' :
  !f.loop ? 'Vera: “Otis is on his break. Loop the cameras: patch the tape deck into the monitors.”' :
  !f.desk ? 'Vera: “Cameras are looping. Vance’s office. He never locks it. Nobody would dare.”' :
  !f.combo ? 'Vera: “The Duke plays table three every night, same four squares. That lucky card of his has holes in it for a reason.”' :
  !f.vault ? 'Vera: “Four numbers. The vault door, end of the corridor.”' :
  !f.dust && !f.flour ? 'Vera: “The grid is invisible. You need something in the air to see it. Kitchens are full of the stuff.”' :
  !f.dust ? 'Vera: “Shake the flour out over the corridor. All the way down.”' :
  !f.lasers ? 'Vera: “Four frames. Take them nearest first.”' :
  'Vera: “The Duke’s key opens the Duke’s box. The tag says which.”';
const nm = c => /^(Kit|Mr\.|Vera)/.test(c.t) ? c.t : 'the ' + c.t.replace(/^The /, '').replace(/^./, x => x.toLowerCase());

/* ---------- story-only sounds ---------- */
SFX.jackpot = () => { [0, .1, .2, .3, .4, .5, .6, .7].forEach((t, i) => tone([1320, 1568, 1760, 2093][i % 4], t, .12, 'square', .025)); [.3, .45, .6, .75, .9, 1.05].forEach(t => tone(3200 + Math.random() * 800, t, .08, 'sine', .02)); };
SFX.reel = () => [0, .05, .1, .15, .2].forEach(t => noise(t, .02, .06, 1800, 2));
SFX.dial = () => [0, .08, .16, .24].forEach(t => noise(t, .012, .12, 3000, 4));
SFX.zap = () => tone(1800, 0, .35, 'sawtooth', .02, 300);
SFX.radio = () => { noise(0, .18, .05, 2400, 1.2, 'bandpass'); tone(1200, .2, .06, 'sine', .02); };
SFX.whirr = () => { tone(220, 0, .9, 'sawtooth', .01, 440); noise(0, .9, .02, 900, .8); };

CardEscape.run({
  id: 'marigold-job',
  title: 'The Marigold Job',
  tagline: 'A casino heist played with cards',
  logo: '<svg viewBox="0 0 64 56" aria-hidden="true"><circle cx="32" cy="26" r="20" fill="#7a1424" stroke="#d4a84a" stroke-width="3"/><circle cx="32" cy="26" r="20" fill="none" stroke="#f4ead2" stroke-width="3" stroke-dasharray="4 6.5"/><text x="32" y="33" font-size="20" text-anchor="middle" font-family="Limelight, serif" fill="#d4a84a">M</text></svg>',
  saveVersion: 2,
  mistakeWord: 'slips',
  mistakeNoun: 'made',
  ratingName: 'aces',
  kinds: { crew: 'Crew' },
  par: { mistakes: 3, hints: 4, minutes: 25 },
  noEffect: (a, b) => b.t === 'Earpiece' ? `You murmur a description of ${nm(a)} into your collar. Vera: “Lovely. Now do something with it.”` :
    `You try ${nm(a)} with ${nm(b)}. Nothing. You straighten your jacket and look busy, the way waiters do.`,

  // Background sound: layers chosen from the game state (see engine.js, "ambience").
  ambienceVolume: 1.4,
  ambience: s => s.done ? [
    { id: 'road', type: 'noise', color: 'brown', freq: 260, gain: .07, swell: { rate: .05, depth: .3 } },
    { id: 'radio', type: 'drone', notes: [220, 277, 330], wave: 'triangle', freq: 900, gain: .006, detune: 6 }
  ] : [
    s.sc === 'A' && { id: 'crowd', type: 'noise', color: 'pink', filter: 'bandpass', freq: 520, q: .9, gain: .06, swell: { rate: .2, depth: .35 } },
    s.sc === 'A' && { id: 'slots', type: 'events', every: [1.5, 4], play: tone => { const b = 900 + Math.random() * 900; [0, .09, .18].forEach((t, i) => tone(b * (1 + i * .25), t, .1, 'square', .004)); } },
    s.sc === 'A' && { id: 'piano', type: 'events', every: [1.2, 3], play: tone => { const ch = [[220, 277, 330, 415], [247, 311, 370, 466], [196, 247, 294, 370]][Math.floor(Math.random() * 3)]; ch.forEach((f, i) => tone(f, i * .04, 1.6, 'triangle', .006)); } },
    s.sc === 'A' && { id: 'chips', type: 'events', every: [3, 7], play: (tone, noise) => [0, .06, .1].forEach(t => noise(t, .02, .05, 4200, 3)) },
    s.sc === 'B' && { id: 'hum', type: 'drone', notes: [120, 240], wave: 'sawtooth', freq: 400, gain: .006 },
    s.sc === 'B' && { id: 'kitchen', type: 'events', every: [2, 6], play: (tone, noise) => { noise(0, .3, .03, 2600, 1); tone(2400 + Math.random() * 600, .1, .2, 'sine', .006); } },
    s.sc === 'C' && { id: 'vault', type: 'noise', color: 'brown', freq: 160, gain: .07 },
    s.sc === 'C' && !s.f.lasers && { id: 'grid', type: 'drone', notes: [880, 884], wave: 'sine', freq: 2000, gain: .004 },
    { id: 'pulse', type: 'drone', notes: [55, 82.5], wave: 'triangle', freq: 300, gain: .012 }
  ],

  start: { scene: 'A', dealt: [2, 3, 4, 5, 6, 7, 8, 9], hand: [7, 8, 9], say: 'Eleven forty, New Year’s Eve. The Marigold is packed, the band is loud, and you are carrying a tray of champagne nobody ordered. Vera’s voice, in your ear: “Evening, waiter. Let’s begin.”' },

  scenes: {
    A: { name: 'The floor', cards: [2, 3, 4, 5, 6], desc: 'The casino floor: red velvet, gold paint, the wheel and the slots, and Mr. Brack watching all of it.' },
    B: { name: 'Back of house', cards: [12, 13, 14, 15], desc: 'Behind the staff door: the kitchen pass, the security office, the owner’s office, and a corridor that ends at the vault.', open: s => s.f.staff },
    C: { name: 'The vault', cards: [19, 20], desc: 'Inside the vault: a long steel corridor, and at the end of it, a wall of deposit boxes.', open: s => s.f.vault }
  },

  cards: {
    2: { k: 'loc', t: 'Roulette table', art: A.roulette, d: 'Table three. The croupier says the Duke plays here every night, and always bets the same four squares, in the same order, for luck.', chip: s => s.f.combo && ['ok', 'Read'] },
    3: { k: 'loc', t: 'Mr. Brack', art: A.brack, d: s => s.f.card ? 'Mr. Brack, pit boss, back at his post and none the wiser. His belt is one keycard lighter.' : 'Mr. Brack, pit boss. He sees everything on this floor and moves for nothing. His staff keycard is clipped to his belt.', chip: s => s.f.card && ['ok', 'Lifted'] },
    4: { k: 'loc', t: 'Kit', art: A.kit, d: s => s.f.kit ? 'Kit, at the bar, nursing the same martini. Ready when you are.' : 'A woman in green at the end of the bar: Kit, the crew’s pickpocket. She has not looked at you once, which is how you know she is working.', chip: s => s.f.card && ['ok', 'Done'] },
    5: { k: 'loc', t: 'Staff door', art: A.staffDoor, d: s => s.f.staff ? 'The staff door, open onto the back of house.' : 'A door marked STAFF ONLY, with a card reader. Even waiters need a manager’s card after ten.', chip: s => s.f.staff ? ['ok', 'Open'] : ['', 'Locked'] },
    6: { k: 'loc', t: 'Machine seven', art: A.slot, d: s => s.f.card ? 'Machine seven, still ringing, still paying, surrounded by a delighted crowd.' : 'A slot machine, No. 7, with three reels. Dutch spent an hour inside it this afternoon, posing as the repair man, and left its reel drums loose.', chip: s => s.f.card && ['ok', 'Jackpot'] },
    7: { k: 'crew', t: 'Earpiece', art: A.earpiece, d: 'A flesh-coloured earpiece. Vera is on the other end, in a van two blocks east, with the blueprints.' },
    8: { k: 'item', t: 'Silver tray', art: A.tray, d: s => s.f.steak && !s.f.otis ? 'Your tray, with a covered plate: a steak, well done, for SECURITY.' : 'A silver tray. Nobody looks twice at someone carrying one.' },
    9: { k: 'clue', t: 'The plan', art: A.plan, d: 'Vera’s plan, folded small.', back: { art: A.planBack, d: 'The crew, and a note from Dutch.' } },
    10: { k: 'clue', t: 'Matchbook', art: A.matchbook, d: 'A Marigold matchbook. Kit slid it across the bar.', back: { art: A.matchBack, d: 'Dutch’s note inside the cover: four reel symbols, with dots.' } },
    11: { k: 'item', t: 'Staff keycard', art: A.keycard, d: 'Mr. Brack’s staff keycard. All staff areas.' },
    12: { k: 'loc', t: 'Security office', art: A.security, d: s => s.f.loop ? 'The security office, empty. Every monitor shows the same quiet minute of tape, over and over.' : s.f.otis ? 'The security office, empty. Otis has gone to eat his steak in front of the break-room TV. The tape deck sits under the monitors.' : 'The security office. Otis, the night guard, is watching six monitors and the clock. He has not eaten since six.', chip: s => s.f.loop ? ['ok', 'Looped'] : s.f.otis && ['', 'Empty'] },
    13: { k: 'loc', t: 'Vance’s office', art: A.office, d: s => s.f.desk ? 'The Duke’s office. You put everything back where it was. Almost everything.' : 'The office of Augustin Vance, owner, called the Duke. A camera watches the door.', chip: s => s.f.desk && ['ok', 'Searched'] },
    14: { k: 'loc', t: 'Vault door', art: A.vaultDoor, d: s => s.f.vault ? 'The vault door, standing open.' : 'The vault door at the end of the corridor. One dial, four numbers. Only the Duke knows them.', chip: s => s.f.vault ? ['ok', 'Open'] : ['', 'Locked'] },
    15: { k: 'loc', t: 'Kitchen pass', art: A.kitchen, d: s => s.f.steak ? 'The kitchen pass. Chef has stopped shouting about the security order.' : 'The kitchen pass, under the heat lamps. A covered plate marked SECURITY has been waiting for a waiter for ten minutes, and Chef is not happy about it.', chip: s => s.f.steak && ['ok', 'Picked up'] },
    16: { k: 'item', t: 'Lucky card', art: A.lucky, d: 'A brass-edged card from the Duke’s desk, with four holes punched in it, numbered #1 to #4. It is about the size of a table layout.',
      overlay: { on: 2, art: luckyArt, pivot: [80, 55], start: { x: 22, y: -12, r: 180 }, tol: 3, prompt: 'Turn the lucky card the right way up and line it up with the edges of the table layout.', ok: g => { g.f.combo = 1; g.sfx('good'); g.say('Through the four holes, in order: #1 shows 9, #2 shows 1, #3 shows 7, #4 shows 3. The Duke’s lucky squares.'); } } },
    17: { k: 'item', t: 'Bag of flour', art: A.flour, d: 'Five pounds of flour from the kitchen pantry.', pick: 'Shake it over a card…',
      reveal: { on: 19, art: grid, r: 26, tint: '#ffffff', dark: .5, at: [139, 55], within: 16, prompt: 'Shake the flour out slowly and walk the cloud down the corridor, all the way to the last frame.', ok: g => { g.sfx('pour'); g.f.dust = 1; g.drop(17); g.say('The cloud drifts the length of the corridor, and the grid shows in it: red beams across four steel frames, each one with a single way through.'); } } },
    18: { k: 'item', t: 'Box key', art: A.boxKey, d: 'A small brass key from the Duke’s cigar box, with a paper tag.', back: { art: A.boxKeyBack, d: 'The back of the tag: a red diamond and a 5.' } },
    19: { k: 'loc', t: 'Laser corridor', art: A.lasers, d: s => s.f.lasers ? 'The laser corridor, behind you now.' : s.f.dust ? 'Flour hangs in the air, and in it the beams show red: four frames across the corridor, each with one gap.' : 'A long steel corridor with four empty steel frames across it. The air looks perfectly clear.', chip: s => s.f.lasers ? ['ok', 'Crossed'] : s.f.dust && ['', 'Visible'] },
    20: { k: 'loc', t: 'Deposit boxes', art: A.boxes, d: 'A wall of numbered deposit boxes, in four rows marked by card suit and six columns. One of them is the Duke’s.', chip: s => s.done && ['ok', 'Open'] }
  },

  panels: {
    2: s => !s.f.combo && { type: 'button', label: 'Watch the wheel', run: g => { g.sfx('reel'); g.say('The ball rattles round and drops into 17. “The Duke plays this table every night,” the croupier murmurs. “Same four squares, same order. Never wins. Never changes them.”'); } },
    3: s => !s.f.card && { type: 'button', label: 'Offer Mr. Brack a drink', run: g => { g.sfx('nope'); g.say('“I’m working,” says Brack. His eyes never leave the floor, and the keycard never leaves his belt.'); } },
    4: s => !s.f.kit ? { type: 'button', label: 'Take her order', run: g => { g.f.kit = 1; g.deal([10]); g.say('“A gimlet, please.” Then, lower: “I can lift Brack’s card, but he has to look away. Dutch rigged machine seven this afternoon. Make it pay out, and every eye in the room goes to it.” She slides you a matchbook. “Dutch’s instructions.”'); } } :
      !s.f.card && { type: 'button', label: 'Check on Kit', run: g => { g.say('Kit lifts her glass a quarter of an inch. She is waiting for your distraction.'); } },
    5: s => s.sc === 'A' && (s.f.staff ? { type: 'goto', label: 'Go through to the back', scene: 'B' } : { type: 'button', label: 'Try the door', run: g => { g.sfx('nope'); g.say('The reader blinks red. After ten, the staff door needs a manager’s card.'); } }),
    6: s => !s.f.card && (!s.f.kit ? { type: 'button', label: 'Play a quarter', run: g => { g.sfx('reel'); g.say('Lemon, cherry, bar. Brack frowns at a waiter playing the slots. Vera: “Not yet. That machine is our distraction. Talk to Kit first.”'); } } :
      { type: 'arrange', art: drums, strips: 3, start: [1, 2, 0], okSound: 'reel', prompt: 'Dutch left the three reel drums loose. Reseat them so the payline reads the way his note says.',
        ok: g => { g.sfx('jackpot'); g.f.card = 1; g.deal([11]); g.say('Seven, cherry, bell. Machine seven goes off like a fire alarm and quarters pour onto the carpet. Every head turns. Brack pushes through the crowd, and Kit stumbles into him, apologising. A minute later, passing behind you, she drops something on your tray: Brack’s keycard.'); } }),
    7: s => !s.done && { type: 'button', label: 'Ask Vera', run: g => { g.sfx('radio'); g.say(nudge(g.f, g)); } },
    12: s => !s.f.otis ? { type: 'button', label: 'Knock', run: g => { g.sfx('nope'); g.say('Otis opens the door a crack. “Where’s my steak? Two hours I’ve been waiting. Nobody comes in here until my steak comes.” The door shuts.'); } } :
      !s.f.loop && { type: 'button', label: 'Patch the tape deck into the monitors',
        run: g => { g.sfx('whirr'); g.f.loop = 1; g.say('The tape whirrs. On every monitor, the same quiet minute begins again: empty corridors, a closed office door. Vera: “Beautiful. You’re a ghost.”'); } },
    13: s => !s.f.desk && (!s.f.loop ? { type: 'button', label: 'Try the door', run: g => { g.sfx('nope'); g.say('The camera above the door blinks red. Vera: “Not on camera. Loop the feed first.”'); } } :
      { type: 'button', label: 'Slip inside', run: g => { g.sfx('door'); g.f.desk = 1; g.deal([16, 18]); g.say('The Duke never locks his door; nobody would dare. On the desk, under a glass paperweight: a brass-edged card with four holes punched in it. In the cigar box, under the cigars: a small brass key on a paper tag.'); } }),
    14: s => s.sc === 'B' && (s.f.vault ? { type: 'goto', label: 'Go into the vault', scene: 'C' } :
      { type: 'code', chars: 'digits', answer: '9173', prompt: 'The vault dial. Four numbers.', tryLabel: 'Pull the handle', fail: 'The handle does not move. A small light above the door blinks once. Vera, very quietly: “That’s one. Don’t make it three.”',
        ok: g => { g.sfx('dial'); g.sfx('door'); g.f.vault = 1; g.scene('C'); g.deal([19, 20], false); g.say('Nine, one, seven, three. Somewhere inside the door, bolts slide back, one after another. The door swings open on a long steel corridor.'); } }),
    15: s => !s.f.flour && { type: 'button', label: 'Raid the pantry', run: g => { g.f.flour = 1; g.deal([17]); g.say('While Chef is shouting at the grill, you take a bag of flour from the pantry shelf. Nobody asks why. Waiters carry strange things.'); } },
    19: s => !s.f.lasers && (!s.f.dust ? { type: 'button', label: 'Walk in', run: g => { g.sfx('radio'); g.say('Vera: “Stop. There’s a grid in there. You can’t see it, but it can see you. Put something in the air.”'); } } :
      { type: 'sequence', prompt: 'Cross the grid: one move for each frame, nearest frame first.', options: [{ id: 'crawl', label: 'Crawl under', sfx: 'click' }, { id: 'jump', label: 'Jump over', sfx: 'click' }, { id: 'dive', label: 'Dive through the middle', sfx: 'click' }, { id: 'side', label: 'Sidestep right', sfx: 'click' }], answer: ['jump', 'side', 'crawl', 'dive'],
        fail: 'A beam brushes your sleeve. The grid chirps, and resets: Dutch’s bypass gives you one reset a night, and now you have used it. Back to the door.',
        ok: g => { g.sfx('zap'); g.f.lasers = 1; g.say('Over, aside, under, through. You land on the far side with flour in your hair and not a beam touched. Vera lets out a breath you can hear.'); } }),
    20: s => !s.done && (!s.f.lasers ? { type: 'button', label: 'Reach the boxes', run: g => { g.sfx('nope'); g.say('The boxes are at the far end of the corridor, on the other side of the grid.'); } } :
      { type: 'search', prompt: 'Which box is the Duke’s? Tap it to try the key.', spots: [{ x: 120, y: 69, r: 9, sfx: 'click' }], tries: 2, nothing: 'The key does not turn. You ease it out, very gently.', fail: 'Another wrong lock. Something in the wall ticks, once. Vera: “Read the tag, waiter.”',
        ok: g => g.win() })
  },

  uses: {
    '11>5': g => { if (g.f.staff) return g.say('Already open.'); g.sfx('door'); g.f.staff = 1; g.drop(11); g.scene('B'); g.deal([12, 13, 14, 15], false); g.say('The reader blinks green. Behind the staff door the music drops away, and the air smells of fryer oil and floor polish.'); },
    '8>15': g => { if (g.f.steak) return g.say('Your tray is already full.'); g.sfx('click'); g.f.steak = 1; g.say('“FINALLY,” says Chef, and slams the covered plate onto your tray. “Security. Go. Before he calls again.”'); },
    '8>12': g => { if (g.f.otis) return g.say('Otis is already eating.'); if (!g.f.steak) { g.sfx('nope'); return g.say('Otis lifts the empty tray’s napkin and looks at you. “Is this a joke?”'); } g.sfx('door'); g.f.otis = 1; g.say('Otis takes the plate in both hands like a holy relic. “The break room has a TV,” he says, mostly to himself, and he is gone. The security office is empty.'); },
    '8>3': g => { g.sfx('nope'); g.say('Brack waves the tray away without looking at it.'); },
    '18>20': g => { g.say(g.f.lasers ? 'Every box has a lock just like it. The tag on the key says which one is the Duke’s.' : 'The boxes are beyond the grid.'); },
    '11>14': g => { g.sfx('nope'); g.say('The vault doesn’t take keycards. It takes four numbers.'); },
    '18>14': g => { g.sfx('nope'); g.say('Too small by a mile. That key is for something inside.'); },
    '10>6': g => { g.say('Dutch’s note is inside the matchbook cover. Turn it over to read it.'); },
    '11>3': g => { g.sfx('bad'); g.miss('You start towards Brack with his own keycard in your hand, then think better of it. He looks at you for a long, long second.'); }
  },

  hints: {
    4: ['Kit is at the bar. Go and take her order.'],
    6: ['Turn the matchbook over. Dutch drew the reels.', 'Each symbol has dots under it. The dots say which reel it belongs on: one dot for the left reel. The crossed-out one is not used.', 'Left to right: seven, cherry, bell. Tap two drums to swap them.'],
    5: ['Use Brack’s keycard on the staff door.'],
    15: ['The security office is waiting for its dinner. Put your tray on the kitchen pass.', 'While you are here, the pantry has flour. The plan says the vault grid is invisible without dust.'],
    12: ['Otis won’t leave until he gets his steak. Take the tray to him.', 'Then patch the tape deck into the monitors.'],
    13: ['With the cameras looping, you can slip into Vance’s office.'],
    2: ['The Duke always bets the same four squares on this table. His lucky card has four holes.', 'Drag the lucky card onto the roulette table, turn it the right way up and line it up with the layout. Read the numbers through #1 to #4.', '9, 1, 7, 3.'],
    14: ['The vault code is the Duke’s four lucky squares, in order.', '9173.'],
    19: ['The beams are invisible. Use the bag of flour on the corridor and sweep the cloud all the way to the far frame.', 'Each frame has one gap. Take the frames in order of distance from the door, 2 m first.', 'Jump over, sidestep right, crawl under, dive through the middle.'],
    20: ['Turn the box key over. The tag gives a row and a column.', 'The red diamond row, column 5.', 'Box 47: third row down, fifth column. Tap it.']
  },
  solved: { 4: s => s.f.kit, 6: s => s.f.card, 5: s => s.f.staff, 15: s => s.f.steak && s.f.flour, 12: s => s.f.loop, 13: s => s.f.desk, 2: s => s.f.combo, 14: s => s.f.vault, 19: s => s.f.lasers, 20: s => s.done },

  intro: {
    art: A.cover,
    title: 'The Marigold Job',
    text: 'Pallas Springs, 1967. Augustin Vance, the Duke, owns the Marigold Casino, and through it half the town: the deeds and debts of every family who ever owed him, locked in a deposit box in his vault. Tonight, New Year’s Eve, a crew of four is going to empty that box. You are the one on the inside, in a waiter’s jacket. Vera has the plan. Kit has the hands. Dutch has the truck. You have a tray.',
    how: [
      ['M3 5h9v14H3zM12 9l6-3 3 12-6 3z', 'Tap a card to look closer. Some cards can be turned over, rotated, or laid over another card.'],
      ['M4 12h12M12 6l6 6-6 6', 'Drag a card from your hand onto another card to use them together. Vera is in your ear: ask her when you are stuck.'],
      ['M12 3a5 5 0 0 1 5 5c0 4-5 5-5 9 0-4-5-5-5-9a5 5 0 0 1 5-5z', 'Wrong moves count as slips. Each hint adds one to your count.']
    ],
    button: 'Pick up the tray'
  },
  end: {
    no: 21, title: 'Last call', art: A.dawn,
    text: 'Box 47 opens. Inside, in neat bundles tied with ribbon: the deeds, the debts and the IOUs of half of Pallas Springs. You leave the Duke a single marigold in their place. Out through the laundry, into Dutch’s truck, and away as the crowd upstairs counts down to midnight. By dawn you are forty miles out, Kit is asleep against the window, and the papers are on their way home, one family at a time. Vera, in your ear, one last time: “Nice work, waiter.”'
  }
});
