---
title: Opus 5.6 or GPT-6.3 Astra? What December's results really show
seo: Claude Opus 5.6 vs GPT-6.3 Astra: December 2026 Results
description: Two flagship models arrived ten days apart and split the leaderboards. Here is what each one has proved so far, and what is still missing.
date: 2026-12-23
updated: 2026-12-25
note: The missing results have started to arrive. This article describes the position on 23 December. For the new Epoch, WebDev and agent scores, read [Four days of Opus 5.6](/research/claude-opus-5-6-first-independent-results).
order: 1.05
topic: rankings
alt: Two peaks of different heights on a chart, one with a single marker and one with several
source: Artificial Analysis model leaderboard | https://artificialanalysis.ai/leaderboards/models | Scores, cost, time and latency, read 23 December 2026
source: Vi.ki AI leaderboards | https://ai.vi.ki/ai-leaderboards | Copy of the Arena Text board of 21 December and WebDev board of 22 December
source: BenchLeader | https://www.benchleader.com/ | Release dates, output speed and its own index, read 22 December 2026
source: Epoch AI benchmarks | https://epoch.ai/benchmarks | Capabilities Index leader and news item of 15 December
faq: Is Claude Opus 5.6 better than GPT-6.3 Astra? | On the Artificial Analysis Intelligence Index, yes: 65 against 61. Astra leads both Arena boards and has a higher confirmed place on Epoch's index, where Opus 5.6 had no result when we checked.
faq: Which one is cheaper? | Opus 5.6 costs half as much per token. In the Artificial Analysis test, Astra still cost less per finished task, at $8.06 against $11.56.
---
For about ten days in December, the question of who made the best AI model had a tidy answer. OpenAI released GPT-6.3 Astra on the 11th, and it went to the top of both of Arena's main public voting boards. Epoch AI, which runs one of the more careful capability indexes, reported on the 15th that Astra had moved into first place there too. If you were writing a buying guide that week, you could have finished it before lunch.

Then Anthropic shipped Claude Opus 5.6 on 21 December. It scored 65 on the Artificial Analysis Intelligence Index, four points clear of Astra, at half of Astra's token price. The tidy answer was gone.

So which one should you use? We think the evidence points to Astra as the safer general choice today and Opus 5.6 as the more interesting bet. But those two words, "today" and "bet", are carrying a lot of weight, and it's worth seeing why.

## What each model has on its record

| Measure | Claude Opus 5.6 | GPT-6.3 Astra |
|---|---:|---:|
| Intelligence Index | 65 | 61 |
| Epoch Capabilities Index | No result yet | 175 |
| Arena Text | No result yet | 1,552 |
| Arena WebDev | No result yet | 1,939 |
| Cost per task | $11.56 | $8.06 |
| Minutes per task | 26.0 | 16.5 |
| Price per million tokens, in and out | $4 / $20 | $8 / $40 |

Look at the column for Opus 5.6 before you look at the numbers. Three rows say there's no result, and the reason is dull: the model had been public for two days when we collected this. Arena needs thousands of people to compare a model against its rivals before it will publish a rating. Epoch builds its index from many outside benchmarks, and most of those hadn't been run on Opus 5.6 yet.

An empty cell tells you nothing about quality. It does tell you how much of the story is still missing. Astra has been tested in five different ways by three organisations and came out near the top each time. Opus 5.6 has sat one exam and done brilliantly.

There's one extra piece of evidence in its favour. BenchLeader, a site that blends 78 published benchmarks into its own index, also put Opus 5.6 first on 22 December, with 87.6. The site prints a margin of plus or minus five points beside that figure. Claude Fable 5.2 and Claude Sonnet 5.6 are tied behind it on 84.6, comfortably inside the margin, so it would be a stretch to call this a second clear win.

## The case for Opus 5.6

A four-point lead on the Intelligence Index is bigger than it sounds. First and fifth place on that board are only six points apart, so a single release has opened up two-thirds of that distance over its nearest rival from another company.

