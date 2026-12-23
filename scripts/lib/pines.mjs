// Every tree grows up from its base at 0,0.
export function random(seed) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
const n = value => {
  const text = (Math.round(value * 10) / 10).toString();
  return text.replace(/^(-?)0\./, '$1.');
};
// Wind the polygons the same way so that overlaps never open a hole.
export function polygon(points, digits = 0) {
  const round = v => Math.round(v * 10 ** digits) / 10 ** digits;
  let p = points.map(([x, y]) => [round(x), round(y)]);
  let area = 0;
  for (let i = 0; i < p.length; i++) {
    const q = p[(i + 1) % p.length];
    area += p[i][0] * q[1] - q[0] * p[i][1];
  }
  if (area < 0) p = p.reverse();
  let out = `M${n(p[0][0])} ${n(p[0][1])}l`,
    first = true;
  for (let i = 1; i < p.length; i++) {
    const dx = round(p[i][0] - p[i - 1][0]),
      dy = round(p[i][1] - p[i - 1][1]);
    if (!dx && !dy) continue;
    const a = n(dx),
      b = n(dy);
    out += (first || a.startsWith('-') ? '' : ' ') + a + (b.startsWith('-') ? '' : ' ') + b;
    first = false;
  }
  return out + 'z';
}

// Uneven tiers with drooping tips.
export function smallPine(seed, { tiers = 7, width = 27, power = 0.9, notch = 0.5, droop = 5, trunk = 2, clear = 9 } = {}) {
  const r = random(seed);
  const side = sign => {
    const points = [];
    for (let i = 0; i < tiers; i++) {
      const t = (i + 1) / tiers;
      const y = -100 + (100 - clear) * t ** 1.08 + (r() - 0.5) * 4;
      const w = (3 + (width - 3) * t ** power) * (0.82 + r() * 0.32);
      points.push([sign * w, y]);
      if (i < tiers - 1) points.push([sign * w * (notch + (r() - 0.5) * 0.25), y - droop * (0.35 + t * 0.5) + r()]);
    }
    return points;
  };
  const right = side(1),
    left = side(-1).reverse();
  return [[0, -100], ...right, [trunk, -clear - 3], [trunk, 0], [-trunk, 0], [-trunk, -clear - 3], ...left];
}

// A tapering branch. The lower sprays hang farther down as they get closer to the trunk.
function bough(r, sign, y, length, slope, depth, step) {
  const count = Math.max(2, Math.round(length / step));
  const fall = t => y + length * slope * t * (1.38 - 0.38 * t);
  const points = [[0, y]];
  if (length > 25) {
    const x = 0.46 + r() * 0.22;
    points.push([sign * length * x, fall(x)], [sign * length * (x + 0.17), fall(x) - 2], [sign * length * (x + 0.12), fall(x + 0.12)]);
  }
  points.push([sign * length, fall(1)]);
  for (let i = count; i >= 1; i--) {
    const t = (i - 0.63 - r() * 0.23) / count;
    const d = Math.min(depth, length * 0.68) * (1 - t) ** 0.77;
    const x = length * t;
    points.push([sign * x, fall(t) + d * 0.61]);
    points.push([sign * (x + d * 0.26), fall(t) + d * (1 + r() * 0.43)]);
  }
  points.push([0, y + depth * 0.76]);
  return points;
}

// Taller trees have individual boughs.
export function tallPine(
  seed,
  {
    height = 660,
    left = 146,
    right = 116,
    bare = 0.12,
    rows = 17,
    fall = [0.55, 0.4],
    thick = 1,
    vary = 0.34,
    power = 1,
    trunk = 9,
    step = 23,
    spread = 1.22,
    crown = 0.13
  } = {}
) {
  const r = random(seed),
    boughs = [];
  // A single spire at the top
  const tiers = 5,
    spire = [[0, -height - height * 0.012]],
    half = sign =>
      Array.from({ length: tiers }, (_, i) => {
        const t = (i + 1) / tiers,
          w = height * 0.03 * t ** 0.8 * (0.8 + r() * 0.4),
          y = -height + height * crown * t ** 1.1 + r() * 3;
        return i < tiers - 1
          ? [
              [sign * w, y],
              [sign * w * 0.35, y - height * 0.006]
            ]
          : [
              [sign * w, y],
              [sign * 1.5, y - height * 0.008]
            ];
      }).flat();
  spire.push(...half(1), ...half(-1).reverse());
  for (const sign of [-1, 1]) {
    const reach = sign < 0 ? left : right,
      ys = [],
      from = crown * 0.8;
    for (let i = 0; i <= rows; i++)
      ys.push(-height + height * (from + (1 - bare - from) * ((i + (sign > 0 ? 0.45 : 0)) / (rows + 0.5)) ** spread));
    ys.forEach((y, i) => {
      const t = (y + height) / (height * (1 - bare));
      const next = (ys[i + 1] ?? y + height * 0.06) - y;
      const length = Math.max(
        height * (0.036 + 0.02 * r()),
        reach * Math.min(1, t * 1.12) ** power * (1 - vary * r()) * (t > 0.9 ? 0.86 : 1)
      );
      const slope =
        (t < 0.3 ? 1.1 - ((1.1 - fall[0]) / 0.3) * t : fall[0] - ((fall[0] - fall[1]) * (t - 0.3)) / 0.7) + (r() - 0.5) * 0.1;
      const depth = next * thick * (i % 4 === 3 ? 0.7 : 1) * (0.85 + r() * 0.35);
      boughs.push(bough(r, sign, y, length, slope, depth, step));
    });
  }
  return [
    [
      [-1, -height],
      [1, -height],
      [trunk, 0],
      [-trunk, 0]
    ],
    spire,
    ...boughs
  ];
}
export const tree = polygons => polygons.map(p => polygon(p)).join('');
