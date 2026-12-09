# Portfolio — Content & Maintenance Guide

A minimal, document-style portfolio for UX research and product design case studies, built with [Astro](https://docs.astro.build).

**You don't need to write code to add or edit case studies.** Each case study is one Markdown file plus its images, in its own folder. This guide covers where everything lives, how to add and update case studies, and how to fix common problems.

---

## Contents

1. [Quick start](#1-quick-start)
2. [Repository structure](#2-repository-structure)
3. [How the site is put together](#3-how-the-site-is-put-together)
4. [Editing personal details](#4-editing-personal-details)
5. [Adding a new case study (step by step)](#5-adding-a-new-case-study-step-by-step)
6. [Frontmatter reference](#6-frontmatter-reference)
7. [Writing the case study body](#7-writing-the-case-study-body)
8. [Images, figures and media](#8-images-figures-and-media)
9. [Choosing a layout](#9-choosing-a-layout)
10. [Updating or removing existing case studies](#10-updating-or-removing-existing-case-studies)
11. [Design system & styling](#11-design-system--styling)
12. [Before publishing — checklist](#12-before-publishing--checklist)
13. [Troubleshooting](#13-troubleshooting)
14. [Building & deploying](#14-building--deploying)

---

## 1. Quick start

Requirements: [Node.js](https://nodejs.org) 22 or newer.

```sh
npm install          # first time only — installs dependencies
npm run dev          # start the local preview at http://localhost:4321
npm run build        # produce the final static site in ./dist
npm run preview      # preview the built site locally
```

While `npm run dev` is running, the browser refreshes automatically when you save a file.

> **Restart the dev server** (`Ctrl + C`, then `npm run dev`) if you change `src/content.config.ts` or a case study stops appearing. Normal edits to case studies don't need a restart.

---

## 2. Repository structure

```
portfolio/
├── README.md                    ← this guide
├── package.json                 ← dependencies and npm scripts
├── astro.config.mjs             ← Astro settings (code-block theme)
├── tsconfig.json                ← TypeScript settings (leave as is)
├── public/                      ← files served as-is at the site root
│   ├── favicon.svg              ← browser tab icon
│   └── favicon.ico
└── src/
    ├── site.ts                  ← ★ YOUR NAME, BIO, EMAIL, LINKS
    ├── content.config.ts        ← the rules (schema) for case-study frontmatter
    │
    ├── content/
    │   └── projects/            ← ★ ALL CASE STUDIES LIVE HERE
    │       ├── lumen-banking/
    │       │   ├── index.md     ← the case study text + settings
    │       │   ├── cover.svg    ← images used by this case study
    │       │   └── funnel.svg
    │       ├── atlas-design-system/
    │       ├── forge-cli-onboarding/
    │       ├── tracer-navigation-ia/
    │       └── oncall-diary-study/
    │
    ├── pages/                   ← each file here becomes a URL
    │   ├── index.astro          ← /            home page
    │   ├── about.astro          ← /about       ★ experience, approach, toolkit
    │   └── work/
    │       ├── index.astro      ← /work        filterable index of all case studies
    │       └── [id].astro       ← /work/<folder-name>  template for every case study
    │
    ├── layouts/
    │   └── Layout.astro         ← page shell: <head>, header, footer
    │
    ├── components/              ← reusable building blocks
    │   ├── Header.astro         ← top navigation bar
    │   ├── Footer.astro         ← footer with links and "last updated" date
    │   ├── ProjectRow.astro     ← one row in the home-page case-study list
    │   ├── Toc.astro            ← "On this page" sidebar on case studies
    │   ├── Metrics.astro        ← "Outcomes" table
    │   ├── Gallery.astro        ← grid of numbered figures
    │   └── MediaEmbed.astro     ← video / iframe embed
    │
    ├── lib/
    │   └── projects.ts          ← loads case studies, sorts newest first, hides drafts
    │
    └── styles/
        ├── tokens.css           ← ★ design tokens: colours, type sizes, spacing
        ├── global.css           ← base styles used on every page
        └── prose.css            ← styles for the Markdown body of case studies
```

★ = files a content editor will usually touch. Everything else is site code.

Folders you can ignore (generated automatically, not committed): `node_modules/`, `dist/`, `.astro/`.

---

## 3. How the site is put together

```
src/content/projects/<folder>/index.md
        │  frontmatter (settings between --- lines) is checked against src/content.config.ts
        ▼
src/lib/projects.ts        → collects all case studies, sorts by date (newest first)
        │
        ├─► src/pages/index.astro        Home: case studies with featured: true + "Methods used" list
        ├─► src/pages/work/index.astro   /work: every case study, filterable by tag
        └─► src/pages/work/[id].astro    /work/<folder>: the full case study page
```

Key facts:

- **The folder name is the URL.** `src/content/projects/forge-cli-onboarding/` becomes `/work/forge-cli-onboarding`. Use lowercase words separated by hyphens.
- **Order is by `date`**, newest first, everywhere: on the home page, on /work, and in the "newer / older" links at the bottom of each case study.
- **Filters and counts are automatic.** The tag buttons on /work and the "Methods used" list on the home page are built from the `tags` and `methods` you write in each case study.
- **Mistakes are caught at build time.** If a required field is missing or has the wrong type, the dev server and `npm run build` show an error naming the file and field.

---

## 4. Editing personal details

### `src/site.ts` — name, bio, contact

| Field | Where it appears |
| --- | --- |
| `name` | Home page title, browser tab, footer |
| `handle` | Top-left of the header (e.g. `yourname`) |
| `role` | Line under your name on the home page |
| `location` | Home page facts block |
| `email` | Header "contact" link, home page, footer, about page |
| `description` | Search-engine / link-preview description |
| `bio` | Paragraphs on the home and about pages (one string per paragraph) |
| `now` | "now" line on the home page (current role) |
| `focus` | "focus" line on the home page |
| `links` | GitHub / LinkedIn / etc. on the home page and footer |
| `nav` | Header navigation items |

### `src/pages/about.astro` — about page

At the top of the file, between the `---` lines, edit these three lists:

- `experience` — years, role, organisation, one-line note
- `approach` — your working principles (title + short text)
- `toolkit` — groups of skills shown as tags

You don't need to touch anything below the second `---`.

### Favicon

Replace `public/favicon.svg` (and optionally `public/favicon.ico`) with your own icon.

---

## 5. Adding a new case study (step by step)

**1. Create a folder** in `src/content/projects/`. Its name becomes the URL:

```
src/content/projects/checkout-usability-study/
```

**2. Add your images** to that folder, for example `cover.png`, `task-success.png`, `affinity.jpg`.

**3. Create `index.md`** in the folder. Copy this template and fill it in:

```md
---
title: Usability study of the checkout flow
summary: One or two sentences that appear in lists and search results.
date: 2026-03-15
tags: [UX research, Product design]
methods: [Moderated usability testing, Interviews]
role: Lead UX researcher
team: 1 researcher, 1 designer, 2 engineers
timeline: 6 weeks
tools: [Figma, Dovetail, Maze]
cover: ./cover.png
coverAlt: Screenshot of the redesigned checkout page
layout: case-study
featured: false
draft: true
tldr:
  - The main finding, in one sentence.
  - The second key finding.
  - What changed as a result.
metrics:
  - label: Checkout completion
    value: 62% → 78%
    note: A/B test, 3 weeks
gallery: []
links: []
---

## Problem

What was wrong, for whom, and how did you know?

## Method

How you investigated it.

## Findings

What you learned. Include figures:

![Bar chart of task success by task](./task-success.png)
*Task success by task. Task 4 failed most often.*

## Outcome

What changed and what was measured.
```

**4. Preview it.** With `npm run dev` running, open `http://localhost:4321/work/checkout-usability-study`.

**5. Publish it.** Set `draft: false`. Set `featured: true` if it should appear on the home page.

> **Tip:** the quickest way to start is to copy an existing sample folder that has the layout you want (see [§9](#9-choosing-a-layout)), rename it, and replace its text and images.

---

## 6. Frontmatter reference

The block between the two `---` lines at the top of `index.md` is the **frontmatter**. It is written in [YAML](https://learnxinyminutes.com/docs/yaml/). The rules are defined in `src/content.config.ts`.

### Required fields

| Field | Type | Example | Notes |
| --- | --- | --- | --- |
| `title` | text | `Restructuring navigation for Tracer` | Page heading and list title. Aim for under ~70 characters. |
| `summary` | text | `Card sorting and tree testing with 95 engineers…` | Shown under the title and in lists. 1–2 sentences. |
| `date` | date | `2026-03-15` | `YYYY-MM-DD`. Controls sort order; the year is displayed. |
| `tags` | list | `[UX research, Developer tools]` | At least one. Becomes a filter button on /work. |
| `cover` | image path | `./cover.png` | Must start with `./` and exist in the same folder. |
| `coverAlt` | text | `Dashboard showing…` | Describes the cover for screen readers. |

### Optional fields

| Field | Type | Default | What it does |
| --- | --- | --- | --- |
| `methods` | list | `[]` | Research methods. Listed in the metadata and counted on the home page. |
| `role` | text | — | Your role. Shown in metadata and on /work. |
| `team` | text | — | Team composition. |
| `timeline` | text | — | Duration, e.g. `6 weeks`. |
| `tools` | list | `[]` | Software used. |
| `links` | list of `{label, href}` | `[]` | External links shown in the metadata (repo, report PDF, Figma, talk). |
| `coverCaption` | text | uses `coverAlt` | Caption under the cover image (`Fig. 1`). |
| `layout` | `case-study` \| `report` \| `artifacts` | `case-study` | Page structure — see [§9](#9-choosing-a-layout). |
| `tldr` | list of text | `[]` | 3–5 key findings, shown in the "Summary" box ("Abstract" in the report layout). |
| `metrics` | list of `{label, value, note}` | `[]` | "Outcomes" table. `note` = how it was measured (optional). |
| `gallery` | list of `{src, alt, caption, size}` | `[]` | Figure grid. `size` is `full` or `half`. See [§8](#8-images-figures-and-media). |
| `video` | path | — | Self-hosted video, e.g. `/videos/walkthrough.mp4` (file in `public/videos/`). |
| `embed` | `{url, title, ratio}` | — | YouTube, Vimeo or Figma embed URL. `ratio` defaults to `16 / 9`. |
| `featured` | `true` / `false` | `false` | Show on the home page. If none are featured, all are shown. |
| `draft` | `true` / `false` | `false` | Drafts appear in `npm run dev` but are **excluded from the built site**. |

### Full examples of the list fields

```yaml
tags: [UX research, Information architecture]

methods:
  - Open card sort
  - Tree testing

metrics:
  - label: Mean task success
    value: 44% → 77%
    note: Tree test, n = 64 / 61
  - label: Components shipped
    value: '64'                  # numbers must be in quotes
    note: Storybook

gallery:
  - src: ./affinity.png
    alt: Affinity map with four theme columns
    caption: Affinity map — 212 notes clustered into four themes.
    size: full
  - src: ./archetypes.png
    alt: Three archetype cards
    caption: Behavioural archetypes.
    size: half                    # two "half" items sit side by side

links:
  - label: Research report (PDF)
    href: https://example.com/report.pdf

embed:
  url: https://www.youtube.com/embed/VIDEO_ID
  title: Prototype walkthrough
  ratio: 16 / 9
```

### YAML gotchas

- **Indentation matters.** Use spaces, never tabs, and line items up consistently.
- **Quote values that are only a number:** `value: '64'`, not `value: 64`.
- **Quote values that contain `: ` or start with `#`, `@`, `*`, `&` or `[`**, for example `title: 'Part 2: The rebuild'`.
- **Use consistent spelling** for `tags` and `methods`. `UX research` and `UX Research` count as two different filters.
- To leave a list empty, write `gallery: []` or delete the line.

---

## 7. Writing the case study body

Everything below the closing `---` is the case study text, written in standard [Markdown](https://www.markdownguide.org/basic-syntax/).

### Headings and the sidebar

- Use `##` for main sections and `###` for sub-sections. Don't use `#`, since the page title comes from `title`.
- Every `##` and `###` appears automatically in the "On this page" sidebar.
- In the `report` layout, sections are numbered automatically (`1`, `1.1` …). Don't type numbers yourself.

### Suggested structure

Research report: Background → Research questions → Method / Study design → Results → Recommendations / Changes → Impact → Limitations.

Product case study: Problem → Research → Findings → Design decisions → Results → What I'd do differently.

### Formatting cheatsheet

| You write | You get |
| --- | --- |
| `**bold**` | **bold** |
| `*italic*` | *italic* |
| `` `code` `` | inline code |
| `[text](https://…)` | a link |
| `- item` | bullet list |
| `1. item` | numbered list |
| `---` | horizontal divider |

### Special blocks

**Participant quote:** the line after the empty `>` becomes the attribution:

```md
> I genuinely thought I broke something.
>
> P3, backend developer, 9 years
```

**Callout / note** (good for limitations and caveats):

```md
<aside class="note"><strong>Limitations.</strong> Small sample; directional only.</aside>
```

**Process steps** (numbered rows):

```md
<ol class="steps">
  <li><span><strong>Audit</strong> — inventory every screen in production.</span></li>
  <li><span><strong>Interview</strong> — 12 sessions with recent churners.</span></li>
</ol>
```

**Tables:**

```md
| Task | Before | After |
| --- | --- | --- |
| Find error budget | 22% | 71% |
```

**Code blocks:** wrap with three backticks and a language name:

````md
```json
{ "color": { "action": { "primary": { "value": "{blue.500}" } } } }
```
````

---

## 8. Images, figures and media

### Where images go

Put every image **in the same folder as the case study's `index.md`**, and reference it with a path starting with `./`:

```
src/content/projects/checkout-usability-study/
├── index.md
├── cover.png         → cover: ./cover.png
└── task-success.png  → ![…](./task-success.png)
```

Astro resizes and optimises these automatically at build time.

### Recommended formats and sizes

| Image | Format | Suggested size |
| --- | --- | --- |
| Cover | PNG / JPG / WebP | ~2000 px wide, roughly 16:10 or 4:3 |
| Full-width figure | PNG for UI/charts, JPG for photos | ~1600–2000 px wide |
| Half-width figure | same | ~1000–1200 px wide |
| Charts / diagrams | SVG or PNG | SVG stays sharp at any size |

Use lowercase file names without spaces (`task-success.png`, not `Task Success.png`).

### Figures in the text (numbered automatically)

Put the image on its own line and the caption **in italics on the very next line**:

```md
![Bar chart of task completion by task](./task-success.png)
*Unassisted task completion. T4 (secrets) failed most often.*
```

This renders as **Fig. N** plus the caption. Numbering covers the cover, inline figures and gallery figures in page order.

- The text in `![…]` is the **alt text**: describe what the image shows for screen-reader users.
- The italic line is the **caption**: say what the reader should notice.

### Two figures side by side

Leave a blank line after the opening and before the closing `div`. Put the caption after it:

```md
<div class="pair">

![Old error message](./error-before.png)

![New error message](./error-after.png)

</div>

*Error output before (left) and after (right).*
```

### Gallery (frontmatter)

Images listed in `gallery` are shown as a grid. They appear under "Figures" at the end of `case-study` and `report` pages, and under "Artifacts" at the top of `artifacts` pages. Use `size: full` for wide images and `size: half` to place two side by side.

### Video and embeds

- **Self-hosted video:** put the file in `public/videos/` (create the folder) and set `video: /videos/walkthrough.mp4`. Keep files small (under ~20 MB, H.264 MP4).
- **YouTube / Vimeo / Figma:** set `embed.url` to the *embed* URL:
  - YouTube: `https://www.youtube.com/embed/VIDEO_ID`
  - Vimeo: `https://player.vimeo.com/video/VIDEO_ID`
  - Figma: use **Share → Embed** in Figma and copy the `src` URL.

### Writing SVGs by hand

If you hand-edit SVG files, write `&` as `&amp;` (and `<` as `&lt;`). A single unescaped `&` makes the whole image fail to display.

---

## 9. Choosing a layout

Set `layout:` in the frontmatter.

| Layout | Best for | Page order | Sample to copy |
| --- | --- | --- | --- |
| `case-study` | Product work with a narrative | Cover → Summary → Outcomes → body → video/embed → Figures | `lumen-banking`, `atlas-design-system` |
| `report` | Research studies | Same as case-study, but sections are numbered (1, 1.1 …) and Summary is labelled "Abstract" | `forge-cli-onboarding`, `tracer-navigation-ia` |
| `artifacts` | Research where artifacts tell the story (diary studies, workshops) | Summary → Artifacts grid → short body (no separate cover figure) | `oncall-diary-study` |

Every layout gets the metadata block, the sticky table of contents (hidden on small screens) and the newer/older links.

---

## 10. Updating or removing existing case studies

| To… | Do this |
| --- | --- |
| Edit text | Edit the body of `index.md`. |
| Replace an image | Overwrite the file with a new one of the same name, or add a new file and update the path. If the old image still shows, see [§13](#13-troubleshooting). |
| Change the URL | Rename the folder. Note that old links will break. |
| Hide temporarily | Set `draft: true`. It stays visible in `npm run dev` but is excluded from the build. |
| Remove from home page | Set `featured: false`. |
| Change order | Change `date`. Newest is first. |
| Delete | Delete the whole folder. |

### The sample case studies

The five folders in `src/content/projects/` are **placeholders**. Their text, numbers and charts are invented, and each chart is labelled "SAMPLE DATA". Replace or delete all of them before publishing. They're useful as templates first.

| Folder | Shows how to present… |
| --- | --- |
| `lumen-banking` | Mixed-methods research → redesign; funnel chart, flow diagram, results table |
| `atlas-design-system` | Design-system work; token table, code block, adoption chart, before/after pair |
| `forge-cli-onboarding` | A usability study; task table, severity table, quotes, before/after pair |
| `tracer-navigation-ia` | IA research; card-sort heatmap, tree-test comparison, IA diagram |
| `oncall-diary-study` | Diary study; artifacts-first layout with journey, affinity map, archetypes |

---

## 11. Design system & styling

You shouldn't need to change styles to add content. If you do:

- **`src/styles/tokens.css`**: every colour, font, size and spacing value. The site uses greys plus one accent (`--color-accent`), with separate values for light and dark mode (the `prefers-color-scheme: dark` block). Changing a token updates the whole site.
- **`src/styles/prose.css`**: how Markdown renders: headings, figures and captions, quotes, tables, notes, steps.
- **`src/styles/global.css`**: page width, base typography, tags, buttons.
- Component-specific styles live in a `<style>` block at the bottom of each `.astro` file.

Design principles to keep: one accent colour only, monospace for metadata and numbers, thin dividing lines instead of shadows and cards, and no decorative animation.

---

## 12. Before publishing — checklist

- [ ] `src/site.ts`: real name, handle, role, bio, email, links
- [ ] `src/pages/about.astro`: real experience, approach, toolkit
- [ ] All sample case studies replaced or deleted
- [ ] No "SAMPLE DATA" figures left
- [ ] Every `links:` entry points to a real URL (samples use placeholder `https://github.com/`)
- [ ] Every image has meaningful alt text
- [ ] Confidential client data removed or anonymised (names, internal metrics, screenshots)
- [ ] `draft: false` on everything that should be live
- [ ] `npm run build` completes without errors
- [ ] Checked in both light and dark mode (switch your OS appearance)

---

## 13. Troubleshooting

| Problem | Cause / fix |
| --- | --- |
| **A new case study doesn't appear** | Check the file is named exactly `index.md` and sits in its own folder in `src/content/projects/`. Check `draft:` isn't `true` in a production build. Restart the dev server. |
| **No case studies appear at all** | The dev server was probably started before a config change. Stop it and run `npm run dev` again. |
| **Error: `… does not match schema` / `Expected string, received number`** | A frontmatter field is missing or the wrong type. The message names the file and field. A common case is an unquoted number (`value: 64` → `value: '64'`). |
| **Error: `Could not find requested image`** | The path is wrong. It must start with `./`, match the file name exactly (case-sensitive) and the file must be in the same folder. |
| **Image appears broken or blank** | For SVGs, check for an unescaped `&`. For other formats, re-export the file. |
| **Old version of an image still shows** | Browser cache. Hard-refresh (`Cmd + Shift + R` on Mac, `Ctrl + Shift + R` on Windows), or give the file a new name. |
| **Caption shows as plain italic text, not "Fig. N"** | The caption must be on the line **directly** below the image, with no blank line between them. |
| **Side-by-side images stack vertically** | The blank lines inside `<div class="pair">` are missing. On small screens they stack on purpose. |
| **Section not in the sidebar** | Only `##` and `###` headings are listed. |
| **YAML error mentioning indentation or a colon** | Check for tabs, misaligned list items, or an unquoted value containing `: `. |

---

## 14. Building & deploying

```sh
npm run build
```

This creates a fully static site in `dist/`. Deploy that folder to any static host:

- **Netlify / Vercel / Cloudflare Pages:** connect the Git repository. Build command `npm run build`, output directory `dist`.
- **GitHub Pages:** see Astro's guide at https://docs.astro.build/en/guides/deploy/github/

Drafts (`draft: true`) are excluded from the build automatically.
