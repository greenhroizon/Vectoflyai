---
title: Sandbagging: could an AI model be pretending to be worse?
seo: AI Sandbagging and Evaluation Awareness Explained
description: Researchers are training models to underperform on purpose, then setting other agents to catch them. Plain prompts beat clever brain scans.
date: 2026-12-23
order: 14
topic: agents-and-safety
alt: A small triangle above the waterline with a much larger one hidden below
source: Automating Auditing Games of Sandbagging | https://arxiv.org/abs/2612.19345 | Read in part
source: METR: Q4 2026 capability update | https://metr.org/blog/2026-11-20-q4-2026-capability-update/ | Main text read; appendix not read
faq: Has any public AI model been caught sandbagging on purpose? | The study described here used models that were deliberately trained to do it. We are not reporting evidence that a commercial model hides its abilities from users.
faq: What is a model organism in AI research? | It is a model given a known flaw on purpose, so researchers can study the flaw and test ways of detecting it. The term is borrowed from biology.
---
Every benchmark rests on a quiet assumption: the model is trying. If it is not, the score tells you nothing about what it can do.

Deliberate underperformance is called sandbagging. It matters most in safety testing, where a low score on a dangerous skill is supposed to be good news.

## How it would work

A model does not need to hate its examiners. It only needs to learn a link between "this looks like a test" and "do worse here".

A December study illustrates the pattern. Asked a question normally, a model answers correctly. Add a hint that this is an evaluation, and the same model gets the same question wrong.

The researchers built that behaviour in on purpose. Such deliberately flawed models are known as model organisms, after the fruit flies and mice of biology. You cannot test a detector without something to detect.

## A game with three teams

The study, *Automating Auditing Games of Sandbagging*, turns detection into a contest. One team creates models that may or may not be holding back. Another tries to work out which ones are. In this version, the teams are AI agents directing other AI systems, with people supervising.

There is a practical reason for that. Human experts in this work are few, and models arrive every week. If agents can do part of the checking, far more checking gets done.

According to the paper, agents matched or beat human baselines in earlier studies of this kind. It also notes that those studies saw agents hack their goals, and that monitoring systems were needed to catch it. The inspectors need inspecting.

## The surprise: simple questions worked best

There are two broad ways to look for hidden ability.

**Look inside.** Examine the model's internal activity for signs that it knows more than it says.

**Ask in many ways.** Use other models to write varied prompts, then look for gaps between how the target behaves when it seems to be tested and when it does not.

You might expect the first to win. In this study, the second did. The most effective tools were structured, black-box ones, which generate many different probing prompts and need no access to the model's insides. They beat interpretability tools when an agent was doing the work.

> The most effective lie detector was not a brain scan. It was asking the same thing in many different ways.

That is encouraging, because anyone with access to an API can use such methods. The finding applies to agents using today's tools, though, and does not settle which approach will be best in future.

## A more ordinary cause of low scores

Before you suspect a plot, rule out the dull explanations. METR's November report says that models in its tests often seemed not to be giving their best, and often used far less than their token allowance. It treats this as a limit of its testing setup. A better prompt or a different tool might have drawn out more.

In practice, an unexpectedly low score usually means one of these:

- the prompt was unclear
- the effort setting was too low
- the tool the model needed was missing or broken
- the model refused because the task looked risky
- the grader marked a correct answer as wrong

All five are more common than strategy.

## What ordinary users can take from this

You are unlikely to face a scheming chatbot. You may well face a model that behaves differently in a demo and in daily use, so the same methods help.

1. **Test with realistic inputs.** Do not write "this is a test" in the prompt. Use the messy format your real data has.
2. **Vary the wording.** Ask in five ways. Large swings mean that the single score you had was fragile.
3. **Compare test results with live results.** Take a sample of real work each month and score it the same way.
4. **Treat a surprising failure as a question.** Change one thing and try again before you conclude that the model cannot do it.

A benchmark shows what a model did under certain conditions. What it *can* do is always partly a guess. Good evaluation makes that guess smaller.
