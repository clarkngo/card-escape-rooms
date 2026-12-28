/*
  First Words: a first-contact story for the Card Escape engine.
  You are a linguist on Veyra, a jungle moon that glows at night. Your lander came down hard and its radio cannot reach the ship.
  Somewhere in the jungle live the Hollu, who talk by flashing glyphs of light on their crests. Learn enough to say hello,
  follow them up the mountain, and send home the first words anyone has spoken with them. Everything here is original.
*/
const { rep } = CardEscape.h;
const { tone, noise, SFX } = CardEscape.audio;

const NIGHT = '#141a3a', NIGHT2 = '#232a5a', LEAF = '#2a6a5a', LEAF2 = '#3a8a6a', DLEAF = '#16403a', GLOW = '#7affd8', GLOW2 = '#ff8ad8', GOLD = '#ffd46a';
const HULL = '#d8dce4', DHULL = '#8a909e', STONE = '#6a6a84', DSTONE = '#44445a', SKIN = '#9a7ad8', DSKIN = '#6a4aa8', INK = '#1a1e30', PAPER = '#eef0f4';
const D = 'font-family="Exo 2, Arial, sans-serif"';
const S = 'font-family="Nunito, Arial, sans-serif"';

/* ---------- the Hollu glyphs ---------- */
const GL = {
  sun: (c, w) => `<circle r="5" fill="none" stroke="${c}" stroke-width="${w}"/>` + rep(6, i => `<path d="M${Math.cos(i * Math.PI / 3) * 7} ${Math.sin(i * Math.PI / 3) * 7}L${Math.cos(i * Math.PI / 3) * 10} ${Math.sin(i * Math.PI / 3) * 10}" stroke="${c}" stroke-width="${w}"/>`),
  water: (c, w) => `<path d="M-9-4q3-4 6 0t6 0t6 0M-9 4q3-4 6 0t6 0t6 0" stroke="${c}" stroke-width="${w}" fill="none"/>`,
  many: (c) => `<circle cx="-6" cy="4" r="2.6" fill="${c}"/><circle cx="6" cy="4" r="2.6" fill="${c}"/><circle cy="-6" r="2.6" fill="${c}"/>`,
  friend: (c, w) => `<circle cx="-4" r="6" fill="none" stroke="${c}" stroke-width="${w}"/><circle cx="4" r="6" fill="none" stroke="${c}" stroke-width="${w}"/>`,
  go: (c, w) => `<path d="M0 9V-8M-7-1l7-8 7 8" stroke="${c}" stroke-width="${w}" fill="none"/>`,
  mountain: (c, w) => `<path d="M-10 8L0-9 10 8z" stroke="${c}" stroke-width="${w}" fill="none"/>`,
  no: (c, w) => `<path d="M-8-8L8 8M8-8L-8 8" stroke="${c}" stroke-width="${w}"/>`
};
const glyph = (k, x, y, c = GLOW, w = 2, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})">${GL[k](c, w)}</g>`;
const WORDS = { sun: 'sun, light', water: 'water', many: 'many, everyone', friend: 'friend', go: 'go, climb', mountain: 'mountain', no: 'no, danger' };
const KEY = ['sun', 'water', 'many', 'friend', 'go', 'mountain', 'no'];

/* ---------- drawing helpers ---------- */
const lines = (rows, x, y0, dy, size, fill = INK, extra = '') => rows.map((t, i) => `<text x="${x}" y="${y0 + i * dy}" font-size="${size}" fill="${fill}" ${S} ${extra}>${t}</text>`).join('');
const stars = n => rep(n, i => `<circle cx="${(i * 37) % 160}" cy="${(i * 23) % 50}" r="${i % 3 ? .6 : 1}" fill="#fff" opacity="${.4 + (i % 4) * .15}"/>`);
const night = () => `<rect width="160" height="110" fill="${NIGHT}"/><rect y="60" width="160" height="50" fill="${NIGHT2}"/>` + stars(24) + `<circle cx="128" cy="20" r="11" fill="#c8b8ff" opacity=".8"/><circle cx="124" cy="17" r="11" fill="${NIGHT}" opacity=".5"/>`;
const frond = (x, y, k = 1, c = LEAF, flip = 1) => `<path d="M${x} ${y}q${8 * k * flip} ${-20 * k} ${26 * k * flip} ${-26 * k}q${-10 * k * flip} ${10 * k} ${-26 * k * flip} ${26 * k}z" fill="${c}"/>`;
const ground = () => `<path d="M0 92q40-6 80 0t80 0v18H0z" fill="${DLEAF}"/>` + rep(10, i => `<circle cx="${8 + i * 16}" cy="${96 + (i % 3) * 3}" r="1" fill="${GLOW}" opacity=".6"/>`);
/* a Hollu: round, soft, with a crest of light on its head */
const hollu = (x, y, k = 1, crest = '', c = SKIN) => `<g transform="translate(${x} ${y}) scale(${k})"><ellipse cy="10" rx="12" ry="14" fill="${c}"/><ellipse cy="16" rx="8" ry="7" fill="#c8b0f0" opacity=".5"/>` +
  `<path d="M-10-6q10-16 20 0" fill="${DSKIN}"/><circle cx="-4" cy="2" r="2.2" fill="${INK}"/><circle cx="4" cy="2" r="2.2" fill="${INK}"/><circle cx="-3.4" cy="1.4" r=".7" fill="#fff"/><circle cx="4.6" cy="1.4" r=".7" fill="#fff"/>` +
  `<path d="M-12 14l-6 6M12 14l6 6" stroke="${c}" stroke-width="3.4" stroke-linecap="round"/><ellipse cx="0" cy="-14" rx="14" ry="7" fill="${INK}" opacity=".6" stroke="${GLOW}" stroke-width=".6"/>${crest}</g>`;
