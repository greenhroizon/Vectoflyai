---
title: How to choose an AI model in an afternoon
seo: How to Choose an AI Model: A Practical Six-Step Test
description: A six-step method for picking the right model with 30 examples from your own work, a simple score sheet and no coding.
date: 2026-12-23
updated: 2026-12-25
order: 19
topic: guides
alt: Many triangles narrow to three and then to one
source: Vectofly leaderboard | /leaderboard | Data read 23 December 2026
source: Vectofly methodology | /methodology | How the consensus score works
source: Artificial Analysis model leaderboard | https://artificialanalysis.ai/leaderboards/models | Cost per task, read 23 December 2026
faq: How many test examples do I need? | Thirty is enough to separate a good fit from a poor one. To tell apart two models that are nearly equal, you would need several hundred.
faq: How often should I repeat the test? | Every three to six months, or whenever a new model claims a clear improvement at your price. Keep the same examples so results stay comparable.
source: Vectofly: our own result for this article | /our-studies#how-to-choose-an-ai-model | Method and result; worked out from public figures on 25 December 2026
---
Forty-odd models, one afternoon, a spreadsheet, and no programming. Here's how the day goes.

**1:00. Write the job in one sentence.**

"Use AI for customer support" can't be tested. This can: "Draft a reply to a complaint about a late delivery that's accurate, polite, under 120 words, and never promises a refund."

It raises questions straight away. Accurate according to what? Does the model get to see the order history? Have those arguments now and not after you've signed a contract. If you can't write the sentence, the project needs more thought before it needs a model.

Here's another pair, from a different office. "Summarise our meetings" is hopeless. "From a transcript, list every decision, who owns it and the date it's due, and say so if any of the three is missing" is something you could mark with a pencil. Notice that the good version tells the model what to do when the information isn't there. Leave that out and you'll get a confident guess.

**1:15. Write down what would rule a model out.**

| Question | Example limit |
|---|---|
| Where may the data go? | EU servers only |
| How long can a user wait? | 5 seconds |
| What can each job cost? | $0.05 |
| Must it run on our own machines? | No |
| What must it read? | PDF scans and photos |

Do it before you look at a single score. Once you've seen that a model is top of the charts, it's remarkably easy to persuade yourself that the data rules aren't all that rigid.

Some of these will shrink the field dramatically. If the model has to run on your own machines, you're looking at a handful of [open-weight options](/research/open-weight-models-gap), and most of what's written about the others can be ignored. That's a relief, frankly.

**1:30. Pick three.**

Open the [leaderboard](/leaderboard), or let the [model finder](/model-finder) apply your limits for you.

- *The strongest* inside your limits. You may not use it. Its job is to show whether the task is hard or the others are weak.
- *A good-value one.* [GPT-6.2 Sol](/models/gpt-6-2-sol) and [Gemini Helium](/models/gemini-helium) are natural candidates.
- *A cheap one*, cheaper than you think you can get away with. For sorting, tagging and simple drafting, a model scoring in the thirties is often perfectly adequate, and it might cost a tenth as much.

Resist the urge to test ten. The results blur together and the answer rarely changes.

**1:45. Collect thirty real examples.**

Invented ones are always too clean. Strip out names and anything private, then aim for about twenty ordinary cases, seven awkward ones, and three the system ought to decline or hand to a person. Awkward might be a customer who writes in two languages, or one who asks three questions and mentions the late parcel only in passing.

For each, write a line on what a good answer has to include. Do this *before* you see any output, or everything will look acceptable.

The three it should refuse are the ones people forget, and they catch more problems than any other group. Ask about a product you don't sell. Send a complaint that's really for another company. If the model cheerfully makes something up, you've found that out in a spreadsheet and not from a customer.

**2:45. Run them.**

Same instructions, same thirty examples, every model. Copy the answers into the spreadsheet. Get someone to hide which model wrote which and shuffle the order.

Resist the temptation to improve the instructions for one model and not the others. If you spot a problem with the prompt, fix it for all three and run them all again. Otherwise you'll be testing how much attention you paid to each.

**3:00. Tea.** You've earned it, and it helps to come to the marking fresh.

**3:15. Mark them blind.**

| Score | Meaning |
|---:|---|
| 2 | Could be used as it is |
| 1 | Needs a small edit |
| 0 | Wrong, or quicker to redo |

If you're hesitating between a one and a two, it's a one.

Hiding the names matters more than people expect. An answer from a famous model gets a benefit of the doubt that the same answer from an unknown wouldn't.

**4:00. Get a second opinion.**

Ask a colleague to mark ten of the same answers without seeing your scores. If you disagree on more than two or three, your definition of a good answer isn't clear enough. Fix it and mark again. It's annoying, and it's the most valuable thing you'll do all day, because the same confusion would have shown up later among your customers.

**4:30. Work out what a good answer costs.**

Take what the thirty runs cost from the provider's usage page. Divide by the number that scored two. It won't match what the price list led you to expect, since models with identical token prices can differ [by almost seven times](/research/token-price-is-not-task-cost).

Then think about the ones. If each takes three minutes to fix and you'll do a thousand a month, that's fifty hours of someone's time.

Suppose the three models cost you 40 cents, $1.10 and $6 for thirty runs, with 18, 27 and 28 usable answers. That's about two cents, four cents and 21 cents per usable result. At a thousand jobs a month the first would leave you 400 to redo, the second 100 and the third 67. Put a price on your colleagues' time and the middle one probably wins. (Those are invented figures, to show the sum.)

**4:45. Decide.**

*One is clearly ahead, or the cheap one is good enough.* Go home early.

*Two are close.* Choose on cost or speed. With thirty examples, a difference of two or three answers could easily be luck.

*All three stumble over the same cases.* It probably isn't the model. Look at your instructions, or at what you're giving it. A model can't quote a delivery date it was never told.

*Even the strongest fails.* Break the task into smaller pieces, or give it to a person.

Whatever you decide, write two sentences saying why. "We chose the second model because it was nearly as good as the first at a fifth of the cost, and it failed only on mixed-language complaints." In six months nobody will remember, and whoever reopens the question will be grateful.

*How far can you trust thirty?* We simulated this afternoon 20,000 times to find out.

| True quality of the two models | Thirty examples pick the right one | A hundred | Three hundred |
|---|---:|---:|---:|
| 90% good vs 60% good | 99.6% | 100% | 100% |
| 90% vs 80% | 82% | 97% | 100% |
| 85% vs 80% | 64% | 81% | 94% |

Thirty is plenty for telling good from poor. For telling good from slightly better, it's only somewhat better than a coin, and you're right to choose on cost.

**5:00. Save everything.**

Keep the examples, notes and scores somewhere private and never post them online. You've just made a benchmark nobody can have trained on, designed around your own business. Very few companies have one.

Next time a big release arrives with a wall of charts, you can find out in an hour whether it matters to you. Put a date in the calendar for three months from now either way. And keep the model's name in a single setting, so that changing it is a one-line edit. You're going to switch sooner or later.
