/*
  The Wyvern of Ashfall Ridge: a monster hunt for the Card Escape engine.
  A fire wyvern is taking sheep from the village of Ember Bend, and the hunters’ guild wants it caught alive.
  Read its tracks, gather and craft, eat a proper hunter’s stew, and bring it down without hurting it.
  Saffron, your cat companion, cooks and gives advice. Everything here is original.
*/
const { rep } = CardEscape.h;
const { tone, noise, SFX } = CardEscape.audio;

const GRASS = '#7aa84a', DGRASS = '#4a7a2a', SKY = '#a8d0e8', MUD = '#7a5a3a', DMUD = '#5a3e26', ASH = '#3a3230', LAVA = '#ff6a20', ROCKB = '#241e1e';
const INK = '#1e1a16', PAPER = '#f4e8cc', WOOD = '#8a5a30', DWOOD = '#5a3a1e', CAT = '#e8a040', DCAT = '#b8702a', WYV = '#b83a2a', DWYV = '#7a2018', BUG = '#ffe860';
const D = 'font-family="Bree Serif, Georgia, serif"';
const S = 'font-family="Nunito, Arial, sans-serif"';

/* ---------- drawing helpers ---------- */
const field = () => `<rect width="160" height="110" fill="${SKY}"/><path d="M0 50l30-20 24 12 34-26 30 20 42-14v40H0z" fill="#8a9aa8"/><path d="M96 16l8-6 6 4" fill="#e8eef4"/><rect y="56" width="160" height="54" fill="${GRASS}"/>` +
  rep(18, i => `<path d="M${(i * 37) % 156 + 2} ${64 + (i * 17) % 40}l2-5 2 5" stroke="${DGRASS}" stroke-width="1" fill="none"/>`);
const springs = () => `<rect width="160" height="110" fill="#c8b8a8"/><path d="M0 40l40-26 30 14 40-22 50 30v20H0z" fill="#6a5a50"/><rect y="56" width="160" height="54" fill="#9a8a7a"/>` +
  rep(4, i => `<path d="M${20 + i * 40} 30c-3-6 3-8 0-14" stroke="#fff" stroke-width="2" fill="none" opacity=".5"/>`);
const caldera = () => `<rect width="160" height="110" fill="#3a1e1a"/><circle cx="80" cy="0" r="80" fill="${LAVA}" opacity=".12"/><path d="M0 60l30-30 20 10 30-24 30 20 20-12 30 26v120H0z" fill="${ASH}"/>` +
  rep(10, i => `<circle cx="${(i * 41) % 156 + 2}" cy="${(i * 23) % 50 + 4}" r=".8" fill="${LAVA}" opacity=".7"/>`) + `<path d="M0 96q40-10 80 0t80-4v18H0z" fill="${LAVA}" opacity=".7"/>`;
const lines = (rows, x, y0, dy, size, fill = INK, extra = '') => rows.map((t, i) => `<text x="${x}" y="${y0 + i * dy}" font-size="${size}" fill="${fill}" ${S} ${extra}>${t}</text>`).join('');
/* Saffron: a cat in an apron and a tall white hat */
const cat = (x, y, k = 1) => `<g transform="translate(${x} ${y}) scale(${k})"><path d="M-12 22q-4-20 12-22q16 2 12 22z" fill="${CAT}"/><path d="M-7 6h14l2 16h-18z" fill="#fff"/><path d="M12 18q14 0 10-14" stroke="${CAT}" stroke-width="4" fill="none" stroke-linecap="round"/>` +
  `<circle cy="-6" r="10" fill="${CAT}"/><path d="M-9-11l-2-9 7 5M9-11l2-9-7 5" fill="${CAT}" stroke="${DCAT}" stroke-width=".6"/><path d="M-7-18h14v-6q-7-6-14 0z" fill="#fff"/><ellipse cy="-24" rx="9" ry="4" fill="#fff"/>` +
  `<circle cx="-3.6" cy="-6" r="1.6" fill="${INK}"/><circle cx="3.6" cy="-6" r="1.6" fill="${INK}"/><path d="M-1-2l1 1 1-1M0-1v2q-2 2-4 1M0 1q2 2 4 1" stroke="${INK}" stroke-width=".7" fill="none"/><path d="M-12-3h-6M-12-1l-6 1M12-3h6M12-1l6 1" stroke="${INK}" stroke-width=".4"/></g>`;
/* the wyvern: two legs, wings for arms, a long tail */
const wyvern = (x, y, k = 1, glow = 1) => `<g transform="translate(${x} ${y}) scale(${k})"><path d="M-10-4l-40-24 10 18-18-4 16 14-12 4 44 2zM10-4l40-24-10 18 18-4-16 14 12 4-44 2z" fill="${DWYV}" stroke="${WYV}"/>` +
  `<path d="M-14 4q0-16 14-16t14 16q-2 14-14 16q-12-2-14-16z" fill="${WYV}"/><path d="M8 14q24 10 36 0q-6 10-34 10z" fill="${WYV}"/><path d="M-6 18l-4 10M6 18l4 10" stroke="${DWYV}" stroke-width="3"/>` +
  `<path d="M-6-10q-2-14 6-18q8 4 6 18z" fill="${WYV}"/><path d="M-4-26l-4-6 6 3M4-26l4-6-6 3" stroke="#e8d8c0" stroke-width="1.4"/><circle cx="-2.4" cy="-20" r="1.2" fill="#ffe040"/><circle cx="2.4" cy="-20" r="1.2" fill="#ffe040"/>` +
  (glow ? `<path d="M-4 0q4 6 8 0" stroke="${LAVA}" stroke-width="1.6" fill="none"/><path d="M-6 6q6 6 12 0" stroke="${LAVA}" stroke-width="1.2" fill="none"/>` : '') + `</g>`;
