// Cut paper shapes and groves of pines. A tree grows up from its foot.
import { polygon, random, smallPine, tallPine, tree } from './pines.mjs';

const round = x => Number(x.toFixed(2));
export const path = (paint, d) => `<path fill="var(--art-${paint})" d="${d}"/>`;
export const group = (paint, ...items) => `<g fill="var(--art-${paint})">${items.join('')}</g>`;
export const place = (transform, ...items) => `<g transform="${transform}">${items.join('')}</g>`;
export const shape = (paint, ...points) => path(paint, points.map(p => polygon(p)).join(''));
export const boxes = (paint, ...boxes) => path(paint, boxes.map(([x, y, w, h]) => `M${x} ${y}h${w}v${h}h${-w}Z`).join(''));
export const ground = (paint, ridge, y = 1000) => shape(paint, [...ridge, [ridge.at(-1)[0], y], [ridge[0][0], y]]);

function at(line, x) {
  const i = line.findIndex(([a]) => a >= x);
  if (i <= 0) return line.at(i)[1];
  const [[a, b], [c, d]] = [line[i - 1], line[i]];
  return b + ((d - b) * (x - a)) / (c - a);
}

const trees = [
  polygon(smallPine(8, { tiers: 9, width: 19, notch: 0.42 })),
  polygon(smallPine(26, { tiers: 7, width: 24, notch: 0.26, droop: 8 })),
  polygon(smallPine(13, { tiers: 12, width: 16, notch: 0.51, droop: 5 })),
  polygon(smallPine(49, { tiers: 8, width: 28, notch: 0.55, droop: 9 })),
  tree(
    tallPine(15, {
      height: 320,
      rows: 16,
      left: 80,
      right: 72,
      step: 10,
      trunk: 5,
      power: 0.91,
      vary: 0.43,
      thick: 1.15,
      fall: [0.6, 0.38]
    })
  ),
  tree(
    tallPine(81, {
      height: 320,
      rows: 15,
      left: 63,
      right: 55,
      step: 10,
      trunk: 4,
      power: 1,
      bare: 0.16,
      vary: 0.34,
      fall: [0.66, 0.45],
      thick: 1.2
    })
  )
];
function plant(kind, x, y, sx, sy, slope = 0) {
  const matrix = [sx, slope * sx, 0, sy, Math.round(x), Math.round(y)].map(round).join(' ');
  return `<use href="#fir${kind}" transform="matrix(${matrix})"/>`;
}

export function pines(...list) {
  return list
    .map(([x, y, height, kind = 4, width = 1]) => {
      const s = height / (kind < 4 ? 100 : 320);
      return plant(kind, x, y, s * width, s);
    })
    .join('');
}

// Group the small, distant trees so the woods can reach the edge of a very wide screen.
function grove(seed) {
  const rand = random(seed),
    list = [];
  for (let x = 0; x < 228; x += 11 + rand() * 14) {
    const h = 40 + 60 * rand() ** 1.6;
    list.push([x, h * 0.19, h, Math.floor(rand() * 4)]);
  }
  return pines(...list);
}
const seeds = [12, 36, 5];
export const forest = `<defs>${trees.map((d, i) => `<path id="fir${i}" d="${d}"/>`).join('')}${seeds.map((seed, i) => `<g id="fir${i + trees.length}">${grove(seed)}</g>`).join('')}</defs>`;

export function woods(seed, ridge, heights) {
  const rand = random(seed),
    items = [];
  const end = heights.at(-1)[0];
  for (let x = heights[0][0]; x < end;) {
    const h = at(heights, x) * (0.86 + rand() * 0.28);
    const w = Math.min(end - x, h * (1.9 + rand() * 0.9));
    if (w < h * 0.92) break;
    const slope = (at(ridge, x + w) - at(ridge, x)) / w;
    const start = rand() < 0.5 ? x : x + w;
    items.push(
      plant(
        trees.length + Math.floor(rand() * seeds.length),
        start,
        at(ridge, start) + 3,
        (start === x ? w : -w) / 228,
        h / 100,
        slope
      )
    );
    x += w * 0.94;
  }
  return items.join('');
}