const kip = (x, y, k = 1) => `<g transform="translate(${x} ${y}) scale(${k})"><ellipse rx="14" ry="3" fill="${DHULL}" opacity=".5"/><path d="M-16-4h32" stroke="${DHULL}" stroke-width="1.6"/>` + [-16, 16].map(cx => `<ellipse cx="${cx}" cy="-5" rx="7" ry="1.6" fill="${HULL}" opacity=".6"/>`).join('') +
  `<rect x="-8" y="-2" width="16" height="11" rx="5" fill="${HULL}" stroke="${DHULL}"/><circle cy="4" r="3.4" fill="${INK}"/><circle cy="4" r="1.6" fill="${GLOW}"/></g>`;

const A = {
  lander: s => night() + ground() + frond(10, 92, 1.4) + frond(150, 92, 1.4, LEAF, -1) +
    `<path d="M50 92l8-50h44l8 50z" fill="${HULL}" stroke="${DHULL}" stroke-width="1.2" transform="rotate(-6 80 92)"/><path d="M56 52h48" stroke="${DHULL}" transform="rotate(-6 80 92)"/>` +
    `<rect x="70" y="60" width="20" height="26" rx="2" fill="${INK}" transform="rotate(-6 80 92)"/><path d="M66 40l-4-18M68 22l12-6" stroke="${DHULL}" stroke-width="1.4" fill="none"/>` +
    `<path d="M40 92l12-8M120 92l-12-8" stroke="${DHULL}" stroke-width="2"/>` + (s.f.relay ? '' : `<rect x="96" y="70" width="8" height="6" fill="${GOLD}"/>`) +
    `<text x="80" y="106" font-size="5.6" text-anchor="middle" fill="${GLOW}" ${D}>LANDER TALLIS</text>`,
  river: s => night() + `<path d="M0 74q40-10 80 0t80-4v40H0z" fill="#1a5a6a"/>` + rep(14, i => `<circle cx="${6 + i * 11}" cy="${82 + (i % 4) * 5}" r="${1 + (i % 3) * .6}" fill="${GLOW}" opacity=".8"/>`) +
    `<path d="M0 76q40-10 80 0t80-4" stroke="${GLOW}" stroke-width="1" fill="none" opacity=".6"/>` + frond(12, 76, 1.2, LEAF2) + frond(148, 74, 1.2, LEAF2, -1) +
    (s.f.glow ? '' : `<text x="80" y="104" font-size="5.6" text-anchor="middle" fill="${PAPER}" ${S} font-style="italic">the water itself is glowing</text>`),
  stone: () => `<rect width="160" height="110" fill="${NIGHT}"/><rect y="60" width="160" height="50" fill="${NIGHT2}"/>` + stars(24) + ground() + `<path d="M30 96V18q0-10 50-10t50 10v78z" fill="${STONE}" stroke="${DSTONE}" stroke-width="1.6"/>` +
    [['sun', 'sunpic'], ['water', 'waterpic'], ['many', 'manypic'], ['friend', 'friendpic'], ['go', 'gopic'], ['mountain', 'mtnpic'], ['no', 'nopic']].map(([k], i) => {
      const x = i === 6 ? 70 : 48 + (i % 2) * 46, y = 24 + Math.floor(i / 2) * 19;
      return glyph(k, x, y, GLOW, 1.8, .7) + `<path d="M${x + 9} ${y}h4" stroke="${PAPER}" stroke-width=".6" opacity=".6"/><g transform="translate(${x + 22} ${y})">${PIC[k]}</g>`;
    }).join(''),
  wall: s => night() + ground() + `<path d="M6 92V30h148v62z" fill="${LEAF}" stroke="${DLEAF}" stroke-width="2"/>` + rep(18, i => frond(8 + (i % 9) * 18, 92 - Math.floor(i / 9) * 34, 1.1, i % 2 ? LEAF2 : LEAF, i % 2 ? 1 : -1)) +
    (s.f.ferns ? `<path d="M60 92q20-60 40 0z" fill="${NIGHT}"/><path d="M68 92q12-40 24 0" fill="${NIGHT2}"/>` + frond(48, 92, 1, LEAF2, -1) + frond(112, 92, 1, LEAF2) : '') +
    `<text x="80" y="22" font-size="5.6" text-anchor="middle" fill="${PAPER}" ${S} font-style="italic">${s.f.ferns ? 'the ferns have rolled away from the light' : 'a wall of giant ferns, thick as a hedge'}</text>`,
  kipCard: () => night() + kip(80, 50, 3) + `<text x="80" y="104" font-size="6" text-anchor="middle" fill="${GLOW}" ${S} font-style="italic">survey drone, chatty firmware</text>`,
  notebook: s => `<rect width="160" height="110" fill="${PAPER}"/>` + rep(10, i => `<path d="M10 ${14 + i * 10}h140" stroke="#c8d0e0" stroke-width=".6"/>`) + `<path d="M22 0v110" stroke="#e08080" stroke-width=".8"/>` +
    lines(['Day 1, Veyra.', 'Lander down hard. Radio can’t reach', 'the ship through the canopy.', 'Hollu village must be near:', 'saw crest-lights through the trees.', s.f.key ? 'Rubbing of glyph stone: see over.' : 'Glyphs everywhere. Need a key.'], 28, 14, 10, 5.6, INK, 'font-style="italic"') +
    `<text x="150" y="104" font-size="5" text-anchor="end" fill="${DHULL}" ${S}>(over)</text>`,
  notebookBack: s => `<rect width="160" height="110" fill="${PAPER}"/>` + (s.f.key ? `<text x="80" y="12" font-size="6.4" text-anchor="middle" fill="${INK}" ${D}>Glyph key (my best guess)</text>` +
    KEY.map((k, i) => { const x = 16 + (i % 2) * 74, y = 26 + Math.floor(i / 2) * 22; return glyph(k, x, y, INK, 1.6, .8) + `<text x="${x + 14}" y="${y + 2}" font-size="6" fill="${INK}" ${S}>${WORDS[k]}</text>`; }).join('') :
    `<text x="80" y="58" font-size="6.4" text-anchor="middle" fill="${DHULL}" ${S} font-style="italic">(blank)</text>`),
  jar: () => `<rect width="160" height="110" fill="${NIGHT2}"/><path d="M60 26h40v8q8 6 8 16v40q0 6-6 6H58q-6 0-6-6V50q0-10 8-16z" fill="#b8d8e8" opacity=".35" stroke="${PAPER}" stroke-width="1.4"/><rect x="58" y="20" width="44" height="8" rx="2" fill="${DHULL}"/>`,
  glowJar: () => `<rect width="160" height="110" fill="${NIGHT}"/><circle cx="80" cy="66" r="44" fill="${GLOW}" opacity=".15"/><path d="M60 26h40v8q8 6 8 16v40q0 6-6 6H58q-6 0-6-6V50q0-10 8-16z" fill="#b8d8e8" opacity=".25" stroke="${PAPER}" stroke-width="1.4"/>` +
    `<path d="M53 56h54v34q0 6-6 6H59q-6 0-6-6z" fill="${GLOW}" opacity=".8"/>` + rep(8, i => `<circle cx="${60 + (i * 7) % 40}" cy="${62 + (i * 5) % 28}" r="1.4" fill="#fff"/>`) + `<rect x="58" y="20" width="44" height="8" rx="2" fill="${DHULL}"/>`,
  relay: () => `<rect width="160" height="110" fill="${NIGHT2}"/><rect x="50" y="46" width="60" height="40" rx="4" fill="${HULL}" stroke="${DHULL}" stroke-width="1.4"/><path d="M80 46V20M70 14q10-8 20 0M64 8q16-12 32 0" stroke="${DHULL}" stroke-width="1.6" fill="none"/>` +
    `<rect x="58" y="54" width="44" height="12" rx="1" fill="${INK}"/><text x="80" y="63" font-size="6" text-anchor="middle" fill="${GLOW}" ${D}>RELAY</text><circle cx="66" cy="76" r="3" fill="${GOLD}"/><circle cx="80" cy="76" r="3" fill="${DHULL}"/><circle cx="94" cy="76" r="3" fill="${DHULL}"/>`,
  tuvo: s => night() + ground() + rep(3, i => `<path d="M${20 + i * 50} 92v-40l12-12 12 12v40" fill="#3a3a6a" stroke="${GLOW2}" stroke-width=".6"/>`) +
    hollu(80, 58, 2.1, s.f.traded ? glyph('friend', 0, -14, GLOW, 1.4, .5) + glyph('sun', 8, -14, GOLD, 1.2, .3) : glyph('water', -5, -14, GLOW, 1.4, .45) + glyph('friend', 7, -14, GLOW, 1.4, .4) + `<text x="13" y="-11" font-size="6" fill="${GLOW}" ${D}>?</text>`) +
    hollu(22, 84, .8, '', '#8a8ad8') + hollu(138, 86, .7, '', '#b88ad8'),
  storywall: () => night() + ground() + `<rect x="8" y="22" width="144" height="66" rx="3" fill="${STONE}" stroke="${DSTONE}" stroke-width="1.6"/>` +
    [0, 1, 2, 3].map(i => `<rect x="${14 + i * 35}" y="28" width="30" height="46" fill="${DSTONE}"/><text x="${29 + i * 35}" y="84" font-size="6" text-anchor="middle" fill="${PAPER}" ${D}>${i + 1}</text>`).join('') +
    rep(5, i => hollu(22 + (i % 3) * 7, 48 + Math.floor(i / 3) * 12, .26, '', GLOW2)) +
    rep(4, i => `<ellipse cx="${56 + (i % 2) * 6}" cy="${68 - i * 9}" rx="2" ry="3" fill="${GLOW2}"/>`) +
    `<path d="M86 70L99 36 112 70z" fill="${GLOW2}" opacity=".8"/><path d="M95 46l4-10 4 10z" fill="#fff" opacity=".6"/>` +
    `<path d="M120 70q14-22 28 0z" fill="${GOLD}"/>` + rep(5, i => `<path d="M${134 + Math.cos(Math.PI + i * Math.PI / 4) * 16} ${70 + Math.sin(Math.PI + i * Math.PI / 4) * 16}l${Math.cos(Math.PI + i * Math.PI / 4) * 4} ${Math.sin(Math.PI + i * Math.PI / 4) * 4}" stroke="${GOLD}" stroke-width="1.4"/>`) +
    `<text x="80" y="16" font-size="5.6" text-anchor="middle" fill="${PAPER}" ${S} font-style="italic">painted in glowing moss, left to right</text>`,
  gate: s => night() + `<path d="M0 110V60l40-40 40 30 40-36 40 46v50z" fill="#2a2a4a"/><path d="M50 110V54q30-30 60 0v56z" fill="${STONE}" stroke="${DSTONE}" stroke-width="1.6"/>` +
    (s.f.gate ? `<path d="M60 110V58q20-20 40 0v52z" fill="${NIGHT}"/><path d="M70 110l10-50 10 50z" fill="${GOLD}" opacity=".3"/>` : `<path d="M60 110V58q20-20 40 0v52z" fill="${DSTONE}"/>` + rep(4, i => `<circle cx="${66 + i * 9.4}" cy="72" r="3.4" fill="none" stroke="${GLOW}" stroke-width=".8"/>`)) +
    `<text x="80" y="104" font-size="5.6" text-anchor="middle" fill="${PAPER}" ${S} font-style="italic">${s.f.gate ? 'the Sky Path, open' : 'four dark eyes in the stone'}</text>`,
  crest: () => `<rect width="160" height="110" fill="${NIGHT}"/><ellipse cx="80" cy="56" rx="50" ry="26" fill="${INK}" stroke="${GLOW}" stroke-width="1.6"/>` + KEY.slice(0, 6).map((k, i) => glyph(k, 46 + i * 14, 56, i % 2 ? GLOW : GLOW2, 1.4, .5)).join('') +
    `<path d="M40 76q40 20 80 0" stroke="${GLOW}" stroke-width=".8" fill="none" opacity=".6"/><text x="80" y="102" font-size="5.6" text-anchor="middle" fill="${PAPER}" ${S} font-style="italic">wear it, think a glyph, and it shines</text>`,
  channels: s => `<rect width="160" height="110" fill="${s.f.lit ? '#3a2a4a' : NIGHT}"/>` + (s.f.lit ? `<rect y="0" width="160" height="40" fill="#f8b880" opacity=".4"/>` : stars(18)) +
    `<rect x="40" y="16" width="80" height="80" fill="${STONE}" stroke="${DSTONE}" stroke-width="1.6"/>` + rep(9, i => `<rect x="${42 + (i % 3) * 26}" y="${18 + Math.floor(i / 3) * 26}" width="24" height="24" fill="${DSTONE}"/>`) +
    (s.f.lit ? `<path d="M30 74h28V48h26V22h46" stroke="${GOLD}" stroke-width="4" fill="none"/>` : '') + `<circle cx="30" cy="74" r="5" fill="${s.f.lit ? GOLD : '#f8b880'}" opacity=".8"/><path d="M130 22l10-8v16z" fill="${GLOW}"/>`,
  peak: s => `<rect width="160" height="110" fill="${s.f.lit ? '#f8b880' : NIGHT}"/>` + (s.f.lit ? `<rect y="60" width="160" height="50" fill="#e88a6a"/><circle cx="20" cy="70" r="16" fill="${GOLD}"/>` : stars(20)) +
    `<path d="M0 110l50-40 30 10 30-10 50 40z" fill="#2a2a4a"/><path d="M76 82l4-46 4 46z" fill="${s.f.lit ? '#fff' : '#9a9ad8'}" opacity=".9" stroke="${GLOW}" stroke-width=".8"/>` +
    (s.f.lit ? `<circle cx="80" cy="40" r="22" fill="${GLOW}" opacity=".3"/>` : '') + (s.f.placed ? `<g transform="translate(96 74) scale(.4)"><rect x="-30" y="-20" width="60" height="40" rx="4" fill="${HULL}"/><path d="M0-20v-20" stroke="${DHULL}" stroke-width="3"/></g>` : '') +
    hollu(30, 92, .6, '', '#8a8ad8') + hollu(130, 94, .6, '', '#b88ad8'),
  cover: () => night() + `<path d="M0 110l60-70 30 20 30-30 40 80z" fill="#2a2a4a"/><path d="M118 32l2-14 2 14z" fill="${GLOW}"/>` + ground() + frond(8, 94, 1.6) + frond(152, 94, 1.6, LEAF, -1) +
    hollu(96, 70, 1.4, glyph('friend', 0, -14, GLOW, 1.4, .5)) + `<g transform="translate(52 76)"><ellipse cy="10" rx="9" ry="13" fill="${HULL}"/><circle cy="-8" r="8" fill="${HULL}"/><circle cy="-8" r="6" fill="${INK}" opacity=".8"/><path d="M8 4l10-4" stroke="${HULL}" stroke-width="3" stroke-linecap="round"/><circle cx="18" r="2.4" fill="${GLOW}"/></g>`,
  home: () => `<rect width="160" height="110" fill="#f8b880"/><rect y="64" width="160" height="46" fill="#e88a6a"/><circle cx="24" cy="62" r="18" fill="${GOLD}"/>` +
    `<path d="M0 110l50-40 30 10 30-10 50 40z" fill="#3a2a4a"/><path d="M76 82l4-46 4 46z" fill="#fff" opacity=".9"/><path d="M80 36L140 4" stroke="${GLOW}" stroke-width="1.6" stroke-dasharray="4 3"/>` +
    rep(6, i => hollu(20 + i * 24, 98, .45, glyph('friend', 0, -14, GLOW, 1.4, .5), i % 2 ? '#8a8ad8' : SKIN))
};
/* tiny pictures carved beside each glyph on the stone */
const PIC = {
  sun: `<circle r="5" fill="${GOLD}"/>`,
  water: `<path d="M-7 2q3-4 7 0t7 0v5h-14z" fill="#5ab8e8"/>`,
  many: rep(3, i => `<circle cx="${-6 + i * 6}" cy="0" r="2.6" fill="${SKIN}"/><circle cx="${-6 + i * 6}" cy="5" r="3" fill="${SKIN}"/>`),
  friend: `<circle cx="-4" r="2.4" fill="${SKIN}"/><circle cx="4" r="2.4" fill="${SKIN}"/><path d="M-4 3v5M4 3v5M-4 5h8" stroke="${SKIN}" stroke-width="1.6"/>`,
  go: `<ellipse cx="-3" cy="5" rx="1.6" ry="2.4" fill="${PAPER}"/><ellipse cx="2" cy="0" rx="1.6" ry="2.4" fill="${PAPER}"/><ellipse cx="-2" cy="-5" rx="1.6" ry="2.4" fill="${PAPER}"/>`,
  mountain: `<path d="M-8 6L0-7 8 6z" fill="${DSTONE}"/><path d="M-2-3L0-7 2-3z" fill="#fff"/>`,
  no: `<path d="M-6 6l6-12 6 12z" fill="#e85a5a"/><path d="M0-2v4" stroke="#fff" stroke-width="1.4"/>`
};

