#!/usr/bin/env node
// Copy the drawings of the dock from Logbook's website. The one change is the land closest to us,
// which is the last shape in each file. It matches Outpost's sky in each theme.
//
//   pnpm dock ../logbook/website   the folder of that website
import { readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const [website] = process.argv.slice(2);
if (!website) throw new Error('Name the folder of Logbook’s website.');
const outpostSky = { day: '#30504c', dawn: '#11191b' }; // src/styles/places.css
for (const name of ['day', 'day-phone', 'dawn', 'dawn-phone']) {
  const drawing = readFileSync(join(website, `src/assets/art/dock-${name}.svg`), 'utf8');
  const copy = drawing.replace(/(?<=<path fill=")#\w+(?=" d="[^"]+"\/>\s*<\/svg>\s*$)/, outpostSky[name.split('-')[0]]);
  if (copy === drawing) throw new Error(`dock-${name}.svg doesn’t end with the land.`);
  writeFileSync(`src/assets/art/logbook-${name}.svg`, copy);
}
