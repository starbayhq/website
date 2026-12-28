import { expect, test, type Page } from '@playwright/test';
import { loadPictures, openDist, origin } from '../scripts/lib/browser.mjs';
import { projects, site } from '../src/data/site';

const widths = [320, 360, 390, 430, 600, 653, 768, 820, 1024, 1280, 1440, 1920];
let refused: string[], errors: string[];

test.beforeEach(async ({ context, page }) => {
  refused = []; errors = [];
  page.on('requestfailed', request => refused.push(request.url()));
  page.on('pageerror', error => errors.push(error.message));
  await openDist(context);
});
const open = (page: Page, path = '/') => page.goto(origin + path);

/**
 * The contrast of an element's text on what is really behind it, drawings included. It returns the
 * value that 98% of the area reaches, because a star behind a letter does no harm.
 */
async function contrast(page: Page, selector: string) {
  const element = page.locator(selector).first();
  await element.scrollIntoViewIfNeeded();
  const color = await element.evaluate(node => getComputedStyle(node).color);
  const hide = await page.addStyleTag({ content: `${selector}, ${selector} * { color: transparent !important; text-decoration-color: transparent !important; }` });
  await page.evaluate(() => Promise.all(document.getAnimations().map(animation => animation.finished)));
  const picture = (await element.screenshot()).toString('base64');
  await hide.evaluate(node => (node as Element).remove());
  return page.evaluate(async ({ color, picture }) => {
    const image = new Image();
    image.src = `data:image/png;base64,${picture}`;
    await image.decode();
    const canvas = Object.assign(document.createElement('canvas'), { width: image.width, height: image.height });
    const paint = canvas.getContext('2d', { willReadFrequently: true })!;
    const light = (rgb: Uint8ClampedArray, at = 0) => {
      const [r, g, b] = [0, 1, 2].map(i => rgb[at + i] / 255).map(v => v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4);
      return 0.2126 * r + 0.7152 * g + 0.0722 * b;
    };
    paint.fillStyle = color;
    paint.fillRect(0, 0, 1, 1);
    const text = light(paint.getImageData(0, 0, 1, 1).data);
    paint.drawImage(image, 0, 0);
    const { data } = paint.getImageData(0, 0, image.width, image.height);
    const values: number[] = [];
    for (let at = 0; at < data.length; at += 4) {
      const back = light(data, at);
      values.push((Math.max(text, back) + 0.05) / (Math.min(text, back) + 0.05));
    }
    return values.sort((a, b) => a - b)[Math.floor(values.length * 0.02)];
  }, { color, picture });
}

/** How much of each of these parts of the page has another color than its first pixel, from 0 to 1. */
async function strangers(page: Page, parts: { x: number; y: number; width: number; height: number }[]) {
  const picture = (await page.screenshot({ fullPage: true })).toString('base64');
  return page.evaluate(async ({ parts, picture }) => {
    const image = new Image();
    image.src = `data:image/png;base64,${picture}`;
    await image.decode();
    const canvas = Object.assign(document.createElement('canvas'), { width: image.width, height: image.height });
    const paint = canvas.getContext('2d', { willReadFrequently: true })!;
    paint.drawImage(image, 0, 0);
    return parts.map(({ x, y, width, height }) => {
      const { data } = paint.getImageData(x, y, width, height);
      let count = 0;
      for (let at = 0; at < data.length; at += 4) if ([0, 1, 2].some(i => Math.abs(data[at + i] - data[i]) > 3)) count++;
      return count / (width * height);
    });
  }, { parts, picture });
}

test('links to Pilot, Logbook, Outpost and Deck in this order', async ({ page }) => {
  await open(page);
  await expect(page).toHaveTitle(site.title);
  await expect(page.locator('h1')).toHaveText(site.tagline.join(' '));
  const order = ['Pilot', 'Logbook', 'Outpost', 'Deck'];
  await expect(page.locator('main h2')).toHaveText(order.map(name => `Starbay ${name}`));
  await expect(page.locator('footer .fleet strong')).toHaveText(['Starbay', ...order]);
  for (const project of projects) {
    const row = page.locator('main li').filter({ has: page.getByRole('heading', { name: project.name }) });
    await expect(row).toContainText(project.tagline);
    await expect(row.locator(`a[href="${project.website}"]`)).toHaveCount(2);
    await expect(row.getByRole('link', { name: 'Source' })).toHaveCount(project.repository ? 1 : 0);
  }
});

