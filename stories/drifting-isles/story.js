/*
  The Drifting Isles: a sky-exploration story for the Card Escape engine.
  A storm blew your little skiff, the Thimble, into the Drift: islands that float in a sea of cloud, each with its own wind.
  You are an apprentice cartographer. Read the winds, sail from isle to isle, fill in your chart, and light the way home.
  Pip, a clockwork gull, rides on your shoulder. Everything here is original.
*/
const { rep } = CardEscape.h;
const { tone, noise, SFX } = CardEscape.audio;

const SKY = '#9fd0ea', SKY2 = '#d4ecf6', CLOUD = '#ffffff', GRASS = '#7cc46a', DGRASS = '#4a944a', ROCK = '#8a7e74', DROCK = '#5a524c';
const SILK = '#e8705a', DSILK = '#b04a3a', WOOD = '#8a5a34', DWOOD = '#5a3a20', BRASS = '#d4a848', INK = '#22303a', PAPER = '#f6ecd4', WEAVE = '#4a6a9a';
const D = 'font-family="Fredoka, Arial, sans-serif"';
const S = 'font-family="Mulish, Arial, sans-serif"';
const DIRS = ['north', 'east', 'south', 'west'];

/* ---------- drawing helpers ---------- */
const cloud = (x, y, k = 1, o = 1) => `<g opacity="${o}"><ellipse cx="${x}" cy="${y}" rx="${16 * k}" ry="${7 * k}" fill="${CLOUD}"/><ellipse cx="${x - 9 * k}" cy="${y - 3 * k}" rx="${9 * k}" ry="${7 * k}" fill="${CLOUD}"/><ellipse cx="${x + 7 * k}" cy="${y - 5 * k}" rx="${10 * k}" ry="${8 * k}" fill="${CLOUD}"/></g>`;
const sky = () => `<rect width="160" height="110" fill="${SKY}"/><rect y="60" width="160" height="50" fill="${SKY2}"/>` + cloud(24, 96, 1.6) + cloud(130, 100, 1.8) + cloud(80, 104, 1.4);
/* an island floating in cloud, with rocks hanging under it */
const isle = (x, y, w, top = GRASS) => `<path d="M${x - w} ${y}q${w} -8 ${w * 2} 0l-${w * .3} ${w * .5}-${w * .4} ${w * .2}-${w * .3} ${w * .6}-${w * .3}-${w * .7}-${w * .4}-${w * .1}z" fill="${ROCK}" stroke="${DROCK}" stroke-width=".8"/><path d="M${x - w} ${y}q${w}-8 ${w * 2} 0q-${w}-3-${w * 2} 0z" fill="${top}"/>`;
const bellGlyph = (x, y, c = INK, k = 1) => `<g transform="translate(${x} ${y}) scale(${k})"><path d="M-6 4c0-3 1-4 2-5c0-4 1-6 4-6s4 2 4 6c1 1 2 2 2 5z" fill="${c}"/><circle cy="5.6" r="1.6" fill="${c}"/></g>`;
const lines = (rows, x, y0, dy, size, fill = INK, extra = '') => rows.map((t, i) => `<text x="${x}" y="${y0 + i * dy}" font-size="${size}" fill="${fill}" ${S} ${extra}>${t}</text>`).join('');
const gull = (x, y, k = 1) => `<g transform="translate(${x} ${y}) scale(${k})"><path d="M-12 0q12-10 24 0q-12 6-24 0z" fill="#e8ecf0" stroke="#8a949e" stroke-width=".8"/><path d="M-4-2l-12-10 4 12zM4-2l12-10-4 12z" fill="${BRASS}" stroke="#8a6a20" stroke-width=".6"/>` +
  `<circle cx="10" cy="-3" r="4" fill="#e8ecf0" stroke="#8a949e" stroke-width=".8"/><path d="M14-3l5 1-5 1z" fill="#f0a030"/><circle cx="11" cy="-4" r="1" fill="${INK}"/><circle cx="-2" cy="1" r="1.6" fill="none" stroke="${BRASS}" stroke-width=".7"/></g>`;
const kettle = (x, y, k = 1, hat = '#6a8ab0') => `<g transform="translate(${x} ${y}) scale(${k})"><ellipse cy="6" rx="11" ry="10" fill="#c8b8a0"/><path d="M-10 0q10-8 20 0" fill="${hat}"/><ellipse cy="-3" rx="9" ry="3" fill="${hat}"/><circle cy="-7" r="2" fill="${BRASS}"/>` +
  `<circle cx="-3.5" cy="4" r="1.2" fill="${INK}"/><circle cx="3.5" cy="4" r="1.2" fill="${INK}"/><path d="M-2 8q2 2 4 0" stroke="${INK}" fill="none"/><path d="M11 6q6-2 6 4" stroke="#c8b8a0" stroke-width="2.4" fill="none"/></g>`;

