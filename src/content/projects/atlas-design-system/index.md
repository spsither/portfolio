---
title: Atlas — A design system for analytics
summary: Building a token-driven design system that unified four product teams and halved UI build time.
date: 2026-02-20
disciplines: [Design Systems, UI/UX]
client: Atlas Analytics
role: Design Systems Lead
timeline: 6 months
tools: [Figma, Tokens Studio, Storybook, Zeroheight]
cover: ./cover.svg
coverAlt: The Atlas analytics dashboard with KPI cards and a weekly performance chart on a violet background.
accent: '#7c3aed'
layout: case-study
featured: true
metrics:
  - value: '−52%'
    label: Time to build a new screen
  - value: '120+'
    label: Components in Figma and React
  - value: '4'
    label: Product teams on one system
gallery:
  - src: ./tokens.svg
    alt: Design token foundations — colour ramps, type scale, spacing and radius
    caption: Foundations — primitives map to semantic tokens, which feed components.
    size: full
  - src: ./components.svg
    alt: Component sheet with buttons, search input, toast, avatars and table
    size: half
  - src: ./dark.svg
    alt: The dashboard rendered in a dark theme
    size: half
# Add an interactive prototype or video walk-through:
# embed:
#   url: https://www.figma.com/embed?embed_host=share&url=YOUR_FIGMA_PROTOTYPE_URL
#   title: Atlas interactive prototype
#   ratio: 16 / 10
---

## Context

Atlas had grown from one product to four in two years. Each team had its own buttons, its own greys and its own idea of what a “card” was. An audit turned up **37 button variants** and **62 unique hex values** across the products.

## Approach

1. **Audit & inventory** — screenshot every component in production and group the duplicates.
2. **Tokens first** — define primitives (raw values), then semantic tokens (`color.action.primary`, `space.inset.md`) that components consume.
3. **Build with the teams** — a weekly design-system office hour, and every component co-designed with a product team that needed it.
4. **Document as you go** — every component ships with usage guidance, do/don’t examples and accessibility notes.

## Before &amp; after

The same “create report” form, rebuilt with the system. Clearer hierarchy, grouped fields, and a single obvious primary action.

<div class="pair">

![Before — dense legacy form with inconsistent controls](./before.svg)

![After — the same form rebuilt with Atlas components](./after.svg)

</div>

## Token architecture

| Layer      | Example                    | Value              |
| ---------- | -------------------------- | ------------------ |
| Primitive  | `violet.500`               | `#7c3aed`          |
| Semantic   | `color.action.primary`     | `{violet.500}`     |
| Component  | `button.primary.bg`        | `{color.action.primary}` |

Because components only reference semantic tokens, switching to dark mode — or a white-label theme for an enterprise client — is just a different set of values. No component code changes.

<aside class="note">
  <strong>Tip for visitors:</strong> the dark theme below was produced entirely by swapping token values.
</aside>
