/*
  Reactor Eight: an eco-sabotage story for the Card Escape engine.
  The city of Halveth is stacked on steel plates, and Lumen Power's reactors drain the green light out of the ground beneath it.
  You are with Greenroot, a small cell who want Reactor Eight shut down. Not blown up: shut down, so nobody under the plate gets hurt.
  You carry a cuff with two linked slots for orbs. Everything here is original.
*/
const { rep } = CardEscape.h;
const { tone, noise, SFX } = CardEscape.audio;

const NIGHT = '#0e1418', STEEL = '#5a646e', DSTEEL = '#2e363e', VEIN = '#6aff9a', DVEIN = '#1e7a4a', RUST = '#8a4a2a', WARN = '#f0c020', RED = '#e83a3a', INK = '#12161a';
const PAPER = '#e8ecef', SKIN = '#d8a888', SKIN2 = '#8a5a3e';
const ORB = { sleep: ['#a87aff', 'Sleep'], spark: ['#ffe040', 'Spark'], frost: ['#7ad8ff', 'Frost'] };
const D = 'font-family="Michroma, Arial, sans-serif"';
const S = 'font-family="Barlow, Arial, sans-serif"';

/* ---------- drawing helpers ---------- */
const under = () => `<rect width="160" height="110" fill="${NIGHT}"/><rect width="160" height="20" fill="${DSTEEL}"/>` + rep(10, i => `<path d="M${i * 17} 20l8 10 8-10" stroke="${STEEL}" stroke-width="1.4" fill="none"/>`) +
  rep(6, i => `<circle cx="${10 + i * 28}" cy="24" r="1.6" fill="${WARN}" opacity=".7"/>`) + `<rect y="94" width="160" height="16" fill="#1e2428"/>` + rep(20, i => `<path d="M${(i * 31) % 160} ${30 + (i * 11) % 60}l-2 6" stroke="#6a8aa0" stroke-width=".6" opacity=".5"/>`);
const plant = () => `<rect width="160" height="110" fill="#1a2024"/>` + rep(8, i => `<path d="M${i * 22} 0v110" stroke="#222a30" stroke-width="10"/>`) + `<rect y="92" width="160" height="18" fill="#2a3238"/>` +
  rep(16, i => `<path d="M${i * 10} 92l5 4" stroke="${WARN}" stroke-width="2"/>`);
const lines = (rows, x, y0, dy, size, fill = INK, extra = '') => rows.map((t, i) => `<text x="${x}" y="${y0 + i * dy}" font-size="${size}" fill="${fill}" ${S} ${extra}>${t}</text>`).join('');
const orb = (x, y, c, r = 7) => `<circle cx="${x}" cy="${y}" r="${r * 1.8}" fill="${c}" opacity=".18"/><circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/><circle cx="${x - r * .35}" cy="${y - r * .35}" r="${r * .3}" fill="#fff" opacity=".7"/>`;
const lumen = (x, y, k = 1) => `<g transform="translate(${x} ${y}) scale(${k})"><circle r="8" fill="none" stroke="${WARN}" stroke-width="1.6"/><ellipse rx="5" ry="3" fill="${WARN}"/><circle r="1.6" fill="${INK}"/>` + rep(8, i => `<path d="M0-10v-3" stroke="${WARN}" stroke-width="1.2" transform="rotate(${i * 45})"/>`) + `</g>`;
/* Bram's drop box, half behind the drain pipe on the third pillar: only a light shows it */
const drain = `<path d="M104 30v58q0 4 4 4h2" stroke="#4a5660" stroke-width="4" fill="none"/><path d="M104 30v58q0 4 4 4h2" stroke="#6a7680" stroke-width="1" fill="none"/>`;
const hidden = () => `<rect x="107" y="80" width="12" height="11" rx="1" fill="#4a5660" stroke="#b05a30"/><path d="M113 84q-2-2-3 0M113 84q2-2 3 0M113 84v4" stroke="${VEIN}" stroke-width=".8" fill="none"/>` + drain;
const slotted = f => ['sleep', 'spark', 'frost'].filter(k => f[k]);
/* the Warden's cycle, as its display shows it */
const PHASES = [['shield', 'SHIELD UP'], ['tail', 'TAIL RAISED'], ['vents', 'VENTS HOT'], ['open', 'CORE OPEN']];
const phaseIcon = (k, x, y, c = VEIN) => k === 'shield' ? `<path d="M${x} ${y - 7}l6 3.5v7l-6 3.5-6-3.5v-7z" fill="none" stroke="${c}" stroke-width="1.4"/>` :
  k === 'tail' ? `<path d="M${x - 6} ${y + 6}q8 0 8-8t4-6" stroke="${c}" stroke-width="1.4" fill="none"/><path d="M${x + 6} ${y - 8}l-2 3 3 1z" fill="${c}"/>` :
  k === 'vents' ? rep(3, i => `<path d="M${x - 5 + i * 5} ${y + 6}q-2-4 0-6t0-6" stroke="${c}" stroke-width="1.4" fill="none"/>`) :
  `<circle cx="${x}" cy="${y}" r="6" fill="none" stroke="${c}" stroke-width="1.4"/><circle cx="${x}" cy="${y}" r="2.4" fill="${c}"/>`;