/* where things are on the weavers' wind-map, and so on the chart, which is drawn to the same scale */
const MOSS = [28, 91], ROCKP = [132, 91], LITTLE = [96, 54];
const WINDS = [['SOAR', 'MILO', 'TARN', 'GALE'], ['KELP', 'WISP', 'FENN', 'DUNE'], ['HUSH', 'VEER', 'BRIM', 'LARK']];
const chartMarks = s => `<circle cx="${MOSS[0]}" cy="${MOSS[1]}" r="7" fill="none" stroke="${DSILK}" stroke-width="1.6"/><text x="${MOSS[0]}" y="${MOSS[1] + 14}" font-size="5" text-anchor="middle" fill="${DSILK}" ${S}>Moss Isle</text>` +
  (s.f.spotted ? `<circle cx="${ROCKP[0]}" cy="${ROCKP[1]}" r="7" fill="none" stroke="${DSILK}" stroke-width="1.6"/><text x="${ROCKP[0]}" y="${ROCKP[1] + 14}" font-size="5" text-anchor="middle" fill="${DSILK}" ${S}>Bell Rock</text>` +
    `<path d="M${LITTLE[0] - 4} ${LITTLE[1] - 4}l8 8M${LITTLE[0] + 4} ${LITTLE[1] - 4}l-8 8" stroke="${DSILK}" stroke-width="2"/><text x="${LITTLE[0]}" y="${LITTLE[1] - 7}" font-size="5" text-anchor="middle" fill="${DSILK}" ${S}>little bell?</text>` : '') +
  (s.f.flew ? `<path d="M${MOSS[0] + 8} ${MOSS[1]}h${ROCKP[0] - MOSS[0] - 16}" stroke="${DSILK}" stroke-width="1" stroke-dasharray="3 2"/>` : '') +
  `<path d="M14 12v12M14 12l-3 5M14 12l3 5" stroke="${DSILK}" stroke-width="1.4" fill="none"/><text x="14" y="31" font-size="6" text-anchor="middle" fill="${DSILK}" ${D}>N</text>`;
const chartOverlay = s => `<rect x="4" y="4" width="152" height="102" rx="3" fill="${PAPER}" opacity=".28" stroke="${DSILK}" stroke-width="1"/>` + chartMarks(s);

