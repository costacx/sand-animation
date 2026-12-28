// trees.js: second example. Two trees of sand, and a finger that draws a heart. Copy it over assets/scene.js to see it.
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
