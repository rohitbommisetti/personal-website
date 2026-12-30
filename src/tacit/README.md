# Rohit at Tacit

One document, two interfaces, at `bommisetti.org/tacit`. **Read** is a personal publication. **Explore** is a map of the same content. It lives inside the main site's repository and deploys with it, but shares no styles or components, and its code only loads under `/tacit`.

## Running it

```bash
npm install
npm start          # http://localhost:3000/tacit
npm test
npm run build      # also prerenders /tacit
npm run preview    # serves the production build at http://localhost:4173/tacit
```

## Editing

Everything you would want to change is in `content/`. The components contain interface labels, but no biography or essay copy.

| To change | Edit |
| --- | --- |
| Introduction, closing letter, colophon, email, LinkedIn, résumé | `content/site.js` |
| "A little about me", dates, photographs | `content/background.js` |
| Work stories | `content/projects.js` |
| The essay | `content/essays/unwritten.js` |
| The fictional tools and tests in the legal evals figure | `content/reviews.js` |
| What's on the map, and which paragraphs each word opens | `content/concepts.js` |
| The notes between two words | `content/connections.js` |
| Where words sit in each arrangement | `content/layouts.js` |
| Colours, fonts, measure | the top of `tacit.css` (`.day` is the page, `.night` is the dark side the map is drawn on) |

Copy uses a small notation, documented at the top of `content/site.js`: `{#name}` names a paragraph, `[[mindmaze]]` marks a word that is also on the map, `[^key]` adds a margin note, `[words](comment:companies)` opens a comment from `content/comments.js`, and `??` marks a paragraph as a guess.

The map has no copy of its own. A concept points at paragraphs, such as `essay:things-we-never-write-down#records`, so editing an essay edits the map. If you rename or delete something that is pointed at, `npm test` will say which reference broke.

### Photographs

The portrait is `intro.portrait` in `content/site.js`. For the others, put the file in `public/tacit/` and add an entry to `photographs` in `content/background.js`, or to an essay's own `photographs`. About 900px wide is plenty.

`images/fern.png` is the picture on the title page: a curled fern in dots, spaced to fall on the paper's own dot grid. It's used as a mask, so only its shape matters and the page's ink colours it in either mode. `public/tacit/card.png` is the same picture in the dark colours, for link previews.

Yellow highlighter (`--marker`) means one thing: this word is also on the map. Keep it for that. Green (`--reader`) is the reader's own. Bone (`--bone`) and the slate in the tab icon are from Tacit's own palette. The icon is the title page's fern, drawn solid so that it reads at 16 pixels.

The site has a light and a dark mode (`lib/theme.js`). It follows the reader's device until they press the half-inked disc in the header. Dark mode uses the map's night colours everywhere, so take colours from the names at the top of `tacit.css` rather than writing them out.

### Illustrations

Drawings are in `components/illustrations.js`: strokes on a 120 × 88 grid, no fills. Add one under a new name, then use that name as an essay's `illustration`.

### A new essay

Copy a file in `content/essays/`, change its `slug`, and add it to `index.js`. The URL, homepage entry, reading time and prerendered page follow. `concept` says where on the map the essay belongs.

## How the two modes stay in step

- `lib/library.js` joins the content into addressable passages, and knows which concept each belongs to.
- `lib/transition.js` gives each visible word and its place on the map the same `view-transition-name`, so the browser carries one to the other. Browsers without View Transitions, and readers who prefer reduced motion, get an immediate switch.
- `TacitApp.js` remembers where you left Read. Come back without picking anything new and you return to the same line; otherwise you arrive at the passage you picked last.
- `lib/pull.js` is the slower way across: a word dragged off the page fades the text, then raises a preview of the map under it (the same `Explore` component, with `preview`).
- `explore/useLine.js` lets a reader draw from one word to another; `explore/Slip.js` writes the note beside the line where there's room. Both gestures use `lib/drag.js`, which leaves clicks, and up-and-down swipes on a page, alone.
- `components/Highlighter.js` and `lib/marks.js` are the reader's highlighter. Marks are saved by paragraph name and wording, so renaming a paragraph or editing the marked words drops them. It needs the CSS Custom Highlight API; older browsers aren't offered it.
- `lib/graph.js` answers pairs that have no note of their own with the shortest route through pairs that do.

## Deploying

Nothing extra is needed. Vercel builds `main`, and `scripts/prerender-tacit.js` writes `/tacit`, `/tacit/explore` and each essay as HTML.

These pages are **unlisted**: marked `noindex` in the page and in the headers `vercel.json` sends for everything under `/tacit` (images too), left out of the sitemap, and not linked from the main site. Don't add `/tacit` to `robots.txt`: a crawler that can't open a page never sees that it says `noindex`. If you want them found, change `LISTED` in `scripts/prerender-tacit.js` and remove those headers.

The site has no backend, analytics or cookies. It uses local storage for your place in an essay, the words you've visited, what you've highlighted, and light or dark if you've chosen.
