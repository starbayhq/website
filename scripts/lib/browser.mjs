// Open the built site in a Playwright browser, at its real address and without a server.
import { readFile } from 'node:fs/promises';
import { extname, join, normalize, resolve, sep } from 'node:path';

export const origin = 'https://www.starbayhq.com';
const root = resolve('dist');
const types = {
  '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript', '.svg': 'image/svg+xml',
  '.png': 'image/png', '.ico': 'image/x-icon', '.woff2': 'font/woff2', '.txt': 'text/plain; charset=utf-8',
  '.xml': 'application/xml', '.webmanifest': 'application/manifest+json'
};

/**
 * Answer every request from dist, the way the live site does. Requests to any other address
 * are refused, because this site makes none.
 * @param {import('@playwright/test').BrowserContext} context
 */
export async function openDist(context) {
  await context.route('**/*', async route => {
    const url = new URL(route.request().url());
    if (url.origin !== origin) return route.abort();
    const path = decodeURIComponent(url.pathname);
    const file = normalize(join(root, path.endsWith('/') ? path + 'index.html' : path));
    const body = file.startsWith(root + sep) ? await readFile(file).catch(() => undefined) : undefined;
    if (body) return route.fulfill({ status: 200, contentType: types[extname(file)] ?? 'application/octet-stream', body });
    return route.fulfill({ status: 404, contentType: types['.html'], body: await readFile(join(root, '404.html')) });
  });
}

/**
 * Scroll to every picture on screen in this theme, so that the lazy ones load too. A picture of the
 * full page resizes the window for a moment, so the drawings for this width are also fixed.
 * @param {import('@playwright/test').Page} page
 */
export const loadPictures = page => page.evaluate(async () => {
  for (const source of document.querySelectorAll('source')) source.media = matchMedia(source.media).matches ? 'all' : 'not all';
  for (const image of document.images) if (image.checkVisibility()) {
    image.scrollIntoView();
    if (!image.complete) await new Promise(done => { image.onload = image.onerror = done; });
  }
  scrollTo(0, 0);
});
