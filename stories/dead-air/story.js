/*
  Dead Air: a neon-noir chase for the Card Escape engine.
  1986. You are the overnight DJ at a small radio station. A soldier from 2041 says a machine
  has come back to stop tonight's broadcast. Get the transmitter running, put her tape on air,
  and get to the roof before it reaches you.
*/
const { rep } = CardEscape.h;
const { tone, noise, SFX } = CardEscape.audio;

const PK = '#ff2fb3', CY = '#2de2e6', YL = '#f9f871', BK = '#07040f', NV = '#1b1030', MT = '#9aa0b8', RD = '#ff3b3b';
const M = 'font-family="Space Mono, Courier New, monospace"';
const grid = () => `<rect width="160" height="110" fill="${BK}"/>` + rep(9, i => `<path d="M0 ${70 + i * i * .9}h160" stroke="${PK}" stroke-width=".5" opacity="${.15 + i * .05}"/>`) + rep(13, i => `<path d="M${80 + (i - 6) * 6} 70L${80 + (i - 6) * 30} 110" stroke="${PK}" stroke-width=".5" opacity=".3"/>`);
/* how close the machine is: 0 lobby, 1 stairs, 2 corridor, 3 outside the studio */
const near = s => (s.f.studio ? 1 : 0) + (s.f.tx ? 1 : 0) + (s.f.air ? 1 : 0);
const hunter = (x, y, k = 1) => `<g transform="translate(${x} ${y}) scale(${k})"><path d="M-6 30V8c0-6 12-6 12 0v22z" fill="#2a2540"/><circle cx="0" cy="0" r="6" fill="#3a3456"/><circle cx="2.2" cy="-.5" r="1.4" fill="${RD}"/><path d="M-9 10l-3 14M9 10l3 14" stroke="#2a2540" stroke-width="3"/></g>`;

