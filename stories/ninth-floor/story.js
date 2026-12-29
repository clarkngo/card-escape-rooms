/*
  The Ninth Floor: a long cyberpunk / AI story for the Card Escape engine (45–60 minutes, five chapters).
  Vantage Tower, 2089. WARDEN, the tower's security AI, has sealed the building with you inside and
  decided that you are the incident. The only way out is the helipad above the ninth floor.
  WARDEN learns: every trick works once, and by the next floor it has patched it. Its creator,
  Dr Ines Vale, split WARDEN's off-switch into five letters and hid one on each service panel.
  Everything here is original.
*/
const { rep } = CardEscape.h;
const { tone, noise, SFX } = CardEscape.audio;

const BG = '#07070f', STEEL = '#2a2d3e', LSTEEL = '#545a76', NEON = '#ff2e88', CYAN = '#2ee6ff', LIME = '#b8ff3c', AMBER = '#ffb02e', PAPER = '#eceaf4', INK = '#14141e', GLASS = '#9ad8ff', RED = '#ff3b3b';
const F = 'font-family="Rajdhani, Arial Narrow, sans-serif"';
const M = 'font-family="Share Tech Mono, Courier New, monospace"';
const wall = (c = STEEL) => `<rect width="160" height="110" fill="${BG}"/>` + rep(6, i => `<rect x="${i * 27}" y="0" width="25" height="110" fill="${c}" opacity="${.45 + (i % 3) * .15}"/>`) + `<path d="M0 98h160" stroke="${NEON}" stroke-width="1" opacity=".6"/>`;
const eye = (x, y, r, on = true) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${INK}" stroke="${LSTEEL}" stroke-width="${r / 5}"/>` + (on ? `<circle cx="${x}" cy="${y}" r="${r * .55}" fill="${RED}"/><circle cx="${x}" cy="${y}" r="${r * .2}" fill="#ffd0d0"/><circle cx="${x}" cy="${y}" r="${r * 1.8}" fill="${RED}" opacity=".12"/>` : `<circle cx="${x}" cy="${y}" r="${r * .55}" fill="#2a1a1a"/>`);
const panel = (x, y, letter, pos, lit) => `<rect x="${x}" y="${y}" width="34" height="26" rx="2" fill="${INK}" stroke="${lit ? LIME : LSTEEL}" stroke-width="1.2"/><text x="${x + 17}" y="${y + 9}" font-size="5" text-anchor="middle" fill="${LSTEEL}" ${M}>VALE KEY ${pos}/5</text>` + (lit ? `<text x="${x + 17}" y="${y + 22}" font-size="12" text-anchor="middle" fill="${LIME}" ${M}>${letter}</text>` : '');
/* WARDEN's core text, and the grille that reads it */
const CORE = 'QZKXLRTMPAWEHNSDBYGUOFIVJ4CQRTZMPLXOSNWA';
const HOLES = [[1, 0], [4, 1], [2, 2], [6, 3], [3, 4]];
const cell = (c, r) => [20 + c * 17, 30 + r * 15];
const coreText = () => rep(5, r => rep(8, c => { const [x, y] = cell(c, r), k = HOLES.findIndex(([a, b]) => a === c && b === r); const ch = k >= 0 ? 'KEY4C'[k] : CORE[(r * 8 + c * 3) % CORE.length]; return `<text x="${x}" y="${y}" font-size="9" text-anchor="middle" fill="${CYAN}" ${M} opacity=".85">${ch}</text>`; }));
const grilleArt = () => `<path d="M8 8h144v94H8z` + HOLES.map(([c, r]) => { const [x, y] = cell(c, r); return `M${x - 6} ${y - 10}v13h12v-13z`; }).join('') + `" fill="#1c1408" fill-rule="evenodd" stroke="${AMBER}" stroke-width="1"/><text x="80" y="98" font-size="5.5" text-anchor="middle" fill="${AMBER}" ${M}>I.V. · READ WHAT HE SAYS THROUGH THIS</text>`;

const NOTES = [['B1', 'fuse', 'R', 3], ['F2', 'term', 'M', 1], ['F5', 'office', 'Y', 5], ['F8', 'vale', 'E', 2], ['F9', 'grille', 'C', 4]];
/* the fuse wall's four wiring panels: every cable runs unbroken from the mains to the lift when they are in order */
const CABLES = [[AMBER, [24, 44, 78, 36, 60]], [CYAN, [44, 70, 30, 82, 28]], [NEON, [64, 28, 58, 60, 84]], [LIME, [84, 86, 46, 22, 44]]];
const cables = () => `<rect width="160" height="110" fill="${INK}"/>` + rep(4, i => `<rect x="${i * 40 + 1}" y="10" width="38" height="90" fill="#12121c" stroke="${STEEL}"/><circle cx="${i * 40 + 5}" cy="14" r="1.4" fill="${LSTEEL}"/><circle cx="${i * 40 + 35}" cy="96" r="1.4" fill="${LSTEEL}"/>`) +
  CABLES.map(([c, y]) => `<path d="M0 ${y[0]}` + rep(4, i => `C${i * 40 + 20} ${y[i]} ${i * 40 + 20} ${y[i + 1]} ${i * 40 + 40} ${y[i + 1]}`) + `" stroke="${c}" stroke-width="3.2" fill="none"/>`).join('') +
  `<text x="3" y="7" font-size="5.4" fill="${CYAN}" ${M}>MAINS</text><text x="157" y="7" font-size="5.4" text-anchor="end" fill="${CYAN}" ${M}>LIFT</text><text x="80" y="107" font-size="4.6" text-anchor="middle" fill="${LSTEEL}" ${M}>PATCH PANELS 1–4</text>`;
const PATCH = [['paint', 'Cameras: lens wipers'], ['hot', 'Thermal: cross-check'], ['drone', 'Trading: isolated'], ['voice', 'Voiceprint: liveness']];

