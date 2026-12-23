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
There are forty models on our leaderboard, and by the time you've finished reading about them there'll be forty-two. You could spend a month on the question of which to use. We'd suggest an afternoon.

What follows is a method you can carry out with a spreadsheet and some examples of your own work. No programming is needed, though it helps if somebody on the team can run the models in bulk. The aim isn't to find the best model in the world. It's to find one that does your job well at a price you can defend.

## Write the job down in one sentence

This takes five minutes and saves hours. Describe the task, and say what a good result looks like.

"Use AI for customer support" won't do, because you can't test it. Here's one that you can: "Draft a reply to a complaint about a late delivery that's accurate, polite, under 120 words, and never promises a refund."

You'll notice that the second version raises questions straight away. Accurate according to what? Does the model get to see the order history? Who decides if it's polite enough? It's much better to have those arguments now than after you've signed a contract.

If you find you can't write the sentence, that's useful to know. It probably means the project needs more thought before it needs a model.

## Decide what would rule a model out

Before you look at a single score, write down your limits.

| Question | Example limit |
|---|---|
| Where may the data go? | EU servers only |
| How long can a user wait? | 5 seconds |
| What can each job cost? | $0.05 |
| Must it run on our own machines? | No |
| What must it read? | PDF scans and photos |

Do this first, and be strict about the order. Once you've seen that a model is top of the charts, it's remarkably easy to persuade yourself that the data rules aren't all that rigid. Setting the limits in advance protects you from your own enthusiasm.

Some of these will shrink the field dramatically. If the model has to run on your own machines, you're looking at a handful of [open-weight options](/research/open-weight-models-gap), and most of what's written about the others can be ignored.

## Pick three

Now you can open the [leaderboard](/leaderboard). Choose three models, each for a different reason.

The first should be the strongest one inside your limits. You may not end up using it. Its job is to show you what's possible, so that when the others fall short you'll know whether the task is hard or the model is weak.

The second should be good value. At the time of writing, [GPT-6.2 Sol](/models/gpt-6-2-sol) and [Gemini Helium](/models/gemini-helium) are natural candidates, since both score in the mid-fifties on the Intelligence Index for a modest cost per task.

The third should be cheap, cheaper than you think you can get away with. This one surprises people. For sorting, tagging, extracting and simple drafting, a model scoring in the thirties is often perfectly adequate, and it might cost a tenth as much.

Resist the urge to test ten. It takes far longer, the results blur together, and the answer rarely changes.

## Collect thirty examples

Take them from real work. Invented examples are always too clean, because you unconsciously write the sort of thing you hope to receive.

Strip out names and anything private. Then aim for a mixture: about twenty ordinary cases, seven awkward ones, and three that the system ought to decline or hand to a person. For the complaints example, awkward might mean a customer who writes in two languages, one who's furious about something you didn't do, or one who asks three questions and mentions the late parcel only in passing.

For each, write a line or two on what a good answer has to include. Do this *before* you see any output. If you leave it until afterwards, you'll find yourself reasoning backwards from whatever the model gave you, and everything will look acceptable.

The awkward cases will do most of the deciding. Nearly any current model can handle the ordinary twenty.

## Run them blind

Give every model the same instructions and the same thirty examples. Copy the answers into your spreadsheet. Then get someone to hide which model wrote which, and shuffle the order.

| Score | Meaning |
|---:|---|
| 2 | Could be used as it is |
| 1 | Needs a small edit |
| 0 | Wrong, or quicker to redo |

Go through them one at a time and give each a mark out of two. Try not to agonise. If you're hesitating between a one and a two, it's a one.

Hiding the names matters more than people expect. We all have favourites, and an answer from a famous model gets the benefit of the doubt that the same answer from an unknown wouldn't. You'll probably guess a few correctly from the writing style. That's fine.

If you can, ask a colleague to mark ten of the same answers without seeing your scores. Compare notes. If you've disagreed on more than two or three, your definition of a good answer isn't clear enough yet. Fix that and mark again. It's annoying, and it's also the most valuable thing you'll do all afternoon, because the same confusion would have shown up later among your customers.

## Work out what a good answer costs

For each model, find what the thirty runs cost, using the provider's usage page and not your own estimate. Divide by the number of answers that scored two. That's your cost per usable result.

It won't match what the price list led you to expect. Two models with identical token prices can differ [by almost seven times](/research/token-price-is-not-task-cost) in what a finished job costs, because one of them writes so much more along the way.

Then think about the ones that scored one. Somebody has to fix those. If it takes three minutes each and you'll be doing a thousand a month, that's fifty hours of someone's time, and it'll dwarf the difference in API fees.

## Making the call

Often it's obvious. One model is clearly ahead, or the cheap one turns out to be good enough and you can all go home early.

If two are close, choose on cost or speed. With only thirty examples, a difference of two or three answers could easily be luck, so there's no point treating it as meaningful.

If all three stumble over the same cases, the model probably isn't the problem. Look at your instructions, or at what information you're giving it. A model can't quote a delivery date it was never told. Improve the prompt, then run those cases again before you spend more money on a bigger model.

And if the strongest model fails as well, take it seriously. Either the task needs breaking into smaller pieces or it needs a person.

## Keep the kit

When you're finished, save the thirty examples, the notes and the scores somewhere private, and don't ever post them online. You've just made a benchmark that nobody can have trained on, designed around your own business. Very few companies have one.

The next time a big release arrives with a wall of charts, you can find out in an hour whether it matters to you. We'd run it every few months in any case. Some models in our data have been replaced within three months by a better one from the same maker at the same price, and you'd want to know.

It also pays to build your system so that changing model is a one-line edit. Keep the name in a single setting. Avoid relying on quirks that only one model has. You're going to switch sooner or later, and the teams that enjoy it are those who planned for it.

None of this is sophisticated. It's roughly how you'd hire someone: decide what the job is, see a few candidates, give them a trial with real work, and choose the one who did it well. The only difference is that this time you can take the names off the applications.