const A = {
  gate: s => under() + `<rect x="30" y="34" width="100" height="60" fill="none" stroke="${STEEL}" stroke-width="2"/>` +
    (s.f.gate ? `<path d="M30 34l20 6v54l-20-0zM130 34l-20 6v54l20 0z" fill="${DSTEEL}" stroke="${STEEL}"/>` : rep(12, i => `<path d="M${34 + i * 8} 34v60" stroke="${STEEL}" stroke-width="1"/>`) + rep(4, i => `<path d="M30 ${44 + i * 14}h100" stroke="${STEEL}" stroke-width=".6"/>`)) +
    `<rect x="62" y="28" width="36" height="8" fill="${INK}"/><text x="80" y="34" font-size="4.6" text-anchor="middle" fill="${WARN}" ${D}>REACTOR 8</text>` + lumen(18, 48, .9) +
    `<rect x="136" y="56" width="12" height="18" rx="2" fill="#2a3238" stroke="${STEEL}"/><circle cx="142" cy="62" r="2" fill="${s.f.gate ? VEIN : RED}"/><rect x="139" y="67" width="6" height="3" fill="${INK}"/>` +
    (s.f.gate ? rep(5, i => `<path d="M${142 + (i % 2) * 4 - 2} ${76 + i * 3}l3 2-3 2" stroke="${WARN}" stroke-width=".8" fill="none"/>`) : '') +
    rep(8, i => `<path d="M${36 + i * 12} 34l4-6 4 6" stroke="#8a949e" stroke-width=".6" fill="none"/>`),
  guard: s => under() + `<rect x="94" y="40" width="44" height="54" fill="#2a3238" stroke="${STEEL}"/><rect x="100" y="48" width="32" height="14" fill="#ffe8a0" opacity=".3"/>` +
    `<path d="M40 94c0-30 40-30 40 0z" fill="#3a4a5a"/><circle cx="60" cy="54" r="11" fill="${SKIN}"/><path d="M48 52q12-16 24 0v-4q-12-10-24 0z" fill="#2a3a4a"/><path d="M48 48h24" stroke="${WARN}" stroke-width="1.4"/>` +
    (s.f.guard ? `<path d="M54 56h4M62 56h4M56 62q4 2 8 0" stroke="${INK}" stroke-width="1"/><text x="76" y="40" font-size="7" fill="${ORB.sleep[0]}" ${S} font-style="italic">zzz</text>` : `<circle cx="56" cy="55" r="1.4" fill="${INK}"/><circle cx="64" cy="55" r="1.4" fill="${INK}"/><path d="M56 62h8" stroke="${INK}" stroke-width="1"/>`) +
    (s.f.card ? '' : `<path d="M60 68v8" stroke="${WARN}" stroke-width=".8"/><rect x="55" y="76" width="10" height="7" rx="1" fill="${PAPER}"/><rect x="55" y="76" width="10" height="2" fill="${WARN}"/>`) +
    lumen(60, 78, .45),
  torch: () => `<rect width="160" height="110" fill="#1a1e22"/><path d="M18 70q62-46 124 0" stroke="#3a4448" stroke-width="8" fill="none"/><rect x="62" y="34" width="36" height="22" rx="5" fill="${STEEL}" stroke="#8a949e"/><circle cx="80" cy="45" r="8" fill="#fff4c0"/><circle cx="80" cy="45" r="16" fill="#fff4c0" opacity=".15"/><text x="80" y="98" font-size="7" text-anchor="middle" fill="#fff4c0" ${D}>HEAD TORCH</text>`,
  dropbox: s => under() + rep(4, i => `<rect x="${14 + i * 40}" y="30" width="12" height="64" fill="${RUST}" opacity="${.7 + (i % 2) * .15}"/><path d="M${14 + i * 40} 40h12M${14 + i * 40} 60h12M${14 + i * 40} 80h12" stroke="#5a2e1a" stroke-width=".8"/>`) +
    `<ellipse cx="40" cy="98" rx="18" ry="2.4" fill="#2a4a5a" opacity=".6"/><ellipse cx="124" cy="99" rx="14" ry="2" fill="#2a4a5a" opacity=".6"/>` +
    `<rect x="62" y="80" width="12" height="11" rx="1" fill="#5a646e" stroke="#2e363e"/><path d="M68 82l-2 4h3l-2 4" stroke="${WARN}" stroke-width=".8" fill="none"/>` +
    `<rect x="140" y="83" width="13" height="9" rx="1" fill="#6a3a22" stroke="#3a1e12"/><path d="M142 86h9" stroke="#3a1e12" stroke-width=".6"/>` +
    (s.f.box ? `<rect x="107" y="79" width="12" height="12" rx="1" fill="#12161a" stroke="${RUST}"/>` : '') + drain +
    rep(4, i => `<text x="${20 + i * 40}" y="104" font-size="4.4" text-anchor="middle" fill="${STEEL}" ${S}>${['P1', 'P2', 'P3', 'P4'][i]}</text>`),
  cuff: s => `<rect width="160" height="110" fill="#1a1e22"/><path d="M30 76q50 30 100 0V40q-50 30-100 0z" fill="${STEEL}" stroke="#8a949e" stroke-width="1.4"/><path d="M30 40q50-26 100 0" stroke="#8a949e" stroke-width="1.4" fill="none"/>` +
    `<path d="M62 64h36" stroke="${VEIN}" stroke-width="2.4" stroke-dasharray="3 2"/>` +
    [0, 1].map(i => { const k = slotted(s.f)[i], x = 56 + i * 48; return `<circle cx="${x}" cy="64" r="10" fill="${INK}" stroke="#8a949e" stroke-width="1.4"/>` + (k ? orb(x, 64, ORB[k][0], 7) : ''); }).join('') +
    `<text x="80" y="100" font-size="6" text-anchor="middle" fill="#c8d0d8" ${D}>${slotted(s.f).map(k => ORB[k][1].toUpperCase()).join(' + ') || 'EMPTY'}</text>`,
  nadia: () => `<rect width="160" height="110" fill="#14202a"/>` + rep(8, i => `<path d="M0 ${10 + i * 13}h160" stroke="#1e2e3a"/>`) +
    `<path d="M50 104c0-34 60-34 60 0z" fill="#3a5a4a"/><circle cx="80" cy="54" r="15" fill="${SKIN2}"/><path d="M64 54q0-22 16-22t16 22q-2-14-16-14t-16 14z" fill="#1a1a1e"/><path d="M64 50h32" stroke="${VEIN}" stroke-width="1.4"/>` +
    `<circle cx="74" cy="55" r="1.6" fill="${INK}"/><circle cx="86" cy="55" r="1.6" fill="${INK}"/><path d="M75 62q5 3 10 0" stroke="${INK}" fill="none"/><path d="M95 52q6 0 6 8" stroke="#8a949e" stroke-width="2" fill="none"/><circle cx="101" cy="62" r="2.4" fill="#8a949e"/>` +
    `<text x="12" y="18" font-size="7" fill="${VEIN}" ${D}>NADIA</text><text x="12" y="100" font-size="5" fill="#c8d0d8" ${S}>on comms, three streets away</text>`,
  mission: () => `<rect width="160" height="110" fill="${PAPER}"/><path d="M0 0h160v16H0z" fill="${DVEIN}"/><text x="10" y="11.4" font-size="6.4" fill="#fff" ${D}>OPERATION QUIET</text>` +
    lines(['Shut Reactor Eight down from the inside.', 'No charges. Nobody under the plate gets hurt.', '1 · Drop box under the bridge: your orbs.', '2 · Put the guard to sleep. Short the gate.', '3 · Control room, then the core.', '4 · Override the console, send the light home.'], 10, 28, 11, 5.6) +
    `<text x="150" y="104" font-size="5" text-anchor="end" fill="${DVEIN}" ${S}>(over)</text>`,
  missionBack: () => `<rect width="160" height="110" fill="${PAPER}"/><text x="80" y="18" font-size="7" text-anchor="middle" fill="${INK}" ${D}>DROP BOX</text>` +
    rep(4, i => `<path d="M${36 + i * 26} 28v34" stroke="${INK}" stroke-width="3"/>`) + `<path d="M28 62h112" stroke="${INK}" stroke-width=".8"/><path d="M88 54l6 6M94 54l-6 6" stroke="${RED}" stroke-width="1.6"/><path d="M98 50q-2-3-4 0M98 50q2-3 4 0M98 50v5" stroke="#1e7a4a" stroke-width="1" fill="none"/>` +
    `<text x="80" y="78" font-size="6" text-anchor="middle" fill="${INK}" ${S} font-style="italic">Third pillar, down low, behind the drain.</text><text x="80" y="90" font-size="6" text-anchor="middle" fill="${INK}" ${S} font-style="italic">Look for the root. — B.</text>`,
  sleep: () => `<rect width="160" height="110" fill="#1a1428"/>` + orb(80, 50, ORB.sleep[0], 20) + `<text x="80" y="98" font-size="7" text-anchor="middle" fill="${ORB.sleep[0]}" ${D}>SLEEP</text>`,
  spark: () => `<rect width="160" height="110" fill="#22200e"/>` + orb(80, 50, ORB.spark[0], 20) + `<path d="M76 36l-6 14h8l-4 14 12-18h-8l4-10z" fill="#fff" opacity=".8"/><text x="80" y="98" font-size="7" text-anchor="middle" fill="${ORB.spark[0]}" ${D}>SPARK</text>`,
  frost: () => `<rect width="160" height="110" fill="#0e1e2a"/>` + orb(80, 50, ORB.frost[0], 20) + rep(3, i => `<path d="M80 38v24M69.6 44l20.8 12M69.6 56l20.8-12" stroke="#fff" stroke-width="1.2" opacity=".7" transform="rotate(${i * 20} 80 50)"/>`) + `<text x="80" y="98" font-size="7" text-anchor="middle" fill="${ORB.frost[0]}" ${D}>FROST</text>`,
  keycard: () => `<rect width="160" height="110" fill="#1a1e22"/><rect x="28" y="20" width="104" height="66" rx="6" fill="${PAPER}"/><path d="M28 34V26a6 6 0 0 1 6-6h92a6 6 0 0 1 6 6v8z" fill="${WARN}"/>` + lumen(42, 27, .5) +
    `<text x="88" y="30" font-size="5.4" text-anchor="middle" fill="${INK}" ${D}>LUMEN POWER</text><rect x="36" y="42" width="24" height="32" fill="#c8d0d8"/><circle cx="48" cy="54" r="7" fill="${SKIN}"/><path d="M38 74c0-12 20-12 20 0z" fill="#3a4a5a"/>` +
    lines(['D. OKAFOR', 'SITE SECURITY', 'CONTROL ROOM'], 68, 50, 9, 5.6),
  control: s => plant() + `<rect x="10" y="40" width="140" height="44" fill="#2a3238"/>` + rep(6, i => `<rect x="${16 + i * 22}" y="46" width="18" height="12" fill="${s.f.ctrl ? '#14301e' : '#14181c'}"/><path d="M${18 + i * 22} 54l4-3 4 2 4-4 4 3" stroke="${s.f.ctrl ? VEIN : '#2a3238'}" fill="none"/>`) +
    rep(20, i => `<circle cx="${16 + (i % 10) * 13}" cy="${66 + Math.floor(i / 10) * 8}" r="1.6" fill="${[VEIN, WARN, RED][i % 3]}" opacity="${s.f.ctrl ? 1 : .3}"/>`) +
    (s.f.ctrl ? `<rect x="120" y="14" width="22" height="20" fill="#3a4448"/><text x="131" y="26" font-size="4" text-anchor="middle" fill="${WARN}" ${S}>MANUAL</text>` :
      `<rect x="60" y="8" width="40" height="30" fill="#2a3238" stroke="${STEEL}"/><rect x="92" y="20" width="6" height="8" fill="${INK}"/><circle cx="95" cy="22" r="1.2" fill="${RED}"/><text x="80" y="18" font-size="4" text-anchor="middle" fill="${WARN}" ${D}>CONTROL</text>`),
  warden: s => plant() + (s.f.bot ? `<path d="M30 92l20-14 30 6 30-10 20 18z" fill="#3a4448"/><circle cx="80" cy="80" r="8" fill="#2a3238"/><text x="80" y="60" font-size="6" text-anchor="middle" fill="#8a949e" ${S} font-style="italic">powered down</text>` :
    `<path d="M40 90l10-30h60l10 30z" fill="#4a5660" stroke="#8a949e"/>` + rep(4, i => `<path d="M${46 + i * 22} 90l-8 14M${46 + i * 22} 90l8 14" stroke="#8a949e" stroke-width="2"/>`) +
    `<path d="M110 66q30-10 26-40l-8 2" stroke="#8a949e" stroke-width="5" fill="none"/><path d="M128 24l6 8 4-10z" fill="${RED}"/><circle cx="80" cy="56" r="10" fill="${INK}" stroke="#8a949e" stroke-width="1.4"/><circle cx="80" cy="56" r="4" fill="${RED}"/>`) +
    `<rect x="18" y="6" width="124" height="22" fill="${INK}" stroke="${STEEL}"/>` + PHASES.map(([k], i) => phaseIcon(k, 34 + i * 31, 17, s.f.bot ? '#3a4448' : VEIN) + (i < 3 ? `<path d="M${42 + i * 31} 17h8m-2-2l2 2-2 2" stroke="#5a646e" fill="none"/>` : '')).join(''),
  lift: s => plant() + `<rect x="46" y="12" width="68" height="80" fill="#2a3238" stroke="${STEEL}" stroke-width="2"/>` +
    (s.f.lift ? `<rect x="50" y="16" width="60" height="76" fill="${DVEIN}"/>` + rep(6, i => `<path d="M50 ${20 + i * 12}h60" stroke="${VEIN}" stroke-width=".6" opacity=".6"/>`) : `<path d="M80 12v80" stroke="${INK}" stroke-width="1.4"/>`) +
    `<rect x="120" y="44" width="10" height="20" rx="2" fill="#2a3238"/><path d="M125 48l-3 4h6zM125 60l-3-4h6z" fill="${s.f.bot ? VEIN : '#5a646e'}"/><text x="80" y="8" font-size="5" text-anchor="middle" fill="${WARN}" ${D}>CORE · LEVEL -4</text>`,
  photo: () => `<rect width="160" height="110" fill="#2a3238"/><rect x="30" y="10" width="100" height="90" fill="#fff" transform="rotate(-3 80 55)"/><g transform="rotate(-3 80 55)"><rect x="36" y="16" width="88" height="64" fill="#9ac8a0"/>` +
    `<ellipse cx="80" cy="62" rx="22" ry="14" fill="#3a2a22"/><circle cx="66" cy="46" r="12" fill="#3a2a22"/><path d="M56 40q-6 10 2 14M74 38q8 6 2 14" fill="#2a1a14"/><circle cx="62" cy="44" r="1.6" fill="#fff"/><ellipse cx="58" cy="50" rx="3" ry="2" fill="${INK}"/>` +
    `<path d="M62 30l4-10 4 10z" fill="${RED}"/><circle cx="66" cy="20" r="1.6" fill="${WARN}"/><text x="80" y="92" font-size="7" text-anchor="middle" fill="${INK}" ${S} font-style="italic">seven today!</text></g><text x="150" y="106" font-size="5" text-anchor="end" fill="${WARN}" ${S}>(over)</text>`,
  photoBack: () => `<rect width="160" height="110" fill="#2a3238"/><rect x="30" y="10" width="100" height="90" fill="#f4f0e8" transform="rotate(3 80 55)"/><g transform="rotate(3 80 55)">` +
    lines(['Pepper, on her birthday.'], 40, 30, 10, 7, INK, 'font-style="italic"') + `<rect x="54" y="48" width="56" height="40" fill="#ffe870" transform="rotate(-4 82 68)"/>` +
    `<g transform="rotate(-4 82 68)">` + lines(['core override', '= her name.', 'stop asking me. — M'], 58, 60, 9, 6, INK, 'font-style="italic"') + `</g></g>`,
  manual: () => `<rect width="160" height="110" fill="${PAPER}"/><path d="M0 0h160v14H0z" fill="${WARN}"/><text x="8" y="10" font-size="5.6" fill="${INK}" ${D}>WARDEN UNIT · FIELD CARD</text>` +
    [['shield', 'SHIELD UP', 'only a Spark breaks it'], ['vents', 'VENTS HOT', 'cool it with Frost'], ['open', 'CORE OPEN', 'attack now'], ['tail', 'TAIL RAISED', 'defend. NEVER attack']].map(([k, t, a], i) =>
      phaseIcon(k, 16, 26 + i * 20, INK) + `<text x="30" y="25 " font-size="5.6" fill="${INK}" ${D} transform="translate(0 ${i * 20})">${t}</text><text x="30" y="32" font-size="5.4" fill="${INK}" ${S} transform="translate(0 ${i * 20})">${a}</text>`).join('') +
    `<text x="152" y="104" font-size="4.6" text-anchor="end" fill="${INK}" ${S} font-style="italic">It always runs its cycle in the order on its display.</text>`,
  console: s => `<rect width="160" height="110" fill="#0e1a14"/>` + rep(10, i => `<path d="M${i * 16} 0v110" stroke="#14261c"/>`) +
    `<rect x="24" y="18" width="112" height="56" rx="3" fill="${INK}" stroke="${DVEIN}" stroke-width="2"/>` +
    lines(s.f.console ? ['> OVERRIDE ACCEPTED', '> SAFETY LOCKS: OFF', '> MANIFOLD: MANUAL'] : ['> CORE OUTPUT 112%', '> OVERRIDE: ______', '> enter passphrase'], 32, 34, 12, 6.4, VEIN, D) +
    `<rect x="24" y="80" width="112" height="22" rx="2" fill="#2a3238"/>` + rep(10, i => `<rect x="${28 + i * 10.6}" y="84" width="8" height="6" rx="1" fill="#5a646e"/><rect x="${28 + i * 10.6}" y="93" width="8" height="6" rx="1" fill="#5a646e"/>`),
  manifold: s => `<rect width="160" height="110" fill="#0e1a14"/><circle cx="80" cy="8" r="40" fill="${VEIN}" opacity="${s.done ? .08 : .25}"/>` +
    rep(5, i => `<path d="M${20 + i * 30} 0v110" stroke="${s.done ? '#1e3a2a' : VEIN}" stroke-width="3" opacity=".6"/>`) + rep(4, i => `<circle cx="${35 + i * 30}" cy="${30 + (i % 2) * 40}" r="8" fill="none" stroke="${RED}" stroke-width="2"/><path d="M${27 + i * 30} ${30 + (i % 2) * 40}h16" stroke="${RED}" stroke-width="1.4"/>`) +
    `<text x="80" y="104" font-size="5" text-anchor="middle" fill="${VEIN}" ${D}>${s.done ? 'FLOW: DOWN · TO THE GROUND' : 'FLOW: UP · TO THE PLATE'}</text>`,
  cover: () => `<rect width="160" height="110" fill="#0a1014"/>` + rep(20, i => `<rect x="${(i * 29) % 150 + 2}" y="${(i * 13) % 34 + 2}" width="2" height="3" fill="${WARN}" opacity=".5"/>`) +
    `<rect y="36" width="160" height="10" fill="${DSTEEL}"/>` + rep(8, i => `<path d="M${i * 22 + 6} 46v30" stroke="${DSTEEL}" stroke-width="4"/>`) +
    `<path d="M56 110V64h12V52h24v12h12v46z" fill="#1e262c"/><rect x="68" y="56" width="24" height="4" fill="${VEIN}"/>` + rep(3, i => `<path d="M${74 + i * 6} 52c-2-6 4-8 0-16" stroke="${VEIN}" stroke-width="1.6" fill="none" opacity="${.7 - i * .15}"/>`) +
    `<circle cx="80" cy="96" r="30" fill="${VEIN}" opacity=".12"/>` + lumen(80, 86, .9),
  dawn: () => `<rect width="160" height="110" fill="#f0c890"/><rect width="160" height="40" fill="#a8b8c8"/><rect y="36" width="160" height="10" fill="#5a646e"/>` +
    rep(8, i => `<path d="M${i * 22 + 6} 46v40" stroke="#5a646e" stroke-width="4"/>`) + `<path d="M56 110V64h12V52h24v12h12v46z" fill="#3a4448"/>` +
    `<path d="M0 96q40-6 80 0t80 0v14H0z" fill="#4a6a3a"/>` + rep(10, i => `<path d="M${8 + i * 16} 98q2-8 6-10q-2 6 0 10z" fill="${VEIN}"/>`)
};

