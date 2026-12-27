# For coding agents

This repository is the website of Starbay: one simple page that links to Pilot, Outpost, Logbook and Deck. [README.md](README.md) has the commands.

- **Keep it simple.** The products have their own websites and documentation. Don’t add pages, sections or interactive parts unless the owner asks.
- **Link only to what is up.** Names, words and links are in `src/data/site.ts`.
- **Claim only what a product does today.** Check it in the product’s repository.
- **Leave the logos alone.** Never redraw, recolor, crop or animate them. They are copies, like the icons, the fonts and `src/styles/colors.css`.
- **Don’t edit the drawings by hand.** `scripts/draw.mjs` makes `bay.svg`. The others are copies from the products’ websites, and `scripts/dock.mjs` copies Logbook’s. Nothing in the drawings moves.
- **Write plainly.** Short sentences, sentence case, curly quotes in text, no em dashes and no praise.
- **Keep private things out:** local paths, server addresses, tokens and older product names. The build has no tracking code and makes no requests to other servers. The live site uses Cloudflare Web Analytics, so don’t claim that it has no analytics.
- **Before you hand it over,** run `pnpm check`, `pnpm build`, `pnpm check:dist` and `pnpm test`, and look at `pnpm shoot` in both themes.
- Ask the owner before you commit, push or publish.

## What comes from elsewhere

Change these at their source and copy them again.

- **The logos, icons, fonts and `src/styles/colors.css`** are copies of Starbay’s branding files. `pnpm check:brand` compares them if that folder is beside this one, or in `BRANDING_DIR`.
- **The drawings of Pilot and Outpost** come from their websites: `src/assets/art/bay.svg` there is `pilot.svg` here, and `src/assets/art/scene.svg` is `outpost.svg`. Their colors are in `src/styles/places.css`.
- **The drawings of Logbook** come from its website. Run `pnpm dock` with the folder of that website. It copies them and gives the ground the color of Deck’s sky. If their own sky has a new color, change it in `src/styles/places.css`, twice.
- **The drawings of Deck** come from its website: `src/assets/art/cabin-dawn.svg` there is `deck.svg` here, and `cabin-dawn-phone.svg` is `deck-phone.svg`.

## Commit messages

Use `type(website): summary` for commits in this standalone website repository. The standard format outside website work is `type: summary`. Use a lowercase type, a colon and one space. Start the summary with a lowercase imperative verb. Keep it short and specific, preserve names like Starbay and README, and omit the final period.

Choose the type that best describes the main change. Use `feat` for features, `fix` for bug fixes, `docs` for documentation, `test` for tests, `perf` for performance, `refactor` for restructuring and `chore` for maintenance. If the reason needs explaining, leave a blank line and add a short body.

- `feat(website): add Deck to the Starbay homepage`
- `fix(website): keep the dock visible on small screens`
- `docs(website): explain how to preview the site locally`
