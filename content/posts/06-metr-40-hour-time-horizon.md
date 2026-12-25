---
title: METR's 40-hour result, and the error bars nobody quotes
seo: METR Time Horizon 2026: What the 40-Hour Result Means
description: METR estimates that top AI agents finish 40-hour jobs about half the time. The range around that figure runs from 13 hours to 2,645.
date: 2026-12-23
updated: 2026-12-25
order: 6
topic: evaluation-science
alt: A single marker on a horizon with a very wide error bar
source: METR: Q4 2026 capability update | https://metr.org/blog/2026-11-20-q4-2026-capability-update/ | Main text read; appendix not read
source: TopFive: METR clocks frontier AI at 40-hour tasks | https://topfive.ai/2026/11/21/metr-time-horizon-40-hours-gpt-6-astra-opus-5-5/ | Used for the per-model estimates and intervals
source: Der KI-Auditor: What METR time horizons show | https://der-ki-auditor.de/en/insights/metr-time-horizon-ai-agents-oversight/ | Used for the history of the measure
source: N Globe: METR update on week-long tasks | https://nglobenews.com/en/article/us-metr-ai-time-horizon-40-hours-2026-11-22 | Used for the comparison with six months earlier
faq: Does a 40-hour time horizon mean AI can do a week of my work? | No. It means a model is estimated to finish about half of a certain kind of task that takes skilled people around 40 hours. The tasks are mostly software, optimisation and machine learning, with clear goals.
faq: How fast is the time horizon growing? | METR's November 2026 estimate is a doubling about every 3.6 months, with a 95% range from 2.1 to 4.9 months.
source: Vectofly: our own result for this article | /our-studies#metr-40-hour-time-horizon | Method and result; worked out from public figures on 25 December 2026
---
**40 hours.**

That's the figure. On 20 November METR, a research group that tests advanced AI, estimated that two public models can finish tasks that would take a skilled person about 40 hours, and succeed roughly half the time. Six months earlier the best estimate had been 16.

It's a number that travels well. So here it is again with the parts that fell off on the way.

**40 hours of *a person's* time.** The figure describes the size of the task, not how long the AI spends. A model might get through a 40-hour job in an afternoon, or give up on it in ten minutes.

**40 hours, *half the time*.** METR collects jobs of different sizes and finds the length at which a model succeeds about 50% of the time. A process that fails every other time is a research milestone. It isn't something you can hand to customers. METR also calculates horizons for 80% success, and those have always been far shorter.

**40 hours, *give or take*:**

| Model | Estimate | 95% range |
|---|---:|---:|
| GPT-6 Astra | 40 hours | 13 to 2,645 hours |
| Claude Opus 5.5 | 39 hours | 12 to 1,253 hours |

The low end for GPT-6 Astra is a day and a half of solid work. The high end is well over a year. With uncertainty on that scale, the one-hour gap between the two models means nothing at all. If somebody tells you Astra is ahead of Opus on this test, they haven't read the third column.

Part of the reason is probably that long tasks are scarce. If you want to know whether an AI can do a 200-hour job, somebody has to build one, and preferably pay a person to do it as a check. METR says it paid its human testers between $200 and $350 an hour, and that seven attempts at human baselines came to around $90,000. You can see why the top of the scale is thinly populated.

There's a practical side to that scarcity. The people who would make the best comparison are senior engineers and researchers, and a single careful attempt at a 40-hour task takes one of them a week. Multiply by enough tasks and enough attempts to be sure, and you've described a project few organisations could afford. So the scale is thinnest exactly where the headlines are.

**40 hours, *on all the tasks together*.** When METR looked only at its new tasks that a computer can mark, the best public models reached about 27 hours. Still remarkable, a third lower, and hardly mentioned anywhere.

**40 hours, *on tidy problems*.** METR worked out how expensive each task had been to create, on the theory that costly ones are richer and closer to real projects. The expensive tasks cost 2.9 times as much to make. On those, the models' horizons were 2.9 times shorter.

So a ten-hour task isn't simply a ten-hour task. A self-contained puzzle with a clear finish line gives an AI a good chance. Ten hours of office work, with half-stated requirements and three people to keep happy, does not. By METR's sums, doubling a task's cost sets back the date at which models can manage it by about four and a half months.

**40 hours, *by estimate*.** Most of the task lengths were judged by METR's own researchers. Measured human runs directly inform only 9% of them. METR says so openly, and given the expense it's no scandal. It does mean there's judgement baked into the ruler.

Put those six qualifications back and the sentence reads something like this: *on a collection of mostly software and optimisation tasks with clear goals, and by estimates that could easily be out by a factor of three in one direction and far more in the other, the best public models finish about half of the jobs that would take a skilled person a working week.* It's a remarkable result. It just isn't the one in the slide.

## The number we'd have put in the headline

**3.6 months.**

If the individual estimates are fuzzy, the direction isn't. Putting its older and newer tasks together, METR finds that time horizons have been doubling about every 3.6 months. The interval on that runs from about 2.1 to 4.9 months, so even the slow end is fast.

In March 2025, the first time METR published this measure, the doubling time was closer to seven months. By its own later estimates, the pace has been in the region of three and a half months for some time.

Why do we prefer this number? Because the errors that make a single estimate shaky mostly apply to every estimate in the same way. If METR's researchers tend to overstate how long a task takes, they'll have overstated it last year as well, and the growth between the two is still informative. A bathroom scale that reads two kilos heavy will still tell you whether you're losing weight.

You can lay a ruler along that trend and see where it goes. METR does, and arrives at 200 hours, the longest task in its collection, in about July 2027. It also calls the exercise naive. Trends of this sort hold until they don't. What's fair to say is that nothing in the current data shows this one slowing.

We laid the ruler ourselves, using the whole range and not just the middle of it. If you begin at 40 hours and take METR's fast and slow doubling times, the 200-hour mark arrives anywhere from the middle of April to early November 2027. Begin at 13 hours, the bottom of the range, with the slow pace, and it's the middle of 2028. All of those dates are consistent with what METR published. That's more than a year of difference from one honest set of numbers.

(On the new machine-marked tasks alone the doubling time comes out at 1.65 months. METR calls that noisy, and we'd leave it alone.)

## Using it

*Planning next year?* Assume agents will cope with considerably longer jobs by the end of it. Don't write "40 hours" into a business case. It'll be out of date in six months and it wasn't firm to begin with.

*Choosing between models?* Use something else. The ranges overlap almost completely.

*Giving work to an agent?* Copy the conditions under which they do well: a goal a machine can check, pieces that each have a clear end, and an easy way to stop and ask.

*Worried about your job?* Look at the kinds of task and not at the hours. The ones models handle have a finish line that somebody can check. If most of your week is spent working out what the finish line should be, this measure isn't about you yet. [We wrote about that side of the report](/research/ai-judgement-gap) separately.

*Writing about it?* Give the range. It takes six extra words, and it turns a slogan into a fact.

*Reading the next report?* There'll be one soon, and the number will probably be bigger. Ask how wide the range is, whether it covers all the tasks or only the machine-marked ones, and whether the doubling time has changed or just the latest point. If the range is still enormous and the doubling time is about the same, the news is that a well-established trend carried on for another few months.
