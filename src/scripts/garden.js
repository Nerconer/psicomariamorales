// Paint the foliage once, then move it with the branches on each frame.
let seed = 93;
function rnd() {
  seed = (seed * 16807) % 2147483647;
  return seed / 2147483647;
}
const pick = (a) => a[Math.floor(rnd() * a.length)],
  sin = Math.sin,
  cos = Math.cos,
  PI = Math.PI;
function stamp(w, h, draw) {
  const el = document.createElement('canvas'),
    s = 3;
  el.width = w * s;
  el.height = h * s;
  const c = el.getContext('2d', { willReadFrequently: true });
  c.scale(s, s);
  draw(c);
  const pix = c.getImageData(0, 0, el.width, el.height),
    d = pix.data;
  for (let k = 3; k < d.length; k += 4) {
    if (!d[k]) continue;
    let r = (rnd() - 0.5) * 43;
    d[k - 1] += r;
    d[k - 2] += r;
    d[k - 3] += r;
    d[k] *= 0.79 + 0.21 * rnd();
  }
  c.putImageData(pix, 0, 0);
  return el;
}
const greens = [
  ['#424531', '#9c9575', '#cbc8a6'],
  ['#64545d', '#967c89', '#ccb8b8'],
  ['#344942', '#778879', '#b1b296'],
  ['#503845', '#85717a', '#b79d8f'],
  ['#656034', '#b39b60', '#ebe5c6'],
];
const leaves = Array.from({ length: 18 }, (_, i) =>
  stamp(96, 44, (c) => {
    let [shadow, mid, tip] = greens[i % greens.length],
      a = 4 + rnd() * 9,
      b = 19 + rnd() * 11,
      h = 11 + rnd() * 21;
    const path = new Path2D();
    path.moveTo(2, 22);
    path.bezierCurveTo(25, 2 + a, 49, a - 4, 94, h);
    path.bezierCurveTo(62, b + 10, 45, 38, 2, 22);
    const g = c.createLinearGradient(0, 33, 78, 4);
    g.addColorStop(0, shadow);
    g.addColorStop(0.57, mid);
    g.addColorStop(0.94, shadow);
    c.fillStyle = g;
    c.fill(path);
    c.strokeStyle = shadow;
    c.lineWidth = 0.6;
    c.stroke(path);
    c.clip(path);
    c.beginPath();
    c.moveTo(2, 22);
    c.bezierCurveTo(29, 20, 47, (a + b) * 0.5, 94, h);
    c.lineTo(96, -10);
    c.lineTo(2, -8);
    c.closePath();
    c.fillStyle = tip;
    c.globalAlpha = 0.5;
    c.fill();
    for (let j = 0; j < 90; j++) {
      c.beginPath();
      c.fillStyle = pick([shadow, tip, mid]);
      c.globalAlpha = 0.04 + rnd() * 0.12;
      c.ellipse(94 * rnd(), 44 * rnd(), 1 + 14 * rnd(), rnd() * 6, 0, 0, 2 * PI);
      c.fill();
    }
    c.globalAlpha = 0.76;
    c.strokeStyle = '#f9eabd';
    c.lineWidth = 0.65;
    c.beginPath();
    c.moveTo(2, 22);
    c.bezierCurveTo(29, 20, 47, (a + b) * 0.5, 94, h);
    c.stroke();
  })
);
const olives = Array.from({ length: 5 }, (_, i) =>
  stamp(24, 22, (c) => {
    const g = c.createRadialGradient(8, 7, 0, 12, 11, 11);
    g.addColorStop(0, '#efddaa');
    g.addColorStop(0.38, i > 2 ? '#a9906d' : '#9a9250');
    g.addColorStop(1, i > 2 ? '#5e3b52' : '#6d5729');
    c.fillStyle = g;
    c.beginPath();
    c.ellipse(12, 11, 10, 7, 0, 0, PI * 2);
    c.fill();
  })
);
const spikes = Array.from({ length: 10 }, (_, i) =>
  stamp(108, 40, (c) => {
    let colors =
      i % 3 === 0
        ? ['#684763', '#985493', '#b084cb', '#755482', '#d2a4d5']
        : ['#40214e', '#61307d', '#915291', '#af74c8', '#8643a3'];
    c.strokeStyle = '#62544b';
    c.lineWidth = 1.2;
    c.beginPath();
    c.moveTo(0, 20);
    c.quadraticCurveTo(58, 18, 98, 20);
    c.stroke();
    for (let j = 0; j < 10; j++) {
      const base = 2 + j * 9.4,
        spread = 1 - j * 0.064;
      for (const s of [-1, 1])
        for (let n = 0; n < 6; n++) {
          c.fillStyle = pick(colors);
          c.globalAlpha = 0.63 + rnd() * 0.36;
          c.beginPath();
          c.ellipse(
            base + 5 + rnd() * 8,
            20 + s * spread * (1 + rnd() * 10),
            4 + rnd() * 4,
            1 + rnd() * 2.2,
            s * (0.42 + rnd() * 0.72),
            0,
            2 * PI
          );
          c.fill();
        }
    }
  })
);
const oats = stamp(54, 14, (c) => {
  c.fillStyle = '#c3863a';
  c.beginPath();
  c.moveTo(0, 7);
  c.quadraticCurveTo(25, -3, 52, 5);
  c.quadraticCurveTo(34, 12, 0, 7);
  c.fill();
});
const fernLeft = document.querySelector('#lavender'),
  fernRight = document.querySelector('#olive');
