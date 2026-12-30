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
- **The Locked Study** (5–10 min). A short example that uses the main building blocks, including the three newest: a torn note to piece together, a picture to search and a candle to shine across a letter. It's the starting point for writing a new story.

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
| `saveVersion` | Optional, default 1. Raise it when you change a story's puzzles, so old saves start fresh. |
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
{ type: 'search', spots: [{ x, y, r, ok, sfx }], prompt, tries: 4, nothing: 'message', fail: 'message', ok: game => { ... } }
{ type: 'arrange', art: s => svg, strips: 4, start: [2, 0, 3, 1], prompt, okSound, ok: game => { ... } }
```

A `sequence` panel shows buttons to press in order. A full wrong order counts as one mistake and resets.

A `search` panel makes the card's own picture tappable. Each spot is a circle (`x`, `y` and radius `r`, default 8, in the 160×110 box). Finding one rings it in green and runs its `ok`; finding them all runs the panel's `ok` and closes the card. Wrong taps are free at first, but every `tries` of them (default 4) counts one mistake, so tapping everywhere doesn't pay. Keyboard players move a magnifier with the arrow keys and press Enter to look. Draw what is hidden small but fair: a glint, a corner sticking out.

An `arrange` panel cuts the picture `art` into `strips` vertical strips (default 4) and shuffles them into the order `start` (which strip sits in each place). The player taps two strips to swap them, drags one onto another, or moves a focused strip with the arrow keys. It solves itself when every strip is back in place, so draw something that only reads one way: words running across, a horizon, a river.

A `code` panel's wheels are remembered per card. If one card has two different code locks (say, a padlock in one room and a dial in another), give each a name with `lock: 'padlock'` so they keep separate wheels.

Pipe tile masks use these bits: 1 is north, 2 east, 4 south, 8 west. The grid can be any square size.

### Handling cards

Three optional card fields let players handle a card themselves instead of pressing a button.

| Field | What it does |
|---|---|
| `back: { art, d }` | The card has two sides. Its close-up view gets a "Turn it over" button, and the table shows a "2 sides" mark. `art(s)` and `d` work like the front's. |
| `turn: true` | The close-up view gets a "Rotate" button that turns the card a quarter turn at a time, front and back together. The angle is saved. Add `onTurn: (quarterTurns, game) => {...}` to react to a position (0 to 3). |
| `reveal: { on, art, r, at, within, ok, prompt, tint, dark }` | Makes a light the player shines across card `on`: a candle, a black light, a lantern. Using the two cards together opens a view of card `on`, darkened, with a circle of light (radius `r`, default 20) that follows the mouse or a dragging finger, or the arrow keys. `art(s)` is drawn only inside the light: hidden ink, a secret mark. If you give `at: [x, y]`, then the first time the light passes within `within` units of it (default 10), `ok(game)` runs, so the story can remember what was seen. `reveal` can also be a list, for a light that works on several cards. |
| `pick: 'text'` | Changes the label of the button that picks a hand card up to use it. The default is "Use on a card…" ("Shine it on a card…" for a `reveal` card, "Lay it over a card…" for an `overlay`). The Marigold Job's flour says "Shake it over a card…". |
| `overlay: { on, art, ok, start, pivot, tol, prompt }` | Makes a see-through card the player lays over card `on` and lines up by hand. Using the two cards together opens a view of card `on` with `art(s)` drawn on top. The player drags it, or uses the arrow keys, and turns it with the Rotate button or R. When it sits within `tol` units (default 4) of its true place at the right way up, `ok(game)` runs. `start` is where it begins, as `{ x, y, r }` (offset in units of the 160×110 box, and degrees in quarter turns). `pivot` is the point it turns about (default `[80, 55]`). Draw `art` in the same box as card `on`, where it would sit when lined up. |

The Night Train's punched ticket is an `overlay`. The Locked Study's letter uses `back` and `turn`, and its candle uses `reveal` on the letter.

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

## Keeping the puzzles fresh

Thirty-odd stories in, the same few puzzles had started to repeat: most stories had a code lock, a press-in-order sequence and a pipe grid. To keep each new story feeling new, we follow four rules.

**1. Every batch brings one new puzzle type.** Stories tend to arrive about four at a time. Each batch adds at least one way of solving things that the engine could not do before.

**2. Each type has a life cycle.**

- *Debut:* one story in the batch is built around the new type, so it gets a proper introduction.
- *Reuse with a twist:* later stories use it again, but changed (a lantern that shows different writing under different colours of light, say).
- *Rest:* once a type is in about a third of the stories, it stops being the main event and becomes a supporting piece.

**3. Each story has a budget.**

- At most one code lock.
- At most one of the most common types (`sequence` or `pipes`).
- At least one type that fewer than a quarter of the stories use.

`node tools/variety.js` counts the puzzle types in every story and flags any story over budget. Run it before opening a pull request for a new story.

**4. Vary the clue, not only the control.** Variety doesn't always need new engine code. A code lock whose numbers you hear, a pipe grid where the water must miss one tile, or a sequence whose order comes from shadows all feel new and cost nothing.

### Puzzle types so far

| Type | How it plays | Debut |
|---|---|---|
| `uses` | Drag one card onto another. | The Midnight Glasshouse |
| `code` | Roll wheels to a number or word. | The Midnight Glasshouse |
| `pipes` | Turn tiles to connect an inlet to an outlet. | The Midnight Glasshouse |
| `sequence` | Press options in the right order. | The Night Train to Vell |
| `back` | Turn a card over to see its other side. | Theatre Four |
| `turn` | Rotate a card to read it, or to set something. | Theatre Four |
| `overlay` | Lay a see-through card over another and line it up. | Theatre Four |
| `search` | Tap the right spot in a card's picture. | The Locked Study (demo) |
| `reveal` | Shine a light across a card to see hidden ink. | The Locked Study (demo) |
| `arrange` | Put strips of a torn picture back in order. | The Locked Study (demo) |

### Reworking older stories

The stories written before these rules break them, so we rework them a few at a time. Each rework swaps a repeated puzzle for a newer type, keeping the story and its clues. Two batches are done so far.

The first batch, eight stories:

| Story | Was | Now |
|---|---|---|
| Black Ice | pipe grid for the camera feed | `arrange`: unscramble the loop footage |
| Carrow Deep | pipe grid for the coolant | `reveal` + `search`: sweep the heat tracker over the wall, then open the cold line's valve |
| The Drowned Choir | pipe grid for the sluice | `search`: trace which channel floods the crypt |
| Storm Season | the fifth raptor just stood in the open | `search`: find the fifth raptor's eye in the ferns |
| Shelter Nine | pipe grid for the air ducts | `search`: find what is jamming the fan |
| The Patient Mind | a second code lock, and a pipe grid | `search`: pick Raman's pattern from the printer's library; `arrange`: put the control boards back in their slots |
| Cold Orbit | pipe grid for the power | `search`: find all three tripped breakers |
| The Glass Sea | pipe grid for the condenser | `arrange`: put the cracked mural back in line |

After the first batch, 11 stories used `search`, so it no longer counted as less-used. The second batch, six stories that broke the most rules, leans on `reveal` and `arrange` instead:

| Story | Was | Now |
|---|---|---|
| The Marigold Job | two code locks, two sequences, a pipe grid | `arrange`: reseat the slot machine's reel drums; `reveal`: walk the flour cloud down the laser corridor; `search`: pick the Duke's deposit box. The camera patch is now a plain button |
| Mandatory Fun | two code locks, a sequence, a pipe grid | `search`: clear the photocopier jam; `arrange`: lay Gary's shredded answer sheet out on the door |
| The Ninth Floor | two code locks, a sequence, a pipe grid | `arrange`: swap the fuse wall's wiring panels back; `search`: reseat the dark server racks by hand |
| Reactor Eight | two code locks, a sequence, a pipe grid | `reveal`: sweep a new head torch under the rail bridge to find the drop box. The manifold is now a plain button |
| The Glass Swan | three code locks | `search`: pick the right crate. The director's door opens once you have read the stencil |
| The Lady of Vrana | two sequences, a pipe grid | `reveal`: light the gallery's name plates with the lantern; `arrange`: put the dolls to bed, eldest first |

"Less-used" is measured against the library as it is today, so a story can drop out of budget when other stories take up its type. When `search` passed nine stories, Cold Orbit, The Drowned Choir and Shelter Nine, which rely on it alone, were flagged again. That is the rule working as meant: they get another pass in a later batch.

When a rework changes a story's puzzles, raise its `saveVersion` (it starts at 1). Players with a save from the old version then start the story fresh, instead of loading flags the new puzzles don't understand.

`node tools/variety.js` prints how many stories use each type today.

## Learning rooms

A learning room is a story whose puzzles are the lesson: you can only open its locks by using the idea it teaches. They sit on their own **Learn** shelf on the home page. There are four pilots, one for each subject, to find out whether people learn from them before building more:

| Room | Subject | How the locks teach it |
|---|---|---|
| **The Lamp Code** (`stories/lamp-code/`) | Computer science: binary numbers | Read binary to open a chest, put binary numbers in order, write 19 in binary on a lighthouse's lamps. |
| **The Waggle Dance** (`stories/waggle-dance/`) | Nature: how honeybees share directions | Watch a hive by red light (bees barely see red), lay a protractor at the sun, and read the dance's angle and length on a map. |
| **The Tower Clock** (`stories/tower-clock/`) | Technology: levers and gears | Balance a lever (weight × distance), work out a gear's teeth from the ratio a clock needs, and trace which way each wheel in a train turns. |
| **The Sorting Machine** (`stories/sorting-machine/`) | AI: how machines learn from examples | Find what a sorting robot really learned (the crate, not the apple), retrain it on a better feature and threshold, and test it on new apples. |

### Rules for writing one

- **The puzzle is the idea.** In The Lamp Code you read binary to get the chest word, compare binary numbers to shelve the tide tables, and write a number in binary to signal the boat. A trivia question in front of a lock teaches very little.
- **Wrong answers explain.** A `fail` or `nothing` message says what to check, not just "no".
- **Hints teach.** The first hint gives the idea, the second works an example, the last gives the answer.
- **Keep it short:** 10–15 minutes and a single room.
- **Get the facts right.** Unlike a story, a learning room has to be correct. Say where facts come from when they are not common knowledge. The Waggle Dance's calibration (about 50 m per waggle) matches measured honeybee dances; its debrief credits Karl von Frisch.
- **Make the wrong answers the usual mistakes.** The meadow map has a meadow for each common misreading of the dance (the wrong side of the sun, measuring from north, the wrong distance), and the sorting robot's chart has a feature that looks perfect but is the shortcut.

### The `learn` option

Add a `learn` block to the story:

```js
learn: {
  ideas: ['One sentence for each idea the room used, shown at the end under "What you just did".'],
  quiz: [{ q: 'Question', options: ['A', 'B', 'C', 'D'], a: 1, why: 'Shown with the answers at the end.' }]
}
```

With a `quiz`, the intro offers a quick check before playing (it can be skipped), and the end screen offers the same questions again, then shows the right answers, the reasons, and the before and after scores. Use three or four questions that test the ideas, not the story. Scores are kept only in the player's browser.

In `stories/stories.js`, give the entry `learn: 'Subject · topic'`. That puts it on the Learn shelf, with the subject as a tag.

Learning rooms are left out of `tools/variety.js`: their puzzles are chosen to fit the idea, not to vary the library.

## Deploying

GitHub Pages serves the `main` branch from the repository root. The empty `.nojekyll` file tells Pages to serve the files as they are.
