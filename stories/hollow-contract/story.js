/*
  The Hollow Contract: a monster-hunter story for the Card Escape engine.
  You are a sworn hunter of the Grey Order. The village of Wychmere has posted a contract:
  something is taking people from the mill road. Find out what it is, prepare for it, and end it
  before the bell tolls dawn. Everything here is original.
*/
const { rep } = CardEscape.h;
const { tone, noise, SFX } = CardEscape.audio;

const MUD = '#3a3226', DM = '#241f18', PARCH = '#e6d8b8', INK = '#2a2218', SILV = '#c8ccd4', BLOOD = '#7a1e1a', MOSS = '#4a5a34', FOG = '#9aa39a', AMB = '#d89a3a';
const F = 'font-family="Alegreya SC, Georgia, serif"';
const BF = 'font-family="Alegreya, Georgia, serif"';
const ground = () => `<rect width="160" height="110" fill="${DM}"/><rect y="80" width="160" height="30" fill="${MUD}"/>` + rep(8, i => `<path d="M${i * 22} 84l6-3 5 3" stroke="#4a4030" fill="none"/>`);

const A = {
  board: s => ground() + `<path d="M40 100V30M120 100V30" stroke="#5a4630" stroke-width="5"/><rect x="30" y="16" width="100" height="56" fill="#6a5238"/><rect x="40" y="22" width="44" height="44" fill="${PARCH}"/><text x="62" y="34" font-size="7" text-anchor="middle" fill="${BLOOD}" ${F}>CONTRACT</text>` + rep(4, i => `<path d="M46 ${40 + i * 6}h32" stroke="${INK}" stroke-width=".8"/>`) + `<rect x="90" y="26" width="32" height="24" fill="${PARCH}" transform="rotate(4 106 38)"/><path d="M94 32h22M94 37h18M94 42h20" stroke="${INK}" stroke-width=".7" transform="rotate(4 106 38)"/>`,
  alderman: s => ground() + `<circle cx="80" cy="40" r="14" fill="#c9a88a"/><path d="M66 36c2-14 26-14 28 0" fill="#6a6a6a"/><path d="M56 100c0-30 12-44 24-44s24 14 24 44z" fill="#5a3a2a"/><path d="M72 66h16v4H72z" fill="${AMB}"/>` + (s.f.paid ? `<circle cx="112" cy="84" r="8" fill="${AMB}"/><text x="112" y="87" font-size="7" text-anchor="middle" fill="${INK}" ${F}>¤</text>` : ''),
  widow: s => ground() + `<circle cx="80" cy="42" r="13" fill="#d8b8a0"/><path d="M62 44c0-22 36-22 36 0v6H62z" fill="#2a2a2a"/><path d="M58 100c0-28 10-42 22-42s22 14 22 42z" fill="#2a2a2a"/>` + (s.f.widow ? `<path d="M100 74l14-8 4 6-14 8z" fill="${SILV}"/>` : `<path d="M74 66c4 4 8 4 12 0" stroke="${PARCH}" stroke-width="1.5" fill="none"/>`),
  mill: s => `<rect width="160" height="110" fill="#1e2420"/><rect y="84" width="160" height="26" fill="#2a3a3a"/><path d="M40 84V40l30-18 30 18v44z" fill="#4a4034"/><circle cx="114" cy="66" r="26" fill="none" stroke="#5a4a38" stroke-width="4"/>` + rep(8, i => `<path d="M114 66l${Math.round(Math.cos(i * .785) * 26)} ${Math.round(Math.sin(i * .785) * 26)}" stroke="#5a4a38" stroke-width="3"/>`) + rep(5, i => `<ellipse cx="${20 + i * 30}" cy="${80 + (i % 2) * 6}" rx="22" ry="4" fill="${FOG}" opacity=".25"/>`) + (s.f.tracks ? rep(5, i => `<path d="M${30 + i * 18} ${96 - (i % 2) * 4}l3-5 3 5M${33 + i * 18} ${96 - (i % 2) * 4}v4" stroke="${BLOOD}" stroke-width="1.5" fill="none"/>`) : ''),
  shrine: s => `<rect width="160" height="110" fill="#1a1e1a"/><rect y="90" width="160" height="20" fill="${MOSS}"/><path d="M60 90V40l20-16 20 16v50z" fill="#5a5a50"/><path d="M72 90V56h16v34z" fill="#1a1a16"/>` + (s.f.lit ? `<path d="M80 52c-4-6 0-10 0-14 0 4 4 8 0 14z" fill="${AMB}"/><circle cx="80" cy="50" r="16" fill="${AMB}" opacity=".15"/>` : '') + `<text x="80" y="36" font-size="6" text-anchor="middle" fill="${PARCH}" ${F}>MAGDA</text>`,
  well: s => `<rect width="160" height="110" fill="#14181a"/><rect y="88" width="160" height="22" fill="#2a2a26"/><ellipse cx="80" cy="78" rx="38" ry="10" fill="#0a0c0c"/><path d="M42 78v14c0 6 76 6 76 0V78" fill="#5a5450"/><path d="M50 78V30M110 78V30M46 30h68" stroke="#4a3a2a" stroke-width="4"/><path d="M80 30v34" stroke="#8a7a5a" stroke-width="1.5"/>` + (s.f.well ? '' : `<path d="M60 74c4-6 10-8 14-6M90 70c6-2 10 0 12 4" stroke="${FOG}" stroke-width="2" fill="none" opacity=".6"/>`),
  tome: () => `<rect width="160" height="110" fill="${PARCH}"/><text x="80" y="16" font-size="9" text-anchor="middle" fill="${BLOOD}" ${F}>Of the Wailing Dead</text>` + ['A drowned woman who was wronged', 'may rise as a WRAITH. Though her', 'death was a curse, she is a spirit:', 'oil the silver as for any spectre.', 'Silver bites only when she has a', 'body. Burn her token on her grave', 'and she is bound to flesh again.'].map((t, i) => `<text x="14" y="${32 + i * 10.5}" font-size="7" fill="${INK}" ${BF}>${t}</text>`).join(''),
  oils: () => `<rect width="160" height="110" fill="#2a2218"/>` + [['#6a8a4a', 'SPECTRE'], ['#8a3a2a', 'BEAST'], ['#4a5a8a', 'DRAKE'], ['#8a7a3a', 'CURSED']].map(([c, t], i) => `<g transform="translate(${22 + i * 34} 26)"><path d="M6 0h12v10l6 8v40H0V18l6-8z" fill="${c}" opacity=".9"/><rect x="4" y="-4" width="16" height="6" fill="#5a4630"/><text x="12" y="44" font-size="5" text-anchor="middle" fill="${PARCH}" ${F}>${t}</text></g>`).join(''),
  token: () => `<rect width="160" height="110" fill="#1e1a14"/><circle cx="80" cy="54" r="26" fill="none" stroke="${SILV}" stroke-width="3"/><path d="M80 28v-12" stroke="${SILV}" stroke-width="1.5"/><path d="M68 54c4-12 20-12 24 0-4 12-20 12-24 0z" fill="${SILV}"/><circle cx="80" cy="54" r="4" fill="#1e1a14"/>`,
  sword: () => `<rect width="160" height="110" fill="#1e1a14"/><path d="M24 90L130 20" stroke="${SILV}" stroke-width="6" stroke-linecap="round"/><path d="M24 90l-6 6M38 70l12 16" stroke="#5a4630" stroke-width="5" stroke-linecap="round"/><path d="M60 64l50-34" stroke="#fff" stroke-width="1" opacity=".6"/>`,
  oiled: () => `<rect width="160" height="110" fill="#1e1a14"/><path d="M24 90L130 20" stroke="${SILV}" stroke-width="6" stroke-linecap="round"/><path d="M24 90l-6 6M38 70l12 16" stroke="#5a4630" stroke-width="5" stroke-linecap="round"/><path d="M50 72L130 20" stroke="#6a8a4a" stroke-width="3" opacity=".8"/><circle cx="110" cy="32" r="18" fill="#6a8a4a" opacity=".15"/>`,
  lantern: () => `<rect width="160" height="110" fill="#1e1a14"/><path d="M66 30h28l4 50H62z" fill="${AMB}" opacity=".5" stroke="#5a4630" stroke-width="3"/><path d="M80 66c-6-8 0-14 0-20 0 6 6 12 0 20z" fill="${AMB}"/><path d="M70 30c0-14 20-14 20 0" stroke="#5a4630" stroke-width="3" fill="none"/>`,
  wraith: s => `<rect width="160" height="110" fill="#10141a"/>` + (s.done ? `<rect y="90" width="160" height="20" fill="#2a2a26"/><path d="M60 92c10-4 30-4 40 0" stroke="${FOG}" stroke-width="3" opacity=".5"/>` : `<path d="M80 14c-20 0-26 20-24 40l-10 46h68l-10-46c2-20-4-40-24-40z" fill="${s.f.bound ? '#7a8a96' : FOG}" opacity="${s.f.bound ? .95 : .5}"/><circle cx="72" cy="40" r="3" fill="#0a0a10"/><circle cx="88" cy="40" r="3" fill="#0a0a10"/><path d="M74 54c4 6 8 6 12 0" stroke="#0a0a10" stroke-width="2" fill="none"/>` + rep(6, i => `<path d="M${50 + i * 12} 100c0-8 4-12 2-20" stroke="${FOG}" stroke-width="2" fill="none" opacity=".5"/>`)),
  cover: () => `<rect width="160" height="110" fill="#14181a"/><circle cx="120" cy="28" r="14" fill="${PARCH}" opacity=".7"/>` + rep(6, i => `<path d="M${i * 30} 110V${60 + (i % 3) * 8}l12-14 12 14v50z" fill="#0a0c0c"/>`) + rep(5, i => `<ellipse cx="${20 + i * 32}" cy="${90 + (i % 2) * 6}" rx="26" ry="4" fill="${FOG}" opacity=".25"/>`) + `<path d="M40 104L100 30" stroke="${SILV}" stroke-width="3"/>`,
  dawn: () => `<rect width="160" height="110" fill="#c8a888"/><circle cx="130" cy="80" r="16" fill="#f0d8a8"/>` + rep(6, i => `<path d="M${i * 30} 110V${70 + (i % 3) * 6}l12-14 12 14v40z" fill="#3a3226"/>`) + `<path d="M60 110l8-30h4l8 30z" fill="${INK}"/><circle cx="70" cy="74" r="5" fill="${INK}"/><path d="M76 82l14-18" stroke="${SILV}" stroke-width="2"/>`
};

