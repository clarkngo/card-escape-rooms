/*
  Mandatory Fun: an office-comedy story for the Card Escape engine.
  Your first day temping at Bondwell Adhesives, Fenwick branch. A documentary crew is following the office,
  and at 4:55 on a Friday the branch manager chains the front door for his home-made team-building escape room.
  The camera crew card stays in your hand: look at the camera when you are stuck. Everything here is original.
*/
const { rep } = CardEscape.h;
const { tone, noise, SFX } = CardEscape.audio;

const WALL = '#e6e1d3', CARPET = '#4e5868', DESK = '#c2a678', DDESK = '#8a7050', BLUE = '#2456a6', YEL = '#f5d04a', INK = '#1e2430', PAPER = '#fbfaf4', GREY = '#9aa0a8', RED = '#c0392b';
const SKIN = '#ecc8a4', SKIN2 = '#c08a5e', SKIN3 = '#7a4e30', GOLD = '#c9a23a';
const M = 'font-family="Courier Prime, Courier, monospace"';
const SANS = 'font-family="Work Sans, Arial, sans-serif"';

/* ---------- drawing helpers ---------- */
const office = () => `<rect width="160" height="110" fill="${WALL}"/><rect width="160" height="7" fill="#f6f4ec"/><rect x="18" y="1.5" width="44" height="3" rx="1.5" fill="#fffbe0"/><rect x="98" y="1.5" width="44" height="3" rx="1.5" fill="#fffbe0"/><rect y="90" width="160" height="20" fill="${CARPET}"/><path d="M0 90h160" stroke="#3c4554" stroke-width="1.5"/>`;
const warehouse = () => `<rect width="160" height="110" fill="#3a3e44"/>` + rep(4, i => `<rect x="${4 + i * 52}" y="0" width="4" height="92" fill="#d8762a" opacity=".55"/>`) + rep(3, i => `<rect x="0" y="${16 + i * 26}" width="160" height="3" fill="#d8762a" opacity=".4"/>`) + `<rect y="92" width="160" height="18" fill="#6a6e72"/><path d="M0 100h160" stroke="${YEL}" stroke-width="2" stroke-dasharray="10 6"/>`;
const face = (x, y, m = 'smile') => `<circle cx="${x - 3.5}" cy="${y - 1}" r="1.1" fill="${INK}"/><circle cx="${x + 3.5}" cy="${y - 1}" r="1.1" fill="${INK}"/>` +
  (m === 'smile' ? `<path d="M${x - 4} ${y + 4}q4 3 8 0" stroke="${INK}" stroke-width="1" fill="none"/>` : m === 'o' ? `<circle cx="${x}" cy="${y + 4.5}" r="1.6" fill="${INK}"/>` : `<path d="M${x - 3.5} ${y + 4.5}h7" stroke="${INK}" stroke-width="1"/>`);
const hairS = (x, y, c) => `<path d="M${x - 10} ${y - 1}c0-13 20-13 20 0c-5-6-15-6-20 0z" fill="${c}"/>`;
const hairL = (x, y, c) => `<path d="M${x - 11} ${y + 10}V${y - 2}c0-14 22-14 22 0v12h-4v-11c-4-3-10-3-14 0v11z" fill="${c}"/>`;
const bald = (x, y, c) => `<path d="M${x - 10} ${y - 1}c1-4 2-5 3-5M${x + 10} ${y - 1}c-1-4-2-5-3-5" stroke="${c}" stroke-width="2.5" fill="none"/>`;
const who = (x, y, skin, hair, shirt, m) => `<path d="M${x - 17} ${y + 44}c0-36 34-36 34 0z" fill="${shirt}"/><circle cx="${x}" cy="${y}" r="10" fill="${skin}"/>` + hair + face(x, y, m);
const lines = (rows, x, y0, dy, size, extra = '') => rows.map((t, i) => `<text x="${x}" y="${y0 + i * dy}" font-size="${size}" fill="${INK}" ${M} ${extra}>${t}</text>`).join('');
/* a tiny forklift, forks on the left; fy is the height of the forks */
const lift = (x, y, fy) => `<rect x="${x}" y="${y}" width="22" height="11" rx="2" fill="#e8b020"/><rect x="${x - 3}" y="${y - 14}" width="2.5" height="25" fill="#3a3a3e"/><path d="M${x - 13} ${fy}h11" stroke="#3a3a3e" stroke-width="2"/><circle cx="${x + 5}" cy="${y + 12}" r="3" fill="#1a1a1e"/><circle cx="${x + 17}" cy="${y + 12}" r="3" fill="#1a1a1e"/>`;
const arrow = (x, y, dir) => {
  const d = { left: `M${x + 8} ${y}h-16m0 0l5-4m-5 4l5 4`, right: `M${x - 8} ${y}h16m0 0l-5-4m5 4l-5 4`, up: `M${x} ${y + 8}v-16m0 0l-4 5m4-5l4 5`, down: `M${x} ${y - 8}v16m0 0l-4-5m4 5l4-5` }[dir];
  return `<path d="${d}" stroke="${RED}" stroke-width="2.2" fill="none" stroke-linecap="round"/>`;
};

/* the team photo: six players, shirt numbers 8 7 2 0 4 9 */
const TEAM = [[18, 8, SKIN, '#3a2a1e', 'S'], [42, 7, SKIN2, '#1e1410', 'L'], [66, 2, SKIN, '#c8a040', 'S'], [90, 0, SKIN3, '#1e1410', 'B'], [114, 4, SKIN, '#8a4a2a', 'L'], [138, 9, SKIN2, '#3a2a1e', 'S']];
/* Gary's org chart: three boxes cut out, over the shirts of his top three */
const HOLES = [[114, '#1'], [90, '#2'], [42, '#3']];
const chartArt = () => `<path d="M4 4h152v102H4z` + HOLES.map(([x]) => `M${x - 8} 62v17h16v-17z`).join('') + `" fill="${PAPER}" fill-rule="evenodd" stroke="${GREY}" stroke-width="1"/>` +
  `<rect x="62" y="10" width="36" height="12" fill="none" stroke="${BLUE}" stroke-width="1.2"/><text x="80" y="18.5" font-size="6.4" text-anchor="middle" fill="${BLUE}" ${M} font-weight="700">GARY</text>` +
  `<path d="M80 22v18M18 40h120" stroke="${BLUE}" stroke-width="1"/>` + TEAM.map(([x]) => `<path d="M${x} 40v22" stroke="${BLUE}" stroke-width="1"/>`).join('') +
  [18, 66, 138].map(x => `<rect x="${x - 8}" y="62" width="16" height="17" fill="none" stroke="${GREY}" stroke-dasharray="2 1.5"/>`).join('') +
  HOLES.map(([x, l]) => `<text x="${x}" y="89" font-size="7" text-anchor="middle" fill="${RED}" ${M} font-weight="700">${l}</text>`).join('') +
  `<text x="80" y="101" font-size="5" text-anchor="middle" fill="${INK}" ${M}>MY TOP THREE (IN ORDER!!) — G.</text>`;