const nudge = f => !f.relay ? 'Kip: “Shall we check the lander first? I can’t reach the ship from down here, but maybe something in there can.”' :
  !f.key ? 'Kip: “That stone by the trees has glyphs next to little pictures. A dictionary! Could you copy it into your notebook?”' :
  !f.glow ? 'Kip: “My lights scare the wildlife. But that river glows all by itself. Interesting.”' :
  !f.ferns ? 'Kip: “The ferns shrink away from that river-light. I saw them do it. Try the jar on the fern wall.”' :
  !f.met ? 'Kip: “Through the ferns! Those crest-lights must be the village.”' :
  !f.traded ? 'Kip: “The greeter is asking you something. Check your notebook glyph key. Water... friend?”' :
  !f.gate ? 'Kip: “The stone gate wants four glyphs. The story wall shows four pictures. Translate them in order, and flash them with your crest.”' :
  !f.lit ? 'Kip: “Dawn is coming. Those channels in the rock should carry the first light up to the crystal.”' :
  !f.placed ? 'Kip: “Now! Set the relay by the crystal, while it’s lit.”' :
  'Kip: “Everything’s ready. Send it.”';
const nm = c => /^(Kip|Tuvo)/.test(c.t) ? c.t : 'the ' + c.t.replace(/^The /, '').replace(/^./, x => x.toLowerCase());