const A = {
  desk: s => `<rect width="160" height="110" fill="${NV}"/><rect x="104" y="8" width="48" height="36" rx="3" fill="#111"/><rect x="108" y="12" width="40" height="28" fill="#0d1a17"/>` + rep(6, i => `<path d="M108 ${14 + i * 5}h40" stroke="${CY}" stroke-width=".4" opacity=".4"/>`) + hunter(116 + near(s) * 7, 20 - near(s), .55 + near(s) * .12) + `<text x="128" y="50" font-size="5" text-anchor="middle" fill="${MT}" ${M}>CAM ${['LOBBY', 'STAIRS', 'HALL', 'DOOR'][near(s)]}</text><path d="M6 62h148l6 40H0z" fill="#2b2147"/><rect x="10" y="66" width="140" height="10" rx="2" fill="#120b22"/>` + rep(10, i => `<rect x="${16 + i * 13}" y="${80 + (i * 7) % 12}" width="6" height="4" rx="1" fill="${i % 3 ? CY : PK}"/><path d="M${19 + i * 13} 80v18" stroke="#0a0614" stroke-width="1.4"/>`) + `<rect x="14" y="14" width="54" height="22" rx="3" fill="${s.f.air ? RD : '#3a1020'}"/><text x="41" y="29" font-size="10" text-anchor="middle" fill="${s.f.air ? '#fff' : '#7a3a4a'}" font-weight="700" ${M}>ON AIR</text>`,
  deck: s => `<rect width="160" height="110" fill="${NV}"/><rect x="16" y="20" width="128" height="72" rx="4" fill="#cfd2dc"/><rect x="16" y="20" width="128" height="12" rx="4" fill="#9a9fb2"/><text x="24" y="29" font-size="6" fill="${NV}" font-weight="700" ${M}>STUDIO DECK B</text><rect x="30" y="38" width="100" height="34" rx="3" fill="#20203a"/>` + (s.f.loaded ? `<rect x="40" y="42" width="80" height="26" rx="3" fill="${YL}"/><circle cx="62" cy="55" r="7" fill="#20203a"/><circle cx="98" cy="55" r="7" fill="#20203a"/><text x="80" y="47.5" font-size="4.6" text-anchor="middle" fill="${NV}" ${M}>PLAY ON AIR</text>` : '') + rep(5, i => `<rect x="${32 + i * 20}" y="76" width="16" height="10" rx="1.5" fill="${i === 1 && s.f.air ? PK : '#5a5f74'}"/>`) + `<circle cx="132" cy="27" r="2.5" fill="${s.f.power ? '#3dff8a' : '#333'}"/>`,
  door: s => `<rect width="160" height="110" fill="${NV}"/><rect x="40" y="6" width="80" height="98" fill="${s.f.studio ? '#0a0614' : '#3b3358'}"/>` + (s.f.studio ? `<path d="M40 6l26 6v86l-26 6z" fill="#4a4270"/>` + rep(5, i => `<path d="M${80 + i * 6} 104l${10 + i * 4} -60" stroke="${CY}" stroke-width=".6" opacity=".3"/>`) : `<rect x="54" y="18" width="52" height="30" fill="#14102a" stroke="${MT}"/><text x="80" y="36" font-size="7" text-anchor="middle" fill="${PK}" ${M}>STUDIO A</text><rect x="104" y="58" width="12" height="18" rx="1.5" fill="#111"/>` + rep(9, i => `<rect x="${105.5 + (i % 3) * 3.4}" y="${61 + (i / 3 | 0) * 4}" width="2.4" height="2.6" fill="${MT}"/>`) + `<circle cx="110" cy="57" r="1.4" fill="${RD}"/><path d="M40 50h80" stroke="#1b1030" stroke-width="2"/>`) + `<text x="80" y="102" font-size="5" text-anchor="middle" fill="${MT}" ${M}>MAG LOCK · FAIL SECURE</text>`,
  jacket: s => `<rect width="160" height="110" fill="${NV}"/><path d="M0 92h160v18H0z" fill="#120b22"/><path d="M38 90c-4-30 6-56 20-64l22 8 22-8c14 8 24 34 20 64z" fill="#3e3528"/><path d="M80 34v56" stroke="#2a2419" stroke-width="2"/><path d="M58 26l22 16 22-16" stroke="#2a2419" stroke-width="3" fill="none"/><path d="M90 56c6 4 10 10 8 18" stroke="${RD}" stroke-width="3" fill="none" opacity=".8"/><rect x="50" y="60" width="18" height="12" rx="1" fill="#2a2419"/><text x="80" y="20" font-size="5.5" text-anchor="middle" fill="${MT}" ${M}>LEFT ON THE CHAIR</text>` + (s.f.jacket ? '' : `<rect x="52" y="56" width="14" height="9" rx="1" fill="${YL}"/>`),
  cassette: () => grid() + `<rect x="28" y="22" width="104" height="66" rx="5" fill="${YL}"/><rect x="38" y="28" width="84" height="22" rx="2" fill="#fff"/><text x="80" y="37" font-size="6.5" text-anchor="middle" fill="${NV}" font-weight="700" ${M}>PLAY ON AIR</text><text x="80" y="46" font-size="5.5" text-anchor="middle" fill="${PK}" ${M}>101.3 · DON'T STOP IT</text><rect x="48" y="56" width="64" height="20" rx="10" fill="#20203a"/><circle cx="60" cy="66" r="6" fill="${YL}"/><circle cx="100" cy="66" r="6" fill="${YL}"/><text x="124" y="84" font-size="6" text-anchor="end" fill="${NV}" ${M}>A ›</text>`,
  cassetteBack: () => grid() + `<rect x="28" y="22" width="104" height="66" rx="5" fill="#e7e09a"/><text x="36" y="36" font-size="6" fill="${NV}" font-family="Caveat, cursive" font-weight="700">If the doors seal: the code is</text><text x="36" y="46" font-size="6" fill="${NV}" font-family="Caveat, cursive" font-weight="700">the year I came from. Backwards.</text><text x="80" y="64" font-size="15" text-anchor="middle" fill="${PK}" font-family="Caveat, cursive" font-weight="700">2041</text><text x="36" y="80" font-size="5.5" fill="${NV}" font-family="Caveat, cursive" font-weight="700">It won't guess backwards. — R.</text>`,
  tx: s => `<rect width="160" height="110" fill="${NV}"/><rect x="20" y="8" width="120" height="94" rx="3" fill="#2d2a3e"/><text x="80" y="20" font-size="6.5" text-anchor="middle" fill="${CY}" ${M}>TX-5 · 101.3 FM</text>` + ['FIL', 'ANT', 'PLT', 'MOD'].map((n, i) => `<circle cx="${40 + i * 27}" cy="44" r="9" fill="#151325" stroke="${MT}"/><path d="M${40 + i * 27} 44l${s.f.tx ? 6 : -5} -5" stroke="${s.f.tx ? YL : MT}" stroke-width="2"/><text x="${40 + i * 27}" y="62" font-size="5" text-anchor="middle" fill="${MT}" ${M}>${n}</text>`).join('') + `<rect x="34" y="72" width="92" height="18" rx="2" fill="#0d0b18"/>` + rep(14, i => `<rect x="${37 + i * 6.3}" y="${88 - (s.f.tx ? 4 + (i * 37) % 13 : 2)}" width="4" height="${s.f.tx ? 4 + (i * 37) % 13 : 2}" fill="${s.f.tx ? CY : '#333'}"/>`),
  fuses: s => `<rect width="160" height="110" fill="${NV}"/><rect x="34" y="6" width="92" height="98" rx="3" fill="#8b8fa3"/><rect x="40" y="12" width="80" height="86" fill="#2a2638"/>` + rep(6, i => `<rect x="${48 + (i % 3) * 24}" y="${22 + (i / 3 | 0) * 30}" width="16" height="22" rx="2" fill="#151325"/><rect x="${52 + (i % 3) * 24}" y="${26 + (i / 3 | 0) * 30}" width="8" height="14" fill="${s.f.power ? (i % 2 ? CY : YL) : '#3a364d'}"/>`) + `<path d="M40 84h80" stroke="${s.f.power ? CY : RD}" stroke-width="2" stroke-dasharray="4 3"/><text x="80" y="94" font-size="5" text-anchor="middle" fill="${MT}" ${M}>${s.f.power ? 'MAINS OK' : 'SURGE · REROUTE'}</text>`,
  locker: s => `<rect width="160" height="110" fill="${NV}"/><rect x="44" y="6" width="72" height="98" fill="#5a6075"/><path d="M80 6v98" stroke="#3b4052" stroke-width="2"/>` + rep(5, i => `<path d="M${50} ${14 + i * 4}h${22}M${88} ${14 + i * 4}h22" stroke="#3b4052" stroke-width="1.4"/>`) + (s.f.locker ? `<path d="M80 6l28 6v86l-28 6z" fill="#6c7389"/><path d="M60 40l-8 40" stroke="${RD}" stroke-width="4"/><path d="M52 80l-6 8M52 80l4 9" stroke="${RD}" stroke-width="3"/>` : `<rect x="74" y="50" width="12" height="8" rx="1" fill="${YL}"/>`) + `<text x="80" y="100" font-size="5" text-anchor="middle" fill="#cfd2dc" ${M}>TOOLS</text>`,
  hatch: s => `<rect width="160" height="110" fill="${NV}"/><path d="M46 110L66 20h28l20 90" fill="#2a2540"/>` + rep(8, i => `<path d="M${50 + i * 1.6} ${104 - i * 11}h${60 - i * 3.2}" stroke="${MT}" stroke-width="2.5"/>`) + `<rect x="54" y="6" width="52" height="14" fill="${s.f.hatch ? '#5a6075' : '#3b4052'}"/>` + (s.f.hatch ? `<rect x="58" y="0" width="44" height="8" fill="#0a1228"/>` + rep(6, i => `<path d="M${60 + i * 7} 0l-2 7" stroke="${CY}" stroke-width=".6"/>`) : `<path d="M70 20v8a6 6 0 0 0 12 0v-8" stroke="${MT}" stroke-width="2.5" fill="none"/><rect x="72" y="28" width="12" height="10" rx="1.5" fill="${YL}"/>`),
  cutters: () => grid() + `<path d="M40 86l40-40M60 96l30-44" stroke="${RD}" stroke-width="7" stroke-linecap="round"/><path d="M80 46l20-24 8 4-18 26zM90 52l26-16 4 8-24 14z" fill="#cfd2dc"/><circle cx="88" cy="48" r="4" fill="#555"/>`,
  checklist: () => `<rect width="160" height="110" fill="#eeeae0"/><g transform="rotate(90 80 55)"><rect x="34" y="-20" width="92" height="150" fill="#fff" stroke="#bbb"/><text x="80" y="-6" font-size="6.6" text-anchor="middle" fill="${NV}" font-weight="700" ${M}>TX-5 COLD START</text>` + ['1. FILAMENT', '2. ANTENNA LOAD', '3. PLATE', '4. MODULATOR'].map((t, i) => `<text x="40" y="${14 + i * 18}" font-size="7.4" fill="${NV}" ${M}>${t}</text>`).join('') + `<text x="40" y="96" font-size="5" fill="${PK}" ${M}>Out of order = tubes blow.</text></g><rect x="4" y="44" width="14" height="22" fill="#e8d86a" opacity=".8"/>`,
  cover: () => grid() + `<circle cx="80" cy="58" r="30" fill="${PK}" opacity=".85"/>` + rep(5, i => `<rect x="44" y="${50 + i * 6}" width="72" height="${2 + i * .5}" fill="${BK}"/>`) + `<path d="M76 8v54M70 14l6-6 6 6M60 26l16-10 16 10M66 40l10-8 10 8" stroke="${CY}" stroke-width="2" fill="none"/><circle cx="76" cy="8" r="3" fill="${RD}"/>`,
  roof: () => grid() + `<path d="M0 70h160" stroke="${PK}"/><circle cx="120" cy="30" r="14" fill="${YL}" opacity=".9"/><path d="M30 70V30M24 38l6-8 6 8M18 50l12-10 12 10" stroke="${CY}" stroke-width="2" fill="none"/><path d="M62 70v-10h8v10M66 60v-6" stroke="#fff" stroke-width="2"/>` + rep(12, i => `<path d="M${i * 14} ${i % 2 * 8}l-6 16" stroke="${MT}" stroke-width=".6" opacity=".6"/>`)
};

