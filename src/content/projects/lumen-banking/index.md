---
title: Reducing onboarding drop-off in a mobile bank
summary: Mixed-methods research into why 59% of sign-ups were abandoned, and a redesigned flow that raised completion from 41% to 73%.
date: 2026-09-01
tags: [UX research, Product design]
methods: [Funnel analysis, Session recordings, Interviews, Unmoderated testing, A/B test]
role: Lead product designer
team: 1 designer, 1 researcher, 4 engineers, 1 PM
timeline: 14 weeks
tools: [Figma, Amplitude, FullStory, Maze]
cover: ./cover.svg
coverAlt: Three monochrome phone screens from the redesigned onboarding flow — create account, verify identity and home.
coverCaption: Redesigned onboarding — account creation, identity verification, and the home screen.
layout: case-study
featured: true
tldr:
  - 59% of people who started sign-up never reached the home screen; most dropped at ID upload and proof of address.
  - Interviews showed people didn’t object to verification — they objected to doing it before seeing any value.
  - We deferred address and funding to the first transfer and auto-filled identity fields from an ID scan.
  - Completion rose from 41% to 73% in a 4-week A/B test (n ≈ 36k starts), with no increase in fraud flags.
metrics:
  - label: Onboarding completion
    value: 41% → 73%
    note: A/B test, 4 weeks, p < 0.001
  - label: Screens in sign-up flow
    value: 8 → 4
    note: Product audit
  - label: Median time to home screen
    value: 9m 40s → 3m 15s
    note: Amplitude, median of completers
  - label: Onboarding support tickets
    value: −31%
    note: Zendesk tag, first 30 days
gallery:
  - src: ./synthesis.svg
    alt: Affinity clusters from 12 interviews, grouped into four themes
    caption: Interview synthesis — 146 notes grouped into four themes.
    size: half
  - src: ./components.svg
    alt: Stepper, text field, auto-filled field and document capture components
    caption: Components contributed back to the design system.
    size: half
links:
  - label: Research plan
    href: https://github.com/
---

## Problem

Lumen’s acquisition funnel was healthy, but **59% of people who started sign-up never reached the home screen**. The team’s working assumption was that identity verification was simply unavoidable friction. I wanted to know which parts were unavoidable and which were self-inflicted.

## Research questions

1. Where exactly do people abandon, and is it one step or several?
2. What are people trying to do when they abandon — and what do they expect to happen next?
3. Which verification steps are required by regulation *at sign-up*, versus by the time money moves?

## Method

<ol class="steps">
  <li><span><strong>Funnel analysis</strong> — step-level drop-off for 18k sign-up starts in Amplitude, split by platform and acquisition channel.</span></li>
  <li><span><strong>Session recordings</strong> — 40 abandoned sessions in FullStory, coded for hesitation, back-navigation and exit.</span></li>
  <li><span><strong>Interviews</strong> — 12 semi-structured interviews with people who abandoned in the last 30 days.</span></li>
  <li><span><strong>Compliance review</strong> — mapped each step to the regulation that requires it, and <em>when</em>.</span></li>
  <li><span><strong>Concept testing</strong> — 3 alternative flows, unmoderated on Maze with 150 participants.</span></li>
  <li><span><strong>A/B test</strong> — 50/50 staged rollout for 4 weeks against the existing flow.</span></li>
</ol>

## Findings

### 1. Drop-off clustered at two steps

ID upload and proof of address accounted for 71% of all abandonment. Recordings showed people leaving the app to find documents and not coming back.

![Before and after onboarding flows. Before has 8 screens; after has 4.](./flow.svg)
*Onboarding flow before and after. Highlighted steps carried the largest drop-off.*

### 2. The objection was timing, not verification

> I don’t mind proving who I am. I mind doing it before I know if I even like the app.
>
> P7, abandoned at address step

9 of 12 participants described verification as reasonable *for a bank*. What they resisted was being asked for a utility bill before seeing anything.

### 3. Address and funding weren’t required yet

The compliance review showed proof of address is only required before the first outbound transfer, not at account creation — the earlier placement was a product decision from launch that was never revisited.

## Design decisions

- **Defer what isn’t needed yet.** Address and funding move to the moment someone first sends money.
- **Let the camera do the typing.** An ID scan auto-fills name, date of birth and address; fields stay editable.
- **Passkeys instead of passwords.** Removes two screens and a common reset path.
- **Show progress honestly.** A three-step stepper with no hidden steps.

![Lo-fi wireframes alongside the shipped high-fidelity screens](./wireframes-to-hifi.svg)
*From wireframes to shipped screens. The lo-fi version was used for concept testing.*

## Results

![Grouped bar chart comparing share of starters reaching each milestone before and after the redesign](./funnel.svg)
*Share of starters reaching each milestone. Identity verification improved most (47% → 81%).*

| Milestone | Before | After | Change |
| --- | --- | --- | --- |
| Account created | 78% | 92% | +14 pts |
| Identity verified | 47% | 81% | +34 pts |
| Reached home screen | 41% | 73% | +32 pts |

<aside class="note"><strong>Limitations.</strong> The A/B test ran during a period with lower paid acquisition, which may have improved intent slightly in both arms. Fraud and KYC failure rates were monitored and did not change significantly.</aside>

## What I’d do differently

I’d run the compliance review in week one rather than week five — it reframed the whole problem, and earlier knowledge would have saved one round of concepts.
