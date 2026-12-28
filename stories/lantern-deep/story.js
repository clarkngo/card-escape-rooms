/*
  The Lantern Deep: a deep-sea exploration story for the Card Escape engine.
  You pilot the Minnow, a two-seat submarine, down a trench nobody has mapped, looking for Station Lumen, a research base lost thirty years ago.
  Its last message said they had found something alive and enormous, and that it glowed. Otto, an octopus with opinions, comes along.
  Everything here is original.
*/
const { rep } = CardEscape.h;
const { tone, noise, SFX } = CardEscape.audio;

const SEA1 = '#1a6a8a', SEA2 = '#0e3a5a', SEA3 = '#06182e', ABYSS = '#02060e', SAND = '#c8b88a', DSAND = '#8a7a5a', KELP = '#4a8a3a', DKELP = '#2a5a2a';
const SUB = '#f0b030', DSUB = '#a87010', HULL = '#c8d0d8', DHULL = '#6a747e', INK = '#10202e', PAPER = '#f0ead8', OTTO = '#e8704a', DOTTO = '#a8442a';
const BLUE = '#4ac0ff', AMBER = '#ffb030', VIOLET = '#b87aff', GREEN = '#6aff8a';
const D = 'font-family="Chakra Petch, Arial, sans-serif"';
const S = 'font-family="Nunito Sans, Arial, sans-serif"';

/* ---------- drawing helpers ---------- */
const lines = (rows, x, y0, dy, size, fill = INK, extra = '') => rows.map((t, i) => `<text x="${x}" y="${y0 + i * dy}" font-size="${size}" fill="${fill}" ${S} ${extra}>${t}</text>`).join('');
/* bands of colour, darker with depth (no gradient ids, so many cards can share it) */
const sea = (a, b) => `<rect width="160" height="110" fill="${b}"/><rect width="160" height="70" fill="${a}" opacity=".55"/><rect width="160" height="36" fill="${a}"/>`;
const bubbles = (n, x0 = 0) => rep(n, i => `<circle cx="${x0 + (i * 29) % 150 + 5}" cy="${(i * 17) % 90 + 8}" r="${.8 + (i % 3) * .6}" fill="none" stroke="#fff" stroke-width=".5" opacity=".5"/>`);
const snow = n => rep(n, i => `<circle cx="${(i * 41) % 160}" cy="${(i * 13) % 110}" r=".6" fill="#cfe" opacity="${.2 + (i % 4) * .1}"/>`);
/* the Minnow: a round yellow sub with a big window */
const minnow = (x, y, k = 1, lights = true) => `<g transform="translate(${x} ${y}) scale(${k})">` + (lights ? `<path d="M22-2L70-22V18z" fill="#fff8d0" opacity=".18"/>` : '') +
  `<ellipse rx="24" ry="15" fill="${SUB}" stroke="${DSUB}" stroke-width="1.4"/><circle cx="8" cy="-2" r="8" fill="#9ad8f0" stroke="${DSUB}" stroke-width="1.6"/><circle cx="6" cy="-4" r="2.4" fill="#fff" opacity=".7"/>` +
  `<path d="M-24-2l-8-6v16z" fill="${DSUB}"/><rect x="-8" y="-20" width="10" height="6" rx="1" fill="${DSUB}"/><path d="M18 8l10 6" stroke="${DHULL}" stroke-width="2"/><circle cx="29" cy="15" r="2" fill="${DHULL}"/>` +
  (lights ? `<circle cx="22" cy="-2" r="2.4" fill="#fff8d0"/>` : `<circle cx="22" cy="-2" r="2.4" fill="${DHULL}"/>`) + `</g>`;
const otto = (x, y, k = 1, c = OTTO) => `<g transform="translate(${x} ${y}) scale(${k})"><ellipse cy="-6" rx="10" ry="11" fill="${c}"/>` + rep(6, i => `<path d="M${-8 + i * 3.2} 2q${(i - 2.5) * 3} 10 ${(i - 2.5) * 5} 12" stroke="${c}" stroke-width="3" fill="none" stroke-linecap="round"/>`) +
  `<circle cx="-4" cy="-6" r="3" fill="#fff"/><circle cx="4" cy="-6" r="3" fill="#fff"/><rect x="-5.4" y="-7" width="3" height="1.6" fill="${INK}"/><rect x="2.6" y="-7" width="3" height="1.6" fill="${INK}"/>` + rep(4, i => `<circle cx="${-5 + i * 3.4}" cy="${-13 + (i % 2) * 3}" r=".9" fill="${DOTTO}"/>`) + `</g>`;
const fish = (x, y, c, k = 1, lit = true) => `<g transform="translate(${x} ${y}) scale(${k})"><path d="M-5 0q5-4 10 0q-5 4-10 0zM-5 0l-3-3v6z" fill="${lit ? INK : '#5a6a7a'}"/>` + (lit ? `<circle cx="2" cy="1" r="1.4" fill="${c}"/><circle cx="2" cy="1" r="3" fill="${c}" opacity=".3"/>` : '') + `</g>`;
const chimney = (x, y, h) => `<path d="M${x - 4} ${y}l2-${h}h4l2 ${h}z" fill="#2a2a2a"/><path d="M${x} ${y - h}q-4-8 0-14q4-8 0-14" stroke="#4a4a4a" stroke-width="5" fill="none" opacity=".6"/>`;
const SHOAL = [BLUE, AMBER, VIOLET];

