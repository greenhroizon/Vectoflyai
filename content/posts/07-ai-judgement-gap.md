---
title: Where AI still lags: judgement when nobody is keeping score
seo: AI Judgement Gap: What METR's 2026 Tests Found
description: Models now match skilled people on many coding contests. Give them a task with no clear score and the picture changes.
date: 2026-12-23
order: 7
topic: evaluation-science
alt: A ruled scale that fades out into open space
source: METR: Q4 2026 capability update | https://metr.org/blog/2026-11-20-q4-2026-capability-update/ | Main text read; appendix not read
source: Evaluating Open-Ended Decision-Making with LLM-as-Environment | https://arxiv.org/abs/2612.02437 | We worked from a published summary of this paper
source: EvalOpt: Evolving Evaluators for Open-Ended Tasks | https://arxiv.org/abs/2612.02431 | We worked from a published summary of this paper
faq: What tasks are AI models still worse at than people? | In METR's November 2026 tests, the weak spots were jobs that rely on judgement with slow or unclear feedback, such as designing a useful evaluation or weighing a conceptual question with time to think.
faq: Can one AI model fairly grade another? | Only with care. METR found that a judge model scored a stronger model's work about 0.2 points higher, on a scale of 0 to 1, than a human did.
---
The most quoted line in METR's November report was about 40-hour tasks. The most useful part was about something harder to chart: how models behave when there is no scoreboard.

## Where models already do well

With a clear target and quick feedback, today's best agents are formidable. In a set of public programming contests, the strongest models placed between the 96th and 98th percentile of human entrants. On all three tasks where METR ran formal human comparisons, models beat every person tested.

Even here there is a small note of caution. In the typical contest, about four humans still finished ahead. And on a challenge to speed up the training of a small language model, the best agent managed a 15.7% improvement in 48 hours. A recent human record reached 41% after about 60 hours, with AI assistance.

## Where they fall short

METR tried a different kind of test. In one set of tasks that call for conceptual judgement, it compared models' answers with those of experts.

The result depended on how much time the experts had. Against experts given five minutes per item, models did better than the level at which experts agree with each other. Against experts given fifteen minutes, they did worse.

That is a revealing pattern. Models are good at the quick impression. When people have time to reflect, they notice things that models miss.

In a second test, agents were asked to design new evaluation tasks, which is a core skill of METR's own staff. Some of the results were borderline useful. None was judged informative enough to include in the real test set.

> Models are strongest where success can be measured. Much of professional work is deciding what to measure.

## The grading trap

Because judgement is hard to score, it is tempting to ask another AI to do the scoring. METR checked how well that works, and found a bias. When Claude Opus 5.5 graded tasks created by GPT-6 Astra, it gave them about 0.2 points more than a human grader did, on a scale from 0 to 1. More generally, judge models overrated the work of stronger models.

If you use AI to review AI, that matters. The reviewer may be most generous exactly where the work looks most polished.

## Researchers are working on it

Two December papers approach the same gap from opposite sides.

One, by Caroline Choi and colleagues, uses a language model to play the part of the world. An agent makes a series of decisions, and the simulated environment responds. This allows long, open-ended problems to be tested without a fixed answer key.

The other, called EvalOpt, starts from people's choices between pairs of answers and uses them to improve an automatic grader for a specific task. The aim is a grader that reflects what people in that field care about.

Both are early. Neither removes the need for a person who knows the subject.

## How to divide the work today

| Give it to an agent | Keep a person in charge |
|---|---|
| Fix a failing test | Decide whether the feature is worth building |
| Tune a query until it runs under a second | Choose which reports matter |
| Draft ten versions of a page | Pick the one that fits the brand |
| Summarise forty contracts | Decide which clause is a deal-breaker |
| Reproduce a known result | Choose the next question |

The left column has a quick, objective check. The right column does not.

This split will move. Tasks have crossed from right to left every few months, usually because somebody found a way to measure them. That suggests a practical move for any team: when you want to hand over more work, start by writing down how you would know it was done well. If you can turn that into a check, an agent can probably help. If you cannot, you have found the part of the job that still needs you.
