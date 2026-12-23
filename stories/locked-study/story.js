/*
  The Locked Study: a short example story for the Card Escape engine.
  Copy this folder to start a new story. It uses one of each building block:
  a search button, an item dragged onto a place, a two-sided clue you turn over and rotate,
  a code lock and an ending.
*/
const { rep } = CardEscape.h;

/* Art: plain SVG drawn in a 160x110 box. Each function gets the game state. */
const floor = '<rect y="94" width="160" height="16" fill="#140c18"/>';
const ART = {
  desk: s => floor + `<ellipse cx="80" cy="100" rx="62" ry="4" fill="#000" opacity=".4"/><rect x="20" y="54" width="120" height="10" rx="2" fill="#7a4a2e"/><rect x="26" y="64" width="40" height="32" fill="#5e3722"/><rect x="94" y="64" width="40" height="32" fill="#5e3722"/><rect x="30" y="${s.f.drawer ? 72 : 68}" width="32" height="12" rx="1" fill="${s.f.drawer ? '#8b5a38' : '#6d4129'}"/><circle cx="46" cy="${s.f.drawer ? 78 : 74}" r="2" fill="#d9b24c"/>` + (s.f.drawer ? '' : '<path d="M45.2 75h1.6l.6 3h-2.8z" fill="#1a0f0a"/>') + `<path d="M118 54V30" stroke="#3a2a1a" stroke-width="2.5"/><path d="M106 30h24l-5-12h-14z" fill="#e7c46a"/><circle cx="118" cy="34" r="20" fill="#e7c46a" opacity=".12"/><rect x="60" y="46" width="30" height="8" rx="1" fill="#efe8d8" transform="rotate(-4 75 50)"/>`,
  portrait: s => `<rect x="42" y="8" width="76" height="80" rx="2" fill="#b8902f"/><rect x="48" y="14" width="64" height="68" fill="#3b2a44"/><circle cx="80" cy="40" r="12" fill="#d9b8a0"/><path d="M58 82c0-20 10-28 22-28s22 8 22 28z" fill="#1f1626"/><path d="M68 36c2-10 22-10 24 0" fill="#4a2e22"/><rect x="58" y="91" width="44" height="12" rx="2" fill="#d9b24c"/><text x="80" y="100" font-size="7.5" text-anchor="middle" fill="#2a1a0e" font-family="Work Sans,sans-serif">E. HALE</text>` + (s.f.frame ? '<rect x="40" y="8" width="80" height="82" fill="none" stroke="#e7c46a" stroke-width="2" stroke-dasharray="4 3" transform="rotate(-6 80 50)"/>' : ''),
  door: s => floor + `<rect x="50" y="8" width="60" height="88" rx="2" fill="#5e3722"/><rect x="56" y="14" width="22" height="34" rx="1" fill="#6d4129"/><rect x="82" y="14" width="22" height="34" rx="1" fill="#6d4129"/><rect x="56" y="54" width="22" height="36" rx="1" fill="#6d4129"/><rect x="82" y="54" width="22" height="36" rx="1" fill="#6d4129"/><rect x="114" y="44" width="18" height="24" rx="2" fill="#2a2a2e"/>` + rep(4, i => `<rect x="${117 + (i % 2) * 7}" y="${48 + (i / 2 | 0) * 8}" width="5" height="5" rx="1" fill="#d9b24c"/>`),
  key: () => `<ellipse cx="82" cy="96" rx="44" ry="4" fill="#000" opacity=".35"/><circle cx="52" cy="55" r="14" fill="none" stroke="#d9b24c" stroke-width="7"/><rect x="64" y="51" width="50" height="7" rx="2" fill="#d9b24c"/><rect x="100" y="57" width="5" height="11" fill="#d9b24c"/><rect x="108" y="57" width="5" height="8" fill="#d9b24c"/>`,
  letter: () => `<rect x="30" y="10" width="100" height="92" rx="2" fill="#fff" stroke="#c9bfa8"/>` + rep(8, i => `<path d="M42 ${28 + i * 8}h${76 - (i % 3) * 12}" stroke="#7a6a5e" stroke-width="1.4"/>`) + '<path d="M90 92c6-6 14-6 20 0" stroke="#5e3722" stroke-width="1.4" fill="none"/>',
  /* the back of the letter: a sketch of the house, with the year written upside down */
  letterBack: () => `<rect x="30" y="10" width="100" height="92" rx="2" fill="#fff" stroke="#c9bfa8"/><g stroke="#5e3722" stroke-width="1.4" fill="none"><path d="M52 84V56l28-18 28 18v28z"/><path d="M74 84V68h12v16M58 62h8v8h-8zM94 62h8v8h-8z"/></g><text x="80" y="28" font-size="10" text-anchor="middle" fill="#5e3722" font-family="Work Sans,sans-serif" transform="rotate(180 80 25)">Hale House · finished 1887</text>`,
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
    2: { k: 'loc', t: 'Desk', art: ART.desk, d: s => s.f.drawer ? 'The drawer is open and empty.' : 'A heavy desk. One drawer has a tiny keyhole.', chip: s => s.f.drawer ? ['ok', 'Open'] : ['', 'Locked'] },
    3: { k: 'loc', t: 'Portrait', art: ART.portrait, d: s => s.f.frame ? 'A stern face, and a brass plaque. Nothing more behind the frame.' : 'A stern face above a brass plaque. The frame hangs a little crooked.', chip: s => s.f.frame && ['ok', 'Searched'] },
    4: { k: 'loc', t: 'Study door', art: ART.door, d: 'Locked, with a four-digit keypad beside the handle.', chip: () => ['', 'Locked'] },
    5: { k: 'item', t: 'Small key', art: ART.key, d: 'A tiny brass key.' },
    6: { k: 'clue', t: 'Letter', art: ART.letter, d: '“The door remembers the year this house was finished.” Something is drawn on the other side.', turn: true,
      back: { art: ART.letterBack, d: 'A sketch of the house, signed along one edge. The writing is upside down.' } }
  },

  panels: {
    3: s => !s.f.frame && { type: 'button', label: 'Look behind the frame', run: game => { game.f.frame = 1; game.deal([5]); game.say('Taped behind the frame: a small key.'); } },
    4: s => ({ type: 'code', chars: 'digits', answer: '1887', prompt: 'Enter the four digits.', fail: 'The keypad buzzes.', ok: game => game.win() })
  },

  uses: {
    '5>2': game => { game.sfx('click'); game.f.drawer = 1; game.drop(5); game.deal([6]); game.say('The drawer slides open. Inside, a folded letter.'); }
  },

  hints: {
    3: ['The frame is crooked. Look behind it.'],
    2: ['The drawer needs a key. Check the portrait.', 'Drag the small key onto the desk.'],
    4: ['The letter mentions the year the house was finished. Turn the letter over.', 'The writing on the back is upside down. Rotate the card twice to read it.', 'The code is 1887.']
  },
  solved: { 2: s => s.f.drawer, 3: s => s.f.frame },

  intro: {
    art: ART.cover,
    text: 'A five-minute example of how a Card Escape story works. Get out of the study.'
  },
  end: { no: 7, title: 'Out', art: ART.end, text: 'The keypad chirps and the door swings open onto the hall. That is the whole example: copy this folder to write your own.' }
});
