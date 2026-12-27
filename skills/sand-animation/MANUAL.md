# Mini manual

## 1. Pour your first story

Copy the `assets` folder, and replace `scene.js` with this:

```js
import { run, ease, ramp, pop, sway, mix } from './stage.js';
import { pour, trail, wipe, finger, veil, edges, stream, oval, tip, at, piece, word, hand } from './sand.js';

// 1. what is always there: thin sand in the sky, and a hill
const night = () => { veil(46, 0.12); edges(); };
const hill = () => pour('M-20 1010Q180 930 360 960T740 1000V1300H-20Z', 0.95, 5);

// 2. a tree that grows. k: 0 to 1. Trees are lines that start one after another
const BRANCHES = [['M0 0Q-20 -160 30 -300', 34, 0], ['M10 -190Q-60 -270 -80 -360', 16, 0.35], ['M22 -240Q90 -320 110 -430', 16, 0.45], ['M30 -300Q20 -390 50 -480', 14, 0.55]];
const tree = (k) => {
  BRANCHES.forEach(([d, w, late]) => trail(d, w, 0.97, 2, ramp(k, late, 0.45)));
  const leaf = ramp(k, 0.7, 0.3); let d = '';
  for (let i = 0; i < 150; i++) { const a = i * 2.4, r = 9.5 * Math.sqrt(i); d += oval(30 + Math.cos(a) * r * 1.15, -430 + Math.sin(a) * r * 0.9, 9 * leaf, 5 * leaf); }
  if (leaf > 0) pour(d, 0.92, 1);
};
// 3. the heart that the finger draws
const HEART = 'M360 690Q250 590 262 520Q276 456 330 474Q354 484 360 516Q368 482 396 474Q450 460 460 522Q468 592 360 690';

// 4. the story
function draw(t) {
  piece('night', 0, 0, 720, 1280, night, { show: ramp(t, 0, 0.7), from: 'left' });
  piece('hill', 0, 880, 720, 400, hill, { a: ramp(t, 0.4, 0.5) });
  wipe(oval(360, 560, 190), 0.9 * ease(ramp(t, 0.9, 0.4)), 16);                                    // light between the trees
  const k = ease(ramp(t, 1.1, 1.3)), r = 0.02 * sway(t, 3);
  at(120, 970, () => tree(k), { r: 0.1 + r }); at(600, 970, () => tree(k), { r: -0.1 - r, sx: -1 });
  const h = ramp(t, 2.4, 0.9); if (h > 0) { pour(HEART + 'Z', 0.3 * h, 8); finger(HEART, 16, { k: h }); }
  let p = null; if (h > 0 && h < 1) p = tip(HEART, h);
  const n = ramp(t, 3.5, 0.7), e = word('Ana & Leo', 360, 1120, 170, { k: n }); if (n > 0 && n < 1) p = e;  // word tells where the finger is
  word('12 June', 360, 1210, 80, { k: ramp(t, 4.3, 0.3) });
  if (t < 0.8) { const x = mix(0, 720, t / 0.8); stream(x - 12, 300, 1100, t); hand(x, 240, 'fist'); }
  if (p) hand(p[0], p[1], 'point');
}
run({ draw, dur: 6, sounds: [[0, 'sand', 0.8, 0.9], [1.1, 'sand', 0.5, 1.2], [2.4, 'rub', 0.6, 0.9], [3.5, 'rub', 0.6, 0.7], ...[60, 67, 72, 76, 79, 76, 72, 67, 65, 69, 72, 77].map((note, i) => [0.8 + i * 0.3, 'pluck', 0.7, note]), ...[60, 67, 76, 84].map((note) => [4.5, 'pluck', 0.7, note])] });
```

Look at it: `python3 scripts/capture.py FOLDER sheet 0.4 1.6 2.9 3.9 5.5`. Render it: `python3 scripts/capture.py FOLDER video`.

The glass is always 720 wide and 1280 tall, with (0, 0) at the top left. Shapes and lines are SVG paths, such as `'M10 10H200V90Z'`. Angles are in radians.

## 2. The tools

**Sand on the glass**

| Tool | What it does |
|---|---|
| `pour(d, a, soft)` | a poured shape. `a`: how much sand, 0 to 1. `soft`: how loose its edge is |
| `trail(d, width, a, soft, k)` | a poured line. `k`: how much of it is done, 0 to 1 |
| `finger(d, width, {k, a, ridge})` | a line of light, with sand at both sides. `ridge`: how much |
| `wipe(d, a, soft)` | takes sand away, in the shape |
| `palm(d, width, k)` | the whole hand sweeps along a line, and leaves scratches |
| `veil(n, a, seed)` | thin sand thrown on all the glass |
| `edges(a)` | more sand at the edges |
| `stream(x, y, y2, t, n, width)` | grains that fall from a fist |
| `burst(x, y, k, {n, r})` | grains that jump. `k`: their life, 0 to 1 |
| `word(text, x, y, size, {light, k, a})` | words. `light: true`, by a finger; `false`, poured. It tells you where the finger is |