/* ---------- story-only sounds ---------- */
SFX.wail = () => { tone(520, 0, 1.6, 'sine', .05, 340); tone(780, .2, 1.4, 'sine', .03, 500); noise(0, 1.6, .06, 900, .6, 'bandpass', 600); };
SFX.steel = () => { tone(2400, 0, .6, 'triangle', .05, 1800); noise(0, .2, .3, 5000, 1, 'highpass'); };
SFX.coin = () => [1800, 2400].forEach((f, i) => tone(f, i * .09, .25, 'triangle', .05));
SFX.burn = () => noise(0, 1.4, .25, 800, .4, 'lowpass', 2400);

CardEscape.run({
  id: 'hollow-contract',
  title: 'The Hollow Contract',
  tagline: 'An escape room played with cards',
  logo: '<svg viewBox="0 0 64 56" aria-hidden="true"><path d="M12 52L52 6" stroke="#c8ccd4" stroke-width="4" stroke-linecap="round"/><path d="M16 38l10 10" stroke="#7a1e1a" stroke-width="4"/><circle cx="46" cy="40" r="8" fill="none" stroke="#c8ccd4" stroke-width="2"/></svg>',
  mistakeWord: 'wounds',
  mistakeNoun: 'taken',
  ratingName: 'medallions',
  par: { mistakes: 2, hints: 3, minutes: 20 },
  noEffect: (a, b) => `The ${a.t.toLowerCase()} and the ${b.t.toLowerCase()}: no lore you know puts those together.`,

  // Background sound: layers chosen from the game state (see engine.js, "ambience").
  ambienceVolume: 2,
  ambience: s => [
    { id: 'wind', type: 'noise', color: 'pink', freq: 500, gain: .05, swell: { rate: .06, depth: .5 } },
    !s.done && { id: 'crows', type: 'events', every: [9, 18], play: (tone, noise) => { for (let i = 0; i < 2; i++) noise(i * .3, .2, .05, 1100, 3, 'bandpass', 800); } },
    s.sc === 'B' && { id: 'river', type: 'noise', color: 'brown', filter: 'bandpass', freq: 450, q: .5, gain: .07, sweep: { rate: .2, depth: .3 } },
    s.sc === 'B' && s.f.well && !s.done && { id: 'wraith', type: 'drone', notes: [440, 466.2], wave: 'sine', detune: 0, freq: 1500, gain: s.f.bound ? .008 : .004, swell: { rate: .3, depth: .9 } },
    s.done && { id: 'birds', type: 'events', every: [1, 3], play: tone => { const f = 2600 + Math.random() * 1400; tone(f, 0, .09, 'sine', .01, f * 1.3); tone(f * 1.1, .12, .07, 'sine', .008); } }
  ],

  start: { scene: 'A', dealt: [2, 3, 4, 5, 6, 7], hand: [5, 6, 7], say: 'Wychmere, at dusk. The notice board, the alderman, and a widow who has been waiting for you.' },

  scenes: {
    A: { name: 'Village square', cards: [2, 3, 4], desc: 'Mud, shutters closing, and a contract nailed to the board.' },
    B: { name: 'The mill road', cards: [10, 11, 12, 14], desc: 'Fog off the river, an old mill, a dry well, and a grave nobody tends.', open: s => s.f.road }
  },

  cards: {
    2: { k: 'loc', t: 'Notice board', art: A.board, d: s => s.f.road ? 'Your contract, signed. Under it, the bounty: forty crowns.' : 'The contract: SOMETHING TAKES FOLK ON THE MILL ROAD. FORTY CROWNS. See the alderman.', chip: s => s.f.road && ['ok', 'Signed'] },
    3: { k: 'loc', t: 'Alderman Brack', art: A.alderman, d: s => s.f.road ? 'He has gone back inside and barred his door.' : 'A heavy man with a gold chain, very keen that this all be over quickly and quietly.' },
    4: { k: 'loc', t: 'Widow Hesk', art: A.widow, d: s => s.f.widow ? 'She has told you what she knows, and given you what she had.' : 'Her son was the third one taken. She will talk to you, but not where the alderman can hear.', chip: s => s.f.widow && ['ok', 'Spoken'] },
    5: { k: 'item', t: 'Silver sword', art: A.sword, d: 'Your second blade. Silver for things that are not beasts.' },
    6: { k: 'clue', t: 'Bestiary', art: A.tome, d: 'Your well-thumbed book of monsters, open at the page you expect to need.' },
    7: { k: 'item', t: 'Blade oils', art: A.oils, d: 'Four oils from your kit, each for a different kind of creature.' },
    8: { k: 'item', t: 'Silver locket', art: A.token, d: 'The widow found it on the well’s rim. It isn’t hers. Inside, a lock of hair and the letter M.' },
    9: { k: 'item', t: 'Lantern', art: A.lantern, d: 'A hunter’s lantern, lit and shuttered.' },
    13: { k: 'item', t: 'Oiled silver sword', art: A.oiled, d: 'Silver, coated in spectre oil. Ready.' },
    10: { k: 'loc', t: 'The dry well', art: A.well, d: s => s.f.bound ? 'The wraith stands over the well, solid now, and furious.' : s.f.well ? 'You looked. Bones at the bottom, and a scrap of a blue dress.' : 'A well gone dry years ago. The fog is thickest here.', chip: s => s.f.bound ? ['', 'Bound'] : s.f.well && ['ok', 'Searched'] },
    11: { k: 'loc', t: 'Old mill', art: A.mill, d: s => s.f.tracks ? 'Bare footprints in the mud, from the mill to the well, and none coming back.' : 'The mill wheel has not turned in years. The mud around it is churned.', chip: s => s.f.tracks && ['ok', 'Tracked'] },
    12: { k: 'loc', t: 'Untended grave', art: A.shrine, d: s => s.f.lit ? 'The locket burns in the grave niche. Out on the road, something screams.' : 'A grave marker in the long grass. One name: MAGDA. Nothing else. No date, no flowers.', chip: s => s.f.lit && ['ok', 'Burned'] },
    14: { k: 'loc', t: 'The wraith', art: A.wraith, d: s => s.f.bound ? 'Solid, now. Bound to her bones. Silver will bite.' : 'A drowned woman made of fog, wailing. Your steel goes straight through her.' }
  },

  panels: {
    3: s => !s.f.road && { type: 'button', label: 'Sign the contract', run: g => { g.sfx('coin'); g.f.road = 1; g.f.paid = 1; g.deal([9]); g.deal([10, 11, 12], false); g.say('“Forty crowns, on proof.” He hands you a lantern for the mill road and does not mention who used to live there. Then he goes inside and bars the door.'); } },
    4: s => !s.f.widow && { type: 'button', label: 'Talk to her quietly', run: g => {
      if (!g.f.road) { g.sfx('nope'); return g.say('“Not here,” she whispers, eyes on the alderman. “Sign his contract first. He will go in, then we can talk.”'); }
      g.f.widow = 1; g.deal([8]); g.say('“There was a girl, Magda. She worked for Brack, years ago, and then she was gone. He said she ran off.” She presses a locket into your hand. “I found this on the well.”');
    } },
    11: s => !s.f.tracks && { type: 'button', label: 'Read the tracks', run: g => { g.f.tracks = 1; g.say('Bare feet, small, from the mill to the well. No tracks back. Whatever walks here does not need to walk home.'); } },
    7: s => ({ type: 'sequence', prompt: 'Which oil goes on the silver?', options: [{ id: 'spec', label: 'Spectre' }, { id: 'beast', label: 'Beast' }, { id: 'drake', label: 'Drake' }, { id: 'curse', label: 'Cursed' }], answer: ['spec'], fail: 'Wrong oil. You wipe the blade down and nick your hand doing it.', ok: g => { g.sfx('steel'); g.drop(5); g.drop(7); g.deal([13]); g.say('Spectre oil, thin and green. It hisses on the silver.'); } }),
    10: s => !s.f.well && { type: 'button', label: 'Look down the well', run: g => {
      g.sfx('wail'); g.f.well = 1; if (g.f.lit) g.f.bound = 1; g.deal([14], false); g.say('Bones at the bottom, and a scrap of blue dress. Then the fog stands up behind you and screams. The wraith is here.');
    } }
  },

  uses: {
    '7>5': g => { g.sfx('nope'); g.say('Four oils, and only one is right. Open the blade oils and choose.'); },
    '8>12': g => {
      if (!g.has(9)) { g.sfx('nope'); return g.say('You need a flame to burn it.'); }
      g.sfx('burn'); g.f.lit = 1; g.drop(8); g.drop(9);
      if (g.f.well) { g.f.bound = 1; g.say('The locket catches. On the road behind you the wraith shrieks, and for the first time she has weight: her feet sink in the mud.'); }
      else g.say('The locket catches, and smoke curls up toward the well.');
    },
    '9>12': g => { g.sfx('nope'); g.say('Light alone is not enough. You need something of hers to burn.'); },
    '5>14': g => { g.sfx('steel'); g.miss('Plain silver, no oil, and she is still fog. The blade passes through, and her cold hand does not.'); },
    '13>14': g => {
      if (!g.f.bound) { g.sfx('steel'); return g.miss('The oiled blade hisses through her, but she is only fog. Bind her to her bones first.'); }
      g.sfx('steel'); g.say('One cut. The wraith folds into the well like a sigh.'); g.win();
    }
  },

  hints: {
    3: ['Sign the contract.'],
    4: ['She will only talk once the alderman has gone in. Sign the contract first.'],
    11: ['Read the tracks.'],
    10: ['Look down the well.'],
    12: ['The bestiary says to burn her token on her grave. The widow gave you her locket.', 'You need the alderman’s lantern too.', 'Use the locket on the grave while you hold the lantern.'],
    14: ['The bestiary says only silver bites. Read it, then open the blade oils.', 'The wraith is a spirit: choose spectre oil. Then bind her at her grave, and strike with the oiled sword.']
  },
  solved: { 3: s => s.f.road, 4: s => s.f.widow, 11: s => s.f.tracks, 10: s => s.f.well, 12: s => s.f.lit, 14: s => s.done },

  intro: {
    art: A.cover,
    title: 'The Hollow Contract',
    text: 'You are a sworn hunter of the Grey Order, paid in coin to end what ordinary folk cannot. The village of Wychmere has posted a contract: something takes people from the mill road at night. Three gone this autumn. Find out what it is, find out why, and finish it before the bell tolls dawn.',
    how: [
      ['M3 5h9v14H3zM12 9l6-3 3 12-6 3z', 'Tap a card to look closer. Talk to people, search places.'],
      ['M4 12h12M12 6l6 6-6 6', 'Drag a card from your hand onto another card to use them together.'],
      ['M12 3l8 8-8 8-8-8z', 'Fighting unprepared costs you a wound. Each hint adds one to your count.']
    ],
    button: 'Take the contract'
  },
  end: {
    no: 15, title: 'Dawn bell', art: A.dawn,
    text: 'You come back up the mill road at first light with a scrap of blue dress as proof. Brack pays the forty crowns very fast, and does not meet your eye. The widow has already told the whole village about Magda. You leave them to it. That part of the contract is theirs.'
  }
});