function plant(canvas, flip) {
  const c = canvas.getContext('2d');
  const W = flip ? 250 : 232,
    H = flip ? 640 : 384,
    origin = H + 8,
    stems = [];
  const palette = ['#696246', '#7a6457', '#55404d', '#af8540'];
  function branch(type, x, y, tx, ty, bow, size, alpha, phase = rnd() * PI * 2) {
    let items = [],
      line = type === 'olive' ? 2.4 : type === 'oat' ? 0.8 : 1.15;
    const olive = type === 'olive',
      flower = type === 'flower';
    if (flower) items.push([1, pick(spikes), 93 * size, 30 * size, 0, 1]);
    const length = Math.hypot(tx - x, ty - y),
      pairs = olive ? Math.ceil(length / 71) : flower ? 4 : 6;
    for (let i = 0; i < pairs; i++) {
      let at = (i + 0.45) / pairs;
      if (olive) at = 0.14 + 0.85 * at;
      const scale = size * (1.07 - 0.31 * at);
      for (let side of [-1, 1]) {
        let offset = side * (0.4 + rnd() * 0.67),
          a = Math.max(0.04, at + 0.08 * rnd());
        if (olive) {
          let l = (48 + 30 * rnd()) * scale;
          items.push([a, pick(leaves), l, l * (0.28 + 0.17 * rnd()), offset, side]);
          if (rnd() < 0.18) items.push([a, pick(olives), scale * 21, scale * 20, side * 1.72, side]);
        } else if (flower) {
          items.push([a * 0.83, pick(leaves), scale * (28 + 36 * rnd()), scale * (4 + rnd() * 4), offset * 0.56, side]);
        } else items.push([a, oats, (18 + rnd() * 14) * size, 4 * size, offset * 0.58, side]);
      }
    }
    if (olive) items.push([1, pick(leaves), size * 58, size * 24, 0.07, 1]);
    stems.push({
      x,
      y,
      tx,
      ty,
      bow,
      phase,
      items,
      alpha,
      line: line * size,
      color: type === 'oat' ? palette[3] : pick(palette.slice(0, 3)),
      flex: olive ? 0.037 : flower ? 0.077 : 0.104,
    });
  }
  if (flip) {
    branch('olive', -42, 380, 70, 95, 34, 1.26, 0.84);
    branch('olive', -56, 356, 80, 224, 29, 1.22, 0.84);
    branch('olive', -43, 245, 20, 153, 19, 1.08, 0.88);
    branch('olive', -12, 479, 23, 288, 29, 1.12, 0.8);
    branch('olive', -25, origin, 115, 449, -17, 1.14, 0.91);
    branch('olive', -23, origin, 12, 446, 42, 1.12, 0.87);
    for (let i = 0; i < 8; i++) branch('oat', 12 + i * 4, origin, 90 + rnd() * 120, 330 + rnd() * 115, -50, 1.12, 0.63);
    for (let i = 0; i < 6; i++)
      branch(
        'flower',
        31 + rnd() * 50,
        origin,
        [132, 55, 94, 12, 81, 35][i],
        [465, 342, 385, 432, 507, 494][i],
        rnd() * 46 - 14,
        0.87 + rnd() * 0.28,
        0.87
      );
    branch('olive', -10, origin, 144, 548, 30, 1.12, 0.92);
  } else {
    for (let i = 0; i < 10; i++) branch('oat', 32 + i * 4, origin, 55 + rnd() * 150, 113 + rnd() * 177, -45, 0.9, 0.57);
    branch('olive', -47, origin, 64, 234, 32, 1.02, 0.92);
    branch('olive', -30, origin, 119, 288, 43, 0.9, 0.95);
    branch('olive', -42, 244, 12, 113, 22, 1, 0.88);
    for (let i = 0; i < 9; i++)
      branch(
        'flower',
        9 + rnd() * 45,
        origin,
        [18, 81, 56, 94, 15, 104, 121, 63, 38][i],
        [135, 150, 101, 228, 167, 174, 276, 225, 279][i],
        -15 + rnd() * 42,
        0.71 + rnd() * 0.3,
        0.81 + rnd() * 0.19
      );
    branch('olive', -45, origin, 114, 344, 16, 1.07, 0.92);
  }
  function setup() {
    let s = Math.min(devicePixelRatio || 1, 2.25);
    canvas.width = Math.max(1, Math.floor(canvas.clientWidth * s));
    canvas.height = Math.max(1, Math.floor(canvas.clientHeight * s));
    c.setTransform(((flip ? -1 : 1) * canvas.width) / W, 0, 0, canvas.height / H, flip ? canvas.width : 0, 0);
    c.lineCap = 'round';
  }
  function draw(time, power) {
    c.clearRect(0, 0, W, H);
    let t = time - (flip ? 0.95 : 0),
      dir = flip ? -1 : 1;
    const gust = 0.62 * sin(t * 1.16) + 0.28 * sin(t * 1.91 + 0.46) + 0.34 * sin(t * 0.71 + 2.17);
    for (const b of stems) {
      const { x, y, tx, ty, bow, phase, items, alpha, line, flex } = b;
      const breeze = power * dir * (gust + 0.19 * sin(phase + t * 2.15));
      const bend = breeze * flex;
      let dx = tx - x,
        dy = ty - y,
        ex = x + dx * cos(bend) - dy * sin(bend),
        ey = y + dy * cos(bend) + dx * sin(bend);
      const cx = (x + tx) * 0.5 + bow + 0.15 * (ex - tx),
        cy = (y + ty) * 0.5 + 0.15 * (ey - ty);
      c.globalAlpha = alpha;
      c.strokeStyle = b.color;
      c.lineWidth = line;
      c.beginPath();
      c.moveTo(x, y);
      c.quadraticCurveTo(cx, cy, ex, ey);
      c.stroke();
      for (const [a, im, l, h, rot, s] of items) {
        let u = 1 - a,
          rx = u * u * x + 2 * a * u * cx + a * a * ex,
          ry = u * u * y + 2 * a * u * cy + a * a * ey;
        let theta = Math.atan2(u * (cy - y) + a * (ey - cy), u * (cx - x) + a * (ex - cx));
        const tick = 0.032 * power * sin(phase + 2.64 * t - a * 1.8);
        c.save();
        c.translate(rx, ry);
        c.rotate(theta + rot + bend * 0.26 + tick);
        c.scale(1, s);
        c.drawImage(im, -0.025 * l, -0.5 * h, l, h);
        c.restore();
      }
    }
  }
  return { setup, draw };
}
const margins = [plant(fernLeft, false), plant(fernRight, true)];
const pref = matchMedia('(prefers-reduced-motion: reduce)');
let mode = pref.matches ? 0 : 1,
  seen = true,
  frame = 0,
  last = 0,
  elapsed = 0;
function draw() {
  margins.forEach((p) => p.draw(elapsed, mode));
}
function render(ts) {
  if (!last || ts - last >= 30) {
    elapsed += Math.min(0.056, (ts - (last || ts)) / 1000);
    last = ts;
    draw();
  }
  frame = requestAnimationFrame(render);
}
function update() {
  cancelAnimationFrame(frame);
  last = 0;
  if (seen && !document.hidden && mode) frame = requestAnimationFrame(render);
}
function resize() {
  margins.forEach((p) => p.setup());
  draw();
}
resize();
update();
new ResizeObserver(resize).observe(fernRight);
window.addEventListener('resize', resize);
pref.addEventListener('change', () => {
  mode = pref.matches ? 0 : 1;
  draw();
  update();
});
new IntersectionObserver((es) => {
  seen = es[0].isIntersecting;
  update();
}).observe(document.querySelector('.intro'));
document.addEventListener('visibilitychange', update);
