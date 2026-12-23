---
title: METR's 40-hour result, and the error bars nobody quotes
seo: METR Time Horizon 2026: What the 40-Hour Result Means
description: METR estimates that top AI agents finish 40-hour jobs about half the time. The range around that figure runs from 13 hours to 2,645.
date: 2026-12-23
order: 6
topic: evaluation-science
alt: A single marker on a horizon with a very wide error bar
source: METR: Q4 2026 capability update | https://metr.org/blog/2026-11-20-q4-2026-capability-update/ | Main text read; appendix not read
source: TopFive: METR clocks frontier AI at 40-hour tasks | https://topfive.ai/2026/11/21/metr-time-horizon-40-hours-gpt-6-astra-opus-5-5/ | Used for the per-model estimates and intervals
source: Der KI-Auditor: What METR time horizons show | https://der-ki-auditor.de/en/insights/metr-time-horizon-ai-agents-oversight/ | Used for the history of the measure
source: N Globe: METR update on week-long tasks | https://nglobenews.com/en/article/us-metr-ai-time-horizon-40-hours-2026-11-22 | Used for the comparison with six months earlier
faq: Does a 40-hour time horizon mean AI can do a week of my work? | No. It means a model is estimated to finish about half of a certain kind of task that takes skilled people around 40 hours. The tasks are mostly software, optimisation and machine learning, with clear goals.
faq: How fast is the time horizon growing? | METR's November 2026 estimate is a doubling about every 3.6 months, with a 95% range from 2.1 to 4.9 months.
---
On 20 November 2026 the research group METR published a figure that travelled fast: two public AI models can now complete tasks that take a skilled person about 40 hours, roughly half the time. Six months earlier, the best estimate was 16 hours.

The number deserves attention. So does everything around it.

## What a time horizon is

METR takes a set of tasks and estimates how long each would take a skilled human. It then tests whether an AI agent can finish them. The 50% time horizon is the length at which the agent succeeds half the time.

It measures the difficulty of a job, not how long the AI spends on it. A model with a 40-hour horizon may finish such a job in an afternoon, or fail in ten minutes.

## The headline and its range

| Model | Estimate | 95% range |
|---|---:|---:|
| GPT-6 Astra | 40 hours | 13 to 2,645 hours |
| Claude Opus 5.5 | 39 hours | 12 to 1,253 hours |

Those ranges are enormous. The lower end is a long day and a half of work. The upper end is more than a year. With uncertainty that wide, the one-hour difference between the two models means nothing at all.

Part of the reason is probably simple. Very long tasks are scarce, so there is little evidence to pin down the top of the scale. Making such tasks is slow and costly. METR says it paid human testers $200 to $350 an hour, and that seven attempted baselines cost about $90,000.

A narrower measurement gives a lower figure. On the subset of new tasks that can be checked automatically, the best public models reach about 27 hours.

> Trust the direction more than the number. The trend is well supported. Any single point on it is not.

## The trend

Across its older and newer task sets combined, METR estimates that time horizons double about every 3.6 months, with a 95% range of 2.1 to 4.9 months. That is close to its earlier estimate of around 105 days, and much faster than the seven-month doubling it reported in March 2025.

On the newer checkable tasks alone, the estimate is 1.65 months. METR treats that figure with caution, and its range stretches from 0.8 to 4 months.

If the main trend simply continued, models would reach 200 hours, the longest task in the set, around July 2027. METR calls this a naive extrapolation. It is a ruler laid on a chart, not a forecast.

## The finding that matters more for business

METR also looked at what happens when tasks are expensive to create, which tends to mean they are richer and closer to real projects. The costlier group of tasks was 2.9 times as expensive as the other, and models' time horizons on it were 2.9 times shorter.

Put simply, tidy test problems flatter AI. Messier work of the same length is harder.

METR also tested judgement on conceptual and research questions. In one such test, models beat the usual level of agreement between experts when the experts had five minutes, but fell short when the experts had fifteen. We cover that in [Where AI still lags](/research/ai-judgement-gap).

## What to take from it

**If you plan projects**, assume agents will handle longer jobs next year than this year. Do not write "40 hours" into a business case.

**If you compare models**, leave these estimates out of it. The ranges overlap almost completely.

**If you manage risk**, notice the word "half". A 50% success rate is a research milestone and a poor production target. METR also reports horizons for higher success rates, and those are always much shorter.

**If you design work for agents**, copy the conditions under which they do well: a clear goal, a way to check the result automatically, and permission to stop.

METR itself says that a lot of its task times are estimates by its own researchers, not measured human runs. Only 9% are directly informed by human baselines. It is candid about that, and anyone repeating the headline should be too.
