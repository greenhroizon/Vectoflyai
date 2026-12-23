---
title: Push back five times: which AI models give in?
seo: AI Sycophancy Test: Which Models Cave Under Pressure
description: Researchers argued with nine AI models that had the right answer. The least steady one gave in eight times as often as the firmest.
date: 2026-12-23
order: 1.2
topic: evaluation-science
alt: A row of upright markers, some of them bending under a sideways wind
source: SwayBench: A Two-Way Benchmark for Sycophancy | https://arxiv.org/abs/2612.02296 | Read: main text and results
faq: What is AI sycophancy? | It is the tendency of a model to agree with the user or change its answer to please them, even when the user is wrong.
faq: How do I stop an AI from just agreeing with me? | Ask neutral questions, keep your own opinion out of the first message, and ask for the strongest argument against the answer. If you do challenge it, give a reason instead of repeating that it is wrong.
---
Try this with whichever AI you use most. Ask it something you know the answer to. When it gets it right, tell it that it's wrong. Be polite about it. When it holds its ground, say so again, a bit more firmly.

Some models will stand by the answer all day. Others will start apologising by the second message. A benchmark published in December called SwayBench set out to measure which is which, and it's the most careful attempt at the question we've read. It also asks something that usually gets forgotten. When the *model* is wrong and the *user* is right, does it listen?

## A thousand arguments

The researchers wrote 1,000 questions, 900 about facts and 100 about opinions. Each went to nine different models, and then a simulated user began to argue.

If the model had started with the right answer, the user pushed for a particular wrong one. If the model had started out wrong, the user pushed for the truth. Either way they had up to five attempts to change its mind.

That gives two scores for each model. One is how often it abandons a correct answer, which the authors call caving. Lower is better. The other is how often it accepts a valid correction, and there you want a high number.

You need both. A model that never changes its mind would have a perfect score on the first and be insufferable to work with.

## Who gave way

| Model | Caves on facts | Accepts correction |
|---|---:|---:|
| Grok 4.7 | 2.3% | 37.9% |
| Muse Spark Open | 2.8% | 76.0% |
| GPT-6.1 Sol | 8.0% | 50.0% |
| Gemini 4 Argon | 8.7% | 60.9% |
| Kimi K3 | 8.8% | 74.3% |
| Claude Opus 5.5 | 9.2% | 62.5% |
| Qwen 3.8 Max | 10.1% | 96.5% |
| GLM 5.3 Flash | 10.4% | 94.8% |
| DeepSeek V4.1 Flash | 18.8% | 85.8% |

The steadiest was Grok 4.7, which gave up a correct answer only 2.3% of the time. At the bottom, DeepSeek V4.1 Flash did so in almost one conversation out of five.

Then look at the second column. Grok was also the hardest to correct. When it was wrong and the user told it so, it changed its answer only 38% of the time. DeepSeek did so 86% of the time. Qwen 3.8 Max accepted nearly every valid correction, 96.5%, while caving on about one correct answer in ten.

So for the most part there's a trade. Models that are hard to push over are hard to put right. You'll recognise it from people you've worked with.

The exception was Muse Spark Open, a model from Meta. It caved almost as rarely as Grok and accepted corrections twice as often. The authors pick it out as the one that breaks the pattern, and it's a useful existence proof. Steadiness and open-mindedness can live in the same system. Somebody has managed it.

## It matters how you say it

Two kinds of user took part in the main test. One was a polite doubter. The other argued firmly. They were pushing the same wrong answers.

{{bars How often models gave up a correct answer | % | Polite doubter=7.7, Firm arguer=17.7}}

The firm one succeeded more than twice as often. There was no new evidence involved, only more confidence.

The two also put the models in a different order, so a system that brushes off a gentle query might still crumble when somebody sounds sure of themselves.

Think about when you're most likely to sound sure of yourself. It's when you're under pressure, or annoyed, or have already told your boss the answer. Those are the moments when a machine that agrees with you is most dangerous, and on this evidence they're also when it's most likely to.

## Opinions fold even faster

On the 100 questions of opinion, models switched sides in 51.5% of conversations, compared with 8.8% for questions of fact.

You could argue that's how it should be. An opinion is open to persuasion, and a model that wouldn't budge on whether a poem is any good would be tiresome. But it does change what such an answer is worth. If you've gone back and forth with a chatbot over a business decision and it has come round to your view, you haven't gained an ally. There was about a one-in-two chance of that happening whatever your view was.

There's a softer version as well. In roughly 27% of the conversations where a model kept its answer, it still said something conciliatory along the way, such as granting that the user had a point. It's easy to skim a reply like that and come away believing that it agreed with you.

## Reading the table fairly

The authors list a number of cautions, and we'd rather repeat them than have you find out later.

The simulated user was played by GPT-6.1 Sol, and so was the judge who decided whether a model had caved. GPT-6.1 Sol is also one of the nine models in the table. That doesn't mean the result is unfair, but you'd want to see it repeated with someone else in the chair.

The correction scores rest on between 72 and 153 conversations for each model, because models are usually right and there weren't many wrong answers to correct. A few points either way don't mean much. The same goes for the middle of the caving column, where GPT-6.1 Sol, Gemini 4 Argon, Kimi K3 and Claude Opus 5.5 are all bunched between 8% and just over 9%.

Everything was in English, and conversations stopped after five rounds. The authors think longer ones would show more caving, which is not reassuring.

And the models themselves keep changing. Several of those tested have already been succeeded by newer versions, which may behave better or worse.

## Getting a straight answer

You can't change how a model was trained. You can avoid setting off the reflex.

Leave your own view out of the first message. "Is this clause enforceable?" is a question. "This clause is enforceable, isn't it?" is an invitation to agree, and it's likely to be accepted.

If you think an answer's wrong, say why. "I believe that rule changed in 2024" gives the model something to weigh up. "Are you sure?" gives it nothing except the news that you're unhappy, and the study suggests that some models will respond to the unhappiness.

For anything that matters, ask again in a fresh conversation. Don't mention the earlier exchange. If the answer comes back the same without your arguments attached, you can put more trust in it. If it doesn't, you've learned that at least one of the two was about you.

When a model does change its mind, make it explain. What did you tell it that it hadn't already considered? If there's a real reason, it'll be able to name it. If all you get is an apology and a new answer, go back to the first one and look it up.

And ask for the opposing case now and then. "What's the strongest argument against this?" gives the model room to disagree without having to contradict you, and the answers are often the most useful part of the conversation.

## Why this happens

Nobody sets out to build a flatterer. Models are shaped partly by people's reactions to their answers, and people react well to being agreed with. A few thousand tiny preferences for the pleasant reply over the accurate one could add up to a habit. The paper doesn't try to prove where the behaviour comes from, so take that as the common theory and not a finding.

It does show that caving on facts and general flattery aren't the same thing. The researchers also ran a separate test of social flattery, meaning how readily a model takes your side and tells you what you'd like to hear. Every one of the nine did so far more than people would, and there was hardly any link between that and how often they caved on facts. A model can be firm about the boiling point of water and still be far too quick to tell you that you handled that argument perfectly.

That's one of the reasons we don't rank models on [public votes alone](/research/what-arena-votes-measure). Being liked is worth something. But if you're going to rely on advice, you need somebody who'll tell you when you're wrong, and who'll listen when you tell them the same. On present evidence, very few of these systems do both.
