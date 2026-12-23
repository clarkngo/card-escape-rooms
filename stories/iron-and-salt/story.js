/*
  Iron and Salt: a Nordic folklore story for the Card Escape engine.
  Värmland, 1873. You are a travelling collector of old stories, sheltering at a farm for the night.
  The farmer's wife cannot wake, and something is sitting on her chest: a mara, the night-rider
  of the old tales, sent out from a sleeping body somewhere nearby. Use the old remedies before dawn.
*/
const { rep } = CardEscape.h;
const { tone, noise, SFX } = CardEscape.audio;

const WOOD = '#5a3a24', DW = '#3a2416', NIGHT = '#141a24', SNOW = '#e8edf2', FIRE = '#e8892e', LIN = '#ece4d2', RED = '#9a2a24', BLUE = '#3a5a8a', GREY = '#8a8f96';
const F = 'font-family="IM Fell English, Georgia, serif"';
const timber = () => `<rect width="160" height="110" fill="${WOOD}"/>` + rep(7, i => `<path d="M0 ${i * 16 + 6}h160" stroke="${DW}" stroke-width="2"/>`) + `<rect y="96" width="160" height="14" fill="${DW}"/>`;

const A = {
  sleeper: s => timber() + `<rect x="18" y="40" width="124" height="54" fill="${DW}"/><rect x="22" y="56" width="116" height="34" fill="${LIN}"/><path d="M22 60h116" stroke="${RED}" stroke-width="3"/><circle cx="40" cy="56" r="10" fill="#e8cdb0"/><path d="M30 52c2-8 18-8 20 0" fill="#c9a25a"/>` + (s.done ? '' : `<path d="M60 48c10-18 34-18 42 0l-6 14c-8-6-22-6-30 0z" fill="#0d1016" opacity="${s.f.salt ? .35 : .8}"/><circle cx="74" cy="42" r="2" fill="#d8e0ff" opacity="${s.f.salt ? .4 : 1}"/><circle cx="86" cy="42" r="2" fill="#d8e0ff" opacity="${s.f.salt ? .4 : 1}"/>`) + `<text x="80" y="22" font-size="7" text-anchor="middle" fill="${LIN}" ${F}>Kerstin Sjöberg</text>`,
  hearth: s => timber() + `<path d="M36 96V40h88v56z" fill="${GREY}"/><path d="M50 96V60c0-12 60-12 60 0v36z" fill="#1a1410"/><path d="M66 94c4-14 10-16 14-26 4 10 12 12 14 26z" fill="${FIRE}" opacity="${s.f.ashes ? .5 : .9}"/>` + rep(6, i => `<circle cx="${60 + i * 8}" cy="${92 - (i % 2) * 2}" r="3" fill="#3a2a20"/>`) + (s.f.ashes ? '' : `<path d="M94 90l10-6M94 90l8 4" stroke="#bbb" stroke-width="2"/>`),
  door: s => timber() + `<rect x="50" y="10" width="60" height="86" fill="#4a2e1c"/>` + rep(3, i => `<path d="M${60 + i * 20} 10v86" stroke="${DW}" stroke-width="1.5"/>`) + `<path d="M50 30h60M50 76h60" stroke="${DW}" stroke-width="4"/>` + (s.f.steel ? `<path d="M74 4l12 8M86 4l-12 8" stroke="#c8ccd2" stroke-width="2.5"/><circle cx="80" cy="8" r="1.6" fill="#c8ccd2"/>` : '') + `<circle cx="102" cy="54" r="3" fill="#2a1a10"/>` + (s.f.out ? `<rect x="50" y="10" width="60" height="86" fill="${NIGHT}"/>` + rep(10, i => `<circle cx="${56 + (i * 23) % 50}" cy="${16 + (i * 37) % 76}" r="1" fill="${SNOW}"/>`) : ''),
  window: () => `<rect width="160" height="110" fill="${WOOD}"/><rect x="26" y="10" width="108" height="90" fill="#1d2a3a"/><path d="M80 10v90M26 55h108" stroke="${DW}" stroke-width="5"/>` + rep(16, i => `<path d="M${30 + (i * 29) % 100} ${14 + (i * 17) % 80}l6 4-3 3 7 2" stroke="${SNOW}" stroke-width=".8" fill="none" opacity=".7"/>`) + `<g transform="rotate(180 80 55)"><text x="80" y="66" font-size="20" text-anchor="middle" fill="${SNOW}" ${F} opacity=".92">BRITA</text></g><rect x="26" y="10" width="108" height="90" fill="none" stroke="${DW}" stroke-width="4"/>`,
  scissors: () => `<rect width="160" height="110" fill="#2a2018"/><circle cx="50" cy="78" r="12" fill="none" stroke="#c8ccd2" stroke-width="5"/><circle cx="80" cy="84" r="12" fill="none" stroke="#c8ccd2" stroke-width="5"/><path d="M58 68l60-52M74 72l50-56" stroke="#c8ccd2" stroke-width="6" stroke-linecap="round"/><circle cx="68" cy="62" r="3" fill="#555"/>`,
  almanac: () => `<rect width="160" height="110" fill="${LIN}"/><text x="80" y="18" font-size="8" text-anchor="middle" fill="${RED}" ${F}>Against the Mara</text>` + ['1. Steel over the door, that she', '    may not come back in.', '2. Salt round her sleeping body,', '    that she may not go home.', '3. Then speak her name aloud,', '    and she is undone.'].map((t, i) => `<text x="16" y="${34 + i * 11}" font-size="7" fill="#2a1a10" ${F}>${t}</text>`).join('') + `<text x="146" y="104" font-size="6" text-anchor="end" fill="${GREY}" ${F}>(turn over)</text>`,
  almanacBack: () => `<rect width="160" height="110" fill="${LIN}"/>` + ['The mara is always one of the parish,', 'sent out from her bed while she sleeps.', 'She will not give her name.', '', 'But frost writes what the night', 'would rather keep.'].map((t, i) => `<text x="16" y="${24 + i * 12}" font-size="7" fill="#2a1a10" ${F}>${t}</text>`).join('') + `<path d="M120 90l6-10 6 10-6-3z" fill="${BLUE}"/>`,
  salt: () => `<rect width="160" height="110" fill="#2a2018"/><path d="M50 40h60l-6 54H56z" fill="${WOOD}"/><ellipse cx="80" cy="40" rx="30" ry="8" fill="#f4f4f0"/>` + rep(20, i => `<circle cx="${56 + (i * 13) % 48}" cy="${38 + (i * 7) % 6}" r="1" fill="#ddd"/>`),
  barrel: s => `<rect width="160" height="110" fill="#2a2420"/><rect y="94" width="160" height="16" fill="#1a1410"/><path d="M52 94c-6-20-6-50 0-70h56c6 20 6 50 0 70z" fill="${WOOD}"/><path d="M50 40h60M50 78h60" stroke="${GREY}" stroke-width="3"/>` + (s.f.saltT ? '' : `<ellipse cx="80" cy="24" rx="28" ry="6" fill="#f4f4f0"/>`) + `<text x="80" y="62" font-size="8" text-anchor="middle" fill="${LIN}" ${F}>SALT</text>`,
  loft: s => `<rect width="160" height="110" fill="#2a2420"/><path d="M0 60h160v50H0z" fill="#c9a25a"/>` + rep(20, i => `<path d="M${(i * 17) % 160} ${62 + (i * 7) % 40}l10-4" stroke="#a8823a" stroke-width="1.5"/>`) + `<path d="M40 74c10-6 60-6 80 0v10H40z" fill="${LIN}"/><circle cx="46" cy="76" r="8" fill="#e8cdb0"/><path d="M38 72c2-8 14-10 18-2" fill="#d8b070"/>` + (s.f.salt ? `<ellipse cx="80" cy="80" rx="58" ry="16" fill="none" stroke="#f4f4f0" stroke-width="2" stroke-dasharray="2 2"/>` : '') + `<path d="M140 0v60M154 0v60" stroke="${DW}" stroke-width="3"/>` + rep(5, i => `<path d="M140 ${8 + i * 12}h14" stroke="${DW}" stroke-width="2.5"/>`),
  cover: () => `<rect width="160" height="110" fill="${NIGHT}"/><circle cx="124" cy="26" r="12" fill="${SNOW}" opacity=".85"/><path d="M0 110V80l20-8 20 6 30-10 40 8 50-6v40z" fill="${SNOW}" opacity=".9"/><path d="M50 80V54l24-18 24 18v26z" fill="${RED}"/><rect x="64" y="60" width="10" height="10" fill="${FIRE}"/><path d="M60 54l-6 -8h40l-6 8" fill="${DW}"/>` + rep(4, i => `<path d="M${10 + i * 40} 80l8-24 8 24z" fill="#1d2a24"/>`),
  dawn: () => `<rect width="160" height="110" fill="#f0c8a8"/><circle cx="34" cy="80" r="18" fill="#ffe8c8"/><path d="M0 110V82l20-6 20 6 30-8 40 6 50-6v36z" fill="${SNOW}"/><path d="M60 82V60l20-14 20 14v22z" fill="${RED}"/><rect x="72" y="66" width="8" height="8" fill="${FIRE}"/>`
};

