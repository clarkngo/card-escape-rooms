/*
  The House of Eternity: an ancient-Egypt tomb story for the Card Escape engine.
  1925. You are an archaeologist in a newly found pyramid of Takir, an invented pharaoh. A rockfall has
  sealed the way you came in. The puzzles draw on real Egyptian history and mythology: hieroglyph signs,
  the four sons of Horus and their canopic jars, the weighing of the heart, and Ra's light.
*/
const { rep } = CardEscape.h;
const { tone, noise, SFX } = CardEscape.audio;

const SAND = '#d9b47a', DSAND = '#a8834a', STONE = '#8a6a44', DARK = '#1a120a', LAPIS = '#1f3d7a', GOLD = '#e0b030', TURQ = '#2fa59a', OCHRE = '#a8442a', PAPY = '#eadbb2', INK = '#2a1e12';
const F = 'font-family="Marcellus, Georgia, serif"';
const B = 'font-family="Lora, Georgia, serif"';
const blocks = (c = STONE) => `<rect width="160" height="110" fill="${DARK}"/>` + rep(5, r => rep(5, k => `<rect x="${k * 34 + (r % 2) * 17 - 12}" y="${r * 22}" width="32" height="20" fill="${c}" opacity="${.45 + ((r * 5 + k * 3) % 4) / 10}"/>`));
const torch = (x, y) => `<path d="M${x - 2} ${y}h4l-1 16h-2z" fill="#5a3a1a"/><path d="M${x} ${y - 10}c-4 4-3 8 0 10 3-2 4-6 0-10z" fill="#f0a030"/><circle cx="${x}" cy="${y - 5}" r="12" fill="#f0a030" opacity=".14"/>`;

/* hieroglyph signs, drawn small at (x, y), roughly 14 px */
const GLY = {
  T: (x, y, c) => `<path d="M${x - 7} ${y + 4}a7 6 0 0 1 14 0z" fill="${c}"/>`, // bread loaf
  A: (x, y, c) => `<path d="M${x - 6} ${y + 6}l2-8c0-5 7-6 8-1l3 2-3 1 1 6z" fill="${c}"/>`, // vulture
  K: (x, y, c) => `<path d="M${x - 7} ${y - 2}h14a7 6 0 0 1-14 0z" fill="${c}"/><path d="M${x + 7} ${y - 2}c3 0 3 4 0 4" stroke="${c}" stroke-width="1.6" fill="none"/>`, // basket with handle
  I: (x, y, c) => `<path d="M${x} ${y + 7}V${y - 2}c0-5 4-7 4-7-1 4-2 6-4 8" stroke="${c}" stroke-width="1.8" fill="none"/>`, // flowering reed
  R: (x, y, c) => `<ellipse cx="${x}" cy="${y}" rx="8" ry="3.6" fill="${c}"/>`, // mouth
  M: (x, y, c) => `<path d="M${x - 4} ${y + 7}v-8c0-5 8-5 8 0v8z" fill="${c}"/><circle cx="${x - 1.5}" cy="${y - 1}" r="1.2" fill="${PAPY}"/><circle cx="${x + 1.5}" cy="${y - 1}" r="1.2" fill="${PAPY}"/>`, // owl
  N: (x, y, c) => `<path d="M${x - 8} ${y}l2-2 2 2 2-2 2 2 2-2 2 2 2-2 2 2" stroke="${c}" stroke-width="1.6" fill="none"/>`, // water
  B: (x, y, c) => `<path d="M${x - 2} ${y - 7}v10c0 2 2 3 8 3v-3h-5v-10z" fill="${c}"/>`, // foot
  W: (x, y, c) => `<circle cx="${x + 2}" cy="${y - 3}" r="3" fill="${c}"/><path d="M${x - 5} ${y + 5}c0-6 4-8 8-6l-1 6z" fill="${c}"/>`, // quail chick
  F: (x, y, c) => `<path d="M${x - 8} ${y + 3}c3-4 6 0 9-3s4-3 7-1" stroke="${c}" stroke-width="2" fill="none"/><path d="M${x + 6} ${y - 3}l2-3" stroke="${c}" stroke-width="1.4"/>` // horned viper
};
const NAME = ['T', 'A', 'K', 'I', 'R'];
/* the four sons of Horus, as heads */
const HEAD = {
  human: (x, y, c) => `<circle cx="${x}" cy="${y}" r="8" fill="${c}"/><path d="M${x - 9} ${y - 2}c0-12 18-12 18 0v10h-3v-8h-12v8h-3z" fill="${LAPIS}"/>`,
  baboon: (x, y, c) => `<circle cx="${x}" cy="${y - 1}" r="8" fill="${c}"/><ellipse cx="${x + 5}" cy="${y + 3}" rx="5" ry="4" fill="${c}"/><circle cx="${x - 2}" cy="${y - 3}" r="1.2" fill="${INK}"/><path d="M${x - 9} ${y - 6}c-3 4-3 8 0 11" stroke="${c}" stroke-width="3" fill="none"/>`,
  jackal: (x, y, c) => `<path d="M${x - 6} ${y + 7}l1-12-3-8 6 5 4-5 1 8 9 5-3 3-6-1-1 5z" fill="${c}"/><circle cx="${x + 2}" cy="${y - 1}" r="1.2" fill="${GOLD}"/>`,
  falcon: (x, y, c) => `<circle cx="${x}" cy="${y}" r="8" fill="${c}"/><path d="M${x + 6} ${y - 2}l6 2-5 3z" fill="${GOLD}"/><path d="M${x - 1} ${y - 1}l4 6" stroke="${GOLD}" stroke-width="1.4"/><circle cx="${x + 1}" cy="${y - 2}" r="1.4" fill="${GOLD}"/>`
};
const SONS = [['human', 'Imsety'], ['baboon', 'Hapy'], ['jackal', 'Duamutef'], ['falcon', 'Qebehsenuef']];

