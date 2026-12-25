---
title: Token price is not task cost: the seven-fold gap between twins
seo: Token Price vs Task Cost: What AI Models Really Cost
description: Two models with identical token prices can differ by almost seven times in what a finished job costs. The reason is how much they write.
date: 2026-12-23
updated: 2026-12-25
note: Corrected on 25 December. For a few open-weight models we had used the lowest reseller price instead of the maker's own. We now use the maker's price, so one pair in the table and the correlation have changed.
order: 3
topic: cost-and-speed
alt: Two identical coins lead to bars of very different length
source: Artificial Analysis model leaderboard | https://artificialanalysis.ai/leaderboards/models | Cost per task and scores, read 23 December 2026
source: LLM Leaders price table | https://llmleaders.win/ | Token prices, read 23 December 2026
source: OpenRouter model catalogue | https://openrouter.ai/api/v1/models | Token prices, read 23 December 2026
faq: Why does a cheap model sometimes cost more? | Because it may need many more tokens to finish. Long reasoning, repeated attempts and lengthy answers are all billed, usually at the higher output rate.
faq: How do I work out cost per task for my own work? | Run 20 to 50 real examples, add up the total charge from the provider's usage report, and divide by the number of jobs that were done correctly.
---
Suppose you're comparing two AI models for a project, and you do the sensible thing and look up the price list. GPT-6.2 Sol: two dollars per million tokens going in, ten dollars per million coming out. Claude Sonnet 5.6: two dollars in, ten dollars out. Identical. You'd reasonably decide that price isn't going to settle this one.

Artificial Analysis ran both models through the same set of tasks at their highest effort setting. Sol averaged $1.14 for each finished task. Sonnet averaged $7.89.

That's a gap of almost seven times between two products with the same sticker. If your project involves a few thousand of these jobs a month, it's the difference between a rounding error and a line in the budget that someone will ask about.

## It isn't a one-off

| Pair | Blended token price | Cost per task | Index score |
|---|---:|---:|---:|
| GPT-6.2 Sol | $4.00 | $1.14 | 54 |
| Claude Sonnet 5.6 | $4.00 | $7.89 | 59 |
| GPT-6.3 Astra | $16.00 | $8.06 | 61 |
| Claude Fable 5.2 | $16.00 | $32.63 | 62 |
| Mistral 5 Nano | $0.15 | $0.58 | 33 |
| Muse Ember 1.1 | $0.14 | $0.09 | 37 |

We picked these pairs because the token prices are the same or very close, which makes the comparison easy to follow. ("Blended" here means a mix of three input tokens to one output token, a common rule of thumb.) Going down the table, the task costs differ by factors of 6.9, 4.0 and 6.6.

The last pair is the most striking. [Muse Ember 1.1](/models/muse-ember-1-1) and [Mistral 5 Nano](/models/mistral-5-nano) sit a cent apart on token price. Per task, Nano costs more than six times as much, and it scores four points lower. Nobody looking at a price page would guess that.

In fairness to Sonnet, it did score five points more than Sol, and Fable scored one more than Astra. Some of the extra money is buying something. The question is whether you'd have agreed to the deal if you'd seen it written down.

## Where the tokens go

You're billed for tokens, and the model decides how many it needs. Three things tend to drive that number up.

The first is thinking. Modern reasoning models work through a problem in a kind of private notebook before they give you an answer. You may never see those notes, but on most price lists you pay for them at the output rate, which in our data is usually about five times the input rate. A model that thinks for 20,000 tokens and answers in 300 is, for billing purposes, a model that wrote 20,300.

The second is rereading. When a model works as an agent, taking one step after another, it normally gets sent the whole conversation again at every step. By step forty it has been charged for the opening instructions forty times. Providers offer discounts for text they've recently seen, known as caching, and those can soften this a lot. They don't always apply automatically, so it's worth checking your bill.

The third is trying again. A model that writes some code, runs it, sees an error and fixes it is doing exactly what you'd want. It's also producing the work twice.

We can't tell you how these three add up for any particular model, because the published figures give only the total. What we can say is that two models with the same rates and very different totals must be behaving very differently in at least one of these ways.

## Is the price list useless, then?

No, and it would be silly to pretend otherwise. We have both a token price and a task cost for 29 models. Put them in order by each measure and the two lists broadly match, with a rank correlation of 0.86. If a model's tokens are expensive, its tasks usually are too.

The trouble is with the exceptions, because you can't spot them from the price list. [Claude Haiku 5.5](/models/claude-haiku-5-5) is a good example. At ten cents in and fifty cents out, it looks like one of the great bargains, exactly a tenth of the price of [GPT-6.1 Terra](/models/gpt-6-1-terra). In the Artificial Analysis run, a task on Haiku cost $2.28 and a task on Terra cost $1.08. The model with tokens at a tenth of the price was twice as expensive to use, and it scored 13 points lower.

If all you did was sort by token price, you'd have chosen Haiku.

{{bars Cost per task for models scoring 54 to 55 | $ | GPT-6.2 Sol=1.14, Gemini Helium=3.80, Gemini 4 Carbon=8.80}}

This chart makes the same point from the other direction. All three models score 54 or 55. If you only care about reaching that level, you can pay $1.14 or you can pay $8.80.

## Working out your own number

Somebody else's average is a clue, no more. Your tasks might be shorter, or need less reasoning, or lean heavily on documents that can be cached. Fortunately the real figure isn't hard to find.

Gather between 20 and 50 jobs that look like your actual work, and include a few of the annoying ones. Run each model you're considering at the effort setting you'd genuinely use, since testing at maximum and deploying at medium will give you the wrong answer. When you're done, ignore your own estimate of tokens and go to the provider's usage page, which will tell you what you were charged.

Then comes the step most people skip. Go through the results and mark which ones you'd accept. Divide the total bill by *that* number, not by the number of jobs you ran.

A quick example shows why. Say model A costs $100 for 100 jobs and gets 90 of them right. Model B costs $60 for the same 100 jobs and gets 50 right. On the invoice, B is 40% cheaper. Per usable result, A costs $1.11 and B costs $1.20, and that's before you've paid anyone to find and fix B's fifty failures. Once you include the staff time, it isn't close.

## Bringing the number down

If a task costs more than you'd like, changing model isn't the only lever, and it's often not the best one.

Turning down the effort setting is the easiest thing to try. Many jobs don't need the maximum, and the drop in cost can be steep. We looked at [what the higher settings really buy](/research/reasoning-effort-is-it-worth-it) and found the last notch is frequently poor value.

Trimming what you send helps too, especially in agent work, where everything in the prompt gets paid for again and again. Old tool results that nobody needs any more are a common culprit. So is a system prompt that has grown by a paragraph every time something went wrong.

You can also split the work. Send everything to a cheap model first, check the output automatically where you can, and pass only the failures to the expensive one. If three-quarters of your jobs are easy, most of your spending happens at the cheap rate.

And ask for shorter answers. If you want a yes or no and a reason, say so. Models left to themselves tend to be generous with words, and you're paying by the word.

## Reading the figures fairly

The task costs we've quoted come from one lab, using its own tasks, at each model's highest effort. They're likely to be higher than what you'd see in ordinary use, and the order could shift at gentler settings. We treat them as proof that the effect is real and large, and as a rough guide to which models are wordy.

Our [cost calculator](/cost-calculator) works from token counts, so it has the same blind spot as any price list. Use it for a first estimate. Then, once you've a week of real usage behind you, go back and type in the output figure from your logs. Given gaps like the ones above, that single correction could matter more than which supplier you choose.
