---
title: The value frontier: which AI models give the most for the money
seo: Best Value AI Models in December 2026
description: Only a handful of models offer the best score at their price. We plot all of them and show which popular choices are beaten on both counts.
date: 2026-12-23
updated: 2026-12-25
note: Corrected on 25 December. The first version used a reseller's price for DeepSeek V4.1 Flash and had no price for Grok 4.7. With the makers' own prices, Muse Ember 1.1 joins the token-price line and seven models are on it.
order: 4
topic: cost-and-speed
alt: A stepped coastline with markers at each corner
source: Artificial Analysis model leaderboard | https://artificialanalysis.ai/leaderboards/models | Scores and cost per task, read 23 December 2026
source: LLM Leaders price table | https://llmleaders.win/ | Token prices, read 23 December 2026
source: OpenRouter model catalogue | https://openrouter.ai/api/v1/models | Token prices, read 23 December 2026
faq: What is the cheapest AI model that is still good? | By cost per task, GPT-6.2 Sol stands out, with 54 on the Intelligence Index for $1.14. If you need less capability, Muse Ember 1.1 scored 37 for about nine cents.
faq: What does the value frontier mean? | It is the set of models that nothing else beats on both price and score. Any model outside it has at least one rival that scores as well or better for less money.
---
There's a simple test that eliminates most AI models from any shortlist. Take the one you're considering and ask whether anything else scores at least as well for less money. If something does, you'd need a specific reason to carry on.

Run that test on every model we track and only a handful survive. Economists have a name for the survivors, the efficient frontier, and it's a handy idea even if you never use the phrase. Everything on the line is a fair trade between price and quality. Everything behind it has at least one rival that beats it on one count without losing on the other.

{{frontier}}

The chart plots each model by its token price and its Intelligence Index score. It uses our latest readings, while the tables below are from 23 December, so a point or two may differ. We've shaded the area below the line because it's ground you can already reach for less.

## The line drawn by token price

| Model | Blended price per million | Intelligence Index |
|---|---:|---:|
| [Muse Ember 1.1](/models/muse-ember-1-1) | $0.14 | 37 |
| [DeepSeek V4.1 Flash 1214](/models/deepseek-v4-1-flash-1214) | $0.26 | 38 |
| [MiniMax M4](/models/minimax-m4) | $1.38 | 43 |
| [GPT-6.1 Terra](/models/gpt-6-1-terra) | $2.00 | 47 |
| [Gemini Helium](/models/gemini-helium) | $3.00 | 55 |
| [Claude Sonnet 5.6](/models/claude-sonnet-5-6) | $4.00 | 59 |
| [Claude Opus 5.6](/models/claude-opus-5-6) | $8.00 | 65 |

Seven models, from six different companies. If you'd assumed that one lab dominates at every price, this table is a corrective. Meta and DeepSeek own the bottom, MiniMax and OpenAI hold the lower middle, Google has a very strong entry in the mid-fifties, and Anthropic takes the top two places.

Notice how the spacing changes. Going from MiniMax M4 to Gemini Helium adds twelve points for an extra $1.62 per million tokens. Going from Sonnet 5.6 to Opus 5.6 adds six points and doubles the price. That's normal for a mature market. The first improvements are cheap, and the last few are where the money goes.

It's also a very young line. Three of the seven models had been out for less than a week when we took these readings. A version of this table from early December would have looked quite different, and one from February will too.

## The line drawn by what a job costs

Token prices leave out how many tokens a model gets through, which [turns out to matter enormously](/research/token-price-is-not-task-cost). So we drew the frontier again, using the average cost of finishing one of the Artificial Analysis tasks.

| Model | Cost per task | Intelligence Index |
|---|---:|---:|
| Muse Ember 1.1 | $0.09 | 37 |
| DeepSeek V4.1 Flash 1214 | $0.97 | 38 |
| GPT-6.1 Terra | $1.08 | 47 |
| [GPT-6.2 Sol](/models/gpt-6-2-sol) | $1.14 | 54 |
| Gemini Helium | $3.80 | 55 |
| [Gemini 4 Neon](/models/gemini-4-neon) | $7.52 | 59 |
| [GPT-6.3 Astra](/models/gpt-6-3-astra) | $8.06 | 61 |
| Claude Opus 5.6 | $11.56 | 65 |

