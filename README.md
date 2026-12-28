# Card Escape Rooms

Escape-room games played with cards, in the browser. You flip and search cards, drag items from your hand onto places, crack code locks and pipe puzzles, and use hints when you're stuck. A timer, mistakes and hints add up to a 1–3 rating at the end.

**Play:** https://clarkngo.github.io/card-escape-rooms/

Stories so far:

- **The Midnight Glasshouse** (15–25 min). You're locked in a Victorian glasshouse at midnight.
- **The Night Train to Vell** (20–30 min). You wake on an empty sleeper train racing toward a broken bridge.
- **The Penitent Gull** (15–25 min). A grim pirate story: a cursed ship, eight bells rung, and you are what is left of the crew.
- **Theatre Four** (10–20 min). A hospital story at an invented device maker: escape the equipment depot and get an operating theatre ready. Shows off cards you turn over, rotate and lay on top of each other.
- **Dead Air** (20–30 min). 1986: a machine from the future is climbing the stairs of a late-night radio station.
- **The Glass Sea** (15–25 min). Stranded at a buried dew station on the edge of a deep desert, an hour before dawn.
- **The Lantern Shrine** (15–20 min). A bright adventure-game shrine: bend the light, beat the Warden, carry the lantern home.
- **Kestrel Hill** (20–30 min). Survival horror in a forest research lodge, 1998. Combine items, mix herbs, reach the helipad.
- **Bloodmoon Keep** (15–20 min). A gothic vampire keep under a blood moon, with a whip and a clocktower.
- **Iron and Salt** (10–20 min). Nordic folklore horror, 1873: a night-rider sits on a sleeping woman's chest.
- **Black Ice** (15–25 min). A neon megacity heist: loop the cameras and lift a shard from a penthouse safe.
- **The Hollow Contract** (15–25 min). A monster hunter's contract in a fogbound village.
- **Shelter Nine** (15–20 min). Retro-futurist survival: the air is failing in a shelter sealed two hundred years ago.
- **The Drowned Choir** (15–25 min). Cult horror in a 1920s harbour town: a chapel, a choir in red, and something rising at high water.
- **The House of Eternity** (15–25 min). Ancient Egypt: escape a forgotten king's pyramid using real hieroglyphs, canopic jars and the weighing of the heart.
- **Cold Orbit** (15–25 min). Sci-fi: a holed research station falling out of orbit, and one escape pod left.
- **Carrow Deep** (15–25 min). Creature horror: a silent mining colony, a motion tracker, and things that hunt by heat.
- **The Patient Mind** (15–25 min). AI: outwit the institute's polite research AI the night before the vote on switching it off.
- **Storm Season** (15–25 min). Dinosaur park: a storm kills the power on an island of cloned dinosaurs, and the raptors are loose.
- **Before the Sky Fell** (15–25 min). Time travel: stranded among real Hell Creek dinosaurs 66 million years ago, with a gate home that opens at dusk.
- **The Ninth Floor** (45–60 min, long). Cyberpunk and AI: five floors of a sealed tower, and a security AI that patches every trick you use.
- **The Long Night at Harrowgate** (45–60 min, long). Gothic: the same great hall in five different years, where what you change in one year changes the next.
- **Mandatory Fun** (20–30 min). Office comedy: a temp, a documentary crew, and a branch manager’s home-made team-building escape room.
- **The Marigold Job** (20–30 min). Casino heist, 1967: the inside man in a waiter’s jacket, a crew of four, and the owner’s deposit box.
- **The Glass Swan** (20–30 min). A museum heist in reverse: break in at night, with the museum cat, to put a stolen sculpture back.
- **The Lady of Vrana** (20–30 min). Winter horror: a snowbound village, grey shapes on the castle road, and a very tall countess who cannot bear the cold. Find your sister.
- **The Last Whelp** (20–30 min). Dragon-blood fantasy: three blood-stones turn you into three different dragons, each good for one kind of trouble.
- **Reactor Eight** (20–30 min). Eco-sabotage under a city built on plates: a two-slot cuff for orbs, a security robot with a cycle to read, and a reactor to shut down without hurting anyone.
- **The Wyvern of Ashfall Ridge** (20–30 min). A monster hunt: tracking, gathering, crafting, a cat who cooks, and a fire wyvern to catch alive.
- **The Drifting Isles** (20–30 min). Sky-sailing exploration: a balloon skiff, islands that float in cloud, a sail you set by rotating its card, and a chart to lay over a woven wind-map.
- **First Words** (20–30 min). First contact on a glowing jungle moon: copy a glyph stone, learn enough of a language of light to say hello, and route the dawn up a mountain.
- **The Lantern Deep** (20–30 min). Deep-sea exploration in a tiny sub: salvage a wreck, befriend an octopus who squeezes where your claw can’t, and dive to a lost station.
- **Zipp and the Sky Gardens** (20–30 min). A bright little-dragon adventure where your moves (Flame, Charge, Glide) are cards: collect gems, open the gem door, and outwit the Gloom Toad.
- **The Locked Study** (5 min). A short example that uses every building block. It's the starting point for writing a new story.

