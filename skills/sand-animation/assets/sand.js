// sand.js: sand on a glass with a lamp below. The glass knows how much sand there is at each point, and light goes through where there is little. Units: a 720 x 1280 picture.
const { sin, cos, PI, max, min, exp, hypot, ceil } = Math; let G = null, S = 1, K = 1, g = null, glass = null, grains = null, over = [], kept = {}, sd = 7;
export const R = () => { sd = (sd * 16807) % 2147483647; return sd / 2147483647; };
/** Chance gives the same numbers after seed(n) */
export const seed = (n) => { sd = 1 + (n * 7919) % 99991; R(); R(); };
const canvas = (w, h, o) => { const c = document.createElement('canvas'); c.width = ceil(w); c.height = ceil(h); return [c, c.getContext('2d', o)]; };

// ---- the glass and the lamp ----
/** lamp: {x, y, size, power, warm}. warm: 0 white light, 1 amber */
export function prepare(target, scale, { x: lx = 340, y: ly = 580, size = 1, power = 1, warm = 1 } = {}) {
  G = target; S = scale; K = min(S, 0.75); const w = G.canvas.width, h = G.canvas.height; let q = 1; const rn = () => { q ^= q << 13; q ^= q >>> 17; q ^= q << 5; return (q >>> 0) / 4294967296; };
  [glass, g] = canvas(720 * K, 1280 * K, { willReadFrequently: true }); const W = glass.width, H = glass.height, cell = Float32Array.from({ length: 65536 }, rn), at = new Int32Array(w * h), rough = new Float32Array(w * h), lit = new Float32Array(w * h), z = 0.93 / S, j = 7 * K, f = K / S;
  for (let y = 0, i = 0; y < h; y++) for (let x = 0; x < w; x++, i++) { const c = ((x * z) | 0) * 131 + ((y * z) | 0) * 7919, m = cell[c & 65535], n = cell[(c * 31 + 77) & 65535], a = m * 6.283, d = j * n * n; at[i] = (max(0, min(H - 1, (y * f + sin(a) * d + (rn() - 0.5) * 1.4) | 0)) * W + max(0, min(W - 1, (x * f + cos(a) * d + (rn() - 0.5) * 1.4) | 0))) * 4 + 3; rough[i] = (m - 0.5) * 0.62 + (n > 0.985 ? 2 : 0); const r = hypot(x / S - lx, (y / S - ly) * 0.72) / size; lit[i] = (1.12 * exp(-r * r / 330000) + 0.06) * power; }
  const color = new Uint32Array(2049); for (let i = 0; i <= 2048; i++) { const t = i / 2048 * 1.2, u = [255 * min(1, 1.12 * t ** 0.52), 232 * min(1.06, t ** 0.86), 158 * min(1.2, t ** 1.55) + 4], y = 0.3 * u[0] + 0.6 * u[1] + 0.1 * u[2], v = u.map((k) => min(255, y + (k - y) * warm) | 0); color[i] = (255 << 24 | v[2] << 16 | v[1] << 8 | v[0]) >>> 0; }
  const pass = Float32Array.from({ length: 1101 }, (_, i) => exp(-3.9 * i / 1000)); grains = { at, rough, lit, color, pass, I: G.createImageData(w, h) }; kept = {};
}
/** A new picture: clean glass */
export const clean = () => { over = []; g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, glass.width, glass.height); g.setTransform(K, 0, 0, K, 0, 0); g.lineCap = g.lineJoin = 'round'; };
/** The lamp shines through the sand, and then come the hands. stage.js calls it */
export function shine({ box = true } = {}) {
  const A = g.getImageData(0, 0, glass.width, glass.height).data, { at, rough, lit, color, pass, I } = grains, O = new Uint32Array(I.data.buffer), n = O.length; for (let i = 0; i < n; i++) { let d = A[at[i]] / 255; const r = rough[i]; d += r > 1 ? 0.35 : r * (0.16 + 3.2 * d * (1 - d)); d = d < 0 ? 0 : d > 1.1 ? 1.1 : d; O[i] = color[(pass[(d * 1000) | 0] * lit[i] * 1706) | 0]; } G.setTransform(1, 0, 0, 1, 0, 0); G.putImageData(I, 0, 0); G.setTransform(S, 0, 0, S, 0, 0); over.forEach((f) => f()); if (box) frame();
}