test('says who makes Starbay', async ({ page }) => {
  const { maker } = site;
  await open(page);
  await expect(page.locator('.hero p')).toContainText(`projects by ${maker.name}`);
  for (const place of ['.hero', 'footer']) await expect(page.locator(place).getByRole('link', { name: maker.name })).toHaveAttribute('href', maker.website);
  await expect(page.locator('meta[name="author"]')).toHaveAttribute('content', maker.name);
  const facts = JSON.parse((await page.locator('script[type="application/ld+json"]').textContent())!);
  expect(facts.author).toMatchObject({ name: maker.name, url: maker.website });
});

test('the footer fits every width, also with large text', async ({ page }) => {
  await open(page);
  const footer = page.locator('footer');
  for (const width of [320, 390, 768, 1024, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    for (const size of ['100%', '200%']) {
      await page.addStyleTag({ content: `html { font-size: ${size}; }` });
      expect(await footer.evaluate(element => [element, ...element.querySelectorAll('*')].filter(({ scrollWidth, clientWidth }) => clientWidth && scrollWidth > clientWidth + 1).map(({ textContent }) => textContent)), `${width}px, text at ${size}`).toEqual([]);
    }
  }
});

for (const colorScheme of ['light', 'dark'] as const) {
  test.describe(colorScheme, () => {
    test.use({ colorScheme });

    test('fits every width, and loads the pictures for this width and theme only', async ({ page }) => {
      const drawings = new Set<string>();
      page.on('request', request => { const name = request.url().match(/_astro\/([\w-]+)\.[\w-]+\.svg$/)?.[1]; if (name) drawings.add(name); });
      for (const width of widths) {
        // Leave the page before resizing it. It would fetch the other drawings of Logbook and Deck, and the next visit would cut that short.
        await page.goto('about:blank');
        await page.setViewportSize({ width, height: 844 });
        drawings.clear();
        await open(page);
        await loadPictures(page);
        const phone = width < 960 ? '-phone' : '';
        expect([...drawings].sort(), `${width}px`).toEqual([`deck${phone}`, `logbook-${colorScheme === 'light' ? 'day' : 'dawn'}${phone}`]);
        expect(await page.evaluate(() => document.documentElement.scrollWidth), `${width}px`).toBeLessThanOrEqual(width);
        expect(await page.evaluate(() => [...document.images].filter(image => image.checkVisibility() && !image.naturalWidth).map(image => image.src))).toEqual([]);
      }
      expect(await page.evaluate(async () => { await document.fonts.ready; return ['Fraunces', 'Literata', 'Instrument Sans'].filter(name => ![...document.fonts].some(font => font.family.includes(name) && font.status === 'loaded')); })).toEqual([]);
      expect(refused).toEqual([]);
      expect(errors).toEqual([]);
    });

    test('has no line between two places, and no drawing behind the words of Logbook', async ({ page }) => {
      for (const [width, height] of [[320, 568], [390, 844], [768, 1024], [960, 700], [1024, 768], [1366, 650], [1440, 900], [1920, 1080], [2560, 1440]]) {
        await page.goto('about:blank');
        await page.setViewportSize({ width, height });
        await open(page);
        await page.addStyleTag({ content: '[data-place="logbook"] .wrap { opacity: 0; } .visually-hidden { display: none; }' });
        for (const size of ['100%', '200%']) {
          await page.addStyleTag({ content: `html { font-size: ${size}; }` });
          await loadPictures(page);
          await page.evaluate(() => document.fonts.ready);
          const { seams, words } = await page.evaluate(() => ({
            seams: [...document.querySelectorAll('[data-place]')].map(place => ({ x: 0, y: Math.round(place.getBoundingClientRect().y) - 2, width: innerWidth, height: 4 })),
            // Every line of text and the logo, with 8 pixels of air at both ends.
            words: [...document.querySelectorAll('[data-place="logbook"] .wrap > *')].flatMap(element => {
              const range = document.createRange();
              range.selectNodeContents(element);
              return [element.getBoundingClientRect(), ...range.getClientRects()].slice(element.matches('img') ? 0 : 1);
            }).filter(line => line.width).map(line => ({ x: Math.floor(line.x) - 8, y: Math.floor(line.y), width: Math.ceil(line.width) + 16, height: Math.ceil(line.height) + 1 }))
          }));
          const found = await strangers(page, [...seams, ...words]);
          const name = `${width} by ${height}, text at ${size}`;
          // A star may be on a seam, but no line.
          expect(Math.max(...found.splice(0, seams.length)), name).toBeLessThan(0.01);
          expect(Math.max(...found), name).toBe(0);
        }
      }
    });

    for (const [width, height] of [[1440, 900], [1280, 600], [1024, 768], [960, 700], [390, 844], [2560, 1080]]) {
      test(`has readable text at ${width} by ${height}`, async ({ page }) => {
        await page.setViewportSize({ width, height });
        await open(page);
        await loadPictures(page);
        const places = projects.flatMap(({ id }) => ['h2', '.tagline', '.tagline + p', '.links'].map(part => `[data-place="${id}"] ${part}`));
        for (const selector of ['h1', '.hero p', '.hero a', '.github', ...places, 'footer strong', 'footer .fleet span', 'footer .links li', 'footer .links a']) {
          expect(await contrast(page, selector), selector).toBeGreaterThanOrEqual(4.5);
        }
      });
    }
  });
}

test('the theme follows the device until the reader chooses', async ({ page }) => {
  const background = () => page.evaluate(() => getComputedStyle(document.documentElement).backgroundColor);
  const [day, dawn] = ['rgb(255, 248, 233)', 'rgb(30, 40, 43)'];
  await page.emulateMedia({ colorScheme: 'light' });
  await open(page);
  expect(await background()).toBe(day);
  await page.emulateMedia({ colorScheme: 'dark' });
  expect(await background()).toBe(dawn);

  await page.getByRole('button', { name: 'Switch to the light theme' }).click();
  expect(await background()).toBe(day);
  await page.reload();
  expect(await background()).toBe(day);
  await expect(page.locator('.home img:visible')).toHaveAttribute('src', '/brand/logo-with-name.svg');

  // The same choice as the device again: follow the device from here on.
  await page.getByRole('button', { name: 'Switch to the dark theme' }).click();
  await page.emulateMedia({ colorScheme: 'light' });
  expect(await background()).toBe(day);
});

test('works with the keyboard, and shows where the focus is', async ({ page }) => {
  await open(page);
  const seen: string[] = [];
  for (let stop = 0; stop < 16; stop++) {
    await page.keyboard.press('Tab');
    const focus = await page.evaluate(() => {
      const element = document.activeElement as HTMLElement;
      return { name: element.innerText || element.getAttribute('aria-label') || element.querySelector('img')?.alt || '', outline: getComputedStyle(element).outlineStyle };
    });
    expect(focus.outline, focus.name).toBe('solid');
    seen.push(focus.name.trim());
  }
  expect(seen[0]).toBe('Skip to content');
  expect(seen).toEqual(expect.arrayContaining(projects.map(project => project.name)));
});

test.describe('on a phone', () => {
  test.use({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true });
  test('controls are large enough, and the switch answers a tap', async ({ page }) => {
    await open(page);
    for (const control of await page.locator('header a, header button, .links a').all()) {
      expect((await control.boundingBox())!.height).toBeGreaterThanOrEqual(43.9);
    }
    await page.getByRole('button').tap();
    await expect(page.locator('html')).toHaveAttribute('data-theme', /light|dark/);
  });
});

test.describe('without JavaScript', () => {
  test.use({ javaScriptEnabled: false });
  test('everything is there except the theme switch', async ({ page }) => {
    await open(page);
    await expect(page.getByRole('link', { name: 'pilot.starbayhq.com' })).toBeVisible();
    await expect(page.locator('.hero .scene svg')).toBeVisible();
    await expect(page.locator('[data-theme-switch]')).toBeHidden();
  });
});

test('a missing page says so', async ({ page }) => {
  const response = await open(page, '/nowhere/');
  expect(response!.status()).toBe(404);
  await expect(page.locator('h1')).toHaveText('This page doesn’t exist');
});
