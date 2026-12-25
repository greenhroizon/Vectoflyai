---
title: Which AI admits it doesn't know? The answer may surprise you
seo: AI Hallucination Rates: Which Models Admit Ignorance
description: The model that knows the most also guesses the most when it's stuck. We turn two confusing hallucination figures into one you can use.
date: 2026-12-25
order: 1.02
topic: evaluation-science
alt: A grid of squares, most filled, some marked wrong and the rest left blank
source: AA-Omniscience v1.1 | https://artificialanalysis.ai/evaluations/omniscience | Definitions and top results, read 25 December 2026
source: Izzedo: What is the smartest AI right now? | https://www.izzedo.chat/blog/smartest-ai | Copy of the AA-Omniscience figures read on 22 December 2026
source: AI hallucination rate in 2026 | https://marketintelligencetools.com/reports/ai-hallucination-rate/ | Copy of figures read on 26 November 2026, and the comparison of tests
source: AA-Omniscience paper | https://arxiv.org/abs/2511.13029 | Used for scoring rules and limitations; describes the first version of the test
faq: Which AI model hallucinates the least? | On AA-Omniscience, Gemini 4 Carbon at medium effort and Gemini 4 Argon had the lowest rate, at 4%. Both also leave many questions unanswered, which is how they keep the rate down.
faq: Why do hallucination rates differ so much between websites? | They come from different tests that divide by different things. A rate for summarising a document cannot be compared with a rate for answering questions from memory.
---
Ask someone a question they can't answer and you'll learn something about them. Some people say "no idea". Some have a stab at it and tell you it's a stab. And some will look you in the eye and give you the wrong answer with complete assurance.

AI models have the same range of temperaments. There's a test that measures it, and the results don't line up with the usual rankings at all. The model that knows the most is also one of those most likely to bluff.

## Three thousand questions

The test is called AA-Omniscience and it's run by Artificial Analysis. It has 3,000 factual questions covering business, health, law, the humanities, science and software. No documents are provided and no searching is allowed. The model has to answer from memory or say that it can't.

What makes it interesting is the scoring. Each reply is counted as right, partly right, wrong, or not attempted. Declining to answer carries no penalty. Being wrong does. So there's a real reward for knowing where your knowledge runs out, which most tests don't offer.

Two figures come out of it, and they need careful handling.

*Accuracy* is the share of all the questions that the model gets right. That one's easy.

The *hallucination rate* is trickier. It looks only at the questions the model *didn't* get right, and asks how often it gave a wrong answer in place of a partial one or an admission. It's a measure of what the model does when it's stuck.

## The figure everybody misreads

Claude Fable 5.2 has a hallucination rate of 59%. Quoted by itself, that sounds appalling, as though more than half of what it says were made up.

It isn't. Fable got 79% of the questions right, the highest of any model. The 59% applies only to the remaining 21%. Multiply those together and you find that it gave wrong answers to about 12 questions in every hundred.

We've done that sum for a selection of models, because we think it's the number people are really after. Out of 100 questions, how many times would this thing have misled you?

| Model | Right | Wrong | Left blank or partial |
|---|---:|---:|---:|
| Claude Fable 5.2 | 79 | 12 | 9 |
| Claude Opus 5.6 | 76 | 7 | 17 |
| Claude Sonnet 5.6 | 72 | 10 | 18 |
| GPT-6.3 Astra | 65 | 20 | 15 |
| GPT-6.2 Sol | 62 | 21 | 17 |
| Gemini 4 Neon | 60 | 6 | 34 |
| Gemini 4 Carbon | 58 | 5 | 37 |
| Gemini Helium | 56 | 8 | 36 |
| Gemini 4 Hydrogen | 50 | 4 | 46 |
| Grok 4.7 | 43 | 11 | 46 |
| GPT-6 Luna | 40 | 47 | 13 |

These are our own calculations from published, rounded figures, so allow a point either way. Most models were tested at their highest setting, though Astra's figures are for the one below, and Gemini 4 Carbon's are for its high setting.

## Three personalities

Laid out like that, some characters emerge.