const A = {
  door: s => office() + `<rect x="40" y="12" width="80" height="78" fill="#8a929c"/><rect x="44" y="16" width="34" height="74" fill="#b8d0dc"/><rect x="82" y="16" width="34" height="74" fill="#b8d0dc"/><path d="M50 26l10-6M88 32l12-8" stroke="#fff" stroke-width="2" opacity=".6"/>` +
    `<text x="80" y="30" font-size="5" text-anchor="middle" fill="${BLUE}" ${SANS} font-weight="700">BONDWELL ADHESIVES</text><rect x="72" y="44" width="3" height="20" fill="${GREY}"/><rect x="85" y="44" width="3" height="20" fill="${GREY}"/>` +
    rep(7, i => `<ellipse cx="${66 + i * 4.6}" cy="${52 + (i % 2) * 1.5}" rx="3" ry="2" fill="none" stroke="#4a4e56" stroke-width="1.4"/>`) +
    `<path d="M76 60v-4a4 4 0 0 1 8 0v4" stroke="#6a6e76" stroke-width="2" fill="none"/><rect x="74" y="59" width="12" height="11" rx="2" fill="${GOLD}"/>` +
    `<rect x="94" y="64" width="18" height="14" fill="${YEL}" transform="rotate(5 103 71)"/><text x="103" y="70" font-size="3.6" text-anchor="middle" fill="${INK}" ${M} transform="rotate(5 103 71)">NO</text><text x="103" y="75" font-size="3.6" text-anchor="middle" fill="${INK}" ${M} transform="rotate(5 103 71)">ESCAPE!</text>`,
  priya: s => office() + `<rect x="22" y="42" width="26" height="18" fill="#2a2e36"/><rect x="25" y="45" width="20" height="12" fill="#4a7aaa"/>` + who(80, 36, SKIN2, hairL(80, 36, '#1e1410'), '#7a3e8a', 'flat') +
    `<rect x="14" y="60" width="132" height="30" fill="${DESK}"/><rect x="14" y="60" width="132" height="5" fill="${DDESK}"/><text x="80" y="81" font-size="8" text-anchor="middle" fill="${BLUE}" ${SANS} font-weight="700">RECEPTION</text><path d="M118 60a6 6 0 0 1 12 0z" fill="${GOLD}"/>` +
    (s.f.env ? '' : `<rect x="96" y="50" width="18" height="11" fill="${PAPER}" stroke="${GREY}"/><path d="M96 50l9 6 9-6" stroke="${GREY}" fill="none"/>`),
  denise: s => office() + who(56, 36, SKIN, hairL(56, 36, '#8a8a8a'), '#4a6a58', 'flat') + `<circle cx="52.5" cy="35" r="3" fill="none" stroke="${INK}" stroke-width=".8"/><circle cx="59.5" cy="35" r="3" fill="none" stroke="${INK}" stroke-width=".8"/>` +
    `<rect x="10" y="62" width="140" height="28" fill="${DESK}"/><rect x="10" y="62" width="140" height="4" fill="${DDESK}"/><rect x="96" y="36" width="38" height="26" fill="#2a2e36"/><rect x="99" y="39" width="32" height="18" fill="#e8f0e8"/>` + rep(4, i => `<path d="M101 ${43 + i * 4}h28" stroke="#5a8a5a" stroke-width=".7"/>`) +
    `<rect x="100" y="68" width="38" height="11" fill="#d8b04a"/><text x="119" y="75.5" font-size="5" text-anchor="middle" fill="${INK}" ${SANS} font-weight="700">EVIDENCE</text>` + (s.f.opener ? '' : `<path d="M22 72l40-3" stroke="#8a8e96" stroke-width="2"/><rect x="14" y="70" width="10" height="4" rx="2" fill="#2e4a3a"/>`),
  wendell: s => office() + `<rect x="40" y="30" width="34" height="22" rx="3" fill="#d6ecf2" stroke="#9ec4d0"/><rect x="10" y="50" width="100" height="40" rx="3" fill="#d6ecf2" stroke="#9ec4d0"/>` +
    rep(40, i => `<circle cx="${15 + (i % 10) * 10}" cy="${56 + Math.floor(i / 10) * 9}" r="3.4" fill="none" stroke="#9ec4d0" stroke-width=".8"/>`) +
    (s.f.key ? `<path d="M16 54l40 30" stroke="${INK}" stroke-width="1.4"/><text x="60" y="47" font-size="5" text-anchor="middle" fill="${INK}" ${SANS}>unwrapped</text>` : '') +
    who(132, 32, SKIN, hairS(132, 32, '#c8a040'), RED, s.f.key ? 'o' : 'smile') + `<rect x="122" y="25" width="20" height="3" fill="#fff"/><path d="M126 72h12" stroke="#fff" stroke-width="1.6"/>`,
  copier: s => office() + `<path d="M40 62H16l4-6h20z" fill="#c8cac6"/><path d="M18 58h22" stroke="${PAPER}" stroke-width="3"/><path d="M120 54h24l-4 6h-20z" fill="#c8cac6"/>` +
    `<rect x="38" y="24" width="84" height="8" rx="2" fill="#b8bab6"/><rect x="40" y="30" width="80" height="58" rx="4" fill="#d8dad6" stroke="#9a9c98"/>` + rep(2, i => `<path d="M44 ${62 + i * 12}h72" stroke="#9a9c98"/>`) +
    `<rect x="94" y="36" width="22" height="9" fill="${s.f.copy ? '#2e7a3a' : '#a02a1e'}"/><text x="105" y="42.5" font-size="5" text-anchor="middle" fill="#fff" ${M}>${s.f.copy ? 'READY' : 'JAM'}</text>` +
    (s.f.copy ? `<path d="M124 53h16" stroke="${PAPER}" stroke-width="3"/>` : `<path d="M62 32l6-6 4 5 6-4 3 6" stroke="${PAPER}" stroke-width="2" fill="${PAPER}"/><path d="M103 62l9-6 3 6z" fill="${PAPER}" stroke="${GREY}" stroke-width=".4"/>`) +
    `<rect x="48" y="65" width="16" height="12" fill="${YEL}"/><text x="56" y="70" font-size="3.4" text-anchor="middle" fill="${INK}" ${M}>KICK</text><text x="56" y="74.5" font-size="3.4" text-anchor="middle" fill="${INK}" ${M}>HERE</text>`,
  officeDoor: s => office() + (s.f.office ? `<rect x="50" y="12" width="60" height="78" fill="#2a2420"/><path d="M50 12l16 6v66l-16 6z" fill="#a8875a"/><rect x="84" y="30" width="12" height="9" fill="#fff" stroke="${RED}"/>` :
    `<rect x="50" y="12" width="60" height="78" fill="#a8875a" stroke="${DDESK}" stroke-width="2"/><rect x="60" y="22" width="40" height="13" fill="${GOLD}"/><text x="80" y="28" font-size="4.4" text-anchor="middle" fill="${INK}" ${SANS} font-weight="700">GARY PRUITT</text><text x="80" y="33" font-size="3.2" text-anchor="middle" fill="${INK}" ${SANS}>BRANCH MANAGER</text>` +
    `<rect x="60" y="42" width="40" height="22" fill="${PAPER}"/><text x="80" y="49" font-size="3.8" text-anchor="middle" fill="${INK}" ${M}>MY DOOR IS</text><text x="80" y="54" font-size="3.8" text-anchor="middle" fill="${INK}" ${M}>ALWAYS OPEN</text><text x="80" y="60" font-size="2.8" text-anchor="middle" fill="${INK}" ${M}>(except during games)</text><circle cx="102" cy="58" r="3" fill="${GOLD}"/>`),
  camera: () => `<rect width="160" height="110" fill="#2e3440"/><path d="M10 14h108" stroke="#8a8e96" stroke-width="2"/><rect x="116" y="8" width="28" height="12" rx="6" fill="#5a5e66"/>` +
    `<path d="M54 40v-8h36v8" stroke="#1a1d22" stroke-width="4" fill="none"/><rect x="38" y="40" width="66" height="34" rx="4" fill="#1a1d22"/><rect x="104" y="46" width="18" height="22" rx="2" fill="#2a2e36"/><circle cx="124" cy="57" r="11" fill="#14161a" stroke="#4a4e56" stroke-width="2"/><circle cx="124" cy="57" r="5" fill="#2a4a7a"/><circle cx="121" cy="54" r="1.6" fill="#fff" opacity=".7"/>` +
    `<circle cx="48" cy="48" r="2.6" fill="#e0302a"/><text x="53" y="50" font-size="6" fill="#fff" ${M}>REC</text><text x="80" y="95" font-size="7" text-anchor="middle" fill="#fff" ${SANS}>Ray and the crew</text>`,
  welcome: () => `<rect width="160" height="110" fill="${PAPER}"/><rect width="160" height="16" fill="${BLUE}"/><text x="8" y="11" font-size="7.4" fill="#fff" ${SANS} font-weight="700">BONDWELL ADHESIVES</text><text x="152" y="11" font-size="5" text-anchor="end" fill="#fff" ${SANS}>Fenwick branch</text>` +
    lines(['Welcome to the family!', 'Start date: today (Friday)', 'Your desk: TBC', 'Your buddy: Wendell', '   (Wellness Champion)', 'Your manager: Gary (best boss)'], 8, 28, 10, 6.2) +
    `<circle cx="136" cy="44" r="9" fill="${YEL}"/>` + rep(8, i => `<path d="M${136 + Math.cos(i * Math.PI / 4) * 12} ${44 + Math.sin(i * Math.PI / 4) * 12}l${Math.cos(i * Math.PI / 4) * 5} ${Math.sin(i * Math.PI / 4) * 5}" stroke="${YEL}" stroke-width="1.6"/>`) + face(136, 44) +
    `<text x="152" y="104" font-size="5.4" text-anchor="end" fill="${RED}" ${SANS}>(over)</text>`,
  welcomeBack: () => `<rect width="160" height="110" fill="${PAPER}"/><text x="80" y="14" font-size="7" text-anchor="middle" fill="${RED}" ${M} font-weight="700">MANDATORY FUN · THE RULES</text>` +
    lines(['1. Phones in the basket.', '   (I have the basket.)', '2. The front door code is hidden', '   in this branch. Find it and', '   you are FREE!!', '3. Dr. Glue is watching.', '   (Dr. Glue is me.)', '4. Have fun. That is an order.'], 8, 26, 9.4, 6) +
    `<text x="152" y="104" font-size="5.4" text-anchor="end" fill="${INK}" ${M}>— Gary, Escape Master</text>`,
  env1: () => `<rect width="160" height="110" fill="${PAPER}"/><text x="80" y="17" font-size="8" text-anchor="middle" fill="${RED}" ${M} font-weight="700">CLUE 1</text>` +
    lines(['I make a hundred of you,', 'and I never get tired.', 'Unless I am jammed.', 'Which is always.'], 14, 36, 12, 7) + `<text x="120" y="98" font-size="6.4" text-anchor="end" fill="${INK}" ${M}>— DR. GLUE</text>` +
    `<path d="M134 100v-18h12v18z" fill="#fff" stroke="${INK}"/><path d="M137 82l3-8 3 8z" fill="#e07a2a"/><text x="140" y="94" font-size="3.4" text-anchor="middle" fill="${INK}" ${M}>GLUE</text>`,
  /* printed upside down: rotate the card to read it */
  photocopy: () => `<rect width="160" height="110" fill="#e4e4e0"/><g transform="rotate(180 80 55)">` + rep(30, i => `<circle cx="${(i * 47) % 156 + 2}" cy="${(i * 29) % 106 + 2}" r=".6" fill="#7a7a76"/>`) +
    `<ellipse cx="80" cy="62" rx="46" ry="40" fill="#b4b4b0"/><ellipse cx="64" cy="54" rx="7" ry="4" fill="#3a3a38"/><ellipse cx="96" cy="54" rx="7" ry="4" fill="#3a3a38"/><ellipse cx="80" cy="70" rx="12" ry="8" fill="#7a7a76"/><path d="M58 84q22 14 44 0" stroke="#3a3a38" stroke-width="3" fill="none"/>` +
    `<rect x="48" y="8" width="64" height="30" fill="#d8d8d0" stroke="#7a7a76"/><text x="80" y="18" font-size="6" text-anchor="middle" fill="#2a2a28" ${M} font-weight="700">CLUE 2!</text><text x="80" y="26" font-size="4.6" text-anchor="middle" fill="#2a2a28" ${M}>My office key is with</text><text x="80" y="33" font-size="4.6" text-anchor="middle" fill="#2a2a28" ${M}>the one I trust most.</text>` +
    `<text x="80" y="107" font-size="3.6" text-anchor="middle" fill="#5a5a58" ${M}>BONDWELL FENWICK · COPY 1 OF 1</text></g>`,
  opener: () => `<rect width="160" height="110" fill="${PAPER}"/><path d="M44 52l78-4 12 7-12 7-78-4z" fill="#c8ccd0" stroke="#8a8e96"/><rect x="14" y="49" width="32" height="13" rx="5" fill="#2e4a3a"/><rect x="19" y="52" width="22" height="7" fill="#fff"/><text x="30" y="57.4" font-size="4.4" text-anchor="middle" fill="${INK}" ${M}>DENISE</text>`,
  key: () => `<rect width="160" height="110" fill="${PAPER}"/><circle cx="44" cy="50" r="12" fill="none" stroke="#9a9c98" stroke-width="2"/><circle cx="66" cy="50" r="9" fill="${GOLD}"/><circle cx="66" cy="50" r="3" fill="${PAPER}"/><path d="M75 47h44v6h-4v6h-5v-6h-5v4h-5v-4H75z" fill="${GOLD}"/>` +
    `<g transform="rotate(-10 36 76)"><rect x="16" y="66" width="40" height="20" rx="3" fill="${YEL}"/><text x="36" y="74.5" font-size="5" text-anchor="middle" fill="${INK}" ${SANS} font-weight="700">#1 MOST</text><text x="36" y="81.5" font-size="5" text-anchor="middle" fill="${INK}" ${SANS} font-weight="700">TRUSTED</text></g>`,
  garyDesk: s => office() + `<rect x="64" y="12" width="30" height="18" fill="#fff" stroke="${RED}"/><path d="M71 30h16l-3 10h-10z" stroke="#bbb" fill="none"/>` +
    `<rect x="12" y="58" width="136" height="32" fill="#7a5a3a"/><rect x="56" y="50" width="48" height="9" fill="${GOLD}"/><text x="80" y="56.6" font-size="5" text-anchor="middle" fill="${INK}" ${SANS} font-weight="700">GARY · BOSS</text>` +
    `<rect x="24" y="44" width="13" height="14" rx="2" fill="#fff"/><path d="M37 47c4 0 4 7 0 7" stroke="#fff" stroke-width="1.6" fill="none"/><text x="30.5" y="53.6" font-size="4.4" text-anchor="middle" fill="${RED}" ${SANS} font-weight="700">#1</text>` +
    `<rect x="118" y="36" width="18" height="22" fill="${GOLD}"/><rect x="120" y="38" width="14" height="18" fill="#9cc0d8"/><circle cx="127" cy="45" r="4" fill="${SKIN}"/><path d="M121 56c0-7 12-7 12 0" fill="#fff"/>` +
    `<rect x="96" y="64" width="40" height="10" fill="#6a4a2e" stroke="#4a3220"/><circle cx="116" cy="69" r="1.6" fill="${GOLD}"/>` + (s.f.desk ? `<rect x="92" y="74" width="48" height="8" fill="#5a3a22"/>` : ''),
  team: () => `<rect width="160" height="110" fill="${WALL}"/><rect x="2" y="4" width="156" height="102" fill="${GOLD}"/><rect x="5" y="7" width="150" height="96" fill="#9cc0d8"/><rect x="5" y="76" width="150" height="27" fill="#6a9a4a"/>` +
    TEAM.map(([x, n, sk, hc, h]) => who(x, 40, sk, h === 'L' ? hairL(x, 40, hc) : h === 'B' ? bald(x, 40, hc) : hairS(x, 40, hc), BLUE) + `<text x="${x}" y="74" font-size="10" text-anchor="middle" fill="#fff" ${SANS} font-weight="700">${n}</text>`).join('') +
    `<rect x="48" y="92" width="64" height="9" fill="${GOLD}"/><text x="80" y="98.4" font-size="4.6" text-anchor="middle" fill="${INK}" ${SANS} font-weight="700">BONDWELL BONDERS · 2025</text>` +
    `<text x="148" y="16" font-size="6" text-anchor="end" fill="${RED}" ${M} font-weight="700">MY TEAM!!</text>`,
  chart: () => `<rect width="160" height="110" fill="#5a6478"/>` + chartArt(),
  cabinet: s => office() + `<rect x="50" y="10" width="60" height="80" fill="#8a929c" stroke="#5a626c"/>` +
    rep(3, i => `<rect x="55" y="${16 + i * 24}" width="50" height="20" fill="#9aa2ac" stroke="#5a626c"/><rect x="72" y="${20 + i * 24}" width="16" height="4" rx="2" fill="#5a626c"/>`) +
    `<rect x="59" y="28" width="42" height="6" fill="${PAPER}"/><text x="80" y="32.4" font-size="3.4" text-anchor="middle" fill="${INK}" ${M}>PERSONNEL · GARY ONLY</text>` +
    rep(3, i => `<rect x="${114 + i * 7}" y="20" width="6" height="10" rx="1" fill="#2a2e36"/><text x="${117 + i * 7}" y="27.4" font-size="5" text-anchor="middle" fill="#fff" ${M}>${s.f.cab ? '407'[i] : '0'}</text>`) + `<path d="M110 25h4" stroke="#5a626c" stroke-width="2"/>` +
    (s.f.cab ? `<rect x="50" y="12" width="60" height="26" fill="#7a828c"/>` + rep(5, i => `<rect x="${54 + i * 10}" y="${8 - (i % 2) * 2}" width="8" height="14" fill="${i === 2 ? YEL : '#d8b04a'}"/>`) : ''),
  whDoor: s => office() + `<rect x="44" y="10" width="72" height="80" fill="#7a8088" stroke="#4a5058" stroke-width="2"/>` + rep(8, i => `<path d="M${44 + i * 9} 90l9-10h5l-9 10z" fill="${YEL}"/>`) +
    `<rect x="54" y="18" width="52" height="17" fill="${YEL}"/><text x="80" y="26" font-size="5.6" text-anchor="middle" fill="${INK}" ${SANS} font-weight="700">WAREHOUSE</text><text x="80" y="32" font-size="3.6" text-anchor="middle" fill="${INK}" ${SANS}>HI-VIS BEYOND THIS POINT</text>` +
    `<rect x="54" y="52" width="52" height="4" fill="#c8ccd0"/><rect x="124" y="44" width="10" height="14" rx="2" fill="#2a2e36"/><circle cx="129" cy="49" r="1.8" fill="${s.f.wh ? '#3ac46a' : '#e0302a'}"/>`,
  keycard: () => `<rect width="160" height="110" fill="${PAPER}"/><rect x="28" y="18" width="104" height="70" rx="6" fill="#fff" stroke="${GREY}"/><path d="M28 34V24a6 6 0 0 1 6-6h92a6 6 0 0 1 6 6v10z" fill="${BLUE}"/><text x="80" y="29" font-size="6.4" text-anchor="middle" fill="#fff" ${SANS} font-weight="700">BONDWELL · WAREHOUSE</text>` +
    `<rect x="36" y="40" width="28" height="38" fill="#cfe0ea"/><path d="M38 78c0-16 24-16 24 0z" fill="#fff"/><path d="M50 66l-2 4 2 8 2-8z" fill="${RED}"/><circle cx="50" cy="54" r="8" fill="${SKIN}"/>` + hairS(50, 54, '#6a4a2a') + face(50, 54) + lines(['G. PRUITT', 'ALL AREAS', '(I’M THE BOSS)'], 70, 52, 8, 5.4),
  gary: s => warehouse() + `<path d="M56 92l10-54h28l10 54z" fill="#141416"/>` + who(80, 40, SKIN, hairS(80, 40, '#6a4a2a'), '#f4f4f0', 'smile') + `<path d="M80 60l-3 6 3 14 3-14z" fill="${RED}"/>` +
    `<rect x="71" y="35" width="18" height="7" rx="3.5" fill="none" stroke="#3ac4c4" stroke-width="1.8"/>` +
    rep(10, i => `<path d="M${26 + i * 12} 8v84" stroke="#9aa0a8" stroke-width="2"/>`) + `<path d="M24 8h112M24 92h112" stroke="#9aa0a8" stroke-width="3"/>` +
    `<rect x="110" y="66" width="34" height="14" fill="${YEL}"/><text x="127" y="72" font-size="4.4" text-anchor="middle" fill="${INK}" ${M} font-weight="700">DR. GLUE’S</text><text x="127" y="77.6" font-size="4.4" text-anchor="middle" fill="${INK}" ${M} font-weight="700">LAIR</text>`,
  hal: s => warehouse() + `<rect x="62" y="20" width="5" height="66" fill="#3a3a3e"/><path d="M44 82h22" stroke="#3a3a3e" stroke-width="3"/><rect x="70" y="56" width="56" height="28" rx="3" fill="#e8b020"/><path d="M84 56V30h30v26" stroke="#2a2a2e" stroke-width="3" fill="none"/><circle cx="82" cy="86" r="7" fill="#1a1a1e"/><circle cx="116" cy="86" r="7" fill="#1a1a1e"/>` +
    who(98, 38, SKIN3, bald(98, 38, '#cfcfcf'), '#c8e020', 'flat') + `<path d="M84 72h28" stroke="#eee" stroke-width="2"/><rect x="104" y="48" width="12" height="9" fill="#fff"/>` + `<rect x="74" y="58" width="48" height="6" fill="#e8b020"/>`,
  rack: s => warehouse() + `<rect x="30" y="4" width="5" height="88" fill="#d8762a"/><rect x="125" y="4" width="5" height="88" fill="#d8762a"/>` + rep(3, i => `<rect x="30" y="${26 + i * 28}" width="100" height="4" fill="#d8762a"/>`) +
    rep(4, i => `<rect x="${40 + i * 21}" y="${62 - (i % 2) * 4}" width="18" height="${20 + (i % 2) * 4}" fill="#a8845a"/>`) + rep(3, i => `<rect x="${44 + i * 28}" y="38" width="22" height="16" fill="#b8946a"/>`) +
    (s.f.strips ? '' : `<path d="M62 26c-6-14 4-22 18-22s24 8 18 22z" fill="#e8eef0" opacity=".9" stroke="#b8c0c4"/>` + rep(12, i => `<path d="M${68 + (i * 7) % 26} ${12 + (i * 5) % 12}l3 4" stroke="${i % 3 ? '#fff' : YEL}" stroke-width="1.2"/>`) + `<text x="80" y="22" font-size="3.6" text-anchor="middle" fill="${INK}" ${SANS}>RECYCLING</text>`) +
    `<path d="M18 28v58" stroke="#fff" stroke-width="1" stroke-dasharray="2 2"/><text x="18" y="22" font-size="5" text-anchor="middle" fill="#fff" ${SANS}>12 ft</text>`,
  /* Hal's how-to: #1 forward (toward the forks), #2 raise, #3 reverse, #4 lower */
  forkCard: () => `<rect width="160" height="110" fill="#f4f6f0"/><rect x="3" y="3" width="154" height="104" rx="6" fill="none" stroke="#9ab" stroke-width="1.5"/><text x="80" y="14" font-size="6.4" text-anchor="middle" fill="${INK}" ${SANS} font-weight="700">FORKLIFT: HOW TO (by Hal)</text>` +
    [[8, 20, 3, 'right'], [84, 20, 1, 'left'], [8, 62, 4, 'down'], [84, 62, 2, 'up']].map(([x0, y0, n, dir]) => {
      const lx = x0 + 36, ly = y0 + 18;
      const fork = dir === 'up' ? y0 + 12 : dir === 'down' ? y0 + 30 : y0 + 28;
      return `<rect x="${x0}" y="${y0}" width="68" height="38" rx="4" fill="#fff" stroke="#c8d0d8"/><circle cx="${x0 + 8}" cy="${y0 + 8}" r="5.4" fill="${BLUE}"/><text x="${x0 + 8}" y="${y0 + 10.4}" font-size="7" text-anchor="middle" fill="#fff" ${SANS} font-weight="700">${n}</text>` +
        lift(lx, ly, fork) + (dir === 'left' || dir === 'right' ? arrow(x0 + 54, y0 + 9, dir) : arrow(x0 + 18, y0 + 21, dir));
    }).join(''),
  strips: () => `<rect width="160" height="110" fill="#3a3e44"/>` + [['ER', 'DO', '8', -4], ['AN', 'FR', '5', 3], ['S!', 'OR', '3', -2], ['SW', 'ONT', '2', 4]].map(([a, b, d, r], i) => {
    const x = 14 + i * 38;
    return `<g transform="rotate(${r} ${x + 11} 55)"><rect x="${x}" y="9" width="22" height="92" fill="#f6e27a"/><text x="${x + 11}" y="27" font-size="8" text-anchor="middle" fill="${INK}" ${M} font-weight="700">${a}</text><text x="${x + 11}" y="50" font-size="8" text-anchor="middle" fill="${INK}" ${M} font-weight="700">${b}</text><text x="${x + 11}" y="84" font-size="18" text-anchor="middle" fill="${RED}" ${M} font-weight="700">${d}</text></g>`;
  }).join(''),
  cover: () => A.door({ f: {} }) + `<path d="M8 20V8h12M140 8h12v12M152 90v12h-12M20 102H8V90" stroke="#fff" stroke-width="2" fill="none"/><circle cx="16" cy="16" r="3" fill="#e0302a"/><text x="22" y="18" font-size="6" fill="#e0302a" ${M} font-weight="700">REC</text><text x="148" y="98" font-size="5" text-anchor="end" fill="#fff" ${M}>FRI 16:55</text>`,
  pub: () => `<rect width="160" height="110" fill="#f0a868"/><rect width="160" height="50" fill="#e88a5a"/><circle cx="128" cy="62" r="14" fill="#ffd890"/><rect x="8" y="34" width="80" height="58" fill="#4a4e5a"/><rect x="18" y="40" width="60" height="9" fill="${BLUE}"/><text x="48" y="47" font-size="6" text-anchor="middle" fill="#fff" ${SANS} font-weight="700">BONDWELL</text>` +
    rep(6, i => `<rect x="${16 + (i % 3) * 22}" y="${56 + Math.floor(i / 3) * 16}" width="12" height="9" fill="#ffd890" opacity=".6"/>`) + `<rect y="92" width="160" height="18" fill="#3a3e44"/>` +
    rep(6, i => `<circle cx="${98 + i * 10}" cy="78" r="4" fill="#2a2420"/><path d="M${93 + i * 10} 92c0-10 10-10 10 0z" fill="#2a2420"/>`) + `<path d="M144 82l-6 10h12z" fill="#141416"/>`
};