/* the Cinderjaw's print: three toes and a back spur */
const PRINT = (cx, cy, fill, stroke = 'none', w = 0) => `<g fill="${fill}" stroke="${stroke}" stroke-width="${w}"><ellipse cx="${cx}" cy="${cy + 6}" rx="8" ry="9"/><ellipse cx="${cx - 10}" cy="${cy - 9}" rx="3" ry="7" transform="rotate(-24 ${cx - 10} ${cy - 9})"/>` +
  `<ellipse cx="${cx}" cy="${cy - 13}" rx="3" ry="8"/><ellipse cx="${cx + 10}" cy="${cy - 9}" rx="3" ry="7" transform="rotate(24 ${cx + 10} ${cy - 9})"/><path d="M${cx - 2} ${cy + 14}l2 9 2-9z"/></g>`;
const guideArt = () => `<rect x="76" y="24" width="48" height="66" rx="3" fill="#e8f4ff" opacity=".35" stroke="#3a6a9a" stroke-width="1"/>` + PRINT(100, 58, 'none', '#1e4a8a', 1.4) +
  `<text x="100" y="31" font-size="4.6" text-anchor="middle" fill="#1e4a8a" ${D}>CINDERJAW</text><text x="100" y="87" font-size="3.6" text-anchor="middle" fill="#1e4a8a" ${S}>adult · lay over the print</text>`;
const pawN = (x, y, n) => rep(n, j => `<g transform="translate(${x - (n - 1) * 4.5 + j * 9} ${y})"><circle r="2" fill="${DCAT}"/><circle cx="-2" cy="-2.6" r=".9" fill="${DCAT}"/><circle cy="-3.2" r=".9" fill="${DCAT}"/><circle cx="2" cy="-2.6" r=".9" fill="${DCAT}"/></g>`);
const ing = (k, x, y) => k === 'bones' ? `<path d="M${x - 10} ${y + 6}l20-12" stroke="#f0e8d8" stroke-width="4" stroke-linecap="round"/><circle cx="${x - 11}" cy="${y + 8}" r="2.4" fill="#f0e8d8"/><circle cx="${x + 11}" cy="${y - 8}" r="2.4" fill="#f0e8d8"/>` :
  k === 'pepper' ? `<path d="M${x - 8} ${y - 2}q8-4 16 0q-2 10-12 10q-6-2-4-10z" fill="#e0302a"/><path d="M${x - 8} ${y - 2}l-3-4" stroke="#3a7a2a" stroke-width="2"/>` :
  k === 'truffle' ? `<circle cx="${x}" cy="${y}" r="8" fill="#3a3030"/>` + rep(5, i => `<circle cx="${x - 4 + (i * 7) % 9}" cy="${y - 4 + (i * 5) % 8}" r="1" fill="${LAVA}"/>`) :
  `<path d="M${x - 9} ${y}q9-12 18 0z" fill="#8a4ab0"/><rect x="${x - 2}" y="${y}" width="4" height="8" fill="#e8e0d0"/>` + rep(3, i => `<circle cx="${x - 5 + i * 5}" cy="${y - 3}" r="1" fill="#fff"/>`);