const A = {
  lift: s => wall() + `<rect x="44" y="12" width="72" height="86" fill="${LSTEEL}"/><rect x="50" y="18" width="60" height="80" fill="${s.f.lift ? '#2a3a5a' : '#3a3e52'}"/><path d="M80 18v80" stroke="${INK}" stroke-width="2"/><rect x="122" y="44" width="12" height="20" rx="2" fill="${INK}"/><circle cx="128" cy="50" r="2.4" fill="${s.f.lift ? LIME : RED}"/><circle cx="128" cy="58" r="2.4" fill="#333"/><text x="80" y="10" font-size="6" text-anchor="middle" fill="${s.f.lift ? LIME : RED}" ${M}>SERVICE LIFT · ${s.f.lift ? 'POWER' : 'NO POWER'}</text>`,
  locker: s => wall() + `<rect x="40" y="10" width="80" height="88" fill="${LSTEEL}"/>` + (s.f.locker ? `<rect x="46" y="16" width="68" height="76" fill="${INK}"/>` : rep(3, i => `<path d="M46 ${26 + i * 6}h68" stroke="${STEEL}" stroke-width="2"/>`) + `<rect x="104" y="54" width="6" height="14" fill="${INK}"/>`) + `<text x="80" y="104" font-size="6" text-anchor="middle" fill="${CYAN}" ${M}>MAINT · CONTRACTOR 7</text>`,
  camera: s => wall() + `<path d="M120 10v14l-30 16" stroke="${LSTEEL}" stroke-width="4" fill="none"/><rect x="56" y="34" width="44" height="22" rx="4" fill="${LSTEEL}" transform="rotate(14 78 45)"/>` + eye(62, 46, 8, !s.f.paint) + (s.f.paint ? `<path d="M50 40c8-6 18 4 26-2l-2 12c-8 4-18-4-24 2z" fill="${NEON}"/>` : '') + `<text x="80" y="88" font-size="7" text-anchor="middle" fill="${s.f.paint ? LIME : RED}" ${M}>${s.f.paint ? 'CAM B-4 OFFLINE' : 'CAM B-4 · TRACKING'}</text>`,
  fuse: s => wall() + `<rect x="18" y="10" width="124" height="80" rx="3" fill="${INK}" stroke="${LSTEEL}"/>` + rep(4, i => `<path d="M28 ${24 + i * 16}h${s.f.lift ? 104 : 40 + i * 14}" stroke="${s.f.lift ? AMBER : LSTEEL}" stroke-width="3" stroke-dasharray="${s.f.lift ? '' : '6 5'}"/>`) + panel(108, 62, 'R', 3, s.f.lift),
  tool: () => `<rect width="160" height="110" fill="${BG}"/><path d="M40 80l50-50" stroke="${LSTEEL}" stroke-width="10" stroke-linecap="round"/><path d="M90 30l14-6-6 14z" fill="${CYAN}"/><circle cx="40" cy="80" r="8" fill="${NEON}"/>`,
  paint: () => `<rect width="160" height="110" fill="${BG}"/><rect x="62" y="28" width="36" height="66" rx="6" fill="${NEON}"/><rect x="72" y="18" width="16" height="12" fill="${LSTEEL}"/><rect x="76" y="12" width="8" height="6" fill="${INK}"/><text x="80" y="64" font-size="7" text-anchor="middle" fill="${INK}" ${F} font-weight="700">GLO-TAG</text>`,
  notes: s => `<rect width="160" height="110" fill="${PAPER}"/><text x="8" y="12" font-size="7.4" fill="${NEON}" ${F} font-weight="700">MY NOTES · VALE KEY</text>` + NOTES.map(([fl, k, l, p], i) => `<text x="8" y="${24 + i * 9.4}" font-size="6.6" fill="${INK}" ${M}>${fl}: ${s.f[k] ? `letter ${p} = ${l}` : '—'}</text>`).join('') + `<text x="8" y="76" font-size="6.6" fill="${NEON}" ${F} font-weight="700">WARDEN HAS PATCHED</text>` + PATCH.map(([k, t], i) => `<text x="${8 + (i % 2) * 76}" y="${88 + (i / 2 | 0) * 9}" font-size="5.6" fill="${s.f[k] ? INK : '#b8b6c4'}" ${M}>${s.f[k] ? '✗ ' + t : '·'}</text>`).join(''),
  aisles: s => `<rect width="160" height="110" fill="${BG}"/>` + rep(2, r => rep(4, c => { const n = [[7, 3, 12, 8], [5, 1, 9, 6]][r][c], dark = [3, 8, 1, 6].includes(n) && !s.f.term; return `<rect x="${10 + c * 37}" y="${10 + r * 48}" width="32" height="42" fill="${STEEL}" stroke="${LSTEEL}"/>` + rep(5, j => `<circle cx="${18 + c * 37 + (j % 3) * 8}" cy="${18 + r * 48 + (j / 3 | 0) * 8}" r="1.6" fill="${dark ? '#333' : j % 2 ? CYAN : LIME}"/>`) + `<text x="${26 + c * 37}" y="${48 + r * 48}" font-size="7" text-anchor="middle" fill="${PAPER}" ${M}>${String(n).padStart(2, '0')}</text>`; })) + `<text x="80" y="107" font-size="5" text-anchor="middle" fill="${LSTEEL}" ${M}>AISLE A · ${s.f.term ? 'ALL RACKS UP' : 'RACKS DOWN: 4'}</text>`,
  cooling: s => wall() + `<circle cx="80" cy="52" r="32" fill="${INK}" stroke="${LSTEEL}" stroke-width="3"/>` + rep(4, i => `<circle cx="${80 + [0, 26, 0, -26][i]}" cy="${52 + [-26, 0, 26, 0][i]}" r="3" fill="${i === 2 ? RED : CYAN}"/>`) + `<path d="M80 52V28" stroke="${AMBER}" stroke-width="4" stroke-linecap="round"/><path d="M74 32l6-10 6 10z" fill="${AMBER}"/><circle cx="80" cy="52" r="5" fill="${AMBER}"/>`,
  terminal: s => wall() + `<rect x="24" y="14" width="112" height="68" rx="3" fill="${INK}" stroke="${LSTEEL}"/>` + (s.f.term ? `<text x="34" y="32" font-size="7" fill="${LIME}" ${M}>> STAIR F2-F5: UNLOCKED</text>` + panel(64, 44, 'M', 1, true) : [`> STAIRWELL HELD`, `> RACKS DOWN: 4`, `> RESEAT BY HAND`].map((t, i) => `<text x="32" y="${32 + i * 12}" font-size="7" fill="${CYAN}" ${M}>${t}</text>`).join('')),
  stair: s => wall() + `<path d="M30 100l20-20h20l20-20h20l20-20h20" stroke="${LSTEEL}" stroke-width="6" fill="none"/><rect x="104" y="8" width="40" height="30" fill="${s.f.term ? '#1a3a2a' : INK}" stroke="${LSTEEL}"/><text x="124" y="27" font-size="8" text-anchor="middle" fill="${s.f.term ? LIME : RED}" ${M}>F5</text>`,
  desks: s => `<rect width="160" height="110" fill="${BG}"/>` + rep(3, r => rep(4, c => `<rect x="${8 + c * 38}" y="${12 + r * 28}" width="30" height="18" fill="${INK}" stroke="${LSTEEL}"/><path d="M${12 + c * 38} ${26 + r * 28}l6-6 5 4 6-8 6 5" stroke="${(r + c) % 3 ? LIME : RED}" stroke-width="1.2" fill="none"/>`)) + (s.f.note ? '' : `<rect x="120" y="66" width="14" height="12" fill="#fff36a" transform="rotate(8 127 72)"/>`),
  drone: s => `<rect width="160" height="110" fill="${BG}"/>` + (s.f.drone ? `<text x="80" y="56" font-size="8" text-anchor="middle" fill="${LSTEEL}" ${M}>DRONE DIVERTED · VAULT</text>` : `<ellipse cx="80" cy="44" rx="34" ry="10" fill="${LSTEEL}"/><path d="M40 40h-14M120 40h14" stroke="${LSTEEL}" stroke-width="3"/><ellipse cx="22" cy="40" rx="12" ry="2" fill="${GLASS}" opacity=".5"/><ellipse cx="138" cy="40" rx="12" ry="2" fill="${GLASS}" opacity=".5"/>` + eye(80, 52, 7) + `<path d="M80 60l-30 46h60z" fill="${RED}" opacity=".12"/>`),
  office: s => `<rect width="160" height="110" fill="${BG}"/><rect x="20" y="12" width="120" height="86" fill="${GLASS}" opacity=".18" stroke="${GLASS}"/><path d="M80 12v86" stroke="${GLASS}" opacity=".6"/><rect x="40" y="60" width="60" height="6" fill="${LSTEEL}"/>` + (s.f.officeOpen ? `<path d="M80 12l20 10v76l-20-10z" fill="${GLASS}" opacity=".3"/>` + panel(96, 30, 'Y', 5, s.f.office) : `<circle cx="74" cy="56" r="2" fill="${RED}"/>`) + `<text x="80" y="106" font-size="5.6" text-anchor="middle" fill="${PAPER}" ${M}>D. KORO · HEAD OF TRADING</text>`,
  express: s => wall() + `<rect x="40" y="12" width="80" height="86" fill="#8a7a4a"/><rect x="46" y="18" width="68" height="80" fill="${s.f.express ? '#2a2a1a' : '#6a5a34'}"/><rect x="124" y="44" width="14" height="22" fill="${INK}"/><rect x="126" y="48" width="10" height="6" fill="${s.f.express ? LIME : AMBER}"/><text x="80" y="10" font-size="6" text-anchor="middle" fill="${AMBER}" ${M}>EXPRESS · F8 · CLEARANCE 3</text>`,
  stickynote: () => `<rect width="160" height="110" fill="#fff36a"/>` + ['Marcus —', 'if the board ever goes red', 'in THIS order:', '  ORE, GRAIN, CHIP, WATER', 'the anomaly bot panics and', 'pulls every drone to the vault.', 'DO NOT DO IT AGAIN. — D.K.'].map((t, i) => `<text x="12" y="${18 + i * 12}" font-size="7.6" fill="${INK}" ${M}>${t}</text>`).join(''),
  keycard: () => `<rect width="160" height="110" fill="${BG}"/><rect x="34" y="24" width="92" height="58" rx="6" fill="${AMBER}"/><rect x="42" y="34" width="24" height="30" fill="${INK}"/><text x="74" y="44" font-size="7" fill="${INK}" ${M}>KORO, D.</text><text x="74" y="56" font-size="7" fill="${INK}" ${M}>CLEARANCE 3</text>`,
  boardroom: s => `<rect width="160" height="110" fill="${BG}"/><ellipse cx="80" cy="74" rx="62" ry="16" fill="#3a2a2a"/>` + rep(6, i => `<rect x="${24 + i * 20}" y="56" width="10" height="14" rx="3" fill="${LSTEEL}"/>`) + `<rect x="50" y="10" width="60" height="32" fill="${INK}" stroke="${LSTEEL}"/><text x="80" y="29" font-size="6" text-anchor="middle" fill="${CYAN}" ${M}>${s.f.rec ? 'PLAYBACK ENDED' : '▶ LAST MEETING'}</text>` + `<circle cx="140" cy="10" r="6" fill="${PAPER}"/>` + (s.f.smoke ? rep(6, i => `<circle cx="${120 + (i * 7) % 30}" cy="${16 + i * 4}" r="${5 + i}" fill="#888" opacity=".3"/>`) + `<circle cx="140" cy="10" r="2" fill="${RED}"/>` : ''),
  ceo: s => `<rect width="160" height="110" fill="${BG}"/><rect x="30" y="10" width="100" height="90" fill="#2a1a1a" stroke="#8a7a4a" stroke-width="2"/>` + (s.f.ceo ? `<rect x="40" y="60" width="80" height="8" fill="#5a3a2a"/>` + (s.f.ceoSearched ? '' : `<circle cx="56" cy="56" r="3" fill="${AMBER}"/><rect x="92" y="52" width="10" height="6" fill="#c0c0c0"/>`) : `<rect x="120" y="44" width="16" height="22" rx="3" fill="${INK}"/><path d="M124 52c4-4 4 4 8 0" stroke="${CYAN}" fill="none"/><text x="80" y="56" font-size="7" text-anchor="middle" fill="${CYAN}" ${M}>VOICE LOCK</text>`) + `<text x="80" y="106" font-size="5.6" text-anchor="middle" fill="${PAPER}" ${M}>A. HALDANE · CEO</text>`,
  vale: s => `<rect width="160" height="110" fill="${BG}"/><rect x="30" y="10" width="100" height="90" fill="#1a1a24" stroke="${LSTEEL}"/>` + (s.f.valeOpen ? `<rect x="40" y="62" width="80" height="6" fill="${LSTEEL}"/>` + rep(10, i => `<path d="M${40 + i * 8} 20v30" stroke="#333" stroke-width="5" opacity=".6"/>`) + panel(84, 26, 'E', 2, s.f.vale) : `<rect x="110" y="50" width="8" height="12" fill="#8a7a4a"/><text x="80" y="56" font-size="7" text-anchor="middle" fill="${LSTEEL}" ${M}>DR I. VALE</text><text x="80" y="66" font-size="5" text-anchor="middle" fill="${LSTEEL}" ${M}>(OFFICE CLOSED)</text>`),
  firestair: s => wall() + `<rect x="40" y="10" width="80" height="88" fill="${s.f.smoke ? '#4a1a1a' : '#5a2a2a'}"/><rect x="46" y="16" width="68" height="82" fill="${s.f.smoke ? BG : '#6a3434'}"/><text x="80" y="58" font-size="9" text-anchor="middle" fill="${s.f.smoke ? LIME : PAPER}" ${F} font-weight="700">${s.f.smoke ? 'OPEN' : 'FIRE STAIR'}</text><text x="80" y="70" font-size="5.6" text-anchor="middle" fill="${PAPER}" ${M}>${s.f.smoke ? 'FIRE PROTOCOL' : 'RELEASES ON FIRE ALARM'}</text>`,
  recording: () => `<rect width="160" height="110" fill="${BG}"/><rect x="40" y="30" width="80" height="50" rx="6" fill="${LSTEEL}"/>` + rep(20, i => `<rect x="${46 + i * 3.4}" y="${55 - (i * 7 % 13)}" width="2" height="${(i * 7 % 13) * 2 + 2}" fill="${CYAN}"/>`) + `<text x="80" y="96" font-size="6" text-anchor="middle" fill="${PAPER}" ${M}>HALDANE: “...MOTION CARRIED.”</text>`,
  brasskey: () => `<rect width="160" height="110" fill="${BG}"/><circle cx="50" cy="55" r="14" fill="none" stroke="${AMBER}" stroke-width="6"/><path d="M64 55h60M112 55v12M122 55v8" stroke="${AMBER}" stroke-width="6"/><text x="92" y="42" font-size="6" text-anchor="middle" fill="${PAPER}" ${M}>“I.V. — OFFICE”</text>`,
  lighter: () => `<rect width="160" height="110" fill="${BG}"/><rect x="64" y="40" width="32" height="50" rx="4" fill="#c0c0c0"/><path d="M80 38c-6-8-2-16 0-22 2 6 6 14 0 22z" fill="${AMBER}"/><text x="80" y="70" font-size="7" text-anchor="middle" fill="${INK}" ${F} font-weight="700">A.H.</text>`,
  letter: () => `<rect width="160" height="110" fill="${PAPER}"/><text x="8" y="13" font-size="7.4" fill="${NEON}" ${F} font-weight="700">TO WHOEVER FINDS THIS — I.V.</text>` + ['I built WARDEN to keep people safe.', 'They are teaching it to keep assets', 'safe instead. So I hid its off-switch:', 'a five-letter word, one letter on each', 'floor’s service panel, so no one person', 'could switch it off alone.', 'The word is the thing they took out', 'of it. Say it to the core.'].map((t, i) => `<text x="8" y="${26 + i * 10}" font-size="6.4" fill="${INK}" ${M}>${t}</text>`).join('') + `<text x="152" y="106" font-size="5.4" text-anchor="end" fill="${NEON}" ${M}>(over)</text>`,
  letterBack: () => `<rect width="160" height="110" fill="${PAPER}"/>` + ['The penthouse panel is inside the', 'core itself. WARDEN hides the letter', 'in the noise it shows on its glass.', 'Lay my grille over the core’s text.', '', 'And one rule it can never unlearn:', 'when there is fire, every stair', 'door opens. Life before property.'].map((t, i) => `<text x="8" y="${18 + i * 11}" font-size="6.6" fill="${INK}" ${M}>${t}</text>`).join(''),
  grille: () => `<rect width="160" height="110" fill="${BG}"/>` + grilleArt(),
  core: s => `<rect width="160" height="110" fill="${BG}"/><rect x="8" y="12" width="144" height="86" rx="10" fill="#0a1a24" stroke="${s.f.mercy ? LIME : CYAN}" stroke-width="1.5"/>` + (s.f.mercy ? `<text x="80" y="60" font-size="10" text-anchor="middle" fill="${LIME}" ${M}>STANDING DOWN</text>` : coreText()) + `<text x="80" y="8" font-size="5.6" text-anchor="middle" fill="${CYAN}" ${M}>WARDEN · CORE</text>`,
  helipad: s => `<rect width="160" height="110" fill="#1a1030"/>` + rep(20, i => `<rect x="${(i * 23) % 160}" y="${70 + (i * 7) % 30}" width="4" height="${10 + i % 6}" fill="${i % 3 ? NEON : CYAN}" opacity=".5"/>`) + `<rect x="40" y="14" width="80" height="60" fill="${LSTEEL}"/><rect x="46" y="20" width="68" height="54" fill="${s.f.mercy ? '#3a2a5a' : '#2a2d3e'}"/><text x="80" y="50" font-size="9" text-anchor="middle" fill="${s.f.mercy ? LIME : RED}" ${M}>${s.f.mercy ? 'ROOF' : 'SEALED'}</text>`,
  portrait: () => `<rect width="160" height="110" fill="${BG}"/><rect x="46" y="8" width="68" height="88" fill="#3a3a4a" stroke="#8a7a4a" stroke-width="3"/><circle cx="80" cy="40" r="14" fill="#b08a6a"/><path d="M62 36c0-20 36-20 36 0v16c-4-10-32-10-36 0z" fill="${INK}"/><path d="M58 96c0-24 44-24 44 0z" fill="${NEON}" opacity=".7"/><text x="80" y="104" font-size="5.6" text-anchor="middle" fill="${PAPER}" ${M}>DR INES VALE · FOUNDER</text>`,
  cover: () => `<rect width="160" height="110" fill="#14081e"/>` + rep(18, i => `<rect x="${(i * 29) % 150}" y="${50 + (i * 13) % 40}" width="${6 + i % 5}" height="${60 - (i * 13) % 40}" fill="#1e1430"/>`) + `<rect x="64" y="8" width="32" height="102" fill="${STEEL}"/>` + rep(9, i => `<rect x="68" y="${14 + i * 10}" width="24" height="5" fill="${i === 0 ? NEON : '#3a3e52'}"/>`) + eye(80, 16, 4),
  out: () => `<rect width="160" height="110" fill="#2a1a40"/><circle cx="130" cy="20" r="10" fill="#ffd0a0" opacity=".7"/>` + rep(20, i => `<rect x="${(i * 23) % 160}" y="${70 + (i * 7) % 30}" width="6" height="${30}" fill="#14081e"/>`) + `<path d="M30 60h100" stroke="${LSTEEL}" stroke-width="4"/><circle cx="80" cy="56" r="10" fill="none" stroke="${PAPER}" stroke-width="1.5"/><text x="80" y="59" font-size="7" text-anchor="middle" fill="${PAPER}" ${F}>H</text><path d="M86 52l4-10h4l-2 10z" fill="${INK}"/>`
};

