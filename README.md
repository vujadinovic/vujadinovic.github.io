# vujadinovic.github.io

Personal site: a list of writings on the home page and an "about" page. Built with Astro and published on GitHub Pages at https://vujadinovic.github.io.

All text lives in `src/content/`. To change text or add a post, you edit one Markdown or YAML file, never a component.

| what | where |
|---|---|
| name, email, links, `show_talks` | `src/content/site.yaml` |
| "about" page (`/about/`) | `src/content/about.md` |
| home page description (`subtitle`) and the message shown when there are no posts (`empty`) | `src/content/pages/blog.md` |
| projects and research | `src/content/projects/*.md` |
| posts | `src/content/blog/*.md` |
| illustrations | `src/assets/illustrations/*.svg` |
| CV and photo | `public/cv.pdf`, `src/assets/stefan.jpg` |

## Running the dev server

You need Node 22.23.4 or newer (on Fedora: `sudo dnf install nodejs24 nodejs24-npm`).

```bash
npm install        # first time only, and after dependency changes
npm run dev        # the site is at http://localhost:4321
npx astro dev stop # stops the dev server
```

The dev server also shows posts with `draft: true`. The production site does not.

To see exactly what goes online:

```bash
npm run build      # must finish without errors or warnings
npm run preview
```

## New post

Create `src/content/blog/<slug>.md`. The file name becomes the address: `/blog/<slug>/`.

```markdown
---
title: Post title
description: One sentence for the writings list, RSS and search.
lead: One or two sentences that open the post.
category: statistics
tags: [bayes, PyMC]
date: 2027-01-15
draft: true
featured: false
cover: ab-densities.svg
code: https://github.com/vujadinovic/repo
---

## First heading

Post text.
```

- `cover` is optional. It is a file name from `src/assets/illustrations/`. The latest post shows it on the home page, with the caption "VIEW A · …".
- `description` is the short text under the latest post's title, in RSS and in search. `lead` is the first paragraph of the post.
- `code` is optional. If set, a link to the code appears under the metadata.
- `featured` is no longer used in the design. The top of the home page always shows the latest post.
- `##` headings are numbered automatically ("1 THE PROBLEM").
- Math: `$x$` inline, and `$$ ... $$` on its own line (display equations are numbered automatically).
- Footnotes: `text[^1]` in the text and `[^1]: explanation` at the end of the file. A "Notes" section appears at the end of the post.
- Extra fields, all optional:

  ```yaml
  topic: statistics          # falls back to category
  reading_time: 12           # in minutes; computed from the text if missing
  cover_caption: E[N] = t · exp(xβ)   # caption under the cover image
  revision: B                # if missing: the last one from revisions, otherwise A
  revisions:                 # revision table at the end of the post; none without this
    - rev: A
      description: First issue
      date: 2026-11-01
  ```
- Code with a file name in the header:

  ````markdown
  ```python title="deepar/train.py"
  print("hello")
  ```
  ````

- Image with a caption: `![image description](name.svg "fig. 1: caption under the image")`. If `name.svg` is in `src/assets/illustrations/`, the image is inlined in the text inside a thin frame.

## Publishing a draft

1. In the post, change `draft: true` to `draft: false` and check `date`.
2. Check locally: `npm run build`.
3. Push the change:

   ```bash
   git add src/content/blog/<slug>.md
   git commit -m "Publish <title>"
   git push
   ```

GitHub Actions publishes the site within a few minutes. The post then appears on the home page, in RSS and in the sitemap.

## New project

The "projects & research" page is currently not part of the site: the file is `src/pages/projects/_index.astro`, and Astro skips files whose names start with `_`. The content in `src/content/projects/` is kept. To bring the page back, rename the file to `index.astro`, but it will also need a new design.

Create `src/content/projects/<name>.md`:

```markdown
---
title: Project name
group: projects
order: 4
cover: extra-qq-plot.svg
hidden: false
metadata:
  type: personal project
  date: "2027"
  status: in progress
  stack: [Python, PyTorch]
links:
  - label: vujadinovic/repo
    url: https://github.com/vujadinovic/repo
---

Short project description.
```

- `group` is `research` or `projects`. The page lists "research" first, then "projects".
- `order` sets the order within a group (lower numbers first).
- `metadata` takes any keys, in the order they are written. A list (`[a, b]`) becomes tags. `status: finished` gets a filled circle, any other status an empty one.
- `links` are shown as links. If they all point to GitHub, the row is called `code:`, otherwise `links:`.
- `hidden: true` removes the project from the site while keeping the file.
- Put dates in quotes (`"2027"`) so YAML does not turn them into numbers.

## Showing the "talks" section

Set `show_talks: true` in `src/content/site.yaml`. Then:

- the "about" page shows "/ talks and writing" with the items from `talks` in `about.md`;
- the "projects" page shows items with `talk: true`, but only if they do not have `hidden: true`.

## New cover illustration

Ask Claude Code, for example:

> Make a new cover illustration for the post "Bayesian A/B testing": two overlapping beta posterior distributions, with the difference highlighted. Follow the illustration rules in CLAUDE.md and the existing files in src/assets/illustrations/. Save it as src/assets/illustrations/bayes-ab-posteriors.svg and set it as the post's cover.

The rules in CLAUDE.md apply to every illustration: transparent background, thin lines in `#EDEDEF`, exactly one highlighted element in `#64A8FF`, and no words in the image. The site recolors these to black and red. Check the illustration in `npm run dev` before publishing.

If you change an illustration that is inlined in a post and the dev server still shows the old one, stop it, clear the cache (`rm -rf .astro node_modules/.astro`) and start it again. On GitHub the site is always built without a cache.

## Placeholders to fill in

- `[LINKEDIN_URL]` in `src/content/site.yaml`. While it is a placeholder, the "Elsewhere" row on "about" shows `[TODO: LinkedIn]`. Once you enter the real URL, a link appears there.
- `[YEAR]` in `src/content/projects/deepar.md` (`metadata.date`).
- `[ABSTRACT_PDF_URL]` in `src/content/projects/interpretable-ml-review-abstract.md` (the item is currently hidden).
- `[...]` in the posts in `src/content/blog/` (`description`, `lead` and body text).
