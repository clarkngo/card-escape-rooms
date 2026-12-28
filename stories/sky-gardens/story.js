/*
  Zipp and the Sky Gardens: a bright, cheeky little-dragon adventure for the Card Escape engine.
  The Gloom Toad has stolen the Sunstone, and without it the floating gardens of the dragons are going grey and cold.
  You are Zipp, the smallest dragon in Dragonhome, with three moves: Flame, Charge and Glide. Each is a card.
  Drag a move onto something to do it. Professor Slowe, a snail in spectacles, rides on your head. Everything here is original.
*/
const { rep } = CardEscape.h;
const { tone, noise, SFX } = CardEscape.audio;

const SKY = '#8ad8ff', SKY2 = '#d8f4ff', GRASS = '#6ad84a', DGRASS = '#3a9a3a', ROCK = '#b89a7a', DROCK = '#7a5a4a';
const ZIP = '#f06a2a', DZIP = '#b8441a', BELLY = '#ffe0a0', WING = '#ffb84a', HORN = '#ffe85a', INK = '#2a1a2a', PAPER = '#fff4d8';
const RED = '#ff4a5a', BLUE = '#3a8aff', GOLD = '#ffd02a', TOAD = '#6a8a3a', DTOAD = '#3a5a2a', GLOOM = '#6a6a8a';
const D = 'font-family="Baloo 2, Arial, sans-serif"';
const S = 'font-family="Nunito, Arial, sans-serif"';
const NEED = 40;

/* ---------- drawing helpers ---------- */
const lines = (rows, x, y0, dy, size, fill = INK, extra = '') => rows.map((t, i) => `<text x="${x}" y="${y0 + i * dy}" font-size="${size}" fill="${fill}" ${S} ${extra}>${t}</text>`).join('');
const puff = (x, y, k = 1) => `<g fill="#fff"><ellipse cx="${x}" cy="${y}" rx="${14 * k}" ry="${6 * k}"/><ellipse cx="${x - 7 * k}" cy="${y - 3 * k}" rx="${7 * k}" ry="${6 * k}"/><ellipse cx="${x + 6 * k}" cy="${y - 4 * k}" rx="${8 * k}" ry="${7 * k}"/></g>`;
const sky = (grey = false) => `<rect width="160" height="110" fill="${grey ? '#a8b0c0' : SKY}"/><rect y="64" width="160" height="46" fill="${grey ? '#c8ccd8' : SKY2}"/>` + puff(24, 22) + puff(130, 16, .8);
const isle = (x, y, w, top = GRASS) => `<path d="M${x - w} ${y}h${w * 2}l-${w * .3} ${w * .5}-${w * .5} ${w * .3}-${w * .4} ${w * .5}-${w * .3}-${w * .6}-${w * .5}-${w * .2}z" fill="${ROCK}" stroke="${DROCK}" stroke-width=".8"/><rect x="${x - w}" y="${y - 4}" width="${w * 2}" height="6" rx="3" fill="${top}"/>`;
const gem = (x, y, c, k = 1) => `<g transform="translate(${x} ${y}) scale(${k})"><path d="M-4-2l2-3h4l2 3-4 6z" fill="${c}" stroke="#fff" stroke-width=".5"/><path d="M-2-5l2 3 2-3" stroke="#fff" stroke-width=".4" fill="none" opacity=".8"/></g>`;
/* Zipp: small, round, orange, with a gold horn and stubby wings */
const zipp = (x, y, k = 1, pose = '') => `<g transform="translate(${x} ${y}) scale(${k})">` +
  `<path d="M-10 6q-14 4-18-6q6 4 10 0" fill="${ZIP}"/><path d="M-28 0l-4-4 6 1z" fill="${HORN}"/>` +
  `<path d="M-4-6q-10-18-20-8q8 0 10 8z" fill="${WING}" stroke="${DZIP}" stroke-width=".6"/>` +
  `<ellipse cy="4" rx="12" ry="10" fill="${ZIP}"/><ellipse cx="2" cy="7" rx="7" ry="6" fill="${BELLY}"/>` +
  `<path d="M-6 12v4M4 12v4" stroke="${DZIP}" stroke-width="3" stroke-linecap="round"/>` +
  `<circle cx="10" cy="-6" r="9" fill="${ZIP}"/><ellipse cx="16" cy="-3" rx="5" ry="4" fill="${ZIP}"/><circle cx="18" cy="-4" r=".9" fill="${DZIP}"/>` +
  `<path d="M6-14l-3-7 6 4z" fill="${HORN}"/><circle cx="11" cy="-8" r="3" fill="#fff"/><circle cx="12" cy="-8" r="1.8" fill="#2a8a4a"/><circle cx="12.6" cy="-8.6" r=".6" fill="#fff"/>` +
  `<path d="M12-1q3 2 6 0" stroke="${DZIP}" stroke-width=".8" fill="none"/>` +
  (pose === 'flame' ? `<path d="M21-3q10-6 22-2q-10 2-22 6z" fill="#ffb02a"/><path d="M21-2q8-3 14 0q-7 1-14 3z" fill="#fff0a0"/>` : '') +
  (pose === 'charge' ? rep(3, i => `<path d="M-16 ${-4 + i * 6}h-${10 + i * 3}" stroke="#fff" stroke-width="1.4" stroke-linecap="round"/>`) : '') + `</g>`;