What stands out more is the price. [Opus 5.6](/models/claude-opus-5-6) costs $4 per million input tokens and $20 per million output, exactly what [Opus 5.5](/models/claude-opus-5-5) cost. The older model scored 55. Ten points for no change to the price list is the biggest step between two consecutive releases anywhere in our data. Sonnet 5.6, which came out the same day, gained seven on the same terms.

If you already pay for Opus 5.5, that makes the upgrade an easy thing to test. You change one line of configuration, your token rate stays put, and if the new model turns out worse on your work you change the line back.

## The case for Astra

[GPT-6.3 Astra](/models/gpt-6-3-astra) has something Opus 5.6 can't have yet, which is a track record across different kinds of judge.

The number we'd point to first is its Arena WebDev score. On that board, two models are asked to build the same web app and people pick the one they like better. Astra has 1,939. Second place, Opus 5.5, has 1,820. To see how odd that is, consider that the models in second and tenth place are separated by just 64 points. Everyone else is bunched together, and Astra is off by itself.

On Arena Text, where people compare ordinary chat answers, the lead is smaller but real: 1,552 against 1,528 for Gemini 4 Carbon. On Epoch's index it has 175, second only to an entry listed as GPT-Ada, for which we've found no public price.

A model that wins with voters and with exam-setters is unusual. Plenty of models manage one or the other.

## Why the pricier model can cost less

Here's the part that catches people out. Astra's tokens cost twice as much as Opus 5.6's. Yet when Artificial Analysis ran its task set, Astra came out cheaper to use.

{{bars Cost to complete one Artificial Analysis task | $ | GPT-6.3 Astra=8.06, Claude Opus 5.6=11.56, Claude Fable 5.2=32.63}}

It finished each task for $8.06 on average, about 30% less than Opus 5.6, and took roughly 16 minutes against 26. The published figures don't break the bill down, but there's really only one way that can happen: Astra must be getting to its answers with far fewer tokens. A model that charges double but writes a third as much still saves you money.

Claude Fable 5.2 shows the opposite case. It has the same token price as Astra and cost four times as much per task.

Be careful how far you take this. The figures come from runs at the highest effort setting, on somebody else's tasks. If you ask short questions at a low setting, the token price will dominate and Opus 5.6 will probably be the cheaper of the two. We went into the arithmetic in [a separate piece on token price and task cost](/research/token-price-is-not-task-cost), because it affects nearly every comparison you'll make.

## How we'd choose

Suppose you run a small agency that builds websites for clients. We'd start with Astra and not lose sleep over it. The WebDev lead is large, it was measured on work that looks like yours, and the output will be judged by eye, which is what those voters did.

Suppose instead you do analysis: long documents, awkward questions, answers that have to be right before anyone cares whether they read well. We'd put Opus 5.6 at the top of the list to test. It has the best score available on hard mixed tasks, and if you run it at a moderate effort setting its lower token price should work in your favour.

And if you have something in production on Opus 5.5 or GPT-6.2 Astra that's working, there's a respectable argument for doing nothing until January. The missing Arena and Epoch results ought to arrive over the next few weeks. Waiting costs you very little, and you'll be deciding with five results on each side instead of one.

Whatever you pick, spend an hour on a small test of your own first. Twenty or thirty examples from real work will tell you more than the four points between these two. Our [guide to choosing a model](/research/how-to-choose-an-ai-model) sets out a way to do it with a spreadsheet.

## What would change our minds

We've marked Opus 5.6 as provisional on the [leaderboard](/leaderboard) and given it no rank. That follows a rule we apply to every model: two boards or no number. It isn't a comment on this one.

Three things would settle the matter. If Opus 5.6 passes 1,900 on Arena WebDev, Astra loses its clearest advantage. If it reaches the mid-170s on Epoch's index, the Intelligence Index result starts to look like the rule and not the exception. And if independent coding boards show the same jump over Opus 5.5 that Artificial Analysis found, the price argument becomes very hard to resist.

It could go the other way. New models sometimes post one excellent score and then settle into the pack, and nobody should be embarrassed when it happens. That's what the second and third tests are for.

Until then, the fair summary is that Astra has earned its place and Opus 5.6 has made a very good first impression. We'll update this page when the evidence does.
