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
source: Vectofly: our own result for this article | /our-studies#token-price-is-not-task-cost | Method and result; worked out from public figures on 25 December 2026
---
**Invoice A.** GPT-6.2 Sol, one finished task: $1.14.

**Invoice B.** Claude Sonnet 5.6, one finished task: $7.89.

Both models charge two dollars per million tokens going in and ten dollars per million coming out. Same tasks, same tester, highest effort setting for each. If your project runs a few thousand of these a month, somebody is going to ask you about the difference, so let's go through the bill.

| Pair | Blended token price | Cost per task | Index score |
|---|---:|---:|---:|
| GPT-6.2 Sol | $4.00 | $1.14 | 54 |
| Claude Sonnet 5.6 | $4.00 | $7.89 | 59 |
| GPT-6.3 Astra | $16.00 | $8.06 | 61 |
| Claude Fable 5.2 | $16.00 | $32.63 | 62 |
| Mistral 5 Nano | $0.15 | $0.58 | 33 |
| Muse Ember 1.1 | $0.14 | $0.09 | 37 |

("Blended" means three input tokens to every output token, a common rule of thumb.) In each pair the token prices are the same or a cent apart. The task costs differ by factors of 6.9, 4.0 and 6.6.

The bottom pair is our favourite. [Muse Ember 1.1](/models/muse-ember-1-1) and [Mistral 5 Nano](/models/mistral-5-nano) are neighbours on any price list. Nano's jobs cost more than six times as much, and it scored four points lower.

In fairness to the expensive halves of the first two pairs, Sonnet beat Sol by five points and Fable beat Astra by one. Some of the extra money buys something. The question is whether you'd have agreed to it if you'd seen it written down.

## Line by line

You're billed for tokens, and the model decides how many it needs. Three charges tend to be bigger than people expect.

**Thinking.** Reasoning models work in a private notebook before they answer. You may never see the notes, but on most price lists you pay for them at the output rate, usually about five times the input rate. A model that thinks for 20,000 tokens and answers in 300 has, for billing purposes, written 20,300.

**Rereading.** An agent working step by step normally gets sent the whole conversation again at every step. By step forty it has been charged for the opening instructions forty times. Caching discounts soften this. They don't always apply automatically, so check.

**Second attempts.** A model that writes code, runs it, sees an error and fixes it is doing what you'd want, and producing the work twice.

You can sometimes work it out for yourself. Most providers report input, output and cached tokens separately. If output is most of the bill, the model is thinking or talking too much. If input is, you're sending too much, or sending it too often. Each has a different cure, and neither shows up when you look only at the total.

We can't tell you how these three add up for any particular model, because the published figures give only the total. What we can say is that two models with the same rates and very different totals must be behaving very differently in at least one of these ways.

**What we found when we ran the bill backwards.** Divide a model's cost per task by its blended token price and you get a rough idea of how many tokens' worth of billing each job swallowed. We did it for all 29 models with both figures, using the 25 December readings.

| Model | Million tokens' worth, per task |
|---|---:|
| GPT-6.2 Sol | 0.28 |
| GPT-6.1 Terra | 0.54 |
| GPT-6.3 Astra | 0.54 |
| *Middle of the 29* | *1.44* |
| Grok 4.7 | 5.36 |
| Claude Haiku 5.5 | 11.40 |

It's an approximation, since real jobs don't split three to one and caching muddies it. But the spread is forty-fold, from one end to the other. The three lightest are all from OpenAI. Haiku, with some of the cheapest tokens on the market, is the heaviest by a factor of two.

## Can you still use the price list?

Yes, with your eyes open. We have both figures for 29 models. Rank them by token price, rank them by task cost, and the lists broadly match, with a rank correlation of 0.86. Expensive tokens usually do mean expensive tasks.

It's the exceptions that cost you, and nothing on the price list marks them.

The trouble is with the exceptions, because you can't spot them from the price list. [Claude Haiku 5.5](/models/claude-haiku-5-5) is a good example. At ten cents in and fifty cents out, it looks like one of the great bargains, exactly a tenth of the price of [GPT-6.1 Terra](/models/gpt-6-1-terra). In the Artificial Analysis run, a task on Haiku cost $2.28 and a task on Terra cost $1.08. The model with tokens at a tenth of the price was twice as expensive to use, and it scored 13 points lower.

If all you did was sort by token price, you'd have chosen Haiku.

{{bars Cost per task for models scoring 54 to 55 | $ | GPT-6.2 Sol=1.14, Gemini Helium=3.80, Gemini 4 Carbon=8.80}}

This chart comes at it from the other direction. Fix the quality you need, then look at what it costs.

Three models, one score between them, and a bill that runs from $1.14 to $8.80.

## Your own invoice

Somebody else's average is a clue. Yours takes an afternoon:

- Gather 20 to 50 jobs that look like your real work, including a few of the annoying ones.
- Run each model at the effort setting you'd actually use. Testing at maximum and deploying at medium gives the wrong answer.
- Take the charge from the provider's usage page and not from your own estimate.
- Mark which results you'd accept. Divide the bill by *that* number.

The last step changes the answer more often than you'd think. Say model A costs $100 for 100 jobs and gets 90 right. Model B costs $60 and gets 50 right. On the invoice, B is 40% cheaper. Per usable result, A is $1.11 and B is $1.20, before you've paid anyone to find and fix B's fifty failures.

It's worth writing that figure down next to the token price and keeping both. Six months from now somebody will send round a price list with a cheaper model on it, and you'll be able to say straight away whether the comparison means anything.

One more number is useful if people have to repair the failures. Take the minutes it takes to fix a bad answer, multiply by what those minutes cost you, and add it to the bill for every result you rejected. For most office work, that sum is far larger than anything the AI provider charges. It's the reason a dearer model is so often the cheaper choice.

## If the total is too high

Try these before you change supplier, roughly in this order.

*Turn the effort down.* The last notch is [frequently poor value](/research/reasoning-effort-is-it-worth-it).

*Send less.* In agent work everything in the prompt is paid for again and again. Old tool results are the usual culprit, followed by a system prompt that has grown by a paragraph each time something went wrong.

*Split the work.* Send everything to a cheap model, check it automatically, pass only the failures up. If three-quarters of your jobs are easy, most of your spending moves to the cheap rate.

*Ask for less.* If you want a yes or no and a reason, say so. You're paying by the word.

## Small print

These costs come from one lab, on its own tasks, at each model's highest effort, so they're probably higher than you'd see in ordinary use and the order could shift at gentler settings. We're sure the effect is real and large. We're less sure of any single row.

We'd also be careful about our own pairs. We chose them because their token prices match, which makes the point easy to see. They aren't a random sample, and most models don't differ from their neighbours by a factor of six.

Our [cost calculator](/cost-calculator) works from token counts, so it shares the blind spot. Once you've a week of real usage, go back and type in the output figure from your logs.
