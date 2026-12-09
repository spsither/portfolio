# Portfolio

A minimalist Astro portfolio for UI/UX and graphic design work. Projects are written in Markdown.

```sh
npm install
npm run dev      # http://localhost:4321
npm run build    # static site in ./dist
```

## Make it yours

- **Personal details** (name, email, socials, nav): `src/site.ts`
- **Design system** (colour, type scale, spacing, radius, motion): `src/styles/tokens.css`
- **About page content**: `src/pages/about.astro`

## Adding a project

Create a folder in `src/content/projects/<slug>/` with an `index.md` and your images next to it:

```md
---
title: Project name
summary: One-sentence description shown on cards.
date: 2026-01-15
disciplines: [UI/UX]          # UI/UX, Branding, Graphic Design, Design Systems, Motion, Illustration
client: Client name           # optional
role: Lead Designer           # optional
timeline: 6 weeks             # optional
tools: [Figma]
cover: ./cover.jpg
coverAlt: Describe the cover image
accent: '#3b5bfd'             # tints this project's page
layout: case-study            # case-study | showcase | gallery
featured: true                # show on the home page
draft: false                  # drafts only appear in dev
metrics:                      # big numbers
  - { value: '+40%', label: Conversion }
palette:                      # brand colour swatches
  - { name: Forest, hex: '#0f5c4d' }
gallery:                      # size: full | half | third
  - { src: ./screen-1.png, alt: ..., caption: ..., size: half }
video: /videos/reel.mp4       # file in /public
embed:                        # YouTube, Vimeo, Figma prototype…
  url: https://www.youtube.com/embed/ID
  title: Walkthrough
  ratio: 16 / 9
---

Write the story in Markdown. Images: `![alt](./image.png)`.
```

### Layouts

| Layout       | Best for                         | Order                                         |
| ------------ | -------------------------------- | --------------------------------------------- |
| `case-study` | UX projects with a narrative     | Cover → metrics → story → video → gallery     |
| `showcase`   | Branding, visual identity        | Full-bleed cover → palette → gallery → story  |
| `gallery`    | Posters, illustration, series    | Masonry gallery → short text                  |

### Extra Markdown helpers

- `> quote` then `> — Name` renders as a pull quote
- `<div class="pair">` around two images (blank lines inside) puts them side by side
- `<ol class="steps">` renders process steps as numbered cards
- `<aside class="note">` renders a highlighted callout
- Tables are styled (useful for design tokens)
