---
title: Opus 5.6 or GPT-6.3 Astra? What December's results really show
seo: Claude Opus 5.6 vs GPT-6.3 Astra: December 2026 Results
description: Two flagship models arrived ten days apart and split the leaderboards. Here is what each one has proved so far, and what is still missing.
date: 2026-12-23
order: 1
topic: rankings
alt: Two peaks of different heights on a chart, one with a single marker and one with several
source: Artificial Analysis model leaderboard | https://artificialanalysis.ai/leaderboards/models | Scores, cost, time and latency, read 23 December 2026
source: Vi.ki AI leaderboards | https://ai.vi.ki/ai-leaderboards | Copy of the Arena Text board of 21 December and WebDev board of 22 December
source: BenchLeader | https://www.benchleader.com/ | Release dates, output speed and its own index, read 22 December 2026
source: Epoch AI benchmarks | https://epoch.ai/benchmarks | Capabilities Index leader and news item of 15 December
faq: Is Claude Opus 5.6 better than GPT-6.3 Astra? | On the Artificial Analysis Intelligence Index, yes: 65 against 61. Astra leads both Arena boards and has a higher confirmed place on Epoch's index, where Opus 5.6 had no result when we checked.
faq: Which one is cheaper? | Opus 5.6 costs half as much per token. In the Artificial Analysis test, Astra still cost less per finished task, at $8.06 against $11.56.
---
Claude Opus 5.6 went on sale on 21 December and went straight to the top of the Intelligence Index. Ten days earlier, GPT-6.3 Astra had taken first place on both of Arena's main preference boards. So which one is the best model in the world?

Each has a fair claim, and the claims answer different questions.

> Opus 5.6 has the best single exam result. Astra has the better record across several kinds of test. Only time will give Opus 5.6 a full record.

## The scores side by side

| Measure | Claude Opus 5.6 | GPT-6.3 Astra |
|---|---:|---:|
| Intelligence Index | 65 | 61 |
| Epoch Capabilities Index | No result yet | 175 |
| Arena Text | No result yet | 1,552 |
| Arena WebDev | No result yet | 1,939 |
| Cost per task | $11.56 | $8.06 |
| Minutes per task | 26.0 | 16.5 |
| Price per million tokens, in and out | $4 / $20 | $8 / $40 |

The empty cells are the story. When we collected these figures, [Opus 5.6](/models/claude-opus-5-6) had been public for two days. Preference boards need thousands of votes, and Epoch's index needs results from many separate benchmarks. Neither can be rushed.

## What Opus 5.6 has shown

A four-point lead on the Intelligence Index is not trivial. The gap between first and fifth place on that board is six points, so one release has opened up most of that distance on its nearest outside rival.

The price makes it more interesting. Opus 5.6 costs the same per token as [Opus 5.5](/models/claude-opus-5-5), which scored 55. Ten points for no change in list price is the largest step between two neighbouring releases in our data.

There is a second independent hint. BenchLeader, which blends 78 benchmarks, also put Opus 5.6 first on 22 December with 87.6. It reports a margin of plus or minus five points, wide enough to include the two models just behind it at 84.6.

## What Astra has shown

[GPT-6.3 Astra](/models/gpt-6-3-astra) has results on all five boards we follow. It leads two of them outright. On Arena WebDev, its 1,939 is 119 points ahead of second place, while second and tenth are only 64 points apart. In a field that crowded, a gap like that is hard to dismiss as noise.

On Epoch's index it scored 175. Epoch reported on 15 December that Astra had moved past Claude Fable 5.2 into first place. The page has since listed a higher entry, 177, under the name GPT-Ada, for which we have found no public price.

## The cost twist

Astra's tokens cost twice as much. Even so, it finished the Artificial Analysis tasks for 30% less money and in about 10 fewer minutes per task. The likely explanation is that it used far fewer tokens to reach its answers. We look at that effect in [Token price is not task cost](/research/token-price-is-not-task-cost).

{{bars Cost to complete one Artificial Analysis task | $ | GPT-6.3 Astra=8.06, Claude Opus 5.6=11.56, Claude Fable 5.2=32.63}}

These figures are for the highest effort setting. At lower settings both models get cheaper and faster, and the order could change.

## Which one to test first

**Choose Astra first** if you build user interfaces, or if your users will judge the output by eye. It has direct evidence on both counts.

**Choose Opus 5.6 first** if you do demanding analysis and pay by the token at moderate effort settings. It has the best score on hard mixed tasks at half the token rate.

**Wait** if you already run Opus 5.5 or GPT-6.2 Astra in production and nothing is broken. Within a few weeks, the missing Arena and Epoch results should show whether Opus 5.6 is as strong across the board as its first score suggests.

We mark Opus 5.6 as provisional on the [leaderboard](/leaderboard) for that reason. The label describes the evidence, not the model.
