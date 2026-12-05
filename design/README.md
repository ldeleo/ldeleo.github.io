# Lorenzo de Leo

The design system for lorenzodeleo.com. Version 1.0, locked by Lorenzo on 3 December 2026.

It was chosen from four directions built on the site's real content. Lorenzo's gut picked A (it opens on a big stage photo and felt the most classy) and his logic picked C (bold, clear, organized). The locked system, D, is the two together: **a conference stage, organized like an editorial page.** Grok Bot audited D the same day, and four of his fixes are part of v1.0 (reframed hero photo, a darker coral for text, no ticker, a limit on capitals).

Where it lives: as a browsable page with live previews of every component (the Design System artifact), and as files in the site repository under `design/`:

- `design/README.md`: this brand book, the rules.
- `design/tokens.css`: every value as a CSS custom property (`--ld-*`).
- `design/components.css`: the component styles (`ld-*` classes). The live previews use the same file.
- `design/reference/`: three pages built with this system on the site's real words. `index.html` is the home page, `chapter.html` a book chapter, and `contact.html` the contact form. All three are tested at 360, 390 and 1440 px, and the home page also at 1024, 1280 and 1920. When this README and a reference page disagree, the README is the rule and the page shows the intent; report the conflict.

Words are not part of this system. Every sentence on the site comes from the site's content files, and this system never adds, cuts or rewrites copy.

## Principles

1. **Open on the stage.** Every page starts on a dark ground: the home page on a full-bleed photo of a real stage, every other page on a black header. The header is always white type on dark.
2. **One accent.** Coral is the only colour. Everything else is black, white and one grey. Coral is used sparingly, and that's what keeps it classy.
3. **Order is drawn with lines and numbers.** Sections are numbered (01, 02, 03) and introduced by a label with a rule. Cards, quotes and claims start with a heavy rule on top instead of a box around them.
4. **Breaks are made with ground.** Sections change from white to grey to black, so a reader always knows where one part ends. The breaks come from tone, never from a rainbow.
5. **Type does the shouting.** Short lines get condensed capitals at poster size. Long lines stay in sentence case. Colour never does the work that size and weight should do.
6. **One hand-drawn mark per screen.** A coral pen circles or underlines the one word that carries the idea. It's the signature, so it stays rare.

## Colour

Four grounds and one accent.

| Token | Hex | Use |
|---|---|---|
| `--ld-ink` | `#0b0b0c` | Text on light grounds. The black ground. |
| `--ld-white` | `#ffffff` | The main ground. Text on black. |
| `--ld-grey` | `#efefed` | The quiet ground, for alternating sections. |
| `--ld-muted` | `#6a6a6a` | Secondary text on white or grey: meta lines, places, credits. |
| `--ld-muted-dark` | `#a3a3a3` | Secondary text on black: footer, captions. |
| `--ld-soft-dark` | `#d6d6d6` | Body copy on black. |
| `--ld-line` | `#dedede` | Hairline rows on light grounds. |
| `--ld-line-dark` | `#2a2a2d` | Hairline rows on black. |
| `--ld-coral` | `#ff5a47` | Fills (buttons, tags, the closing band), rules on black, the pen. Text only on black. |
| `--ld-coral-text` | `#c8321f` | Any coral text or arrow on white or grey: section numbers, card numbers, quote marks. |
| `--ld-on-coral` | `#160604` | Text, and the pen, on a coral fill. |

Contrast, measured (WCAG 2.x, normal text needs 4.5:1):

| Pair | Ratio | |
|---|---|---|
| ink on white / on grey | 19.7 / 17.1 | pass |
| muted on white / on grey | 5.4 / 4.7 | pass |
| muted-dark on ink | 7.8 | pass |
| coral on ink | 6.4 | pass |
| coral-text on white / on grey | 5.3 / 4.6 | pass |
| on-coral (or ink) on coral | 6.4 | pass |
| **coral on white / on grey** | **3.1 / 2.7** | **fails: never coral text on light grounds** |
| **white on coral** | **3.1** | **fails: never white text on a coral button** |

Rules:

- Coral fills carry `--ld-on-coral` text. Never white.
- Coral as text: `--ld-coral` on black, `--ld-coral-text` on white or grey. No exceptions for "small decorative" bits. The arrow after a link and the quote marks are text.
- Gradients appear only as dark scrims over photos, to keep type legible. No decorative gradients.
- No second accent, no tints of coral as backgrounds, no cream, no terracotta, no beige. These are the "AI-made" look Lorenzo rejected.

### The ground sequence

Sections alternate grounds so every break is visible. The home page runs:

photo (hero) → white (01 Stages) → grey (02 Speaking) → black (03 The idea) → white (04 From the hosts) → **coral** (closing band) → black (footer)

- Never put two sections with the same ground next to each other. If they'd touch, merge them or alternate.
- Coral as a full ground appears once per page, at most, for the closing ask.
- Black sections hold the ideas (the thesis, the book). White and grey hold the proof and the offer.

## Type

