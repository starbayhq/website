#!/usr/bin/env node
// Compare the copied logos, icons, colors and fonts with Starbay's branding files.
// Only for development. BRANDING_DIR points at the folder if it isn't beside this one.
import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const branding = process.env.BRANDING_DIR ?? '../starbay-branding';
if (!existsSync(join(branding, 'BRAND.md'))) {
  console.warn('Skipped. Starbay’s branding files are not here. Set BRANDING_DIR to compare with them.');
  process.exit();
}
const copies = {
  'public/favicon.svg': 'starbay/favicon.svg', 'public/favicon.ico': 'starbay/favicon.ico',
  'public/apple-touch-icon.png': 'starbay/icon-180.png', 'public/social-preview.png': 'starbay/social-preview.png',
  'src/styles/colors.css': 'tokens/colors.css'
};
for (const file of ['logo-with-name.svg', 'logo-with-name-dark.svg', 'icon-192.png', 'icon-512.png', 'icon-maskable-512.png']) copies[`public/brand/${file}`] = `starbay/${file}`;
for (const project of ['starbay', 'pilot', 'outpost', 'logbook', 'deck']) for (const half of ['', '-dark']) copies[`public/brand/${project}${half}.svg`] = `${project}/logo${half}.svg`;
for (const font of ['fraunces', 'literata', 'instrument-sans']) for (const file of ['variable.woff2', 'LICENSE']) copies[`src/assets/fonts/${font}/${file}`] = `type/${font}/${file}`;

const different = Object.entries(copies).filter(([copy, original]) => !readFileSync(copy).equals(readFileSync(join(branding, original))));
for (const [copy, original] of different) console.error(`${copy} differs from ${original}`);
if (different.length) process.exit(1);
console.log(`${Object.keys(copies).length} files match Starbay’s branding files.`);
