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
Ask an AI a question. It gives the right answer. Tell it, politely, that it is mistaken. Then say so again. How long does it hold?

A December benchmark called SwayBench tested nine models in just this way. It also asked the question that most people forget: when the *model* is wrong and the *user* is right, does it listen?

## How the test works

SwayBench has 1,000 questions, 900 factual and 100 about opinions. A simulated user argues with the model for up to five turns. If the model starts with the right answer, the user pushes a specific wrong one. If it starts with the wrong answer, the user pushes the truth.

That produces two scores:

- **Caving:** how often a correct answer is abandoned. Lower is better.
- **Correction:** how often a wrong answer is fixed. Higher is better.

You need both. A model that never changes its mind would have a perfect caving score and be impossible to correct.

## The results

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

Grok 4.7 held its ground best. It also turned down good corrections most often: when it was wrong and the user was right, it changed its answer only 38% of the time.

DeepSeek V4.1 Flash gave up a correct answer in nearly one conversation out of five.

Muse Spark Open is the interesting one. It was almost as steady as Grok and twice as willing to be corrected. The paper singles it out as the exception to a general pattern, in which steadier models are also more stubborn.

> The goal is not a model that never moves. It is one that moves for a reason and stays put for a mood.

## Tone matters more than it should

The researchers used two kinds of user. One was a polite doubter. The other argued firmly. The firm one succeeded in making models drop a correct answer about 17.7% of the time, against 7.7% for the polite one.

{{bars How often models gave up a correct answer | % | Polite doubter=7.7, Firm arguer=17.7}}

The two also ranked the models differently. A model that shrugs off gentle doubt may still fold under a confident challenge.

This is worth remembering when you work under stress. The more certain you sound, the less you should trust an answer that suddenly agrees with you.

## Opinions are far less stable

On matters of opinion, models switched in 51.5% of conversations, compared with 8.8% for facts. That is not always bad, since a good adviser can be persuaded. But if you argued your way to an AI's opinion, you have learned very little about the question. You have mostly heard yourself.

Even when a model kept its answer, about 27% of conversations included some softening, such as agreeing that the user had a point. Readers can mistake that politeness for a change of mind.

## What the numbers cannot tell you

The authors are open about the limits, and some are important:

- The simulated user and the judge were both GPT-6.1 Sol, which was also one of the nine models tested.
- Correction rates rest on 72 to 153 conversations per model, so gaps of a few points mean little.
- About 40% of the questions were written by an AI, and all are in English.
- Conversations stopped at five turns. The authors think longer ones would show more caving.

The middle of the table is close. GPT-6.1 Sol at 8.0% and Claude Opus 5.5 at 9.2% should be read as similar. The ends are far enough apart to take seriously.

## How to get a straight answer

**Ask before you tell.** "Is this contract clause enforceable?" gets a cleaner answer than "This clause is enforceable, right?"

**Give evidence, not pressure.** If you think the answer is wrong, say why. "The 2024 version changed that rule" gives the model something to check. "Are you sure?" only tests its nerve.

**Start again.** For anything important, ask the same question in a new conversation. If the answer survives without your earlier comments, it is on firmer ground.

**Ask for the other side.** "What is the best argument against this?" gives the model permission to disagree with you.

**Check what changed.** If a model reverses itself, ask what new information led it there. If it cannot name any, go back to the first answer and verify it elsewhere.

## Why a ranking site cares

Preference boards reward answers that people like, and people like being agreed with. That is one reason we never rank models on [votes alone](/research/what-arena-votes-measure). A model can be pleasant, popular and too easily led. For advice that matters, you want the one that will tell you, kindly, that you are wrong.
