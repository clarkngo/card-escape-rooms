/*
  The Locked Study: a short example story for the Card Escape engine.
  Copy this folder to start a new story. It uses one of each of the main building blocks:
  a button, strips to put back in order (arrange), a picture to search, an item dragged onto a place,
  a two-sided clue you turn over and rotate, a candle you shine across a card (reveal), a code lock and an ending.
*/
const { rep } = CardEscape.h;

/* Art: plain SVG drawn in a 160x110 box. Each function gets the game state. */
const floor = '<rect y="94" width="160" height="16" fill="#140c18"/>';
const ART = {
  desk: s => floor + `<ellipse cx="80" cy="100" rx="62" ry="4" fill="#000" opacity=".4"/><rect x="20" y="54" width="120" height="10" rx="2" fill="#7a4a2e"/><rect x="26" y="64" width="40" height="32" fill="#5e3722"/><rect x="94" y="64" width="40" height="32" fill="#5e3722"/><rect x="30" y="${s.f.drawer ? 72 : 68}" width="32" height="12" rx="1" fill="${s.f.drawer ? '#8b5a38' : '#6d4129'}"/><circle cx="46" cy="${s.f.drawer ? 78 : 74}" r="2" fill="#d9b24c"/>` + (s.f.drawer ? '' : '<path d="M45.2 75h1.6l.6 3h-2.8z" fill="#1a0f0a"/>') + `<path d="M118 54V30" stroke="#3a2a1a" stroke-width="2.5"/><path d="M106 30h24l-5-12h-14z" fill="#e7c46a"/><circle cx="118" cy="34" r="20" fill="#e7c46a" opacity=".12"/><rect x="60" y="46" width="30" height="8" rx="1" fill="#efe8d8" transform="rotate(-4 75 50)"/>`,
  portrait: s => `<rect x="42" y="8" width="76" height="80" rx="2" fill="#b8902f"/><rect x="48" y="14" width="64" height="68" fill="#3b2a44"/><circle cx="80" cy="40" r="12" fill="#d9b8a0"/><path d="M58 82c0-20 10-28 22-28s22 8 22 28z" fill="#1f1626"/><path d="M68 36c2-10 22-10 24 0" fill="#4a2e22"/><rect x="58" y="91" width="44" height="12" rx="2" fill="#d9b24c"/><text x="80" y="100" font-size="7.5" text-anchor="middle" fill="#2a1a0e" font-family="Work Sans,sans-serif">E. HALE</text>` + (s.f.frame ? '' : '<circle cx="121" cy="85" r="2.6" fill="none" stroke="#d9b24c" stroke-width="1.3"/><path d="M118.6 86.4l-2.4 1.4" stroke="#d9b24c" stroke-width="1.3"/>') + (s.f.frame ? '<rect x="40" y="8" width="80" height="82" fill="none" stroke="#e7c46a" stroke-width="2" stroke-dasharray="4 3" transform="rotate(-6 80 50)"/>' : ''),
  door: s => floor + `<rect x="50" y="8" width="60" height="88" rx="2" fill="#5e3722"/><rect x="56" y="14" width="22" height="34" rx="1" fill="#6d4129"/><rect x="82" y="14" width="22" height="34" rx="1" fill="#6d4129"/><rect x="56" y="54" width="22" height="36" rx="1" fill="#6d4129"/><rect x="82" y="54" width="22" height="36" rx="1" fill="#6d4129"/><rect x="114" y="44" width="18" height="24" rx="2" fill="#2a2a2e"/>` + rep(4, i => `<rect x="${117 + (i % 2) * 7}" y="${48 + (i / 2 | 0) * 8}" width="5" height="5" rx="1" fill="#d9b24c"/>`),
  key: () => `<ellipse cx="82" cy="96" rx="44" ry="4" fill="#000" opacity=".35"/><circle cx="52" cy="55" r="14" fill="none" stroke="#d9b24c" stroke-width="7"/><rect x="64" y="51" width="50" height="7" rx="2" fill="#d9b24c"/><rect x="100" y="57" width="5" height="11" fill="#d9b24c"/><rect x="108" y="57" width="5" height="8" fill="#d9b24c"/>`,
  letter: () => `<rect x="30" y="10" width="100" height="92" rx="2" fill="#fff" stroke="#c9bfa8"/>` + rep(8, i => `<path d="M42 ${28 + i * 8}h${76 - (i % 3) * 12}" stroke="#7a6a5e" stroke-width="1.4"/>`) + '<path d="M90 92c6-6 14-6 20 0" stroke="#5e3722" stroke-width="1.4" fill="none"/>',
  /* the back of the letter: a sketch of the house, with the year written upside down */
  letterBack: () => `<rect x="30" y="10" width="100" height="92" rx="2" fill="#fff" stroke="#c9bfa8"/><g stroke="#5e3722" stroke-width="1.4" fill="none"><path d="M52 84V56l28-18 28 18v28z"/><path d="M74 84V68h12v16M58 62h8v8h-8zM94 62h8v8h-8z"/></g><text x="80" y="28" font-size="10" text-anchor="middle" fill="#5e3722" font-family="Work Sans,sans-serif" transform="rotate(180 80 25)">Hale House · finished 18··</text>`,
  /* the torn note: one picture, which the arrange panel cuts into three strips */
  note: () => `<rect x="6" y="16" width="148" height="78" rx="2" fill="#f6efdc" stroke="#c9bfa8"/>` + ['Spare key is', 'behind Hale’s', 'picture frame.'].map((t, i) => `<text x="80" y="${40 + i * 20}" font-size="15" text-anchor="middle" fill="#3a2a5a" font-family="Georgia,serif" font-style="italic">${t}</text>`).join(''),
  /* the note in your hand: whole once pieced together, three loose strips before that */
  noteCard: s => s.f.pieced ? ART.note() : [[2, 4, -8], [0, 56, 5], [1, 106, -3]].map(([k, x, r]) => `<svg x="${x}" y="4" width="53.3" height="102" viewBox="${k * 53.3} 0 53.3 110" preserveAspectRatio="none"><g transform="rotate(${r} ${k * 53.3 + 26} 55)">${ART.note()}</g></svg>`).join(''),
  candle: () => `<ellipse cx="80" cy="98" rx="30" ry="4" fill="#000" opacity=".35"/><circle cx="80" cy="34" r="26" fill="#e7c46a" opacity=".15"/><rect x="70" y="46" width="20" height="50" rx="2" fill="#efe8d8"/><path d="M80 46v-6" stroke="#2a1a0e" stroke-width="1.4"/><path d="M80 40c-6-6-4-14 0-20 4 6 6 14 0 20z" fill="#ffb02a"/><path d="M80 38c-3-3-2-8 0-11 2 3 3 8 0 11z" fill="#fff0a0"/><rect x="60" y="94" width="40" height="5" rx="2" fill="#b8902f"/>`,
  /* written in lemon juice: only shows where the candle's warmth falls */
  ink: () => `<text x="92" y="66" font-size="13" text-anchor="middle" fill="#8a4a1a" font-family="Georgia,serif" font-style="italic" transform="rotate(-6 92 66)">ends in 87</text>`,
  cover: () => `<rect width="160" height="110" fill="#2a1830"/><rect x="58" y="16" width="44" height="80" rx="2" fill="#5e3722"/><rect x="63" y="22" width="15" height="30" fill="#6d4129"/><rect x="82" y="22" width="15" height="30" fill="#6d4129"/><circle cx="92" cy="60" r="2.5" fill="#d9b24c"/><path d="M58 96 40 110h80l-18-14z" fill="#e7c46a" opacity=".25"/>`,
  end: () => `<rect width="160" height="110" fill="#e7c46a"/><path d="M50 110V20h60v90z" fill="#fff6dc"/><path d="M50 20 30 10v100l20-10z" fill="#5e3722"/>`
};

