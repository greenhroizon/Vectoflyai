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
faq: Can one AI model fairly grade another? | Only with care. METR found that one model scored a stronger model's work about 0.2 points higher, on a scale of 0 to 1, than a human did. Check a sample by hand.
---
The part of METR's November report that everyone quoted was about 40-hour tasks. The part we keep going back to is shorter and harder to turn into a chart. It concerns what happens to these systems when nobody is keeping score.

The pattern is easy to describe. Give a current model a task with a clear target and it's frighteningly good. Take the target away, ask it to decide what's worth doing or whether a piece of thinking is any good, and it turns into something closer to a bright graduate in their first week.

## What a clear target does

Consider the evidence on the first half of that. METR entered models into a series of public programming contests in which entrants compete to find the best solution to an optimisation puzzle. The strongest models finished between the 96th and 98th percentile. On three tasks where METR paid skilled people to provide a formal comparison, the models beat every one of them.

Even here, the report is careful. In a typical contest, about four humans still finished ahead of the machines. And there was one challenge, speeding up the training of a small language model, where the gap ran the other way. The best agent got a 15.7% improvement in 48 hours. A recent human record on the same problem reached 41% after about 60 hours, and that human had AI help.

Still, if you'd shown those results to anyone five years ago they'd have assumed the rest was a formality.

## What happens without one

METR then tried something less comfortable. In one set of tasks it asked for conceptual judgement, the sort of question where thoughtful people disagree, and compared models' answers with those of experts.

The outcome turned on time. When the experts had only five minutes for each item, models did better than the level at which the experts agreed among themselves. When the experts were given fifteen minutes, they pulled ahead.

It's a small finding and a suggestive one. In five minutes you get a first impression, and models have absorbed more first impressions than any person ever will. With another ten you start to notice what's odd about the question. You spot the assumption that doesn't hold, or remember the case that breaks the rule. Whatever people are doing in those extra ten minutes, the models aren't yet doing it as well.

The second test was closer to home. METR asked agents to design new evaluation tasks, which is a core part of what METR's own staff do all day. Some of the results were borderline useful. Not one was judged informative enough to go into the real collection.

Think about what that job requires. You need to know what's already been tested, guess where a model might fail in an interesting way, and build something that would show it. There's no automatic check that says "this is a good question". You only find out later, when the results come in and either teach you something or don't.

## Marking your own homework

The obvious fix for unscoreable work is to have another AI score it. Plenty of companies do this already, since it's cheap and it runs overnight.

METR checked how well it works, and the result should give anyone pause. When Claude Opus 5.5 marked tasks that had been created by GPT-6 Astra, it scored them about 0.2 higher than a human marker did, on a scale running from 0 to 1. More broadly, models acting as judges tended to overrate work by models stronger than themselves.

Two-tenths on that scale is the difference between a pass and a merit. And look at the direction of the error. The judge isn't randomly unreliable. It's most generous exactly where the work is most polished, which is where you're least likely to double-check.

There's independent support for the worry. A December paper from the University of Colorado Boulder compared thirteen different graders on the same set of models, and they crowned eleven different winners between them. We've written about [that study](/research/better-models-same-mistakes) too. The short version is that an AI judge brings its own tastes, and adding more judges doesn't necessarily cancel them out.

## Attempts to close the gap

Researchers know this is the frontier, and two papers from the same week in December go at it from opposite ends.

Caroline Choi and colleagues use a language model to play the part of the world. An agent makes a decision, the simulated environment reacts, and the story moves on. That makes it possible to test long, open-ended problems without writing out the correct answer in advance, because there may not be one. The obvious question is how faithful the simulated world is, and it'll take more work to answer.

The other paper describes a system called EvalOpt. It starts with people choosing between pairs of answers, then uses those choices to improve an automatic marker for that particular kind of task. The hope is a marker that has picked up what people in a given field care about, and not some general notion of quality.

We've read only summaries of these two, so we won't judge how well they work. Notice that both keep a person in the loop somewhere. Nobody seriously claims to have removed them.

## Dividing up the work

| Give it to an agent | Keep a person in charge |
|---|---|
| Fix a failing test | Decide whether the feature is worth building |
| Tune a query until it runs under a second | Choose which reports matter |
| Draft ten versions of a page | Pick the one that fits the brand |
| Summarise forty contracts | Decide which clause is a deal-breaker |
| Reproduce a known result | Choose the next question |

We find it useful to go through a job and put each part in one column or the other. Everything on the left has a quick check that doesn't depend on opinion. The test passes, the query returns in under a second, the forty contracts have forty summaries. Everything on the right needs someone who understands why the work is being done.

Notice, too, that the left-hand items are often most of the hours and the right-hand items are most of the value. A person who used to spend four days fixing things and one day deciding what to fix can now spend nearly the whole week deciding. Whether that's a promotion or a loss depends a great deal on the person and on how the change is handled.

There's a risk here that doesn't get discussed enough. Judgement is learned by doing the left-hand work. A junior analyst who has read forty contracts develops a feel for the odd clause in the forty-first. If an agent reads all forty, the junior never gets the feel, and in ten years' time there's nobody to put in the right-hand column. No benchmark will pick that up. If you manage people, it's worth thinking about now.

## Moving the line

The line between the columns isn't fixed. Tasks cross over every few months, and when they do, it's usually because somebody has worked out how to measure them. Code moved early because code can be run. Translation moved once there were good ways to compare versions.

That suggests a practical way to hand over more of your own work. Pick a job you'd like to delegate and try to write down how you'd know it had been done well. Be strict. "The report should be insightful" won't do. "Every figure matches the source table, each section answers one of these six questions, and nothing runs past two pages" is getting somewhere.

If you can turn the description into checks, an agent can probably take most of the job, and you can spend your time on the parts that didn't fit. If you try for an hour and can't, you've learned something as well. That's the piece of the work where, for now, you're still the one who has to be good at it.