const A = {
  minnow: s => (s.sc === 'C' ? sea(SEA3, ABYSS) + snow(30) : s.sc === 'B' ? sea(SEA2, SEA3) + snow(16) : sea(SEA1, SEA2) + bubbles(8)) +
    (s.sc === 'A' ? `<path d="M0 98q40-8 80 0t80 0v12H0z" fill="${SAND}"/>` : '') + minnow(76, 54, 2, !s.f.dark) +
    (s.f.ballast ? `<path d="M64 84v10M88 84v10" stroke="${DHULL}" stroke-width="1.4"/><rect x="58" y="94" width="36" height="6" rx="2" fill="${DHULL}"/>` : '') +
    (s.f.lamp ? `<rect x="112" y="40" width="8" height="8" rx="1" fill="${BLUE}"/><rect x="120" y="40" width="8" height="8" rx="1" fill="${AMBER}"/><rect x="112" y="48" width="8" height="8" rx="1" fill="${VIOLET}"/><rect x="120" y="48" width="8" height="8" rx="1" fill="${GREEN}"/>` : '') +
    `<text x="76" y="20" font-size="6" text-anchor="middle" fill="${PAPER}" ${D}>DEPTH ${s.sc === 'C' ? '3140' : s.sc === 'B' ? '0600' : '0040'} M</text>`,
  wreck: s => sea(SEA1, SEA2) + bubbles(6) + `<path d="M0 98q40-8 80 0t80 0v12H0z" fill="${SAND}"/>` +
    `<path d="M20 96l14-36h92l10 36z" fill="#6a4a3a" stroke="#3a2a1a" stroke-width="1.4" transform="rotate(8 80 80)"/><path d="M70 60V24" stroke="#3a2a1a" stroke-width="3" transform="rotate(8 80 80)"/>` +
    rep(4, i => `<circle cx="${50 + i * 18}" cy="76" r="4" fill="${INK}" transform="rotate(8 80 80)"/>`) + rep(6, i => `<path d="M${30 + i * 18} 96q-4-10 0-20" stroke="${KELP}" stroke-width="1.6" fill="none"/>`) +
    (s.f.salvaged ? '' : `<path d="M100 84l6 10M106 84l6 10M112 84l6 10" stroke="${DHULL}" stroke-width="2"/>`) +
    `<text x="80" y="106" font-size="5.4" text-anchor="middle" fill="${INK}" ${D}>THE PERSEVERANCE</text>`,
  kelp: s => sea(SEA1, SEA2) + `<path d="M0 98q40-8 80 0t80 0v12H0z" fill="${SAND}"/>` + rep(9, i => `<path d="M${10 + i * 18} 100q${i % 2 ? 10 : -10}-24 0-48t0-48" stroke="${i % 2 ? KELP : DKELP}" stroke-width="5" fill="none"/>` + rep(4, j => `<ellipse cx="${10 + i * 18 + (j % 2 ? 5 : -5)}" cy="${86 - j * 20}" rx="5" ry="2.4" fill="${KELP}"/>`)) +
    (s.f.otto ? '' : `<circle cx="88" cy="70" r="3" fill="#fff"/><circle cx="96" cy="70" r="3" fill="#fff"/><rect x="86.6" y="69" width="3" height="1.6" fill="${INK}"/><rect x="94.6" y="69" width="3" height="1.6" fill="${INK}"/><path d="M84 80q4 4 8 0" stroke="${OTTO}" stroke-width="2" fill="none"/>`),
  log: () => `<rect width="160" height="110" fill="${PAPER}"/>` + rep(10, i => `<path d="M10 ${14 + i * 10}h140" stroke="#d8d0b8" stroke-width=".6"/>`) +
    `<text x="14" y="12" font-size="7" fill="${INK}" ${D}>DIVE LOG: MINNOW</text>` +
    lines(['Mission: find Station Lumen, lost', '30 years ago in the Hollow Trench.', 'Its last message: “We have found it.', 'It is alive, it is enormous, and', 'it glows.” Then nothing.', 'Photograph EVERYTHING.'], 14, 26, 10, 5.8, INK, 'font-style="italic"') +
    `<text x="150" y="104" font-size="5" text-anchor="end" fill="${DHULL}" ${S}>(over)</text>`,
  logBack: () => `<rect width="160" height="110" fill="${PAPER}"/><text x="80" y="12" font-size="6.4" text-anchor="middle" fill="${INK}" ${D}>OLD SURVEY: HOLLOW TRENCH</text>` +
    `<path d="M10 20h30l10 30 16 4 6 18 22 2 6 14 20 2 8 14h32" stroke="${INK}" stroke-width="1.6" fill="none"/>` +
    [[56, 54, '3,090 m'], [84, 74, '3,140 m'], [118, 90, '3,170 m']].map(([x, y, t]) => `<path d="M${x - 8} ${y}h16" stroke="${INK}" stroke-width="2"/><text x="${x - 10}" y="${y + 11}" font-size="5.4" text-anchor="end" fill="${INK}" ${S}>${t}</text>`).join('') +
    rep(3, i => `<path d="M${80 + i * 4} 74v-6" stroke="${INK}" stroke-width="1.4"/><path d="M${80 + i * 4} 68q-2-3 0-6" stroke="${INK}" stroke-width=".6" fill="none"/>`) +
    `<text x="96" y="62" font-size="5" fill="${INK}" ${S} font-style="italic">chimneys</text>`,
  claw: () => `<rect width="160" height="110" fill="${SEA2}"/><path d="M20 56h70" stroke="${DHULL}" stroke-width="8" stroke-linecap="round"/><circle cx="90" cy="56" r="7" fill="${HULL}"/>` +
    `<path d="M94 52l24-16 10 6M94 60l24 16 10-6" stroke="${HULL}" stroke-width="5" fill="none" stroke-linejoin="round"/>`,
  camera: () => `<rect width="160" height="110" fill="${SEA2}"/><rect x="40" y="34" width="80" height="50" rx="8" fill="${HULL}" stroke="${DHULL}" stroke-width="1.6"/><circle cx="80" cy="59" r="17" fill="${INK}" stroke="${DHULL}" stroke-width="3"/><circle cx="80" cy="59" r="8" fill="#2a4a6a"/><circle cx="76" cy="55" r="3" fill="#fff" opacity=".6"/><rect x="48" y="28" width="16" height="8" rx="2" fill="${DHULL}"/><circle cx="110" cy="42" r="3" fill="#e84a4a"/>`,
  chain: () => `<rect width="160" height="110" fill="${SEA2}"/>` + rep(8, i => `<ellipse cx="${30 + i * 14}" cy="${50 + (i % 2) * 6}" rx="8" ry="5" fill="none" stroke="${DHULL}" stroke-width="3"/>`) + `<path d="M120 54v12M112 72q8 12 16 0M120 66l-8 6M120 66l8 6" stroke="${DHULL}" stroke-width="4" fill="none"/>`,
  tin: () => `<rect width="160" height="110" fill="${SEA2}"/><rect x="40" y="38" width="80" height="36" rx="10" fill="#c8c8c8" stroke="#8a8a8a" stroke-width="1.6"/><rect x="48" y="46" width="64" height="20" rx="4" fill="#4a7ab8"/><text x="80" y="60" font-size="8" text-anchor="middle" fill="#fff" ${D}>SARDINES</text>`,
  ottoCard: () => sea(SEA1, SEA2) + bubbles(5) + otto(80, 52, 3.2) + `<text x="80" y="104" font-size="6" text-anchor="middle" fill="${PAPER}" ${S} font-style="italic">eight arms, many opinions</text>`,
  shoal: s => sea(SEA2, SEA3) + (s.f.dark ? '' : `<path d="M0 30L160 10v60L0 90z" fill="#fff8d0" opacity=".08"/>`) +
    SHOAL.map((c, b) => rep(9, i => fish(18 + b * 46 + (i % 3) * 12, 32 + Math.floor(i / 3) * 14 + (i % 2) * 3, c, 1.2, !!s.f.dark))).join('') +
    (s.f.dark ? [1, 2, 3].map((n, b) => `<text x="${30 + b * 46}" y="96" font-size="7" text-anchor="middle" fill="${SHOAL[b]}" ${D}>${n}</text>`).join('') +
      `<path d="M30 100h92" stroke="${PAPER}" stroke-width=".6" stroke-dasharray="2 2"/><path d="M118 98l4 2-4 2" fill="${PAPER}"/>` :
      `<text x="80" y="102" font-size="5.6" text-anchor="middle" fill="${PAPER}" ${S} font-style="italic">grey little fish, darting from your lights</text>`),
  photo: () => `<rect width="160" height="110" fill="#f4f4f0"/><rect x="10" y="8" width="140" height="80" fill="${SEA3}"/>` + SHOAL.map((c, b) => rep(9, i => fish(24 + b * 44 + (i % 3) * 11, 26 + Math.floor(i / 3) * 14, c, 1.1, true))).join('') +
    `<path d="M24 76h110" stroke="${PAPER}" stroke-width=".6" stroke-dasharray="2 2"/><path d="M130 74l4 2-4 2" fill="${PAPER}"/><text x="80" y="102" font-size="6" text-anchor="middle" fill="${INK}" ${S} font-style="italic">The shoal’s lights, one after another.</text>`,
  whale: s => sea(SEA2, SEA3) + snow(14) + `<path d="M0 98q40-6 80 0t80 0v12H0z" fill="#3a3a4a"/>` + `<path d="M20 86q60-30 130-6" stroke="#e8e4d8" stroke-width="5" fill="none"/>` +
    rep(9, i => `<path d="M${34 + i * 12} ${78 - Math.sin(i / 8 * Math.PI) * 10}q4 14 0 22" stroke="#e8e4d8" stroke-width="3" fill="none"/>`) + `<ellipse cx="146" cy="82" rx="10" ry="8" fill="#e8e4d8"/>` +
    rep(10, i => `<circle cx="${30 + i * 12}" cy="${90 + (i % 2) * 3}" r="1.6" fill="#f8c8d8"/>`) + (s.f.probe ? '' : `<circle cx="82" cy="86" r="2" fill="#ff4a4a"/><circle cx="82" cy="86" r="5" fill="#ff4a4a" opacity=".3"/>`),
  probe: () => `<rect width="160" height="110" fill="${SEA3}"/><rect x="50" y="20" width="60" height="70" rx="6" fill="${HULL}" stroke="${DHULL}" stroke-width="1.6"/><rect x="58" y="28" width="44" height="22" rx="2" fill="${INK}"/>` +
    `<text x="80" y="42" font-size="6" text-anchor="middle" fill="#ff6a6a" ${D}>LUMEN-04</text><circle cx="66" cy="66" r="7" fill="${DHULL}"/><circle cx="94" cy="66" r="7" fill="${DHULL}"/><rect x="66" y="78" width="28" height="4" fill="${DHULL}"/>`,
  station: s => sea(SEA3, ABYSS) + snow(22) + `<path d="M0 96h160v14H0z" fill="#2a2a34"/>` + chimney(18, 96, 18) + chimney(146, 96, 24) +
    `<path d="M36 96q0-50 44-50t44 50z" fill="#3a4450" stroke="${DHULL}" stroke-width="1.4"/>` + rep(4, i => `<path d="M${46 + i * 22} 96q0-30 ${-8 + i * 6}-44" stroke="${DHULL}" stroke-width=".6" fill="none"/>`) +
    `<rect x="70" y="76" width="20" height="20" rx="3" fill="${s.f.open ? '#ffe8a0' : '#1a1e26'}" stroke="${DHULL}"/>` + rep(3, i => `<circle cx="${54 + i * 26}" cy="66" r="4" fill="${s.f.open ? '#ffe8a0' : '#1a1e26'}"/>`) +
    `<rect x="116" y="74" width="8" height="6" fill="#1a1e26" stroke="${DHULL}" stroke-width=".6"/><text x="80" y="40" font-size="6" text-anchor="middle" fill="${PAPER}" ${D}>STATION LUMEN</text>`,
  colourLamp: () => `<rect width="160" height="110" fill="${SEA3}"/><rect x="48" y="26" width="64" height="58" rx="6" fill="${HULL}" stroke="${DHULL}" stroke-width="1.6"/>` +
    [BLUE, AMBER, VIOLET, GREEN].map((c, i) => `<rect x="${56 + (i % 2) * 26}" y="${34 + Math.floor(i / 2) * 24}" width="22" height="20" rx="3" fill="${c}"/>`).join('') + `<text x="80" y="100" font-size="5.6" text-anchor="middle" fill="${PAPER}" ${S} font-style="italic">the station’s signal lamp</text>`,
  dark: s => `<rect width="160" height="110" fill="${ABYSS}"/>` + snow(30) + (s.f.lantern ?
    `<circle cx="80" cy="54" r="54" fill="${VIOLET}" opacity=".12"/><circle cx="80" cy="54" r="36" fill="${BLUE}" opacity=".15"/>` +
    `<path d="M80 8q-40 20-30 50t30 44q40-14 30-44T80 8z" fill="${BLUE}" opacity=".25" stroke="${BLUE}" stroke-width="1"/>` + rep(10, i => `<circle cx="${80 + Math.sin(i * .9) * 20}" cy="${16 + i * 8}" r="${2 + (i % 3)}" fill="${[BLUE, AMBER, VIOLET][i % 3]}"/>`) +
    rep(8, i => `<path d="M${64 + i * 4} 100q${(i - 4) * 3} 6 ${(i - 4) * 4} 10" stroke="${VIOLET}" stroke-width=".8" fill="none" opacity=".7"/>`) :
    `<circle cx="120" cy="80" r="1.6" fill="${BLUE}" opacity=".6"/><circle cx="40" cy="60" r="1" fill="${VIOLET}" opacity=".5"/><text x="80" y="58" font-size="6" text-anchor="middle" fill="#3a4a5a" ${S} font-style="italic">nothing. only dark.</text>`),
  cover: () => sea(SEA2, ABYSS) + snow(20) + `<circle cx="110" cy="80" r="30" fill="${VIOLET}" opacity=".15"/>` + rep(8, i => `<circle cx="${110 + Math.sin(i) * 10}" cy="${56 + i * 6}" r="${1.6 + (i % 3)}" fill="${[BLUE, AMBER, VIOLET][i % 3]}" opacity=".8"/>`) + minnow(52, 40, 1.2) + otto(76, 28, .5),
  home: () => sea(SEA1, '#5ab8d8') + `<rect width="160" height="10" fill="#bfe8f8" opacity=".5"/>` + rep(5, i => `<path d="M${i * 36} 6q9-4 18 0t18 0" stroke="#fff" stroke-width="1" fill="none" opacity=".6"/>`) + minnow(80, 50, 1.6) + otto(106, 34, .6) + bubbles(10)
};