/* Nadia on comms: a nudge toward the next thing to do */
const nudge = f => !f.box ? 'Nadia: “Drop box first, under the rail bridge. Bram drew you a map on the back of your mission card. You’ll need your torch.”' :
  !f.guard ? 'Nadia: “Slot Sleep in the cuff and use the cuff on the guard. Quietly.”' :
  !f.card ? 'Nadia: “He’s out. His keycard is clipped to his chest. Borrow it.”' :
  !f.gate ? 'Nadia: “The gate reader runs on fence power. Spark in the cuff, cuff on the gate.”' :
  !f.ctrl ? 'Nadia: “Control room. The guard’s card opens it.”' :
  !f.bot ? 'Nadia: “The Warden won’t go down to one orb. Two linked slots: Spark and Frost. Empty the cuff and swap. Then follow its field card.”' :
  !f.lift ? 'Nadia: “Lift to the core. Go.”' :
  !f.console ? 'Nadia: “Console wants a passphrase. Engineers are lazy. Look at that photo again.”' :
  'Nadia: “Manifold’s yours. Turn the light round and send it home, down into the ground.”';
const nm = c => /^(Nadia|Warden)/.test(c.t) ? c.t : 'the ' + c.t.replace(/^./, x => x.toLowerCase());
const slot = (g, k) => {
  if (g.f[k]) return g.say(ORB[k][1] + ' is already in the cuff.');
  if (slotted(g.f).length >= 2) { g.sfx('nope'); return g.say('Both slots are full. Open the cuff and empty it first.'); }
  g.sfx('orb'); g.f[k] = 1; g.say('The ' + ORB[k][1] + ' orb clicks into the cuff' + (slotted(g.f).length === 2 ? ', and green light runs along the link between the two slots.' : '.'));
};

