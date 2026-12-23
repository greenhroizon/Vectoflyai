---
title: METR's 40-hour result, and the error bars nobody quotes
seo: METR Time Horizon 2026: What the 40-Hour Result Means
description: METR estimates that top AI agents finish 40-hour jobs about half the time. The range around that figure runs from 13 hours to 2,645.
date: 2026-12-23
order: 6
topic: evaluation-science
alt: A single marker on a horizon with a very wide error bar
source: METR: Q4 2026 capability update | https://metr.org/blog/2026-11-20-q4-2026-capability-update/ | Main text read; appendix not read
source: TopFive: METR clocks frontier AI at 40-hour tasks | https://topfive.ai/2026/11/21/metr-time-horizon-40-hours-gpt-6-astra-opus-5-5/ | Used for the per-model estimates and intervals
source: Der KI-Auditor: What METR time horizons show | https://der-ki-auditor.de/en/insights/metr-time-horizon-ai-agents-oversight/ | Used for the history of the measure
source: N Globe: METR update on week-long tasks | https://nglobenews.com/en/article/us-metr-ai-time-horizon-40-hours-2026-11-22 | Used for the comparison with six months earlier
faq: Does a 40-hour time horizon mean AI can do a week of my work? | No. It means a model is estimated to finish about half of a certain kind of task that takes skilled people around 40 hours. The tasks are mostly software, optimisation and machine learning, with clear goals.
faq: How fast is the time horizon growing? | METR's November 2026 estimate is a doubling about every 3.6 months, with a 95% range from 2.1 to 4.9 months.
---
On 20 November the research group METR published its latest estimate of how much work an AI can do on its own, and one figure escaped into the wild almost at once. Two public models, it said, can now finish tasks that would take a skilled person about 40 hours, and succeed roughly half the time. A working week. Six months earlier the best estimate had been 16 hours.

You may have seen that number in a headline or a slide. You're much less likely to have seen the range that came with it, which for one of the two models runs from 13 hours to 2,645.

We think both numbers are worth knowing, and that the second changes how you should use the first.

## What's being measured

The phrase METR uses is "time horizon", and it's easy to misunderstand. It has nothing to do with how long the AI spends working. A model might get through a 40-hour job in an afternoon, or give up on it in ten minutes.

The 40 hours describes the *task*. METR collects jobs of different sizes, estimates how long each would take an experienced human, then sets AI agents loose on them. Models nearly always manage the short ones and nearly always fail the very long ones. Somewhere in between is a length at which they succeed about half the time, and that's the time horizon.

It's a clever idea, because hours are something everybody understands. A score of 65 on an index means little to most people. "About a week's work" means something straight away. That's also why the figure travels so well without its caveats.

## The range

| Model | Estimate | 95% range |
|---|---:|---:|
| GPT-6 Astra | 40 hours | 13 to 2,645 hours |
| Claude Opus 5.5 | 39 hours | 12 to 1,253 hours |

These are 95% intervals, meaning METR's method puts the true value somewhere in that span with reasonable confidence. For GPT-6 Astra the low end is a day and a half of solid work, and the high end is well over a year.

With uncertainty on that scale, the one-hour gap between the two models means precisely nothing. If somebody tells you Astra is ahead of Opus on this test, they've read the table without reading the third column.

Part of the reason is probably that long tasks are scarce. If you want to know whether an AI can do a 200-hour job, somebody has to build one, and preferably pay a person to do it as a check. METR says it paid its human testers between $200 and $350 an hour, and that seven attempts at human baselines came to around $90,000. You can see why the top of the scale is thinly populated.

There's a more cautious figure in the same report that got far less attention. When METR looked only at its new tasks that can be checked automatically, the best public models reached about 27 hours. Still remarkable, but a third lower.

## The trend is the better story

If the individual estimates are fuzzy, the direction isn't. Putting its older and newer tasks together, METR finds that time horizons have been doubling about every 3.6 months. The interval on that runs from about 2.1 to 4.9 months, so even the slow end is fast.

In March 2025, the first time METR published this measure, the doubling time was closer to seven months. By its own later estimates, the pace has been in the region of three and a half months for some time.

On the new, automatically checked tasks alone, the estimate drops to 1.65 months. METR calls that noisy and we'd leave it alone until there's more data behind it.

You can, if you like, lay a ruler along the main trend and see where it goes. METR does this and arrives at 200 hours, the longest task in its collection, in about July 2027. It also describes the exercise as naive, and we'd underline the word. Trends of this sort hold until they don't. What's fair to say is that nothing in the current data shows it slowing.

## Tidy problems and messy ones

For anyone thinking about real work, the most useful part of the report is somewhere in the middle, and it's about what kinds of task models find hard.

METR worked out how expensive each task had been to create, on the theory that costly tasks tend to be richer and closer to actual projects. It then compared the two groups. The expensive ones cost 2.9 times as much to make as the cheap ones. On those tasks, the models' time horizons were 2.9 times shorter.

So a task that takes a person ten hours isn't simply a ten-hour task. If it's a self-contained puzzle with a clear finish line, an AI has a good chance. If it's ten hours of the sort of work you'd find in an office, with half-stated requirements and three people to keep happy, the chance falls away sharply. METR calculates that doubling a task's cost sets back the date at which models can manage it by about four and a half months.

There's a similar lesson in the way the times were set. METR is candid that most of its durations are estimates by its own researchers, and that measured human runs directly inform only 9% of them. That's no scandal, given the expense, but it means there's judgement baked into the scale itself.

## If you have to make a decision

The figure most likely to mislead a business is "50%". A process that fails every other time is a research milestone. It isn't something you can hand to customers. METR also calculates horizons for an 80% success rate, and those have always been far shorter. If your work needs to be right nearly every time, assume the length of job you can safely delegate is a small fraction of the headline.

For planning, we'd take the trend seriously and leave the point estimates out. It's reasonable to assume that agents will cope with considerably longer jobs by the end of next year than they can today. It would be unwise to write "40 hours" into a business case, because in six months it'll be out of date and it wasn't firm to begin with.

For choosing between models, set this measure aside altogether. The intervals overlap almost completely, and other boards will separate them better.

And if you're designing work for an agent, borrow the conditions under which they do well. Give it a goal that can be checked by a machine. Break a sprawling project into pieces that each have a clear end. Make it easy for the agent to stop and ask. None of that is exotic, and it's more or less what you'd do for a new contractor.

## Reading the next one

METR reports regularly, so there'll be another figure along soon, and it'll probably be larger. When it arrives, three questions will tell you most of what you need. How wide is the interval? Does the number come from all the tasks or only the ones a computer can mark? And has the rate of doubling changed, or just the latest point?

If the interval's still enormous and the doubling time's about the same, then the news is that a well-established trend continued for another few months. That's worth knowing, even if it makes a poorer headline than a working week.