/* ---------- story-only sounds ---------- */
SFX.breath = () => noise(0, 2, .12, 400, .5, 'lowpass', 200);
SFX.creak = () => tone(180, 0, .8, 'sawtooth', .03, 120);
SFX.hiss = () => { noise(0, 1.6, .2, 2600, .6, 'bandpass', 4000); tone(200, 0, 1.6, 'sine', .04, 900); };
SFX.snow = () => noise(0, 1.8, .1, 900, .4, 'lowpass', 400);

CardEscape.run({
  id: 'iron-and-salt',
  title: 'Iron and Salt',
  tagline: 'An escape room played with cards',
  logo: '<svg viewBox="0 0 64 56" aria-hidden="true"><circle cx="46" cy="14" r="8" fill="#e8edf2"/><path d="M10 52V28l20-16 20 16v24z" fill="#9a2a24"/><path d="M22 6l8 6M38 6l-8 6" stroke="#c8ccd2" stroke-width="3"/></svg>',
  mistakeWord: 'bad',
  mistakeNoun: 'omens',
  ratingName: 'candles',
  par: { mistakes: 2, hints: 3, minutes: 15 },
  noEffect: (a, b) => `You try the ${a.t.toLowerCase()} on the ${b.t.toLowerCase()}. The old stories say nothing about that.`,

  // Background sound: layers chosen from the game state (see engine.js, "ambience").
  ambienceVolume: 2.4,
  ambience: s => [
    { id: 'wind', type: 'noise', color: 'pink', filter: 'bandpass', freq: 600, q: .9, gain: s.sc === 'B' ? .07 : .04, swell: { rate: .06, depth: .6 }, sweep: { rate: .04, depth: .5 } },
    s.sc === 'A' && { id: 'fire', type: 'noise', color: 'brown', freq: 320, gain: .07, swell: { rate: .5, depth: .3 } },
    s.sc === 'A' && { id: 'crackle', type: 'events', every: [.08, .5], play: (tone, noise) => noise(0, .02, .02 + Math.random() * .05, 2200 + Math.random() * 2500, 2) },
    s.sc === 'B' && { id: 'cattle', type: 'events', every: [9, 18], play: tone => tone(115 + Math.random() * 20, 0, 1.4, 'sawtooth', .008, 95) },
    !s.done && { id: 'mara', type: 'drone', notes: [660, 663], wave: 'sine', detune: 0, freq: 2000, gain: s.f.salt ? .002 : .004, swell: { rate: .23, depth: .9 } }
  ],

  start: { scene: 'A', dealt: [2, 3, 4, 5], say: 'Kerstin will not wake. Her breathing is shallow, and the air over her chest is very dark.' },

  scenes: {
    A: { name: 'The cottage', cards: [2, 3, 4, 5], desc: 'One room, a box bed, a low fire, and snow ticking at the window.' },
    B: { name: 'The byre', cards: [10, 11], desc: 'Warm with cattle. A ladder goes up to the hayloft, where the dairymaid sleeps.', open: s => s.f.out }
  },

  cards: {
    2: { k: 'loc', t: 'Sleeping woman', art: A.sleeper, d: s => s.f.salt ? 'The dark shape on her chest is thinner now, and restless. It cannot get home.' : 'Kerstin Sjöberg, the farmer’s wife. Something you can only half see is crouched on her chest.', chip: s => s.f.salt ? ['', 'Weakened'] : ['', 'Ridden'] },
    3: { k: 'loc', t: 'Hearth', art: A.hearth, d: s => s.f.ashes ? 'A low fire, raked over.' : 'A low fire. Something metal glints in the ashes at its edge.', chip: s => s.f.ashes && ['ok', 'Searched'] },
    4: { k: 'loc', t: 'Front door', art: A.door, d: s => s.f.out ? 'Open onto the snowy yard and the byre.' : s.f.steel ? 'Steel hangs over the door. Nothing can come back in this way.' : 'The cottage door. Beyond it, the yard and the byre.', chip: s => s.f.steel ? ['ok', 'Steel'] : ['', 'Unwarded'] },
    5: { k: 'loc', t: 'Frosted window', art: A.window, turn: true, d: 'Frost ferns cover the glass. Some of them look like letters, upside down from in here.',
      onTurn: (q, g) => { if (q === 2 && !g.f.frost) { g.f.frost = 1; g.sfx('shimmer'); g.say('Turned round, the frost spells out a name. A woman’s name.'); } } },
    6: { k: 'item', t: 'Iron scissors', art: A.scissors, d: 'Kerstin’s shears, cold iron. The old tales are clear about cold iron.' },
    7: { k: 'clue', t: 'Folk almanac', art: A.almanac, d: 'A farmer’s almanac with remedies scribbled in the margins.', back: { art: A.almanacBack, d: 'More scribbles on the back page.' } },
    8: { k: 'item', t: 'Handful of salt', art: A.salt, d: 'Coarse salt in a wooden scoop.' },
    10: { k: 'loc', t: 'Salt barrel', art: A.barrel, d: s => s.f.saltT ? 'Plenty left.' : 'A barrel of coarse salt for the winter meat.' },
    11: { k: 'loc', t: 'Hayloft', art: A.loft, d: s => s.f.salt ? 'A ring of salt circles the sleeping dairymaid. She murmurs and twists.' : 'The dairymaid sleeps in the hay, perfectly still, eyes moving under the lids. Her lips are moving too.', chip: s => s.f.salt ? ['ok', 'Salted'] : ['', 'Sleeping'] }
  },

  panels: {
    3: s => !s.f.ashes && { type: 'button', label: 'Rake the ashes', run: g => { g.f.ashes = 1; g.deal([6, 7]); g.say('Kerstin’s iron scissors, dropped by the fire, and the almanac from the mantel.'); } },
    4: s => s.f.out ? s.sc === 'A' && { type: 'goto', label: 'Cross the yard to the byre', scene: 'B' } : s.f.steel && { type: 'button', label: 'Go out to the byre', run: g => { g.sfx('snow'); g.f.out = 1; g.scene('B'); g.deal([10, 11], false); g.say('You cross the yard through the snow. In the byre, the cattle are sweating and wild-eyed, as if they have been ridden all night.'); } },
    10: s => !s.f.saltT && { type: 'button', label: 'Take a scoop of salt', run: g => { g.f.saltT = 1; g.deal([8]); g.say('A scoop of coarse salt.'); } },
    2: s => !s.done && { type: 'code', chars: 'letters', answer: 'BRITA', prompt: 'Speak her name.', fail: 'The name means nothing to her. The dark shape presses down harder, and Kerstin gasps.', ok: g => {
      if (!g.f.salt || !g.f.steel) { g.sfx('breath'); return g.say('You say the name, but the shape only flickers. The almanac said to bar her way in and her way home first.'); }
      g.sfx('hiss'); g.say('“Brita.” The shape on Kerstin’s chest shrieks and comes apart like smoke.'); g.win();
    } }
  },

  uses: {
    '6>4': g => { g.sfx('creak'); g.f.steel = 1; g.drop(6); g.say('You open the scissors into a cross and wedge them over the door frame. Cold iron. Now she cannot come back in this way.'); },
    '6>2': g => { g.sfx('nope'); g.say('You are not cutting anything near Kerstin. The steel goes over the door.'); },
    '8>11': g => { g.sfx('hiss'); g.f.salt = 1; g.drop(8); g.say('You pour a ring of salt around the dairymaid. She moans in her sleep. Back in the cottage, something will be feeling very far from home.'); },
    '8>2': g => { g.sfx('nope'); g.say('Salt on Kerstin does nothing. The almanac says the salt goes round the sleeper the mara came from.'); }
  },

  hints: {
    3: ['Something glints in the ashes.'],
    4: ['The almanac says steel goes over the door. Use the iron scissors on it.', 'Then you can go out to the byre.'],
    11: ['The mara was sent from a sleeping body nearby. The dairymaid in the hayloft is very still.', 'Take salt from the barrel and pour it round her.'],
    5: ['The almanac says frost writes what the night would rather keep. Look at the window.', 'Open the window and rotate it twice to read the frost.'],
    2: ['Steel over the door, salt round the sleeper, then speak the name.', 'The name in the frost is BRITA. Speak it to the sleeping woman.']
  },
  solved: { 3: s => s.f.ashes, 4: s => s.f.out, 11: s => s.f.salt, 2: s => s.done },

  intro: {
    art: A.cover,
    title: 'Iron and Salt',
    text: 'Värmland, winter, 1873. You travel the parishes writing down old stories, and tonight the Sjöberg farm took you in from the snow. Now Kerstin Sjöberg cannot wake, and something is sitting on her chest. The old people would call it a mara, a night-rider sent out from someone else’s sleeping body. You know the stories. Now find out if they are true.',
    how: [
      ['M3 5h9v14H3zM12 9l6-3 3 12-6 3z', 'Tap a card to look closer. Some cards can be turned over or rotated.'],
      ['M4 12h12M12 6l6 6-6 6', 'Drag a card from your hand onto another card to use them together.'],
      ['M11 3l2 5 5 1-4 4 1 6-4-3-4 3 1-6-4-4 5-1z', 'A wrong name is a bad omen. Each hint adds one to your count.']
    ],
    button: 'Sit by the bed'
  },
  end: {
    no: 12, title: 'Morning', art: A.dawn,
    text: 'Kerstin wakes at first light, hungry and cross and remembering nothing. In the byre, the dairymaid wakes too, inside a ring of salt she did not pour, with snow on her stockings that she cannot explain. Nobody says anything at breakfast. You write it all down, and leave out the name.'
  }
});
