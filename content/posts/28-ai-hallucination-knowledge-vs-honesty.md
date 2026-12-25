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
source: Vectofly: our own result for this article | /our-studies#ai-hallucination-knowledge-vs-honesty | Method and result; worked out from public figures on 25 December 2026
---
Which would you rather have working for you?

- **A** gets 79 questions right out of a hundred, 12 wrong, and says "I'm not sure" to the rest.
- **B** gets 58 right, 5 wrong, and passes on 37.
- **C** gets 65 right, 20 wrong, and rarely admits to not knowing.

Have an answer in mind before you read on. They're real models.

A is Claude Fable 5.2. B is Gemini 4 Carbon. C is GPT-6.3 Astra, which leads most of the rankings you'll see, including ours.

The figures come from AA-Omniscience, a test of 3,000 factual questions run by Artificial Analysis. They cover business, health, law, the humanities, science and software. No documents are provided and no searching is allowed. The model has to answer from memory or say that it can't. Declining costs nothing and being wrong does, so there's a real reward for knowing where your knowledge runs out.

## The whole class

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

These are our own calculations from published, rounded figures, so allow a point either way. Most models were tested at their highest setting, though Astra's figures are for the one below, and Carbon's are for its high setting.

Read down the middle column first. That's how many times in a hundred the thing would have misled you.

[Claude Opus 5.6](/models/claude-opus-5-6) stands out. It knows nearly as much as Fable and misleads you a little over half as often, which gives it the top overall score: 69, on a scale that adds a point for each right answer and takes one away for each wrong one. A month ago its predecessor was giving about 17 wrong answers in a hundred. It gives seven.

Google's models are the cautious ones. If [Carbon](/models/gemini-4-carbon) tells you something, it's usually right, and at its medium setting the hallucination rate drops to 4%, joint lowest of everything tested.

OpenAI's are bolder. GPT-6 Luna, a small and cheap model, is the extreme case: it gave more wrong answers than right ones.

## A number to be careful with

If you've read that Fable "hallucinates 59% of the time", this is where it came from, and it doesn't mean what it seems to.

The hallucination rate looks only at the questions a model *didn't* get right, and asks how often it gave a wrong answer in place of a partial one or an admission. Fable got 79% right. The 59% applies to the remaining 21%. Multiply them and you get about 12 wrong answers in a hundred.

It's a good measure of what a model does when it's stuck. It's a terrible measure of how often it's wrong, and it's nearly always quoted as one.

Different tests make it worse. One older OpenAI model, o4-mini, had a rate of 18.6% when summarising a document, 48% on a quiz about public figures, and an error rate of 75% on a set of short factual questions. It was the same model every time. Any headline rate that doesn't tell you the task and what it was divided by can be safely ignored.

## Isn't this just intelligence again?

No, and that's what we find interesting. The authors of the original paper said that overall intelligence didn't predict either strong knowledge or a low hallucination rate, and what we've seen since supports them.

Grok 4.7 is 24th on the Intelligence Index with 34 points, and it's more willing to admit ignorance than Astra, which has 61. [GPT-6.2 Sol](/models/gpt-6-2-sol) is one of our favourite models for value, and here it's among the more reckless.

It looks like a choice made in training as much as raw ability. Reward a model for attempting everything and it'll attempt everything. Reward it for holding back and it'll hold back, sometimes when it needn't have.

That's awkward for anyone who ranks models, us included. A single league table suggests that the one at the top is the one to trust. On this test, the model that leads our own table is wrong about three times as often as the one directly beneath it.

## So, A, B or C?

It depends on what happens after you get the answer.

*If somebody will check it,* A or even C is fine. A writer looking for leads would sooner have twenty suggestions with a few duds than ten safe ones.

*If nobody will,* you want B, and you should be prepared to put up with some shrugging. Think of a customer asking whether a product is safe for a nut allergy. "I can't confirm that, let me pass you to someone" is a fine answer. A confident wrong one could put somebody in hospital.

*If you can't decide,* you're probably in the second group. Most business uses are closer to it than people admit, because checking is dull and tends to stop after a fortnight.

And if you'd like most of A's knowledge with something close to B's manners, that's Opus 5.6.

We tried to settle it with a price. Give each model a point for a right answer and take away a penalty for a wrong one, then keep raising the penalty.

| A wrong answer costs | Winner | GPT-6.3 Astra finishes |
|---|---|---|
| Nothing | Claude Fable 5.2 | 4th of 11 |
| 1 point | Claude Opus 5.6 | 8th |
| 5 points | Claude Opus 5.6 | 9th |
| 10 points | Gemini 4 Hydrogen | 9th |

Hydrogen knows less than almost anything else on the list, and when mistakes are dear enough it's the best of the lot. We don't think there's a right penalty. There's yours, and it's worth writing down before you choose.

## Making any of them more honest

You can shift the odds whichever you choose.

Give it permission. "If you aren't sure, say so" is a short sentence, and many prompts imply the opposite.

Give it something to read. Every one of these models does better with the relevant document in front of it than from memory. If facts matter, attach the source or turn on search.

Ask how it knows. A request for the source won't guarantee the truth, since models can invent references as well, but it gives you something to check. Then check it.

Then ask it something with no good answer: a product you don't sell, a clause that isn't in the contract. If your system makes something up, you've found the problem before your customers did. Put two or three of those into any [test set](/research/how-to-choose-an-ai-model).

## Limits, and why it isn't in our score

The questions are all in English, and many of the sources are American or British. An AI wrote them, with people reviewing. And no searching was allowed, which isn't how many of us use these tools. A model that guesses badly from memory may do perfectly well with a search box.

We don't count this measure in our consensus score, because the full figures aren't available for enough models. We're tempted. When a customer is on the other end, knowing when to keep quiet is worth more than another couple of points on an exam.
