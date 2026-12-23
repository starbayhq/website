#!/usr/bin/env node
// Take pictures of the built site in light and dark, and save them in shots/.
//
//   pnpm shoot                    the first screen, on a desktop and on a phone
//   pnpm shoot --full             the whole page
//   pnpm shoot --width 768,1024   other widths
//   pnpm shoot --path /nowhere/   another address
import { mkdir } from 'node:fs/promises';
import { parseArgs } from 'node:util';
import { chromium } from '@playwright/test';
import { loadPictures, openDist, origin } from './lib/browser.mjs';

const { values } = parseArgs({ options: { full: { type: 'boolean' }, width: { type: 'string', default: '1440,390' }, path: { type: 'string', default: '/' } } });
await mkdir('shots', { recursive: true });
const browser = await chromium.launch();
for (const width of values.width.split(',').map(Number)) {
  for (const colorScheme of /** @type {const} */ (['light', 'dark'])) {
    const phone = width < 640;
    const context = await browser.newContext({ viewport: { width, height: phone ? 844 : 900 }, deviceScaleFactor: phone ? 2 : 1, isMobile: phone, hasTouch: phone, colorScheme });
    await openDist(context);
    const page = await context.newPage();
    await page.goto(origin + values.path, { waitUntil: 'networkidle' });
    await page.evaluate(() => document.fonts.ready);
    if (values.full) await loadPictures(page);
    const file = `shots/${width}.${colorScheme}.png`;
    await page.screenshot({ path: file, fullPage: values.full });
    console.log(file);
    await context.close();
  }
}
await browser.close();
