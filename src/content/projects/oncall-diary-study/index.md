---
title: A diary study of on-call engineers
summary: Two rotations of diary entries from 14 engineers, revealing where incident response breaks down and shaping next year’s roadmap.
date: 2025-03-04
tags: [UX research, Developer tools]
methods: [Diary study, Interviews, Affinity mapping, Journey mapping]
role: UX researcher
team: 1 researcher, 1 designer (support)
timeline: 9 weeks
tools: [Slack workflows, Dovetail, FigJam]
cover: ./cover.svg
coverAlt: Line chart of self-reported stress during a 24-hour on-call shift, peaking at midday and late night.
coverCaption: Median self-reported stress across a 24-hour on-call shift.
layout: artifacts
tldr:
  - 14 engineers across 3 teams logged 212 entries over two on-call rotations via lightweight Slack prompts.
  - The biggest stressor wasn’t incident volume — it was not knowing who owns an alert (11 of 14 participants).
  - Runbooks were trusted less than Slack history because they had no visible freshness signal.
  - Findings became three roadmap bets, including alert ownership routing, now in beta.
gallery:
  - src: ./journey.svg
    alt: Line chart of median stress over 24 hours with two annotated peaks
    caption: Stress peaks aligned with pages for alerts with unclear ownership and with outdated runbooks.
    size: full
  - src: ./affinity.svg
    alt: Affinity map with four theme columns and example diary entries
    caption: Affinity map — 212 entries clustered into four themes.
    size: full
  - src: ./archetypes.svg
    alt: Three behavioural archetype cards — Firefighter, Escalator, Investigator
    caption: Behavioural archetypes derived from diary patterns.
    size: half
  - src: ./study-plan.svg
    alt: Gantt chart of the nine-week study plan
    caption: Study plan — recruitment to readout in nine weeks.
    size: half
links:
  - label: Readout deck (PDF)
    href: https://github.com/
---

## Why a diary study

Incidents are rare, stressful and hard to observe. Interviews afterwards suffer from recall bias — people remember the resolution, not the 20 minutes of confusion. A diary study captured experiences **while they happened**, with minimal effort from participants.

## Setup

- **Participants:** 14 engineers across platform, payments and search teams; a mix of first-rotation and veteran on-callers.
- **Prompts:** a Slack workflow after every page, plus one end-of-shift check-in: *What happened? What did you need? Stress, 1–10.*
- **Follow-up:** 30-minute interviews with each participant, walking through their own entries.

## Key findings

1. **Ownership, not volume.** 11 of 14 participants described pages where they spent more time finding the owner than fixing the issue.
2. **Runbooks lack a freshness signal.** People trusted Slack history over runbooks because they couldn’t tell if a runbook was current.
3. **Context is scattered.** A typical incident involved 3–5 tools and repeated re-authentication.
4. **Handoffs are lossy.** Shift notes were optional, so investigations were often repeated by the next person.

> The page itself took four minutes to fix. Finding out it wasn’t mine took forty.
>
> P9, payments, second rotation

## Impact

Findings became three roadmap bets for the following year: **ownership-aware alert routing** (now in beta), **runbook freshness metadata**, and a **shared incident timeline**.
