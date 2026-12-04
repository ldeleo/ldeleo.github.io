# lorenzodeleo.com

Lorenzo de Leo's site. He speaks and writes about AI-native companies, and he is building ENYA Ventures, an emerging pre-seed fund focused on AI-native founders in Spanish-speaking Latin America. Speaking is the bookable action. This is not a services site.

## Stack

Astro 5, TypeScript strict, Tailwind 4. Static output, deployed to GitHub Pages from `main` only. Preview work stays on a branch.

## Development

```
npm install
npm run dev      # http://localhost:4321
npm run build
npm run preview
```

## Structure

The home page is the site, in this order: hero, who he is, the thesis, three talks, a praise wall, stages, a reel slot, the essays, and a booking form.

| URL | What it is |
|---|---|
| `/` | The full argument |
| `/speaking` | Talks, praise, stages, reel, booking |
| `/writing` | The essays, framed as ideas behind the talks |
| `/about` | Short bio. "A decade" at Rokk3r in prose |
| `/contact` | The same booking form |
| `/espaciotec/metricas` | EspacioTec metrics catalogue, in Spanish. Unlisted |
| `/links.html` | ENYA link page for a QR code. Unlisted |

Copy for talks, beliefs, stages, and essays lives in `src/data/content.ts`. Praise-wall placeholders live only in `src/data/praise.ts`.

## Photos

Solo shots, or frames where Lorenzo is clearly on a large stage. Fireside and panel frames are fine when they show the stage and the scale of the room (Lorenzo's call, 3 December 2026). The hero is `public/images/room/lv-stage-wide-*.jpg`, cut from `_DSC6960`.

The design source is `design/README.md`.

- `public/images/volcano-2026-hero.jpg` — DSC08050, an earlier hero
- `public/images/volcano-2026-gesture.jpg` — DSC08051, the reel still
- `public/images/volcano-2026-alt.jpg` — DSC08049, an alternate from the same set, not placed on a page

`d3.jpg` and `agora.jpg` were removed because another person is in the frame. `hero.jpg`, `stage.jpg`, `workshop.jpg`, and `portrait.jpg` remain in the repo. The first three are not used on the new pages. `workshop.jpg` shows a seated audience, not a second speaker.

## Notes

- Booking form: Web3Forms. It delivers to brutalpip@gmail.com. speaking@lorenzodeleo.com forwards through ImprovMX, and it stays off the site until an outside test arrives. No fees, no packages.
- "Managing Director", never "GP".
- Deploy workflow and `public/CNAME` are production. Don't change them from a preview branch.
