---
title: Better models, same mistakes: the problem with asking several AIs
seo: Why Better AI Models Make the Same Mistakes
description: A December study found 142 AI graders behaving like fewer than three independent ones. A second opinion may be worth less than you think.
date: 2026-12-23
order: 9
topic: evaluation-science
alt: Rows of triangles all leaning the same way past one missed target
source: Taught Alike, Graded Alike: Why Better Models Make the Same Mistakes | https://arxiv.org/abs/2612.02380 | We worked from a published summary of this paper
source: METR: Q4 2026 capability update | https://metr.org/blog/2026-11-20-q4-2026-capability-update/ | Main text read; used for judge bias
faq: Is it worth asking two AI models the same question? | It can catch random slips. It is weaker at catching errors that both models learned from similar data, so agreement should raise your confidence only a little.
faq: What is a reward model? | It is a model trained to score answers. Developers use reward models to steer training, and some teams use them to grade output automatically.
---
When a decision matters, we ask for a second opinion. The logic is sound as long as the second person might see something the first one missed. If both studied from the same book under the same teacher, you have asked one question twice.

A paper posted in early December suggests that AI models are now in that position.

## What the study found

Liang Yue and Eric Vance looked at where strong models go wrong, not how often. Two results stand out.

**Twelve leading models agreed with one another, against the official answer, on 63 questions** in MMLU, a well-known knowledge test. When a dozen systems all reject the same answer, either they share an error or the answer key is wrong. MMLU is known to contain faulty items, so both explanations are likely to be in play. Either way, the models are not acting as independent witnesses.

**A pool of 142 public reward models behaved like about 2.6 independent evaluators.** Reward models score other models' answers. These 142 made such similar mistakes that polling all of them gave about as much new information as polling two or three unrelated ones.

{{bars How many opinions you are really getting | - | Reward models in the pool=142, Independent evaluators they equal=2.6}}

The title offers the authors' explanation: the models were taught alike and graded alike.

## Why improvement makes this worse

Weak models are wrong in many different ways. As models improve, the scattered errors go first. What remains are the mistakes that come from shared sources: the same web pages, the same textbooks, often the same earlier models used to produce training data.

So the better the models, the more their remaining errors line up. A room of excellent students from the same school will all miss the same trick question.

> As models improve, agreement between them becomes more common and less informative.

## What this breaks

**Majority voting.** Running five models and taking the most common answer still helps with random slips. It does not help when all five share a blind spot, and it adds false confidence.

**AI judges.** Many leaderboards and company test suites use one model to grade another. If the judge shares the writer's misconceptions, it will mark a wrong answer as right. METR saw a related problem in November, when a judge model rated a stronger model's work about 0.2 points higher than a human did on a scale of 0 to 1.

**Training on AI feedback.** If the grader has a blind spot, training towards its scores teaches the blind spot.

## Better ways to get a second opinion

The remedy is to check in a different *way*, not just with a different *model*.

| Instead of | Try |
|---|---|
| Asking a second model whether the code is right | Running the code against tests |
| Asking for another summary | Checking three claims against the source document |
| Polling five models for a fact | Looking it up in a primary source |
| An AI judge alone | An AI judge plus a human check on a random sample |
| Two models from similar developers | One model and one rule-based check |

If you do rely on several models, measure how often they are wrong *together*. Take 100 questions with known answers and count the cases where both failed. If that number is close to the number where either failed, the second model adds little.

## A note on our own rankings

This affects us too. When several benchmarks use similar AI judges, their agreement is weaker evidence than it looks. It is one reason we include human preference boards next to capability tests. They have different flaws, and different flaws are what you want.

We worked from a published summary of this paper, not a full review of its methods. If you plan to cite the figures, read the original first.