/* the crew's sideways glance: a free nudge toward the next thing to try */
/* Gary's answer sheet, whole: the door puzzle cuts it into four strips */
const SHEET = [['AN', 'FR', '5'], ['SW', 'ONT', '2'], ['ER', 'DO', '8'], ['S!', 'OR', '3']];
const sheet = () => `<rect width="160" height="110" fill="#f6e27a"/><text x="80" y="9" font-size="4.4" text-anchor="middle" fill="${INK}" ${M}>ANSWER KEY · DO NOT SHOW CONTESTANT · DR. GLUE</text><path d="M6 12h148M6 98h148" stroke="${INK}" stroke-width=".6"/>` +
  SHEET.map(([a, b, d], i) => { const x = 20 + i * 40; return `<text x="${x}" y="30" font-size="11" text-anchor="middle" fill="${INK}" ${M} font-weight="700">${a}</text><text x="${x}" y="52" font-size="11" text-anchor="middle" fill="${INK}" ${M} font-weight="700">${b}</text><text x="${x}" y="88" font-size="24" text-anchor="middle" fill="${RED}" ${M} font-weight="700">${d}</text>`; }).join('') +
  `<path d="M14 62q66 8 132-2" stroke="${BLUE}" stroke-width="1.2" fill="none"/><text x="150" y="106" font-size="4.4" text-anchor="end" fill="${BLUE}" ${M}>(shredded for security)</text>`;

