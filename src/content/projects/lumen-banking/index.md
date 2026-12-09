---
title: Lumen — Rethinking mobile banking onboarding
summary: Redesigning a neobank’s sign-up flow and core app experience, nearly doubling onboarding completion.
date: 2026-09-01
disciplines: [UI/UX]
client: Lumen Bank
role: Lead Product Designer
timeline: 14 weeks
tools: [Figma, Maze, Principle, Notion]
cover: ./cover.svg
coverAlt: Three phone screens showing the Lumen banking app — insights, home and send money.
accent: '#3b5bfd'
layout: case-study
featured: true
metrics:
  - value: '+78%'
    label: Onboarding completion rate
  - value: '8 → 4'
    label: Sign-up steps after the redesign
  - value: '4.8★'
    label: App Store rating, up from 3.9
  - value: '−31%'
    label: Support tickets in the first 30 days
gallery:
  - src: ./screens.svg
    alt: Send money screen with large amount and keypad
    caption: Send money — one thumb, one slide.
    size: half
  - src: ./components.svg
    alt: UI kit components — buttons, inputs, toggles and progress card
    caption: The Lumen UI kit shipped alongside the redesign.
    size: half
---

## The problem

Lumen was acquiring users efficiently, but **59% of people who started sign-up never finished**. Session recordings showed the same pattern again and again: people stalled at ID upload, then abandoned when asked for a proof of address.

> “I just wanted to see the app. Why does it need my utility bill before I can even look around?”
>
> — Participant 7, usability interview

## Process

I ran a two-week discovery sprint before touching pixels, then moved through rapid cycles of prototyping and testing.

<ol class="steps">
  <li><strong>Audit</strong><br/>Funnel analytics and 40 session recordings to find drop-off points.</li>
  <li><strong>Interview</strong><br/>12 interviews with people who abandoned sign-up.</li>
  <li><strong>Prototype</strong><br/>3 competing flows, tested unmoderated with 150 participants on Maze.</li>
  <li><strong>Ship &amp; measure</strong><br/>Staged rollout with an A/B test against the old flow.</li>
</ol>

![Onboarding flow before and after — 8 steps reduced to 4](./flow.svg)

## Key decisions

- **Defer what isn’t needed yet.** Funding and address proof moved to the moment someone first tries to move money.
- **Let the camera do the typing.** ID scanning auto-fills name, date of birth and address — no manual form fields.
- **Passkeys over passwords.** One less thing to remember, and more secure by default.

![Lo-fi wireframes evolving into high-fidelity screens](./wireframes-to-hifi.svg)

## Visual language

The interface uses a single confident blue for actions, a mint accent for positive money movement, and generous white space so that balances — the thing people check most — always read first.

<aside class="note">
  <strong>Accessibility:</strong> every colour pair meets WCAG AA, all tap targets are at least 44 × 44pt, and the app fully supports Dynamic Type up to XXL.
</aside>