/* ---------- story-only sounds ---------- */
SFX.hum = () => [220, 330, 440].forEach((f, i) => tone(f, i * .05, .6, 'sine', .03));
SFX.whirr = () => tone(600, 0, .3, 'sawtooth', .015, 900);
SFX.glyph = () => [880, 1320].forEach((f, i) => tone(f, i * .06, .35, 'sine', .04));
SFX.rustle = () => noise(0, .7, .14, 1800, .6, 'bandpass', 900);
SFX.dawn = () => [262, 330, 392, 523].forEach((f, i) => tone(f, i * .18, 2, 'sine', .04));

const GLYPH_OPTS = KEY.map(k => ({ id: k, label: `Flash “${WORDS[k].split(',')[0]}”`, sfx: 'glyph' }));

CardEscape.run({
  id: 'first-words',
  title: 'First Words',
  tagline: 'A first-contact adventure played with cards',
  logo: '<svg viewBox="0 0 64 56" aria-hidden="true"><circle cx="24" cy="28" r="12" fill="none" stroke="#7affd8" stroke-width="3.4"/><circle cx="40" cy="28" r="12" fill="none" stroke="#7affd8" stroke-width="3.4"/></svg>',
  mistakeWord: 'mix-ups',
  mistakeNoun: 'misunderstood',
  ratingName: 'glyphs',
  kinds: { bot: 'Companion' },
  par: { mistakes: 3, hints: 4, minutes: 20 },
  noEffect: (a, b) => b.t === 'Kip' ? `Kip scans ${nm(a)}. “Fascinating. Useless, but fascinating.”` : `You try ${nm(a)} with ${nm(b)}. Nothing happens, except that something in the trees laughs at you.`,

  ambienceVolume: 1.4,
  ambience: s => s.done ? [
    { id: 'dawnair', type: 'noise', color: 'pink', filter: 'bandpass', freq: 600, gain: .03, swell: { rate: .08, depth: .5 } },
    { id: 'choir', type: 'drone', notes: [262, 330, 392], wave: 'sine', gain: .007, swell: { rate: .1, depth: .5 } }
  ] : [
    { id: 'jungle', type: 'noise', color: 'pink', filter: 'lowpass', freq: s.sc === 'C' ? 600 : 1100, gain: s.sc === 'C' ? .04 : .03, swell: { rate: .06, depth: .4 } },
    s.sc !== 'C' && { id: 'insects', type: 'events', every: [1, 2.5], play: tone => { const f = 3200 + Math.random() * 1400; [0, .05, .1, .15].forEach(t => tone(f, t, .03, 'square', .003)); } },
    s.sc !== 'C' && { id: 'calls', type: 'events', every: [4, 9], play: tone => { const f = 300 + Math.random() * 200; tone(f, 0, .5, 'sine', .012, f * 1.6); } },
    s.sc === 'B' && { id: 'hollu', type: 'events', every: [2, 5], play: tone => [0, .12].forEach((t, i) => tone(660 + i * 220 + Math.random() * 80, t, .2, 'sine', .006)) },
    s.sc === 'C' && { id: 'pad', type: 'drone', notes: [110, 165], wave: 'sine', gain: .01, swell: { rate: .05, depth: .6 } }
  ],

  start: { scene: 'A', dealt: [2, 3, 4, 5, 6, 7, 8], hand: [6, 7, 8], say: 'Night on Veyra. Your lander came down crooked in a clearing that glows: the moss, the river, even the bugs. Your drone, Kip, hums up off your shoulder. Somewhere in the trees, lights blink in patterns. Someone is talking.' },

  scenes: {
    A: { name: 'The clearing', cards: [2, 3, 4, 5], desc: 'Where the lander came down: the lander, a glowing river, a carved stone and a wall of giant ferns.' },
    B: { name: 'Hollu village', cards: [11, 12, 13], desc: 'Round huts lit from inside, and the Hollu: a greeter, a painted story wall and a stone gate.', open: s => s.f.met,
      chapter: { kicker: 'Part two', title: 'The Hollu', text: 'Past the ferns, the trees open onto round huts that glow from inside like paper lanterns. Then the Hollu come out: round, soft, purple and curious, each with a crest of light on its head, and every crest blinking. One waddles forward, all by itself. The greeter.', art: s => A.tuvo(s) } },
    C: { name: 'The peak', cards: [14, 15], desc: 'The top of the mountain, just before dawn: stone channels cut in the rock, and a tall crystal.', open: s => s.f.gate,
      chapter: { kicker: 'Part three', title: 'The peak', text: 'All night you climb with the Hollu, a river of soft lights going up the mountain. At the top, above the canopy at last, is a tall crystal, and around it, stone channels cut into the rock. The sky is turning grey. Kip says: “We can reach the ship from here.”', art: s => A.peak(s) } }
  },

  cards: {
    2: { k: 'loc', t: 'Lander', art: A.lander, d: s => s.f.relay ? 'Your lander, Tallis. Its radio can’t punch through the canopy.' : 'Your lander, Tallis, leaning in the moss. The hatch is open; a yellow light blinks on the equipment rack.', chip: s => s.f.relay && ['ok', 'Searched'] },
    3: { k: 'loc', t: 'Glow river', art: A.river, d: 'A slow river full of tiny living lights. When you trail your hand in it, your fingers glow.' },
    4: { k: 'loc', t: 'Glyph stone', art: A.stone, d: 'A carved stone at the edge of the clearing: seven glyphs, each with a little picture beside it. As if someone left a dictionary for visitors.', chip: s => s.f.key && ['ok', 'Copied'] },
    5: { k: 'loc', t: 'Fern wall', art: A.wall, d: s => s.f.ferns ? 'The fern wall, curled back into a tunnel.' : 'Giant ferns, taller than you, packed tight. The crest-lights blink beyond them. The ferns shiver when Kip shines a light, but do not move.', chip: s => s.f.ferns && ['ok', 'Open'] },
    6: { k: 'bot', t: 'Kip', art: A.kipCard, d: 'Kip, your survey drone. Its firmware was meant to be “friendly”, and somebody overdid it.' },
    7: { k: 'clue', t: 'Notebook', art: A.notebook, d: 'Your field notebook.', back: { art: A.notebookBack, d: s => s.f.key ? 'Your copy of the glyph stone.' : 'The back page. Blank.' } },
    8: { k: 'item', t: 'Sample jar', art: A.jar, d: 'An empty sample jar.' },
    9: { k: 'item', t: 'Radio relay', art: A.relay, d: 'A radio relay. Set it up somewhere high, and it can reach the ship in orbit.' },
    10: { k: 'item', t: 'Glowing jar', art: A.glowJar, d: 'A jar of river water, glowing soft green.' },
    11: { k: 'loc', t: 'Tuvo', art: A.tuvo, d: s => s.f.traded ? 'Tuvo, the greeter, who has decided you are a friend. Its crest keeps flashing the friend glyph at you.' : 'The greeter, who calls itself Tuvo. Its crest flashes two glyphs and then blinks, waiting.', chip: s => s.f.traded && ['ok', 'Friend'] },
    12: { k: 'loc', t: 'Story wall', art: A.storywall, d: 'A wall painted in glowing moss: four pictures in a row, read left to right.' },
    13: { k: 'loc', t: 'Stone gate', art: A.gate, d: s => s.f.gate ? 'The stone gate, open onto a path up the mountain.' : 'A stone gate at the foot of the mountain, with four dark round eyes carved in it. The Hollu flash glyphs at it, and wait for you.', chip: s => s.f.gate && ['ok', 'Open'] },
    14: { k: 'loc', t: 'Light channels', art: A.channels, d: s => s.f.lit ? 'The channels, full of sunrise.' : 'Stone channels cut into the peak, made to carry the first light of dawn across the rock to the crystal. The stones in them turn.', chip: s => s.f.lit && ['ok', 'Lit'] },
    15: { k: 'loc', t: 'Sky crystal', art: A.peak, d: s => s.f.lit ? 'The crystal at the top of the world, blazing with sunrise.' : 'A tall crystal at the top of the mountain, waiting for dawn.', chip: s => s.f.placed && ['', 'Relay set'] },
    16: { k: 'item', t: 'Crest', art: A.crest, d: 'A Hollu crest of living light, a gift from Tuvo. Wear it and think of a glyph, and it shines.' }
  },

  panels: {
    2: s => !s.f.relay ? { type: 'button', label: 'Search the lander', run: g => { g.sfx('click'); g.f.relay = 1; g.deal([9]); g.say('The main radio is fine. It just can’t get through the canopy. On the rack you find the radio relay. Kip: “Get it somewhere high, and we can call home.”'); } } :
      !s.f.met && { type: 'button', label: 'Try the radio', run: g => { g.sfx('nope'); g.say('Static. The trees are too thick. You need to get above them.'); } },
    3: s => !s.f.glow && { type: 'button', label: 'Scoop some water', run: g => { g.sfx('water'); g.say('The water runs through your fingers, glowing, and goes dark the moment it leaves the river. You need something to hold it in.'); } },
    5: s => !s.f.met && (!s.f.ferns ? { type: 'button', label: 'Push through', run: g => { g.sfx('rustle'); g.say('You push, and the ferns push back. Kip shines its lamp, and they shiver but hold.'); } } :
      { type: 'button', label: 'Walk through', run: g => {
        if (!g.f.key) { g.sfx('whirr'); return g.say('Kip zips in front of you. “Wait! Copy the glyph stone first. You won’t understand a thing over there without it.”'); }
        g.sfx('rustle'); g.f.met = 1; g.scene('B'); g.deal([11, 12, 13], false); } }),
    6: s => !s.done && { type: 'button', label: 'Ask Kip', run: g => { g.sfx('whirr'); g.say(nudge(g.f)); } },
    11: s => !s.f.traded && { type: 'button', label: 'Wave hello', run: g => { g.sfx('glyph'); g.say('You wave. Tuvo blinks, and flashes the same two glyphs again, slower, the way you talk to a small child. Then it waits.'); } },
    13: s => !s.f.gate && (!s.f.traded ? { type: 'button', label: 'Look at the gate', run: g => { g.sfx('nope'); g.say('The Hollu watch you, then each other. Nobody opens anything for a stranger.'); } } :
      { type: 'sequence', prompt: 'Flash four glyphs at the gate’s four eyes.', options: GLYPH_OPTS, answer: ['many', 'go', 'mountain', 'sun'],
        fail: 'The gate’s eyes flicker and go dark again. Behind you, a Hollu flashes the no glyph, kindly.',
        ok: g => { g.sfx('door'); g.f.gate = 1; g.scene('C'); g.deal([14, 15], false); } }),
    14: s => !s.f.lit && { type: 'pipes', base: [3, 6, 10, 6, 9, 5, 9, 10, 12], start: [1, 2, 1, 1, 3, 2, 1, 2, 1], inlet: [6, 8], outlet: [2, 2],
      prompt: 'Turn the stones so the dawn light runs from the eastern edge (bottom left) all the way to the crystal (top right).',
      ok: g => { g.sfx('dawn'); g.f.lit = 1; g.say('The sun clears the horizon. Light pours into the channels, runs across the rock, and the crystal blazes white. Every Hollu on the mountain flashes the sun glyph at once.'); } },
    15: s => !s.done && (!s.f.placed ? { type: 'button', label: 'Look at the crystal', run: g => { g.sfx('hum'); g.say(g.f.lit ? 'The crystal is singing, very faintly. Kip: “It’s acting like an aerial. Put the relay next to it!”' : 'The crystal is cool and dark. The Hollu sit around it, waiting for the sun.'); } } :
      { type: 'button', label: 'Send your first words', run: g => {
        if (!g.f.lit) { g.sfx('nope'); return g.say('The relay crackles. Not enough to reach orbit. The crystal is still dark.'); }
        g.sfx('glyph'); g.win(); } })
  },

  uses: {
    '8>3': g => { g.sfx('water'); g.f.glow = 1; g.drop(8); g.deal([10]); g.say('You fill the jar. The water keeps glowing, soft and green, and lights up your hands.'); },
    '7>4': g => { if (g.f.key) return g.say('You have copied it already.'); g.sfx('flip'); g.f.key = 1; g.say('You copy every glyph and its little picture onto the back of your notebook, and write down your best guess at each meaning.'); },
    '10>5': g => { if (g.f.ferns) return g.say('The ferns are already rolled back.'); g.sfx('rustle'); g.f.ferns = 1; g.say('You hold up the jar. The ferns nearest it curl up like startled fingers, and then the next, and the next, until a green tunnel opens through the wall.'); },
    '10>11': g => { if (g.f.traded) return g.say('Tuvo has had its drink.'); g.sfx('good'); g.f.traded = 1; g.drop(10); g.deal([16]); g.say('Water, friend? You hold out the jar. Tuvo drinks the glowing water in one long slurp, and its whole body lights up green. It flashes FRIEND, FRIEND, FRIEND, then takes a crest off a hook and gives it to you: a crest of your own, so you can talk back.'); },
    '8>11': g => g.say('Tuvo peers into the empty jar, then up at you, and flashes the water glyph again, very patiently.'),
    '9>15': g => { if (g.f.placed) return g.say('The relay is set.'); g.sfx('click'); g.f.placed = 1; g.drop(9); g.say('You set the relay at the foot of the crystal and point its aerial up at the sky.'); },
    '9>2': g => g.say('Down here, the relay can’t get through the canopy either. It needs to go somewhere high.'),
    '16>13': g => g.say('Wear the crest, then tap the gate to choose what it flashes.'),
    '16>11': g => g.say('Tuvo flashes FRIEND at you. You flash it back. You will need more than one word for the gate.')
  },

  hints: {
    2: ['Search the lander.'],
    4: ['Use your notebook on the glyph stone to copy it.'],
    3: ['Fill the sample jar from the river.'],
    5: ['The ferns shrink from the river’s light. Use the glowing jar on them, then walk through.'],
    11: ['Look at your notebook key: Tuvo is asking “water, friend?”', 'Give Tuvo the glowing jar.'],
    12: ['Four pictures: many Hollu, footprints going up, a mountain, the sun. Find each in your glyph key.'],
    13: ['You need Tuvo’s crest before you can flash anything.', 'Flash the story wall’s four pictures, in order.', 'Many, go, mountain, sun.'],
    14: ['The light comes in at the bottom left and must leave at the top right. Turn the stones to make one path.'],
    15: ['Use the radio relay on the crystal, light the channels, then send.']
  },
  solved: { 2: s => s.f.relay, 4: s => s.f.key, 3: s => s.f.glow, 5: s => s.f.met, 11: s => s.f.traded, 12: s => s.f.gate, 13: s => s.f.gate, 14: s => s.f.lit, 15: s => s.done },

  intro: {
    art: A.cover,
    title: 'First Words',
    text: 'Veyra is a jungle moon that glows in the dark, and something lives there that talks in light. Nobody has ever spoken to the Hollu. You are the linguist sent to try. Your lander came down hard, the radio can’t reach the ship, and all you have is a notebook, a sample jar and a drone with far too much personality.',
    how: [
      ['M3 5h9v14H3zM12 9l6-3 3 12-6 3z', 'Tap a card to look closer. Some cards can be turned over to see the back.'],
      ['M4 12h12M12 6l6 6-6 6', 'Drag a card from your hand onto another card to use them together. Kip, your drone, has advice.'],
      ['M12 3a5 5 0 0 1 5 5c0 4-5 5-5 9 0-4-5-5-5-9a5 5 0 0 1 5-5z', 'Misunderstandings count as mix-ups. Each hint adds one to your count.']
    ],
    button: 'Step out of the lander'
  },
  end: {
    no: 17, title: 'First words', art: A.home,
    text: 'The relay crackles, the crystal sings, and far above, the ship answers. “Tallis, we hear you. What have you got?” You look around at a mountain full of soft purple friends, all watching you. You put on Tuvo’s crest, and you flash the first words humans and Hollu ever shared: FRIEND, MANY, SUN. Every crest on the mountain flashes it back.'
  }
});