const nudge = f => !f.env ? 'You look at the camera. Ray, behind it, glances toward reception.' :
  !f.copy ? 'You look at the camera. The camera slowly pans to the photocopier.' :
  !f.read ? 'You look at the camera. Ray tilts his head, all the way over, at the photocopy in your hand.' :
  !f.opener ? 'You look at the camera. Ray zooms in on Denise, then on the photocopy, then on Denise.' :
  !f.key ? 'You look at the camera. The boom mic drifts over Wendell’s bubble-wrapped desk.' :
  !f.office ? 'You look at the camera. The camera looks at Gary’s office door. So does everyone.' :
  !f.desk ? 'You look at the camera. The camera looks at Gary’s desk drawer.' :
  !f.chart ? 'You look at the camera. Ray looks at the org chart, then at the team photo, then back at you.' :
  !f.cab ? 'You look at the camera. The camera holds on the filing cabinet for a long, long time.' :
  !f.wh ? 'You look at the camera. From the warehouse, faintly: “Mwah ha ha.”' :
  !f.gary ? 'You look at the camera. Ray points the camera at the cage, where someone in a cape is waving.' :
  !f.card ? 'You look at the camera. The camera finds Hal. Hal looks at the camera. Hal looks away.' :
  !f.strips ? 'You look at the camera. The camera tilts up, and up, and up, to the top rack.' :
  'You look at the camera. The camera looks at the strips. Then at the front door.';
