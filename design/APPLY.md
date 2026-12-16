# Apply design system v1.0 to the site

A brief for the agent doing the work. Lorenzo reviews the result on /preview.

## What this is

The site on this branch (`cursor/restructure-thesis-site-799e`) has its new structure and words, but still wears the old look: warm paper, terracotta, Fraunces and Manrope. Lorenzo has since locked a new design system, v1.0, and it lives in this folder:

- `design/README.md`: the brand book. Read it in full before you start. It is the rule.
- `design/tokens.css` and `design/components.css`: the system as code (`--ld-*` tokens, `ld-*` classes).
- `design/reference/`: three finished pages built with the system on this site's own words. `index.html` (home), `chapter.html` (a book chapter), `contact.html` (the form). Open them in a browser and match them.

Your job: make every page of the site look like the reference pages, using the site's existing content. **This is a visual pass. Do not add, cut or rewrite any words**, except for the few moves listed under Home below.

## Steps

### 1. Font

- `npm install @fontsource-variable/archivo`. CI runs `npm ci`, so update `package-lock.json` with npm, not pnpm.
- In `src/styles/global.css`, replace the Fraunces and Manrope imports with:
  `@import "@fontsource-variable/archivo/wdth.css";` and `@import "@fontsource-variable/archivo/wdth-italic.css";`
  The plain `index.css` has no width axis. Without `wdth.css` the condensed headlines silently fall back to normal width and the design breaks.
- In `src/layouts/SiteLayout.astro`, replace the Manrope and Fraunces preloads with one preload of Archivo's latin wdth normal `.woff2` from `@fontsource-variable/archivo/files/` (check the exact file name in `node_modules`).
- Remove the Fraunces, Manrope, Syne and Instrument Sans packages from `package.json` once nothing imports them.
- The site self-hosts. No Google Fonts link on the site. The reference pages use Google Fonts only because they're standalone files.

### 2. Tokens and components

- Copy `design/tokens.css` to `src/styles/ld-tokens.css` and `design/components.css` to `src/styles/ld-components.css`, and import both from `global.css` after Tailwind. Don't change values in the copies. If a value has to change, change it in `design/` as well and list it in your report.
- In `src/styles/tokens.css`, point every old `@theme` colour and font at the new palette, so no leftover Tailwind utility can bring the old look back:

  | Old names | New value |
  |---|---|
  | `paper`, `card` | `#ffffff` |
  | `paper-deep`, `accent-soft` | `#efefed` |
  | `ink`, `soil`, `muted-strong`, `rule-strong`, `shock-blue` | `#0b0b0c` |
  | `muted` | `#6a6a6a` |
  | `rule` | `#dedede` |
  | `electric-magenta`, `electric-purple`, `electric-deep` | `#c8321f` |
  | `--font-sans`, `--font-serif` | `"Archivo Variable", "Archivo", system-ui, sans-serif` |

- Rebuild the pages with the `ld-*` classes, using the same markup as the reference pages. Turning them into Astro components (Hero, PageHeader, StageList, SessionCard, Quote, ClosingBand and so on) is welcome, as long as they output the same markup. Delete `lv-*` rules that nothing uses any more.
- Check `src/lib/diagrams.mjs`: the drawings and diagrams must use the new ink and coral, not terracotta.

### 3. Header and footer

- `SiteHeader.astro` becomes `.ld-header`: black, the name as the wordmark, the nav, and the small coral "Invite Lorenzo to speak" pill. Keep the skip link and the mobile nav toggle working. The terracotta dot in `Wordmark.astro` goes. The name in Archivo is the mark.
- `SiteFooter.astro` becomes `.ld-footer`.

### 4. Home (`src/pages/index.astro`)

Follow `design/reference/index.html` section by section, with the site's own data (`TALKS`, `CLAIMS`, `praise.ts`, `StagesList`).

1. **Hero**: full-bleed photo, `lv-stage-wide-{800,1200,1600,2400}.jpg`, with `lv-stage-tall-{480,720,1200}.jpg` for phones (≤700px). The files are already in `public/images/room/`. The h1 splits in two, with the same words: "Adding AI to your company is an upgrade." becomes the kicker, and "Being AI‑native is a redesign." is the h1, with the ring on "redesign." and that word starting its own line. Then the lede (`IDENTITY_FIRST`), then a coral button "Invite Lorenzo to speak" and a ghost button "Read the book". Keep the photo credit line, small, in `--ld-muted-dark`. The eyebrow "Lorenzo de Leo · Speaker and author" comes out of the hero, because the header already carries the name.
2. **01 Stages**, white: the heading is "Recent and upcoming stages". `StagesList` becomes `.ld-stages` (date, event, place, and an "Upcoming" tag on future dates). Keep the "All stages" link.
3. **02 Speaking**, grey: "One idea. Three ways into the room." in the Statement style (7 words, so sentence case). The three `TALKS` become `.ld-card`s.
4. **03 The idea**, black: the headline in Statement with the underline pen on "judgment", then the lede paragraph, then the room photo as a full-width band (`lv-room-wide-*`), then `CLAIMS` as `.ld-claims`, then the mistake story and a ghost "Read the book" button. The people diagram leaves the home page. It stays on `/ai-native`.
5. **04 From the hosts**, white: the heading is "What rooms say afterward." The Volcano quote is featured beside the fireside photo (`lv-fireside-{480,800,1200}.jpg`), with the other three quotes below. The featured quote moves here from the stages section.
6. **ClosingBand** (`CtaBand.astro`), coral: same words, an ink button, and the underline pen on "redesign".