const A = {
  doorway: s => blocks() + `<rect x="46" y="10" width="68" height="90" fill="${s.f.door ? DARK : DSAND}"/>` + (s.f.door ? torch(80, 70) : `<rect x="60" y="13" width="40" height="88" rx="18" fill="none" stroke="${INK}" stroke-width="2"/>` + NAME.map((k, i) => { const y = 27 + i * 16; return `<g transform="translate(80 ${y}) scale(.8) translate(-80 ${-y})">${GLY[k](80, y, INK)}</g>`; }).join('') + `<path d="M56 104h48" stroke="${INK}" stroke-width="2"/>`) + torch(30, 40) + torch(130, 40),
  sandwall: s => blocks(SAND) + (s.f.wall ? `<rect x="10" y="14" width="140" height="82" fill="${PAPY}" opacity=".92"/>` + SONS.map(([h, n], i) => HEAD[h](30 + i * 34, 40, h === 'human' ? '#c08a5a' : h === 'falcon' ? '#4a6a8a' : h === 'jackal' ? '#2a2420' : '#8a7a5a') + `<path d="M${22 + i * 34} 52h16v30h-16z" fill="${[OCHRE, TURQ, LAPIS, GOLD][i]}" opacity=".8"/><text x="${30 + i * 34}" y="92" font-size="6.4" text-anchor="middle" fill="${INK}" ${B}>${n}</text>`).join('') : rep(18, i => `<path d="M${(i * 41) % 160} ${(i * 23) % 100}l14 6" stroke="${DSAND}" stroke-width="3" opacity=".6"/>`) + `<text x="80" y="60" font-size="8" text-anchor="middle" fill="${INK}" ${B} opacity=".6">painted plaster under the sand?</text>`),
  table: s => blocks() + `<rect x="24" y="60" width="112" height="10" fill="${SAND}"/><path d="M30 70v26M130 70v26" stroke="${SAND}" stroke-width="6"/>` + GLY.T(48, 54, DSAND) + `<path d="M60 58v-12l6-4 6 4v12z" fill="${OCHRE}"/>` + (s.f.took ? '' : `<circle cx="104" cy="44" r="12" fill="${GOLD}"/><circle cx="104" cy="44" r="8" fill="#f6d880"/><path d="M104 56v6" stroke="${GOLD}" stroke-width="3"/>`),
  pack: s => `<rect width="160" height="110" fill="${DARK}"/><rect y="86" width="160" height="24" fill="${DSAND}"/><path d="M48 90V40c0-14 64-14 64 0v50z" fill="#6a5a3a"/><path d="M58 40h44v18H58z" fill="#5a4a2a"/><path d="M80 40v18" stroke="#3a2a1a" stroke-width="2"/>` + (s.f.pack ? `<path d="M58 40c0-6 44-6 44 0" fill="${DARK}"/>` : '') + `<path d="M120 90l10-30 6 2-8 28z" fill="#8a8a8a"/>`,
  brush: () => `<rect width="160" height="110" fill="${DARK}"/><path d="M40 80l70-50" stroke="#8a6a44" stroke-width="6" stroke-linecap="round"/><path d="M110 30l18-12 4 6-16 12z" fill="#d8c8a0"/>` + rep(6, i => `<path d="M${114 + i * 3} ${24 - i * 2}l8-6" stroke="#bfae84" stroke-width="1.2"/>`),
  notebook: () => `<rect width="160" height="110" fill="${PAPY}"/><text x="80" y="15" font-size="8" text-anchor="middle" fill="${OCHRE}" ${F}>SIGNS FOR SPELLING NAMES</text>` + ['M', 'R', 'N', 'A', 'F', 'K', 'B', 'I', 'W', 'T'].map((k, i) => { const x = 22 + (i % 5) * 29, y = 38 + (i / 5 | 0) * 34; return GLY[k](x, y, INK) + `<text x="${x}" y="${y + 18}" font-size="8" text-anchor="middle" fill="${OCHRE}" ${B}>${k}</text>`; }).join('') + `<text x="150" y="105" font-size="5.6" text-anchor="end" fill="${OCHRE}" ${B}>(more on the back)</text>`,
  notebookBack: () => `<rect width="160" height="110" fill="${PAPY}"/>` + ['Canopic shrines: each son of Horus', 'guards one direction.', '   Hapy ........ north', '   Duamutef .... east', '   Imsety ...... south', '   Qebehsenuef . west', 'Read the shrine from the north,', 'sunwise (N, E, S, W).'].map((t, i) => `<text x="12" y="${18 + i * 11.5}" font-size="7.2" fill="${INK}" ${B}>${t}</text>`).join(''),
  mirror: () => `<rect width="160" height="110" fill="${DARK}"/><circle cx="80" cy="46" r="30" fill="${GOLD}"/><circle cx="80" cy="46" r="24" fill="#f6d880"/><path d="M64 34c8-8 20-8 28-2" stroke="#fff6cc" stroke-width="3" fill="none" opacity=".8"/><path d="M80 76v20M72 96h16" stroke="${GOLD}" stroke-width="5"/>`,
  sarcophagus: s => blocks() + `<path d="M40 100l8-80c0-10 64-10 64 0l8 80z" fill="${GOLD}"/><path d="M52 34c0-12 56-12 56 0v14H52z" fill="${LAPIS}"/><circle cx="80" cy="34" r="10" fill="#c08a5a"/><path d="M60 60h40M58 72h44M56 84h48" stroke="${OCHRE}" stroke-width="2"/>` + (s.f.beam ? `<path d="M150 0L84 50" stroke="#fff2b0" stroke-width="6" opacity=".7"/><circle cx="82" cy="52" r="10" fill="#fff2b0" opacity=".6"/>` : ''),
  shrine: s => blocks() + `<rect x="24" y="14" width="112" height="84" fill="${GOLD}"/><rect x="30" y="20" width="100" height="72" fill="${DARK}"/>` + ['N', 'E', 'S', 'W'].map((d, i) => `<rect x="${36 + i * 24}" y="34" width="18" height="44" fill="#2a1e12"/><text x="${45 + i * 24}" y="30" font-size="7" text-anchor="middle" fill="${GOLD}" ${F}>${d}</text>` + (s.f.jars ? `<path d="M${38 + i * 24} 76l2-26h10l2 26z" fill="${SAND}"/>` + HEAD[['baboon', 'jackal', 'human', 'falcon'][i]](45 + i * 24, 46, '#8a6a44').replace(/r="8"/g, 'r="5"') : '')).join(''),
  scales: s => blocks() + `<path d="M80 96V24" stroke="${GOLD}" stroke-width="4"/><path d="M40 ${s.f.scales ? 36 : 46}L120 ${s.f.scales ? 36 : 26}" stroke="${GOLD}" stroke-width="3"/><path d="M40 ${s.f.scales ? 36 : 46}v12M120 ${s.f.scales ? 36 : 26}v12" stroke="${GOLD}" stroke-width="1.4"/><path d="M28 ${s.f.scales ? 48 : 58}h24l-4 6H32zM108 ${s.f.scales ? 48 : 38}h24l-4 6h-16z" fill="${GOLD}"/><path d="M36 ${s.f.scales ? 46 : 56}c0-6 8-6 8 0z" fill="${OCHRE}"/>` + (s.f.scales ? `<path d="M120 46c-2-8 0-14 2-16 2 2 2 8-2 16z" fill="#f2f0e8"/>` : '') + HEAD.jackal(80, 76, '#2a2420'),
  shaft: s => blocks() + `<path d="M60 0h40l-6 60H66z" fill="${s.f.shaft ? '#f6e2a0' : '#3a2a1a'}"/>` + (s.f.shaft ? `<path d="M80 0v60" stroke="#fff6cc" stroke-width="10" opacity=".5"/>` : `<rect x="60" y="40" width="40" height="22" fill="${STONE}"/>`) + (s.f.mirror ? `<circle cx="80" cy="74" r="12" fill="${GOLD}"/><circle cx="80" cy="74" r="8" fill="#f6d880"/><path d="M80 74L148 86" stroke="#fff2b0" stroke-width="${s.f.shaft ? 4 : 0}" opacity=".8"/>` : '') + `<text x="80" y="104" font-size="6" text-anchor="middle" fill="${PAPY}" ${B}>${s.f.mirror ? 'the mirror turns on its stand' : 'light falls here at noon'}</text>`,
  feather: () => `<rect width="160" height="110" fill="${DARK}"/><path d="M84 96c-8-30-2-66 8-82 6 18 4 54-8 82z" fill="#f2f0e8"/><path d="M84 96c2-30 4-56 8-82" stroke="${GOLD}" stroke-width="1.4"/><text x="40" y="60" font-size="7" fill="${GOLD}" ${F}>MA’AT</text>`,
  cover: () => `<rect width="160" height="110" fill="#f0c070"/><circle cx="122" cy="26" r="14" fill="#fff2c0"/><path d="M0 110V88h160v22z" fill="${DSAND}"/><path d="M30 88L80 24l50 64z" fill="${SAND}"/><path d="M80 24l50 64H80z" fill="${DSAND}"/><rect x="74" y="74" width="12" height="14" fill="${DARK}"/>` + GLY.R(80, 50, OCHRE),
  out: () => `<rect width="160" height="110" fill="#f6d890"/><circle cx="34" cy="30" r="16" fill="#fff2c0"/><path d="M0 110V84h160v26z" fill="${DSAND}"/><path d="M70 84L110 34l40 50z" fill="${SAND}"/><path d="M110 34l40 50h-40z" fill="${DSAND}"/><path d="M44 96l6-20h4l6 20z" fill="${INK}"/><circle cx="52" cy="72" r="4" fill="${INK}"/><path d="M40 66h24" stroke="${INK}" stroke-width="3"/>`
};