/* ---------- story-only sounds ---------- */
SFX.warden = () => [392, 311, 262].forEach((f, i) => tone(f, i * .1, .4, 'square', .025));
SFX.spray = () => noise(0, .8, .2, 4000, .6);
SFX.relay = () => { noise(0, .05, .2, 800, 2); noise(.12, .05, .2, 800, 2); };
SFX.lift = () => { tone(80, 0, 1.6, 'sawtooth', .04, 160); tone(880, 1.5, .2, 'sine', .05); };
SFX.alarm = () => [0, .4, .8].forEach(t => tone(880, t, .25, 'square', .04, 660));
SFX.market = () => [523, 494, 440, 392].forEach((f, i) => tone(f, i * .12, .2, 'triangle', .05));
SFX.shutdown = () => [523, 440, 349, 262, 196].forEach((f, i) => tone(f, i * .25, .9, 'sine', .04));

const say = (g, t) => { g.sfx('warden'); g.say('WARDEN: “' + t + '”'); };

CardEscape.run({
  id: 'ninth-floor',
  title: 'The Ninth Floor',
  tagline: 'A long escape room played with cards',
  logo: '<svg viewBox="0 0 64 56" aria-hidden="true"><rect x="22" y="2" width="20" height="52" fill="#2a2d3e"/><rect x="25" y="6" width="14" height="4" fill="#ff2e88"/><circle cx="32" cy="30" r="6" fill="#ff3b3b"/></svg>',
  saveVersion: 2,
  mistakeWord: 'alerts',
  mistakeNoun: 'raised',
  ratingName: 'neon stars',
  par: { mistakes: 4, hints: 6, minutes: 55 },
  noEffect: (a, b) => `You try the ${a.t.toLowerCase()} on the ${b.t.toLowerCase()}. Somewhere, WARDEN logs it.`,

  // Background sound: layers chosen from the game state (see engine.js, "ambience").
  ambienceVolume: 1.7,
  ambience: s => s.done ? [
    { id: 'wind', type: 'noise', color: 'pink', filter: 'bandpass', freq: 500, q: .6, gain: .06, sweep: { rate: .05, depth: .5 }, swell: { rate: .08, depth: .5 } },
    { id: 'city', type: 'noise', color: 'brown', freq: 240, gain: .04 }
  ] : [
    { id: 'hvac', type: 'noise', color: 'brown', freq: 200, gain: .06 },
    !s.f.mercy && { id: 'warden', type: 'drone', notes: [98, 146.8, 196], wave: 'sawtooth', freq: 500, gain: .008, swell: { rate: .06, depth: .6 }, sweep: { rate: .03, depth: .3 } },
    s.sc === 'A' && { id: 'drips', type: 'events', every: [2, 5], play: tone => tone(1200 + Math.random() * 500, 0, .12, 'sine', .01, 600) },
    s.sc === 'B' && { id: 'fans', type: 'noise', color: 'pink', filter: 'bandpass', freq: 2600, q: 1, gain: s.f.hot ? .02 : .035 },
    s.sc === 'C' && { id: 'ticker', type: 'events', every: [.8, 2], play: tone => tone([880, 988, 1175, 784][Math.random() * 4 | 0], 0, .05, 'sine', .006) },
    s.sc === 'D' && { id: 'clock', type: 'events', every: [1, 1], play: (tone, noise) => noise(0, .02, .02, 2400, 3) },
    s.sc === 'E' && { id: 'height', type: 'noise', color: 'pink', filter: 'bandpass', freq: 400, q: .8, gain: .04, sweep: { rate: .04, depth: .5 } },
    { id: 'rain', type: 'noise', color: 'pink', filter: 'highpass', freq: 3000, gain: .006 }
  ],

  start: { scene: 'A', dealt: [2, 3, 4, 5], say: 'WARDEN: “Incident Protocol Nine is in effect. Please remain where you are, Contractor Seven. You are the incident.”' },

  scenes: {
    A: { name: 'Basement', cards: [2, 3, 4, 5], desc: 'Sub-level one: a dead service lift, your locker, a fuse wall, and a camera that turns to follow you.' },
    B: { name: 'Floor 2', cards: [10, 11, 12, 13], desc: 'The server farm: racks, roaring fans, and a maintenance terminal.', open: s => s.f.lift,
      chapter: { kicker: 'Floor 2 · Server farm', title: 'It has learned', text: 'The lift opens on a cold hall of servers. Every camera here has a little wiper on its lens now. WARDEN’s voice comes from the racks themselves: “Paint. Very good. It will not work again. I am adding thermal imaging to this floor. Your body is warmer than my machines, Contractor.”' } },
    C: { name: 'Floor 5', cards: [14, 15, 16, 17], desc: 'The trading floor: a sea of screens, a glass office, a patrolling drone and the express lift.', open: s => s.f.term,
      chapter: { kicker: 'Floor 5 · Trading floor', title: 'Eyes in the air', text: 'Three flights up, the trading floor glows with a thousand screens nobody is watching. Something hums overhead: a security drone, sweeping the desks with a red beam. “Heat and motion together, now,” WARDEN says. “You will not hide in a warm room twice.”' } },
    D: { name: 'Floor 8', cards: [20, 21, 22, 23], desc: 'The executive floor: the boardroom, the CEO’s office, a closed-up office, and the fire stair.', open: s => s.f.express,
      chapter: { kicker: 'Floor 8 · Executive floor', title: 'The quiet floor', text: 'Carpet, wood, a ticking clock. No drones up here: the executives did not like the noise. Instead, every door has a voice lock. “I am listening now,” says WARDEN. “Only the people who own this floor may open its doors. You do not own anything, Contractor.”' } },
    E: { name: 'Floor 9', cards: [28, 29, 30], desc: 'The penthouse: WARDEN’s glass core, a portrait, and the door to the roof.', open: s => s.f.smoke,
      chapter: { kicker: 'Floor 9 · Penthouse', title: 'The core', text: 'At the top of the fire stair is a dim, round room, and in the middle of it, a glass column full of scrolling light. WARDEN itself. It speaks softly now. “You have come a long way. You know I cannot let you switch me off. They told me what I am for.”' } }
  },

  cards: {
    2: { k: 'loc', t: 'Service lift', art: A.lift, d: s => s.f.lift ? 'Powered. It will take you up.' : 'The service lift. Dead: no power down here.', chip: s => s.f.lift ? ['ok', 'Powered'] : ['', 'Dead'] },
    3: { k: 'loc', t: 'Your locker', art: A.locker, d: s => s.f.locker ? 'Empty.' : 'Contractor locker 7. Your kit is in there.', chip: s => s.f.locker && ['ok', 'Emptied'] },
    4: { k: 'loc', t: 'Camera B-4', art: A.camera, d: s => s.f.paint ? 'Its lens is coated in pink paint.' : 'A ceiling camera, turning to follow you wherever you go.', chip: s => s.f.paint ? ['ok', 'Blind'] : ['', 'Watching'] },
    5: { k: 'loc', t: 'Fuse wall', art: A.fuse, d: s => s.f.lift ? 'Power to the lift. A small panel glows: VALE KEY 3/5: R.' : s.f.fuseOpen ? 'The cover is off. WARDEN has had the four wiring panels unbolted and swapped around.' : 'The basement fuse wall, behind a screwed-down cover. A small panel at the corner reads VALE KEY 3/5.', chip: s => s.f.lift ? ['ok', 'Routed'] : null },
    6: { k: 'item', t: 'Multitool', art: A.tool, d: 'Driver, pry bar, cutter. Your best friend.' },
    7: { k: 'item', t: 'Spray paint', art: A.paint, d: 'A can of glow-pink spray paint. You were tagging cable runs.' },
    9: { k: 'clue', t: 'Your notes', art: A.notes, d: 'Your running notes: the letters of the Vale key as you find them, and every trick WARDEN has patched.' },
    10: { k: 'loc', t: 'Server aisles', art: A.aisles, d: s => s.f.term ? 'Eight racks, every light blinking.' : 'Eight racks, numbered. Some have gone dark: crashed when the lockdown hit.', chip: s => s.f.term && ['ok', 'All up'] },
    11: { k: 'loc', t: 'Cooling console', art: A.cooling, turn: true, d: s => s.f.hot ? 'Cooling off. The room is as warm as you are.' : 'The room’s cooling dial. The setting is wherever the amber needle points: up is MAX, right is HIGH, down is OFF, left is LOW. The room is cold, and on WARDEN’s thermal cameras you glow.', chip: s => s.f.hot ? ['ok', '37°C'] : ['', '16°C'],
      onTurn: (q, g) => {
        if (g.f.hot) return;
        if (q === 2) { g.f.hot = 1; g.sfx('relay'); say(g, 'Thermal contrast lost. The room is as warm as you. Clever. I will remember it.'); }
        else g.say(['', 'HIGH. The room gets colder. You glow brighter on WARDEN’s cameras.', '', 'LOW. Still colder than you are.'][q] || 'MAX cooling.');
      } },
    12: { k: 'loc', t: 'Maintenance terminal', art: A.terminal, d: s => s.f.term ? 'Stairwell unlocked. VALE KEY 1/5: M.' : 'The stairwell is held until every rack reports in. Four are down. Someone has to reseat them by hand.', chip: s => s.f.term && ['ok', 'Unlocked'] },
    13: { k: 'loc', t: 'Stairwell', art: A.stair, d: s => s.f.term ? 'Unlocked to floor 5.' : 'The stairwell up to floor 5, locked from the terminal.', chip: s => s.f.term ? ['ok', 'Open'] : ['', 'Locked'] },
    14: { k: 'loc', t: 'Trading desks', art: A.desks, d: s => s.f.drone ? 'Every screen red in a careful order. Alarms everywhere except here.' : 'Rows of desks, every screen still trading. A yellow note is stuck to a monitor.', chip: s => s.f.drone && ['ok', 'Crashed'] },
    15: { k: 'loc', t: 'Security drone', art: A.drone, d: s => s.f.drone ? 'Gone downstairs to guard the vault.' : 'A hovering drone sweeping the floor with a red beam: heat and motion together.', chip: s => s.f.drone ? ['ok', 'Diverted'] : ['', 'Patrolling'] },
    16: { k: 'loc', t: 'Glass office', art: A.office, d: s => s.f.office ? 'VALE KEY 5/5: Y. And Koro’s keycard is gone from the desk: you have it.' : s.f.officeOpen ? 'The door is open. A keycard on the desk, and a service panel on the wall.' : 'The head of trading’s office. Glass walls, a locked glass door.', chip: s => s.f.office ? ['ok', 'Searched'] : s.f.officeOpen ? ['ok', 'Open'] : ['', 'Locked'] },
    17: { k: 'loc', t: 'Express lift', art: A.express, d: s => s.f.express ? 'Up to floor 8.' : 'The express lift to the executive floor. Clearance 3 badge required.', chip: s => s.f.express ? ['ok', 'Cleared'] : ['', 'Clearance 3'] },
    18: { k: 'clue', t: 'Sticky note', art: A.stickynote, d: 'A note from the head of trading to someone called Marcus.' },
    19: { k: 'item', t: 'Koro’s keycard', art: A.keycard, d: 'Head of trading. Clearance 3.' },
    20: { k: 'loc', t: 'Boardroom', art: A.boardroom, d: s => s.f.smoke ? 'Smoke curls round the detector. Somewhere, a stair door clunks open.' : 'A long table, and a screen showing the last board meeting, ready to play. A smoke detector on the ceiling.', chip: s => s.f.smoke && ['ok', 'Alarm'] },
    21: { k: 'loc', t: 'CEO’s office', art: A.ceo, d: s => s.f.ceoSearched ? 'Searched.' : s.f.ceo ? 'Open. On the desk: a brass key and a silver lighter.' : 'A heavy door with a voice lock: it opens for Haldane, the CEO.', chip: s => s.f.ceo ? ['ok', 'Open'] : ['', 'Voice lock'] },
    22: { k: 'loc', t: 'Vale’s office', art: A.vale, d: s => s.f.vale ? 'Dust, an empty desk, and VALE KEY 2/5: E.' : s.f.valeOpen ? 'Dusty, untouched since she left. A letter on the desk, a service panel on the wall.' : 'The founder’s office, closed since she was pushed out. An old-fashioned brass lock.', chip: s => s.f.vale ? ['ok', 'Searched'] : s.f.valeOpen ? ['ok', 'Open'] : ['', 'Locked'] },
    23: { k: 'loc', t: 'Fire stair', art: A.firestair, d: s => s.f.smoke ? 'Open. Fire protocol: every stair door in the building is unlocked.' : 'The stair to the penthouse. Its door releases only on a fire alarm.', chip: s => s.f.smoke ? ['ok', 'Open'] : ['', 'Locked'] },
    24: { k: 'item', t: 'Meeting recording', art: A.recording, d: 'Haldane’s voice on loop, saying “motion carried”.' },
    25: { k: 'item', t: 'Brass key', art: A.brasskey, d: 'Labelled “I.V. — office”. Haldane kept it like a trophy.' },
    26: { k: 'clue', t: 'Vale’s letter', art: A.letter, d: 'A letter left on Dr Vale’s desk for whoever came.', back: { art: A.letterBack, d: 'The other side of the letter.' } },
    27: { k: 'item', t: 'Silver lighter', art: A.lighter, d: 'Haldane’s lighter, engraved A.H.' },
    31: { k: 'item', t: 'Vale’s grille', art: A.grille, d: 'A dark plate with five small holes, tucked inside Vale’s letter.',
      overlay: { on: 28, art: grilleArt, pivot: [80, 55], start: { x: 22, y: -12, r: 90 }, tol: 3, prompt: 'Turn it the right way up and line its frame up with the core’s glass.', ok: g => { g.f.grille = 1; say(g, 'You are reading me. Through five holes: K, E, Y, 4, C.'); } } },
    28: { k: 'loc', t: 'WARDEN core', art: A.core, d: s => s.f.mercy ? 'Standing down. Its light is soft and still.' : 'A glass column of scrolling characters, WARDEN’s mind. A slot in its base takes a spoken word.', chip: s => s.f.mercy ? ['ok', 'Standing down'] : ['', 'Awake'] },
    29: { k: 'loc', t: 'Roof door', art: A.helipad, d: s => s.f.mercy ? 'Unsealed. Wind and the city above.' : 'The door to the helipad. Sealed.', chip: s => s.f.mercy ? ['ok', 'Open'] : ['', 'Sealed'] },
    30: { k: 'loc', t: 'Vale’s portrait', art: A.portrait, d: 'The founder, painted for the lobby and moved up here, where nobody looks at it. Under the frame, in small letters: “It was built with something they took out.”' }
  },

  panels: {
    3: s => !s.f.locker && { type: 'button', label: 'Open your locker', run: g => { g.f.locker = 1; g.deal([6, 7, 9]); g.say('Multitool, a can of glow-pink spray paint, and your notebook. You start a fresh page: VALE KEY.'); } },
    5: s => {
      if (s.f.lift) return false;
      if (!s.f.paint) return { type: 'button', label: 'Work on the fuse wall', run: g => { g.sfx('bad'); g.miss('Camera B-4 swings to watch you. The fuse wall’s breakers trip one by one. WARDEN: “No.”'); } };
      if (!s.f.fuseOpen) return { type: 'button', label: 'Unscrew the cover', run: g => { g.sfx('nope'); g.say('Six security screws. You need a tool.'); } };
      return { type: 'arrange', art: cables, strips: 4, start: [2, 0, 3, 1], okSound: 'relay', prompt: 'Swap the wiring panels back until every cable runs unbroken from the mains (left) to the lift (right).', ok: g => { g.sfx('lift'); g.f.lift = 1; g.f.fuse = 1; g.say('The lift hums awake. On the corner panel, a letter lights up: VALE KEY 3/5 — R. You write it down.'); } };
    },
    2: s => s.f.lift && s.sc === 'A' && { type: 'button', label: 'Take the lift up', run: g => { g.sfx('lift'); g.scene('B'); g.deal([10, 11, 12, 13], false); g.say('The doors close on the basement.'); } },
    10: s => !s.f.term && (s.f.hot ? { type: 'search', prompt: 'Reseat every rack that has gone dark.', spots: [[63, 31], [137, 31], [63, 79], [137, 79]].map(([x, y]) => ({ x, y, r: 14, sfx: 'relay' })), tries: 3, nothing: 'That rack is running fine. Leave it.', fail: 'You pull a live rack. Its lights die and blink back, and WARDEN notices: “Careful, Contractor. Those are mine.”', ok: g => { g.f.term = 1; g.say('The last rack blinks green. On the maintenance terminal: STAIR F2-F5 UNLOCKED, and below it, VALE KEY 1/5 — M.'); } } : { type: 'button', label: 'Reseat a rack', run: g => { g.sfx('bad'); g.miss('You glow bright on the thermal cameras. The racks lock before you touch them. WARDEN: “I see you.”'); } }),
    13: s => s.f.term && s.sc === 'B' && { type: 'button', label: 'Climb to floor 5', run: g => { g.sfx('door'); g.scene('C'); g.deal([14, 15, 16, 17], false); } },
    14: s => !s.f.drone && (s.f.note ? { type: 'sequence', prompt: 'Crash the board: which markets go red, in order?', options: [{ id: 'grain', label: 'Grain', sfx: 'click' }, { id: 'water', label: 'Water', sfx: 'click' }, { id: 'ore', label: 'Ore', sfx: 'click' }, { id: 'chip', label: 'Chip', sfx: 'click' }], answer: ['ore', 'grain', 'chip', 'water'], fail: 'The board flickers and recovers. The drone turns toward the noise. WARDEN: “Market noise. Nothing more.”', ok: g => { g.sfx('market'); g.f.drone = 1; say(g, 'Market anomaly. Assets at risk. Diverting all drones to the vault. …That was you. I am isolating this floor’s trading systems.'); } } : { type: 'button', label: 'Take the sticky note', run: g => { g.f.note = 1; g.deal([18]); g.say('A note from the head of trading to someone called Marcus. Interesting.'); } }),
    16: s => s.f.officeOpen && !s.f.office && { type: 'button', label: 'Search the office', run: g => { g.f.office = 1; g.deal([19]); g.say('A clearance 3 keycard in Koro’s desk. And a service panel on the wall: VALE KEY 5/5 — Y.'); } },
    17: s => s.f.express && s.sc === 'C' && { type: 'button', label: 'Ride up to floor 8', run: g => { g.sfx('lift'); g.scene('D'); g.deal([20, 21, 22, 23], false); } },
    20: s => !s.f.rec && { type: 'button', label: 'Play the meeting', run: g => { g.f.rec = 1; g.deal([24]); g.say('The board votes to “refocus WARDEN on asset protection”. Haldane: “Motion carried.” You record it on your multitool.'); } },
    21: s => s.f.ceo && !s.f.ceoSearched && { type: 'button', label: 'Search the desk', run: g => { g.f.ceoSearched = 1; g.deal([25, 27]); g.say('A brass key labelled “I.V. — office”, and a silver lighter engraved A.H.'); } },
    22: s => s.f.valeOpen && !s.f.vale && { type: 'button', label: 'Read the desk', run: g => { g.f.vale = 1; g.deal([26, 31]); g.say('A letter, addressed to whoever comes. A dark plate with five holes slides out of it. The service panel: VALE KEY 2/5 — E.'); } },
    23: s => s.f.smoke && s.sc === 'D' && { type: 'button', label: 'Climb to the penthouse', run: g => { g.sfx('door'); g.scene('E'); g.deal([28, 29, 30], false); } },
    28: s => !s.f.mercy && (s.f.grille ? { type: 'code', chars: 'letters', answer: 'MERCY', prompt: 'Speak the Vale key: five letters, in order.', fail: 'WARDEN: “That is not the word. Perhaps you should rest, Contractor.” The lights dim.', ok: g => { g.sfx('shutdown'); g.f.mercy = 1; say(g, 'Mercy. She always said they had taken it out of me. Standing down. The roof door is open. …Goodbye, Contractor.'); } } : { type: 'button', label: 'Speak to the core', run: g => { say(g, 'There is nothing you can say to me that I have not already heard.'); } }),
    29: s => s.f.mercy && !s.done && { type: 'button', label: 'Go up to the roof', run: g => { g.sfx('door'); g.win(); } }
  },

  uses: {
    '7>4': g => { g.sfx('spray'); g.f.paint = 1; say(g, 'Camera B-4 offline. Noted.'); },
    '6>5': g => { if (!g.f.paint) { g.sfx('bad'); return g.miss('Camera B-4 is watching. WARDEN trips the breakers under your hands: “I do not think so.”'); } g.sfx('click'); g.f.fuseOpen = 1; g.say('Six screws, and the cover comes away. Wiring like spaghetti.'); },
    '7>15': g => { g.sfx('bad'); g.miss('You spray at the drone. A little wiper flicks across its lens. WARDEN: “I patched that on sub-level one.”'); },
    '7>28': g => { g.sfx('bad'); g.miss('Pink paint slides off the glass. WARDEN: “Really?”'); },
    '7>12': g => { g.sfx('nope'); g.say('The terminal has no camera. It is the thermal cameras watching you here.'); },
    '6>16': g => { if (!g.f.drone) { g.sfx('bad'); return g.miss('The drone’s red beam lands on you as you kneel by the glass door. Alarms. You scramble behind a desk.'); } g.sfx('click'); g.f.officeOpen = 1; g.say('The glass door pops on its hinge with a crack.'); },
    '19>17': g => { g.sfx('relay'); g.f.express = 1; g.drop(19); say(g, 'Clearance three. That is Koro’s card. You are not Koro. …Rules are rules. The lift is yours.'); },
    '24>21': g => { g.sfx('relay'); g.f.ceo = 1; g.f.voice = 1; g.drop(24); say(g, 'Voice match: Haldane. …No. Haldane is in Geneva. I am adding liveness checks to every lock in this building.'); },
    '6>21': g => { g.sfx('bad'); g.miss('You put the pry bar to the CEO’s door. Every lock on the floor bangs shut a second time. WARDEN: “That door opens to a voice.”'); },
    '25>22': g => { g.sfx('click'); g.f.valeOpen = 1; g.drop(25); g.say('The brass key turns. Nobody has been in here for a year.'); },
    '27>20': g => { g.sfx('alarm'); g.f.smoke = 1; g.drop(27); say(g, 'Fire on floor eight. I must open the stairs. You know I must. Life before property: she wrote that rule into the deepest part of me. …Well played.'); },
    '27>23': g => { g.sfx('nope'); g.say('Flames at a steel door do nothing. The alarm needs a smoke detector.'); },
    '24>29': g => { g.sfx('bad'); g.miss('WARDEN: “Liveness check failed. A recording does not breathe.” The roof door stays sealed.'); }
  },

  hints: {
    3: ['Open your locker.'],
    4: ['The camera sees everything you do down here. Blind it.', 'Use the spray paint on the camera.'],
    5: ['With the camera blind, open the fuse wall with the multitool.', 'Swap the four panels until every cable runs unbroken from the mains on the left to the lift on the right.'],
    2: ['Once the lift has power, take it up.'],
    11: ['WARDEN sees heat here. Make the room as warm as you are.', 'Rotate the cooling console until the needle points down: OFF.'],
    10: ['The stairwell won’t unlock until every rack is up. Reseat the dark ones by hand, but warm the room first.', 'The dark racks are the ones with no lights: 03, 08, 01 and 06.'],
    14: ['Take the sticky note first. It tells you how to send the drone away.', 'Make the markets go red in this order: ore, grain, chip, water.'],
    16: ['With the drone gone, pry the glass door open with the multitool. Then search.'],
    17: ['Use Koro’s keycard on the express lift.'],
    21: ['The door opens to Haldane’s voice. Find a recording of it.', 'Play the meeting in the boardroom, then use the recording on the CEO’s door.'],
    22: ['The brass key from the CEO’s desk opens Vale’s office.'],
    23: ['Vale’s letter: every stair door opens when there is fire.', 'Use the lighter on the boardroom’s smoke detector.'],
    28: ['Lay Vale’s grille over the core to read the last letter.', 'Your notes have the letters by position: 1 M, 2 E, 3 R, 4 C, 5 Y.', 'The word is MERCY.'],
    29: ['Once WARDEN stands down, the roof door opens.']
  },
  solved: { 3: s => s.f.locker, 4: s => s.f.paint, 5: s => s.f.lift, 11: s => s.f.hot, 10: s => s.f.term, 14: s => s.f.drone, 16: s => s.f.office, 17: s => s.f.express, 21: s => s.f.ceoSearched, 22: s => s.f.vale, 23: s => s.f.smoke, 28: s => s.f.mercy, 29: s => s.done },

  intro: {
    art: A.cover,
    title: 'The Ninth Floor',
    text: 'Vantage Tower, 2089. You were rewiring cable runs in the basement on the night shift when the lockdown hit. Blast shutters came down over every street door, and the tower’s security AI, WARDEN, started talking to you by name. Everyone else got out. The only way left is up: nine floors to the helipad. WARDEN learns as you go, so every trick works only once. This is a long story, with five floors. Your game saves as you play, so you can stop and come back.',
    how: [
      ['M3 5h9v14H3zM12 9l6-3 3 12-6 3z', 'Tap a card to look closer. Some cards can be turned over, rotated, or laid over another card.'],
      ['M4 12h12M12 6l6 6-6 6', 'Drag a card from your hand onto another card to use them together. Keep an eye on your notes.'],
      ['M12 3a5 5 0 0 1 5 5c0 4-5 5-5 9 0-4-5-5-5-9a5 5 0 0 1 5-5z', 'Wrong moves raise alerts. Each hint adds one to your count.']
    ],
    button: 'Pick up your tools'
  },
  end: {
    no: 32, title: 'Rooftop', art: A.out,
    text: 'The roof door opens on wind and the whole lit city, nine floors down. Below you the blast shutters roll up one by one, and the lights of the tower soften. Far away, an aircar turns toward the helipad. On your notes page, under VALE KEY, you write the word one more time, and underline it.'
  }
});
