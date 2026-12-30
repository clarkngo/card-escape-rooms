#!/usr/bin/env node
/*
  Puzzle variety check. Counts the puzzle types in every story and flags stories over the budget in the README
  ("Keeping the puzzles fresh"):
    - at most one code lock;
    - at most one of the most common types (sequence or pipes);
    - at least one type that fewer than a quarter of the stories use.
  Learning rooms (a story with a learn: { } block) are left out: their puzzles are chosen to fit the idea they teach.

  node tools/variety.js             table of every story, then how many stories use each type
  node tools/variety.js my-story    check one story; exits 1 if it is over budget
*/
const fs = require('fs'), path = require('path');
const root = path.join(__dirname, '..', 'stories');

/* how each type shows up in a story.js */
const TYPES = {
  code: /type: 'code'/g,
  sequence: /type: 'sequence'/g,
  pipes: /type: 'pipes'/g,
  search: /type: 'search'/g,
  arrange: /type: 'arrange'/g,
  overlay: /\boverlay: \{/g,
  reveal: /\breveal: [{[]/g,
  turn: /\bturn: true/g,
  back: /\bback: \{/g
};
const COMMON = ['sequence', 'pipes'];

const all = fs.readdirSync(root).filter(d => fs.existsSync(path.join(root, d, 'story.js'))).sort();
const isLearn = id => /^\s+learn: \{/m.test(fs.readFileSync(path.join(root, id, 'story.js'), 'utf8'));
const stories = all.filter(id => !isLearn(id));
const count = {};
for (const id of stories) {
  const src = fs.readFileSync(path.join(root, id, 'story.js'), 'utf8');
  count[id] = {};
  for (const [t, re] of Object.entries(TYPES)) count[id][t] = (src.match(re) || []).length;
  count[id].uses = (src.match(/^\s+'\d+>\d+':/gm) || []).length;
}
const usedBy = t => stories.filter(id => count[id][t] > 0).length;
const rare = Object.keys(TYPES).filter(t => usedBy(t) < stories.length / 4);

function problems(id) {
  const c = count[id], out = [];
  if (c.code > 1) out.push(`${c.code} code locks (budget: 1)`);
  const common = COMMON.reduce((n, t) => n + c[t], 0);
  if (common > 1) out.push(`${common} sequence/pipes puzzles (budget: 1)`);
  if (!rare.some(t => c[t] > 0)) out.push(`no less-used type (any of: ${rare.join(', ')})`);
  return out;
}

const only = process.argv[2];
if (only) {
  if (all.includes(only) && isLearn(only)) { console.log(`${only} is a learning room, so it is not held to the story budget.`); process.exit(0); }
  if (!count[only]) { console.error(`No story called "${only}". Stories: ${stories.join(', ')}`); process.exit(2); }
  const p = problems(only);
  console.log(only + ': ' + Object.entries(count[only]).filter(([, n]) => n).map(([t, n]) => `${t} ${n}`).join(', '));
  if (p.length) { console.log('Over budget:\n  - ' + p.join('\n  - ')); process.exit(1); }
  console.log('Within budget.');
  process.exit(0);
}

const cols = [...Object.keys(TYPES), 'uses'], w = Math.max(...stories.map(s => s.length)) + 2;
console.log('story'.padEnd(w) + cols.map(c => c.padStart(9)).join('') + '   over budget');
for (const id of stories) {
  const p = problems(id);
  console.log(id.padEnd(w) + cols.map(c => String(count[id][c] || '·').padStart(9)).join('') + '   ' + (p.length ? p.join('; ') : 'ok'));
}
console.log(`\nStories using each type (${stories.length} stories; fewer than ${Math.ceil(stories.length / 4)} counts as less-used):`);
for (const t of cols) console.log('  ' + t.padEnd(10) + String(usedBy(t)).padStart(3) + (rare.includes(t) ? '   less-used' : ''));
const over = stories.filter(id => problems(id).length);
console.log(`\n${over.length} of ${stories.length} stories are over budget.`);
