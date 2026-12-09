---
title: A token-based design system for an observability platform
summary: Auditing four products’ UI, defining a three-tier token architecture, and driving adoption from 4% to 86% of production screens.
date: 2026-02-20
tags: [Design systems, Developer tools]
methods: [UI audit, Stakeholder interviews, Adoption analytics]
role: Design systems lead
team: 2 designers, 3 front-end engineers
timeline: 10 months
tools: [Figma, Tokens Studio, Storybook, Style Dictionary]
cover: ./cover.svg
coverAlt: A monochrome observability dashboard with KPI cards and a latency chart.
coverCaption: Atlas components in the service overview dashboard.
layout: case-study
featured: true
tldr:
  - Four product teams had diverged — 37 button variants and 62 unique colour values in production.
  - We introduced primitive → semantic → component tokens, so themes and dark mode are data, not code.
  - Adoption was tracked with a monthly static analysis of component imports, not self-reporting.
  - 86% of production screens use Atlas after 10 months; median time to build a new screen fell by roughly half.
metrics:
  - label: Screens built with Atlas
    value: 4% → 86%
    note: Import scan, 4 repos
  - label: Median time to build a screen
    value: −52%
    note: Jira cycle time, UI tickets
  - label: Unique colour values
    value: 62 → 18
    note: CSS audit
  - label: Components (Figma + React)
    value: '64'
    note: Storybook
gallery:
  - src: ./tokens.svg
    alt: Diagram of primitive, semantic and component token tiers with arrows between them
    caption: Token architecture — components only reference semantic tokens.
    size: full
  - src: ./audit.svg
    alt: Grid of 37 inconsistent button styles reduced to 4 standard variants
    caption: Button audit — 37 production variants consolidated to 4.
    size: half
  - src: ./themes.svg
    alt: The same card rendered with light and dark token sets
    caption: Light and dark themes from one component set.
    size: half
# Add an interactive prototype or recorded walkthrough:
# embed:
#   url: https://www.figma.com/embed?embed_host=share&url=YOUR_FIGMA_URL
#   title: Atlas component library
#   ratio: 16 / 10
---

## Context

Atlas grew from one product to four in two years. Each team built its own UI: an audit turned up **37 button variants** and **62 unique hex values**. Engineers were rebuilding the same table component for the third time.

## Approach

1. **Audit** — screenshot inventory of every component in production, grouped by function.
2. **Interview** — 9 engineers and 4 designers on where they lose time and what they’d trust.
3. **Tokens first** — define the token architecture before drawing any components.
4. **Co-build** — every component is built with a product team that needs it that sprint.
5. **Measure adoption** — automated, monthly, from the code itself.

## Token architecture

| Tier | Example | Resolves to |
| --- | --- | --- |
| Primitive | `blue.500` | `#2f5bea` |
| Semantic | `color.action.primary` | `{blue.500}` |
| Component | `button.primary.bg` | `{color.action.primary}` |

Components only consume semantic tokens. A theme — dark mode, high contrast, a white-label customer — is a different semantic → primitive mapping. No component code changes.

```json
{
  "color": {
    "action": {
      "primary": { "value": "{blue.500}" },
      "primary-hover": { "value": "{blue.600}" }
    }
  }
}
```

## Before and after

The same form, rebuilt with Atlas components: grouped fields, a single primary action, and consistent spacing from tokens.

<div class="pair">

![Legacy form with dense, inconsistent fields](./before.svg)

![The same form rebuilt with Atlas components](./after.svg)

</div>

*Left: legacy “Create report” form. Right: rebuilt with Atlas.*

## Adoption

Rather than asking teams whether they used the system, we measured it: a script scans each repo monthly and counts screens whose top-level components come from `@atlas/ui`.

![Line chart showing Atlas adoption rising from 4% in January to 86% in October](./adoption.svg)
*Share of production screens built with Atlas components. Adoption accelerated after v1.0.*

<aside class="note"><strong>Caveat.</strong> The import scan counts a screen as “Atlas” if its layout and primary components come from the library; it doesn’t measure partial use or local overrides.</aside>
