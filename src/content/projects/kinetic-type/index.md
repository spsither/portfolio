---
title: Kinetic — Motion type studies
summary: A personal series of looping typographic animations exploring rhythm, timing and easing.
date: 2025-11-03
disciplines: [Motion, Graphic Design]
role: Personal project
timeline: Ongoing
tools: [After Effects, Figma, SVG + CSS]
cover: ./cover.svg
coverAlt: Animated typography — the letters KINETI bounce in a wave inside a rotating ring of text.
accent: '#f5b700'
layout: showcase
palette:
  - name: Signal Yellow
    hex: '#f5b700'
  - name: Night
    hex: '#0b0b0b'
  - name: Paper
    hex: '#f4f1ea'
gallery:
  - src: ./storyboard.svg
    alt: Four-frame storyboard of the 12 second loop
    caption: Storyboard for the hero loop — every beat lands on a quarter note at 120 bpm.
    size: full
  - src: ./loop-1.svg
    alt: Animated black bars rising and falling on yellow like an equalizer
    caption: Equalizer — staggered 120ms delays
    size: half
  - src: ./loop-2.svg
    alt: Rows of outlined text scrolling in alternating directions
    caption: Marquee — opposing rows create tension
    size: half
# To show a rendered video instead, drop an .mp4 into /public/videos and add:
# video: /videos/kinetic-reel.mp4
---

## Why motion?

Type is usually treated as something static. These studies explore what happens when **timing becomes part of the typeface** — when the pause between letters says as much as the letters themselves.

Every animation on this page is a lightweight, resolution-independent SVG animated with CSS — no video files, and they respect your system’s *reduce motion* setting.

## Principles I explored

- **Stagger** — small, consistent delays turn individual elements into a single gesture.
- **Easing** — asymmetric curves (`cubic-bezier(.7, 0, .3, 1)`) feel more physical than linear motion.
- **Loopability** — the last frame must flow invisibly into the first.