// ---- sand. Shapes are SVG paths ----
const P = (d) => new Path2D(d), brush = (soft, f, out) => { g.save(); if (out) g.globalCompositeOperation = 'destination-out'; if (soft) g.filter = `blur(${soft * K}px)`; f(); g.restore(); }, part = (d, k) => { if (k < 1) g.setLineDash([road(d).getTotalLength() * k, 99999]); };
/** Pours a shape. a: how much sand, 0 to 1. soft: how loose its edge is */
export const pour = (d, a = 0.95, soft = 2.5) => a > 0 && brush(soft, () => { g.fillStyle = `rgba(0,0,0,${a})`; g.fill(P(d)); });
/** Pours a line. k: how much of the line is done, 0 to 1 */
export const trail = (d, w, a = 0.9, soft = 2, k = 1) => k > 0 && a > 0 && brush(soft, () => { part(d, k); g.strokeStyle = `rgba(0,0,0,${a})`; g.lineWidth = w; g.stroke(P(d)); });
/** Takes sand away, in the shape */
export const wipe = (d, a = 1, soft = 2) => a > 0 && brush(soft, () => { g.fillStyle = `rgba(0,0,0,${a})`; g.fill(P(d)); }, true);
/** A finger opens a road of light, and the sand that it takes stays at both sides. k: how much is done. ridge: sand at the sides */
export const finger = (d, w = 14, { k = 1, a = 1, ridge = 0.35 } = {}) => { if (k <= 0) return; trail(d, w * 1.9, ridge, w * 0.22, k); brush(w * 0.09, () => { part(d, k); g.strokeStyle = `rgba(0,0,0,${a})`; g.lineWidth = w; g.stroke(P(d)); }, true); };
/** The whole hand sweeps along a line, and leaves scratches */
export const palm = (d, w = 420, k = 1) => { if (k <= 0) return; trail(d, w * 1.12, 0.4, 16, k); brush(14, () => { part(d, k); g.lineWidth = w; g.stroke(P(d)); }, true); seed(4); for (let i = 0; i < 16; i++) at(0, (R() - 0.5) * w * 0.86, () => trail(d, 1 + R() * 6, 0.06 + R() * 0.2, 1.5, k)); };
/** A thin veil thrown with the open hand. n: how many throws */
export const veil = (n = 40, a = 0.12, s = 1) => { seed(s); for (let i = 0; i < n; i++) { const y = 30 + i / n * 1260, x = -60 + R() * 240; trail(`M${x} ${y}Q${360 + R() * 160} ${y - 50 + R() * 80} ${600 + R() * 260} ${y - 40 + R() * 60}`, 16 + R() * 50, a * (0.4 + R()), 12); } };
/** More sand towards the edges, so that light stays in the middle */
export const edges = (a = 1) => { const v = g.createRadialGradient(350, 520, 250, 360, 600, 830); v.addColorStop(0, 'rgba(0,0,0,0)'); v.addColorStop(0.6, `rgba(0,0,0,${0.45 * a})`); v.addColorStop(1, `rgba(0,0,0,${a})`); g.fillStyle = v; g.fillRect(-10, -10, 740, 1300); };
/** Grains that fall from a fist at (x, y) down to y2 */
export const stream = (x, y, y2, t, n = 260, w = 60) => { seed(Math.round(t * 12) + 3); let d = ''; for (let i = 0; i < n; i++) { const u = R(), v = (R() + R() - 1) * (12 + w * u), r = 1 + R() * 1.8; d += oval(x + v, y + (y2 - y) * u, r, r * 2.4); } pour(d, 0.9, 0); };
/** Grains that jump from (x, y). k: 0 to 1, their life. r: how high */
export const burst = (x, y, k, { n = 160, r = 260, s = 1 } = {}) => { if (k <= 0 || k >= 1) return; seed(s); let d = ''; for (let i = 0; i < n; i++) { const a = -PI * (0.12 + 0.76 * R()), v = r * (0.35 + 0.65 * R()), q = 2 + R() * 5; d += oval(x + cos(a) * v * k * 0.9 + (R() - 0.5) * 60, y + sin(a) * v * 2.6 * k + r * 2.4 * k * k, q, q); } pour(d, 0.95 * (1 - k * k), 0.8); };