Photo credits use the format "Event, Place, Year. Photo: Organizer." Never describe who else is in a frame or what their role was.

### 5. Inner pages: Speaking, About, Contact

- PageHeader on black. The label is the page's current eyebrow and the h1 is its current h1: Display (capitals) if 6 words or fewer, Statement (sentence case) if more.
- Then sections alternating white and grey, numbered when there are three or more, and the ClosingBand at the end.
- **Contact** follows `design/reference/contact.html`: `.ld-form`, no ClosingBand. Keep every field, the Web3Forms wiring, the honeypot, validation and the status messages exactly as they work today. Error text uses `--ld-coral-text`. Don't send a live submission to test it.

### 6. The book (`/ai-native` and the chapter pages)

`src/pages/ai-native/index.astro`, `src/pages/[...slug].astro` and `src/styles/topic.css` must end up looking like `design/reference/chapter.html`:

- PageHeader on black with the book or chapter title and the version line.
- The Reading column on white: 19px/1.65 text, 66ch measure, and the TOC rail at ≥1200px (keep the existing mobile TOC).
- h2 with the 3px rule. The key-points box. Blockquotes with the coral rule. `mark` with the coral underline. Drawings inside the column with `mix-blend-mode: multiply`. Sources in small type.
- Keep ShareSelection, the cross-references, the pager and the "soon" states. Restyle them, don't remove them.
- Italics are allowed in the book only.

You may restyle `topic.css` with the new tokens instead of rewriting the markup. The result is what counts.

### 7. Everything else

- `src/pages/espaciotec/metricas.astro` (unlisted, in Spanish) gets the same tokens and type, and no ClosingBand.
- `book.astro` and `writing.astro` are redirects. Leave them.

### 8. The repo README

- Replace the "Solo shots only" rule with the Photography rule in `design/README.md`. The rule: solo shots, or frames where Lorenzo is clearly on a large stage. Fireside and panel frames are fine when they show the stage and the scale of the room (Lorenzo's call, 3 December 2026).
- Update the hero photo line (now `lv-stage-wide`, cut from `_DSC6960`).
- Add one line pointing to `design/README.md` as the design source.

## Rules you must not break

- **Words.** Don't add, cut or rewrite copy beyond the moves in step 4. If a layout seems to need new words, leave it as it is and list it in your report.
- **"Managing Director"**, never "GP".
- **Branch.** Work only on `cursor/restructure-thesis-site-799e`. Don't touch `main`, `.github/workflows/` or `public/CNAME`. Don't merge anything into main.
- **Coral.** Never put `#ff5a47` as text on white or grey (use `#c8321f`). Text on coral is `#160604`. No white text on coral.
- **Capitals.** Only for headlines of six words or fewer. Seven or more words use the Statement style, in sentence case.
- **The pen.** At most one mark per screen, and a ringed word always starts its own line.
- **Never:** a ticker, stat counters, shadows, rounded cards, coloured left borders, gradients (except the hero scrim), cream, terracotta or a serif.
- **Motion.** Only the pen drawing itself, the 22s hero drift, the button lift and the arrow nudge. All of it is off under `prefers-reduced-motion`.

## Checks before you hand back

1. `npm ci && npm run build` passes. So does `PREVIEW_BASE=/preview npm run build && node scripts/preview-base.mjs`.
2. `grep -rniE "fraunces|manrope|syne|instrument|c45c26|a8461a|8c3e16|faf8f3|f1ece3|fffdf8|1a1916|fonts.googleapis" src` returns nothing.
3. In a browser, the hero h1 computes `font-stretch: 72%` and the letters are visibly condensed.
4. No horizontal scroll on any page at 360, 390, 768, 1024, 1440 and 1920 px.
5. Hero: at 1440 and 1920, no letter of the headline overlaps Lorenzo. On phones the type sits under the photo, not over his face.
6. Every text and ground pair meets WCAG AA. The table is in `design/README.md`, under Colour.
7. Keyboard: visible focus on every link, button and field. The mobile nav opens and closes, and the skip link works.
8. With reduced motion on, the pens are already drawn and the hero doesn't move.

## Hand back

- Commit in small, named steps and push to `cursor/restructure-thesis-site-799e`.
- /preview only rebuilds when the "Deploy to GitHub Pages" workflow runs on `main` (Actions → Deploy to GitHub Pages → Run workflow → branch `main`). That rebuilds the root from main unchanged and /preview from this branch. If you can't run it, tell Lorenzo it's ready and he'll run it.
- Send Lorenzo:
  - the link `https://lorenzodeleo.com/preview/`
  - screenshots of every page at 390 and 1440 px
  - a list of every place you departed from `design/` or the reference pages, with the reason
  - any words you think need changing, as a list. Don't make those changes.

## Not in this pass

Copy of any kind: the call-to-action hierarchy, numbers and claims on the page, wording. Lorenzo does that in a separate content pass after he reviews the design.