const slowe = (x, y, k = 1) => `<g transform="translate(${x} ${y}) scale(${k})"><path d="M-10 6q0-4 6-4h14q4 0 4 4z" fill="#c8b89a"/><circle cx="-2" cy="-2" r="8" fill="#d88a5a" stroke="#a85a3a"/><path d="M-2-2m-4 0a4 4 0 1 0 4-4" stroke="#a85a3a" fill="none"/>` +
  `<path d="M10 2v-8M13 2v-7" stroke="#c8b89a" stroke-width="1.4"/><circle cx="10" cy="-7" r="2" fill="none" stroke="${INK}" stroke-width=".8"/><circle cx="13.4" cy="-6.4" r="2" fill="none" stroke="${INK}" stroke-width=".8"/><circle cx="10" cy="-7" r=".7" fill="${INK}"/><circle cx="13.4" cy="-6.4" r=".7" fill="${INK}"/></g>`;
const toad = (x, y, k = 1, puffed = false) => `<g transform="translate(${x} ${y}) scale(${k})">` +
  (puffed ? `<circle r="26" fill="${TOAD}" stroke="${DTOAD}" stroke-width="1.4"/><ellipse cy="8" rx="18" ry="14" fill="#c8d88a"/>` : `<ellipse cy="6" rx="26" ry="16" fill="${TOAD}" stroke="${DTOAD}" stroke-width="1.4"/>` + rep(4, i => `<rect x="${-14 + i * 7}" y="8" width="6" height="8" rx="1" fill="${GLOOM}" stroke="#4a4a6a" stroke-width=".6"/>`)) +
  `<circle cx="-10" cy="${puffed ? -20 : -8}" r="6" fill="${TOAD}"/><circle cx="10" cy="${puffed ? -20 : -8}" r="6" fill="${TOAD}"/><circle cx="-10" cy="${puffed ? -20 : -8}" r="3" fill="#ffe85a"/><circle cx="10" cy="${puffed ? -20 : -8}" r="3" fill="#ffe85a"/>` +
  `<rect x="-11" y="${puffed ? -21.6 : -9.6}" width="2" height="3.2" fill="${INK}"/><rect x="9" y="${puffed ? -21.6 : -9.6}" width="2" height="3.2" fill="${INK}"/>` +
  `<path d="M-12 ${puffed ? -6 : 2}q12 ${puffed ? -4 : 4} 24 0" stroke="${DTOAD}" stroke-width="1.4" fill="none"/><path d="M-6 ${puffed ? -26 : -14}l3-6 3 4 3-4 3 6z" fill="${GOLD}"/></g>`;