/* Otto cannot talk, but he points */
const nudge = f => !f.salvaged ? 'Otto isn’t here yet. You talk to yourself instead: the Minnow is too light to dive. That old wreck must have something heavy.' :
  !f.ballast ? 'You remind yourself: hang the chain under the Minnow.' :
  !f.otto ? 'Otto isn’t here yet. Two eyes in the kelp are watching the sardine tin very hard.' :
  !f.dived ? 'Otto points down, then pats the Minnow. Dive!' :
  !f.dark ? 'Otto puts two arms over the Minnow’s lamp. The shoal is shy.' :
  !f.photo ? 'Otto taps the camera, then points at the shoal.' :
  !f.probe ? 'Otto stares at a red blink in the whale’s ribs. It is far too tight for the claw. Not too tight for an octopus.' :
  !f.deep ? 'Otto taps your dive log, then the probe. Where exactly is Station Lumen?' :
  !f.open ? 'Otto waves at a little vent on the side of the station. Octopus-sized.' :
  !f.lamp ? 'Otto drags the station’s colour lamp toward the Minnow.' :
  !f.lantern ? 'Otto holds up your photo of the shoal, and points out into the dark.' :
  'Otto taps the camera, and points at the Lantern. Now!';
const nm = c => /^Otto/.test(c.t) ? c.t : 'the ' + c.t.replace(/^The /, '').replace(/^./, x => x.toLowerCase());