If you're setting a budget, this is the version to use. It has eight models instead of seven, and a few things move around.

[GPT-6.2 Sol](/models/gpt-6-2-sol) appears from nowhere. On token price it's hidden behind Gemini Helium, which costs less and scores a point more. But Sol is thrifty. It gets through its tasks using so few tokens that it lands at $1.14 with a score of 54, and the next model up costs more than three times as much for one extra point.

Sonnet 5.6 drops off, though only just. Gemini 4 Neon reached the same score for 37 cents less per task, which is far too close to base a decision on. If you like Sonnet, carry on.

And the shape of the curve gets more extreme. You can go from 47 to 54 for six cents a task. Going from 54 to 65 costs you more than ten dollars. For any job that a mid-fifties model can handle, it's very hard to justify the climb.

## Some well-known names behind the line

Being off the frontier doesn't make a model bad. It means somebody has to explain why you're using it. Here are four that need explaining.

**Claude Fable 5.2** scored 62, second only to Opus 5.6, and charged $32.63 a task for it. That's nearly three times what Opus 5.6 cost for a higher score. The explanation, if there is one, is long autonomous work: Fable leads Arena's agent index, where Opus 5.6 has yet to appear. If that's your use, the premium might be reasonable. For anything else we'd want to see the argument.

**Gemini 4 Carbon** has been caught by its own family. It scored 55 at $8.80 a task, and Gemini Helium now does the same for $3.80. Carbon still rates very well with Arena's voters, sitting second on the text board, so there may be a case for it in customer-facing writing.

**Grok 4.7** scored 34 at $14.89 a task. That's the second-highest task cost in our table, for a score that several models match for around a dollar. The rate isn't to blame. At $2 in and $6 out, its tokens cost the same as Gemini Helium's on our usual mix, so the difference has to be how many of them it uses.

**Muse Wonder** is a curious one. It scored 40 at $7.83 per task, which looks poor. It's also tied for fourth place on Arena Text, level with Gemini 4 Neon. People like its writing a great deal. If that's what you need, the Intelligence Index is the wrong ruler for it.

## What a chart like this leaves out

We're fond of the frontier as a way of thinking, and we'd be doing you a disservice if we didn't list the things it ignores.

It assumes that the score measures what you care about. The Intelligence Index is a broad blend of difficult tasks. If you need translation into Marathi, or neat summaries of insurance claims, a model's position on this chart tells you only a little.

It treats every point as equal, when the difference between 37 and 43 might decide whether a job can be done at all, and the difference between 59 and 61 might be invisible to you.

It knows nothing about your constraints. Perhaps your data can't leave the country. Perhaps your company has approved two suppliers and that's that. Perhaps you need to run the thing on your own servers, in which case most of this list is closed to you and our [piece on open-weight models](/research/open-weight-models-gap) will be more use.

It also can't see what you've already built. Prompts, tests and habits grow up around a particular model, and moving them takes time that never appears on a price list. A saving of thirty cents a task is worth chasing at a hundred thousand tasks a month. At two hundred a month, it won't pay for the meeting where you discuss it.

And it's silent on reliability. A service that's cheap and brilliant and unavailable every other Tuesday is no bargain.

## How we'd use it

Treat the frontier as a question to put to your current choice, once a quarter or so. Find the model you're using. If it's on the line or close to it, move on with your day. If it's a long way behind, ask what you're getting in return.

Sometimes there's a good answer. It passed your security review. Your team knows its habits. It happens to be excellent at the one odd thing you do. Those are proper reasons, and switching has costs of its own.

Quite often, though, there isn't an answer. Somebody picked it in the spring, it worked, and nobody has looked since. In a market where three of the seven best-value models are less than a week old, that's an expensive way to stand still.

If you do decide to look around, start one step below where you think you need to be. Plenty of teams buy a 60-point model for a 50-point job. Test the cheaper one first on real examples and see whether anyone can tell the difference. If they can't, you've found your saving. If they can, you'll know exactly what the next step up is buying you.
