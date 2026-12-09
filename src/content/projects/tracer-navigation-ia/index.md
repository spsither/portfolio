---
title: Restructuring navigation for an observability product
summary: Card sorting and tree testing with 95 engineers to replace a feature-based menu with a task-based information architecture.
date: 2025-06-18
tags: [Information architecture, UX research]
methods: [Open card sort, Tree testing, Analytics review]
role: Product designer
team: 1 designer, 1 PM, platform team
timeline: 7 weeks
tools: [Optimal Workshop, Figma, Looker]
cover: ./cover.svg
coverAlt: Product navigation grouped into Explore, Monitor, Services and Settings, with the SLOs page open.
coverCaption: The proposed navigation in context, with the SLOs page open.
layout: report
tldr:
  - Tracer’s navigation had grown to 23 top-level items, ordered by when each feature launched.
  - An open card sort (n = 31) revealed three clear mental-model groups — Explore, Monitor, Services.
  - A tree test (n = 64 vs 61) showed the proposed structure raised success on all six key tasks.
  - Mean task success went from 44% to 77%; the largest gain was finding error-budget status (22% → 71%).
metrics:
  - label: Mean tree-test success
    value: 44% → 77%
    note: 6 tasks, n = 64 / 61
  - label: Top-level navigation items
    value: 23 → 4
    note: Groups with 2–3 children each
  - label: Median time to first click
    value: 11.2s → 5.8s
    note: Tree test
---

## Problem

Tracer’s side navigation listed **23 top-level items**, mostly in the order features had shipped. Support tickets and session data suggested people couldn’t find pages that already existed — SLOs in particular were searched for more than they were navigated to.

## Method

### Analytics review

Looked at 90 days of navigation and search events to find pages with high search-to-click ratios — a signal that people can’t find them by browsing.

### Open card sort

31 engineers (SRE, backend, platform) sorted 48 cards representing every page and major feature into groups they named themselves. We analysed the results with a similarity matrix and dendrogram.

### Tree testing

We tested the current structure (n = 64) against the proposed structure (n = 61) with six tasks drawn from the most common support questions. Participants saw only the text hierarchy — no visual design — to isolate the structure itself.

## Results

### Card sort

![Similarity matrix heatmap showing three clusters: Traces, Logs and Metrics; Alerts and SLOs; Catalog and Dependencies](./similarity.svg)
*Similarity matrix for 8 of 48 cards. Darker cells mean items were grouped together more often.*

Three clusters were consistent across roles. **Dashboards** was the most ambiguous item — split between Explore and Monitor — so we tested it under Monitor and added a cross-link.

### Proposed structure

![Tree diagram of the proposed four-group navigation](./ia-tree.svg)
*Proposed top two levels. Labels use participants’ own group names where there was agreement.*

### Tree test

![Dot plot comparing current and proposed task success for six tasks; proposed is higher on every task](./tree-test.svg)
*Task success, current vs proposed. Every task improved; the smallest gain was sharing a dashboard.*

| Task | Current | Proposed | Directness (proposed) |
| --- | --- | --- | --- |
| Find why checkout latency spiked | 31% | 77% | 64% |
| Set an alert on error rate | 58% | 84% | 79% |
| Check remaining error budget | 22% | 71% | 60% |
| See which services call auth | 40% | 88% | 81% |
| Locate yesterday’s logs for a pod | 66% | 81% | 72% |
| Share a dashboard with on-call | 49% | 62% | 48% |

## Decisions

- Ship the four-group structure, using **Explore / Monitor / Services / Settings** as labels.
- Keep **Dashboards** under Monitor, with a pinned shortcut in Explore.
- Investigate dashboard *sharing* separately — the low score was about permissions, not navigation.

<aside class="note"><strong>Follow-up.</strong> Six weeks after launch, search-to-click ratio for SLOs fell from 3.4 to 1.1, and “where is…” support tickets dropped by 40%.</aside>