const A = {
  supply: s => field() + `<rect x="40" y="50" width="80" height="42" fill="${WOOD}" stroke="${DWOOD}" stroke-width="2"/><path d="M40 64h80" stroke="${DWOOD}" stroke-width="2"/>` +
    `<rect x="70" y="60" width="20" height="10" fill="#c8a040"/><text x="80" y="82" font-size="6" text-anchor="middle" fill="${PAPER}" ${D}>GUILD</text>` +
    (s.f.box ? `<path d="M40 50l6-16h80l-6 16z" fill="${DWOOD}"/>` : `<path d="M38 50h84l-4-6H42z" fill="${DWOOD}"/>`) +
    `<path d="M130 92V40l14 6-14 6" fill="#c83a3a" stroke="${DWOOD}" stroke-width="1.4"/><path d="M20 92l10-24 10 24z" fill="#c8b890"/>`,
  tracks: s => `<rect width="160" height="110" fill="${MUD}"/>` + rep(16, i => `<ellipse cx="${(i * 41) % 156 + 2}" cy="${(i * 29) % 104 + 3}" rx="${6 + i % 4}" ry="2" fill="${DMUD}" opacity=".5"/>`) +
    [[24, 30], [34, 44], [26, 60]].map(([x, y]) => `<path d="M${x} ${y}q-3 4 0 8zM${x + 4} ${y}q3 4 0 8z" fill="${DMUD}"/>`).join('') +
    [[52, 82], [62, 92]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="5" ry="4" fill="${DMUD}"/><circle cx="${x - 3}" cy="${y - 5}" r="1.4" fill="${DMUD}"/><circle cx="${x + 3}" cy="${y - 5}" r="1.4" fill="${DMUD}"/>`).join('') +
    PRINT(100, 58, DMUD) + PRINT(132, 20, DMUD) + `<path d="M98 36q2-6 4-10" stroke="${DMUD}" stroke-width="2" stroke-dasharray="2 3" fill="none"/>` +
    (s.f.tracks ? `<path d="M104 40l22-18" stroke="#fff" stroke-width="1.4" stroke-dasharray="3 2"/><path d="M122 20l6-2-2 6z" fill="#fff"/>` : '') +
    rep(3, i => `<circle cx="${112 + i * 4}" cy="${78 + i * 3}" r="1.6" fill="#e8d8c0" opacity=".6"/>`),
  meadow: s => field() + rep(7, i => `<circle cx="${14 + i * 22}" cy="${70 + (i % 2) * 8}" r="2.4" fill="${['#f0d040', '#f0f0f0', '#e870a0'][i % 3]}"/>`) +
    (s.f.gather ? '' : `<g>` + ing('sleep', 34, 90) + ing('sleep', 48, 94) + `</g><path d="M110 90q4-20 14-24q10 4 14 24z" fill="${DGRASS}"/>` + ing('pepper', 118, 82) + ing('pepper', 130, 76)) +
    (s.f.bugs ? '' : rep(9, i => `<circle cx="${60 + (i * 13) % 50}" cy="${30 + (i * 7) % 26}" r="1.8" fill="${BUG}"/><circle cx="${60 + (i * 13) % 50}" cy="${30 + (i * 7) % 26}" r="4" fill="${BUG}" opacity=".25"/>`)),
  ridge: s => field() + `<path d="M0 110l60-50q20-16 40-30l20-14" stroke="#c8b890" stroke-width="10" fill="none"/><path d="M118 18l14-10 14 6" stroke="#c8b890" stroke-width="6" fill="none"/>` +
    rep(3, i => `<path d="M${130 + i * 6} 8c-2-4 2-6 0-10" stroke="#fff" stroke-width="1.6" fill="none" opacity=".6"/>`) + `<path d="M20 70V40h3v30M18 42l7-4" stroke="${DWOOD}" stroke-width="1.4"/>` +
    `<rect x="24" y="36" width="26" height="10" fill="${WOOD}"/><text x="37" y="43" font-size="4.6" text-anchor="middle" fill="${PAPER}" ${S}>ASHFALL</text>` +
    (s.f.tracks ? PRINT(70, 72, DMUD + 'aa').replace(/<g /, '<g transform="scale(.5) translate(70 72)" ') : ''),
  saffron: () => `<rect width="160" height="110" fill="#f4dca8"/>` + rep(12, i => `<path d="M${i * 14} 0v110" stroke="#ecd098" stroke-width="6"/>`) + cat(80, 60, 2.2) +
    `<text x="80" y="104" font-size="6" text-anchor="middle" fill="${DWOOD}" ${S} font-style="italic">camp cook, scout and critic</text><text x="152" y="10" font-size="5" text-anchor="end" fill="${DWOOD}" ${S}>(over)</text>`,
  recipe: () => `<rect width="160" height="110" fill="${PAPER}"/><rect x="5" y="5" width="150" height="100" fill="none" stroke="${DCAT}" stroke-dasharray="3 2"/>` +
    `<text x="80" y="18" font-size="7.6" text-anchor="middle" fill="${INK}" ${D}>Firewalker Stew</text><text x="80" y="26" font-size="4.6" text-anchor="middle" fill="${INK}" ${S} font-style="italic">eat it and the heat can’t touch you, for an hour</text>` +
    [['truffle', 3], ['sleep', 0], ['bones', 1], ['pepper', 2]].map(([k, n], i) => { const x = 26 + i * 36; return `<rect x="${x - 15}" y="34" width="30" height="30" rx="4" fill="#fff8e8" stroke="#d8c8a0"/>` + ing(k, x, 49) +
      (n ? pawN(x, 74, n) : `<path d="M${x - 15} 34l30 30M${x + 15} 34l-30 30" stroke="#c83a3a" stroke-width="1.6"/>`); }).join('') +
    `<text x="80" y="96" font-size="5.6" text-anchor="middle" fill="${INK}" ${S} font-style="italic">One paw goes in first. Never the purple ones. — S.</text>`,
  quest: () => `<rect width="160" height="110" fill="#c8a878"/><rect x="14" y="6" width="132" height="98" fill="${PAPER}"/><circle cx="80" cy="10" r="2.4" fill="#5a5a60"/>` +
    `<text x="80" y="22" font-size="6" text-anchor="middle" fill="#c83a3a" ${D}>HUNTERS’ GUILD · QUEST</text><text x="80" y="34" font-size="8.6" text-anchor="middle" fill="${INK}" ${D}>The Cinderjaw</text>` +
    wyvern(80, 58, .45) + lines(['A fire wyvern is taking sheep from Ember Bend.', 'CAPTURE ONLY. Do not kill.', 'Reward: 900 crowns and a hot dinner.'], 22, 82, 7.6, 5) + `<text x="140" y="101" font-size="4.6" text-anchor="end" fill="#c83a3a" ${S}>(over)</text>`,
  questBack: () => `<rect width="160" height="110" fill="#c8a878"/><rect x="14" y="6" width="132" height="98" fill="${PAPER}"/><text x="80" y="20" font-size="7" text-anchor="middle" fill="${INK}" ${D}>Guild notes: how it fights</text>` +
    lines(['· It always opens with its roar. Cover your ears,', '   or you will be on the ground.', '· Then it charges. Roll aside; never run.', '· Fall back and draw it onto your trap.', '· Tranquilise it only once it is caught.', '· It lands to sun itself on black rock.'], 20, 34, 9.6, 5.6),
  guide: () => `<rect width="160" height="110" fill="#d8e4ec"/>` + rep(10, i => `<path d="M0 ${i * 11}h160" stroke="#c0d0dc" stroke-width=".6"/>`) +
    `<g transform="translate(-20 0)">${guideArt()}</g>` + lines(['Guild print guide.', 'See-through sheet:', 'lay it over tracks', 'to read them.'], 112, 40, 9, 5.6, '#1e4a8a'),
  net: () => `<rect width="160" height="110" fill="#2a3a2a"/><ellipse cx="80" cy="58" rx="44" ry="32" fill="none" stroke="#c8b890" stroke-width="2.4"/>` + rep(9, i => `<path d="M${40 + i * 10} ${30 + Math.abs(4 - i) * 2}v${56 - Math.abs(4 - i) * 4}" stroke="#c8b890" stroke-width=".8"/>`) +
    rep(6, i => `<path d="M38 ${36 + i * 9}h84" stroke="#c8b890" stroke-width=".8"/>`) + `<path d="M120 80l26 22" stroke="${WOOD}" stroke-width="4" stroke-linecap="round"/>`,
  casings: () => `<rect width="160" height="110" fill="#2a2620"/>` + [50, 80, 110].map(x => `<circle cx="${x}" cy="60" r="14" fill="#6a6a70" stroke="#3a3a3e" stroke-width="1.6"/><rect x="${x - 4}" y="40" width="8" height="8" fill="#3a3a3e"/><path d="M${x - 10} 60h20" stroke="#3a3a3e"/>`).join('') +
    `<text x="80" y="96" font-size="6" text-anchor="middle" fill="#c8b890" ${S} font-style="italic">empty, waiting for a filling</text>`,
  sleepcaps: () => `<rect width="160" height="110" fill="#2a2a3a"/>` + `<g transform="translate(80 54) scale(2.4) translate(-80 -54)">` + ing('sleep', 70, 54) + ing('sleep', 90, 58) + `</g>` + `<text x="80" y="100" font-size="6" text-anchor="middle" fill="#d8b8f0" ${S} font-style="italic">one sniff and you yawn</text>`,
  peppers: () => `<rect width="160" height="110" fill="#3a2a1a"/><g transform="translate(80 54) scale(2.2) translate(-80 -54)">` + ing('pepper', 72, 52) + ing('pepper', 90, 58) + `</g><text x="80" y="100" font-size="6" text-anchor="middle" fill="#ffb080" ${S} font-style="italic">hot enough to make a cat cry</text>`,
  bugs: () => `<rect width="160" height="110" fill="#1a1e2a"/><path d="M56 26h48v8l6 6v52H50V40l6-6z" fill="#c8e4f0" opacity=".4" stroke="#8ab0c0" stroke-width="1.4"/><rect x="54" y="20" width="52" height="8" fill="${WOOD}"/>` +
    rep(7, i => `<circle cx="${62 + (i * 13) % 36}" cy="${48 + (i * 11) % 38}" r="2.2" fill="${BUG}"/><circle cx="${62 + (i * 13) % 36}" cy="${48 + (i * 11) % 38}" r="6" fill="${BUG}" opacity=".25"/>`) +
    rep(3, i => `<path d="M${116 + i * 6} ${40 + i * 14}l4-6-3 0 4-6" stroke="${BUG}" stroke-width="1" fill="none"/>`),
  tranq: () => `<rect width="160" height="110" fill="#22202a"/>` + [56, 104].map(x => `<circle cx="${x}" cy="62" r="16" fill="#8a4ab0" stroke="#4a2a6a" stroke-width="1.6"/><rect x="${x - 4}" y="40" width="8" height="8" fill="#3a3a3e"/><path d="M${x + 3} 40q6-8 12-4" stroke="#c8b890" fill="none"/>`).join('') +
    `<text x="80" y="100" font-size="6" text-anchor="middle" fill="#d8b8f0" ${D}>TRANQ BOMBS</text>`,
  trap: () => `<rect width="160" height="110" fill="#1a1e2a"/><ellipse cx="80" cy="74" rx="44" ry="12" fill="#3a3a3e"/><ellipse cx="80" cy="70" rx="40" ry="10" fill="none" stroke="#c8b890" stroke-width="1.4"/>` +
    rep(5, i => `<path d="M${50 + i * 15} 66l-3-10 6 4 2-12" stroke="${BUG}" stroke-width="1.4" fill="none"/>`) + `<circle cx="80" cy="70" r="6" fill="${BUG}"/><text x="80" y="100" font-size="6" text-anchor="middle" fill="${BUG}" ${D}>SHOCK TRAP</text>`,
  pot: s => springs() + `<path d="M50 100l10-16M110 100l-10-16M80 100V84" stroke="${DWOOD}" stroke-width="3"/><path d="M52 60h56l-4 26H56z" fill="#3a3a3e"/><ellipse cx="80" cy="60" rx="28" ry="6" fill="${s.f.pot ? ['#c8b890', '#c8b890', '#d86a3a', '#a83a2a'][Math.min(3, +s.f.pot || 0)] : '#5a7aa0'}"/>` +
    (s.f.pot >= 3 ? rep(3, i => `<path d="M${70 + i * 10} 52c-2-4 2-6 0-10" stroke="#fff" stroke-width="1.4" fill="none"/>`) : '') +
    `<path d="M60 96c4-10 8-4 10-12 2 8 6 2 8 12M82 96c4-10 8-4 10-12 2 8 6 2 8 12" fill="${LAVA}"/>` + cat(128, 70, 1.1) +
    (s.f.stew ? `<text x="80" y="20" font-size="6" text-anchor="middle" fill="${INK}" ${S} font-style="italic">two empty bowls</text>` : ''),
  bonepile: s => springs() + (s.f.bones ? `<path d="M50 90q30-6 60 0" stroke="#e8e0d0" stroke-width="2" fill="none"/>` :
    rep(7, i => `<path d="M${40 + i * 12} ${86 - (i % 3) * 6}l${10 - (i % 2) * 20} -8" stroke="#f0e8d8" stroke-width="3.4" stroke-linecap="round"/>`) + `<path d="M60 70q20-20 40 0l-6 10h-28z" fill="#e8e0d0"/><circle cx="72" cy="72" r="3" fill="${INK}"/><circle cx="88" cy="72" r="3" fill="${INK}"/>`) +
    (s.f.bones ? '' : ing('truffle', 120, 92)) + `<text x="80" y="20" font-size="5.6" text-anchor="middle" fill="${INK}" ${S} font-style="italic">the Cinderjaw eats well</text>`,
  tunnel: s => springs() + `<path d="M40 110V70a40 40 0 0 1 80 0v40z" fill="${ROCKB}"/><path d="M50 110V74a30 30 0 0 1 60 0v36z" fill="${LAVA}" opacity="${s.f.cave ? .35 : .7}"/>` +
    rep(5, i => `<path d="M${60 + i * 10} ${70 + (i % 2) * 6}c-2-6 3-8 0-14" stroke="#ffd060" stroke-width="1.4" fill="none" opacity=".7"/>`) + `<text x="80" y="22" font-size="7" text-anchor="middle" fill="${INK}" ${D}>${s.f.stew ? 'warm. just warm.' : 'HOT'}</text>`,
  cinderjaw: s => caldera() + (s.done ? `<path d="M30 96q50-20 100 0" stroke="${BUG}" stroke-width="1" fill="none"/>` + wyvern(80, 74, .9, 0).replace('<g transform', '<g opacity=".95" transform') + `<text x="80" y="20" font-size="6" text-anchor="middle" fill="#fff" ${S} font-style="italic">asleep, and snoring smoke</text>` :
    wyvern(80, 44, 1.2) + `<path d="M64 74q16 10 32 0" stroke="${LAVA}" stroke-width="2" fill="none" opacity=".6"/>`),
  blackrock: s => caldera() + `<path d="M30 94l10-22 30-8 40 4 20 26z" fill="#141010" stroke="#3a2a2a" stroke-width="1.4"/>` + rep(4, i => `<path d="M${50 + i * 16} 76l6 10" stroke="#3a2a2a"/>`) +
    (s.f.set ? `<ellipse cx="80" cy="84" rx="20" ry="5" fill="none" stroke="${BUG}" stroke-width="1.2"/>` + rep(4, i => `<path d="M${68 + i * 8} 82l-2-6 4 2 1-6" stroke="${BUG}" fill="none"/>`) : '') +
    `<text x="80" y="104" font-size="5.4" text-anchor="middle" fill="#e8d8c0" ${S} font-style="italic">warm, flat, and scratched by claws</text>`,
  cover: () => `<rect width="160" height="110" fill="#f0a868"/><rect width="160" height="44" fill="#a8c0d8"/><path d="M40 70l40-50 40 50z" fill="#5a4a44"/><path d="M70 32l10-12 10 12q-10 6-20 0z" fill="${LAVA}"/>` +
    rep(3, i => `<path d="M${74 + i * 6} 18c-3-6 3-8 0-14" stroke="#6a5a54" stroke-width="2" fill="none"/>`) + wyvern(122, 30, .55) +
    `<path d="M0 70q40-10 80 0t80-4v44H0z" fill="${GRASS}"/>` + cat(44, 82, .8) + `<path d="M24 100V72l-3-4 3-4 3 4-3 4" stroke="${DWOOD}" stroke-width="2" fill="${DWOOD}"/><circle cx="24" cy="80" r="6" fill="#5a6a7a"/>`,
  dusk: () => `<rect width="160" height="110" fill="#e88a5a"/><rect width="160" height="40" fill="#8a7ab0"/><circle cx="40" cy="44" r="12" fill="#ffd090"/>` +
    `<path d="M0 60l40-14 40 8 40-16 40 10v60H0z" fill="#6a5a50"/><path d="M0 80q40-8 80 0t80 0v30H0z" fill="${GRASS}"/>` +
    `<path d="M70 98h80l-6-10H76z" fill="${WOOD}"/><circle cx="84" cy="100" r="4" fill="${DWOOD}"/><circle cx="136" cy="100" r="4" fill="${DWOOD}"/>` + wyvern(110, 84, .5, 0) + cat(58, 88, .7)
};

/* Saffron's advice: a nudge toward the next thing to do */
const nudge = f => !f.box ? 'Saffron: “Supply box first, hunter. Nobody hunts on an empty bag.”' :
  !f.tracks ? 'Saffron: “Those big prints in the mud. Lay the guild’s print guide over one and read which way it went.”' :
  !f.gather ? 'Saffron: “The meadow has sleepcaps and firepeppers. Gather them. Sleepcaps make tranq bombs, and peppers make stew.”' :
  !f.tranq ? 'Saffron: “Sleepcaps into the bomb casings. Mind your nose.”' :
  !f.bugs ? 'Saffron: “See those thunderbugs over the meadow? Your net, please.”' :
  !f.trap ? 'Saffron: “Thunderbugs plus net makes a shock trap. Put them together.”' :
  !f.ridge ? 'Saffron: “Up the ridge path. That’s where the tracks go.”' :
  !f.bones ? 'Saffron: “I need stock bones, and there’s a truffle that grows only where the wyvern eats. Look at that bone pile.”' :
  !f.stew ? 'Saffron: “My recipe is on the back of me. Well, of my card. Paws say the order.”' :
  !f.cave ? 'Saffron: “Full belly, fireproof skin. Into the tunnel.”' :
  !f.set ? 'Saffron: “It lands on black rock to sun itself. Put the trap there.”' :
  'Saffron: “Read the guild notes again. Roar, charge, trap, and only then the bombs.”';
const nm = c => /^(Saffron|The )/.test(c.t) ? c.t.replace(/^The /, 'the ') : 'the ' + c.t.replace(/^./, x => x.toLowerCase());
const RECIPE = [19, 12, 20];
const cook = (g, id) => {
  if (g.f.stew) return g.say('The stew is eaten. Saffron is licking the pot.');
  const n = +g.f.pot || 0;
  if (n >= 3) return g.say('The pot is full. Open it to eat.');
  if (RECIPE[n] !== id) { g.f.pot = 0; return g.miss('Saffron hisses and tips the pot out onto the rocks. “Wrong order! Again, from the beginning.”'); }
  g.sfx('sizzle'); g.f.pot = n + 1;
  g.say(['The bones go in first. The water clouds and starts to smell of dinner.', 'In go the firepeppers. Your eyes water from three steps away.', 'The ash truffle last. The stew turns dark red and smells like a volcano at Christmas. Saffron purrs.'][n]);
};

/* ---------- story-only sounds ---------- */
SFX.roar = () => { tone(110, 0, 1.4, 'sawtooth', .07, 60); noise(0, 1.4, .25, 500, .6, 'lowpass', 150); tone(170, 0, 1.2, 'sawtooth', .04, 90); };
SFX.swish = () => noise(0, .3, .2, 1800, .7, 'bandpass', 600);
SFX.buzz = () => { for (let i = 0; i < 6; i++) tone(180 + i * 4, i * .05, .1, 'sawtooth', .02); };
SFX.sizzle = () => { noise(0, .8, .12, 5000, .5, 'highpass'); tone(300, 0, .1, 'sine', .03); };
SFX.shock = () => { noise(0, .5, .3, 3000, 1); tone(60, 0, .6, 'square', .04, 40); };
SFX.meow = () => tone(700, 0, .4, 'triangle', .06, 520);
SFX.thud = () => { noise(0, .3, .4, 160, 1, 'lowpass'); tone(50, 0, .4, 'sine', .1, 35); };

CardEscape.run({
  id: 'ashfall-wyvern',
  title: 'The Wyvern of Ashfall Ridge',
  tagline: 'A monster hunt played with cards',
  logo: '<svg viewBox="0 0 64 56" aria-hidden="true"><path d="M32 8L4 26l10-2-6 10 24-8 24 8-6-10 10 2z" fill="#b83a2a"/><circle cx="32" cy="34" r="10" fill="#7a2018"/><path d="M26 34q6 6 12 0" stroke="#ff6a20" stroke-width="2" fill="none"/></svg>',
  mistakeWord: 'knocks',
  mistakeNoun: 'taken',
  ratingName: 'claws',
  kinds: { pal: 'Companion' },
  par: { mistakes: 3, hints: 4, minutes: 25 },
  noEffect: (a, b) => b.t === 'Saffron' ? `Saffron sniffs ${nm(a)} and looks at you as if you are slow.` : `You try ${nm(a)} with ${nm(b)}. Nothing useful. Saffron sighs, very quietly, the way cats do.`,

  ambienceVolume: 1.4,
  ambience: s => s.done ? [
    { id: 'evening', type: 'noise', color: 'pink', filter: 'bandpass', freq: 800, gain: .03, swell: { rate: .1, depth: .4 } },
    { id: 'crickets', type: 'events', every: [.5, 1.5], play: tone => [0, .05, .1].forEach(t => tone(4200, t, .03, 'sine', .006)) }
  ] : [
    s.sc === 'A' && { id: 'breeze', type: 'noise', color: 'pink', filter: 'bandpass', freq: 900, gain: .04, swell: { rate: .12, depth: .5 } },
    s.sc === 'A' && { id: 'birds', type: 'events', every: [1.5, 4], play: tone => { const b = 1800 + Math.random() * 1400; [0, .12, .24].forEach((t, i) => tone(b + i * 200, t, .08, 'sine', .01)); } },
    s.sc === 'A' && { id: 'faroar', type: 'events', every: [14, 22], play: tone => tone(90, 0, 1.6, 'sawtooth', .006, 60) },
    s.sc === 'B' && { id: 'springs', type: 'events', every: [.3, 1.2], play: tone => tone(300 + Math.random() * 400, 0, .1, 'sine', .01, 700) },
    s.sc === 'B' && { id: 'steam', type: 'noise', color: 'white', filter: 'highpass', freq: 3000, gain: .015, swell: { rate: .2, depth: .6 } },
    s.sc === 'C' && { id: 'lava', type: 'noise', color: 'brown', freq: 180, gain: .08, swell: { rate: .1, depth: .4 } },
    s.sc === 'C' && !s.f.set && { id: 'wings', type: 'events', every: [3, 6], play: (tone, noise) => [0, .5].forEach(t => noise(t, .3, .05, 300, 1, 'lowpass')) },
    { id: 'drum', type: 'events', every: [2.5, 4], play: tone => [0, .4].forEach(t => tone(65, t, .3, 'sine', .02, 50)) }
  ],

  start: { scene: 'A', dealt: [2, 3, 4, 5, 6, 7, 8], hand: [6, 7, 8], say: 'Base camp, under Ashfall Ridge. The smoke from the mountain leans east. Saffron is already sharpening her ladle. “Well, hunter? The sheep won’t save themselves.”' },

  scenes: {
    A: { name: 'Base camp', cards: [2, 3, 4, 5], desc: 'Camp at the foot of the ridge: the guild supply box, a patch of churned mud, a meadow, and the path up.' },
    B: { name: 'The hot springs', cards: [16, 17, 18], desc: 'Halfway up the ridge: steaming pools, Saffron’s cookpot, a pile of old bones, and a tunnel glowing orange.', open: s => s.f.ridge,
      chapter: { kicker: 'Part two', title: 'The hot springs', text: 'Halfway up the ridge the grass gives out and the rock turns warm under your boots. Steam rises from blue pools. Saffron sets down her pack and unrolls her cooking things. “Nobody goes into that tunnel without my stew in them,” she says.', art: A.pot } },
    C: { name: 'The caldera', cards: [21, 22], desc: 'The top of the ridge: a ring of black rock around a lake of fire, and the Cinderjaw.', open: s => s.f.cave,
      chapter: { kicker: 'Part three', title: 'The caldera', text: 'You come out of the tunnel at the top of the world. Below you, a lake of fire. Above you, wheeling against the smoke, something red with a tail as long as a boat. It sees you. It starts to come down.', art: A.cinderjaw } }
  },

  cards: {
    2: { k: 'loc', t: 'Supply box', art: A.supply, d: s => s.f.box ? 'The guild supply box, emptied.' : 'The hunters’ guild supply box, left at every camp for whoever takes the quest.', chip: s => s.f.box && ['ok', 'Emptied'] },
    3: { k: 'loc', t: 'Muddy tracks', art: A.tracks, d: s => s.f.tracks ? 'Cinderjaw prints, fresh this morning, heading up toward the ridge.' : 'A patch of churned mud. Deer, a boar, and some very big prints with three toes and a spur behind.', chip: s => s.f.tracks && ['ok', 'Read'] },
    4: { k: 'loc', t: 'Meadow', art: A.meadow, d: s => (s.f.gather ? 'The meadow, picked over.' : 'A meadow with purple sleepcap mushrooms in the grass and a firepepper bush.') + (s.f.bugs ? '' : ' Thunderbugs blink over the flowers.'), chip: s => s.f.gather && s.f.bugs && ['ok', 'Gathered'] },
    5: { k: 'loc', t: 'Ridge path', art: A.ridge, d: s => s.f.ridge ? 'The path up the ridge, toward the steam.' : 'A path forks off up the ridge. Several, in fact. Which one did it take?', chip: s => s.f.ridge && ['ok', 'Climbed'] },
    6: { k: 'pal', t: 'Saffron', art: A.saffron, d: 'Saffron, your cat companion: camp cook, scout and critic, in a tall white hat.', back: { art: A.recipe, d: 'Saffron’s recipe card, tucked in her apron: Firewalker Stew.' } },
    7: { k: 'clue', t: 'Quest notice', art: A.quest, d: 'The guild’s quest notice: the Cinderjaw.', back: { art: A.questBack, d: 'The guild’s notes on how the Cinderjaw fights.' } },
    8: { k: 'item', t: 'Print guide', art: A.guide, d: 'A see-through guild sheet with the Cinderjaw’s footprint traced on it. Lay it over tracks to read them.',
      overlay: { on: 3, art: guideArt, start: { x: -24, y: 16, r: 90 }, tol: 3, prompt: 'Turn the sheet upright and lay the traced print exactly over a real one.', ok: g => { g.f.tracks = 1; g.sfx('good'); g.say('A perfect match: an adult Cinderjaw. The spur mark is sharp, so the print is fresh, and the toes point up the ridge path.'); } } },
    9: { k: 'item', t: 'Net', art: A.net, d: 'A fine net on a pole.' },
    10: { k: 'item', t: 'Bomb casings', art: A.casings, d: 'Empty bomb casings, waiting for a filling.' },
    11: { k: 'item', t: 'Sleepcaps', art: A.sleepcaps, d: 'Purple mushrooms. One sniff and you yawn.' },
    12: { k: 'item', t: 'Firepeppers', art: A.peppers, d: 'Tiny red peppers, hot enough to make a cat cry.' },
    13: { k: 'item', t: 'Thunderbugs', art: A.bugs, d: 'A jar of thunderbugs, crackling and cross.' },
    14: { k: 'item', t: 'Tranq bombs', art: A.tranq, d: 'Two tranquilliser bombs, packed with sleepcap.' },
    15: { k: 'item', t: 'Shock trap', art: A.trap, d: 'A net trap, loaded with thunderbugs. Anything that steps on it gets a very unpleasant surprise and stays put.' },
    16: { k: 'loc', t: 'Cookpot', art: A.pot, d: s => s.f.stew ? 'The cookpot, scraped clean. You feel warm right to your fingertips.' : s.f.pot >= 3 ? 'The stew is ready. It smells like a volcano.' : 'Saffron’s cookpot, bubbling over a little fire. She is waiting for ingredients, in the right order.', chip: s => s.f.stew ? ['ok', 'Eaten'] : s.f.pot && ['', s.f.pot + ' of 3'] },
    17: { k: 'loc', t: 'Bone pile', art: A.bonepile, d: s => s.f.bones ? 'The bone pile, picked over.' : 'A pile of old bones the Cinderjaw left behind, and growing among them, a black ash truffle.', chip: s => s.f.bones && ['ok', 'Searched'] },
    18: { k: 'loc', t: 'Lava tunnel', art: A.tunnel, d: s => s.f.cave ? 'The lava tunnel, behind you.' : 'A tunnel to the top of the ridge, glowing orange. The heat coming out of it would cook you like a sausage.', chip: s => s.f.cave && ['ok', 'Through'] },
    19: { k: 'item', t: 'Bones', art: () => `<rect width="160" height="110" fill="#3a3230"/><g transform="translate(80 55) scale(2.6) translate(-80 -55)">${ing('bones', 80, 55)}</g>`, d: 'Big bones, good for stock.' },
    20: { k: 'item', t: 'Ash truffle', art: () => `<rect width="160" height="110" fill="#3a3230"/><g transform="translate(80 55) scale(3) translate(-80 -55)">${ing('truffle', 80, 55)}</g>`, d: 'A black truffle flecked with orange, warm in your hand.' },
    21: { k: 'loc', t: 'The Cinderjaw', art: A.cinderjaw, d: s => s.done ? 'The Cinderjaw, caught, asleep, and snoring smoke.' : 'The Cinderjaw: a fire wyvern, red as a coal, with wings for arms and a tail as long as a boat. It circles the caldera, watching you.', chip: s => s.done && ['ok', 'Caught'] },
    22: { k: 'loc', t: 'Black rock', art: A.blackrock, d: s => s.f.set ? 'The black rock, with your shock trap hidden on it.' : 'A flat shelf of black rock, warm and scratched with claw marks: where the Cinderjaw lands.', chip: s => s.f.set && ['ok', 'Trapped'] }
  },

  panels: {
    2: s => !s.f.box && { type: 'button', label: 'Open the box', run: g => { g.sfx('door'); g.f.box = 1; g.deal([9, 10]); g.say('Inside: a fine net on a pole, and a set of empty bomb casings. And a note from the guild: “Bring them back.”'); } },
    4: s => !s.f.gather && { type: 'button', label: 'Gather', run: g => { g.sfx('swish'); g.f.gather = 1; g.deal([11, 12]); g.say('You pick a handful of purple sleepcaps, holding your breath, and a fistful of firepeppers. Your fingers tingle for an hour.'); } },
    5: s => s.sc === 'A' && (s.f.ridge ? { type: 'goto', label: 'Climb the ridge', scene: 'B' } : { type: 'button', label: 'Climb the ridge', run: g => {
      if (!g.f.tracks) return g.miss('You take the left fork, which ends at a cliff, and then the right, which ends at a bear. Read the tracks first.');
      g.sfx('swish'); g.f.ridge = 1; g.scene('B'); g.deal([16, 17, 18], false); g.say('You follow the prints up the middle path, into the steam.'); } }),
    6: s => !s.done && { type: 'button', label: 'Ask Saffron', run: g => { g.sfx('meow'); g.say(nudge(g.f)); } },
    16: s => !s.f.stew && s.f.pot >= 3 && { type: 'button', label: 'Eat with Saffron', run: g => { g.sfx('good'); g.f.stew = 1; g.drop(12); g.drop(19); g.drop(20); g.say('You eat side by side on a warm rock. The stew burns all the way down and then spreads out, until heat feels like nothing much at all. Saffron licks her bowl and says it needed salt.'); } },
    17: s => !s.f.bones && { type: 'button', label: 'Search the bones', run: g => { g.sfx('swish'); g.f.bones = 1; g.deal([19, 20]); g.say('You pick out a few good stock bones, and dig up the ash truffle. It is warm, like a stone left in the sun.'); } },
    18: s => s.sc === 'B' && (s.f.cave ? { type: 'goto', label: 'Go up to the caldera', scene: 'C' } : { type: 'button', label: 'Go through', run: g => {
      if (!g.f.stew) { g.sfx('nope'); return g.say('Two steps in, your eyebrows start to smoke. You come back out. Saffron folds her arms: “Stew first.”'); }
      g.sfx('swish'); g.f.cave = 1; g.scene('C'); g.deal([21, 22], false); g.say('You walk through the fire tunnel as if it were a warm bath, and come out at the top.'); } }),
    21: s => !s.done && (!(s.f.set && s.f.tranq) ? { type: 'button', label: 'Face it', run: g => { g.sfx('roar'); g.say('The Cinderjaw screams overhead. Saffron grabs your sleeve. “Not like this! Trap on the black rock first, and tranq bombs in your hand.”'); } } :
      { type: 'sequence', prompt: 'The Cinderjaw lands. One move at a time.', options: [{ id: 'charge', label: 'Charge it head-on', sfx: 'swish' }, { id: 'ears', label: 'Cover your ears', sfx: 'click' }, { id: 'tranq', label: 'Throw the tranq bombs', sfx: 'thud' }, { id: 'roll', label: 'Roll aside', sfx: 'swish' }, { id: 'rock', label: 'Fall back to the black rock', sfx: 'click' }], answer: ['ears', 'roll', 'rock', 'tranq'],
        fail: 'The Cinderjaw knocks you flat and you roll away, singed, while Saffron throws stones at its nose until it lets you go. It takes off and circles again.',
        ok: g => { g.sfx('shock'); g.sfx('roar'); g.win(); } })
  },

  uses: {
    '9>4': g => { if (g.f.bugs) return g.say('The thunderbugs are all in the jar.'); g.sfx('buzz'); g.f.bugs = 1; g.deal([13]); g.say('Three sweeps of the net and the jar is full of crackling, furious thunderbugs.'); },
    '11>10': g => { g.sfx('click'); g.f.tranq = 1; g.drop(10); g.drop(11); g.deal([14]); g.say('You pack the sleepcaps into the casings with your breath held. Two tranq bombs.'); },
    '10>11': g => { g.sfx('click'); g.f.tranq = 1; g.drop(10); g.drop(11); g.deal([14]); g.say('You pack the sleepcaps into the casings with your breath held. Two tranq bombs.'); },
    '13>9': g => { g.sfx('shock'); g.f.trap = 1; g.drop(9); g.drop(13); g.deal([15]); g.say('You tip the thunderbugs into the net’s weighted ring and fold it shut. A shock trap, humming.'); },
    '9>13': g => { g.sfx('shock'); g.f.trap = 1; g.drop(9); g.drop(13); g.deal([15]); g.say('You tip the thunderbugs into the net’s weighted ring and fold it shut. A shock trap, humming.'); },
    '19>16': g => cook(g, 19),
    '12>16': g => cook(g, 12),
    '20>16': g => cook(g, 20),
    '11>16': g => g.miss('Saffron slaps the sleepcaps out of your hand before they reach the pot. “Do you want to sleep through the hunt? Never the purple ones!”'),
    '15>22': g => { if (g.f.set) return g.say('The trap is set.'); g.sfx('click'); g.f.set = 1; g.drop(15); g.say('You hide the shock trap in a crack in the black rock and cover it with ash. It hums under your boots.'); },
    '15>21': g => g.say('You cannot trap something in the air. Put the trap where it lands.'),
    '14>21': g => g.miss('You throw a tranq bomb. The Cinderjaw flies straight through the purple cloud, sneezes, and is very cross about it. Catch it first.'),
    '8>4': g => g.say('No prints in a meadow full of flowers. Try the mud.')
  },

  hints: {
    2: ['Open the supply box.'],
    3: ['Lay the print guide over the muddy tracks. Turn it upright and line the traced print up over a real one.'],
    5: ['Once you have read the tracks, climb the ridge path.'],
    4: ['Gather in the meadow, and use the net on the meadow to catch thunderbugs.', 'Put the sleepcaps into the bomb casings, and the thunderbugs into the net.'],
    17: ['Search the bone pile.'],
    16: ['Turn Saffron’s card over for the recipe. The paws give the order; the crossed out one never goes in.', 'Bones, then firepeppers, then the ash truffle. Then eat.'],
    18: ['Eat Saffron’s stew first, then go through.'],
    22: ['Put the shock trap on the black rock.'],
    21: ['Turn the quest notice over: the guild notes say how it fights.', 'Cover your ears, roll aside, fall back to the black rock, then throw the tranq bombs.']
  },
  solved: { 2: s => s.f.box, 3: s => s.f.tracks, 5: s => s.f.ridge, 4: s => s.f.tranq && s.f.trap, 17: s => s.f.bones, 16: s => s.f.stew, 18: s => s.f.cave, 22: s => s.f.set, 21: s => s.done },

  intro: {
    art: A.cover,
    title: 'The Wyvern of Ashfall Ridge',
    text: 'Something has been taking sheep from Ember Bend: something red, with wings, that comes down off Ashfall Ridge at dusk and goes back up with a sheep in each claw. The hunters’ guild calls it the Cinderjaw and wants it caught alive, for the guild’s sanctuary. You have the quest, a print guide, and Saffron, who cooks better than she fights and fights better than you.',
    how: [
      ['M3 5h9v14H3zM12 9l6-3 3 12-6 3z', 'Tap a card to look closer. Some cards can be turned over, or laid over another card.'],
      ['M4 12h12M12 6l6 6-6 6', 'Drag a card from your hand onto another card to use them together. Gather, combine and cook. Saffron gives advice.'],
      ['M12 3a5 5 0 0 1 5 5c0 4-5 5-5 9 0-4-5-5-5-9a5 5 0 0 1 5-5z', 'Wrong moves count as knocks. Each hint adds one to your count.']
    ],
    button: 'Shoulder your pack'
  },
  end: {
    no: 23, title: 'Caught alive', art: A.dusk,
    text: 'You cover your ears through the roar, roll under the charge, and fall back across the black rock with the Cinderjaw right behind you. It lands on the trap. The thunderbugs go off like a storm in a jar, the wyvern locks up, and two tranq bombs later it is snoring smoke. The guild’s cart takes it down the mountain to the sanctuary, where there are hot springs and plenty of goats nobody minds losing. Ember Bend keeps its sheep. Saffron says the reward dinner needed salt.'
  }
});
