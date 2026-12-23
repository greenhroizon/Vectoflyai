---
title: Diffusion language models: six times faster, just as good?
seo: Diffusion Language Models Explained: Speed, Cost and Quality
description: Some new models write a whole page at once and then sharpen it. Two 2026 studies show where that already pays off and what it still costs.
date: 2026-12-23
order: 4.1
topic: cost-and-speed
alt: Scattered dots on the left settle into ordered lines on the right
source: DiffResearch: Accelerating Deep Research with Diffusion Language Models | https://arxiv.org/abs/2610.28909 | Read: main text; accepted to the EMNLP 2026 Industry Track
source: Revisiting the 16x Pretraining Compute Gap | https://arxiv.org/abs/2610.17590 | Read in part: main text, not all appendices
faq: How is a diffusion language model different from a normal one? | A normal model writes one token after another, from left to right. A diffusion model starts with a rough or blank version of the whole passage and improves all of it over a few steps.
faq: Are diffusion language models better than normal ones? | They can be much faster at producing long text. In the study described here, quality was about the same. They still cost more to train for the same level of skill.
---
Nearly every AI you have used writes like a typist: one piece at a time, left to right, never going back. A small but growing family works more like a photographer developing a print. The whole page appears faintly, then becomes clear.

These are diffusion language models. The method comes from image generators, and in 2026 it began to produce text good enough to take seriously.

## The speed test

A team from ITMO University and AXXX built a research assistant called DiffResearch. It plans a question, searches academic papers and writes a report. Then they ran the same system twice, changing only the model inside: a diffusion version of Gemma and an ordinary Gemma of similar size.

| Average time over 100 tasks | Ordinary model | Diffusion model |
|---|---:|---:|
| Typical job (mean) | 71.5 s | 11.9 s |
| Slow job (90th percentile) | 111.9 s | 16.1 s |

The job finished about six times sooner. Looking at single stages, the authors report gains of about 10.7 times for planning and 11.7 times for writing, which makes sense: a long report is exactly where writing one token at a time hurts most.

Quality hardly moved. On a scale from 0 to 1, the ordinary model scored 0.390 and the two diffusion settings scored 0.390 and 0.397. The authors say the differences are too small to be meaningful.

> The same quality, in a sixth of the time, from a model of the same size.

## A finding that matters more than speed

The team also checked whether the reports were supported by their sources. They looked closely at ten. Only 28% of the sampled claims were fully backed by the evidence the system had found. Another 20% were partly backed. For 52%, support could not be established.

Ten reports is a small sample, and the authors say it is too small to compare the two kinds of model. As a warning, it needs no comparison. Faster writing does not help if the claims do not hold up. Whichever model you use for research, open the citations.

## So why isn't everything diffusion?

Cost of training. A well-known earlier result said that a diffusion model needs about 16 times the computing power to reach the same skill as an ordinary one. Few companies would pay that.

A team from Cornell Tech and Amazon went back to that number in October. They trained about 1,700 models in all and argued that the older figure overstated the gap, partly because it measured diffusion models with an unflattering yardstick.

{{bars Training compute needed, as a multiple of an ordinary model | times | Older style of diffusion and older measure=17.8, Older style with a fairer measure=12.8, New design in blocks of 32 tokens=7.8, New design in blocks of 8 tokens=4.6, New design in blocks of 4 tokens=3.0}}

The newer designs write in blocks. They work left to right, like ordinary models, but fill in several tokens at once. Smaller blocks bring the training cost down. They also give up some of the parallel writing that makes diffusion fast. That trade-off is the heart of the field right now.

Three times the cost is still a real penalty. It is also a very different conversation from sixteen. The authors used a single random seed throughout, so expect these multiples to shift as others repeat the work.

## Where it makes sense today

**A good fit**

- Long drafts, where writing time dominates
- Agents that produce many plans, queries or summaries that nobody reads directly
- Tools where people expect an instant response, such as code completion
- Editing, because the model can revise the middle of a passage without rewriting what follows

**A poor fit, for now**

- The hardest reasoning tasks, where the leading models are still the ordinary kind
- Setups that depend on a mature set of tools and hosting options
- Short answers, where there is little writing time to save

## What to watch

**Independent scores.** We have not yet placed a diffusion model on our [leaderboard](/leaderboard). When one appears on a major board, we will add it under the same rules as everything else.

**Speed on ordinary hardware.** The six-fold gain was measured on a high-end H200 graphics processor. The authors warn that results elsewhere may differ.

**The reasoning gap.** Ordinary models gained a great deal from thinking longer before they answer. A fast writer that can also think at length would change the economics of every [task cost we track](/research/token-price-is-not-task-cost).

If you run a job that generates a lot of text, this is a good time to try one on a sample. If you need the best possible answer to a hard question, the typists are still ahead.