const nm = c => /^(Priya|Denise|Wendell|Gary|Hal|Dr)/.test(c.t) ? c.t : 'the ' + c.t.replace(/^The /, '').replace(/^./, x => x.toLowerCase());

/* ---------- story-only sounds ---------- */
SFX.copier = () => { noise(0, 1.4, .05, 900, .8); tone(110, 0, 1.4, 'square', .012); tone(880, 1.5, .12, 'sine', .04); };
SFX.pop = () => [0, .09, .15, .27, .33].forEach(t => noise(t, .03, .14, 2400, 1.5));
SFX.sting = () => { tone(196, 0, .18, 'triangle', .07); tone(147, .24, .5, 'triangle', .07); };
SFX.beeper = () => [0, .5, 1, 1.5].forEach(t => tone(1040, t, .25, 'square', .03));
SFX.mwah = () => [0, .22, .44].forEach((t, i) => tone(260 - i * 30, t, .2, 'sawtooth', .03, 240 - i * 30));

CardEscape.run({
  id: 'mandatory-fun',
  title: 'Mandatory Fun',
  tagline: 'An office comedy escape room played with cards',
  logo: '<svg viewBox="0 0 64 56" aria-hidden="true"><g transform="rotate(-6 32 26)"><rect x="12" y="6" width="40" height="40" fill="#f5d04a"/><text x="32" y="31" font-size="14" text-anchor="middle" font-family="Courier Prime, monospace" font-weight="700" fill="#1e2430">FUN</text></g></svg>',
  saveVersion: 2,
  mistakeWord: 'cringes',
  mistakeNoun: 'caught on camera',
  ratingName: 'gold stars',
  kinds: { crew: 'Crew' },
  par: { mistakes: 3, hints: 4, minutes: 25 },
  noEffect: (a, b) => b.t === 'The camera' ? `You hold ${nm(a)} up to the camera and raise your eyebrows. Ray gives the smallest nod. This is going in.` :
    a.t === 'The camera' ? `You point the crew at ${nm(b)}. They film it for a while. Nothing happens, beautifully.` :
    `You try ${nm(a)} on ${nm(b)}. Nothing. Somewhere, a camera zooms in on your face.`,

  // Background sound: layers chosen from the game state (see engine.js, "ambience").
  ambienceVolume: 1.6,
  ambience: s => s.done ? [
    { id: 'pub', type: 'noise', color: 'pink', filter: 'bandpass', freq: 700, q: 1, gain: .03, swell: { rate: .3, depth: .6 } },
    { id: 'clink', type: 'events', every: [2, 6], play: tone => { tone(2600, 0, .15, 'sine', .008); tone(3400, .05, .12, 'sine', .006); } }
  ] : [
    { id: 'room', type: 'noise', color: 'brown', freq: 300, gain: .04 },
    s.sc !== 'C' && { id: 'hum', type: 'drone', notes: [120], wave: 'sawtooth', freq: 300, gain: .005 },
    s.sc === 'A' && { id: 'keys', type: 'events', every: [.6, 2.2], play: (tone, noise) => { const n = 2 + Math.floor(Math.random() * 5); for (let i = 0; i < n; i++) noise(i * .11 + Math.random() * .03, .015, .04, 3000, 2); } },
    s.sc === 'A' && { id: 'phone', type: 'events', every: [28, 50], play: tone => [0, .5].forEach(t => { tone(440, t, .4, 'sine', .012); tone(480, t, .4, 'sine', .012); }) },
    s.sc === 'B' && { id: 'fan', type: 'noise', color: 'pink', filter: 'bandpass', freq: 500, q: .8, gain: .03, swell: { rate: .5, depth: .15 } },
    s.sc === 'C' && { id: 'hall', type: 'noise', color: 'brown', freq: 180, gain: .06, swell: { rate: .07, depth: .4 } },
    s.sc === 'C' && { id: 'radio', type: 'noise', color: 'white', filter: 'bandpass', freq: 1500, q: 3, gain: .004 },
    s.sc === 'C' && !s.f.strips && { id: 'beeps', type: 'events', every: [14, 26], play: tone => [0, .6, 1.2].forEach(t => tone(1040, t, .3, 'square', .006)) }
  ],

  start: { scene: 'A', dealt: [2, 3, 4, 5, 6, 7, 8, 9], hand: [8, 9], say: 'Friday, 4:55. Gary has chained the front door. “Welcome to Bondwell’s First Annual Escape Experience!” he shouts, and vanishes into the warehouse, cackling. Nobody else is playing. Just you.' },

  scenes: {
    A: { name: 'The floor', cards: [2, 3, 4, 5, 6, 7], desc: 'Bondwell Adhesives, Fenwick branch: reception, accounts, sales, a photocopier, and Gary’s office in the corner. The front door is chained.' },
    B: { name: 'Gary’s office', cards: [14, 15, 16, 17], desc: 'Gary’s office: a mini basketball hoop, a #1 mug, the team photo, and a door straight into the warehouse.', open: s => s.f.office },
    C: { name: 'Warehouse', cards: [20, 21, 22], desc: 'The warehouse: pallets of glue, a forklift, Hal, and a cage that should not have anyone in it.', open: s => s.f.wh }
  },

  cards: {
    2: { k: 'loc', t: 'Front door', art: A.door, d: 'The front door, chained through both handles. The padlock has four number wheels. A sticky note on the glass: NO ESCAPE!', chip: s => s.done ? ['ok', 'Open'] : ['', 'Chained'] },
    3: { k: 'loc', t: 'Priya', art: A.priya, d: s => s.f.env ? 'Priya, reception. Quietly applying for other jobs.' : 'Priya, reception. She is holding an envelope marked FOR THE CONTESTANT, and the expression of someone who has been holding it since lunch.', chip: s => s.f.env && ['ok', 'Asked'] },
    4: { k: 'loc', t: 'Denise', art: A.denise, d: s => s.f.opener ? 'Denise, accounts. Back to her spreadsheet, with something new in her EVIDENCE folder.' : 'Denise, accounts. She is not playing. She is never playing. On her desk: a folder labelled EVIDENCE, and a letter opener.', chip: s => s.f.opener && ['ok', 'Won over'] },
    5: { k: 'loc', t: 'Wendell’s desk', art: A.wendell, d: s => s.f.key ? 'Wendell’s desk, unwrapped. Wendell is sitting at it, staring into the middle distance, deeply moved.' : 'Wendell’s desk, completely encased in bubble wrap, monitor and all. Wendell, the branch Wellness Champion, is doing lunges beside it and pretending not to notice.', chip: s => s.f.key && ['ok', 'Unwrapped'] },
    6: { k: 'loc', t: 'Photocopier', art: A.copier, d: s => s.f.copy ? 'The photocopier. Working, for once.' : 'The branch photocopier. Its little screen says JAM. Its little screen always says JAM.', chip: s => s.f.copy ? ['ok', 'Fixed'] : ['', 'Jammed'] },
    7: { k: 'loc', t: 'Gary’s office', art: A.officeDoor, d: s => s.f.office ? 'Gary’s office door, open.' : 'Gary’s office. The sign says his door is always open. It is locked.', chip: s => s.f.office ? ['ok', 'Open'] : ['', 'Locked'] },
    8: { k: 'crew', t: 'The camera', art: A.camera, d: 'Ray and the documentary crew. They follow you everywhere now. They are not allowed to help. They help a little.' },
    9: { k: 'clue', t: 'Welcome pack', art: A.welcome, d: 'Your welcome pack, from Gary.', back: { art: A.welcomeBack, d: 'Gary’s rules, in felt-tip.' } },
    10: { k: 'clue', t: 'Clue 1', art: A.env1, d: 'Clue 1, from “Dr. Glue”.' },
    11: { k: 'clue', t: 'Photocopy', art: A.photocopy, turn: true, d: s => s.f.read ? 'A photocopy of Gary’s face, squashed against the glass. The note on his forehead: “CLUE 2! My office key is with the one I trust most.”' : 'Fresh from the photocopier, still warm. It came out upside down.',
      onTurn: (q, g) => { if (q === 2 && !g.f.read) { g.f.read = 1; g.sfx('sting'); g.say('The right way up at last: Gary’s face, squashed against the glass. A sticky note on his forehead: “CLUE 2! My office key is with the one I trust most.”'); } } },
    12: { k: 'item', t: 'Letter opener', art: A.opener, d: 'Denise’s letter opener. She wants it back.' },
    13: { k: 'item', t: 'Office key', art: A.key, d: 'A key on a yellow tag: #1 MOST TRUSTED. It was taped under Wendell’s keyboard.' },
    14: { k: 'loc', t: 'Gary’s desk', art: A.garyDesk, d: s => s.f.desk ? 'Gary’s desk. The drawer is open: Gary Bucks, a stress ball, nothing else useful.' : 'Gary’s desk: a #1 mug he bought himself, a nameplate that says BOSS, and a framed photo of Gary.', chip: s => s.f.desk && ['ok', 'Searched'] },
    15: { k: 'loc', t: 'Team photo', art: A.team, d: 'The branch softball team, the Bondwell Bonders, in matching shirts with numbers. Gary has written MY TEAM!! on the frame.', chip: s => s.f.chart && ['ok', 'Read'] },
    16: { k: 'loc', t: 'Filing cabinet', art: A.cabinet, d: s => s.f.cab ? 'Open. Gary’s own file is at the front, and very thick.' : 'A filing cabinet: PERSONNEL · GARY ONLY. Its lock has three number wheels.', chip: s => s.f.cab ? ['ok', 'Open'] : ['', 'Locked'] },
    17: { k: 'loc', t: 'Warehouse door', art: A.whDoor, d: s => s.f.wh ? 'Open. The warehouse is through here.' : 'A steel door straight from Gary’s office into the warehouse, so he can “keep an eye on the troops”. It has a keycard reader.', chip: s => s.f.wh ? ['ok', 'Open'] : ['', 'Locked'] },
    18: { k: 'item', t: 'Org chart', art: A.chart, d: 'Gary’s org chart, drawn on a sheet of paper. Three of the boxes are cut out, and labelled #1, #2 and #3.',
      overlay: { on: 15, art: chartArt, pivot: [80, 55], start: { x: 20, y: -14, r: 180 }, tol: 3, prompt: 'Turn the org chart the right way up and line it up with the frame of the photo.', ok: g => { g.f.chart = 1; g.sfx('good'); g.say('Through the three holes, Gary’s top three, in order: #1 is wearing 4, #2 is wearing 0, #3 is wearing 7.'); } } },
    19: { k: 'item', t: 'Keycard', art: A.keycard, d: 'Gary’s warehouse keycard: ALL AREAS (I’M THE BOSS).' },
    20: { k: 'loc', t: 'Dr. Glue', art: A.gary, d: s => s.f.gary ? 'Gary, alias Dr. Glue, locked in the warehouse cage in a bin-bag cape and swimming goggles. He is having the best day of his life.' : 'Someone in a bin-bag cape and swimming goggles, inside the warehouse cage. The cage door has swung shut behind him.', chip: s => s.f.gary && ['ok', 'Confessed'] },
    21: { k: 'loc', t: 'Hal', art: A.hal, d: s => s.f.strips ? 'Hal, back on his crossword. He gave you a nod. From Hal, that is a medal.' : 'Hal, warehouse, here since 2004. Doing a crossword on the forklift. He is not playing.', chip: s => s.f.strips && ['ok', 'Nodded'] },
    22: { k: 'loc', t: 'Top rack', art: A.rack, d: s => s.f.strips ? 'The top shelf, empty.' : 'The tall racking at the back. On the very top shelf, twelve feet up: a clear bag of shredding marked RECYCLING.', chip: s => s.f.strips && ['ok', 'Down'] },
    23: { k: 'clue', t: 'Forklift card', art: A.forkCard, d: 'Hal’s laminated forklift how-to: four numbered pictures. The forks are at the front.' },
    24: { k: 'clue', t: 'Shredded strips', art: A.strips, d: 'Four strips of yellow paper from the shredding bag: all that is left of Gary’s answer sheet.' }
  },

  panels: {
    2: s => !s.done && (!s.f.strips ? { type: 'button', label: 'Rattle the padlock', run: g => { g.sfx('nope'); g.say('Four number wheels, and you have no idea what they want. Behind you, the documentary crew slowly zooms in on your face.'); } } :
      { type: 'arrange', art: sheet, strips: 4, start: [2, 0, 3, 1], prompt: 'Lay the four strips of Gary’s answer sheet out against the door glass, in order.', ok: g => { g.sfx('click'); g.say('ANSWERS! FRONT DOOR: 5, 2, 8, 3. You spin the wheels.'); g.win(); } }),
    3: s => !s.f.env && { type: 'button', label: 'Talk to Priya', run: g => { g.f.env = 1; g.deal([10]); g.say('“He told me to give this to the contestant.” Priya hands you the envelope. “I’m leaving in three weeks, by the way. Don’t tell him.”'); } },
    4: s => !s.f.opener && { type: 'button', label: 'Talk to Denise', run: g => { g.sfx('nope'); g.say(g.f.copy ? 'Denise doesn’t look up. Then she glances at the photocopy in your hand, and her mouth twitches. Almost a smile.' : '“I’m not playing,” says Denise, without looking up. “I didn’t play the scavenger hunt. I didn’t play the murder mystery. I’m not playing this.”'); } },
    5: s => !s.f.key && (s.f.met ? { type: 'button', label: 'Pop some bubble wrap', run: g => { g.sfx('pop'); g.say('Deeply satisfying. Not effective. You would need something sharp to get through it.'); } } :
      { type: 'button', label: 'Talk to Wendell', run: g => { g.f.met = 1; g.say('“As Fenwick’s Wellness Champion and Gary’s most trusted employee, I’m sitting this one out to supervise.” Lunge. “Also, someone has bubble-wrapped my entire desk, and I am choosing to be the bigger man.”'); } }),
    6: s => !s.f.copy && { type: 'search', prompt: 'Clear the jam: pull out every scrap of stuck paper, then give it the traditional treatment.', spots: [{ x: 70, y: 29, r: 8 }, { x: 110, y: 60, r: 7 }, { x: 56, y: 71, r: 9, sfx: 'pop' }], tries: 4, nothing: 'Just beige plastic.', fail: 'You prod the photocopier all over. It beeps at you, offended. Ray, behind the camera, mimes a kick.',
      ok: g => { g.sfx('copier'); g.f.copy = 1; g.deal([11]); g.say('The photocopier whirrs, thinks about it, and prints one copy of whatever Gary left on the glass. It comes out upside down.'); } },
    7: s => s.sc === 'A' && (s.f.office ? { type: 'goto', label: 'Go into Gary’s office', scene: 'B' } : { type: 'button', label: 'Try the door', run: g => { g.sfx('nope'); g.say('Locked. Through the blinds you can see a mini basketball hoop and a framed photo of Gary.'); } }),
    8: s => !s.done && { type: 'button', label: 'Look at the camera', run: g => { g.sfx('sting'); g.say(nudge(g.f)); } },
    14: s => !s.f.desk && { type: 'button', label: 'Search the desk', run: g => { g.f.desk = 1; g.deal([18]); g.say('In the drawer, under a stack of Gary Bucks (each one good for one hug, from Gary): a sheet of paper with holes cut in it. Gary’s org chart.'); } },
    16: s => !s.f.cab && { type: 'code', chars: 'digits', answer: '407', prompt: 'Three number wheels.', fail: 'Wrong. From the warehouse, a distant voice: “WRONG! Mwah ha ha!” He can’t possibly know. Can he?', ok: g => { g.sfx('click'); g.f.cab = 1; g.deal([19]); g.say('Personnel files. Gary’s own is at the front and very thick. Clipped to a file marked TEMP (NEW) — SEEMS NICE: Gary’s warehouse keycard.'); } },
    17: s => s.sc === 'B' && (s.f.wh ? { type: 'goto', label: 'Go into the warehouse', scene: 'C' } : { type: 'button', label: 'Try the door', run: g => { g.sfx('nope'); g.say('The reader blinks red. You need a keycard.'); } }),
    20: s => !s.f.gary && { type: 'button', label: 'Talk to Dr. Glue', run: g => { g.sfx('mwah'); g.f.gary = 1; g.say('“Mwah ha ha! Contestant! You have reached the lair of DR. GLUE!” Gary rattles the cage. “Which locked behind me. Not part of the plan. Anyway! The door combination was on my answer sheet, which I shredded, so nobody could cheat. Then Hal put the shredding on the top rack. So the final challenge is… Hal.”'); } },
    21: s => !s.f.strips && (!s.f.gary ? { type: 'button', label: 'Talk to Hal', run: g => { g.sfx('nope'); g.say('Hal doesn’t look up from his crossword. “Not my game.”'); } } :
      !s.f.card ? { type: 'button', label: 'Ask about the top rack', run: g => { g.f.card = 1; g.deal([23]); g.say('“Not allowed to drive after five. Insurance.” Hal hands you a laminated card without looking up. “Insurance says nothing about you.”'); } } :
      { type: 'sequence', prompt: 'Drive the forklift: four controls, in Hal’s order.', options: [{ id: 'down', label: 'Lower forks', sfx: 'click' }, { id: 'fwd', label: 'Drive forward', sfx: 'click' }, { id: 'up', label: 'Raise forks', sfx: 'click' }, { id: 'back', label: 'Reverse', sfx: 'click' }], answer: ['fwd', 'up', 'back', 'down'],
        fail: 'The forklift lurches the wrong way and a pallet of glue sticks topples over. Hal, without looking up: “Read the card.”', ok: g => { g.sfx('beeper'); g.f.strips = 1; g.deal([24]); g.say('Forward, up, back, down. The bag of shredding comes down as gently as a cloud. Hal, without looking up: “Not bad.” Among the white you find four bright yellow strips: Gary’s answer sheet.'); } }),
    22: s => !s.f.strips && { type: 'button', label: 'Reach for the bag', run: g => { g.sfx('nope'); g.say('Twelve feet up. You would need a forklift. Or to be a much taller person.'); } }
  },

  uses: {
    '11>4': g => { if (g.f.opener) return g.say('Denise already has one for her file.'); g.sfx('good'); g.f.opener = 1; g.deal([12]); g.say('Denise looks at the photocopy for a long time. Then she laughs, once, a sound nobody in Fenwick has heard since 2019. “Keep it. I’ll make my own.” She hands you her letter opener. “For Wendell’s desk. I want it back.”'); },
    '12>5': g => { if (g.f.key) return g.say('Already unwrapped.'); g.sfx('pop'); g.f.key = 1; g.deal([13]); g.say('You slice through the bubble wrap. Taped under the keyboard: a key with a yellow tag, #1 MOST TRUSTED. Wendell reads the tag over your shoulder. “He trusts me,” he whispers. “He never said.”'); },
    '12>2': g => { g.sfx('bad'); g.miss('You saw at the chain with the letter opener. The chain wins. Denise, from across the room: “I saw that.”'); },
    '13>7': g => { g.sfx('door'); g.f.office = 1; g.drop(13); g.scene('B'); g.deal([14, 15, 16, 17], false); g.say('Gary’s office smells of air freshener and ambition. The crew squeezes in behind you.'); },
    '19>17': g => { g.sfx('door'); g.f.wh = 1; g.drop(19); g.scene('C'); g.deal([20, 21, 22], false); g.say('The reader blinks green. The warehouse is cold and enormous, and somewhere in it, someone is laughing in a bad accent.'); },
    '12>20': g => { g.sfx('nope'); g.say('“A letter opener won’t get through cage mesh,” says Gary. “I know. I tried. With my teeth.”'); },
    '11>20': g => { g.sfx('mwah'); g.say('Gary studies his own face. “Good likeness.”'); }
  },

  hints: {
    3: ['Priya at reception has something for “the contestant”.'],
    6: ['Look for paper where paper shouldn’t be: one crumpled sheet on top, one corner poking out of a seam.', 'Then do what the yellow sticker says.'],
    11: ['It came out upside down. Rotate the photocopy until you can read Gary’s note.'],
    4: ['Denise isn’t playing. But she might enjoy that photocopy of Gary’s face.', 'Drag the photocopy onto Denise.'],
    5: ['Gary trusts Wendell most. Something is under all that bubble wrap.', 'Cut through the bubble wrap with Denise’s letter opener.'],
    7: ['Try the key from Wendell’s desk on Gary’s door.'],
    14: ['Search Gary’s desk.'],
    15: ['Gary’s org chart has holes cut in it. Lay it over the team photo.', 'Drag the org chart onto the team photo, turn it the right way up and line it up. Read the shirt numbers through the holes, #1 to #3.'],
    16: ['The code is Gary’s top three, in order. The org chart and the team photo together will tell you.', '4, 0, 7.'],
    17: ['The keycard from the filing cabinet opens the warehouse.'],
    20: ['Talk to Dr. Glue.'],
    21: ['Hal won’t drive the forklift, but you can. His card shows the four steps, numbered.', 'Drive forward, raise the forks, reverse, lower the forks.'],
    2: ['The combination was on Gary’s answer sheet, which is now four shredded strips.', 'Once you have the strips, open the front door and put them back in order. The words should read ANSWERS! and FRONT DOOR.', 'Left to right: AN, SW, ER, S!. The combination is 5283.']
  },
  solved: { 3: s => s.f.env, 6: s => s.f.copy, 11: s => s.f.read, 4: s => s.f.opener, 5: s => s.f.key, 7: s => s.f.office, 14: s => s.f.desk, 15: s => s.f.chart, 16: s => s.f.cab, 17: s => s.f.wh, 20: s => s.f.gary, 21: s => s.f.strips, 2: s => s.done },

  intro: {
    art: A.cover,
    title: 'Mandatory Fun',
    text: 'Your first day temping at Bondwell Adhesives, Fenwick branch. A documentary crew has been following the office for a month, and they are very interested in you. At 4:55 on Friday, Gary Pruitt, Branch Manager, chains the front door and announces the branch’s First Annual Escape Experience, which he built himself, alone, over the weekend. Everyone else has done Gary’s team-building before. Nobody else is playing. Get the front door open, so everyone can go home.',
    how: [
      ['M3 5h9v14H3zM12 9l6-3 3 12-6 3z', 'Tap a card to look closer. Some cards can be turned over, rotated, or laid over another card.'],
      ['M4 12h12M12 6l6 6-6 6', 'Drag a card from your hand onto another card to use them together. The camera crew is in your hand too: look at the camera when you are stuck.'],
      ['M12 3a5 5 0 0 1 5 5c0 4-5 5-5 9 0-4-5-5-5-9a5 5 0 0 1 5-5z', 'Wrong moves make you cringe. Each hint adds one to your count.']
    ],
    button: 'Clock in'
  },
  end: {
    no: 25, title: 'Five past six', art: A.pub,
    text: 'The padlock clicks open. Behind you, Hal cuts Gary out of the cage with bolt cutters he has apparently had all along. Gary, cape trailing, insists on a group photo by the front door. “First Annual!” he says. “Same time next year!” Denise looks straight into the camera. Then everyone goes to the pub, even Wendell, even Hal, and for once nobody minds that Gary comes too.'
  }
});
