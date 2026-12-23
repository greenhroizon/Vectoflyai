---
title: What Arena votes measure, and what they miss
seo: What Arena (LMArena) Scores Really Measure
description: Millions of blind votes make Arena hard to fake and easy to misread. We compare its top ten with an independent capability index.
date: 2026-12-23
order: 5
topic: rankings
alt: Two speech bubbles above rows of small votes, one side ahead
source: Vi.ki AI leaderboards | https://ai.vi.ki/ai-leaderboards | Copy of the Arena Text board of 21 December and WebDev board of 22 December
source: Arena Text leaderboard | https://arena.ai/leaderboard/text | Vote total, from a copy dated 22 November 2026
source: Artificial Analysis model leaderboard | https://artificialanalysis.ai/leaderboards/models | Read 23 December 2026
source: SwayBench paper | https://arxiv.org/abs/2612.02296 | We worked from a published summary of this paper
faq: Is LMArena the same as Arena? | Yes. LMArena now uses the name Arena, and its old leaderboard address forwards to arena.ai.
faq: What does a 100-point Arena lead mean? | If the board follows the usual Elo scale, a 100-point lead means the higher model would be preferred in roughly 64 out of 100 decisive matchups.
---
Arena's idea is wonderfully simple. A visitor types a question. Two unnamed models answer. The visitor picks the better one, and only then sees who wrote what. By late November 2026, its text board alone had gathered more than 9.2 million votes.

That scale makes the result robust. It does not make it a measure of intelligence.

## The top ten, with a second opinion

| Place | Model | Arena Text | Intelligence Index |
|---|---|---:|---:|
| 1 | GPT-6.3 Astra | 1,552 | 61 |
| 2 | Gemini 4 Carbon | 1,528 | 55 |
| 3 | Gemini 4 Argon | 1,523 | not listed |
| 4 | Gemini 4 Neon | 1,514 | 59 |
| 4 | Muse Wonder | 1,514 | 40 |
| 6 | Claude Fable 5.2 | 1,506 | 62 |
| 7 | Claude Fable 5 | 1,504 | not listed |
| 8 | Claude Opus 5.5 | 1,503 | 55 |
| 8 | Claude Opus 4.6 | 1,503 | not listed |
| 10 | Claude Fable 5.1 | 1,501 | not listed |

Look at the fourth row. [Gemini 4 Neon](/models/gemini-4-neon) and [Muse Wonder](/models/muse-wonder) have the same Arena score. On the Intelligence Index they are 19 points apart, roughly the gap between a flagship and a mid-priced model.

Both results can be true. Most questions people type into a chat box are not hard. When both answers are correct, voters choose on clarity, warmth, length and layout.

## What a vote contains

A preference vote mixes several judgements at once:

- Did the answer address what I asked?
- Was it easy to read?
- Did it sound confident and friendly?
- Was it right, as far as I could tell?

The last question is the weak spot. If you knew the answer, you might not have asked. A fluent mistake can beat a hesitant truth.

There is also a pull towards agreement. A December paper introducing SwayBench, a set of 1,000 multi-turn test items, measures sycophancy in both directions: models that cave in to pressure when they were right, and models that ignore a user who has corrected them properly. Any system tuned on approval has a reason to drift towards the first.

> Arena tells you which answer people would rather receive. It cannot tell you which answer they should have received.

## Why small gaps mean little

Second and tenth place are 27 points apart. On the usual Elo scale, that means the second-placed model would win about 54 of every 100 matchups with the tenth. You would not notice in daily use.

First place is different. Astra's 24-point lead over Carbon is about as wide as the spread across the rest of the top ten.

## WebDev is a sharper test

Arena's WebDev board asks two models to build the same thing. Voters can click the buttons and see what breaks, so correctness becomes visible.

The results spread out accordingly. [GPT-6.3 Astra](/models/gpt-6-3-astra) leads at 1,939, with [Claude Opus 5.5](/models/claude-opus-5-5) next at 1,820. A 119-point lead implies winning about two matchups in three. [Kimi K3.2 Flash](/models/kimi-k3-2-flash) takes fifth place with 1,776, ahead of several closed flagships.

## When to use an Arena score

**Use it** for customer chat, writing help and anything where people judge the result directly. Preference is the goal there, not a stand-in for it.

**Use WebDev** for prototypes and front-end work.

**Look elsewhere** for research, finance, law, medicine and long automated jobs. In those settings the reader may not spot a mistake, so popularity is a poor guide.

The best use of Arena is as a tie-breaker. When two models are level on a capability test, pick the one that people enjoy reading.
