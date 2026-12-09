# Portfolio

A minimal, document-style Astro portfolio for UX research and product design case studies. Case studies are Markdown files.

```sh
npm install
npm run dev      # http://localhost:4321
npm run build    # static site in ./dist
```

> Restart the dev server after changing `src/content.config.ts`. Editing case studies doesn't need a restart.

## Make it yours

- **Personal details** (name, bio, focus areas, links): `src/site.ts`
- **Design tokens** (greys, the single accent colour, type scale, spacing): `src/styles/tokens.css`
- **About page** (approach, experience, toolkit): `src/pages/about.astro`

## Adding a case study

Create `src/content/projects/<slug>/index.md` and put images next to it.

```md
---
title: Usability study of a developer CLI
summary: One sentence shown in lists.
date: 2026-01-15
tags: [UX research, Developer tools]     # used for filtering on /work
methods: [Interviews, Tree testing]       # shown in metadata, counted on the home page
role: Product designer
team: 1 designer, 3 engineers             # optional
timeline: 6 weeks                         # optional
tools: [Figma, Dovetail]
links:                                    # optional: repo, report, Figma…
  - { label: Research plan, href: https://… }
cover: ./cover.png
coverAlt: Describe the image
coverCaption: Optional caption (defaults to coverAlt)
layout: case-study                        # case-study | report | artifacts
featured: true                            # show on home page
draft: false                              # drafts only appear in dev
tldr:                                     # "Summary" box (called "Abstract" in report layout)
  - Key finding one
metrics:                                  # rendered as an outcomes table
  - { label: Task success, value: 44% → 77%, note: Tree test, n = 64 }
gallery:                                  # numbered figures; size: full | half
  - { src: ./affinity.png, alt: …, caption: …, size: half }
video: /videos/walkthrough.mp4            # file in /public
embed:                                    # YouTube, Vimeo, Figma prototype…
  url: https://www.figma.com/embed?embed_host=share&url=…
  title: Prototype
  ratio: 16 / 10
---
```

### Layouts

| Layout       | Use for                                    | Notes                                                  |
| ------------ | ------------------------------------------ | ------------------------------------------------------ |
| `case-study` | Product work with a narrative              | Cover → summary → outcomes → write-up → figures        |
| `report`     | Research studies                           | Same, with numbered sections (1, 1.1 …) and "Abstract" |
| `artifacts`  | Research where the artifacts tell the story | Artifact grid first, short write-up after              |

Every page gets a sticky "On this page" sidebar built from your `##` and `###` headings.

### Markdown conventions

- **Figures:** put an italic caption on the line directly under an image. It renders as `Fig. N  Caption`, numbered automatically.
  ```md
  ![Alt text](./chart.png)
  *Task success by task. T4 failed most often.*
  ```
- **Side-by-side figures:** wrap two images in `<div class="pair">` (blank lines inside), then an italic caption line after `</div>`.
- **Participant quotes:** `> quote`, then `>`, then `> P7, role` for the attribution line.
- **Process steps:** `<ol class="steps"><li><span>…</span></li></ol>`
- **Callout / limitations:** `<aside class="note">…</aside>`
- **Tables and code blocks** are styled. Code uses a near-monochrome theme.

The sample figures are theme-aware SVGs (they follow light/dark mode) with made-up data marked "SAMPLE DATA". Replace them with your own images.
