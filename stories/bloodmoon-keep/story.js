/*
  Bloodmoon Keep: a gothic castle climb for the Card Escape engine.
  You are a hunter with a chain whip, sent up the mountain to Count Malvoren's keep.
  When the clocktower bells finish tolling midnight under the blood moon, he rises for a hundred years.
  Climb, stop the clock, and end it.
*/
const { rep } = CardEscape.h;
const { tone, noise, SFX } = CardEscape.audio;

const STONE = '#3a2f3a', DST = '#241c26', MOON = '#c8223a', GOLD = '#d4a640', BONE = '#efe3d6', PURP = '#4a1d5e', WAX = '#f3ead2', SILVER = '#c9ced6';
const GOTH = 'font-family="Grenze Gotisch, UnifrakturCook, serif"';
const hall = () => `<rect width="160" height="110" fill="${DST}"/>` + rep(6, r => rep(9, c => `<rect x="${c * 20 - (r % 2) * 10}" y="${r * 16}" width="19" height="15" fill="${STONE}" opacity="${.6 + ((r * 3 + c) % 4) * .1}"/>`)) + `<rect y="94" width="160" height="16" fill="#160f18"/>`;
const flame = (x, y, s = 1) => `<path d="M${x} ${y - 9 * s}c4 4 4 9 0 9s-4-5 0-9z" fill="${GOLD}"/><path d="M${x} ${y - 5 * s}c2 2 2 5 0 5s-2-3 0-5z" fill="#fff3c0"/>`;

