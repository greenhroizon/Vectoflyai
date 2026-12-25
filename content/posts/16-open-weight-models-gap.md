---
title: How far behind are open-weight models? It depends on the ruler
seo: Open-Weight vs Closed AI Models: The Gap in December 2026
description: On one index, the best open-weight models trail by 22 points. On another, they match closed models from three to six months earlier.
date: 2026-12-23
updated: 2026-12-25
note: Corrected on 25 December. We first described Kimi K3.2 Flash and MiniMax M4 as downloadable. Their makers have promised the weights, but we found no sign that either had been released. We have also added DeepSeek V4.1 Flash 1214, whose MIT licence we have now confirmed, and changed the section on cost to match.
order: 16
topic: rankings
alt: Two climbing paths, the second following the first a few steps behind
source: Artificial Analysis model leaderboard | https://artificialanalysis.ai/leaderboards/models | Scores and cost per task, read 23 December 2026
source: LLM Leaders | https://llmleaders.win/ | Epoch index values and release months, read 23 December 2026
source: Kimi K3.1 Pro: specs, price and open weights | https://www.yottalabs.ai/post/kimi-k3-1-pro-specs-price-open-weights-benchmarks | Used for the weights release, size and licence
source: MiniMax M4 is called open-weight | https://oneaiapikey.com/resources/blog/minimax-m4-open-weights-status | Used for the status of the MiniMax M4 weights
source: Moonshot launches Kimi K3.2 Flash | https://opentools.ai/news/kimi-k3-2-flash-pricing-benchmarks-open-weights | Search summary only; used for the status of the weights
source: Vi.ki AI leaderboards | https://ai.vi.ki/ai-leaderboards | Copy of the WebDev board of 22 December 2026
faq: Which open-weight model is best? | Kimi K3.1 Pro, with 43 on the Intelligence Index, is the strongest model we track whose weights you can download today. MiniMax M4 and Kimi K3.2 Flash score about the same, but their weights had been promised and not released when we last checked.
faq: Is running an open-weight model cheaper than using an API? | Only at steady, high volume. You pay for the hardware whether or not it is busy. For occasional use, an API that serves the same model is normally cheaper.
---
"How far behind are the open models?" is a question we get to by one route or another every time a new one is released, and it has at least three honest answers. One says they're a long way back. One says a few months. The third says that for some jobs they aren't behind at all.

First, a word on terms. An open-weight model is one whose trained innards have been published, so you can download it and run it on your own machines. A closed model lives on its maker's servers and you rent access. Whether to insist on the first kind is one of the bigger decisions a team can make about AI, and people often make it on the strength of a single chart.

## Measured in points

{{bars Intelligence Index, leading closed models and the best open-weight one | - | Claude Opus 5.6 (closed)=65, GPT-6.3 Astra (closed)=61, Gemini 4 Neon (closed)=59, Kimi K3.1 Pro (open)=43, DeepSeek V4.1 Flash 1214 (open)=38}}

On the Intelligence Index, the strongest model you can actually download is [Kimi K3.1 Pro](/models/kimi-k3-1-pro), with 43. [DeepSeek V4.1 Flash 1214](/models/deepseek-v4-1-flash-1214) is next with 38. The best closed model has 65.

Two others will join them if their makers keep their word. [MiniMax M4](/models/minimax-m4) and [Kimi K3.2 Flash](/models/kimi-k3-2-flash) score about the same, and both have been announced as open-weight. At the time of writing you can use them through their makers but, as far as we can find, you can't download either. We'd wait for the files before building a plan around them.

That's a big difference. To give it some scale, [GPT-6.1 Terra](/models/gpt-6-1-terra), which OpenAI sells as a budget option at a dollar in and five dollars out, scores 47. So by this measure the finest model you can own outright sits slightly below the cheap end of what you can rent.

If you stopped here you'd conclude that choosing open weights means accepting second-rate results. Plenty of people do stop here.

## Measured in months

Epoch AI's index lets us ask the question another way. Instead of asking how many points separate the two camps today, ask when closed models had the score that the best open one has now.

| Model | Type | Released | Epoch index |
|---|---|---|---:|
| Claude Opus 4.8 | Closed | May 2026 | 160 |
| GPT-5.6 Terra | Closed | July 2026 | 161 |
| **Kimi K3.1 Pro** | Open weights | October 2026 | 161 |
| GPT-5.6 Sol | Closed | July 2026 | 163 |
| Claude Fable 5 | Closed | June 2026 | 164 |

Kimi K3.1 Pro came out in October, with the weights following in early November, and has a score of 161. Claude Opus 4.8 had 160 in May. GPT-5.6 Terra had 161 in July. So the open model arrived somewhere between three and six months after closed ones reached the same level.