const A = {
  thimble: s => sky() + (s.sc === 'B' ? isle(80, 92, 60, '#a8b89a') : isle(80, 92, 60)) +
    `<path d="M60 74h40l-4 12H64z" fill="${WOOD}" stroke="${DWOOD}"/><path d="M62 74l-6-20M98 74l6-20" stroke="${DWOOD}" stroke-width=".8"/>` +
    (s.f.lift ? `<ellipse cx="80" cy="34" rx="30" ry="26" fill="${SILK}" stroke="${DSILK}" stroke-width="1.2"/>` + rep(4, i => `<path d="M${62 + i * 12} 12q-4 22 0 44" stroke="${DSILK}" stroke-width=".7" fill="none"/>`) + `<path d="M76 30h8l-4 10z" fill="${CLOUD}" opacity=".6"/>` :
      `<path d="M56 54q24-16 48 0q-6 14-24 18q-18-4-24-18z" fill="${SILK}" stroke="${DSILK}" stroke-width="1.2"/><path d="M70 48l6 6-4 4" stroke="${DSILK}" fill="none"/>`) +
    `<path d="M80 74V60" stroke="${DWOOD}" stroke-width="1.6"/><path d="M80 60l14 6-14 6z" fill="#f4ecd8" stroke="${DWOOD}" stroke-width=".6"/>` +
    `<text x="80" y="84" font-size="5" text-anchor="middle" fill="${PAPER}" ${D}>THIMBLE</text>`,
  meadow: s => sky() + isle(80, 86, 70) + rep(7, i => `<path d="M${24 + i * 18} 82v-${18 + (i % 3) * 6}" stroke="${DGRASS}" stroke-width="1.2"/>`) +
    rep(7, i => { const x = 24 + i * 18, y = 82 - 18 - (i % 3) * 6; return (s.f.pods && i % 2 === 0) ? `<path d="M${x} ${y}l-2-4h4z" fill="${DGRASS}"/>` : `<circle cx="${x}" cy="${y - 6}" r="6" fill="#f4c4e8" stroke="#c88ab8" stroke-width=".8"/><circle cx="${x - 2}" cy="${y - 8}" r="1.6" fill="#fff" opacity=".8"/>`; }) +
    rep(3, i => `<circle cx="${40 + i * 40}" cy="${18 + i * 6}" r="4" fill="#f4c4e8" stroke="#c88ab8" stroke-width=".6" opacity=".8"/><path d="M${40 + i * 40} ${22 + i * 6}q2 6-1 10" stroke="#c88ab8" stroke-width=".5" fill="none"/>`),
  waystone: () => sky() + isle(80, 96, 50) + `<path d="M50 96V34q0-24 30-24t30 24v62z" fill="#a8a098" stroke="${DROCK}" stroke-width="1.4"/>` +
    `<circle cx="80" cy="52" r="24" fill="none" stroke="${DROCK}" stroke-width="1"/>` + rep(8, i => `<path d="M80 52l${Math.sin(i * Math.PI / 4) * (i % 2 ? 12 : 22)} ${-Math.cos(i * Math.PI / 4) * (i % 2 ? 12 : 22)}" stroke="${DROCK}" stroke-width="${i % 2 ? .6 : 1.2}"/>`) +
    `<text x="80" y="24" font-size="6" text-anchor="middle" fill="${INK}" ${D}>N</text>` +
    bellGlyph(108, 52, INK, 1) + `<path d="M74 82q6-8 12 0q-6 8-12 0zM77 82q3-3 6 0" stroke="${INK}" stroke-width="1" fill="none"/>` +
    `<path d="M49 60l2-14h4l2 14z" fill="none" stroke="${INK}" stroke-width="1"/><path d="M48 46l5-4 5 4z" fill="${INK}"/><path d="M47 43l-5-2M59 43l5-2" stroke="${INK}" stroke-width=".6"/>` +
    `<circle cx="80" cy="52" r="2" fill="${INK}"/><text x="80" y="104" font-size="5" text-anchor="middle" fill="${INK}" ${S} font-style="italic">what lies where, from here</text>`,
  spyglass: s => `<rect width="160" height="110" fill="${SKY}"/><circle cx="80" cy="52" r="42" fill="${SKY2}" stroke="${INK}" stroke-width="5"/>` +
    (s.f.spotted ? isle(110, 62, 18, '#a8b89a') + `<path d="M108 54v-14h4v14" fill="${DROCK}"/>` + bellGlyph(110, 34, BRASS, 1.2) + isle(84, 36, 6) + bellGlyph(84, 28, BRASS, .6) + cloud(60, 72, .9) + cloud(96, 84, .8) :
      cloud(64, 50, 1.2) + cloud(96, 60, 1.1) + cloud(76, 76, 1)) +
    `<path d="M0 104l40-10h40l-10 16H0z" fill="${WOOD}"/><path d="M20 96l30-14" stroke="${BRASS}" stroke-width="5" stroke-linecap="round"/>` +
    `<path d="M38 52h84M80 10v84" stroke="${INK}" stroke-width=".4" opacity=".5"/>`,
  pip: () => `<rect width="160" height="110" fill="${SKY2}"/>` + cloud(30, 90, 1.4) + cloud(130, 96, 1.6) + gull(80, 52, 3) + `<text x="80" y="104" font-size="6" text-anchor="middle" fill="${INK}" ${S} font-style="italic">clockwork, chatty, never lost</text>`,
  chart: s => `<rect width="160" height="110" fill="${PAPER}"/>` + rep(5, i => `<path d="M${i * 35 + 10} 0v110" stroke="#e4d8bc" stroke-width=".6"/>`) + rep(4, i => `<path d="M0 ${i * 30 + 10}h160" stroke="#e4d8bc" stroke-width=".6"/>`) +
    chartMarks(s) + `<text x="150" y="12" font-size="5" text-anchor="end" fill="${DSILK}" ${S}>(over)</text>`,
  chartBack: () => `<rect width="160" height="110" fill="${PAPER}"/><text x="80" y="20" font-size="7" text-anchor="middle" fill="${INK}" ${D}>Cartographers’ Guild</text>` +
    lines(['If you are ever lost beyond the charts,', 'find a lighthouse and send our signal.', 'Every Guild skyship will answer it:'], 18, 36, 9, 5.6) +
    [['#3ac46a', 'green'], ['#f4f4ee', 'white'], ['#e0403a', 'red']].map(([c, n], i) => `<circle cx="${50 + i * 30}" cy="80" r="9" fill="${c}" stroke="${INK}" stroke-width=".8"/><text x="${50 + i * 30}" y="98" font-size="5" text-anchor="middle" fill="${INK}" ${S}>${i + 1}</text>`).join(''),
  sail: () => `<rect width="160" height="110" fill="${SKY2}"/><path d="M80 98V14" stroke="${DWOOD}" stroke-width="3"/><path d="M80 14l-34 50h34z" fill="#f4ecd8" stroke="${DWOOD}"/><path d="M80 18l30 40H80z" fill="#e8dcc0" stroke="${DWOOD}"/>` +
    `<path d="M80 30l-10 14h20z" fill="${DSILK}"/><path d="M80 46v14" stroke="${DSILK}" stroke-width="5"/><text x="122" y="96" font-size="5.6" text-anchor="middle" fill="${INK}" ${S} font-style="italic">this way</text>`,
  rope: () => `<rect width="160" height="110" fill="#e8dcc0"/>` + rep(5, i => `<ellipse cx="80" cy="${44 + i * 5}" rx="${34 - i * 2}" ry="12" fill="none" stroke="#a8844a" stroke-width="3"/>`) + `<path d="M114 56q20 10 30 36" stroke="#a8844a" stroke-width="3" fill="none"/>`,
  pods: () => `<rect width="160" height="110" fill="${SKY}"/>` + [[60, 40], [86, 30], [104, 48]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="12" fill="#f4c4e8" stroke="#c88ab8"/><circle cx="${x - 4}" cy="${y - 4}" r="3" fill="#fff" opacity=".8"/><path d="M${x} ${y + 12}Q80 80 80 98" stroke="#a8844a" stroke-width="1.2" fill="none"/>`).join('') +
    `<text x="80" y="106" font-size="5.6" text-anchor="middle" fill="${INK}" ${S} font-style="italic">lighter than air, and tied down</text>`,
  pemm: s => `<rect width="160" height="110" fill="#c8d8e0"/><rect y="76" width="160" height="34" fill="#a8b89a"/>` + rep(4, i => `<path d="M${10 + i * 40} 76V30l14-10 14 10v46" fill="#d8c8a8" stroke="${DROCK}" stroke-width=".8"/>`) +
    `<path d="M70 4h20v8h-20z" fill="${DROCK}"/>` + bellGlyph(80, 26, BRASS, 2) + kettle(80, 74, 2.2, '#8a5ab0') + kettle(30, 88, 1, '#6a8ab0') + kettle(134, 90, 1.1, '#5aa08a') +
    (s.f.lens ? `<circle cx="112" cy="80" r="7" fill="#e8f4ff" stroke="${BRASS}" stroke-width="1.6"/>` : ''),
  tapestry: () => `<rect width="160" height="110" fill="#d8ccb0"/>` + rep(40, i => `<path d="M${i * 4} 0v110" stroke="#c8bca0" stroke-width=".8"/>`) +
    WINDS.map((row, r) => row.map((n, c) => `<rect x="${10 + c * 35}" y="${10 + r * 30}" width="35" height="30" fill="${['#b8c8e0', '#c8d8c0', '#e0d0c0'][(r + c) % 3]}" opacity=".55" stroke="${WEAVE}" stroke-width=".6"/><text x="${27.5 + c * 35}" y="${20 + r * 30}" font-size="5.6" text-anchor="middle" fill="${WEAVE}" ${D}>${n}</text>`).join('')).join('') +
    rep(4, i => `<path d="M${10 + i * 10} ${30 + i * 20}q40-14 80 0t60-6" stroke="${WEAVE}" stroke-width=".8" fill="none" opacity=".5"/>`) +
    `<circle cx="${MOSS[0]}" cy="${MOSS[1]}" r="6" fill="${GRASS}" stroke="${DGRASS}"/><circle cx="${ROCKP[0]}" cy="${ROCKP[1]}" r="6" fill="#a8b89a" stroke="${DROCK}"/>` + bellGlyph(ROCKP[0], ROCKP[1] - 1, BRASS, .7),
  lens: () => `<rect width="160" height="110" fill="#2a3a4a"/><circle cx="80" cy="55" r="34" fill="#d8eeff" opacity=".35" stroke="${BRASS}" stroke-width="4"/>` + rep(5, i => `<circle cx="80" cy="55" r="${6 + i * 6}" fill="none" stroke="#fff" stroke-width=".8" opacity=".6"/>`) +
    `<path d="M62 38q10-6 18-4" stroke="#fff" stroke-width="2" fill="none" opacity=".8"/>`,
  lamp: s => `<rect width="160" height="110" fill="${s.f.lit ? '#3a3020' : '#1e2630'}"/>` + (s.f.lit ? `<circle cx="80" cy="54" r="54" fill="#ffe8a0" opacity=".25"/>` : '') +
    `<path d="M40 100V36h80v64" fill="none" stroke="${BRASS}" stroke-width="2"/>` + rep(5, i => `<path d="M${40 + i * 20} 36v64" stroke="${BRASS}" stroke-width=".8"/>`) +
    `<path d="M66 86h28l-4-10H70z" fill="#5a5a60"/>` + (s.f.lensIn ? `<circle cx="80" cy="60" r="16" fill="#d8eeff" opacity=".6" stroke="${BRASS}" stroke-width="2"/>` : `<circle cx="80" cy="60" r="16" fill="none" stroke="${BRASS}" stroke-width="1.4" stroke-dasharray="3 2"/>`) +
    (s.f.lit ? `<path d="M80 66c-5-5-3-12 0-16 3 4 5 11 0 16z" fill="#ffc040"/>` : '') + `<path d="M36 36l44-28 44 28z" fill="${DSILK}"/>`,
  shutters: s => `<rect width="160" height="110" fill="#1e2630"/>` + (s.done ? rep(3, i => `<path d="M80 55L${160} ${10 + i * 40}" stroke="${['#3ac46a', '#fff', '#e0403a'][i]}" stroke-width="3" opacity=".7"/>`) : '') +
    `<circle cx="80" cy="55" r="26" fill="${s.f.lit ? '#ffe8a0' : '#3a4450'}" stroke="${BRASS}" stroke-width="2"/>` +
    [['#3ac46a', -1, -1], ['#f4f4ee', 1, -1], ['#e0403a', -1, 1], ['#3a7ae0', 1, 1]].map(([c, dx, dy]) => `<rect x="${80 + dx * 34 - 8}" y="${55 + dy * 30 - 8}" width="16" height="16" rx="2" fill="${c}" stroke="${BRASS}"/>`).join('') +
    `<text x="80" y="104" font-size="5" text-anchor="middle" fill="${SKY2}" ${S}>four coloured shutters on the great lamp</text>`,
  cover: () => `<rect width="160" height="110" fill="${SKY}"/><rect y="56" width="160" height="54" fill="${SKY2}"/>` + isle(36, 62, 22) + isle(120, 40, 16, '#a8b89a') + bellGlyph(120, 30, BRASS, 1) + isle(90, 82, 10) +
    cloud(20, 96, 1.6) + cloud(130, 100, 1.8) + `<ellipse cx="74" cy="30" rx="12" ry="11" fill="${SILK}" stroke="${DSILK}"/><path d="M68 40l2 8h8l2-8" stroke="${DWOOD}" fill="none" stroke-width=".8"/><rect x="69" y="48" width="10" height="5" fill="${WOOD}"/>`,
  home: () => `<rect width="160" height="110" fill="#f8c8a0"/><rect width="160" height="44" fill="#a8c8e8"/><circle cx="130" cy="58" r="14" fill="#fff0c0"/>` + cloud(40, 70, 1.6) + cloud(110, 84, 1.8) +
    `<path d="M14 110V40h10v70" fill="#f4ecd8" stroke="${DSILK}"/><path d="M12 40l7-8 7 8z" fill="${DSILK}"/>` + rep(3, i => `<path d="M24 40L${100 + i * 20} ${10 + i * 16}" stroke="${['#3ac46a', '#fff', '#e0403a'][i]}" stroke-width="1.6" opacity=".7"/>`) +
    `<ellipse cx="100" cy="34" rx="12" ry="11" fill="${SILK}"/><rect x="95" y="50" width="10" height="5" fill="${WOOD}"/><ellipse cx="134" cy="22" rx="16" ry="9" fill="#6a8ab0"/><rect x="126" y="31" width="16" height="5" fill="${DWOOD}"/>`
};

/* Pip, on your shoulder: a nudge toward the next thing to do */
const nudge = f => !f.pods && !f.lift ? 'Pip: “Balloon’s flat. Those floating pods in the meadow are full of lift, but they fly off when you pick them. Tie them down first. You have a rope.”' :
  !f.lift ? 'Pip: “Put the pods in the balloon!”' :
  !f.spotted ? 'Pip: “Where are we even going? Have a look through the spyglass.”' :
  !f.flew ? 'Pip: “The waystone shows where things lie from here. Turn your sail to point the way the bell lies, then cast off. Top of a card is north, always.”' :
  !f.asked ? 'Pip: “Say hello to the elder. Politely. They are very small and very proud.”' :
  !f.found ? 'Pip: “Lay your chart over their wind-map. Line up Moss Isle and Bell Rock, and see where your little bell lands.”' :
  !f.lens ? 'Pip: “Tell the elder which wind holds Little Bell. Spell it.”' :
  !f.edge ? 'Pip: “West, the elder said. Turn the sail west and cast off.”' :
  !f.lensIn ? 'Pip: “The great lamp has no lens. You have one.”' :
  !f.lit ? 'Pip: “Light it!”' :
  'Pip: “Turn your chart over. The Guild signal is on the back.”';
const nm = c => /^(Pip|Elder)/.test(c.t) ? c.t : 'the ' + c.t.replace(/^The /, '').replace(/^./, x => x.toLowerCase());
const castOff = (g, want, go) => {
  const d = (+g.f.sail || 0) % 4;
  if (d !== want) return g.miss(d === 2 ? 'The south wind grabs the Thimble and spins it round a whirlwind, three times, and drops you back where you started, dizzy.' : `You sail ${DIRS[d]} for an hour, see nothing but cloud, and the wind brings you back.`);
  go();
};

/* ---------- story-only sounds ---------- */
SFX.gust = () => noise(0, 1.2, .2, 500, .5, 'bandpass', 1800);
SFX.chirp = () => [1800, 2400, 2100].forEach((f, i) => tone(f, i * .07, .08, 'square', .02));
SFX.whoosh = () => { noise(0, .6, .15, 2400, .6, 'bandpass', 700); tone(220, 0, .6, 'sine', .03, 440); };
SFX.bell = () => [392, 784, 1176].forEach((f, i) => tone(f, 0, 2.2 - i * .5, 'sine', .07 / (i + 1)));
SFX.flare = () => { noise(0, .4, .2, 3000, 1); [660, 990, 1320].forEach((f, i) => tone(f, .1 + i * .1, .5, 'sine', .04)); };
SFX.flap = () => [0, .12, .24].forEach(t => noise(t, .08, .1, 900, 1.2));

CardEscape.run({
  id: 'drifting-isles',
  title: 'The Drifting Isles',
  tagline: 'A sky-sailing adventure played with cards',
  logo: '<svg viewBox="0 0 64 56" aria-hidden="true"><ellipse cx="32" cy="20" rx="14" ry="13" fill="#e8705a" stroke="#b04a3a" stroke-width="2"/><path d="M24 32l3 9h10l3-9" stroke="#5a3a20" stroke-width="1.6" fill="none"/><rect x="26" y="41" width="12" height="6" rx="1" fill="#8a5a34"/><path d="M6 52h52" stroke="#9fd0ea" stroke-width="3" stroke-linecap="round"/></svg>',
  mistakeWord: 'gusts',
  mistakeNoun: 'weathered',
  ratingName: 'feathers',
  kinds: { bird: 'Companion' },
  par: { mistakes: 3, hints: 4, minutes: 20 },
  noEffect: (a, b) => b.t === 'Pip' ? `Pip pecks at ${nm(a)} and clicks disapprovingly.` : `You try ${nm(a)} with ${nm(b)}. Nothing happens, except that a cloud drifts by at knee height.`,

  ambienceVolume: 1.4,
  ambience: s => s.done ? [
    { id: 'breeze', type: 'noise', color: 'pink', filter: 'bandpass', freq: 700, gain: .04, swell: { rate: .08, depth: .5 } },
    { id: 'chime', type: 'drone', notes: [392, 494, 587], wave: 'sine', gain: .006, swell: { rate: .12, depth: .5 } }
  ] : [
    { id: 'wind', type: 'noise', color: 'pink', filter: 'bandpass', freq: s.sc === 'C' ? 380 : 600, q: .7, gain: s.sc === 'C' ? .08 : .05, swell: { rate: .07, depth: .6 }, sweep: { rate: .05, depth: .4 } },
    s.sc === 'A' && { id: 'birds', type: 'events', every: [2, 5], play: tone => { const b = 2200 + Math.random() * 900; [0, .1, .2].forEach((t, i) => tone(b - i * 150, t, .07, 'sine', .008)); } },
    s.sc === 'B' && { id: 'bells', type: 'events', every: [4, 9], play: tone => { const f = [392, 523, 659][Math.floor(Math.random() * 3)]; tone(f, 0, 2, 'sine', .01); tone(f * 2, 0, 1.2, 'sine', .004); } },
    s.sc === 'B' && { id: 'chatter', type: 'events', every: [1.5, 3.5], play: tone => [0, .08, .16].forEach(t => tone(900 + Math.random() * 500, t, .05, 'triangle', .004)) },
    s.sc === 'C' && { id: 'creak', type: 'events', every: [3, 7], play: (tone, noise) => noise(0, .4, .03, 300, 4) }
  ],

  start: { scene: 'A', dealt: [2, 3, 4, 5, 6, 7, 8, 9], hand: [6, 7, 8, 9], say: 'The storm is gone. So is everything you know. Your skiff, the Thimble, lies on a mossy island floating in cloud, and your chart is blank except for one word you wrote this morning: “here”.' },

  scenes: {
    A: { name: 'Moss Isle', cards: [2, 3, 4, 5], desc: 'A green island the size of a village green, floating in cloud: your skiff, a meadow of floating pods, an old waystone and a spyglass on a post.' },
    B: { name: 'Bell Rock', cards: [2, 11, 12], desc: 'A rock island hung with bells, home of the Kettle-folk: their elder, and their great woven wind-map.', open: s => s.f.flew,
      chapter: { kicker: 'Part two', title: 'Bell Rock', text: 'The Thimble bumps down on a ledge of grey rock, and a hundred small round faces peer at you over a hundred small round doorsteps. These are the Kettle-folk. A great bell booms once overhead. Pip whispers: “Be polite.”', art: A.pemm } },
    C: { name: 'The Edge', cards: [14, 15], desc: 'The western rim of the Drift, where the cloud falls away: an old Guild lighthouse, dark.', open: s => s.f.edge,
      chapter: { kicker: 'Part three', title: 'The Edge', text: 'West, and west, until the islands thin out and the cloud below you falls away into blue nothing. At the very rim stands a lighthouse, red and white, built by cartographers long ago and dark for years. Its lamp room has no lens.', art: A.lamp } }
  },

  cards: {
    2: { k: 'loc', t: 'The Thimble', art: A.thimble, d: s => (s.f.lift ? 'Your skiff, the Thimble, its balloon round and tugging at the ropes.' : 'Your skiff, the Thimble, with its balloon lying flat and empty across the moss.') + ` Its sail points ${DIRS[(+s.f.sail || 0) % 4]}.`, chip: s => s.f.lift && ['ok', 'Ready'] },
    3: { k: 'loc', t: 'Bloom meadow', art: A.meadow, d: s => s.f.pods ? 'The meadow, a few pods lighter.' : 'A meadow of tall stems, each with a pink pod at the top that is trying very hard to float away.', chip: s => s.f.pods && ['ok', 'Picked'] },
    4: { k: 'loc', t: 'Waystone', art: A.waystone, d: 'An old stone carved by travellers long ago: a wind rose, and around it, little signs for what lies in each direction from here. North is at the top.' },
    5: { k: 'loc', t: 'Spyglass', art: A.spyglass, d: s => s.f.spotted ? 'Through the spyglass: Bell Rock, and below it, drifting, a tiny island with a tiny bell.' : 'A brass spyglass on a post, pointing out over the cloud.', chip: s => s.f.spotted && ['ok', 'Charted'] },
    6: { k: 'bird', t: 'Pip', art: A.pip, d: 'Pip, your clockwork gull. Guild issue. Talks more than the manual says it should.' },
    7: { k: 'clue', t: 'Chart', art: A.chart, d: s => s.f.spotted ? 'Your chart, with Moss Isle, Bell Rock and a tiny island you are not sure of. It is drawn to Guild scale, with north at the top.' : 'Your chart. Almost blank: Moss Isle, and a compass rose.', back: { art: A.chartBack, d: 'The Guild’s note on the back of every chart.' },
      overlay: { on: 12, art: chartOverlay, start: { x: 18, y: -14, r: 270 }, tol: 4, prompt: 'Turn the chart so north is up, and line up your Moss Isle and Bell Rock with theirs.', ok: g => { g.f.found = 1; g.sfx('good'); g.say('Your Moss Isle sits on theirs, your Bell Rock on theirs, and your little cross for the tiny drifting island lands square in the middle of one woven wind: FENN.'); } } },
    8: { k: 'item', t: 'Sail', art: A.sail, d: s => `The Thimble’s little sail. Rotate this card to set it: the arrow shows where you will go, and the top of a card is always north. It points ${DIRS[(+s.f.sail || 0) % 4]}.`, turn: true,
      onTurn: (q, g) => { g.f.sail = q; g.sfx('flap'); g.say('The sail swings round. It points ' + DIRS[q] + '.'); } },
    9: { k: 'item', t: 'Rope', art: A.rope, d: 'A coil of good Guild rope.' },
    10: { k: 'item', t: 'Bloom pods', art: A.pods, d: 'Three bloom pods on a rope, full of something lighter than air.' },
    11: { k: 'loc', t: 'Elder Pemm', art: A.pemm, d: s => s.f.lens ? 'Elder Pemm, beaming. The Kettle-folk are already packing for a trip to Little Bell.' : 'Elder Pemm of the Kettle-folk, who comes up to your knee and has a voice like a teapot coming to the boil.', chip: s => s.f.lens && ['ok', 'Friend'] },
    12: { k: 'loc', t: 'Wind tapestry', art: A.tapestry, d: s => s.f.found ? 'The weavers’ wind-map, with your chart laid over it.' : 'A great woven map of the Drift, divided into named winds. Moss Isle and Bell Rock are on it, but not Little Bell: the weavers do not know where she went.', chip: s => s.f.found && ['ok', 'Found'] },
    13: { k: 'item', t: 'Storm lens', art: A.lens, d: 'A great glass lens, cut by the Kettle-folk. The lighthouse at the Edge was built for one just like it.' },
    14: { k: 'loc', t: 'Lamp room', art: A.lamp, d: s => s.f.lit ? 'The great lamp, burning behind its new lens.' : s.f.lensIn ? 'The great lamp, with its new lens, cold.' : 'The lamp room. The great lamp has an empty ring where its lens should be.', chip: s => s.f.lit ? ['ok', 'Lit'] : s.f.lensIn && ['', 'Lens in'] },
    15: { k: 'loc', t: 'Signal shutters', art: A.shutters, d: s => s.done ? 'The shutters, still clacking out the signal across the sky.' : 'Four coloured shutters around the lamp: green, white, red and blue. Open one, and the lamp shines that colour across the Drift.', chip: s => s.done && ['ok', 'Sent'] }
  },

  panels: {
    2: s => !s.done && (s.sc === 'A' && !s.f.flew ? { type: 'button', label: 'Cast off', run: g => {
      if (!g.f.lift) { g.sfx('nope'); return g.say('The balloon lies flat on the moss. The Thimble is going nowhere.'); }
      if (!g.f.spotted) { g.sfx('nope'); return g.say('Cast off to where? All you can see from here is cloud. Find something to sail to first.'); }
      castOff(g, 1, () => { g.sfx('whoosh'); g.f.flew = 1; g.scene('B'); g.deal([11, 12], false); g.say('The east wind fills the sail and the Thimble lifts away from Moss Isle. An hour later, a bell booms ahead of you.'); }); } } :
      s.sc === 'B' && !s.f.edge && { type: 'button', label: 'Cast off', run: g => {
        if (!g.f.lens) { g.sfx('nope'); return g.say('Elder Pemm stands in front of the Thimble with her arms folded. “Nobody goes to the Edge without a lens for the lamp.”'); }
        castOff(g, 3, () => { g.sfx('whoosh'); g.f.edge = 1; g.scene('C'); g.deal([14, 15], false); g.say('The evening wind carries you west, past Moss Isle, past the last little islands, to the Edge.'); }); } }),
    3: s => !s.f.pods && !s.f.lift && { type: 'button', label: 'Pick a pod', run: g => { g.sfx('whoosh'); g.say('You snap a stem. The pod shoots up out of your hand, over your head, and away into the sky. Pip laughs, which is unkind.'); } },
    5: s => !s.f.spotted && { type: 'button', label: 'Look through it', run: g => { g.sfx('click'); g.f.spotted = 1; g.say('There, through the cloud: an island of grey rock hung with bells, big as a castle. And nearer, drifting low, a tiny island with a single tiny bell. You mark them both on your chart.'); } },
    6: s => !s.done && { type: 'button', label: 'Ask Pip', run: g => { g.sfx('chirp'); g.say(nudge(g.f)); } },
    11: s => !s.f.asked ? { type: 'button', label: 'Greet the elder', run: g => { g.sfx('bell'); g.f.asked = 1; g.say('Elder Pemm looks you up and down. “A map-maker. Then make us a map. In the great storm our sister island, Little Bell, came loose and drifted off, and we cannot find her. Tell me which wind holds her, and the storm lens is yours.”'); } } :
      !s.f.lens && { type: 'code', chars: 'letters', answer: 'FENN', prompt: 'Which wind holds Little Bell? Spell its name.', tryLabel: 'Tell her', fail: 'Pemm shakes her head. “We searched that wind ourselves. She is not there.”',
        ok: g => { g.sfx('bell'); g.f.lens = 1; g.deal([13]); g.say('“FENN!” Elder Pemm rings a little bell of her own, and the whole rock rings back. She gives you a lens as wide as your arms. “For the lighthouse at the Edge. The Edge lies where the evening wind goes: west, from here.”'); } },
    14: s => !s.f.lit && { type: 'button', label: 'Light the lamp', run: g => {
      if (!g.f.lensIn) { g.sfx('nope'); return g.say('Without a lens, the lamp would just be a candle in a very big room.'); }
      g.sfx('flare'); g.f.lit = 1; g.say('You light the wick. The lens catches the flame and throws it, huge and gold, across the Drift.'); } },
    15: s => !s.done && (!s.f.lit ? { type: 'button', label: 'Open a shutter', run: g => { g.sfx('nope'); g.say('The lamp is dark. Coloured shutters on a dark lamp are just coloured shutters.'); } } :
      { type: 'sequence', prompt: 'Send the Guild signal, one colour at a time.', options: [{ id: 'blue', label: 'Open the blue shutter', sfx: 'flare' }, { id: 'red', label: 'Open the red shutter', sfx: 'flare' }, { id: 'white', label: 'Open the white shutter', sfx: 'flare' }, { id: 'green', label: 'Open the green shutter', sfx: 'flare' }], answer: ['green', 'white', 'red'],
        fail: 'The colours flash out across the Drift, and nothing answers. Not the Guild signal.',
        ok: g => { g.win(); } })
  },

  uses: {
    '9>3': g => { if (g.f.pods) return g.say('You have pods already.'); g.sfx('click'); g.f.pods = 1; g.deal([10]); g.say('You loop the rope round three stems and snap them. The pods leap upward and hang there, tugging, three pink balloons on a string.'); },
    '10>2': g => { g.sfx('whoosh'); g.f.lift = 1; g.drop(10); g.say('You stuff the pods into the balloon and pop them. It fills, round and red, and the Thimble rises an inch off the moss, straining at its rope.'); },
    '9>2': g => g.say('The Thimble is already tied down. It is the balloon that needs help.'),
    '7>4': g => g.say('The waystone shows what lies where from Moss Isle. Your chart agrees, once you have seen what is out there.'),
    '13>14': g => { if (g.f.lensIn) return g.say('The lens is in.'); g.sfx('click'); g.f.lensIn = 1; g.drop(13); g.say('The storm lens drops into its ring as if it had been waiting for years.'); },
    '13>15': g => g.say('The lens goes in the lamp, not the shutters.'),
    '8>2': g => g.say('The sail is the Thimble’s. Rotate the sail card to set it.')
  },

  hints: {
    3: ['The pods fly away when you pick them. Use the rope on the meadow.'],
    2: ['Put the bloom pods in the Thimble’s balloon.', 'Then look through the spyglass, set the sail, and cast off.'],
    5: ['Look through the spyglass to see what is out there.'],
    4: ['The waystone shows a bell to the east. Bell Rock is east of Moss Isle.', 'Rotate the sail card one quarter turn, so its arrow points east, then cast off from the Thimble.'],
    11: ['Greet the elder.', 'Lay your chart over the wind tapestry. North up; line up Moss Isle and Bell Rock.', 'Little Bell is in the wind called FENN.'],
    12: ['Lay your chart over the wind tapestry. North up; line up Moss Isle and Bell Rock.'],
    8: ['From Bell Rock, the Edge is west: rotate the sail until its arrow points left, then cast off.'],
    14: ['Put the storm lens in the lamp, then light it.'],
    15: ['Turn your chart over. The Guild signal is green, white, red.']
  },
  solved: { 3: s => s.f.pods || s.f.lift, 2: s => s.f.flew, 5: s => s.f.spotted, 4: s => s.f.flew, 11: s => s.f.lens, 12: s => s.f.found, 8: s => s.f.edge, 14: s => s.f.lit, 15: s => s.done },

  intro: {
    art: A.cover,
    title: 'The Drifting Isles',
    text: 'Past the edge of every Guild chart lies the Drift: islands that float in a sea of cloud and wander where the winds take them. Nobody maps the Drift. It will not stay still long enough. You are an apprentice cartographer, and last night a storm blew your little skiff, the Thimble, right into it. Now you will have to map your way out.',
    how: [
      ['M3 5h9v14H3zM12 9l6-3 3 12-6 3z', 'Tap a card to look closer. Some cards can be turned over, rotated, or laid over another card. The top of a card is always north.'],
      ['M4 12h12M12 6l6 6-6 6', 'Drag a card from your hand onto another card to use them together. Pip, your clockwork gull, has advice.'],
      ['M12 3a5 5 0 0 1 5 5c0 4-5 5-5 9 0-4-5-5-5-9a5 5 0 0 1 5-5z', 'Wrong moves count as gusts. Each hint adds one to your count.']
    ],
    button: 'Climb out of the Thimble'
  },
  end: {
    no: 16, title: 'Answered', art: A.home,
    text: 'Green, white, red, across the whole sky. For a long minute, nothing. Then, far to the west, a green light answers, and a white, and a red: a Guild skyship, turning toward you. By morning you are aboard, the Thimble swinging under its keel, and your chart is the first ever made of the Drift. It will be wrong by next week. You do not care. You were there.'
  }
});