const A = {
  chest: s => sky() + isle(80, 92, 60) + (s.f.chest ? `<path d="M52 84l6-22h44l6 22z" fill="#8a5a2a" opacity=".6"/>` + rep(5, i => `<path d="M${50 + i * 14} 70l${(i - 2) * 3}-${6 + i}" stroke="#8a5a2a" stroke-width="2"/>`) :
    `<rect x="52" y="56" width="56" height="30" rx="3" fill="#a86a2a" stroke="#6a3a1a" stroke-width="1.6"/><path d="M52 64h56" stroke="#6a3a1a" stroke-width="1.6"/><rect x="74" y="60" width="12" height="10" rx="2" fill="#c8c8d8" stroke="#6a6a7a"/>` +
    rep(3, i => `<path d="M${60 + i * 18} 56v30" stroke="#c8c8d8" stroke-width="2"/>`)) +
    (s.f.chest ? '' : `<text x="80" y="48" font-size="6" text-anchor="middle" fill="${INK}" ${D}>iron bands, no keyhole</text>`),
  bramble: s => sky() + isle(80, 92, 64) + (s.f.burned ? rep(8, i => `<path d="M${30 + i * 13} 88l3-6 3 6" stroke="#5a4a4a" stroke-width="1.4" fill="none"/>`) + gem(70, 82, RED, 1.2) + gem(90, 80, RED, 1.2) + `<path d="M120 88h24l-4-6h-16z" fill="${DROCK}"/>` :
    rep(14, i => `<circle cx="${24 + (i % 7) * 18}" cy="${74 - Math.floor(i / 7) * 14}" r="12" fill="#4a7a2a" stroke="#2a4a1a"/>`) + rep(20, i => `<path d="M${22 + (i * 13) % 120} ${56 + (i * 7) % 30}l3-4" stroke="#2a4a1a" stroke-width="1.2"/>`)) +
    `<text x="80" y="104" font-size="5.6" text-anchor="middle" fill="${INK}" ${S} font-style="italic">${s.f.burned ? 'a ledge, out over the clouds' : 'dry, prickly and in the way'}</text>`,
  ledge: s => sky() + isle(36, 70, 30) + isle(130, 44, 20, '#d86ad8') + rep(4, i => `<ellipse cx="${118 + i * 8}" cy="${36 - (i % 2) * 4}" rx="4" ry="6" fill="${['#ff8ad8', '#ffe85a', '#4ad8c8', '#ff9a4a'][i]}"/>`) +
    `<path d="M60 64q30-30 60-20" stroke="#fff" stroke-width="1.2" stroke-dasharray="4 3" fill="none"/>` + (s.f.burned ? '' : rep(6, i => `<circle cx="${14 + i * 9}" cy="60" r="6" fill="#4a7a2a"/>`)) +
    `<text x="80" y="104" font-size="5.6" text-anchor="middle" fill="${INK}" ${S} font-style="italic">Mushroom Isle, a long glide away</text>`,
  statue: s => sky(!s.done) + isle(80, 96, 50) + `<rect x="60" y="80" width="40" height="12" fill="${ROCK}"/>` +
    `<g opacity=".9">${zipp(80, 54, 2.4)}</g><path d="M40 20h80v64H40z" fill="#c8e8ff" opacity=".45" stroke="#fff" stroke-width="1.4"/>` + rep(5, i => `<path d="M${46 + i * 16} 24l6 14" stroke="#fff" stroke-width=".8" opacity=".8"/>`) +
    `<text x="80" y="106" font-size="5.6" text-anchor="middle" fill="${INK}" ${D}>GRAN EMBERLY</text>`,
  flame: () => `<rect width="160" height="110" fill="#ffe8c8"/>` + zipp(56, 60, 2.2, 'flame') + `<text x="80" y="104" font-size="7" text-anchor="middle" fill="${DZIP}" ${D}>FLAME</text>`,
  charge: () => `<rect width="160" height="110" fill="#e8f0ff"/>` + zipp(84, 60, 2.2, 'charge') + `<text x="80" y="104" font-size="7" text-anchor="middle" fill="${BLUE}" ${D}>CHARGE</text>`,
  glide: () => sky() + zipp(80, 50, 2.2) + `<path d="M40 70q40 14 80 0" stroke="#fff" stroke-width="1.2" stroke-dasharray="3 3" fill="none"/><text x="80" y="104" font-size="7" text-anchor="middle" fill="#2a6aaa" ${D}>GLIDE</text>`,
  sloweCard: () => `<rect width="160" height="110" fill="#e8f8d8"/>` + slowe(80, 60, 4) + `<text x="80" y="104" font-size="6" text-anchor="middle" fill="${INK}" ${S} font-style="italic">professor of everything, eventually</text>`,
  pouch: s => `<rect width="160" height="110" fill="${PAPER}"/><path d="M50 40q30-16 60 0l6 44q-36 14-72 0z" fill="#a85a8a" stroke="#6a2a5a" stroke-width="1.6"/><path d="M58 38q22 6 44 0" stroke="${GOLD}" stroke-width="2" fill="none"/>` +
    gem(66, 30, RED, 1.4) + gem(80, 26, BLUE, 1.4) + gem(94, 30, GOLD, 1.4) +
    `<text x="80" y="70" font-size="16" text-anchor="middle" fill="#fff" ${D}>${+s.f.gems || 0}</text>` +
    lines(['red 1   blue 3   gold 10'], 80, 104, 0, 6, INK, 'text-anchor="middle"'),
  grub: s => sky() + isle(80, 92, 64, '#d86ad8') + (s.f.grub ? rep(10, i => gem(40 + i * 8, 84 - (i % 2) * 3, i % 3 ? BLUE : RED)) + `<text x="80" y="40" font-size="6" text-anchor="middle" fill="${INK}" ${S} font-style="italic">bonk. he’ll be fine.</text>` :
    `<ellipse cx="80" cy="70" rx="34" ry="18" fill="#c8a85a"/>` + rep(4, i => `<path d="M${54 + i * 14} 54q6-6 12 0v32h-12z" fill="${GLOOM}" stroke="#4a4a6a"/>`) +
    `<circle cx="112" cy="64" r="10" fill="#c8a85a"/><rect x="104" y="54" width="16" height="8" rx="3" fill="${GLOOM}"/><circle cx="116" cy="64" r="2" fill="${INK}"/><path d="M110 70q4 2 8 0" stroke="${INK}" fill="none"/>`) +
    (s.f.grub ? '' : `<text x="80" y="104" font-size="5.6" text-anchor="middle" fill="${INK}" ${S} font-style="italic">wearing a lot of armour for a grub</text>`),
  pads: s => `<rect width="160" height="110" fill="#ffe8f8"/><rect y="90" width="160" height="20" fill="#d86ad8"/>` +
    [['#ff8ad8', 34, 'pink'], ['#ffe85a', 54, 'yellow'], ['#4ad8c8', 20, 'teal'], ['#ff9a4a', 44, 'orange']].map(([c, h, n], i) => {
      const x = 24 + i * 38;
      return `<rect x="${x - 3}" y="${90 - h}" width="6" height="${h}" fill="#f4e4c8"/><ellipse cx="${x}" cy="${90 - h}" rx="14" ry="7" fill="${c}"/>` + rep(3, j => `<circle cx="${x - 7 + j * 7}" cy="${90 - h - 2}" r="1.4" fill="#fff"/>`) + `<text x="${x}" y="102" font-size="5.6" text-anchor="middle" fill="#fff" ${D}>${n}</text>`;
    }).join('') + (s.f.pads ? '' : `<path d="M120 10h34v14h-34z" fill="${ROCK}"/><rect x="128" y="4" width="18" height="8" fill="${GOLD}"/>`) +
    `<text x="10" y="14" font-size="5.6" fill="${INK}" ${S} font-style="italic">the vault is up there</text>`,
  sign: () => `<rect width="160" height="110" fill="#ffe8f8"/><path d="M78 40v64" stroke="#8a5a2a" stroke-width="5"/><rect x="24" y="12" width="112" height="44" rx="4" fill="#c8945a" stroke="#8a5a2a" stroke-width="1.6"/>` +
    lines(['BOUNCE SAFELY!', 'Start low, and always go', 'higher. Never bounce down!'], 80, 26, 10, 6.4, INK, 'text-anchor="middle"'),
  door: s => sky() + isle(80, 100, 60, '#d86ad8') + `<path d="M44 96V40q0-28 36-28t36 28v56z" fill="${ROCK}" stroke="${DROCK}" stroke-width="2"/>` +
    (s.f.door ? `<path d="M56 96V44q0-20 24-20t24 20v52z" fill="#3a2a5a"/>` + rep(6, i => `<circle cx="${62 + (i * 7) % 36}" cy="${40 + (i * 11) % 50}" r="1" fill="#fff"/>`) :
      `<path d="M56 96V44q0-20 24-20t24 20v52z" fill="${GOLD}" stroke="#c89a1a" stroke-width="1.4"/>` + gem(80, 50, BLUE, 3) + `<text x="80" y="80" font-size="12" text-anchor="middle" fill="${DZIP}" ${D}>${NEED}</text>`),
  tower: s => `<rect width="160" height="110" fill="${s.done ? SKY : '#4a4a6a'}"/>` + (s.done ? '' : rep(6, i => `<path d="M${i * 30} ${10 + (i % 2) * 6}q10-6 20 0" stroke="#6a6a8a" stroke-width="4" fill="none"/>`)) +
    `<path d="M20 110V60h120v50z" fill="${GLOOM}" stroke="#3a3a5a" stroke-width="1.6"/>` + rep(6, i => `<rect x="${20 + i * 22}" y="52" width="12" height="10" fill="${GLOOM}" stroke="#3a3a5a"/>`) +
    toad(80, s.f.puffed && !s.f.beaten ? 50 : 82, 1.2, s.f.puffed && !s.f.beaten) + (s.f.beaten ? `<text x="80" y="40" font-size="8" text-anchor="middle" fill="${GOLD}" ${D}>BONK!</text>` : '') +
    (s.f.above && !s.f.beaten ? zipp(80, 14, .8) : ''),
  plan: () => `<rect width="160" height="110" fill="${PAPER}"/><text x="80" y="14" font-size="7" text-anchor="middle" fill="${DTOAD}" ${D}>MY GENIUS PLAN</text>` +
    lines(['Belly armour: charge-proof. HA!', 'When I get cross (fire! rude!),', 'I puff up and float. Unbeatable.', 'Only weak spot: top of my head.', 'Nobody small can get above me.'], 14, 28, 11, 6, DTOAD, 'font-style="italic"') +
    `<text x="140" y="102" font-size="6" fill="${DTOAD}" ${D}>G.T.</text>`,
  sunstone: () => `<rect width="160" height="110" fill="#fff8d8"/><circle cx="80" cy="54" r="40" fill="${GOLD}" opacity=".25"/><path d="M80 24l14 18-14 32-14-32z" fill="${GOLD}" stroke="#c89a1a" stroke-width="1.4"/><path d="M66 42h28" stroke="#c89a1a"/>`,
  lamp: s => `<rect width="160" height="110" fill="${s.done ? SKY : '#4a4a6a'}"/><path d="M70 110V50h20v60z" fill="${GLOOM}"/><path d="M60 50h40l-6-14H66z" fill="${ROCK}"/><circle cx="80" cy="28" r="12" fill="${s.done ? GOLD : '#2a2a3a'}" stroke="#c89a1a" stroke-width="2"/>` +
    (s.done ? rep(8, i => `<path d="M${80 + Math.cos(i * Math.PI / 4) * 16} ${28 + Math.sin(i * Math.PI / 4) * 16}l${Math.cos(i * Math.PI / 4) * 8} ${Math.sin(i * Math.PI / 4) * 8}" stroke="${GOLD}" stroke-width="2"/>`) : ''),
  cover: () => sky() + isle(40, 80, 28) + isle(124, 56, 22, '#d86ad8') + isle(96, 96, 12) + gem(30, 70, RED, 1.4) + gem(46, 70, BLUE, 1.4) + gem(124, 46, GOLD, 1.6) + zipp(82, 40, 1.4) + slowe(94, 23, .5),
  home: () => sky() + isle(80, 96, 70) + rep(6, i => `<circle cx="${22 + i * 22}" cy="${82 - (i % 2) * 4}" r="5" fill="${['#ff8ad8', '#ffe85a', '#4ad8c8', '#ff9a4a', RED, BLUE][i]}"/>`) +
    `<circle cx="130" cy="24" r="12" fill="${GOLD}"/>` + zipp(64, 66, 1.4) + slowe(76, 49, .45) + zipp(108, 62, 1.8) + rep(6, i => gem(20 + i * 24, 100, [RED, BLUE, GOLD][i % 3]))
};

