---
title: How we rank AI models
seo: How Vectofly Ranks AI Models: Methodology
description: The sources, the arithmetic and the limits behind the Vectofly consensus score.
updated: 2026-12-27
---
## The short version

We take results from five independent boards. For every pair of models, we look at the boards they share and count who scored higher. A model's consensus score is the average share of those matchups that it wins.

A score of 80 means the model came out ahead in about four matchups out of five.

## The five boards

| Board | Run by | What it adds |
|---|---|---|
| Intelligence Index | Artificial Analysis | One lab, one set of hard tests, broad model coverage |
| Epoch Capabilities Index | Epoch AI | A single scale built from many outside benchmarks |
| Arena Text | Arena | What people prefer in conversation |
| Arena WebDev | Arena | What people prefer when models build web apps |
| Arena Agent | Arena | Performance on longer jobs with tools |

Each one is described in [Benchmarks explained](/benchmarks).

## Why we do not average the scores

The Intelligence Index runs from roughly 15 to 65 for current models. Arena WebDev runs from about 1,570 to 1,940. Any formula that adds those together needs a conversion rate, and the choice of rate quietly decides the winner.

Counting wins avoids that problem. We only ask which of two models did better on the same test, which each board is built to answer.

## A worked example

Take [Gemini 4 Neon](/models/gemini-4-neon) and [Claude Opus 5.5](/models/claude-opus-5-5). They share all five boards.

| Board | Gemini 4 Neon | Claude Opus 5.5 | Winner |
|---|---:|---:|---|
| Intelligence Index | 59 | 55 | Neon |
| Epoch Capabilities Index | 171 | 168 | Neon |
| Arena Text | 1,518 | 1,503 | Neon |
| Arena WebDev | 1,762 | 1,820 | Opus 5.5 |
| Arena Agent | 1,337 | 1,388 | Opus 5.5 |

Neon wins three of five, so it earns 0.6 from this matchup and Opus 5.5 earns 0.4. We repeat that for every rival and take the average.

## Provisional models

A model needs results from at least two boards to receive a rank. With only one, we show its score, mark it P and list it after the ranked models. New releases often start this way.

## Where a model has several settings

Many models can be run at different reasoning levels. We use the highest-scoring setting a board has published for each model, because that is what the boards themselves headline. Higher settings cost more and take longer, which is why we also show cost per task.

This can be unfair to a model that a board has tried only at a lower setting. On 24 December, for example, Arena Text listed Claude Opus 5.6 at Medium while most of its rivals were at High or above. We use the score anyway, because leaving it out would mean choosing which results count, and we say so where it affects a rank.

## What this method cannot do

- **It ignores the size of a win.** Beating a rival by one point counts the same as beating it by fifty.
- **Boards test different groups of models.** Since 27 December we read Arena's text and web boards in full, down to the smallest models we list. We still see only part of the agent index, so a model with a score there faces tougher opposition than one without.
- **Three of the five boards come from one organisation.** Arena's boards measure different things, but they share a platform and an audience.
- **It inherits every flaw in the sources**, including leaked test questions and noisy votes.

Use the score to build a shortlist. Then test two or three models on your own work, as described in [our guide](/research/how-to-choose-an-ai-model).

## What we work out ourselves

We don't put AI models through benchmarks. We do run our own calculations, simulations and surveys on published figures, and each article includes one. They're listed with their methods, code and limits on [our studies page](/our-studies). None of them changes the consensus score.

## How we keep data current

We can publish an update at any time. Each one takes up to 3 to 5 days, because we collect new results, check them against their sources and compare the models before we change a rank. The date is shown next to the table, and changes go in the [update log](/updates).

Prices are the rate the model's own maker charges, where we can find it. Other companies often sell open-weight models too, sometimes for much less, and those offers change daily. DeepSeek charges double at peak hours, so we show its off-peak rate. Prices for closed models, and the list of new releases, refresh automatically from OpenRouter's public catalogue. Prices never affect the consensus score.