// ---- shapes and roads ----
export const oval = (x, y, a, b = a) => `M${x - a} ${y}A${a} ${b} 0 1 1 ${x + a} ${y}A${a} ${b} 0 1 1 ${x - a} ${y}Z`;
/** A line that ends in a spiral. side: 1 it comes from the left, -1 from the right. turns: how many */
export const curl = (x, y, r, side = 1, turns = 1.7) => { let d = `M${x - side * r * 3.2} ${y + r * 0.9}Q${x - side * r * 1.5} ${y + r} ${x - side * r * 0.98} ${y}`; for (let a = 0.2; a < PI * 2 * turns; a += 0.2) { const q = r * (1 - a / (PI * 2 * turns + 1.4)); d += `L${(x - side * cos(a) * q).toFixed(1)} ${(y - sin(a) * q).toFixed(1)}`; } return d; };
const roads = {}, road = (d) => roads[d] ||= (() => { const p = document.createElementNS('http://www.w3.org/2000/svg', 'path'); p.setAttribute('d', d); return p; })();
/** The point of a line where the finger is. k: 0 to 1 */
export const tip = (d, k) => { const p = road(d), q = p.getPointAtLength(p.getTotalLength() * max(0, min(1, k))); return [q.x, q.y]; };

// ---- the workshop ----
/** Everything inside fn goes around (x, y), turned (r) and sized */
export const at = (x, y, fn, { r = 0, s = 1, sx = 1, sy = 1 } = {}) => { if (!s || !sx || !sy) return; g.save(); g.translate(x, y); g.rotate(r); g.scale(s * sx, s * sy); fn(); g.restore(); };
/** A drawing made once and kept. [x, y, w, h]: the space it needs. a: how much of its sand. show: 0 to 1, it arrives from a side ('left', 'right', 'top') */
export function piece(name, x, y, w, h, fn, { a = 1, show = 1, from = 'right' } = {}) { if (a <= 0 || show <= 0) return; let c = kept[name]; if (!c) { const B = g, [e, q] = canvas(w * K, h * K); c = kept[name] = e; g = q; g.setTransform(K, 0, 0, K, -x * K, -y * K); g.lineCap = g.lineJoin = 'round'; fn(); g = B; }
  if (show < 1) { const [e, q] = canvas(c.width, c.height), W = e.width, H = e.height, k = show * 1.35, z = from === 'left' ? q.createLinearGradient(0, 0, W, 0) : from === 'top' ? q.createLinearGradient(0, 0, 0, H) : q.createLinearGradient(W, 0, 0, 0); q.drawImage(c, 0, 0); z.addColorStop(max(0, min(1, k - 0.35)), '#000'); z.addColorStop(min(1, k), 'rgba(0,0,0,0)'); q.globalCompositeOperation = 'destination-in'; q.fillStyle = z; q.fillRect(0, 0, W, H); c = e; } g.save(); g.globalAlpha = a; g.drawImage(c, x, y, w, h); g.restore(); }
/** Words. light: true, written by a finger; false, poured. k: how much is written, from the left. a: how much sand */
export function word(s, x, y, size, { light = true, k = 1, a = 1, thick = 0.05 } = {}) { if (k <= 0 || a <= 0) return; g.save(); g.font = `${size}px SandHand`; g.textAlign = 'center'; const W = g.measureText(s).width; g.beginPath(); g.rect(x - W / 2 - size * 0.2, y - size * 1.3, (W + size * 0.4) * k, size * 1.9); g.clip(); const both = (w, soft, al, out) => { g.save(); if (out) g.globalCompositeOperation = 'destination-out'; g.filter = `blur(${soft * K}px)`; g.fillStyle = g.strokeStyle = `rgba(0,0,0,${al})`; g.lineWidth = w; g.strokeText(s, x, y); g.fillText(s, x, y); g.restore(); }; if (light) { both(size * 0.17, size * 0.04, 0.4 * a); both(size * thick, size * 0.008, a, true); } else both(size * thick, 1.2, a); g.restore(); return [x - W / 2 - size * 0.2 + (W + size * 0.4) * k, y - size * 0.3]; }