CardEscape.run({
  id: 'locked-study',                  // also the save key; keep it unique per story
  title: 'The Locked Study',
  tagline: 'A short example story',
  mistakeWord: 'wrong',
  mistakeNoun: 'codes',

  // Background sound: layers chosen from the game state (see engine.js, "ambience").
  ambienceVolume: 3,
  ambience: s => [
    { id: 'room', type: 'noise', color: 'brown', freq: 200, gain: .06 },
    { id: 'clock', type: 'events', every: [1, 1], play: (tone, noise) => noise(0, .025, .07, 2800, 3) },
    { id: 'fire', type: 'events', every: [.1, .6], play: (tone, noise) => noise(0, .02, .03 * Math.random(), 2000 + Math.random() * 2500, 2) }
  ],

  start: { scene: 'study', dealt: [2, 3, 4], say: 'Three cards on the table. Have a look around.' },

  scenes: {
    study: { name: 'Study', cards: [2, 3, 4], desc: 'Book dust and lamplight. The door clicked shut behind you.' }
  },

  /* k is the kind: loc (a place on the table), item or clue (they go to your hand). */
  cards: {
    2: { k: 'loc', t: 'Desk', art: ART.desk, d: s => s.f.drawer ? 'The drawer is open and empty.' : 'A heavy desk, covered in papers. One drawer has a tiny keyhole.', chip: s => s.f.drawer ? ['ok', 'Open'] : ['', 'Locked'] },
    3: { k: 'loc', t: 'Portrait', art: ART.portrait, d: s => s.f.frame ? 'A stern face, and a brass plaque. Nothing more behind the frame.' : 'A stern face above a brass plaque, in a heavy gilt frame.', chip: s => s.f.frame && ['ok', 'Searched'] },
    4: { k: 'loc', t: 'Study door', art: ART.door, d: 'Locked, with a four-digit keypad beside the handle.', chip: () => ['', 'Locked'] },
    5: { k: 'item', t: 'Small key', art: ART.key, d: 'A tiny brass key.' },
    6: { k: 'clue', t: 'Letter', art: ART.letter, d: s => '“The door remembers the year this house was finished. The last of it I wrote where only warmth can read.” Something is drawn on the other side.' + (s.f.ink ? ' In the candlelight, brown letters: “ends in 87”.' : ''), turn: true,
      back: { art: ART.letterBack, d: 'A sketch of the house, signed along one edge. The writing is upside down, and its last two figures are smudged away.' } },
    7: { k: 'item', t: 'Candle', art: ART.candle, d: 'A lit candle from the drawer.',
      reveal: { on: 6, art: ART.ink, r: 22, at: [92, 62], within: 14, prompt: 'Hold the candle behind the letter and move it slowly across.', ok: game => { game.f.ink = 1; game.say('Where the warmth falls, brown letters appear: “ends in 87”.'); } } },
    8: { k: 'clue', t: 'Torn note', art: ART.noteCard, d: s => s.f.pieced ? 'The torn note, pieced back together.' : 'A note torn into three strips.', chip: s => s.f.pieced && ['ok', 'Pieced'] }
  },

  panels: {
    2: s => !s.f.note && { type: 'button', label: 'Search the papers', run: game => { game.f.note = 1; game.deal([8]); game.say('Under the papers: a note, torn into strips.'); } },
    8: s => !s.f.pieced && { type: 'arrange', art: ART.note, strips: 3, start: [2, 0, 1], prompt: 'Put the torn note back together.', ok: game => { game.f.pieced = 1; game.say('The note reads: “Spare key is behind Hale’s picture frame.”'); } },
    3: s => !s.f.frame && { type: 'search', prompt: 'Where is the key? Tap the picture where you want to look.', spots: [{ x: 120, y: 85, r: 8 }], ok: game => { game.f.frame = 1; game.deal([5]); game.say('Tucked behind the corner of the frame: a small key.'); } },
    4: s => ({ type: 'code', chars: 'digits', answer: '1887', prompt: 'Enter the four digits.', fail: 'The keypad buzzes.', ok: game => game.win() })
  },

  uses: {
    '5>2': game => { game.sfx('click'); game.f.drawer = 1; game.drop(5); game.deal([6, 7]); game.say('The drawer slides open. Inside, a folded letter and a candle, still burning.'); }
  },

  hints: {
    2: ['Search the papers on the desk.', 'The drawer needs a key. Where does the note say it is?', 'Drag the small key onto the desk.'],
    8: ['Tap two strips to swap them. The words should run on from strip to strip.'],
    3: ['Look closely at the corners of the frame.', 'Bottom right: something gold peeks out. Tap it.'],
    4: ['The letter mentions the year the house was finished. Turn the letter over.', 'The writing on the back is upside down: rotate the card twice. The last two figures are missing.', 'Shine the candle across the letter. The code is 1887.']
  },
  solved: { 2: s => s.f.drawer, 3: s => s.f.frame, 8: s => s.f.pieced },

  intro: {
    art: ART.cover,
    text: 'A short example of how a Card Escape story works. Get out of the study.'
  },
  end: { no: 9, title: 'Out', art: ART.end, text: 'The keypad chirps and the door swings open onto the hall. That is the whole example: copy this folder to write your own.' }
});