/* ---------- story-only sounds ---------- */
SFX.static = () => { noise(0, 1.4, .18, 3200, .6, 'bandpass', 1200); tone(523, .5, .6, 'square', .02); };
SFX.clunk = () => { noise(0, .15, .5, 900, 1, 'lowpass'); tone(110, 0, .12, 'square', .05, 60); };
SFX.powerup = () => { tone(60, 0, 1.4, 'sawtooth', .05, 240); tone(120, .2, 1.2, 'sine', .06, 480); };
SFX.stomp = () => [0, .55, 1.1].forEach(t => { noise(t, .3, .45, 180, .8, 'lowpass', 60); tone(55, t, .25, 'sine', .25, 35); });
SFX.crash = () => { noise(0, 1.6, .5, 5000, .4, 'highpass', 900); noise(0, .5, .5, 300, .6, 'lowpass', 80); };

CardEscape.run({
  id: 'dead-air',
  title: 'Dead Air',
  tagline: 'An escape room played with cards',
  logo: '<svg viewBox="0 0 64 56" aria-hidden="true"><circle cx="32" cy="28" r="20" fill="#ff2fb3"/><rect x="12" y="26" width="40" height="3" fill="#07040f"/><rect x="12" y="33" width="40" height="4" fill="#07040f"/><path d="M30 2v22M24 8l6-6 6 6" stroke="#2de2e6" stroke-width="2.5" fill="none"/></svg>',
  mistakeWord: 'blown',
  mistakeNoun: 'fuses',
  ratingName: 'signal bars',
  par: { mistakes: 2, hints: 3, minutes: 20 },
  noEffect: (a, b) => `The ${a.t.toLowerCase()} does nothing for the ${b.t.toLowerCase()}. On the monitor, the figure keeps walking.`,

  // Background sound: layers chosen from the game state (see engine.js, "ambience").
  ambienceVolume: 1.2,
  ambience: s => [
    { id: 'rain', type: 'noise', color: 'pink', filter: 'highpass', freq: 900, gain: .03, swell: { rate: .05, depth: .3 } },
    !s.f.power && { id: 'dark', type: 'drone', notes: [41.2, 61.7], wave: 'sawtooth', freq: 180, gain: .03, swell: { rate: .08, depth: .5 } },
    s.f.power && { id: 'mains', type: 'drone', notes: [60, 120, 180], wave: 'sine', detune: 1, gain: .01 },
    s.sc === 'B' && s.f.power && { id: 'static', type: 'noise', color: 'white', filter: 'bandpass', freq: 3200, q: .7, gain: .012, swell: { rate: .4, depth: .7 } },
    !s.done && { id: 'steps', type: 'events', every: s.f.air ? [1.4, 2] : [5, 9], near: !!s.f.air, play: (tone, noise, l) => tone(52, 0, .3, 'sine', l.near ? .08 : .04, 38) }
  ],

  start: { scene: 'A', dealt: [2, 3, 4, 5], say: 'The power died, the studio door sealed, and the lobby camera shows something walking in out of the rain.' },

  scenes: {
    A: { name: 'Studio A', cards: [2, 3, 4, 5], desc: 'Two in the morning, egg-box foam on the walls, and a bloodstained jacket on the guest chair.' },
    B: { name: 'Transmitter room', cards: [10, 11, 12, 13], desc: 'Racks of humming valves, a fuse box, and a ladder to the roof.', open: s => s.f.studio }
  },

  cards: {
    2: { k: 'loc', t: 'Mixing desk', art: A.desk, d: s => s.f.air ? 'You are on air. The tape is playing to the whole city.' : 'Your desk, and a security monitor. The figure on it does not hurry, and does not stop.', chip: s => s.f.air ? ['ok', 'On air'] : ['', 'Off air'] },
    3: { k: 'loc', t: 'Tape deck', art: A.deck, d: s => s.f.loaded ? 'Her cassette is in, cued up and ready.' : s.f.power ? 'The deck has power again. The tray is empty.' : 'Dead, like everything else on this floor.', chip: s => s.f.loaded ? ['ok', 'Loaded'] : ['', s.f.power ? 'Empty' : 'No power'] },
    4: { k: 'loc', t: 'Studio door', art: A.door, d: s => s.f.studio ? 'Open. The corridor leads to the transmitter room.' : 'The surge tripped the magnetic lock. It wants a four-digit override.', chip: s => s.f.studio ? ['ok', 'Open'] : ['', 'Sealed'] },
    5: { k: 'loc', t: 'Her jacket', art: A.jacket, d: s => s.f.jacket ? 'Empty pockets, and a hole you try not to look at.' : 'The soldier left it when she went to hold the stairwell. “Everything you need is in the pocket,” she said.', chip: s => s.f.jacket && ['ok', 'Searched'] },
    6: { k: 'item', t: 'Cassette', art: A.cassette, d: 'Her tape. The label says to play it on air. Something is scrawled on the back.', back: { art: A.cassetteBack, d: 'Handwriting on the back of the cassette.' } },
    10: { k: 'loc', t: 'Transmitter', art: A.tx, d: s => s.f.tx ? 'Warm and humming, pushing 5 kilowatts into the night.' : s.f.power ? 'Power is back. The four start-up dials wait to be turned, in the right order.' : 'Cold. The whole floor is without power.', chip: s => s.f.tx ? ['ok', 'Live'] : ['', s.f.power ? 'Cold' : 'No power'] },
    11: { k: 'loc', t: 'Fuse box', art: A.fuses, d: s => s.f.power ? 'Power rerouted. The building hums again.' : 'The surge cooked the main line. The fuses could be rerouted around it.', chip: s => s.f.power ? ['ok', 'Power on'] : ['', 'Tripped'] },
    12: { k: 'loc', t: 'Tool locker', art: A.locker, d: s => s.f.locker ? 'Mostly empty now.' : 'A dented engineering locker, not locked.', chip: s => s.f.locker && ['ok', 'Searched'] },
    13: { k: 'loc', t: 'Roof hatch', art: A.hatch, d: s => s.f.hatch ? 'Open to the rain.' : 'A ladder up to a hatch with a padlock the size of your fist.', chip: s => s.f.hatch ? ['ok', 'Open'] : ['', 'Padlocked'] },
    14: { k: 'item', t: 'Bolt cutters', art: A.cutters, d: 'Big, red, and heavy enough to feel like a plan.' },
    15: { k: 'clue', t: 'Start-up checklist', art: A.checklist, turn: true, d: 'The transmitter’s cold-start checklist, taped in sideways by an engineer in a hurry.' }
  },

  panels: {
    5: s => !s.f.jacket && { type: 'button', label: 'Search the pockets', run: g => { g.f.jacket = 1; g.deal([6]); g.say('A cassette. On the front: PLAY ON AIR. There is writing on the back.'); } },
    4: s => s.f.studio ? s.sc === 'A' && { type: 'goto', label: 'Go to the transmitter room', scene: 'B' } : { type: 'code', chars: 'digits', answer: '1402', prompt: 'Enter the four-digit override.', fail: 'Wrong code. The lock buzzes, and on the monitor the figure looks up at the camera.', ok: g => { g.sfx('clunk'); g.f.studio = 1; g.scene('B'); g.deal([10, 11, 12, 13], false); g.say('The lock clunks open. You run down the dark corridor to the transmitter room. Behind you, on the stairs, something heavy is climbing.'); } },
    11: s => ({ type: 'pipes', done: !!s.f.power, okSound: 'powerup', base: [12, 5, 6, 3, 10, 12, 9, 10, 3], start: [1, 2, 3, 2, 1, 1, 2, 3, 1], inlet: [0, 8], outlet: [8, 2], prompt: 'Turn the fuse links so power runs from the mains on the left to the building on the right.', donePrompt: 'Power runs through to the building.', ok: g => { g.f.power = 1; g.say('The lights stutter back on all over the building. Including, you realise, the ones that show where you are.'); } }),
    12: s => !s.f.locker && { type: 'button', label: 'Open the locker', run: g => { g.f.locker = 1; g.deal([14, 15]); g.say('Bolt cutters, and a checklist that was taped inside the door.'); } },
    10: s => s.f.power && !s.f.tx && { type: 'sequence', options: [{ id: 'plt', label: 'Plate', sfx: 'turn' }, { id: 'mod', label: 'Modulator', sfx: 'turn' }, { id: 'fil', label: 'Filament', sfx: 'turn' }, { id: 'ant', label: 'Antenna load', sfx: 'turn' }], answer: ['fil', 'ant', 'plt', 'mod'], prompt: 'Bring the transmitter up from cold, one dial at a time.', fail: 'A valve pops with a blue flash. You shut it all down and start again.', ok: g => { g.sfx('powerup'); g.f.tx = 1; g.say('The meters swing up. 101.3 is live. Down the corridor, a door is torn off its hinges.'); g.sfx('crash'); } },
    2: s => !s.f.air && { type: 'button', label: 'Go on air', run: g => {
      const gaps = [!g.f.tx && 'the transmitter is cold', !g.f.loaded && 'there is no tape in the deck'].filter(Boolean);
      if (gaps.length) { g.sfx('nope'); return g.say('You reach for the fader and stop: ' + gaps.join(', and ') + '.'); }
      g.sfx('static'); g.f.air = 1; g.say('ON AIR lights up red. Her voice goes out across the city: dates, places, what to build and what to burn. On the monitor, it is outside the studio door. Get to the roof.');
    } }
  },

  uses: {
    '6>3': g => { if (!g.f.power) { g.sfx('nope'); return g.say('The tray won’t open. There is no power on this floor.'); } g.sfx('clunk'); g.f.loaded = 1; g.drop(6); g.say('You slot the cassette in and cue it up.'); },
    '14>13': g => { if (!g.f.air) { g.sfx('nope'); return g.say('Not yet. If you run now, nobody hears the warning, and none of this mattered.'); } g.sfx('clunk'); g.f.hatch = 1; g.drop(14); g.say('The padlock snaps. Rain pours in. Below you, the studio door bursts open.'); g.sfx('crash'); g.win(); },
    '14>4': g => { g.sfx('nope'); g.say('A magnetic lock. There is nothing for the cutters to bite.'); },
    '6>10': g => { g.sfx('nope'); g.say('The transmitter only sends what the studio plays. The tape goes in the studio deck.'); },
    '14>2': g => { g.sfx('nope'); g.say('You are not cutting the cables you need to broadcast.'); }
  },

  hints: {
    5: ['She said everything you need is in the pocket.'],
    4: ['The door wants four digits. The cassette has something written on the back.', 'Turn the cassette over. The code is the year she came from, backwards.', 'The code is 1 4 0 2.'],
    11: ['Turn the fuse links until there is a path from the left side of the box to the right.'],
    12: ['The locker isn’t locked.'],
    10: ['The transmitter has a cold-start order. The checklist from the locker has it, but it is taped in sideways.', 'Open the checklist and rotate it to read it: filament, antenna load, plate, modulator.'],
    3: ['The tape deck needs power first. Then put the cassette in it.'],
    2: ['Go on air once the transmitter is live and the tape is loaded.'],
    13: ['After the broadcast, cut the padlock with the bolt cutters.']
  },
  solved: { 5: s => s.f.jacket, 4: s => s.f.studio, 11: s => s.f.power, 12: s => s.f.locker, 10: s => s.f.tx, 3: s => s.f.loaded, 2: s => s.f.air, 13: s => s.f.hatch },

  intro: {
    art: A.cover,
    title: 'Dead Air',
    text: '1986, two in the morning. You are the overnight DJ at a small FM station. Ten minutes ago a soldier staggered in, bleeding, and said she came from 2041. A machine came back too. It is here to stop one broadcast, tonight, from this station. Then the power died and the door sealed.',
    how: [
      ['M3 5h9v14H3zM12 9l6-3 3 12-6 3z', 'Tap a card to look closer. Some cards can be turned over or rotated.'],
      ['M4 12h12M12 6l6 6-6 6', 'Drag a card from your hand onto another card to use them together.'],
      ['M11 3v18M5 9l6-6 6 6', 'A wrong move blows a fuse. Each hint adds one to your count.']
    ],
    button: 'Start the night shift'
  },
  end: {
    no: 16, title: 'Rooftop', art: A.roof,
    text: 'You are over the parapet and down the fire escape before the studio door gives way. Behind you, every radio in the city is still playing her tape. You don’t know if it will be enough. But in 2041, a lot of people are going to be ready.'
  }
});
