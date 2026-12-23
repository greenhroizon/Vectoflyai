---
title: Why AI rankings disagree: one week, seven boards, four winners
seo: Why AI Leaderboards Disagree on the Best Model
description: In one December week, seven ranking sites and boards put four different models in first place. Each had a good reason.
date: 2026-12-23
order: 2
topic: rankings
alt: Seven arrows leaving one point in different directions
source: Artificial Analysis model leaderboard | https://artificialanalysis.ai/leaderboards/models | Read 23 December 2026
source: BenchLeader | https://www.benchleader.com/ | Index v1.7, read 22 December 2026
source: BenchLM overall ranking | https://benchlm.ai/best/overall | Ranking dated 22 December 2026
source: LLM Leaders | https://llmleaders.win/ | Read 23 December 2026
source: AIHOT leaderboard | https://aihot.news/en/leaderboard | December 2026 ranking
source: Arena leaderboard | https://arena.ai/leaderboard | Agent Arena Index, undated copy
source: Vi.ki AI leaderboards | https://ai.vi.ki/ai-leaderboards | Copy of Arena's December boards
faq: Which AI leaderboard should I trust? | Trust the one that measures something close to your own work, and check it against a second board built in a different way. Agreement between unlike boards is stronger evidence than any single rank.
faq: Why did a ranking change overnight? | Usually because a new model was added, the test version changed or a missing result arrived. Look for a changelog and a version number before you read anything into the move.
---
Ask seven sources for the best AI model of December 2026 and you get four different names.

| Source | First place | Method in one line |
|---|---|---|
| Artificial Analysis | Claude Opus 5.6 | One lab runs one fixed set of tests |
| BenchLeader | Claude Opus 5.6 | Blends 78 outside benchmarks |
| BenchLM | GPT-6.3 Astra and Claude Fable 5.2 tied | Blends benchmarks and reports overlap |
| LLM Leaders | GPT-Ada | Merges 112 benchmarks, adjusted for difficulty |
| AIHOT | Claude Fable 5.2 | Independent results only, weighted by coverage |
| Arena WebDev | GPT-6.3 Astra | People vote on web apps |
| Arena Agent | Claude Fable 5.2 | Longer jobs with tools |

Nobody here made an arithmetic error. The differences come from four choices that every ranking has to make.

## Choice one: which models are allowed in

LLM Leaders puts GPT-Ada first because Epoch AI has published results for it. We found no public price for that model, and most other sites do not list it. AIHOT's copy had not yet added Opus 5.6, which was only two days old.

A ranking can only sort the models it contains. Before you compare two lists, check that the same models appear on both.

## Choice two: what counts as good

Arena asks people which answer they like. Artificial Analysis asks whether a hard task was completed. Those are both sensible, and they often point in different directions.

In our data, [GPT-6.2 Sol](/models/gpt-6-2-sol) scores 54 on the Intelligence Index, yet it did not appear in the Arena Text top ten. Claude Opus 4.6, a much older model, did. People like how it writes, whatever the exam results say. We dig into this in [What Arena votes measure](/research/what-arena-votes-measure).

## Choice three: how to handle gaps

New models have few results. A site can leave them out, estimate the missing scores or rank them on what exists. BenchLeader ranked Opus 5.6 within a day, at 90.5 for its highest setting and 88.2 for the next one down. By 22 December, the second figure had settled at 87.6 as more data arrived.

> A new model's first score is a forecast. Treat the first two weeks of any ranking as provisional.

Vectofly's answer is to give no rank number until two boards have measured a model. That is a cautious choice, and it means we are sometimes late.

## Choice four: whether to admit a tie

BenchLM gave GPT-6.3 Astra 95.2 and Claude Fable 5.2 93.2, then said they share first place because their 90% intervals overlap. Many sites would have printed 1 and 2 and left it there.

Ties are common at the top. BenchLeader's leader had a margin of plus or minus five points and a lead of three. If a table shows ranks with no margins, small differences look firmer than they are.

## What the boards do agree on

The disagreement is mostly about order. The same small group fills the top of nearly every list: GPT-6.3 Astra, Claude Fable 5.2, Claude Opus 5.6, [Gemini 4 Neon](/models/gemini-4-neon) and Gemini 4 Carbon.

The two capability indexes we track agree closely with each other. Across the 17 models that have both an Intelligence Index score and an Epoch score, the rank correlation is 0.97, where 1.0 would be identical order. That is a small sample, but the two teams use very different methods, so the match is reassuring.

## A sensible way to use them

1. Pick the board closest to your work and note its top five.
2. Check that shortlist against one board that works differently.
3. Ignore the order of any models separated by less than the published margin.
4. Decide between them on cost, speed and your own test.

That routine takes ten minutes and survives most weekly reshuffles.
