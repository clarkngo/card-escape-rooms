/*
  The story library. Add one entry per story folder.
  id must match the id passed to CardEscape.run() in that story's story.js
  (the library uses it to show "In progress" or your escape time).
*/
window.STORIES = [
  {
    id: 'midnight-glasshouse',
    path: 'stories/midnight-glasshouse/',
    title: 'The Midnight Glasshouse',
    blurb: 'Locked in a Victorian glasshouse at midnight. Fix the fountain, wake the last orchid and find the brass key before dawn.',
    length: '15–25 min',
    cards: 18,
    cover: '<svg viewBox="0 0 160 110" aria-hidden="true"><rect width="160" height="110" fill="#123a31"/><circle cx="128" cy="24" r="11" fill="#f4f1df"/><circle cx="133" cy="21" r="10" fill="#123a31"/><circle cx="14" cy="14" r="1" fill="#fff"/><circle cx="52" cy="10" r="1" fill="#fff"/><circle cx="96" cy="8" r="1" fill="#fff"/><circle cx="34" cy="30" r="1" fill="#fff"/><rect y="92" width="160" height="18" fill="#06180f"/><path d="M30 92V58h100v34z" fill="#16392f"/><path d="M30 58c0-26 22-40 50-40s50 14 50 40z" fill="#1f5146"/><rect x="60" y="70" width="18" height="22" fill="#e7c46a" opacity=".75"/><path d="M80 18v74M55 24c-6 10-8 22-8 34v34M105 24c6 10 8 22 8 34v34M30 70h100M38 40h84" stroke="#9fd3c0" stroke-width="1.5" opacity=".55" fill="none"/><rect x="74" y="74" width="12" height="18" fill="#0c221c"/><circle cx="80" cy="15" r="3" fill="#d9b24c"/></svg>'
  },
  {
    id: 'night-train',
    path: 'stories/night-train/',
    title: 'The Night Train to Vell',
    blurb: 'You wake on an empty sleeper train racing toward a broken bridge. Get out of your compartment, cross the dining car and stop the engine.',
    length: '20–30 min',
    cards: 22,
    cover: '<svg viewBox="0 0 160 110" aria-hidden="true"><rect width="160" height="110" fill="#0c1424"/><circle cx="124" cy="24" r="10" fill="#f4f1df"/><circle cx="16" cy="14" r="1" fill="#fff"/><circle cx="48" cy="8" r="1" fill="#fff"/><circle cx="84" cy="20" r="1" fill="#fff"/><path d="M0 70l30-26 22 16 26-30 30 28 20-14 32 24v32H0z" fill="#1d2a3e"/><path d="M0 76h160" stroke="#3a2a2e" stroke-width="4"/><path d="M8 78v32M8 92c8-12 20-12 28 0M36 78v32M36 92c8-12 20-12 28 0M64 78v32M64 92c8-12 20-12 28 0M92 78v32M92 92c8-12 20-12 28 0M120 78v32M120 92c8-12 20-12 28 0M148 78v32" stroke="#3a2a2e" stroke-width="3" fill="none"/><rect x="22" y="58" width="30" height="16" rx="2" fill="#7a2230"/><rect x="56" y="58" width="30" height="16" rx="2" fill="#7a2230"/><rect x="25" y="61" width="6" height="5" fill="#e7c46a"/><rect x="35" y="61" width="6" height="5" fill="#e7c46a"/><rect x="45" y="61" width="5" height="5" fill="#e7c46a"/><rect x="59" y="61" width="6" height="5" fill="#e7c46a"/><rect x="69" y="61" width="6" height="5" fill="#e7c46a"/><path d="M90 74V56h22l8 8v10z" fill="#2a2e34"/><rect x="96" y="48" width="6" height="8" fill="#2a2e34"/><path d="M99 46c-4-8 4-12 10-16 6-4 16-2 22-8" stroke="#c9d2d6" stroke-width="5" fill="none" opacity=".5" stroke-linecap="round"/><path d="M120 64l40-8v16z" fill="#e7c46a" opacity=".35"/></svg>'
  },
  {
    id: 'penitent-gull',
    path: 'stories/penitent-gull/',
    title: 'The Penitent Gull',
    blurb: 'A cursed pirate ship. Eight bells have rung, and you are what is left of the crew. Get out of the brig, name the thing below and pay its debt.',
    length: '15–25 min',
    cards: 19,
    cover: '<svg viewBox="0 0 160 110" aria-hidden="true"><rect width="160" height="110" fill="#ffe500"/><circle cx="120" cy="28" r="16" fill="#0b0b0b"/><path d="M60 70V20M60 24c-14 4-20 14-22 30h22M60 30c12 2 18 10 20 24H60M86 70V34M86 36c-8 4-12 10-12 20h12" stroke="#0b0b0b" stroke-width="2" fill="#0b0b0b"/><path d="M36 70h66l-8 12H44z" fill="#0b0b0b"/><path d="M0 84c20-6 40 6 60 0s40-6 60 0 30 6 40 0v26H0z" fill="#0b0b0b"/><path d="M6 110l6-18 6 18zM26 110l6-24 6 24zM46 110l6-30 6 30zM66 110l6-18 6 18zM86 110l6-24 6 24zM106 110l6-30 6 30zM126 110l6-18 6 18zM146 110l6-24 6 24z" fill="#ffe500"/></svg>'
  },
  {
    id: 'theatre-four',
    path: 'stories/theatre-four/',
    title: 'Theatre Four',
    blurb: 'Locked in a hospital equipment depot before dawn. Get out and get an operating theatre ready for the six o’clock case. Uses cards you turn over, rotate and lay on top of each other.',
    length: '10–20 min',
    cards: 14,
    cover: '<svg viewBox="0 0 160 110" aria-hidden="true"><rect width="160" height="110" fill="#0f3d48"/><path d="M80 0v18M80 18l-36 22M80 18l36 22" stroke="#8fa3aa" stroke-width="4"/><path d="M24 44l-14 66h68l-14-66zM96 44l-14 66h68l-14-66z" fill="#fffbe0" opacity=".25"/><ellipse cx="44" cy="44" rx="24" ry="9" fill="#c8d6da"/><ellipse cx="44" cy="46" rx="20" ry="6" fill="#fffbe0"/><ellipse cx="116" cy="44" rx="24" ry="9" fill="#c8d6da"/><ellipse cx="116" cy="46" rx="20" ry="6" fill="#fffbe0"/><rect x="56" y="84" width="48" height="8" rx="3" fill="#4fd1c5"/></svg>'
  },
  {
    id: 'locked-study',
    path: 'stories/locked-study/',
    title: 'The Locked Study',
    blurb: 'A five-minute example that shows every building block. Copy it to write your own story.',
    length: '5 min',
    cards: 6,
    cover: '<svg viewBox="0 0 160 110" aria-hidden="true"><rect width="160" height="110" fill="#2a1830"/><rect x="58" y="16" width="44" height="80" rx="2" fill="#5e3722"/><rect x="63" y="22" width="15" height="30" fill="#6d4129"/><rect x="82" y="22" width="15" height="30" fill="#6d4129"/><rect x="63" y="58" width="15" height="32" fill="#6d4129"/><rect x="82" y="58" width="15" height="32" fill="#6d4129"/><circle cx="99" cy="60" r="2.5" fill="#d9b24c"/><rect x="108" y="48" width="12" height="16" rx="2" fill="#2a2a2e"/><path d="M58 96 40 110h80l-18-14z" fill="#e7c46a" opacity=".25"/></svg>'
  }
];