One family: **Archivo**, free (SIL Open Font License), variable in weight (100–900) and width (62–125%). The width axis is essential: the condensed display lines don't exist without it.

Loading it in the Astro site:

```
npm i @fontsource-variable/archivo
@import "@fontsource-variable/archivo/wdth.css";         /* weight AND width */
@import "@fontsource-variable/archivo/wdth-italic.css";  /* italics, for the book */
font-family: "Archivo Variable", system-ui, sans-serif;
```

The package's plain `index.css` has weight only. With it, `font-stretch: 72%` does nothing and every display line renders at normal width without an error. Check a headline's rendered width after setup.

Three roles:

| Role | Setting | When |
|---|---|---|
| **Display** | width 72%, weight 800, UPPERCASE, leading 0.9, tracking −0.005em | Headlines of **six words or fewer**: the hero, section titles, the closing band, page titles. Dates in the stage list. Section and card numbers. |
| **Statement** | width 84%, weight 800, sentence case, leading 0.98, tracking −0.03em | Headlines of **seven words or more**. They still read like posters, but in sentence case. |
| **Text** | width 100%, weights 400–750 | Everything people read: ledes, body, cards, quotes, claims, forms, the book. |

The scale (desktop size; each one shrinks with the viewport as shown):

| Style | Size | Weight / leading | Role |
|---|---|---|---|
| hero | `clamp(54px, 8.4vw, 134px)` | 800 / 0.9 | Display |
| display | `clamp(46px, 6.4vw, 100px)` | 800 / 0.9 | Display |
| statement | `clamp(40px, 5.6vw, 88px)` (the idea headline on black: `clamp(46px, 6.6vw, 108px)`) | 800 / 0.98 | Statement |
| quote | `clamp(30px, 3.4vw, 54px)` | 700 / 1.08, tracking −0.03em | Text |
| kicker | `clamp(20px, 2.2vw, 30px)` | 400 / 1.3 | Text |
| title (h3) | `clamp(23px, 2vw, 29px)` | 750 / 1.06, tracking −0.025em | Text |
| claim | `clamp(20px, 1.7vw, 25px)` | 550 / 1.3 | Text |
| lede | `clamp(18px, 1.4vw, 21px)` | 400 / 1.5 | Text |
| reading (book) | 19px | 400 / 1.65 | Text |
| body | 17px | 400 / 1.55 | Text |
| label | 15px | 700 | Text |
| small, meta | 14px | 600 | Text |

Rules:

- **The six-word limit.** Count the words of a headline. Six or fewer: Display. Seven or more: Statement. Never set a lede, a quote, body copy or a button in capitals.
- Never fake capitals by typing them. Write the words in sentence case and let CSS uppercase them, so screen readers and copy-paste get normal text.
- Italics only in the book, for emphasis and titles.
- Numbers in the Display setting (condensed 800) everywhere they're labels: 01, 02, Feb 2027.
- Reading measure: 66 characters at most for running text; 46 for the hero lede.

## Layout

| Token | Value | Use |
|---|---|---|
| `--ld-max` | 1360px | Content width. |
| `--ld-gutter` | `clamp(18px, 4vw, 56px)` | Side padding. |
| `--ld-section` | `clamp(80px, 10vw, 140px)` | Top and bottom padding of every section. |
| `--ld-measure` | 66ch | The reading column. |

- **Section anatomy:** label, then headline, then content. The label is the section number in coral plus its name, followed by a 2px rule running to the right edge.
- Number the sections of the home page and of long pages (01, 02 …). Short pages (contact) don't need numbers; they keep the label and rule.
- **Grids:** three equal columns for cards, quotes and claims, with a gap of `clamp(24px, 3vw, 40px)`. They become one column below 1000px.
- **Breakpoints:** 1000px (grids to one column, nav collapses), 700px (the hero stacks: photo on top, type below), 600px (compact header).
- Spacing steps: 8, 12, 16, 24, 32, 40, 56, 88px. Use these, don't invent new ones.

## Lines and shape

- `--ld-rule-heavy` 3px: the top of a card, a quote, a claim or a session. Ink on light, coral for claims on black.
- `--ld-rule-label` 2px: the rule after a section label, in the text colour.
- `--ld-rule-hair` 1px: rows in a list (the stage list), `--ld-line` or `--ld-line-dark`.
- Pills (`--ld-radius-pill`) for buttons and tags only. Everything else is square: photos, cards, sections, form fields.
- No shadows, no boxes with borders around content, no rounded cards, no coloured left borders.

## The pen

A hand-drawn coral line, drawn as an inline SVG on the word it marks.

- Two forms: **ring** (an open oval around a word, for the hero) and **underline** (two quick strokes, for a statement or the closing band).
- **Once per screen**, on the one word that carries the idea ("redesign", "judgment"). Never on names, logos, prices, buttons or more than one word on a screen.
- The ringed word starts its own line. In condensed capitals the word space is too narrow for the oval, which would cut through the letter before it.
- Coral on dark and light grounds; `--ld-on-coral` on the coral band.
- It draws itself once, in 1.1s, when the word is 60% visible. With reduced motion on, it's simply there.
- It's part of the word's element (`position: relative` on the word, the SVG absolutely placed inside it), so it moves with the word when lines reflow. Never position it against the page.