Google's models are the cautious ones. [Gemini 4 Carbon](/models/gemini-4-carbon) answered 58 questions correctly and only about five wrongly, and passed on or hedged the rest. At its medium setting, the hallucination rate drops to 4%, joint lowest of everything Artificial Analysis has tested. If it tells you something, it's usually right. You'll just hear "I'm not sure" a lot.

OpenAI's are bolder. [GPT-6.3 Astra](/models/gpt-6-3-astra) knows more than any of the Geminis, and it's wrong about 20 times in a hundred, roughly four times as often as Carbon. It would sooner have a go. GPT-6 Luna, a small and cheap model, is the extreme case: it gave more wrong answers than right ones.

Anthropic's newest pair fall in between and arguably get the best of both. [Claude Opus 5.6](/models/claude-opus-5-6) has the top overall score, 69 on a scale that adds a point for each right answer and takes one away for each wrong one. It knows nearly as much as Fable and misleads you a little over half as often.

That's an improvement on its predecessor, too. A month ago, Opus 5.5 was listed at 66% accuracy and a 50% hallucination rate, which works out at about 17 wrong answers in a hundred. Opus 5.6 is at seven.

## Clever doesn't mean honest

You might assume that better models would naturally be better at this. They aren't, or not reliably. The authors of the original paper said that overall intelligence didn't predict either strong knowledge or a low hallucination rate, and what we've seen since supports them.

Grok 4.7 is a nice example. It's 24th on the Intelligence Index, with 34 points, and it's more willing to admit ignorance than GPT-6.3 Astra, which has 61. [GPT-6.2 Sol](/models/gpt-6-2-sol) is one of our favourite models for value, and on this test it's among the more reckless.

It's a separate quality, then, and it seems to reflect a choice made in training as much as raw ability. Reward a model for attempting everything and it'll attempt everything. Reward it for holding back and it'll hold back, sometimes when it needn't have.

## Which kind do you want?

It depends on what happens after you get the answer.

If somebody's going to check it, you may prefer the bold sort. A writer looking for leads would sooner have twenty suggestions with a few duds than ten safe ones. So would someone brainstorming.

If nobody's going to check it, you want the cautious sort, and you should be prepared to put up with some shrugging. Think of a customer asking whether a product is safe for a nut allergy. "I can't confirm that, let me pass you to someone" is a fine answer. A confident wrong one could put somebody in hospital.

Most business uses are closer to the second kind than people admit, because checking is dull and tends to stop after a fortnight.

## Don't compare numbers from different tests

If you search for hallucination rates, you'll find figures all over the place, and it's easy to conclude that somebody's lying. Usually they're just measuring different things.

One older OpenAI model illustrates it well. On a test of whether it added unsupported claims when summarising a document, o4-mini had a rate of 18.6%. On a quiz about public figures, it was 48%. On a set of short factual questions, its error rate was 75%. It was the same model every time.

Summarising a page that's in front of you is much easier than recalling facts from memory. And dividing by all the questions gives a very different figure from dividing by only the ones it missed. Any headline rate that doesn't tell you the task and the denominator can be safely ignored.

This test has its own limits. The questions are all in English, and many of the sources are American or British. An AI wrote them, with people reviewing. And no searching was allowed, which isn't how many of us use these tools.

## Getting an honest answer out of any model

You can shift the odds in your favour, whichever model you use.

Give it permission. "If you aren't sure, say so" is a short sentence, and it tells the model that a shrug is acceptable. Many prompts imply the opposite.

Give it something to read. Every one of these models does better with the relevant document in front of it than from memory. If facts matter, attach the source or turn on search.

Ask how it knows. A request for the source of a claim won't guarantee the truth, since models can invent references as well, but it gives you something to check. Then check it.

And try it on questions with no good answer. Ask about a product you don't sell, or a clause that isn't in the contract. If your system makes something up, you've found the problem before your customers did. We'd put two or three of those into any [test set](/research/how-to-choose-an-ai-model).

We don't include this measure in our consensus score, because the full figures aren't available for enough models. We're tempted. For a lot of everyday jobs, knowing when to keep quiet is worth more than another couple of points on an exam.