No build step and no dependencies. It's plain HTML, CSS and JavaScript served as static files.

## Layout

```
index.html                    story library (the home page)
engine/engine.js              shared game engine: table, deck, hand, drag and drop,
                              locks, pipe puzzles, hints, timer, scoring, saving, sound
engine/engine.css             shared look; stories can override its CSS variables
stories/stories.js            the list of stories shown in the library
stories/<story-id>/index.html small page that loads the engine and the story
stories/<story-id>/story.js   the story: art, cards, puzzles, hints, intro and ending
```

## Run it locally

```bash
python3 -m http.server 8000
```

Then open http://localhost:8000.

## Writing a story

1. Copy `stories/locked-study` to `stories/your-story-id`.
2. In `story.js`, change `id` to `your-story-id` and write your cards and puzzles (see below).
3. In `index.html` for the story, change the `<title>` and description. You can also override the colours in the `<style>` block (`--bg`, `--card`, `--acc` and so on, listed at the top of `engine/engine.css`).
4. Add an entry to `stories/stories.js` so the story shows in the library.
5. Commit and push. GitHub Pages publishes it within a minute or two.

### Story format

`story.js` calls `CardEscape.run({...})` with:

| Field | What it is |
|---|---|
| `id` | Unique id. Also the key used to save progress in the browser. |
| `title`, `tagline`, `logo` | Header text, plus an optional inline SVG logo. |
| `start` | `{ scene, dealt: [card ids on the table at start], hand: [], say: 'first message' }` |
| `scenes` | Rooms, shown as tabs: `{ key: { name, cards: [ids], desc, open: s => bool } }`. A room without `open` is always available. |
| `scenes[k].chapter` | Optional chapter card shown once, the first time the player arrives in that room: `{ kicker, title, text, art, button }`. `kicker` defaults to “Chapter N”. Good for long stories. |
| `cards` | `{ id: { k, t, art, d, chip } }`, plus the optional `back`, `turn` and `overlay` fields under *Handling cards* below. `k` is `'loc'` (a place on the table), `'item'` or `'clue'` (both go to your hand). `t` is the title. `art(s)` returns SVG drawn in a 160×110 box. `d` is the description, as text or as `s => text`. `chip(s)` returns an optional badge such as `['', 'Locked']` or `['ok', 'Open']`. |
| `panels` | What a card offers when you open it: `{ id: s => panel or false }`. The panel types are listed below. |
| `uses` | Card combinations: `{ 'A>B': game => {...} }` runs when you drag card A onto card B, or pick B from card A's "Use on a card…" list. Anything not listed says "Nothing happens", and after three of those in a row the game suggests a hint. |
| `hints` | `{ id: ['first hint', 'second hint', 'answer'] }`. Each hint revealed adds 1 to the count. |
| `solved` | `{ id: s => bool }`. The hint button hides once a card is solved. |
| `intro` | `{ art, text, how, button }`. The card shown before play starts. |
| `end` | `{ no, title, art, text }`. The final card. `no` is its card number. |
| `par` | Rating thresholds: `{ mistakes: 2, hints: 3, minutes: 25 }`. Going over any one of them costs a star. |
| `mistakeWord`, `mistakeNoun`, `ratingName`, `ratingIcon` | Optional flavour for labels and the end-screen rating. |
| `ambience` | Optional background sound: a function of the state returning layers. See [Background sound](#background-sound-ambience). |

Panel types:

```js
{ type: 'button', label: 'Search the chair', run: game => { ... } }
{ type: 'goto',   label: 'Go to the palm house', scene: 'B' }
{ type: 'code',   chars: 'digits' | 'letters', answer: '5386', prompt, fail: 'message', ok: game => { ... } }
{ type: 'pipes',  base: [9 tile masks], start: [quarter turns], inlet: [tile, side], outlet: [tile, side],
                  done: bool, prompt, donePrompt, okSound: 'water', ok: game => { ... } }
{ type: 'sequence', options: ['a', 'b'] or [{ id, label, sfx }], answer: ['b', 'a'],
                  prompt, fail: 'message', ok: game => { ... } }
```

A `sequence` panel shows buttons to press in order. A full wrong order counts as one mistake and resets.

A `code` panel's wheels are remembered per card. If one card has two different code locks (say, a padlock in one room and a dial in another), give each a name with `lock: 'padlock'` so they keep separate wheels.

Pipe tile masks use these bits: 1 is north, 2 east, 4 south, 8 west. The grid can be any square size.

### Handling cards

Three optional card fields let players handle a card themselves instead of pressing a button.

| Field | What it does |
|---|---|
| `back: { art, d }` | The card has two sides. Its close-up view gets a "Turn it over" button, and the table shows a "2 sides" mark. `art(s)` and `d` work like the front's. |
| `turn: true` | The close-up view gets a "Rotate" button that turns the card a quarter turn at a time, front and back together. The angle is saved. Add `onTurn: (quarterTurns, game) => {...}` to react to a position (0 to 3). |
| `overlay: { on, art, ok, start, pivot, tol, prompt }` | Makes a see-through card the player lays over card `on` and lines up by hand. Using the two cards together opens a view of card `on` with `art(s)` drawn on top. The player drags it, or uses the arrow keys, and turns it with the Rotate button or R. When it sits within `tol` units (default 4) of its true place at the right way up, `ok(game)` runs. `start` is where it begins, as `{ x, y, r }` (offset in units of the 160×110 box, and degrees in quarter turns). `pivot` is the point it turns about (default `[80, 55]`). Draw `art` in the same box as card `on`, where it would sit when lined up. |

The Night Train's punched ticket is an `overlay`, and the Locked Study's letter uses `back` and `turn`.

Handlers get a `game` object:

| Call | Does |
|---|---|
| `game.f` | Your story's flags. Set anything, e.g. `game.f.door = 1`. It's saved automatically. |
| `game.deal([ids])` | Deals cards from the deck into the hand. `game.deal(ids, false)` only marks them dealt (use this for place cards in a newly opened room). |
| `game.drop(id)` | Removes a card from the hand. |
| `game.say('text')` | Shows a story message. |
| `game.scene('B')` | Switches rooms. |
| `game.miss('text')` | Counts a mistake. |
| `game.win()` | Ends the game and shows the end card. |
| `game.sfx(name)` | Plays a sound: `flip`, `deal`, `click`, `turn`, `good`, `bad`, `nope`, `door`, `water`, `pour`, `bloom`, `shimmer`, `hint`, `win`. |
| `game.has(id)` | Whether a card is in the hand. |

### Custom sounds

A story can add its own sounds before calling `run`, built from the engine's synthesizer:

```js
const { tone, noise, SFX } = CardEscape.audio;
SFX.whistle = () => [466, 587, 698].forEach(f => tone(f, 0, 1.3, 'sawtooth', .025));
// later: game.sfx('whistle'), or { sfx: 'whistle' } on a sequence option
```

`tone(freq, delay, duration, wave, volume, endFreq)` plays a note. `noise(delay, duration, volume, filterFreq, q, filterType, endFreq)` plays filtered noise. The Night Train story uses these for its whistle, steam, sand and brake screech.

### Background sound (ambience)

A story can give a looping soundscape, also synthesized, so there are no audio files. `ambience` is a function of the game state that returns a list of layers:

```js
ambience: s => [
  { id: 'wind', type: 'noise', color: 'pink', filter: 'bandpass', freq: 600, gain: .05, swell: { rate: .06, depth: .6 } },
  s.sc === 'A' && { id: 'fire', type: 'noise', color: 'brown', freq: 320, gain: .07 },
  !s.done && { id: 'dread', type: 'drone', notes: [55, 58.3], wave: 'sawtooth', freq: 240, gain: .02 },
  { id: 'drips', type: 'events', every: [2, 5], play: tone => tone(1100 + Math.random() * 900, 0, .14, 'sine', .02, 550) }
],
```

- `noise` is a steady bed: wind, rain, surf, machine hum. `color` is `white` (hiss), `pink` (wind, rain) or `brown` (rumble). `filter` (default `lowpass`), `freq` and `q` shape it.
- `drone` holds some notes (`notes` in Hz) through a low-pass filter at `freq`, for pads and hums. `detune` (cents) gives it a slow shimmer.
- `events` plays `play(tone, noise, layer)` every `every: [min, max]` seconds, for drips, creaks, crows and ticks. `play` only sees the layer's own fields, so put anything it depends on in the layer, such as `near: !!s.f.air`.
- `gain` is the layer's volume. Keep the whole soundscape quiet: about `.03`–`.15` for noise, `.005`–`.03` for drones and events.
- `swell` and `sweep` add slow wobbles `{ rate, depth }` to the volume and to the filter.

The engine asks again after every move. New layers fade in, layers that are gone fade out, and a layer whose settings change crossfades. Return falsy entries freely; they are skipped. Sound starts with the first click (browsers require one), stops while the tab is hidden, and has its own **Ambience** button. The **Sound** button silences everything.

Card numbers matter: the deck counter assumes every card id plus the end card is dealt exactly once. If a story numbers its cards differently, set `deckSize`.

## Deploying

GitHub Pages serves the `main` branch from the repository root. The empty `.nojekyll` file tells Pages to serve the files as they are.