const add = (g, n, what) => { g.f.gems = (+g.f.gems || 0) + n; g.sfx('shimmer'); return `${what} Gems: ${g.f.gems}.`; };
const nudge = f => !f.chest ? 'Slowe: “That chest has iron bands and no keyhole. Fire won’t help. Something more... headfirst?”' :
  !f.burned ? 'Slowe: “Those brambles are very dry. You are a dragon. I’m just saying.”' :
  !f.glided ? 'Slowe: “Mushroom Isle is too far to jump. Use that ledge and Glide.”' :
  !f.grub ? 'Slowe: “That grub’s armour will laugh at fire. But it’s standing very near the edge…”' :
  !f.pads ? 'Slowe: “Read the sign, then bounce. Smallest to tallest, I’d think.”' :
  (+f.gems || 0) < NEED ? 'Slowe: “The door wants forty gems. Have we missed some?”' :
  !f.door ? 'Slowe: “Forty gems! Pay the door.”' :
  !f.puffed ? 'Slowe: “Read his plan. He’s armoured below and only weak on top. First, make him cross.”' :
  !f.above ? 'Slowe: “He’s floating! Get above him.”' :
  !f.beaten ? 'Slowe: “Now, from above: headfirst!”' :
  'Slowe: “The Sunstone goes back in the lamp.”';