// ---- in front of the light ----
const HANDS = {   // each finger: three points, width at the start and at the end
  arm: [[1000, 700], [430, 330], [214, 136], 230, 104],
  point: [[230, 146, 196, 118, 160, 96, 112, 92], [190, 160, 142, 160, 138, 184, 36, 28], [138, 184, 142, 200, 162, 200, 27, 22], [166, 134, 108, 126, 102, 156, 40, 33], [102, 156, 104, 176, 128, 180, 32, 25], [150, 104, 84, 84, 74, 118, 42, 34], [74, 118, 74, 140, 100, 146, 33, 26], [140, 74, 78, 34, 4, 6, 42, 21], [200, 88, 160, 34, 112, 14, 50, 34], [112, 14, 88, 6, 70, 14, 33, 23]],
  fist: [[230, 146, 180, 110, 130, 80, 116, 112], [176, 150, 120, 160, 104, 128, 44, 38], [150, 128, 92, 136, 76, 100, 46, 40], [128, 100, 68, 104, 56, 68, 46, 40], [116, 70, 62, 72, 56, 38, 44, 36], [180, 80, 130, 18, 74, 34, 50, 36], [74, 34, 52, 42, 44, 62, 35, 28]],
  palm: [[230, 146, 180, 108, 120, 70, 116, 116], [150, 130, 80, 140, 18, 116, 40, 26], [130, 104, 50, 96, -26, 66, 42, 26], [116, 74, 40, 50, -34, 14, 42, 26], [108, 46, 50, 10, -12, -30, 40, 25], [190, 90, 150, 10, 130, -46, 50, 30]] };
/** A hand against the light. pose: 'point', its fingertip is (x, y); 'fist', sand falls from (x, y); 'palm'. r: turned */
export function hand(x, y, pose = 'point', { r = -0.12, s = 0.94 } = {}) { over.push(() => { const c = kept['hand ' + pose] ||= (() => { const [e, c] = canvas(1150 * S, 950 * S); c.scale(S, S); c.translate(130, 130); const seg = (p, base) => { for (const edge of [1, 0]) { c.fillStyle = edge ? '#8a3c14' : '#120804'; c.filter = `blur(${(edge ? 0.8 : 2.2) * S}px)`; const d = P(Array.from({ length: 71 }, (_, i) => { const k = i / 70, q = 1 - k, u = (p[6] + (p[7] - p[6]) * k) / 2 - (edge || (base && k < 0.16) ? 0 : 3.6); return oval(q * q * p[0] + 2 * q * k * p[2] + k * k * p[4], q * q * p[1] + 2 * q * k * p[3] + k * k * p[5], u); }).join('')); c.fill(d); } }; const A = HANDS.arm; seg([...A[0], ...A[1], ...A[2], A[3], A[4]], false); HANDS[pose].forEach((p) => seg(p, true)); return e; })();
  G.save(); G.translate(x, y); G.rotate(r); G.scale(s, s); const o = pose === 'fist' ? [-56, -110] : pose === 'palm' ? [-40, -50] : [0, 0]; G.filter = `blur(${22 * S}px)`; G.globalAlpha = 0.5; G.drawImage(c, -130 + o[0] + 10, -130 + o[1] + 24, 1150, 950); G.filter = 'none'; G.globalAlpha = 1; G.drawImage(c, -130 + o[0], -130 + o[1], 1150, 950); G.restore(); }); }
/** The wooden box. stage.js draws it */
function frame() { const f = P('M0 0H720V1280H0ZM26 26V1254H694V26Z'); G.save(); G.fillStyle = '#1a0c05'; G.fill(f, 'evenodd'); G.clip(f, 'evenodd'); seed(8); for (let i = 0; i < 90; i++) { G.strokeStyle = `rgba(${120 + 60 * R()},${56 + 30 * R()},20,${0.08 + 0.14 * R()})`; G.lineWidth = 1 + R() * 2; const a = R() * 1280, x = R() * 26 + (i % 2 ? 694 : 0); G.beginPath(); G.moveTo(x, a); G.lineTo(x, a + 200); G.stroke(); } G.restore(); G.strokeStyle = 'rgba(255,170,80,.28)'; G.lineWidth = 2; G.strokeRect(26, 26, 668, 1228); }
