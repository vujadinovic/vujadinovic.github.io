# Stefan Vujadinović — personal site

Personal site and blog of a mathematician (statistics and probability) moving into ML engineering and applied science. Two sections: writings (the home page) and about. Static site, deployed to GitHub Pages at https://vujadinovic.github.io.

## Stack

- Astro (static output), content collections with zod schemas.
- Plain CSS. All design tokens live in `src/styles/tokens.css` as CSS custom properties. No Tailwind, no CSS framework, no UI library.
- Markdown and MDX for content. Math with remark-math + rehype-katex. GFM footnotes. Code highlighting with Shiki and a custom light theme (`src/lib/shiki-theme.mjs`).
- `@astrojs/rss` for the feed, `@astrojs/sitemap` for the sitemap.
- No client-side JavaScript.

## Where things live

- `src/content/site.yaml`: name, email, links, `show_talks` flag.
- `src/content/about.md`: everything on the about page (`/about/`).
- `src/content/pages/blog.md`: home page description and the empty-state text.
- `src/content/blog/*.md(x)`: one file per post, served at `/blog/<slug>/`. `draft: true` posts appear in `npm run dev` but never in the production build or the RSS feed. `/blog/` redirects to `/`.
- `src/content/projects/*.md` and `src/pages/projects/_index.astro`: the projects & research page is parked. The underscore keeps Astro from building it; it is not in the nav.
- `src/assets/illustrations/*.svg`: cover illustrations, referenced by file name in frontmatter `cover`.
- `public/cv.pdf`, `src/assets/stefan.jpg`: CV and portrait.
- `design.png` (git-ignored, not published): the approved design, three pages side by side (writings, post, about). When in doubt about how something should look, match it. `design-reference/*.html` is the old dark theme and no longer applies.

## Design rules

The look is a light "technical drawing sheet": a white sheet on a warm gray page, ink frames, a title block in the corner, condensed uppercase labels, serif text.

### Color tokens

| token | value | use |
|---|---|---|
| `--page` | `#ECEBE6` | page background around the sheet |
| `--sheet` | `#FFFFFF` | the sheet, button and panel backgrounds |
| `--ink` | `#111111` | text, frames, table rules, active nav background |
| `--muted` | `#555555` | small labels, metadata, captions |
| `--body` | `#2B2B2B` | excerpts and article body text |
| `--line` | `#8C8C8C` | thin lines: sheet border, zone strips, figure frames |
| `--grid` | `#E2E2E2` | light grid lines, inline code border |
| `--accent` | `#B91C1C` | only: the "LATEST" and "GENERAL ARRANGEMENT" labels, footnote markers, the revision letter, link hover |
| `--code-bg` | `#F7F6F3` | code blocks and inline code |

No rounded corners (footnote circles are the one exception), no shadows, no gradients, no emoji. Light mode only.

### Type

- Barlow Condensed (400, 500, 600): nav, buttons, section headings, table headers, captions. Always uppercase with letter-spacing .08–.14em.
- Source Serif 4 (400, 600, italic 400, optical size): titles and body text.
- IBM Plex Mono (400, 500): metadata, small labels, dates, numbers, code.

### Page frame

- `.page` padding 28px 20px 48px; `.sheet` max-width 1360px, 1px `--line` border, 14px side padding.
- `ZoneStrip` (14px, cells 1–6, aria-hidden) above and below the `.frame` (2px ink border).
- Header: grid `1fr auto 1fr`, 2px ink bottom border. Left: "SV" monogram in a 44px box. Center: ABOUT and WRITINGS, 60px tall, active link black with white text and `aria-current`.
- Footer: title block at the bottom right, max 560px: "SV — PAGE NAME", then three cells (ENTRIES / FORMAT / LANGUAGE, SOURCE, SHEET 1 / 1). No city or location in the frame.
- Content column: max-width 720px, padding 72px 24px 64px (56px top on posts).

### Components

- Buttons (`.btn`): 1.5px ink border, Barlow Condensed 18px, min-height 44px. `.is-filled` is black with white text.
- Ruled tables (`.ruled-table`): 1px ink borders on every cell. Wide tables go inside `.table-scroll`.
- Posts: numbered H2s via CSS counter, display math between 1px ink rules with a mono equation number, footnote markers as 22px red circles and a NOTES list at the end, optional revision table, previous-post link and an ALL WRITINGS button.
- No post numbering of any kind (no drawing numbers).

### Illustrations

Every post has an optional SVG cover that draws the actual mathematical object of its topic. Source files keep the original convention, and CSS (`.drawing-media`) recolors them for the sheet: `#EDEDEF` and `#DDE5F0` become ink, `#131416` becomes white, `#64A8FF` becomes red. When asked for a new one, follow the existing files in `src/assets/illustrations/`:

- transparent background; viewBox around 480×260
- strokes `#EDEDEF` at 0.15–0.7 opacity, 1–1.5px wide
- exactly one highlighted element in `#64A8FF`
- optional math labels in italic serif, fill `#DDE5F0` at about 0.5 opacity
- no titles, no words, no gradients, no shadows

### Behavior

- RSS is linked only from the writings index ("RSS ↗" next to ALL WRITINGS). The feed autodiscovery `<link>` is in every page head.
- No motion and no hover transitions.

## Working rules

- Do not add comments to code.
- Every page must work from 360px to 1920px wide. Check with Playwright at 390, 768 and 1440 px before saying a change is done.
- Keep text contrast at WCAG AA or better, touch targets at least 44px, visible keyboard focus everywhere.
- Run `npm run build` after changes; it must finish without errors or warnings.
- Never push to GitHub without asking first.
