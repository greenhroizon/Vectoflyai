---
title: The value frontier: which AI models give the most for the money
seo: Best Value AI Models in December 2026
description: Only a handful of models offer the best score at their price. We plot all of them and show which popular choices are beaten on both counts.
date: 2026-12-23
order: 4
topic: cost-and-speed
alt: A stepped coastline with markers at each corner
source: Artificial Analysis model leaderboard | https://artificialanalysis.ai/leaderboards/models | Scores and cost per task, read 23 December 2026
source: LLM Leaders price table | https://llmleaders.win/ | Token prices, read 23 December 2026
source: OpenRouter model catalogue | https://openrouter.ai/api/v1/models | Token prices, read 23 December 2026
faq: What is the cheapest AI model that is still good? | By cost per task, GPT-6.2 Sol stands out, with 54 on the Intelligence Index for $1.14. If you need less capability, Muse Ember 1.1 scored 37 for about nine cents.
faq: What does the value frontier mean? | It is the set of models that nothing else beats on both price and score. Any model outside it has at least one rival that scores as well or better for less money.
---
Most AI models are not good value, and that is simple logic, not an insult. If another model scores higher and costs less, there is little reason to buy the first one. Remove every model that loses such a comparison and you are left with a short list that economists call the frontier.

We drew it twice, once by token price and once by the cost of a finished task. The two lists are quite different.

{{frontier}}

## The frontier by token price

| Model | Blended price per million | Intelligence Index |
|---|---:|---:|
| [DeepSeek V4.1 Flash 1214](/models/deepseek-v4-1-flash-1214) | $0.05 | 38 |
| [MiniMax M4](/models/minimax-m4) | $1.38 | 43 |
| [GPT-6.1 Terra](/models/gpt-6-1-terra) | $2.00 | 47 |
| [Gemini Helium](/models/gemini-helium) | $3.00 | 55 |
| [Claude Sonnet 5.6](/models/claude-sonnet-5-6) | $4.00 | 59 |
| [Claude Opus 5.6](/models/claude-opus-5-6) | $8.00 | 65 |

Six models from five developers. Three of them launched in the last week before we took these readings, which shows how quickly the line moves.

The jump from 43 to 55 costs only $1.62 more per million tokens. The step from 59 to 65 doubles the price. Those last few points are by far the most expensive.

## The frontier by cost per task

| Model | Cost per task | Intelligence Index |
|---|---:|---:|
| [Muse Ember 1.1](/models/muse-ember-1-1) | $0.09 | 37 |
| DeepSeek V4.1 Flash 1214 | $0.97 | 38 |
| GPT-6.1 Terra | $1.08 | 47 |
| [GPT-6.2 Sol](/models/gpt-6-2-sol) | $1.14 | 54 |
| Gemini Helium | $3.80 | 55 |
| [Gemini 4 Neon](/models/gemini-4-neon) | $7.52 | 59 |
| [GPT-6.3 Astra](/models/gpt-6-3-astra) | $8.06 | 61 |
| Claude Opus 5.6 | $11.56 | 65 |

This is the list we would use for budgeting. Sol appears here but not on the first list, because it is frugal with tokens. Sonnet 5.6 drops out by a whisker: Neon had the same score for $0.37 less.

> Going from 47 to 54 costs six cents a task. Going from 54 to 65 costs more than ten dollars.

If your work can be done by a model scoring in the mid-fifties, Sol's position is remarkable. Every step beyond it carries a much steeper price.

## Popular models that fall behind the line

**Claude Fable 5.2** scored 62 at $32.63 per task. Opus 5.6 scored 65 for about a third of that. Fable still leads Arena's agent index, so it may earn its fee on long jobs with tools.

**Gemini 4 Carbon** scored 55 at $8.80. Helium matched it for less than half the cost.

**Grok 4.7** scored 34 at $14.89, the second-highest task cost in our table.

**Muse Wonder** scored 40 at $7.83 per task. Its strength is Arena Text, where it ties for fourth, so it may suit writing more than analysis.

## When to ignore the frontier

Value charts leave out plenty of good reasons to choose a model:

- You need weights you can download and run in your own building.
- Your data must stay in one region or with one approved supplier.
- You need a particular input, such as video or audio.
- Reliability and support matter more than a few points on a test.
- The model performs well on your specific task, whatever its average.

A frontier is a good way to question a default. If your current model sits well behind the line, ask what you are getting for the difference. Sometimes there is a solid answer. Often, nobody has checked since the contract was signed.
