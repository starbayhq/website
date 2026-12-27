<h1 align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="public/brand/starbay-dark.svg">
    <img src="public/brand/starbay.svg" width="64" alt="">
  </picture><br>
  Starbay’s website
</h1>

<p align="center">
  <a href="https://www.starbayhq.com">Open the site</a> &nbsp; ✦ &nbsp;
  <a href="#run-locally">Run locally</a> &nbsp; ✦ &nbsp;
  <a href="#where-things-are">Where things are</a> &nbsp; ✦ &nbsp;
  <a href="https://github.com/starbayhq">All projects</a>
</p>

This repository builds the homepage of **Starbay**, a home for independent, open-source projects for personal computing, developer productivity and AI. It is one page that links to Pilot, Outpost, Logbook and Deck.
[Astro](https://astro.build) generates the static pages. The only script is the theme switch. The live site uses [Cloudflare Web Analytics](https://developers.cloudflare.com/web-analytics/) to count visits and measure page speed.

The page is one trip: the bay in the morning, Pilot’s launch, Outpost’s base on Mars, Logbook on the dock when you are back in the bay, and Deck at home at night. The ground of each place has the color of the sky below it.

## Run locally

You need Node.js 22.23.4 or newer and pnpm 12.30.1.

```sh
pnpm install --frozen-lockfile
pnpm dev
```

Open the [homepage](http://localhost:4321/). Changes appear as you save.

| Command | What it does |
| --- | --- |
| `pnpm build` | Builds the site into `dist/` |
| `pnpm preview` | Serves the built site |
| `pnpm check` | Checks types |
| `pnpm check:dist` | Checks the built files. With `--online` it also opens every link |
| `pnpm test` | Tests the built site in a browser. Run `pnpm exec playwright install chromium` once before |
| `pnpm shoot` | Takes pictures of the built page in light and dark, on a desktop and on a phone |
| `pnpm draw` | Redraws the bay in `src/assets/art/`, including the sunrise on the cabin monitor from `deck.svg` |

## Where things are

```text
src/pages/index.astro   the homepage and its opening text
src/data/site.ts        the tagline, the projects and their order, the maker and all links
src/components/         header and footer, projects and scenes
src/assets/art/         the drawings
src/styles/             colors, type and layout
scripts/                checks and tools
```

[AGENTS.md](AGENTS.md) has the rules, and says where the drawings come from.

## Design

The site follows the Starbay design rules: the Starship Dawn and Starship Day palettes, Fraunces and Literata for reading, and Instrument Sans for controls. `src/styles/colors.css`, the fonts and everything in `public/brand/` are unchanged copies from Starbay’s branding files. Change them there first.

## License

The code and text are available under the [MIT License](LICENSE). The Starbay names and logos are not part of it. The typefaces have their own license, the SIL Open Font License 1.1, in each folder of `src/assets/fonts/`.
