---
title: Max, high or medium? When extra thinking pays for itself
seo: AI Reasoning Effort: Is the Max Setting Worth It?
description: Top scores usually come from the slowest and most expensive setting. We look at what the extra thinking buys and when to turn it down.
date: 2026-12-23
order: 10
topic: cost-and-speed
alt: A dial with its needle near the top of the scale
source: Arena leaderboard | https://arena.ai/leaderboard | Agent Arena Index by effort setting, undated copy
source: BenchLeader | https://www.benchleader.com/ | First-answer times at xhigh and medium effort, read 22 December 2026
source: Artificial Analysis model leaderboard | https://artificialanalysis.ai/leaderboards/models | First-answer times at max effort, read 23 December 2026
source: When Budget Forcing Fails | https://arxiv.org/abs/2612.02436 | We worked from a published summary of this paper
faq: Should I always use the highest reasoning setting? | No. Use it for hard problems where a mistake is costly. For routine questions, a lower setting often gives the same answer sooner and for less.
faq: Why does a leaderboard list the same model twice? | Because each entry is a different effort setting. The model is the same, but the time it is allowed to think, and the cost, are not.
---
When a model tops a leaderboard, check the small word after its name. It is usually "max". The version most people use every day is something lower, and it will not score quite the same.

Effort settings control how long a model thinks before it answers. More thinking costs more and takes longer. The question is what you get for it.

## What the highest setting adds

Arena's agent index lists some models at two settings, which gives us a direct comparison.

| Model | Higher setting | Lower setting | Difference |
|---|---:|---:|---:|
| Claude Opus 5.5 | 1,361 (max) | 1,281 (high) | 80 |
| GPT-6.3 Astra | 1,340 (max) | 1,270 (medium) | 70 |

Those gaps are not small. [Opus 5.5](/models/claude-opus-5-5) sits in second place at max and sixth at high. Seventy or eighty points is about the distance between third place and tenth.

For long jobs with tools, then, extra thinking seems to help. That makes sense. One early mistake in a 30-step job can ruin everything after it.

## What it costs in waiting time

The delay before the first answer grows sharply. These figures come from two different sites that measure in their own ways, so treat them as a guide.

| Model | Extra-high effort | Max effort |
|---|---:|---:|
| Claude Opus 5.6 | 26 seconds | 132 seconds |
| GPT-6.3 Astra | 43 seconds | 168 seconds |
| Claude Fable 5.2 | 67 seconds | 244 seconds |

One notch up the dial, and the wait is roughly three and a half to five times longer. At medium effort, GPT-6.2 Astra answered in about 2.5 seconds.

What did that notch buy? BenchLeader's first readings for [Opus 5.6](/models/claude-opus-5-6) gave 90.5 at max and 88.2 at extra high. That 2.3-point difference sits inside its margin of error of five.

> The step from medium to high effort often changes the result. The step from very high to max often changes only the bill.

## Longer is not the same as better

A December paper by Luis Leal tested a popular trick called budget forcing. When a model tries to stop thinking, you add the word "Wait" and make it continue. The idea is that forced reflection improves the answer.

According to the published summary, the trick added little beyond what came from simply allowing more tokens. Much of the apparent gain was no larger than the normal variation between one run and the next.

There are two lessons in that. First, what counts is whether the model *uses* the extra room, not whether you push it to fill the room. Second, a single run proves nothing. If you test two settings once each, you may be measuring luck.

## Matching effort to the job

**Low or medium** suits classification, extraction, rewriting, short questions, and anything where a person is watching the screen.

**High** suits code changes, analysis with several constraints, and plans that other work will depend on.

**Max** suits a small number of hard problems where a wrong answer is expensive and nobody minds waiting: a difficult bug, a proof, a security review, a long unattended job.

## A cheap way to decide

1. Take 30 real tasks and run them at medium effort. Mark the failures.
2. Run only the failures at high effort. Count how many are fixed.
3. Run what still fails at max.

You now know what each step is worth to you. Many teams find that a simple rule covers most of the benefit: start at medium, and go up only when a check fails. The hard cases get more thought, and the easy ones stay quick and cheap.

Before you copy a leaderboard's top pick, make sure you plan to run it at the setting that earned the score. If not, look up the lower setting or test it yourself.
