/*
  Black Ice: a neon megacity heist for the Card Escape engine.
  Neo-Sendai, 2089. You are a netrunner hired to lift a data shard from the penthouse safe of
  Mira Okafor-Lund, an executive at Halden Kurosawa, an invented megacorp. You are in a server closet
  three floors below, the cameras are watching, and your exit window is twenty minutes.
*/
const { rep } = CardEscape.h;
const { tone, noise, SFX } = CardEscape.audio;

const BG = '#06070d', NEON = '#00f0ff', MAG = '#ff2a6d', LIME = '#c6ff3d', STEEL = '#3a3f55', DSTEEL = '#1d2030', AMBER = '#ffb000', WH = '#e8ecff';
const MONO = 'font-family="JetBrains Mono, Space Mono, monospace"';
const rain = (n = 24) => rep(n, i => `<path d="M${(i * 37) % 160} ${(i * 23) % 110}l-3 10" stroke="${NEON}" stroke-width=".5" opacity=".35"/>`);
const scanlines = () => rep(28, i => `<path d="M0 ${i * 4}h160" stroke="#fff" stroke-width=".3" opacity=".04"/>`);
/* the safe's scanner: a ghost print and three target dots. The lifted print must land on them. */
const DOTS = [[64, 40], [96, 48], [76, 72]];
const print = () => rep(7, i => `<ellipse cx="80" cy="56" rx="${6 + i * 4}" ry="${8 + i * 5}" fill="none" stroke="${MAG}" stroke-width="1.4" opacity=".9"/>`) + `<path d="M56 36c12-10 36-10 48 4" stroke="${MAG}" stroke-width="1.4" fill="none"/>` + DOTS.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="3" fill="${MAG}"/>`).join('') + `<rect x="44" y="18" width="72" height="80" rx="10" fill="${MAG}" opacity=".08" stroke="${MAG}" stroke-width=".8"/><text x="80" y="94" font-size="5" text-anchor="middle" fill="${MAG}" ${MONO}>LIFT · M.O-L · R.INDEX</text>`;

/* the loop footage: one frame of the empty closet. The junction box shows it cut into scrambled strips. */
const feed = () => `<rect width="160" height="110" fill="#0d1226"/>` + scanlines() +
  rep(3, i => `<rect x="${8 + i * 22}" y="20" width="18" height="76" fill="${DSTEEL}" stroke="${STEEL}"/>` + rep(7, j => `<circle cx="${17 + i * 22}" cy="${28 + j * 10}" r="1.4" fill="${(i + j) % 3 ? LIME : NEON}"/>`)) +
  `<rect x="82" y="30" width="34" height="66" fill="${STEEL}"/><rect x="86" y="34" width="26" height="58" fill="#2a2f44"/><circle cx="108" cy="64" r="1.6" fill="${AMBER}"/>` +
  `<circle cx="138" cy="36" r="11" fill="${WH}" opacity=".85"/><path d="M138 36v-7M138 36l5 3" stroke="${BG}" stroke-width="1.6"/>` +
  `<path d="M0 96h160" stroke="${NEON}" stroke-width="1" opacity=".5"/><rect x="4" y="4" width="152" height="11" fill="#000" opacity=".5"/>` +
  `<text x="8" y="12.5" font-size="7.5" fill="${NEON}" ${MONO}>CAM 88-B  ·  SERVER CLOSET  ·  LOOP</text>` +
  `<text x="80" y="106" font-size="6" text-anchor="middle" fill="${MAG}" ${MONO}>● REC   23:41:07</text>`;

const A = {
  hatch: s => `<rect width="160" height="110" fill="${DSTEEL}"/>` + scanlines() + `<rect x="40" y="10" width="80" height="90" rx="4" fill="${STEEL}"/><rect x="46" y="16" width="68" height="78" fill="${s.f.up ? BG : '#2a2f44'}"/>` + (s.f.up ? rep(8, i => `<path d="M52 ${22 + i * 9}h56" stroke="${NEON}" stroke-width="1" opacity=".5"/>`) : `<path d="M46 16l68 78M114 16l-68 78" stroke="${AMBER}" stroke-width="3" opacity=".7"/>`) + `<rect x="124" y="44" width="20" height="26" rx="2" fill="${BG}"/>` + rep(9, i => `<rect x="${127 + (i % 3) * 5.5}" y="${48 + (i / 3 | 0) * 6}" width="4" height="4" fill="${NEON}" opacity=".6"/>`) + `<text x="80" y="106" font-size="5" text-anchor="middle" fill="${WH}" ${MONO}>MAINT · FLOOR 88 → 91</text>`,
  rack: s => `<rect width="160" height="110" fill="${BG}"/><rect x="30" y="6" width="100" height="98" fill="${DSTEEL}"/>` + rep(9, i => `<rect x="36" y="${12 + i * 10}" width="88" height="7" fill="${STEEL}"/>` + rep(6, j => `<circle cx="${42 + j * 6}" cy="${15.5 + i * 10}" r="1.2" fill="${(i + j) % 3 ? LIME : s.f.bypass ? NEON : MAG}"/>`)) + (s.f.jack ? `<path d="M124 50c14 0 20 20 30 30" stroke="${NEON}" stroke-width="2" fill="none"/>` : ''),
  drone: s => `<rect width="160" height="110" fill="${DSTEEL}"/>` + scanlines() + (s.f.drone ? `<path d="M40 96l20-8 20 6 20-10 20 12" stroke="${STEEL}" stroke-width="6" fill="none"/><circle cx="80" cy="90" r="10" fill="${STEEL}"/><path d="M76 84l8 12" stroke="${MAG}" stroke-width="1.5"/>` : `<ellipse cx="80" cy="50" rx="26" ry="14" fill="${STEEL}"/><circle cx="80" cy="54" r="7" fill="${BG}"/><circle cx="80" cy="54" r="3.5" fill="${MAG}"/><path d="M80 54l-30 50h60z" fill="${MAG}" opacity=".12"/>` + [[44, 40], [116, 40]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="14" ry="3" fill="${NEON}" opacity=".35"/><path d="M${x} ${y}v8" stroke="${STEEL}" stroke-width="2"/>`).join('')),
  junction: s => `<rect width="160" height="110" fill="${DSTEEL}"/><rect x="30" y="10" width="100" height="90" rx="4" fill="${STEEL}"/><rect x="36" y="16" width="88" height="78" fill="${BG}"/>` + rep(4, i => `<path d="M40 ${26 + i * 18}h${30 + (i * 13) % 40}v8h${20}" stroke="${s.f.bypass ? NEON : '#3a3f55'}" stroke-width="2" fill="none"/>`) + `<text x="80" y="90" font-size="6" text-anchor="middle" fill="${s.f.bypass ? LIME : MAG}" ${MONO}>${s.f.bypass ? 'CAM LOOP OK' : 'CAMS LIVE'}</text>`,
  emp: () => `<rect width="160" height="110" fill="${BG}"/>` + rain() + `<rect x="58" y="24" width="44" height="62" rx="6" fill="${STEEL}"/><rect x="64" y="30" width="32" height="30" fill="${BG}"/><path d="M80 34l-8 12h8l-4 10 12-14h-8l4-8z" fill="${AMBER}"/><path d="M70 86v12M90 86v12" stroke="${WH}" stroke-width="3"/>`,
  calendar: () => `<rect width="160" height="110" fill="#0d1020"/><rect x="10" y="8" width="140" height="94" rx="4" fill="#11162a" stroke="${NEON}" stroke-width=".8"/><text x="18" y="22" font-size="7" fill="${NEON}" ${MONO}>M.OKAFOR-LUND · TODAY</text>` + ['21:00  Board call (Osaka)', '22:30  Gym, floor 90', '23:45  Penthouse: DO NOT DISTURB', '00:10  Car to orbital port'].map((t, i) => `<text x="18" y="${38 + i * 13}" font-size="6.6" fill="${WH}" ${MONO}>${t}</text>`).join('') + `<text x="142" y="96" font-size="5.5" text-anchor="end" fill="${MAG}" ${MONO}>[FLIP] personal ›</text>`,
  calendarBack: () => `<rect width="160" height="110" fill="#0d1020"/><rect x="10" y="8" width="140" height="94" rx="4" fill="#11162a" stroke="${MAG}" stroke-width=".8"/><text x="18" y="22" font-size="7" fill="${MAG}" ${MONO}>PERSONAL · REMINDERS</text>` + ['- Renew implant warranty', '- Mom’s birthday 11.06', '- Change ALL door codes from', '  mom’s birthday (MMDD) to', '  something less obvious. Later.'].map((t, i) => `<text x="18" y="${38 + i * 12}" font-size="6.6" fill="${WH}" ${MONO}>${t}</text>`).join(''),
  safe: s => `<rect width="160" height="110" fill="#10121c"/><rect x="24" y="8" width="112" height="94" rx="6" fill="${STEEL}"/><rect x="30" y="14" width="100" height="82" rx="4" fill="${s.f.safe ? BG : '#2a2f44'}"/>` + (s.f.safe ? `<rect x="70" y="50" width="20" height="10" rx="2" fill="${LIME}"/><circle cx="80" cy="55" r="18" fill="${LIME}" opacity=".15"/>` : `<rect x="44" y="18" width="72" height="80" rx="10" fill="#0c0e18" stroke="${NEON}" stroke-width=".8"/>` + rep(7, i => `<ellipse cx="80" cy="56" rx="${6 + i * 4}" ry="${8 + i * 5}" fill="none" stroke="${NEON}" stroke-width=".6" opacity=".35"/>`) + DOTS.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="4" fill="none" stroke="${NEON}" stroke-width="1.2"/>`).join('') + `<text x="80" y="94" font-size="5" text-anchor="middle" fill="${NEON}" ${MONO}>PLACE PRINT</text>`),
  glass: s => `<rect width="160" height="110" fill="#10121c"/>` + rain(12) + `<rect y="78" width="160" height="32" fill="#1d2030"/><path d="M62 30h36l-6 48H68z" fill="${NEON}" opacity=".18" stroke="${WH}" stroke-width="1"/><path d="M66 50h28l-2 18H68z" fill="${AMBER}" opacity=".6"/>` + (s.f.print ? '' : rep(4, i => `<ellipse cx="${84 + i * .6}" cy="${44 + i * .4}" rx="${3 + i * 1.5}" ry="${4 + i * 1.8}" fill="none" stroke="${WH}" stroke-width=".5" opacity=".6"/>`)) + `<text x="80" y="100" font-size="5" text-anchor="middle" fill="${WH}" ${MONO}>HALF-FINISHED, STILL COLD</text>`,
  window: s => `<rect width="160" height="110" fill="${BG}"/>` + rep(12, i => `<rect x="${(i * 29) % 150}" y="${30 + (i * 17) % 60}" width="${8 + (i % 3) * 6}" height="${80 - (i * 17) % 60}" fill="#141a30"/>` + rep(4, j => `<rect x="${(i * 29) % 150 + 2}" y="${36 + (i * 17) % 60 + j * 8}" width="2" height="2" fill="${j % 2 ? MAG : NEON}"/>`)) + rain(30) + `<rect x="10" y="6" width="140" height="98" fill="none" stroke="${STEEL}" stroke-width="6"/><path d="M80 6v98" stroke="${STEEL}" stroke-width="4"/>` + (s.done ? `<path d="M80 20L150 104" stroke="${LIME}" stroke-width="1.4"/>` : ''),
  film: () => `<rect width="160" height="110" fill="${BG}"/><g transform="rotate(180 80 55)">${print()}</g>`,
  shard: () => `<rect width="160" height="110" fill="${BG}"/><path d="M70 20l20 0 10 70-20 10-20-10z" fill="${LIME}" opacity=".85"/><path d="M80 20v80" stroke="${BG}" stroke-width="1"/><circle cx="80" cy="55" r="34" fill="${LIME}" opacity=".08"/>`,
  cover: () => `<rect width="160" height="110" fill="${BG}"/>` + rep(10, i => `<rect x="${i * 17}" y="${20 + (i * 31) % 50}" width="14" height="${90 - (i * 31) % 50}" fill="#141a30"/>` + rep(5, j => `<rect x="${i * 17 + 3}" y="${26 + (i * 31) % 50 + j * 9}" width="3" height="2" fill="${(i + j) % 2 ? MAG : NEON}"/>`)) + `<rect x="68" y="6" width="24" height="104" fill="#1d2440"/>` + rep(10, j => `<rect x="72" y="${12 + j * 9}" width="16" height="2" fill="${j === 2 ? LIME : NEON}" opacity=".8"/>`) + rain(30),
  out: () => `<rect width="160" height="110" fill="${BG}"/>` + rep(10, i => `<rect x="${i * 17}" y="${50 + (i * 31) % 30}" width="14" height="${60 - (i * 31) % 30}" fill="#141a30"/>`) + rain(30) + `<path d="M0 10L160 90" stroke="${LIME}" stroke-width="1.2"/><circle cx="92" cy="56" r="4" fill="${MAG}"/><path d="M92 60l-4 10M92 60l4 9" stroke="${MAG}" stroke-width="2"/>`
};

/* ---------- story-only sounds ---------- */
SFX.glitch = () => { for (let i = 0; i < 6; i++) tone(200 + i * 300, i * .05, .05, 'square', .03); };
SFX.zap = () => { noise(0, .5, .5, 3000, 1, 'bandpass', 300); tone(1800, 0, .4, 'sawtooth', .04, 100); };
SFX.access = () => [880, 1320, 1760].forEach((f, i) => tone(f, i * .08, .15, 'sine', .05));
SFX.zip = () => noise(0, 1.4, .25, 1200, 2, 'bandpass', 4000);

CardEscape.run({
  id: 'black-ice',
  saveVersion: 2,
  title: 'Black Ice',
  tagline: 'An escape room played with cards',
  logo: '<svg viewBox="0 0 64 56" aria-hidden="true"><path d="M22 4h20l10 48-20 4-20-4z" fill="#00f0ff" opacity=".25" stroke="#00f0ff"/><path d="M28 18h8l4 22-8 4-8-4z" fill="#ff2a6d"/></svg>',
  mistakeWord: 'alerts',
  mistakeNoun: 'tripped',
  ratingName: 'clean runs',
  par: { mistakes: 2, hints: 3, minutes: 20 },
  noEffect: (a, b) => `The ${a.t.toLowerCase()} won't interface with the ${b.t.toLowerCase()}. Your HUD flashes: INCOMPATIBLE.`,

  // Background sound: layers chosen from the game state (see engine.js, "ambience").
  ambienceVolume: 1.7,
  ambience: s => [
    { id: 'rain', type: 'noise', color: 'white', filter: 'bandpass', freq: 4200, q: .4, gain: s.sc === 'B' || s.done ? .035 : .012, swell: { rate: .07, depth: .3 } },
    !s.done && { id: 'synth', type: 'drone', notes: [55, 82.4, 110], wave: 'sawtooth', freq: 700, gain: .012, sweep: { rate: .03, depth: .6 }, swell: { rate: .05, depth: .3 } },
    s.sc === 'A' && !s.done && { id: 'servers', type: 'noise', color: 'brown', freq: 220, gain: .09 },
    s.sc === 'A' && !s.done && { id: 'data', type: 'events', every: [.4, 1.8], play: tone => tone(1800 + Math.random() * 2400, 0, .03, 'square', .004) },
    s.sc === 'B' && { id: 'sirens', type: 'events', every: [18, 32], play: tone => { tone(650, 0, 1.6, 'sine', .006, 820); tone(820, 1.6, 1.6, 'sine', .006, 650); } },
    s.done && { id: 'height', type: 'noise', color: 'pink', filter: 'bandpass', freq: 900, q: .7, gain: .06, swell: { rate: .1, depth: .5 } }
  ],

  start: { scene: 'A', dealt: [2, 3, 4, 5], say: 'Floor 88, server closet. Twenty minutes until the exec gets back. The cameras are live and a drone is on patrol.' },

  scenes: {
    A: { name: 'Server closet', cards: [2, 3, 4, 5], desc: 'Hot air, blinking racks, and a maintenance hatch up to the penthouse.' },
    B: { name: 'Penthouse', cards: [10, 11, 12], desc: 'Floor 91. Rain on glass, a whole city of neon below, and a very expensive safe.', open: s => s.f.up }
  },

  cards: {
    2: { k: 'loc', t: 'Maintenance hatch', art: A.hatch, d: s => s.f.up ? 'Open. The shaft climbs to the penthouse.' : 'A service hatch up to floor 91, with a four-digit keypad. The drone’s camera points straight at it.', chip: s => s.f.up ? ['ok', 'Open'] : ['', 'Locked'] },
    3: { k: 'loc', t: 'Server rack', art: A.rack, d: s => s.f.jack ? 'You are jacked in. The exec’s personal data is open to you.' : 'The building’s private servers. Jack in while the cameras are watching, and the black ice will fry you.', chip: s => s.f.jack && ['ok', 'Jacked in'] },
    4: { k: 'loc', t: 'Security drone', art: A.drone, d: s => s.f.drone ? 'A dead drone on the floor, smoking slightly.' : 'A hovering drone with a red eye, sweeping the closet on a loop.', chip: s => s.f.drone ? ['ok', 'Down'] : ['', 'Patrolling'] },
    5: { k: 'loc', t: 'Junction box', art: A.junction, d: s => s.f.bypass ? 'The cameras are looping old footage of an empty room.' : 'The camera feeds run through here. A loop of old footage is ready to play, but its frame is scrambled.', chip: s => s.f.bypass ? ['ok', 'Looping'] : ['', 'Live'] },
    6: { k: 'item', t: 'EMP spike', art: A.emp, d: 'An overcharged capacitor pulled from the junction box. Single use, very short range.' },
    7: { k: 'clue', t: 'Exec’s calendar', art: A.calendar, d: 'Mira Okafor-Lund’s schedule for tonight, pulled from the servers. There is a second page.', back: { art: A.calendarBack, d: 'Her personal reminders.' } },
    8: { k: 'item', t: 'Lifted print', art: A.film, d: 'Her right index fingerprint, lifted on a strip of film. Lay it on a scanner.',
      overlay: { on: 10, art: print, pivot: [80, 56], start: { x: 24, y: -14, r: 180 }, prompt: 'Turn the print the right way up, then slide it until its three dots sit in the scanner’s three rings.', ok: g => { g.sfx('access'); g.f.safe = 1; g.drop(8); g.deal([9]); g.say('MATCH: OKAFOR-LUND, M. The safe sighs open. Inside, glowing faintly: the data shard.'); } } },
    9: { k: 'item', t: 'Data shard', art: A.shard, d: 'The job. Glowing faintly, worth more than the floor you are standing on.' },
    10: { k: 'loc', t: 'Holo-safe', art: A.safe, d: s => s.f.safe ? 'Open. Empty, now.' : 'A fingerprint scanner with three glowing target points.', chip: s => s.f.safe ? ['ok', 'Open'] : ['', 'Locked'] },
    11: { k: 'loc', t: 'Cocktail glass', art: A.glass, d: s => s.f.print ? 'Wiped clean, by you.' : 'A half-finished drink, still cold. There is a clean fingerprint on the glass.', chip: s => s.f.print && ['ok', 'Lifted'] },
    12: { k: 'loc', t: 'Window', art: A.window, d: 'Ninety-one floors above the street. Your grapple line is ready to fire across to the next tower.' }
  },

  panels: {
    5: s => !s.f.bypass && { type: 'arrange', art: feed, strips: 4, start: [2, 0, 3, 1], okSound: 'access', prompt: 'The loop footage is scrambled. Put the frame back together, so the cameras show a believable empty room.', ok: g => { g.f.bypass = 1; g.deal([6]); g.say('The cameras loop to an empty room. A spare capacitor pops loose: overload it and it makes a nice EMP spike.'); } },
    3: s => !s.f.jack && { type: 'button', label: 'Jack in', run: g => {
      if (!g.f.bypass) { g.sfx('zap'); return g.miss('Black ice. The security AI sees you on camera and bites. Loop the cameras first.'); }
      g.sfx('glitch'); g.f.jack = 1; g.deal([7]); g.say('You slide past the ice. Her calendar is right there, with a second, personal page.');
    } },
    2: s => s.f.up ? s.sc === 'A' && { type: 'goto', label: 'Climb to the penthouse', scene: 'B' } : { type: 'code', chars: 'digits', answer: '1106', prompt: 'Enter the four-digit code.', fail: 'ACCESS DENIED. The keypad flashes red.', ok: g => {
      if (!g.f.drone) { g.sfx('zap'); return g.miss('The hatch opens, the drone turns, and alarms scream. You slam it shut and hide. Deal with the drone first.'); }
      g.sfx('access'); g.f.up = 1; g.scene('B'); g.deal([10, 11, 12], false); g.say('The hatch slides open. You climb into the penthouse: rain on glass, neon below, a safe on the far wall.');
    } },
    11: s => !s.f.print && { type: 'button', label: 'Lift the print', run: g => { g.f.print = 1; g.deal([8]); g.say('You roll the print onto a strip of film. Right index finger. Perfect.'); } },
    12: s => !s.done && { type: 'button', label: 'Fire the grapple and go', run: g => {
      if (!g.has(9)) { g.sfx('nope'); return g.say('You are not leaving without the shard.'); }
      g.sfx('zip'); g.win();
    } }
  },

  uses: {
    '6>4': g => { g.sfx('zap'); g.f.drone = 1; g.drop(6); g.say('You flick the spike under the drone. A blue crack, and it drops out of the air.'); },
    '6>3': g => { g.sfx('nope'); g.say('An EMP in a server rack would wipe the very data you need.'); },
    '8>11': g => { g.say('The print is already lifted. It goes on the safe’s scanner.'); }
  },

  hints: {
    5: ['Put the strips of the loop frame back in order. Tap two to swap them.', 'The caption runs along the top; the racks are on the left, the door and clock on the right.'],
    3: ['Loop the cameras before you jack in.'],
    4: ['The junction box gives you something that kills drones.', 'Use the EMP spike on the drone.'],
    2: ['The calendar has a second page. Turn it over.', 'She uses her mother’s birthday as a door code: month then day.', 'The code is 1106.'],
    11: ['Lift the fingerprint from the glass.'],
    10: ['Drag the lifted print onto the safe. Rotate it the right way up and slide it until its three dots sit on the scanner’s three rings.'],
    12: ['Take the shard and fire the grapple.']
  },
  solved: { 5: s => s.f.bypass, 3: s => s.f.jack, 4: s => s.f.drone, 2: s => s.f.up, 11: s => s.f.print, 10: s => s.f.safe, 12: s => s.done },

  intro: {
    art: A.cover,
    title: 'Black Ice',
    text: 'Neo-Sendai, 2089. The job: one data shard from the penthouse safe of Mira Okafor-Lund, an executive at Halden Kurosawa. You are a netrunner in a borrowed maintenance uniform, three floors below her, in a server closet. She will be back in twenty minutes.',
    how: [
      ['M3 5h9v14H3zM12 9l6-3 3 12-6 3z', 'Tap a card to look closer. Some cards can be turned over or laid over others.'],
      ['M4 12h12M12 6l6 6-6 6', 'Drag a card from your hand onto another card to use them together.'],
      ['M11 3l9 16H2z', 'Tripping an alert counts against you. Each hint adds one to your count.']
    ],
    button: 'Start the run'
  },
  end: {
    no: 13, title: 'Clean exit', art: A.out,
    text: 'The grapple bites into the tower across the street, and you zip out over ninety floors of rain and neon with the shard against your chest. Behind you, the cameras show an empty room. By the time Mira Okafor-Lund comes back for her drink, you are four districts away, eating noodles.'
  }
});