const A = {
  candelabra: s => hall() + `<path d="M80 94V40M56 54h48M56 54v-10M104 54v-10M80 40v-6" stroke="${GOLD}" stroke-width="3" fill="none"/><path d="M68 94h24" stroke="${GOLD}" stroke-width="4"/>` + [[56, 44], [80, 34], [104, 44]].map(([x, y]) => `<rect x="${x - 3}" y="${y - 12}" width="6" height="12" fill="${WAX}"/>` + (s.f.candle ? '' : flame(x, y - 12))).join('') + (s.f.candle ? `<path d="M76 98l4-6 4 6z" fill="${SILVER}"/>` : ''),
  portrait: () => hall() + `<rect x="42" y="6" width="76" height="86" fill="${GOLD}"/><rect x="48" y="12" width="64" height="74" fill="#2a1020"/><path d="M58 86c0-20 10-30 22-30s22 10 22 30z" fill="#0e0810"/><path d="M62 70l18 8 18-8-6 16H68z" fill="${MOON}"/><circle cx="80" cy="40" r="12" fill="#e4d6d0"/><path d="M68 36c2-12 22-12 24 0l-4-8-8 4-8-4z" fill="#0e0810"/><circle cx="76" cy="40" r="1.6" fill="${MOON}"/><circle cx="84" cy="40" r="1.6" fill="${MOON}"/><path d="M77 47l1.4 3 1.4-3M80 47l1.4 3 1.4-3" fill="#fff"/><text x="80" y="102" font-size="7" text-anchor="middle" fill="${GOLD}" ${GOTH}>Count Malvoren</text>`,
  portraitBack: () => `<rect width="160" height="110" fill="#5a4636"/>` + rep(9, i => `<path d="M0 ${i * 12 + 6}h160" stroke="#4a3828" stroke-width="2"/>`) + `<rect x="24" y="16" width="112" height="76" fill="${BONE}" transform="rotate(-2 80 54)"/><text x="80" y="34" font-size="7" text-anchor="middle" fill="#2a1020" ${GOTH} transform="rotate(-2 80 54)">My lord rose at a quarter to midnight.</text><text x="80" y="48" font-size="7" text-anchor="middle" fill="#2a1020" ${GOTH} transform="rotate(-2 80 54)">Set the great clock to his hour</text><text x="80" y="62" font-size="7" text-anchor="middle" fill="#2a1020" ${GOTH} transform="rotate(-2 80 54)">and the bells will forget him.</text><text x="80" y="82" font-size="13" text-anchor="middle" fill="${MOON}" ${GOTH} transform="rotate(-2 80 54)">23 : 45</text>`,
  portcullis: s => hall() + `<path d="M36 94V30a44 44 0 0 1 88 0v64z" fill="#0e0810"/>` + (s.f.gate ? `<path d="M36 26h88" stroke="#6a6470" stroke-width="5"/>` + rep(7, i => `<path d="M${42 + i * 12} 22v10" stroke="#6a6470" stroke-width="3"/>`) : rep(7, i => `<path d="M${42 + i * 12} 16v78" stroke="#6a6470" stroke-width="3.5"/>`) + rep(4, i => `<path d="M38 ${34 + i * 16}h84" stroke="#6a6470" stroke-width="2.5"/>`) + `<rect x="122" y="56" width="12" height="16" rx="2" fill="${GOLD}"/><circle cx="128" cy="62" r="2" fill="#0e0810"/>`) + `<circle cx="128" cy="14" r="8" fill="${MOON}" opacity=".8"/>`,
  armour: s => hall() + (s.f.armour ? `<path d="M40 94l10-10 14 6 10-14 12 12 14-8 14 14z" fill="#8a8f9a"/><circle cx="60" cy="86" r="8" fill="#9aa0ac"/><path d="M100 92l20-30" stroke="#8a8f9a" stroke-width="3"/>` : `<path d="M66 94V64h28v30z" fill="#7a7f8a"/><path d="M62 66c0-16 8-22 18-22s18 6 18 22z" fill="#9aa0ac"/><rect x="70" y="24" width="20" height="22" rx="6" fill="#9aa0ac"/><path d="M72 34h16" stroke="#160f18" stroke-width="2"/><circle cx="78" cy="34" r="1.2" fill="${MOON}"/><path d="M58 62l-8 26M102 62l12-40" stroke="#9aa0ac" stroke-width="6" stroke-linecap="round"/><path d="M114 22l-4-14 8 2z" fill="${SILVER}"/>`),
  whip: () => `<rect width="160" height="110" fill="#1d1420"/><rect x="18" y="72" width="30" height="10" rx="4" fill="#6b3a1a" transform="rotate(-30 33 77)"/><path d="M44 66c20-20 40 10 60-10s30-6 40-30" stroke="${SILVER}" stroke-width="3" fill="none" stroke-dasharray="4 2"/><circle cx="144" cy="26" r="3" fill="${SILVER}"/>`,
  holy: () => `<rect width="160" height="110" fill="#1d1420"/><path d="M70 28h20v10l12 16v34H58V54l12-16z" fill="#bfe3ff" opacity=".85"/><rect x="72" y="20" width="16" height="10" fill="#8a6a3a"/><path d="M80 56v18M72 62h16" stroke="#fff" stroke-width="3"/><circle cx="80" cy="70" r="30" fill="#bfe3ff" opacity=".1"/>`,
  key: () => `<rect width="160" height="110" fill="#1d1420"/><circle cx="52" cy="55" r="14" fill="none" stroke="#6a6470" stroke-width="7"/><rect x="64" y="51" width="56" height="8" rx="2" fill="#6a6470"/><rect x="106" y="58" width="6" height="14" fill="#6a6470"/><rect x="114" y="58" width="6" height="9" fill="#6a6470"/>`,
  clock: s => `<rect width="160" height="110" fill="#1d1420"/><circle cx="80" cy="55" r="46" fill="${BONE}" stroke="${GOLD}" stroke-width="4"/>` + ['XII', 'III', 'VI', 'IX'].map((n, i) => `<text x="${80 + Math.sin(i * 1.5708) * 36}" y="${58 - Math.cos(i * 1.5708) * 36}" font-size="9" text-anchor="middle" fill="#2a1020" ${GOTH}>${n}</text>`).join('') + (s.f.clock ? `<path d="M80 55l-26 0M80 55l-2 -34" stroke="#2a1020" stroke-width="3" stroke-linecap="round"/>` : `<path d="M80 55l14 -22M80 55l0 -36" stroke="#2a1020" stroke-width="3" stroke-linecap="round"/>`) + `<circle cx="80" cy="55" r="4" fill="${GOLD}"/>` + (s.f.gears ? '' : `<path d="M44 20l72 70" stroke="${MOON}" stroke-width="1.4" opacity=".6"/>`),
  gears: s => `<rect width="160" height="110" fill="#160f18"/>` + [[44, 40, 22], [92, 56, 16], [124, 30, 12], [70, 86, 14]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${s.f.gears ? GOLD : '#7a6a48'}"/>` + rep(10, i => `<rect x="${x - 3}" y="${y - r - 4}" width="6" height="6" fill="${s.f.gears ? GOLD : '#7a6a48'}" transform="rotate(${i * 36} ${x} ${y})"/>`) + `<circle cx="${x}" cy="${y}" r="${r * .3}" fill="#160f18"/>`).join(''),
  coffin: s => `<rect width="160" height="110" fill="#1d1420"/><rect x="0" y="0" width="160" height="110" fill="${MOON}" opacity=".12"/><path d="M50 100l-10-40 14-48h52l14 48-10 40z" fill="#2a1020" stroke="${GOLD}" stroke-width="2"/>` + (s.done ? `<path d="M50 100l-10-40 14-48" stroke="${BONE}" stroke-width="1" fill="none" opacity=".5"/>` : `<path d="M80 30v40M68 44h24" stroke="${GOLD}" stroke-width="4"/>`) + (s.f.clock ? '' : `<circle cx="80" cy="56" r="40" fill="${MOON}" opacity=".08"/>`),
  cover: () => `<rect width="160" height="110" fill="#1d0a14"/><circle cx="110" cy="34" r="22" fill="${MOON}"/><path d="M20 110V60l10-6v-14l8-6 8 6v14l10 6V40l12-10 12 10v20l10-4V24l10-12 10 12v40l12 6v40z" fill="#0b050a"/>` + [[58, 56], [74, 40], [98, 34], [102, 62]].map(([x, y]) => `<rect x="${x}" y="${y}" width="4" height="7" fill="${GOLD}"/>`).join('') + rep(4, i => `<path d="M${30 + i * 18} ${20 + (i % 2) * 8}l4 3 4-3" stroke="#0b050a" stroke-width="1.6" fill="none"/>`),
  dawn: () => `<rect width="160" height="110" fill="#f2b6a0"/><circle cx="40" cy="78" r="24" fill="#ffe0b0"/><path d="M60 110V70l10-6V50l8-6 8 6v14l10 6V54l12-10 12 10v56z" fill="#5a3a4a" opacity=".7"/><path d="M60 110V80l10-6 10 6 10-10 10 8 12-6 12 6 6 22z" fill="#3a2430"/>` + rep(6, i => `<path d="M${100 + i * 8} ${30 + i * 3}l3 2 3-2" stroke="#3a2430" stroke-width="1" fill="none"/>`)
};

/* ---------- story-only sounds ---------- */
SFX.whip = () => { noise(0, .1, .7, 5000, 1, 'highpass', 2000); tone(1200, 0, .06, 'square', .03, 400); };
SFX.toll = () => [0, 1.2].forEach(t => [196, 392, 466, 587].forEach((f, i) => tone(f, t, 2.4 - i * .4, 'sine', .08 / (i + 1))));
SFX.clank = () => { noise(0, .4, .5, 1800, 3, 'bandpass', 700); tone(160, 0, .3, 'square', .04, 90); };
SFX.sizzle = () => noise(0, 1.4, .35, 4000, .8, 'highpass', 1500);
SFX.shriek = () => { tone(900, 0, 1.4, 'sawtooth', .05, 3000); noise(0, 1.4, .25, 3000, 1.5, 'bandpass', 600); };

CardEscape.run({
  id: 'bloodmoon-keep',
  title: 'Bloodmoon Keep',
  tagline: 'An escape room played with cards',
  logo: '<svg viewBox="0 0 64 56" aria-hidden="true"><circle cx="40" cy="18" r="12" fill="#c8223a"/><path d="M6 56V30l6-4v-8l6-4 6 4v8l6 4V20l8-6 8 6v36z" fill="#efe3d6"/></svg>',
  mistakeWord: 'bells',
  mistakeNoun: 'tolled',
  ratingName: 'stakes',
  par: { mistakes: 2, hints: 3, minutes: 20 },
  noEffect: (a, b) => `You try the ${a.t.toLowerCase()} on the ${b.t.toLowerCase()}. High above, the bell tolls again.`,

  // Background sound: layers chosen from the game state (see engine.js, "ambience").
  ambienceVolume: 2,
  ambience: s => [
    { id: 'wind', type: 'noise', color: 'pink', filter: 'bandpass', freq: 650, q: 1.2, gain: .05, swell: { rate: .07, depth: .6 }, sweep: { rate: .05, depth: .5 } },
    !s.done && { id: 'organ', type: 'drone', notes: [73.4, 110, 146.8, 174.6], wave: 'sawtooth', freq: 520, gain: .01, swell: { rate: .04, depth: .4 } },
    s.sc === 'A' && { id: 'candles', type: 'events', every: [.3, 1], play: (tone, noise) => noise(0, .03, .02, 1800, 1) },
    s.sc === 'B' && !s.f.clock && { id: 'tick', type: 'events', every: [1, 1], play: (tone, noise) => noise(0, .04, .16, 1400, 4) },
    s.sc === 'B' && !s.f.clock && { id: 'bell', type: 'events', every: [9, 14], play: tone => { tone(98, 0, 4, 'sine', .04); tone(196, 0, 3, 'sine', .015); tone(247, 0, 2.5, 'sine', .006); } },
    s.done && { id: 'dawn', type: 'drone', notes: [147, 220, 294], wave: 'triangle', freq: 1000, gain: .012, swell: { rate: .08, depth: .4 } }
  ],

  start: { scene: 'A', dealt: [2, 3, 4, 5, 6], hand: [6], say: 'The keep doors boom shut behind you. Far above, the clocktower bell begins to toll midnight.' },

  scenes: {
    A: { name: 'Gate hall', cards: [2, 3, 4, 5], desc: 'Candlelight, red velvet, and a portcullis between you and the tower stairs.' },
    B: { name: 'Clocktower', cards: [10, 11, 12], desc: 'Gears the size of cartwheels, a great clock face, and a coffin under the blood moon.', open: s => s.f.gate }
  },

  cards: {
    2: { k: 'loc', t: 'Candelabra', art: A.candelabra, d: s => s.f.candle ? 'Snuffed. In old keeps like this, candles always hide something.' : 'Three tall candles on a gold stand. In old keeps like this, candles always hide something.', chip: s => s.f.candle && ['ok', 'Snuffed'] },
    3: { k: 'loc', t: 'Portrait of the Count', art: A.portrait, d: 'Count Malvoren, painted in the year he first rose. The frame hangs a little away from the wall.', back: { art: A.portraitBack, d: 'A note pinned to the back of the canvas by a loyal servant.' } },
    4: { k: 'loc', t: 'Portcullis', art: A.portcullis, d: s => s.f.gate ? 'Raised. The tower stairs wind up into the dark.' : 'An iron portcullis, locked by a keyhole on the winch beside it.', chip: s => s.f.gate ? ['ok', 'Raised'] : ['', 'Locked'] },
    5: { k: 'loc', t: 'Suit of armour', art: A.armour, d: s => s.f.armour ? 'A heap of armour that will never get up again.' : 'A suit of armour. Its helmet has turned, very slightly, to follow you.', chip: s => s.f.armour ? ['ok', 'Scrap'] : ['', 'Watching'] },
    6: { k: 'item', t: 'Chain whip', art: A.whip, d: 'Your weapon, blessed and oiled. It has cracked a lot of things.' },
    7: { k: 'item', t: 'Holy water', art: A.holy, d: 'A flask of blessed water, warm to the touch.' },
    8: { k: 'item', t: 'Iron key', art: A.key, d: 'A heavy iron key on a ring stamped with a portcullis.' },
    10: { k: 'loc', t: 'Great clock', art: A.clock, d: s => s.f.clock ? 'Set to a quarter to midnight. The bells are silent.' : s.f.gears ? 'The hands turn freely now. The bell keeps tolling.' : 'The hands are jammed. Behind the face, the gears have slipped.', chip: s => s.f.clock ? ['ok', 'Silent'] : ['', 'Tolling'] },
    11: { k: 'loc', t: 'Gear train', art: A.gears, d: s => s.f.gears ? 'Every gear meshes. The clock hands are free.' : 'The great gears have slipped out of line. The drive no longer reaches the clock hands.', chip: s => s.f.gears ? ['ok', 'Meshed'] : ['', 'Slipped'] },
    12: { k: 'loc', t: 'Malvoren’s coffin', art: A.coffin, d: s => s.f.clock ? 'The red glow has gone from around the coffin. The lid lies loose.' : 'A black coffin bathed in red moonlight. Every toll of the bell makes the lid shiver.', chip: s => s.f.clock ? ['ok', 'Unsealed'] : ['', 'Sealed'] }
  },

  panels: {
    4: s => s.f.gate && s.sc === 'A' && { type: 'goto', label: 'Climb the tower', scene: 'B' },
    11: s => ({ type: 'pipes', done: !!s.f.gears, okSound: 'clank', base: [3, 10, 12, 5, 6, 9, 10, 3, 12], start: [1, 2, 1, 1, 3, 2, 1, 1, 2], inlet: [0, 1], outlet: [8, 4], prompt: 'Turn the drive shafts so the power runs from the bell wheel at the top left to the clock at the bottom right.', donePrompt: 'The drive runs through to the clock.', ok: g => { g.f.gears = 1; g.say('With a groan, the gears mesh. The hands of the great clock shudder free.'); } }),
    10: s => s.f.gears && !s.f.clock && { type: 'code', chars: 'digits', answer: '2345', prompt: 'Set the clock: hours and minutes.', fail: 'The hands spin back. The bell tolls again, louder.', ok: g => { g.sfx('clank'); g.f.clock = 1; g.say('You force the hands to a quarter to midnight. The bell stops mid-toll. Behind you, the coffin lid slides open an inch.'); } }
  },

  uses: {
    '6>2': g => { if (g.f.candle) { g.sfx('whip'); return g.say('Nothing left up there but smoke.'); } g.sfx('whip'); g.f.candle = 1; g.deal([7]); g.say('Your whip cracks through the candles. Something falls from the flames and clinks on the floor: a flask of holy water. Of course.'); },
    '6>5': g => { if (g.f.armour) { g.sfx('whip'); return g.say('You whip the scrap heap. It does not get up. Good.'); } g.sfx('whip'); g.sfx('clank'); g.f.armour = 1; g.deal([8]); g.say('The armour lunges. Your whip catches its helmet and the whole thing clatters apart. An iron key rolls out of the breastplate.'); },
    '7>5': g => { g.sfx('sizzle'); g.say('Nothing. It isn’t undead. It’s just rude.'); },
    '8>4': g => { g.sfx('clank'); g.f.gate = 1; g.drop(8); g.scene('B'); g.deal([10, 11, 12], false); g.say('The winch turns and the portcullis grinds up. You climb the tower stairs into the clockworks, under a blood-red moon.'); g.sfx('toll'); },
    '6>12': g => { g.sfx('whip'); g.say('The whip bounces off the lid. Inside the coffin, something laughs.'); },
    '7>12': g => {
      if (!g.f.clock) { g.sfx('sizzle'); return g.say('The holy water hisses off the red glow around the coffin. While the bell tolls, nothing can touch him.'); }
      g.sfx('shriek'); g.drop(7); g.say('You throw back the lid and empty the flask. A shriek fills the tower.'); g.win();
    },
    '7>2': g => { g.sfx('sizzle'); g.say('Sizzle. Now you have wet candles.'); },
    '6>3': g => { g.sfx('whip'); g.say('You slash the portrait. Petty, but satisfying. Try looking behind it instead.'); }
  },

  hints: {
    2: ['In keeps like this, candles hide things. Use your whip on them.'],
    5: ['The armour is watching you. Show it your whip.'],
    4: ['The iron key fits the winch.'],
    11: ['Turn the shafts until the drive connects the top left to the bottom right.'],
    3: ['The portrait hangs away from the wall. Turn it over.'],
    10: ['The gears must be fixed before the hands will move.', 'The back of the portrait says what time to set.', 'A quarter to midnight: 2345.'],
    12: ['Silence the bells before you open the coffin.', 'Use the holy water on the coffin.']
  },
  solved: { 2: s => s.f.candle, 5: s => s.f.armour, 4: s => s.f.gate, 11: s => s.f.gears, 10: s => s.f.clock, 12: s => s.done },

  intro: {
    art: A.cover,
    title: 'Bloodmoon Keep',
    text: 'Once a century, under a blood moon, Count Malvoren rises when the clocktower bells finish tolling midnight. You are the hunter the villages sent up the mountain, with a chain whip and not much else. The bells have already started.',
    how: [
      ['M3 5h9v14H3zM12 9l6-3 3 12-6 3z', 'Tap a card to look closer. Some cards have something on the back.'],
      ['M4 12h12M12 6l6 6-6 6', 'Drag a card from your hand onto another card to use them together. You start with your whip.'],
      ['M11 3l2 6h6l-5 4 2 6-5-4-5 4 2-6-5-4h6z', 'A wrong move rings a bell. Each hint adds one to your count.']
    ],
    button: 'Enter the keep'
  },
  end: {
    no: 13, title: 'First light', art: A.dawn,
    text: 'The shriek fades, and the coffin holds nothing but dust and a signet ring. When you come down the mountain at dawn, a flock of bats is leaving the keep in a long dark ribbon, like rats leaving a ship. The villages will sleep well for a hundred years. You will sleep well for about a week.'
  }
});
