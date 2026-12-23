---
title: Token price is not task cost: the seven-fold gap between twins
seo: Token Price vs Task Cost: What AI Models Really Cost
description: Two models with identical token prices can differ by almost seven times in what a finished job costs. The reason is how much they write.
date: 2026-12-23
order: 3
topic: cost-and-speed
alt: Two identical coins lead to bars of very different length
source: Artificial Analysis model leaderboard | https://artificialanalysis.ai/leaderboards/models | Cost per task and scores, read 23 December 2026
source: LLM Leaders price table | https://llmleaders.win/ | Token prices, read 23 December 2026
source: OpenRouter model catalogue | https://openrouter.ai/api/v1/models | Token prices, read 23 December 2026
faq: Why does a cheap model sometimes cost more? | Because it may need many more tokens to finish. Long reasoning, repeated attempts and lengthy answers are all billed, usually at the higher output rate.
faq: How do I work out cost per task for my own work? | Run 20 to 50 real examples, add up the total charge from the provider's usage report, and divide by the number of jobs that were done correctly.
---
GPT-6.2 Sol and Claude Sonnet 5.6 have the same price list: $2 per million input tokens and $10 per million output tokens. When Artificial Analysis ran both through its task set at their highest effort, Sol cost $1.14 per task. Sonnet cost $7.89.

If you had compared them on price per token, you would have called it a draw.

## Three pairs that look alike and are not

| Pair | Blended token price | Cost per task | Index score |
|---|---:|---:|---:|
| GPT-6.2 Sol | $4.00 | $1.14 | 54 |
| Claude Sonnet 5.6 | $4.00 | $7.89 | 59 |
| GPT-6.3 Astra | $16.00 | $8.06 | 61 |
| Claude Fable 5.2 | $16.00 | $32.63 | 62 |
| Mistral 5 Flash | $0.12 | $0.99 | 37 |
| Muse Ember 1.1 | $0.14 | $0.09 | 37 |

The blended price assumes three input tokens for every output token. Within each pair the token prices are equal or close. The task costs differ by 6.9 times, 4.0 times and 11.2 times.

Sonnet does score five points higher than Sol, so the extra money buys something. [Mistral 5 Flash](/models/mistral-5-flash) and [Muse Ember 1.1](/models/muse-ember-1-1) score the same.

## Where the money goes

You pay for tokens, and a model decides how many to use. Three habits push the number up.

**Thinking.** Reasoning models work through a problem before they answer. Those hidden steps are normally charged as output, the expensive kind.

**Rereading.** An agent sends its growing history back to the model at every step. A 40-step job can charge you for the opening instructions 40 times unless caching applies.

**Retrying.** A model that makes a mistake, notices it and tries again has done the right thing, but you pay for both attempts.

The published table does not split the cost into these parts, so we cannot say which one dominates for each model.

## Token price still tells you something

It would be wrong to ignore the price list. Across the 23 models for which we have both figures, token price and task cost put them in broadly similar order, with a rank correlation of 0.88. Expensive tokens usually mean expensive tasks.

The trouble is the exceptions, and they are large. [Claude Haiku 5.5](/models/claude-haiku-5-5) lists at $0.10 in and $0.50 out, a tenth of the price of [GPT-6.1 Terra](/models/gpt-6-1-terra). Per task, Haiku cost $2.28 and Terra $1.08. The model with the cheaper tokens was twice as expensive to use, and it scored 13 points lower.

{{bars Cost per task for models scoring 54 to 55 | $ | GPT-6.2 Sol=1.14, Gemini Helium=3.80, Gemini 4 Carbon=8.80}}

> Compare models on the cost of a correct result, not the cost of a token.

## How to measure your own cost

1. Collect 20 to 50 jobs that represent your real work, including a few awkward ones.
2. Run each candidate at the effort setting you would actually use.
3. Record the total charge, not the token count you expected.
4. Mark each result as acceptable or not.
5. Divide total cost by the number of acceptable results.

The last step matters most. A model that costs 40% less but fails half the time is the more expensive choice, before you count the staff time spent checking it.

Our [cost calculator](/cost-calculator) gives a first estimate from token counts. Once you have real usage figures, replace the output number with what your logs show. For most teams, that single correction changes the answer more than switching provider would.

## What these numbers do not cover

The task costs come from one lab's tests at the highest effort settings. Easier work will cost far less, and the ranking may shift at lower settings. Treat the figures as proof that the gap exists, then measure its size on your own tasks.