## Photography

- **Real stages only.** No stock, no illustrations standing in for events, no AI-generated people or rooms.
- **Who's in the frame:** solo shots, or shots where Lorenzo is clearly on a large stage. A fireside or panel frame is fine when it shows the stage and the scale of the room (his call, 3 December 2026, replacing the earlier "solo shots only"). Captions never say what the other person's role was.
- **The hero** is full-bleed, and Lorenzo stands right of the type. The type column ends at about 54% of the screen width, so he must stand in the right 40%. The current frame, `stage-wide.jpg`, is cut from the original keynote frame `_DSC6960` (3936 px) so that he stands at about 71% across. Phones get their own vertical crop (`stage-tall.jpg`) with the photo above the type.
- Legibility comes from a dark scrim (a left-to-right and a bottom gradient), never from a coloured overlay or tint.
- A photo spans the full width (a band) or sits in a 4:5 frame beside text. Never in a rounded or shadowed card.
- **Book drawings** sit on white or grey with `mix-blend-mode: multiply`, so their paper disappears. Use the versions with whitened backgrounds (`sk-*.webp`).
- Credit line: "Event, Place, Year. Photo: Organizer." in `--ld-muted` (or `--ld-muted-dark` on black), 13–14px.

## Motion

Only four things move:

1. The pen draws itself once.
2. The hero photo settles from 112% to 100% over 22 seconds.
3. Buttons lift 2px on hover.
4. A link's arrow nudges 4px right on hover.

Nothing else moves. No tickers, marquees, carousels, parallax, scroll-jacking or count-up numbers. Under `prefers-reduced-motion`, none of the four run.

## Components

Each has a live preview and its own guidelines in this system (the Components view), and is used in `reference/index.html`:

| Component | What it is |
|---|---|
| Headline | Display and Statement, and the six-word limit. |
| SectionLabel | The number, the name and the rule that start a section. |
| Button | Coral, ink, ghost (on dark) and outline (on light), plus the text link with an arrow. |
| PenMark | The ring and the underline. |
| Hero | The full-bleed stage opening of the home page. |
| PageHeader | The black opening of every other page. |
| StageList | Dated rows of stages, with an Upcoming tag. |
| SessionCard | A talk: number, drawing, format, title, one line, link. |
| Claims | Three numbered claims under coral rules, on black. |
| Quote | The featured quote and the three smaller ones. |
| ClosingBand | The one coral section: a short headline and the ask. |
| Reading | Book chapters: the reading column, headings, drawings, captions. |
| FormField | Labels, inputs and the send button on the contact page. |

The site header (white wordmark in Display at 22px, nav, coral button) sits over the opening dark ground of every page. The footer is black with the wordmark and plain text links.

## Page templates

- **Home:** Hero, then numbered sections on alternating grounds (see the ground sequence), then the ClosingBand, then the footer. The reference page is the template.
- **Inner pages (Speaking, About, Writing, Contact):** PageHeader on black, then sections alternating white and grey, numbered when there are three or more, then the ClosingBand where the page asks for something (not on Contact, which is the ask), then the footer.
- **The book (index and chapters):** PageHeader on black with the chapter's title (Display or Statement by the six-word limit) and its version line. Then the Reading column on white, drawings inside the column, sources at the end in small type. No ClosingBand inside a chapter. The next chapter link sits at the end, on grey.
- **Unlisted pages** (the EspacioTec metrics page, the QR links page) use the same tokens and type, with no ClosingBand.

## Accessibility

- Text meets 4.5:1 (3:1 only at 24px and above, and bold 19px and above). Use the contrast table; don't eyeball it.
- Focus: a 3px outline in the current text colour, offset 3px, on every interactive element.
- Display capitals come from CSS `text-transform`, never typed.
- Every photo has alt text that says what's in it, without guessing who other people are. Drawings next to text that already says the same thing get `alt=""`.
- Nothing moves without a reduced-motion fallback (see Motion).
- Tap targets at least 44px tall on phones. Buttons are 50px (42px in the header).

## What this system is not

These were tried and rejected on purpose. Don't reintroduce them:

- Cream or paper grounds, terracotta, serif display faces (the "Claude artifact" look).
- Wide or rounded display fonts, and multi-colour palettes (direction B read as casual).
- Blue and yellow highlighter accents (direction C).
- Tickers or marquees (dropped after the audit: they repeated the stage list and moved without a pause control).
- Stat counter rows (not in the site's content; any number on the site must come from the content files and be true on the day it's read).
- Cards with shadows, rounded corners or coloured left borders. Emoji. Gradients as decoration.

## Changelog

- **1.0 (2026-12-03).** Locked from Direction D. After the Grok audit: hero reframed so the type never crosses Lorenzo; `--ld-coral-text` added; ticker removed; capitals limited to headlines of six words or fewer; fireside photos allowed.
