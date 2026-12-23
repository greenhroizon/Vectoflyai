---
title: How to choose an AI model in an afternoon
seo: How to Choose an AI Model: A Practical Six-Step Test
description: A six-step method for picking the right model with 30 examples from your own work, a simple score sheet and no coding.
date: 2026-12-23
order: 19
topic: guides
alt: Many triangles narrow to three and then to one
source: Vectofly leaderboard | /leaderboard | Data read 23 December 2026
source: Vectofly methodology | /methodology | How the consensus score works
source: Artificial Analysis model leaderboard | https://artificialanalysis.ai/leaderboards/models | Cost per task, read 23 December 2026
faq: How many test examples do I need? | Thirty is enough to separate a good fit from a poor one. To tell apart two models that are nearly equal, you would need several hundred.
faq: How often should I repeat the test? | Every three to six months, or whenever a new model claims a clear improvement at your price. Keep the same examples so results stay comparable.
---
Leaderboards can cut forty models down to four. They cannot tell you which of the four suits your work. For that you need your own test, and it is easier than it sounds.

You will need a spreadsheet, 30 real examples and about three hours.

## Step 1: write down the job

One sentence, with a definition of success. Compare:

- "Use AI for customer support."
- "Draft a reply to a delivery complaint that is accurate, polite, under 120 words, and never promises a refund."

The second can be tested. If you cannot write a sentence like that, the project is not ready for a model yet.

## Step 2: set your limits

Before you look at any scores, decide what would rule a model out.

| Question | Example limit |
|---|---|
| Where may the data go? | EU servers only |
| How long can a user wait? | 5 seconds |
| What can each job cost? | $0.05 |
| Must it run on our own machines? | No |
| What must it read? | PDF scans and photos |

Doing this first saves you from falling for a model you cannot use.

## Step 3: make a shortlist of three

Open the [leaderboard](/leaderboard) and pick:

1. **The strongest model inside your limits.** This shows what is possible.
2. **The best value model.** In December 2026, [GPT-6.2 Sol](/models/gpt-6-2-sol) and [Gemini Helium](/models/gemini-helium) were natural choices.
3. **A cheap one.** You may be surprised. For simple jobs, a model scoring in the thirties can be plenty.

Three is enough. Testing ten takes a week and rarely changes the decision.

## Step 4: collect 30 examples

Take them from real work, not your imagination. Remove names and private details. Aim for:

- 20 ordinary cases
- 7 awkward ones: missing information, bad spelling, two questions at once
- 3 that should be refused or passed to a person

Write a short note on what a good answer must contain. Do this *before* you see any output, or you will talk yourself into whatever the model produced.

> The awkward ten decide it. Every model does well on the ordinary twenty.

## Step 5: run it blind

Give each model the same prompt and the same examples. Paste the answers into your sheet, hide which model wrote which, and shuffle them. Then score each one:

| Score | Meaning |
|---:|---|
| 2 | Could be used as it is |
| 1 | Needs a small edit |
| 0 | Wrong, or quicker to redo |

Ask a second person to score ten of them. If you disagree often, your definition of success is too vague. Fix that before you go on.

Blind scoring matters more than it seems. People rate an answer more kindly when they know it came from a famous name.

## Step 6: work out the real cost

For each model, add up what the runs cost and divide by the number of answers that scored 2. That is your cost per usable result. Then add the cost of people's time spent fixing the ones that scored 1.

Token prices can mislead badly here. Two models with the same price list can differ by nearly [seven times in cost per task](/research/token-price-is-not-task-cost).

## Reading the results

**One model clearly wins.** Use it.

**Two are close.** Choose the cheaper or faster one. With 30 examples, a gap of two or three answers is chance.

**All of them fail the same cases.** The problem is probably your prompt or missing information, not the model. Improve that and run it again.

**The cheap one is good enough.** Take the win. You can always send the hard cases to a stronger model.

## After you choose

Keep the 30 examples somewhere private and never post them online. They are now your own benchmark. When the next big release arrives, you can find out in an hour whether it matters to you.

Build your system so that switching is easy, too. Keep the model's name in one setting, not scattered through your code. In our data, some models were replaced by a better one at the same price within three months. The teams that benefit are the ones that can change without a rebuild.