/* ---------- story-only sounds ---------- */
SFX.grind = () => { noise(0, 1.6, .35, 200, .8, 'lowpass', 120); tone(48, 0, 1.6, 'sawtooth', .04, 40); };
SFX.sandfall = () => noise(0, 2, .12, 5000, .4, 'highpass', 2000);
SFX.ra = () => [294, 370, 440, 587, 740].forEach((f, i) => tone(f, i * .1, 2.2, 'sine', .06));
SFX.jar = () => { tone(420, 0, .25, 'triangle', .06, 380); noise(0, .05, .2, 1200, 2); };

CardEscape.run({
  id: 'house-of-eternity',
  title: 'The House of Eternity',
  tagline: 'An escape room played with cards',
  logo: '<svg viewBox="0 0 64 56" aria-hidden="true"><path d="M6 52L32 8l26 44z" fill="#d9b47a"/><path d="M32 8l26 44H32z" fill="#a8834a"/><circle cx="50" cy="12" r="6" fill="#e0b030"/></svg>',
  mistakeWord: 'curses',
  mistakeNoun: 'woken',
  ratingName: 'scarabs',
  par: { mistakes: 2, hints: 3, minutes: 20 },
  noEffect: (a, b) => `You try the ${a.t.toLowerCase()} on the ${b.t.toLowerCase()}. Three thousand years of silence say nothing.`,

  // Background sound: layers chosen from the game state (see engine.js, "ambience").
  ambienceVolume: 1.8,
  ambience: s => s.done ? [
    { id: 'desert', type: 'noise', color: 'pink', filter: 'bandpass', freq: 700, q: .8, gain: .07, swell: { rate: .07, depth: .6 }, sweep: { rate: .05, depth: .5 } }
  ] : [
    { id: 'stone', type: 'noise', color: 'brown', freq: 180, gain: .08 },
    { id: 'torches', type: 'events', every: [.15, .7], play: (tone, noise) => noise(0, .025, .015 + Math.random() * .03, 1800 + Math.random() * 2000, 1.5) },
    { id: 'sand', type: 'events', every: [6, 14], play: (tone, noise) => noise(0, 1.4 + Math.random(), .05, 5200, .5, 'highpass', 2500) },
    s.sc === 'A' && { id: 'wind', type: 'noise', color: 'pink', filter: 'bandpass', freq: 500, q: 1.4, gain: .02, sweep: { rate: .05, depth: .5 }, swell: { rate: .09, depth: .7 } },
    s.sc === 'B' && { id: 'tomb', type: 'drone', notes: [73.4, 110], wave: 'triangle', freq: 400, gain: .02, swell: { rate: .05, depth: .5 } },
    s.sc === 'B' && s.f.shaft && { id: 'light', type: 'drone', notes: [294, 370, 440], wave: 'sine', freq: 1500, gain: s.f.beam ? .01 : .005, swell: { rate: .1, depth: .4 } }
  ],

  start: { scene: 'A', dealt: [2, 3, 4, 5], say: 'The rockfall has sealed the passage behind you. Your torch, your pack, and a door with a name on it.' },

  scenes: {
    A: { name: 'Antechamber', cards: [2, 3, 4, 5], desc: 'Torchlight on painted stone, drifts of sand, and a sealed doorway carved with a cartouche.' },
    B: { name: 'Burial chamber', cards: [10, 11, 12, 13], desc: 'A gold sarcophagus, a gilded shrine, a pair of scales, and a shaft cut up toward the sky.', open: s => s.f.door }
  },

  cards: {
    2: { k: 'loc', t: 'Sealed doorway', art: A.doorway, d: s => s.f.door ? 'Open onto the burial chamber.' : 'A plastered doorway carved with an oval cartouche: the king’s name in five signs. Above it: SPEAK MY NAME AND ENTER.', chip: s => s.f.door ? ['ok', 'Open'] : ['', 'Sealed'] },
    3: { k: 'loc', t: 'Sand-drifted wall', art: A.sandwall, d: s => s.f.wall ? 'A painting of four figures with different heads, each named.' : 'Sand has blown in against this wall. There is colour underneath.', chip: s => s.f.wall && ['ok', 'Cleared'] },
    4: { k: 'loc', t: 'Offering table', art: A.table, d: s => s.f.took ? 'Bread, beer jars, and an empty stand.' : 'Stone loaves, beer jars, and a polished bronze mirror on a stand.', chip: s => s.f.took && ['ok', 'Taken'] },
    5: { k: 'loc', t: 'Your pack', art: A.pack, d: s => s.f.pack ? 'Water, chalk, a spare shirt.' : 'Your expedition pack, dropped when the roof came down.', chip: s => s.f.pack && ['ok', 'Searched'] },
    6: { k: 'item', t: 'Soft brush', art: A.brush, d: 'An archaeologist’s brush, for sand and dust.' },
    7: { k: 'clue', t: 'Field notebook', art: A.notebook, d: 'Your notebook. The front page is a chart of hieroglyph signs used to spell names, with the sound of each.', back: { art: A.notebookBack, d: 'Your notes on canopic shrines.' } },
    9: { k: 'item', t: 'Bronze mirror', art: A.mirror, d: 'A mirror of polished bronze, still bright. In a tomb, mirrors were used to bring sunlight inside.' },
    10: { k: 'loc', t: 'Sarcophagus', art: A.sarcophagus, d: s => s.f.beam ? 'Sunlight blazes on the gold face. The lid has shifted in its groove.' : 'The king’s gold coffin, lid sealed. A sun disk is carved over the face.', chip: s => s.f.beam && ['ok', 'Lit'] },
    11: { k: 'loc', t: 'Canopic shrine', art: A.shrine, d: s => s.f.jars ? 'Four jars in four niches, each under its guardian.' : 'A gilded shrine with four empty niches marked N, E, S, W. Four jars stand beside it, their lids carved as heads.', chip: s => s.f.jars && ['ok', 'Complete'] },
    12: { k: 'loc', t: 'Scales of judgement', art: A.scales, d: s => s.f.scales ? 'The scales hang level: heart against feather.' : 'A great balance. On one pan, a heart of red stone. The other pan is empty and high.', chip: s => s.f.scales ? ['ok', 'Level'] : ['', 'Uneven'] },
    13: { k: 'loc', t: 'Sun shaft', art: A.shaft, turn: true, d: s => s.f.beam ? 'The mirror throws the sunbeam onto the sarcophagus.' : s.f.mirror ? 'The mirror is on its stand in the light. Turn the card to aim it.' : s.f.shaft ? 'Noon light pours down the shaft and pools on the floor.' : 'A narrow shaft rising toward the sky, blocked by a stone slab.',
      onTurn: (q, g) => {
        if (!g.f.mirror || !g.f.shaft || g.f.beam) return;
        if (q === 1) { g.f.beam = 1; g.sfx('ra'); g.say('The beam swings across the chamber and lands on the gold face of the king. Something in the sarcophagus clicks.'); }
        else g.say('The beam strikes the wall. Keep turning.');
      } },
    14: { k: 'item', t: 'Feather of Ma’at', art: A.feather, d: 'A white ostrich feather of carved stone, the sign of truth and balance.' }
  },

  panels: {
    5: s => !s.f.pack && { type: 'button', label: 'Search the pack', run: g => { g.f.pack = 1; g.deal([6, 7]); g.say('Your brush and your field notebook. The notebook opens at your chart of signs.'); } },
    4: s => !s.f.took && { type: 'button', label: 'Take the mirror', run: g => { g.f.took = 1; g.deal([9]); g.say('The mirror comes off its stand. It still throws your torchlight back, three thousand years later.'); } },
    2: s => s.f.door ? s.sc === 'A' && { type: 'goto', label: 'Enter the burial chamber', scene: 'B' } : { type: 'code', chars: 'letters', answer: 'TAKIR', prompt: 'Speak the king’s name.', fail: 'Sand hisses down from the ceiling. That is not his name.', ok: g => { g.sfx('grind'); g.f.door = 1; g.scene('B'); g.deal([10, 11, 12, 13], false); g.say('“Takir.” The plaster cracks and the doorway grinds open. Beyond: gold.'); } },
    11: s => !s.f.jars && { type: 'sequence', prompt: 'Set the jars in the niches, starting from north and going sunwise.', options: [{ id: 'human', label: 'Human head', sfx: 'jar' }, { id: 'baboon', label: 'Baboon head', sfx: 'jar' }, { id: 'jackal', label: 'Jackal head', sfx: 'jar' }, { id: 'falcon', label: 'Falcon head', sfx: 'jar' }], answer: ['baboon', 'jackal', 'human', 'falcon'], fail: 'A jar rocks in its niche and a lid cracks. Something in the dark exhales. Wrong guardian, wrong place.', ok: g => { g.sfx('good'); g.f.jars = 1; g.deal([14]); g.say('The fourth jar settles. A panel in the shrine slides open: inside lies a white stone feather.'); } },
    10: s => !s.done && { type: 'button', label: 'Push the lid', run: g => {
      if (!g.f.beam) { g.sfx('nope'); return g.say('It won’t move. The sun disk over the face looks as if it is waiting for something.'); }
      g.sfx('grind'); g.say('The lid slides aside. The coffin is empty: under it, steps go down into the workers’ tunnel, and a cool breath of outside air.'); g.win();
    } }
  },

  uses: {
    '6>3': g => { g.sfx('sandfall'); g.f.wall = 1; g.say('You brush the sand away. Underneath, a painting: four figures with the heads of a man, a baboon, a jackal and a falcon, each with a name.'); },
    '14>12': g => { g.sfx('grind'); g.f.scales = 1; g.f.shaft = 1; g.drop(14); g.say('The heart weighs no more than the feather. The pans settle level, and with a long grinding the slab across the sun shaft slides back. Light pours in.'); },
    '9>12': g => { g.sfx('bad'); g.miss('The scales lurch and the heart crashes down. Something in the dark laughs. Only truth goes on that pan.'); },
    '9>13': g => {
      if (!g.f.shaft) { g.sfx('nope'); return g.say('There is no light here yet. The shaft is blocked.'); }
      g.sfx('turn'); g.f.mirror = 1; g.drop(9); g.say('You set the mirror on the stand in the pool of light. Now turn it to aim the beam.');
    },
    '6>10': g => { g.sfx('nope'); g.say('You brush the dust off the gold face. He looks back at you, patient.'); }
  },

  hints: {
    5: ['Search your pack.'],
    2: ['The cartouche shows the king’s name in five signs. Your notebook has a chart of signs and their sounds.', 'Top to bottom: bread, vulture, basket, reed, mouth.', 'T, A, K, I, R. The name is TAKIR.'],
    3: ['There is colour under the sand. Use the brush on the wall.'],
    4: ['Take the mirror. You will need light later.'],
    11: ['The wall painting names the four sons of Horus by their heads. Your notebook says which direction each guards.', 'North is Hapy (baboon), east Duamutef (jackal), south Imsety (human), west Qebehsenuef (falcon).', 'Baboon, jackal, human, falcon.'],
    12: ['The heart must be weighed against the feather of truth.', 'Use the Feather of Ma’at on the scales.'],
    13: ['Take the bronze mirror from the offering table and set it in the light.', 'Then open the sun shaft and rotate it once to aim the beam at the sarcophagus.'],
    10: ['The sun disk over the face is waiting for sunlight. Aim the mirror at it, then push the lid.']
  },
  solved: { 5: s => s.f.pack, 4: s => s.f.took, 2: s => s.f.door, 3: s => s.f.wall, 11: s => s.f.jars, 12: s => s.f.scales, 13: s => s.f.beam, 10: s => s.done },

  intro: {
    art: A.cover,
    title: 'The House of Eternity',
    text: 'Egypt, 1925. Your dig has found the lost pyramid of Takir, a king no list remembers. On the first morning inside, the roof of the entrance passage came down behind you. Your team is digging from outside, but the air will not last that long. The builders of this house left their own way out, for those who knew the old signs.',
    how: [
      ['M3 5h9v14H3zM12 9l6-3 3 12-6 3z', 'Tap a card to look closer. Some cards can be turned over or rotated.'],
      ['M4 12h12M12 6l6 6-6 6', 'Drag a card from your hand onto another card to use them together.'],
      ['M12 3a5 5 0 0 1 5 5c0 4-5 5-5 9 0-4-5-5-5-9a5 5 0 0 1 5-5z', 'Wrong moves wake curses. Each hint adds one to your count.']
    ],
    button: 'Light your torch'
  },
  end: {
    no: 15, title: 'Daylight', art: A.out,
    text: 'The workers’ tunnel comes up behind a fallen block on the far side of the pyramid, and you crawl out into blazing afternoon. Your team is still digging at the front, and they nearly drop their shovels when you walk round the corner. Your notebook has one more name in it now. Takir, a king no list remembered, until today.'
  }
});
