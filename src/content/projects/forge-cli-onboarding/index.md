---
title: Usability study of a developer CLI’s first-run experience
summary: A moderated study with eight developers that found secrets management consumed 44% of the first session — and the CLI changes that fixed it.
date: 2025-11-12
tags: [UX research, Developer tools]
methods: [Moderated usability testing, Think-aloud, Severity rating, Time-on-task]
role: UX researcher & designer
team: 1 researcher, 2 DX engineers
timeline: 5 weeks
tools: [Zoom, Dovetail, Asciinema]
cover: ./cover.svg
coverAlt: A terminal window showing the redesigned forge init command with prompts and next steps.
coverCaption: Redesigned "forge init" output with guided prompts and explicit next steps.
layout: report
featured: true
tldr:
  - Eight developers attempted five first-run tasks with the Forge CLI, from install to first deploy.
  - Only 3 of 8 could add an environment secret unaided; secrets took 44% of median session time.
  - Error messages exposed internal codes rather than the cause and the fix.
  - Rewritten errors and an interactive `forge secrets` flow raised first-deploy success from 4/8 to 7/8 in a follow-up round.
metrics:
  - label: First deploy without help
    value: 4/8 → 7/8
    note: Baseline vs. follow-up round
  - label: Median first-session time
    value: 32m → 14m
    note: Recorded sessions
  - label: Severity-3+ issues
    value: 9 → 2
    note: Nielsen scale, 2 raters
links:
  - label: Discussion guide
    href: https://github.com/
  - label: Findings issue tracker
    href: https://github.com/
---

## Background

Forge is a deployment platform for web services. Product analytics showed that **only 38% of new accounts deployed anything in their first week**. The CLI is the primary path to a first deploy, so we studied it directly.

## Study design

### Participants

Eight developers who had not used Forge, recruited from a developer panel. Mix of backend (4), full-stack (3) and frontend (1); 2–15 years of experience; all comfortable in a terminal.

### Tasks

| ID | Task | Success criterion |
| --- | --- | --- |
| T1 | Install the CLI | `forge --version` returns |
| T2 | Create a project from a template | Project scaffolded and linked |
| T3 | Run the service locally | Local server responds on :3000 |
| T4 | Add a database secret | Secret available to app at runtime |
| T5 | Deploy to a preview URL | Preview URL returns 200 |

### Protocol

Remote, moderated, 60 minutes, think-aloud. A task was marked failed after 10 minutes or a request for help. Sessions were recorded with Asciinema for exact command timing. Two researchers rated issues independently on a 0–4 severity scale and reconciled differences.

## Results

### Task completion

![Bar chart of task completion: T1 8 of 8, T2 7 of 8, T3 6 of 8, T4 3 of 8, T5 4 of 8](./task-success.svg)
*Unassisted task completion in the baseline round. T4 (secrets) failed most often and blocked T5.*

### Time on task

![Timeline of median minutes per stage, with secrets taking 14 of 32 minutes](./time-per-stage.svg)
*Median time per stage in the first session. Secrets alone took 14 of 32 minutes.*

### Key issues

| # | Issue | Severity | Seen in |
| --- | --- | --- | --- |
| 1 | Secrets set via web dashboard only; CLI gave no hint | 4 | 6/8 |
| 2 | Error output shows internal code (`E_CFG_401`) with no cause or fix | 4 | 7/8 |
| 3 | `forge init` didn’t say what to run next | 3 | 5/8 |
| 4 | Template names (`svc-a`, `svc-b`) meaningless to new users | 2 | 4/8 |

> I genuinely thought I broke something. It said E_CFG_401 and a stack trace. I went to Google.
>
> P3, backend developer, 9 years

## Changes

### Errors that explain cause and fix

Every user-facing error now follows one pattern: **what went wrong, where, and the exact command to fix it**, with a short docs link.

<div class="pair">

![Old error output with an internal code and stack trace](./error-before.svg)

![New error output naming the missing secret and the fix command](./error-after.svg)

</div>

*Error output before and after. The new format is enforced by a lint rule in the CLI repo.*

### Secrets in the CLI

A new `forge secrets set` command with interactive prompts, plus detection of `process.env` reads during `forge dev` that warns about missing values before deploy.

## Follow-up round

We repeated T4–T5 with six new participants on the revised build: **5 of 6 completed T4** and **5 of 6 deployed** without help. Combined with the T1–T3 improvements, the estimated end-to-end success is 7 of 8.

<aside class="note"><strong>Limitations.</strong> Small samples are suited to finding problems, not estimating rates precisely. We tracked the week-one deploy rate in analytics after release to confirm the direction (38% → 52%).</aside>