const nm = c => /^(Professor|Gran)/.test(c.t) ? c.t : 'the ' + c.t.replace(/^The /, '').replace(/^./, x => x.toLowerCase());

/* ---------- story-only sounds ---------- */
SFX.fwoosh = () => { noise(0, .6, .22, 900, .5, 'bandpass', 2400); tone(200, 0, .4, 'sawtooth', .015, 120); };
SFX.bonk = () => { tone(180, 0, .15, 'square', .05, 90); noise(0, .1, .15, 600, 1); };
SFX.swoop = () => tone(500, 0, .7, 'sine', .04, 1200);
SFX.boing = () => tone(220, 0, .35, 'sine', .06, 660);
SFX.croak = () => [140, 110].forEach((f, i) => tone(f, i * .18, .22, 'sawtooth', .04, f * .8));
SFX.coin = () => [1320, 1760].forEach((f, i) => tone(f, i * .06, .2, 'square', .02));

CardEscape.run({
  id: 'sky-gardens',
  title: 'Zipp and the Sky Gardens',
  tagline: 'A little-dragon adventure played with cards',
  logo: '<svg viewBox="0 0 64 56" aria-hidden="true"><ellipse cx="30" cy="32" rx="14" ry="12" fill="#f06a2a"/><circle cx="42" cy="20" r="10" fill="#f06a2a"/><path d="M38 10l-3-8 7 5z" fill="#ffe85a"/><circle cx="44" cy="18" r="3" fill="#fff"/><circle cx="45" cy="18" r="1.6" fill="#2a8a4a"/><path d="M26 24q-10-16-20-6q8 0 10 8z" fill="#ffb84a"/></svg>',
  mistakeWord: 'bonks',
  mistakeNoun: 'bumped',
  ratingName: 'gems',
  kinds: { move: 'Move', pal: 'Companion' },
  par: { mistakes: 3, hints: 4, minutes: 20 },
  noEffect: (a, b) => b.t === 'Professor Slowe' ? 'Professor Slowe retreats into his shell until you stop that.' : `You try ${nm(a)} with ${nm(b)}. Nothing happens, except that a butterfly lands on your nose.`,

  ambienceVolume: 1.3,
  ambience: s => s.done ? [
    { id: 'breeze', type: 'noise', color: 'pink', filter: 'bandpass', freq: 900, gain: .025, swell: { rate: .1, depth: .5 } },
    { id: 'tune', type: 'events', every: [1.2, 2], play: tone => { const n = [523, 587, 659, 784, 880]; tone(n[Math.floor(Math.random() * 5)], 0, .4, 'triangle', .012); } }
  ] : [
    { id: 'wind', type: 'noise', color: 'pink', filter: 'bandpass', freq: s.sc === 'C' ? 400 : 800, gain: .03, swell: { rate: .08, depth: .5 } },
    s.sc !== 'C' && { id: 'birds', type: 'events', every: [2, 4], play: tone => { const f = 1800 + Math.random() * 800; [0, .09].forEach((t, i) => tone(f + i * 300, t, .08, 'sine', .008)); } },
    s.sc !== 'C' && { id: 'plink', type: 'events', every: [3, 6], play: tone => [0, .15, .3].forEach((t, i) => tone([523, 659, 784][i], t, .3, 'triangle', .006)) },
    s.sc === 'C' && { id: 'grumble', type: 'drone', notes: [73, 110], wave: 'triangle', gain: .01, swell: { rate: .06, depth: .5 } },
    s.sc === 'C' && { id: 'croaks', type: 'events', every: [4, 8], play: tone => tone(120, 0, .3, 'sawtooth', .008, 90) }
  ],

  start: { scene: 'A', dealt: [2, 3, 4, 5, 6, 7, 8, 9, 10], hand: [6, 7, 8, 9, 10], say: 'Dragonhome Meadow, and something is wrong. The grass is going grey. Gran Emberly is frozen in crystal on her plinth. And the Sunstone, which keeps the sky gardens warm, is gone. Professor Slowe, on your head, clears his throat: “The Gloom Toad. Obviously.”' },

  scenes: {
    A: { name: 'Dragonhome Meadow', cards: [2, 3, 4, 5], desc: 'Home: an old treasure chest, a bramble patch, the ledge at the edge of the meadow and Gran Emberly, frozen.' },
    B: { name: 'Mushroom Isle', cards: [11, 12, 13, 14], desc: 'A pink, bouncy island: an armoured grub, giant bounce-mushrooms, a sign and the gem door to the Toad’s tower.', open: s => s.f.glided,
      chapter: { kicker: 'Part two', title: 'Mushroom Isle', text: 'You run, you jump, you spread your wings, and the wind takes you. Down below, clouds. Ahead, an island of giant mushrooms in every colour, and a big gold door with a number on it. Slowe, holding on to your horn: “I hate this. I hate this. Wonderful view.”', art: A.pads } },
    C: { name: 'Gloom Tower', cards: [15, 16, 17], desc: 'The top of the Gloom Tower: the Toad himself, his plan, and the empty sun lamp.', open: s => s.f.door,
      chapter: { kicker: 'Part three', title: 'Gloom Tower', text: 'Up the stairs, round and round, into the grey. At the top, sitting on the Sunstone like an egg, is the Gloom Toad: big, green, wearing a crown and a lot of armour. “A dragon?” he croaks. “A tiny one? HA!”', art: s => A.tower(s) } }
  },

  cards: {
    2: { k: 'loc', t: 'Treasure chest', art: A.chest, d: s => s.f.chest ? 'The chest, in bits.' : 'An old treasure chest, bound in iron. There is no keyhole at all.', chip: s => s.f.chest && ['ok', 'Opened'] },
    3: { k: 'loc', t: 'Bramble patch', art: A.bramble, d: s => s.f.burned ? 'Where the brambles were: ash, two red gems, and the ledge beyond.' : 'Dry brambles, thick and spiky, blocking the way to the ledge.', chip: s => s.f.burned && ['ok', 'Cleared'] },
    4: { k: 'loc', t: 'The ledge', art: A.ledge, d: s => s.f.burned ? 'The edge of the meadow. Far off, Mushroom Isle. Too far to jump.' : 'The edge of the meadow, behind the brambles.' },
    5: { k: 'loc', t: 'Gran Emberly', art: A.statue, d: 'Gran Emberly, the oldest dragon in Dragonhome, frozen in crystal. She will thaw when the Sunstone shines again.' },
    6: { k: 'move', t: 'Flame', art: A.flame, d: 'Breathe fire. Burns things that burn. Annoys things that don’t.' },
    7: { k: 'move', t: 'Charge', art: A.charge, d: 'Run at it, horns first. Good for things that break, and things that are standing near an edge.' },
    8: { k: 'move', t: 'Glide', art: A.glide, d: 'Spread your wings and float. You can’t fly yet, but you can glide down from somewhere high, a long, long way.' },
    9: { k: 'pal', t: 'Professor Slowe', art: A.sloweCard, d: 'Professor Slowe, a snail who knows everything, eventually. He rides on your head.' },
    10: { k: 'clue', t: 'Gem pouch', art: A.pouch, d: s => `Your gem pouch: ${+s.f.gems || 0} gems. Red gems are worth 1, blue 3, gold 10.` },
    11: { k: 'loc', t: 'Armoured grub', art: A.grub, d: s => s.f.grub ? 'Where the grub was. It is bouncing gently down through the clouds, quite safe, and very cross.' : 'A big grub in big armour, guarding the bounce-mushrooms, right at the island’s edge.', chip: s => s.f.grub && ['ok', 'Bonked'] },
    12: { k: 'loc', t: 'Bounce mushrooms', art: A.pads, d: s => s.f.pads ? 'The mushrooms, still wobbling.' : 'Four giant mushrooms, each a different height, leading up to a gem vault on a high ledge.', chip: s => s.f.pads && ['ok', 'Climbed'] },
    13: { k: 'clue', t: 'Signpost', art: A.sign, d: 'A sign at the foot of the mushrooms.' },
    14: { k: 'loc', t: 'Gem door', art: A.door, d: s => s.f.door ? 'The gem door, open, with stairs up to the Gloom Tower.' : `A big gold door with a gem on it and a number: ${NEED}. Gem doors open for anyone who can pay.`, chip: s => s.f.door && ['ok', 'Open'] },
    15: { k: 'loc', t: 'Gloom Toad', art: A.tower, d: s => s.f.beaten ? 'The Gloom Toad, flat on his back, seeing stars.' : s.f.above ? 'The Gloom Toad, puffed up and floating, and you, just above his head.' : s.f.puffed ? 'The Gloom Toad, puffed up like a balloon and floating, furious.' : 'The Gloom Toad, sitting on the Sunstone. His belly is covered in armour plates.', chip: s => s.f.beaten && ['ok', 'Bonked'] },
    16: { k: 'clue', t: 'Toad’s plan', art: A.plan, d: 'A piece of paper the Toad has left lying around. Careless.' },
    17: { k: 'loc', t: 'Sun lamp', art: A.lamp, d: s => s.done ? 'The sun lamp, blazing.' : 'A great lamp on top of the tower, empty. The Sunstone belongs in it.' },
    18: { k: 'item', t: 'Sunstone', art: A.sunstone, d: 'The Sunstone, warm as a cup of cocoa.' }
  },

  panels: {
    5: s => !s.done && { type: 'button', label: 'Talk to Gran', run: g => { g.sfx('shimmer'); g.say('Through the crystal, very faintly, Gran Emberly winks at you. Slowe: “She believes in you. I, personally, am reserving judgement.”'); } },
    9: s => !s.done && { type: 'button', label: 'Ask Slowe', run: g => { g.sfx('click'); g.say(nudge(g.f)); } },
    12: s => !s.f.pads && (!s.f.grub ? { type: 'button', label: 'Bounce', run: g => { g.sfx('croak'); g.say('The grub shuffles in front of the mushrooms and lowers its helmet at you. No bouncing today.'); } } :
      { type: 'sequence', prompt: 'Bounce up the mushrooms to the vault.', options: [{ id: 'pink', label: 'Bounce on pink', sfx: 'boing' }, { id: 'yellow', label: 'Bounce on yellow', sfx: 'boing' }, { id: 'teal', label: 'Bounce on teal', sfx: 'boing' }, { id: 'orange', label: 'Bounce on orange', sfx: 'boing' }],
        answer: ['teal', 'pink', 'orange', 'yellow'], fail: 'Boing, boing... bonk. You bounce down instead of up, and land in a heap at the bottom.',
        ok: g => { g.f.pads = 1; g.say(add(g, 15, 'Boing, boing, boing, BOING, and you land on the high ledge, by the vault. Inside: one gold gem, one blue and two red.')); } }),
    14: s => !s.f.door && { type: 'button', label: 'Pay the door', run: g => {
      const n = +g.f.gems || 0;
      if (n < NEED) { g.sfx('nope'); return g.say(`The door counts your gems with a little gold eye. “${n}? I need ${NEED}. Come back with ${NEED - n} more.”`); }
      g.sfx('door'); g.f.door = 1; g.scene('C'); } },
    15: s => !s.f.beaten && { type: 'button', label: 'Shout at him', run: g => { g.sfx('croak'); g.say('“Go home, little lizard!” croaks the Toad. “The Sunstone is MINE. It keeps my bottom warm.”'); } },
    17: s => !s.done && { type: 'button', label: 'Look at the lamp', run: g => { g.sfx('nope'); g.say(g.f.beaten ? 'Empty. The Sunstone is in your claws now. Put it in.' : 'Empty. The Sunstone is under the Toad.'); } }
  },

  uses: {
    '7>2': g => { if (g.f.chest) return g.say('It is already in bits.'); g.sfx('bonk'); g.f.chest = 1; g.say(add(g, 10, 'You charge. BONK. The iron bands ping off, the lid flies open, and out rolls a gold gem.')); },
    '6>2': g => g.miss('You breathe fire on the chest. The iron gets hot. Your tail gets hot. The chest stays shut.'),
    '6>3': g => { if (g.f.burned) return g.say('Nothing left to burn.'); g.sfx('fwoosh'); g.f.burned = 1; g.say(add(g, 2, 'FWOOSH. The brambles go up like paper, and in the ash: two red gems, and a clear path to the ledge.')); },
    '7>3': g => g.miss('You charge into the brambles. They are very prickly. You come out backwards, saying “ow” a lot.'),
    '8>4': g => { if (!g.f.burned) { g.sfx('nope'); return g.say('The brambles are in the way. You can’t get a run-up.'); } g.sfx('swoop'); g.f.glided = 1; g.scene('B'); g.deal([11, 12, 13, 14], false); },
    '6>11': g => g.miss('Your fire bounces off the grub’s armour. It doesn’t even notice. Its helmet is slightly toasted.'),
    '7>11': g => { if (g.f.grub) return g.say('The grub is long gone.'); g.sfx('bonk'); g.f.grub = 1; g.say(add(g, 13, 'You charge. BONK. The grub tips backwards off the edge, and bounces away gently down into the clouds, shedding gems as it goes: one red, four blue.')); },
    '8>12': g => g.say('Mushrooms are for bouncing on, not gliding to. Tap them.'),
    '6>14': g => g.miss('The door gets warm, and very offended. “PAY, please.”'),
    '7>14': g => g.miss('BONK. The door doesn’t move. You see stars.'),
    '7>15': g => {
      if (g.f.beaten) return g.say('He’s had enough.');
      if (!g.f.above) return g.miss(g.f.puffed ? 'You charge, but he floats up out of reach and you run right under him. “Missed me!”' : 'BONK, straight into his belly armour. You bounce off. “HA!”');
      g.sfx('bonk'); g.f.beaten = 1; g.deal([18]); g.say('Headfirst, straight down, BONK, right on top of his crown. The Toad goes pop, shrinks, and drops flat on his back. The Sunstone rolls right into your claws.'); },
    '6>15': g => { if (g.f.puffed) return g.say('He’s about as cross as a toad can get.'); g.sfx('fwoosh'); g.f.puffed = 1; g.say('You breathe fire on his toes. “RUDE!” he bellows. He puffs up, bigger and rounder, and floats up off the Sunstone, bobbing near the ceiling.'); },
    '8>15': g => { if (!g.f.puffed) return g.miss('You glide at him from the stairs and land in front of his nose. He laughs so hard he nearly falls off the Sunstone.'); if (g.f.above) return g.say('You’re already above him.'); g.sfx('swoop'); g.f.above = 1; g.say('You run up the stair rail and glide out over his head. He spins round, looking for you. You are right above him.'); },
    '18>17': g => { g.win(); },
    '16>15': g => g.say('“Hey! That’s private!”')
  },

  hints: {
    2: ['Iron won’t burn. Use Charge on the chest.'],
    3: ['Use Flame on the brambles.'],
    4: ['Burn the brambles, then use Glide on the ledge.'],
    11: ['Its armour stops fire, but it is standing near the edge. Use Charge.'],
    12: ['The sign says: start low, always go higher.', 'Shortest to tallest: teal, pink, orange, yellow.'],
    14: ['You need forty gems: the chest, the brambles, the grub and the mushroom vault.'],
    15: ['Read his plan. Make him cross, get above him, then hit him from above.', 'Flame, then Glide, then Charge.'],
    17: ['Put the Sunstone in the lamp.']
  },
  solved: { 2: s => s.f.chest, 3: s => s.f.burned, 4: s => s.f.glided, 11: s => s.f.grub, 12: s => s.f.pads, 14: s => s.f.door, 15: s => s.f.beaten, 17: s => s.done },

  intro: {
    art: A.cover,
    title: 'Zipp and the Sky Gardens',
    text: 'The sky gardens float over the clouds, warm and green, as long as the Sunstone shines. Last night the Gloom Toad stole it. Now the gardens are going grey, the big dragons are frozen in crystal, and the only dragon left is you: Zipp, the smallest in Dragonhome, with three moves, one snail, and absolutely no plan.',
    how: [
      ['M3 5h9v14H3zM12 9l6-3 3 12-6 3z', 'Tap a card to look closer. Your moves, Flame, Charge and Glide, are cards in your hand.'],
      ['M4 12h12M12 6l6 6-6 6', 'Drag a move onto something to do it. Collect gems to open gem doors. Professor Slowe has advice.'],
      ['M12 3a5 5 0 0 1 5 5c0 4-5 5-5 9 0-4-5-5-5-9a5 5 0 0 1 5-5z', 'Wrong moves count as bonks. Each hint adds one to your count.']
    ],
    button: 'Off we go'
  },
  end: {
    no: 19, title: 'Sunshine', art: A.home,
    text: 'The Sunstone clicks into the lamp, and the sky turns blue from the tower outward, like paint spilling. The grey runs out of the gardens. Down in Dragonhome, the crystal cracks, and Gran Emberly steps out, stretches, and says, “Took you long enough, small one.” Then she gives you the biggest hug a dragon has ever given. Slowe pretends not to cry.'
  }
});