**The hand**

| Tool | What it does |
|---|---|
| `hand(x, y, 'point')` | the tip of its finger is at (x, y) |
| `hand(x, y, 'fist')` | sand falls below (x, y) |
| `hand(x, y, 'palm', {r, s})` | the open hand. `r`: turned. `s`: size |
| `tip(d, k)` | the point of a line where the finger must be |

**Shapes and order**

| Tool | What it does |
|---|---|
| `oval(x, y, a, b)` | path of an oval |
| `curl(x, y, r, side, turns)` | path of a line that ends in a spiral: waves, clouds, hair, smoke |
| `at(x, y, () => { … }, {r, s, sx, sy})` | everything inside goes around (x, y), turned and sized |
| `piece(name, x, y, w, h, () => { … }, {a, show, from})` | a drawing made once and kept. `a`: how much of its sand. `show`: it arrives from a side. Each name is one drawing |

**The lamp:** `run({ draw, dur, poses: 12, sounds, lamp: {x, y, size, power, warm}, box })`. `warm`: 1 amber, 0 white. `box: false` takes the wood away.

**Time:** `sway(t, seconds, late)` swings from -1 to 1 · `ramp(t, start, dur)` and `ease(x)` go from 0 to 1 · `pop(t, start, dur)` goes a little too far · `mix(a, b, k)` goes from one value to another

## 3. A drawing that is born

1. The fist arrives, with `stream` below it.
2. The stain appears: `pour(shape, k, 10 * (1 - k) + 2)`.
3. The finger opens the light: `finger(line, 6, { k })`, with `hand(...tip(line, k))`.
4. The hand leaves. Wait a moment before anything moves.

## 4. One shape that becomes another

Choose two drawings with something in common, in the same place: a moon and an eye, a wave and hair, a hill and a sleeping animal. Take the first away with `a` from 1 to 0 and a larger `soft`, while the second arrives. The shared part must not move. `burst` hides the joint.

## 5. Choose the mood

| Mood | Sand | Lamp | Movement |
|---|---|---|---|
| Tender | a thin veil, round shapes | `warm: 1`, wide | slow, with waits |
| Epic | black ground, one huge silhouette | `size: 0.7`, low | one large jump |
| Memory | loose edges, few lines | `power: 0.8` | shapes come and go |
| Clean, for a brand | almost empty glass | `warm: 0.5` | quick finger, few words |

## 6. The sounds

Each sound is `[second, type, volume, more]`: `sand` and `rub` with their seconds, `pluck` a string with its note, `song` a whale with its note, `wave`, `drum`, `chime`, `blow`, `tick`. Note 60 is middle C. For a calm story, one string every 0.3 seconds: 60, 67, 72, 76, 79, 76, 72, 67.

## 7. Prompts to copy

**A wedding**
> Use the sand-animation skill. Vertical 6-second invitation: two trees grow and lean towards each other, a finger draws a heart between them, and writes "Ana & Leo" and "12 June".

**A family business**
> Use the sand-animation skill. The story of our bakery in three drawings that become each other: a field of wheat, a grandmother's hands with dough, and our shop. End with our name. 15 seconds, 1080x1920.

**An environmental campaign**
> Use the sand-animation skill. A hand draws a forest and a deer. The hand sweeps the trees one by one, until the deer is alone. Then a finger plants one tree. Title: "ONE IS A START".

**A holiday home**
> Use the sand-animation skill. From an empty glass: sea, a small white house, an open window, and two chairs. The sun goes down. Leave room for our website.

**A still**
> Use the sand-animation skill. One vertical picture for the cover of a book of tales: a girl asleep on the back of a huge bird, and the moon opened with a finger.

To correct a result, name the drawing and the change: "more sand on the hill", "the moon larger", "without the hand", "a slower sweep".

## 8. If it does not look right

| You see | Do this |
|---|---|
| It looks like a brown photo filter | Fewer middle tones: sand over 0.9, or almost none |
| A light line crosses things it should not | Draw it before them, or put its owner in a `piece` |
| The finger is not on the line | Use the same path and the same `k` in `finger` and in `tip` |
| Everything is dark | Less `veil` and `edges`, or `lamp: { power: 1.2 }` |
| The face is not clear | Make it larger. Nothing under 4 units lives in sand |
| Two pieces look the same | They have the same name |
| The file is very large | Grain weighs a lot. Encode again with a limit: `ffmpeg -i video.mp4 -c:v libx264 -b:v 3M -c:a copy small.mp4` |