/* ---------- story-only sounds ---------- */
SFX.zap = () => { tone(1800, 0, .35, 'sawtooth', .03, 200); noise(0, .3, .2, 3000, 1); };
SFX.orb = () => [880, 1320, 1760].forEach((f, i) => tone(f, i * .05, .5, 'sine', .05));
SFX.hum = () => tone(110, 0, 1.4, 'sawtooth', .03, 55);
SFX.alarm = () => [0, .3, .6].forEach(t => tone(900, t, .2, 'square', .03, 700));
SFX.servo = () => { tone(300, 0, .3, 'sawtooth', .02, 600); noise(0, .3, .05, 2000, 2); };
SFX.powerdown = () => { tone(440, 0, 2.4, 'sawtooth', .05, 30); noise(0, 2, .1, 800, .7, 'lowpass', 60); };
SFX.chill = () => { noise(0, .8, .15, 5000, .5, 'highpass'); [1760, 2349].forEach((f, i) => tone(f, i * .1, .6, 'sine', .03)); };

CardEscape.run({
  id: 'reactor-eight',
  title: 'Reactor Eight',
  tagline: 'An eco-sabotage mission played with cards',
  logo: '<svg viewBox="0 0 64 56" aria-hidden="true"><circle cx="32" cy="28" r="20" fill="#0e1418" stroke="#6aff9a" stroke-width="3"/><path d="M32 12c-8 10-8 22 0 32 8-10 8-22 0-32z" fill="#6aff9a"/><path d="M32 16v26" stroke="#0e1418" stroke-width="1.6"/></svg>',
  saveVersion: 2,
  mistakeWord: 'alarms',
  mistakeNoun: 'tripped',
  ratingName: 'orbs',
  kinds: { crew: 'Crew' },
  par: { mistakes: 3, hints: 4, minutes: 25 },
  noEffect: (a, b) => b.t === 'Nadia' ? `You describe ${nm(a)} to Nadia. “Fascinating. Now do something with it.”` : `You try ${nm(a)} with ${nm(b)}. Nothing. Somewhere overhead, a train crosses the plate.`,

  ambienceVolume: 1.4,
  ambience: s => s.done ? [
    { id: 'rain', type: 'noise', color: 'pink', filter: 'highpass', freq: 1500, gain: .03 },
    { id: 'birds', type: 'events', every: [2, 5], play: tone => tone(2600 + Math.random() * 800, 0, .1, 'sine', .01, 3200) }
  ] : [
    s.sc === 'A' && { id: 'rain', type: 'noise', color: 'pink', filter: 'highpass', freq: 1800, gain: .05, swell: { rate: .1, depth: .3 } },
    s.sc === 'A' && { id: 'train', type: 'events', every: [8, 14], play: (tone, noise) => { noise(0, 3, .04, 200, .7, 'lowpass'); for (let i = 0; i < 8; i++) noise(i * .3, .05, .05, 600, 3); } },
    s.sc !== 'A' && { id: 'hum', type: 'drone', notes: [55, 110, 165], wave: 'sawtooth', freq: s.sc === 'C' ? 600 : 380, gain: s.sc === 'C' ? .014 : .01, swell: { rate: s.sc === 'C' ? .6 : .2, depth: .3 } },
    s.sc === 'B' && !s.f.bot && { id: 'servo', type: 'events', every: [3, 6], play: tone => tone(300, 0, .25, 'sawtooth', .006, 520) },
    s.sc === 'C' && !s.f.console && { id: 'klaxon', type: 'events', every: [4, 6], play: tone => [0, .35].forEach(t => tone(880, t, .25, 'square', .006, 660)) },
    { id: 'low', type: 'drone', notes: [41.2], wave: 'sine', gain: .025 }
  ],

  start: { scene: 'A', dealt: [2, 3, 4, 5, 6, 7, 19], hand: [5, 6, 7, 19], say: 'Midnight, under the plate. Rain drips through the steel sky. Reactor Eight glows green behind its fence, and in your ear Nadia says: “Comms check. You’re on.”' },

  scenes: {
    A: { name: 'Under the plate', cards: [2, 3, 4], desc: 'The slums under the plate: the reactor’s fence and gate, a Lumen guard, and a rusty drop box under the rail bridge.' },
    B: { name: 'The plant', cards: [11, 12, 13], desc: 'Inside Reactor Eight: the control room, a Warden security unit, and the lift down to the core.', open: s => s.f.gate,
      chapter: { kicker: 'Part two', title: 'The plant', text: 'Inside the fence, everything hums. The air tastes of metal and the light is green, the colour of the ground’s own life being pumped up to the city on the plate. Nadia, very quietly: “Bram says the plan was a bomb, once. Glad it’s you, not a bomb.”', art: A.warden } },
    C: { name: 'The core', cards: [17, 18], desc: 'Four levels down: the core console and the vein manifold.', open: s => s.f.lift,
      chapter: { kicker: 'Part three', title: 'The core', text: 'The lift drops four levels and opens on a cathedral of green light. Pipes thick as trees carry the glow up toward the plate. Klaxons are going somewhere above. You have a few minutes, no more.', art: A.manifold } }
  },

  cards: {
    2: { k: 'loc', t: 'Reactor gate', art: A.gate, d: s => s.f.gate ? 'The gate, its reader fried. It slid open and stayed open.' : 'The reactor gate. The card reader beside it runs on the fence’s own power. A plaque: LUMEN POWER, REACTOR 8.', chip: s => s.f.gate ? ['ok', 'Open'] : ['', 'Locked'] },
    3: { k: 'loc', t: 'Lumen guard', art: A.guard, d: s => s.f.guard ? 'The guard, sound asleep in his own booth, snoring gently.' + (s.f.card ? '' : ' His keycard is clipped to his chest.') : 'A Lumen site guard, awake, bored, and looking straight at the gate. His keycard is clipped to his chest.', chip: s => s.f.guard && ['ok', 'Asleep'] },
    4: { k: 'loc', t: 'Rail bridge', art: A.dropbox, d: s => s.f.box ? 'Under the rail bridge. Bram’s drop box, empty now.' : 'Under the rail bridge, pitch dark. Greenroot’s drop box is down here somewhere, bolted to a pillar.', chip: s => s.f.box && ['ok', 'Open'] },
    19: { k: 'item', t: 'Head torch', art: A.torch, d: 'A head torch, for under the plate, where the street lights never reach.',
      reveal: { on: 4, art: hidden, r: 18, tint: '#fff4c0', dark: .75, at: [113, 85], within: 9, prompt: 'Sweep the torch slowly along the foot of the pillars.', ok: g => { g.f.box = 1; g.deal([8, 9]); g.say('There, half behind the drain pipe on the third pillar: a rusty box with a little sprouting-root sign. Inside, wrapped in an old shirt: two orbs, one violet and sleepy, one yellow and crackling.'); } } },
    5: { k: 'item', t: 'Cuff', art: A.cuff, d: s => slotted(s.f).length ? 'Your cuff, slotted with ' + slotted(s.f).map(k => ORB[k][1]).join(' and ') + '. Use the cuff on something to use what is in it.' : 'A steel cuff on your forearm with two empty slots, linked. Put orbs in, then use the cuff on things.' },
    6: { k: 'crew', t: 'Nadia', art: A.nadia, d: 'Nadia, Greenroot’s fixer, on comms three streets away, with a map of the plant.' },
    7: { k: 'clue', t: 'Mission card', art: A.mission, d: 'Your orders for tonight.', back: { art: A.missionBack, d: 'Bram’s note on the back: where the drop box is.' } },
    8: { k: 'item', t: 'Sleep orb', art: A.sleep, d: 'A violet orb. Slotted in the cuff, it puts a person to sleep.' },
    9: { k: 'item', t: 'Spark orb', art: A.spark, d: 'A yellow orb that crackles. Slotted in the cuff, it throws a spark that shorts machines.' },
    10: { k: 'item', t: 'Guard’s keycard', art: A.keycard, d: 'A Lumen keycard: D. OKAFOR, SITE SECURITY. It opens the control room.' },
    11: { k: 'loc', t: 'Control room', art: A.control, d: s => s.f.ctrl ? 'The control room, its screens lit. A field card is pinned by the door.' : 'A steel door marked CONTROL, with a card reader.', chip: s => s.f.ctrl ? ['ok', 'Open'] : ['', 'Locked'] },
    12: { k: 'loc', t: 'Warden unit', art: A.warden, d: s => s.f.bot ? 'The Warden unit, in pieces, powered down.' : 'A Lumen Warden: a security robot on six legs with a scorpion’s tail, guarding the lift. A display on its back shows its cycle, the same four states, over and over.', chip: s => s.f.bot ? ['ok', 'Down'] : ['', 'Guarding'] },
    13: { k: 'loc', t: 'Core lift', art: A.lift, d: s => s.f.bot ? 'The lift to the core, four levels down. Nothing is in the way now.' : 'The lift to the core. The Warden stands right in front of it.', chip: s => s.f.lift && ['ok', 'Taken'] },
    14: { k: 'item', t: 'Frost orb', art: A.frost, d: 'A pale blue orb, cold to touch. Slotted in the cuff, it freezes what it hits.' },
    15: { k: 'clue', t: 'Engineer’s photo', art: A.photo, d: 'A photo from the engineer’s desk: a small black dog in a party hat.', back: { art: A.photoBack, d: 'On the back, a sticky note.' } },
    16: { k: 'clue', t: 'Warden field card', art: A.manual, d: 'The Warden’s field card, from the control room wall: what each of its four states means, and what to do.' },
    17: { k: 'loc', t: 'Core console', art: A.console, d: s => s.f.console ? 'The core console. Override accepted. The manifold is on manual.' : 'The core console. Output at 112%. It wants an override passphrase.', chip: s => s.f.console ? ['ok', 'Override'] : ['', 'Locked'] },
    18: { k: 'loc', t: 'Vein manifold', art: A.manifold, d: s => s.done ? 'The manifold, the green light flowing down into the ground again.' : 'The manifold: valves that send the green light from the core up to the plate. Turned around, they could send it back down, into the ground it came from.', chip: s => s.done && ['ok', 'Reversed'] }
  },

  panels: {
    3: s => !s.f.card && (!s.f.guard ? { type: 'button', label: 'Sneak past', run: g => { g.sfx('alarm'); g.miss('Three steps, and his torch finds you. “Hey!” You duck behind a pillar and wait, heart going, until he shrugs and sits back down.'); } } :
      { type: 'button', label: 'Borrow his keycard', run: g => { g.sfx('click'); g.f.card = 1; g.deal([10]); g.say('You unclip the keycard. He mumbles something about his mother and goes on snoring.'); } }),
    4: s => !s.f.box && { type: 'button', label: 'Feel around', run: g => { g.sfx('nope'); g.say('It is pitch black under the bridge. Wet concrete, rust, something that squeaks. You need a light.'); } },
    5: s => slotted(s.f).length && !s.done && { type: 'button', label: 'Empty the cuff', run: g => { g.sfx('click'); g.f.sleep = 0; g.f.spark = 0; g.f.frost = 0; g.say('You pop the orbs out of the cuff. They stay in your hand, warm.'); } },
    6: s => !s.done && { type: 'button', label: 'Call Nadia', run: g => { g.sfx('hint'); g.say(nudge(g.f)); } },
    11: s => !s.f.ctrl && { type: 'button', label: 'Try the door', run: g => { g.sfx('nope'); g.say('The reader blinks red. It wants a Lumen keycard.'); } },
    12: s => !s.f.bot && (!(s.f.spark && s.f.frost) ? { type: 'button', label: 'Fight it', run: g => { g.sfx('servo'); g.say('The Warden turns its head toward you and its tail rises. Nadia: “Not with that in your cuff. Its field card says what it takes.”'); } } :
      { type: 'sequence', prompt: 'The Warden attacks. Answer each state of its cycle, in order.', options: [{ id: 'attack', label: 'Attack', sfx: 'click' }, { id: 'defend', label: 'Defend', sfx: 'click' }, { id: 'spark', label: 'Cast Spark', sfx: 'zap' }, { id: 'frost', label: 'Cast Frost', sfx: 'chill' }], answer: ['spark', 'defend', 'frost', 'attack'],
        fail: 'The Warden’s tail catches you across the ribs and throws you into a pipe. Everything rings. It resets its cycle and waits.',
        ok: g => { g.sfx('powerdown'); g.f.bot = 1; g.say('Spark breaks its shield. You defend against the tail. Frost cools its burning vents. Its core opens, and you hit it, once, hard. The Warden folds up on its six legs with a long, falling whine.'); } }),
    13: s => s.sc === 'B' && (s.f.lift ? { type: 'goto', label: 'Go down to the core', scene: 'C' } : { type: 'button', label: 'Call the lift', run: g => {
      if (!g.f.bot) return g.miss('You edge toward the lift. The Warden steps sideways to block you, very fast for something that size, and you scramble back.');
      g.sfx('servo'); g.f.lift = 1; g.scene('C'); g.deal([17, 18], false); g.say('The lift takes you down, four levels, into the green.'); } }),
    17: s => !s.f.console && { type: 'code', chars: 'letters', answer: 'PEPPER', lock: 'pass', prompt: 'Override passphrase. Six letters.', tryLabel: 'Enter', fail: 'ACCESS DENIED. A klaxon whoops once, somewhere above.',
      ok: g => { g.sfx('good'); g.f.console = 1; g.say('OVERRIDE ACCEPTED. The safety locks drop. The manifold goes to manual. Nadia, on comms: “A dog’s name. I love engineers.”'); } },
    18: s => !s.done && (!s.f.console ? { type: 'button', label: 'Turn the valves', run: g => { g.sfx('nope'); g.say('The valves are locked from the console.'); } } :
      { type: 'button', label: 'Turn the valves around', run: g => { g.sfx('powerdown'); g.win(); } })
  },

  uses: {
    '8>5': g => slot(g, 'sleep'),
    '9>5': g => slot(g, 'spark'),
    '14>5': g => slot(g, 'frost'),
    '5>3': g => {
      if (g.f.guard) return g.say('He is already asleep.');
      if (g.f.sleep) { g.sfx('orb'); g.f.guard = 1; return g.say('You point the cuff at the guard. A violet glow, a yawn, and he settles into his chair as if it were a feather bed.'); }
      if (g.f.spark) return g.miss('A spark jumps from your cuff and stings the guard on the ear. “OW!” He is on his feet with his radio. You hide under the bridge until he calms down.');
      g.sfx('nope'); g.say(slotted(g.f).length ? 'Nothing in the cuff that would help with a person.' : 'The cuff is empty.'); },
    '5>2': g => {
      if (g.f.gate) return g.say('The gate is open.');
      if (!g.f.spark) { g.sfx('nope'); return g.say(slotted(g.f).length ? 'Nothing in the cuff that would short a gate.' : 'The cuff is empty.'); }
      if (!g.f.guard) return g.miss('Sparks fly from the card reader, and the guard looks straight at them, and at you. You run.');
      g.sfx('zap'); g.f.gate = 1; g.scene('B'); g.deal([11, 12, 13], false); g.say('A spark jumps into the reader. It pops, smokes, and the gate slides open. You slip inside.'); },
    '10>11': g => { if (g.f.ctrl) return g.say('The door is open.'); g.sfx('door'); g.f.ctrl = 1; g.drop(10); g.deal([14, 15, 16]); g.say('The reader blinks green. Nobody inside: the night engineer is on a break. In the desk drawer, marked CONFISCATED, a cold blue orb. On the desk, a photo of a dog. On the wall, the Warden’s field card.'); },
    '5>12': g => g.say('The Warden takes more than one shot. Look at it closely to fight it.'),
    '5>11': g => g.say('The control room has a card reader. It needs a keycard, not sparks.'),
    '10>2': g => g.say('The gate reader takes management cards, not guard cards. It runs on fence power, though.'),
    '5>17': g => g.miss('You spark the console. Every screen goes red and a klaxon starts. It takes a minute to calm down. It wants a passphrase, not punishment.')
  },

  hints: {
    4: ['It’s pitch dark under the bridge. Shine your head torch across it.', 'Bram’s map, on the back of the mission card: the third pillar from the left, down low, behind the drain pipe.'],
    3: ['Put the Sleep orb in the cuff, then use the cuff on the guard.', 'Then take his keycard.'],
    2: ['Put the Spark orb in the cuff and use the cuff on the gate, once the guard is asleep.'],
    11: ['Use the guard’s keycard on the control room.'],
    12: ['The Warden needs Spark and Frost in the cuff together. Empty the cuff, then slot those two.', 'Its display shows the cycle: shield, tail, vents, core. The field card says what answers each.', 'Spark, defend, frost, attack.'],
    13: ['With the Warden down, take the lift.'],
    17: ['The engineer’s photo has a sticky note on the back.', 'The dog’s name: PEPPER.'],
    18: ['With the override in, turn the valves around.']
  },
  solved: { 4: s => s.f.box, 3: s => s.f.card, 2: s => s.f.gate, 11: s => s.f.ctrl, 12: s => s.f.bot, 13: s => s.f.lift, 17: s => s.f.console, 18: s => s.done },

  intro: {
    art: A.cover,
    title: 'Reactor Eight',
    text: 'Halveth is a city stacked on steel plates, and the people with money live on top. Underneath, Lumen Power’s reactors pump the green light out of the ground to keep the plate bright, and the ground is dying. Greenroot wants Reactor Eight shut down. Once, the plan was a bomb. Tonight the plan is you: in through the gate, down to the core, and send the light back where it came from.',
    how: [
      ['M3 5h9v14H3zM12 9l6-3 3 12-6 3z', 'Tap a card to look closer. Some cards can be turned over.'],
      ['M4 12h12M12 6l6 6-6 6', 'Drag orbs onto your cuff to slot them. The cuff holds two. Then use the cuff on things. Nadia is on comms when you are stuck.'],
      ['M12 3a5 5 0 0 1 5 5c0 4-5 5-5 9 0-4-5-5-5-9a5 5 0 0 1 5-5z', 'Wrong moves count as alarms. Each hint adds one to your count.']
    ],
    button: 'Drop down from the bridge'
  },
  end: {
    no: 20, title: 'Lights out', art: A.dawn,
    text: 'The last valve turns, and the green light stops climbing and starts to fall, down through the manifold, down through the rock, home. Reactor Eight sighs and goes dark. Up on the plate the streetlights flicker and the late-night shoppers complain. Under the plate, nobody is hurt, and by spring, in the cracks of the rail bridge where the drop box hangs, something small and green has started to grow.'
  }
});