Put like that, the picture changes. If you were happy with what a leading closed model could do for you last summer, and a great many businesses were, you can now have something comparable on your own hardware.

Both measurements are correct. The front of the field is moving so fast that a short delay turns into a wide gap in points. It's like being half a lap behind a very quick runner. You're far back and you're also only a minute or so away.

One caution about the months: we're reading them off a single index with a few models near the line, so "three to six" is about as precise as we'd care to be.

## Measured by the job

Averages can hide a specialist. Arena's WebDev board asks two models to build the same small web app and has people choose the one they prefer. On the board dated 22 December, Kimi K3.2 Flash was in fifth place with 1,776. Below it were GPT-6 Astra, Gemini 4 Neon and Gemini 4 Carbon, all of them closed, and all of them well ahead of it on the Intelligence Index.

If its weights are published as promised, people who spend their days building web pages may find that the penalty for choosing open weights is close to zero.

This is the measurement that ought to carry the most weight in a real decision. Nobody needs a model that's good at everything. You need one that's good enough at what you do, and you can only find that out by trying it on what you do.

## A surprise about cost

Many people assume that open models are the economical choice. On the figures we have, that isn't a safe assumption.

| Model | Cost per task | Minutes per task | Index score |
|---|---:|---:|---:|
| Kimi K3.2 Flash (weights promised) | $1.54 | not listed | 43 |
| MiniMax M4 (weights promised) | $1.91 | 32.0 | 43 |
| Kimi K3.1 Pro | $4.59 | 40.5 | 43 |
| DeepSeek V4.1 Flash 1214 | $0.97 | not listed | 38 |
| GPT-6.1 Terra (closed) | $1.08 | 17.3 | 47 |
| GPT-6.2 Sol (closed) | $1.14 | 11.5 | 54 |

These are average costs for finishing one of the Artificial Analysis tasks, using each model through an API. Look at the bottom two rows. The most efficient closed models cost less per task than every model above them that scores in the forties, and they scored higher. DeepSeek is the exception on price. It undercuts them by a few cents, and gives up nine points or more to do it.

The likely reason is that they get to an answer with less writing, which [matters more than the price of each token](/research/token-price-is-not-task-cost). Whatever the cause, "we'll use open weights to save money" is a weaker argument than it was a year ago, at least if you're paying somebody else to host them.

Hosting them yourself is a different sum. The hardware costs the same whether it's busy or idle, so it can work out very well if you keep it running day and night, and very badly if you use it for an hour each morning. Before you buy anything, work out how many hours a day it would be occupied. Then halve that, because everyone overestimates.

## Reasons that have nothing to do with scores

The strongest arguments for open weights don't appear on any leaderboard.

The main one is control over data. If the model runs in your building, nothing leaves it. For a hospital, a law firm or a government department, that can end the discussion before anyone mentions points.

Then there's stability. A model you've downloaded will behave next year just as it does today. A rented one can be changed or withdrawn on the provider's schedule, and if you've spent months tuning your work around its habits, that's a real cost. Anyone who has had to requalify a system because a supplier retired a version will need no persuading.

You can also adapt it. With the weights in hand, a team that has the skills can train the model further on its own material, whether that's insurance claims, case notes or a regional language that the big companies have neglected.

And you're not tied to a single seller. If one hosting company puts its prices up, another can run the same model for you, and you won't have to rewrite a thing.

## Two things to check first

Read the licence, all of it. "Open weights" describes how the file is distributed and says nothing about what you're allowed to do with it. DeepSeek uses the MIT licence, which allows almost anything. Kimi K3.1 Pro adds conditions for very large businesses. Others limit commercial use or the number of users. Where our tables say "Check licence", it means we haven't confirmed the terms, and you should before building on it.

Then be realistic about size. The models at the top of the open rankings are very large. Kimi K3.1 Pro has 2.8 trillion parameters and takes up about 1.56 terabytes. It won't run on a laptop, and running it well takes serious machines and somebody who knows how to look after it. Smaller open models are much easier to live with, and they'll score well below the figures quoted here. When someone tells you that open models have caught up, ask which one they mean and what it's running on.

## What we'd advise

If you need control over your data, or stability, or the ability to adapt the model, choose open weights with a clear conscience. The quality is now good enough for a very large share of ordinary work, which wasn't true two years ago.

If you need the best result available, or the lowest cost for a solid mid-level one, the closed models currently have the better of it.

Lots of organisations will sensibly do both. They'll run an open model in-house for anything sensitive and for the high-volume routine work that keeps the hardware busy, and send the occasional hard problem to a rented one. If you build things so that the model can be swapped, you can move the line between the two whenever the numbers change.

And they will change. If the pattern on Epoch's index holds, something you can download next summer will match the closed models topping the charts this Christmas. We'd plan on the gap in months staying roughly where it is, and we wouldn't bet much on the gap in points.