/* ---------- story-only sounds ---------- */
SFX.ping = () => { tone(1320, 0, 1.4, 'sine', .05); tone(1320, .5, .8, 'sine', .015); };
SFX.bubble = () => [0, .08, .15, .2].forEach((t, i) => tone(300 + i * 140, t, .06, 'sine', .03, 600 + i * 200));
SFX.creak = () => tone(70, 0, .9, 'sawtooth', .025, 55);
SFX.shutter = () => { noise(0, .05, .2, 4000, 1); noise(.08, .05, .15, 3000, 1); };
SFX.song = () => [196, 247, 294, 392].forEach((f, i) => tone(f, i * .3, 2.4, 'sine', .04));
SFX.blink = () => tone(880, 0, .2, 'sine', .04);

const LAMP_OPTS = [{ id: 'green', label: 'Flash green', sfx: 'blink' }, { id: 'blue', label: 'Flash blue', sfx: 'blink' }, { id: 'violet', label: 'Flash violet', sfx: 'blink' }, { id: 'amber', label: 'Flash amber', sfx: 'blink' }];

CardEscape.run({
  id: 'lantern-deep',
  title: 'The Lantern Deep',
  tagline: 'A deep-sea adventure played with cards',
  logo: '<svg viewBox="0 0 64 56" aria-hidden="true"><ellipse cx="30" cy="30" rx="18" ry="12" fill="#f0b030"/><circle cx="36" cy="28" r="6" fill="#9ad8f0"/><path d="M12 28l-8-6v14z" fill="#a87010"/><circle cx="54" cy="16" r="3" fill="#b87aff"/><circle cx="56" cy="40" r="2" fill="#4ac0ff"/></svg>',
  mistakeWord: 'bumps',
  mistakeNoun: 'scraped',
  ratingName: 'pearls',
  kinds: { pal: 'Companion' },
  par: { mistakes: 3, hints: 4, minutes: 20 },
  noEffect: (a, b) => b.t === 'Otto' ? `Otto pokes ${nm(a)} with one arm, then looks at you as if you are very slow.` : `You try ${nm(a)} with ${nm(b)}. Nothing happens. A small fish watches you do it.`,

  ambienceVolume: 1.4,
  ambience: s => s.done ? [
    { id: 'surf', type: 'noise', color: 'pink', filter: 'lowpass', freq: 900, gain: .04, swell: { rate: .1, depth: .6 } },
    { id: 'song', type: 'drone', notes: [196, 294, 392], wave: 'sine', gain: .007, swell: { rate: .08, depth: .5 } }
  ] : [
    { id: 'water', type: 'noise', color: 'brown', filter: 'lowpass', freq: s.sc === 'A' ? 500 : s.sc === 'B' ? 300 : 180, gain: .06, swell: { rate: .05, depth: .5 } },
    { id: 'sonar', type: 'events', every: [5, 9], play: tone => { tone(1320, 0, 1.2, 'sine', .008); tone(1320, .45, .7, 'sine', .003); } },
    s.sc === 'A' && { id: 'bubbles', type: 'events', every: [1.5, 4], play: tone => [0, .07, .13].forEach((t, i) => tone(400 + i * 160 + Math.random() * 100, t, .05, 'sine', .006)) },
    s.sc !== 'A' && { id: 'hull', type: 'events', every: [6, 12], play: tone => tone(60 + Math.random() * 20, 0, 1.2, 'sawtooth', .006, 50) },
    s.sc === 'C' && { id: 'deep', type: 'drone', notes: [55, 82.5], wave: 'sine', gain: .012, swell: { rate: .04, depth: .6 } },
    s.sc === 'C' && s.f.lantern && { id: 'call', type: 'events', every: [5, 10], play: tone => [196, 294].forEach((f, i) => tone(f, i * .4, 2, 'sine', .01)) }
  ],

  start: { scene: 'A', dealt: [2, 3, 4, 6, 7, 8], hand: [6, 7, 8], say: 'Forty metres down, on the lip of the Hollow Trench. Below you the water goes from blue, to navy, to black, and nobody has ever been to the bottom and come back to say what is there. The Minnow bobs, too light to sink.' },

  scenes: {
    A: { name: 'The shelf', cards: [2, 3, 4], desc: 'Sunlit sand at the top of the trench: your sub, an old wreck and a kelp forest.' },
    B: { name: 'The twilight zone', cards: [2, 13, 14], desc: 'Six hundred metres down, where the light runs out: a shoal of little fish, and the bones of a whale.', open: s => s.f.dived,
      chapter: { kicker: 'Part two', title: 'The twilight zone', text: 'Down and down. The blue fades to navy, then to ink, and the Minnow’s lamp makes a small bright room in an endless dark. At six hundred metres, something glitters ahead: a shoal of tiny fish. Otto presses his face to the window.', art: s => A.shoal(s) } },
    C: { name: 'The abyss', cards: [2, 16, 17], desc: 'The bottom of the Hollow Trench, three thousand one hundred and forty metres down: a dark station, and the endless dark.', open: s => s.f.deep,
      chapter: { kicker: 'Part three', title: 'The abyss', text: 'The Minnow creaks all the way down. Three thousand metres. Three thousand one hundred. And there, on a ledge between smoking chimneys, a dome: Station Lumen, dark and silent for thirty years.', art: s => A.station(s) } }
  },

  cards: {
    2: { k: 'loc', t: 'The Minnow', art: A.minnow, d: s => s.sc === 'A' ? (s.f.ballast ? 'Your sub, the Minnow, heavy now with the anchor chain, ready to dive.' : 'Your sub, the Minnow: a yellow bubble with a big window, a grabber claw and a camera. It is bobbing; it needs weight to dive.') : s.sc === 'B' ? 'The Minnow, hanging in the dark at six hundred metres. Its depth dial can take you lower.' : 'The Minnow, on the bottom of the world.', chip: s => s.f.lamp && ['', 'Lamp fitted'] },
    3: { k: 'loc', t: 'Wreck', art: A.wreck, d: s => s.f.salvaged ? 'The old fishing boat Perseverance, minus her anchor chain.' : 'The fishing boat Perseverance, lying on her side, half buried. An anchor chain hangs out of her bow.', chip: s => s.f.salvaged && ['ok', 'Salvaged'] },
    4: { k: 'loc', t: 'Kelp forest', art: A.kelp, d: s => s.f.otto ? 'The kelp forest, waving.' : 'A forest of kelp. Two eyes watch you from between the stems.', chip: s => s.f.otto && ['ok', 'Friend made'] },
    6: { k: 'clue', t: 'Dive log', art: A.log, d: 'Your dive log, with the mission brief.', back: { art: A.logBack, d: 'An old sonar survey of the trench, from before the station was lost: three flat ledges, and no sign of the station.' } },
    7: { k: 'item', t: 'Grabber claw', art: A.claw, d: 'The Minnow’s grabber claw. Strong, but clumsy in tight spaces.' },
    8: { k: 'item', t: 'Camera', art: A.camera, d: 'The Minnow’s deep-sea camera.' },
    9: { k: 'item', t: 'Anchor chain', art: A.chain, d: 'A heavy anchor chain from the wreck.' },
    10: { k: 'item', t: 'Sardine tin', art: A.tin, d: 'A tin of sardines from the wreck’s galley. Very old. Somebody might still like them.' },
    11: { k: 'pal', t: 'Otto', art: A.ottoCard, d: 'Otto, an octopus who has decided to come with you. He can squeeze through any gap bigger than his beak. Drag him onto a card to send him in.' },
    12: { k: 'clue', t: 'Shoal photo', art: A.photo, d: 'Your photo of the shoal, lights out: blue, then amber, then violet.' },
    13: { k: 'loc', t: 'Lantern shoal', art: A.shoal, d: s => s.f.dark ? 'In the dark the shoal lights up, in waves of colour, over and over, always in the same order.' : 'A shoal of small grey fish that scatters from the Minnow’s lamp.', chip: s => s.f.photo && ['ok', 'Photographed'] },
    14: { k: 'loc', t: 'Whale fall', art: A.whale, d: s => s.f.probe ? 'The bones of a whale, a whole garden of life on the sea floor.' : 'The bones of a whale on the sea floor, covered in little pink worms. Deep inside the ribs, something blinks red.', chip: s => s.f.probe && ['ok', 'Searched'] },
    15: { k: 'item', t: 'Probe', art: A.probe, d: 'A probe from Station Lumen, with a tape still in it.' },
    16: { k: 'loc', t: 'Station Lumen', art: A.station, d: s => s.f.open ? 'Station Lumen, lights on for the first time in thirty years.' : 'Station Lumen, dark. The airlock is jammed shut, and there is a small open vent on its side.', chip: s => s.f.open && ['ok', 'Open'] },
    17: { k: 'loc', t: 'The dark', art: A.dark, d: s => s.f.lantern ? 'The Lantern: a creature as big as a church, made of glass and light, turning slowly in the dark.' : 'The open dark beyond the station. Nothing to see. But your sonar says something enormous is out there, moving.', chip: s => s.f.lantern && ['ok', 'Found'] },
    18: { k: 'item', t: 'Colour lamp', art: A.colourLamp, d: 'The station’s signal lamp, with blue, amber, violet and green filters.' }
  },

  panels: {
    2: s => s.sc === 'A' ? !s.f.dived && { type: 'button', label: 'Dive', run: g => {
      if (!g.f.ballast) { g.sfx('nope'); return g.say('You flood the tanks. The Minnow sinks a metre and bobs right back up. You need more weight.'); }
      if (!g.f.otto) { g.sfx('nope'); return g.say('Something in the kelp forest makes a sad little splash. You feel watched. Surely you can make a friend before you go?'); }
      g.sfx('creak'); g.f.dived = 1; g.scene('B'); } } :
      s.sc === 'B' ? !s.f.deep && (!s.f.photo ? { type: 'button', label: 'Dive deeper', run: g => { g.sfx('nope'); g.say('Otto wraps an arm round the depth dial and won’t let go. He taps the camera, then the shoal.'); } } :
        { type: 'code', answer: '3140', lock: 'depth', prompt: 'Set the depth dial to Station Lumen.', tryLabel: 'Dive', fail: 'You dive, and land on an empty ledge. No station. The Minnow climbs back up to six hundred metres, slowly.',
          ok: g => { g.sfx('creak'); g.f.deep = 1; g.scene('C'); } }) :
      !s.done && s.f.lamp && !s.f.lantern && { type: 'button', label: 'Switch lights off', run: g => { g.sfx('click'); g.say('Black. Total black. Somewhere far off, very faintly, something huge is glowing. Try the dark beyond the station.'); } },
    3: s => !s.f.salvaged && { type: 'button', label: 'Look inside', run: g => { g.sfx('bubble'); g.say('Through a porthole: the anchor chain, and a galley shelf with one last tin on it. You can’t reach them from the window, but your claw could.'); } },
    4: s => !s.f.otto && { type: 'button', label: 'Peer in', run: g => { g.sfx('bubble'); g.say('The two eyes blink, and slide back into the kelp. Whoever it is, they are hungry, and shy.'); } },
    11: s => !s.done && { type: 'button', label: 'Look at Otto', run: g => { g.sfx('bubble'); g.say(nudge(g.f)); } },
    13: s => !s.f.dark && { type: 'button', label: 'Switch your lights off', run: g => { g.sfx('click'); g.f.dark = 1; g.say('You switch off the lamp. For a moment, total dark. Then the shoal lights up, all at once, in waves of colour: blue, then amber, then violet, again and again.'); } },
    14: s => !s.f.probe && { type: 'button', label: 'Reach in', run: g => { g.sfx('nope'); g.say('You push the claw between the ribs. It jams halfway. The red light blinks just out of reach.'); } },
    15: s => ({ type: 'button', label: 'Play the tape', run: g => { g.sfx('ping'); g.say('A woman’s voice, through static: “Station Lumen, Dr Ines Vale. We’re on the ledge with the chimneys, three thousand one hundred and [static]. We found it. It doesn’t answer our lights. It answers theirs. The shoal’s.”'); } }),
    16: s => !s.f.open ? { type: 'button', label: 'Try the airlock', run: g => { g.sfx('creak'); g.say('The claw slips off the wheel. It is jammed from the inside. The little vent beside it is about the size of a grapefruit.'); } } :
      !s.f.lamp && !s.f.gotLamp && { type: 'button', label: 'Search the station', run: g => { g.sfx('click'); g.f.gotLamp = 1; g.deal([18]); g.say('Inside, everything is dusty and perfect, as if they left a minute ago. Dr Vale’s last note is pinned to the wall: “It answers the shoal. Blue, amber, violet.” Beside it, a signal lamp with coloured filters.'); } },
    17: s => !s.done && (!s.f.lantern ? (!s.f.lamp ? { type: 'button', label: 'Shine your lamp', run: g => { g.sfx('nope'); g.say('Your white lamp vanishes into the dark. Nothing answers it. Dr Vale said: it doesn’t answer our lights.'); } } :
      { type: 'sequence', prompt: 'Flash the colour lamp into the dark.', options: LAMP_OPTS, answer: ['blue', 'amber', 'violet'], fail: 'Your colours flash out and vanish. Nothing answers.',
        ok: g => { g.sfx('song'); g.f.lantern = 1; g.say('For a long moment, nothing. Then, out in the black, a light: blue. Then amber. Then violet. And something as big as a church rises out of the dark, made of glass and light, and turns its whole body to look at you.'); } }) :
      { type: 'button', label: 'Watch it', run: g => { g.sfx('song'); g.say('It sings, low enough to shake the Minnow. Otto taps the camera, hard.'); } })
  },

  uses: {
    '7>3': g => { if (g.f.salvaged) return g.say('The wreck has nothing else you need.'); g.sfx('click'); g.f.salvaged = 1; g.deal([9, 10]); g.say('The claw drags the anchor chain out of the bow, and on the way back, plucks the last tin off the galley shelf: sardines.'); },
    '9>2': g => { g.sfx('click'); g.f.ballast = 1; g.drop(9); g.say('You hang the chain under the Minnow. She settles, heavy and ready.'); },
    '10>4': g => { g.sfx('bubble'); g.f.otto = 1; g.drop(10); g.deal([11]); g.say('You open the tin. Two orange arms whip out of the kelp, grab it, and vanish. Then a whole octopus follows, licking its beak, and climbs onto the Minnow. He seems to have decided to come along. You call him Otto.'); },
    '7>4': g => g.say('The claw just tangles in the kelp. Whoever is in there is not coming out for a claw.'),
    '8>13': g => { if (!g.f.dark) return g.say('The photo is just grey fish, darting away from your lamp.'); if (g.f.photo) return g.say('You have a good photo already.'); g.sfx('shutter'); g.f.photo = 1; g.deal([12]); g.say('Click. A perfect photo of the shoal in the dark: blue, then amber, then violet.'); },
    '11>14': g => { if (g.f.probe) return g.say('Otto has already been in there.'); g.sfx('bubble'); g.f.probe = 1; g.deal([15]); g.say('Otto pours himself between the ribs like orange syrup. A minute later he comes out the other side with a little red-blinking probe, very pleased with himself.'); },
    '7>14': g => g.say('The claw jams between the ribs. Too tight.'),
    '11>16': g => { if (g.f.open) return g.say('The airlock is already open.'); g.sfx('door'); g.f.open = 1; g.say('Otto squeezes into the vent. Bumps, a clang, a long hiss... and the airlock wheel turns from inside. The station lights flicker on, one by one.'); },
    '7>16': g => g.say('The airlock wheel is jammed from the inside.'),
    '18>2': g => { if (g.f.lamp) return g.say('The lamp is fitted.'); g.sfx('click'); g.f.lamp = 1; g.drop(18); g.say('You bolt the colour lamp to the front of the Minnow.'); },
    '18>17': g => g.say('Bolt the lamp to the Minnow first. You can’t hold it outside.'),
    '8>17': g => { if (!g.f.lantern) return g.say('A photo of the dark. Very artistic. Nothing in it.'); g.sfx('shutter'); g.win(); },
    '11>17': g => g.say('Otto looks out into the dark and, for once, stays exactly where he is.'),
    '8>14': g => g.say('Click. A nice photo of bones. The red light inside is just a blur.'),
    '15>2': g => g.say('Play the tape: tap the probe.')
  },

  hints: {
    3: ['Use the grabber claw on the wreck.'],
    2: ['Hang the anchor chain under the Minnow, make a friend, then dive.', 'Deeper down, set the depth dial: the probe’s tape and the back of your dive log tell you where Station Lumen is.', 'The ledge with the chimneys: 3140.'],
    4: ['Someone in the kelp is hungry. Use the sardine tin on the kelp forest.'],
    13: ['Switch your lights off to see the shoal properly, then photograph it.'],
    14: ['The claw is too big. Send Otto in: drag him onto the whale fall.'],
    15: ['Tap the probe to play its tape.'],
    16: ['Send Otto through the vent, then search the station.'],
    17: ['Fit the colour lamp to the Minnow.', 'Flash the shoal’s colours in order: blue, amber, violet.', 'When the Lantern rises, photograph it.']
  },
  solved: { 3: s => s.f.salvaged, 2: s => s.f.deep, 4: s => s.f.otto, 13: s => s.f.photo, 14: s => s.f.probe, 16: s => s.f.lamp, 17: s => s.done },

  intro: {
    art: A.cover,
    title: 'The Lantern Deep',
    text: 'Thirty years ago, Station Lumen sent one last message from the bottom of the Hollow Trench: “We have found it. It is alive, it is enormous, and it glows.” Then silence. Nobody has gone down since. Now you will, in the Minnow, a little yellow sub with a claw, a camera, and room for one passenger. You don’t have one yet.',
    how: [
      ['M3 5h9v14H3zM12 9l6-3 3 12-6 3z', 'Tap a card to look closer. Some cards can be turned over to see the back.'],
      ['M4 12h12M12 6l6 6-6 6', 'Drag a card from your hand onto another card to use them together. A friend you make can help.'],
      ['M12 3a5 5 0 0 1 5 5c0 4-5 5-5 9 0-4-5-5-5-9a5 5 0 0 1 5-5z', 'Wrong moves count as bumps. Each hint adds one to your count.']
    ],
    button: 'Climb into the Minnow'
  },
  end: {
    no: 19, title: 'The Lantern', art: A.home,
    text: 'Click. The photo comes out perfect: the Lantern, huge and glowing, and in the corner, Otto’s face pressed to the glass. The creature watches you climb all the way back to the light, flashing blue, amber, violet, as if saying goodbye. At the surface, they won’t believe you. Then you show them the photo. Otto, meanwhile, has eaten another tin of sardines.'
  }
});
