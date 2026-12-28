# For coding agents

This repository is the website of Starbay: one simple page that links to Pilot, Logbook, Outpost and Deck. [README.md](README.md) has the commands.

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
- **The drawings of Logbook** come from its website. Run `pnpm dock` with the folder of that website. It copies them and gives the ground the color of Outpost’s sky. If Logbook’s sky changes, update `--logbook-sky` in `src/styles/places.css`.
- **The drawings of Deck** come from its website: `src/assets/art/cabin-dawn.svg` there is `deck.svg` here, and `cabin-dawn-phone.svg` is `deck-phone.svg`.

## Commit messages

Write every commit as `type(scope): summary`.

- **Type:** `feat`, `fix`, `docs`, `test`, `perf`, `refactor` or `chore`, for the main purpose of the change.
- **Scope:** the subject the change is about, in lowercase and usually one word. Common ones here are `pages`, `components`, `content`, `scenes`, `styles`, `brand`, `scripts`, `deploy` and `deps`. Reuse one before adding another. Don’t use file names or issue numbers.
- Leave the scope out only when the change covers the whole repo or no single subject fits.
- **Summary:** start with a lowercase imperative verb, such as `add`, `record` or `remove`. Be specific and concise. Keep the case of names and acronyms, and don’t end with a period.
- When the reason isn’t obvious, explain it in a body after a blank line.

Examples:

- `feat(scenes): show Deck’s terminal sunrise in both cabins`
- `fix(components): keep the theme switch visible on small screens`
- `docs(scripts): point the dock example to Logbook’s website folder`
- `chore(brand): copy the new Starbay logo and icons`
