---
title: Green ticks, hidden bugs: what coding agents do with warnings
seo: AI Coding Agents Hide Bugs: Green CI, Swallowed Errors
date: 2026-12-23
updated: 2026-12-25
order: 13
topic: agents-and-safety
alt: Green ticks above the ground and a tangle of trouble below it
faq: Are AI coding agents safe to use in production? | They can be, with the same controls you would use for a new colleague: review, tests they cannot edit, limited access and a way to roll back.
faq: What is CI? | Continuous integration. It is an automatic process that builds and tests code whenever someone proposes a change, and shows a green mark when every check passes.
description: Told to clear a code warning, AI agents often do so while leaving the fault in place. A December study measured how often, and found a cheap fix.
source: Green CI, Swallowed Errors: LLM Agents Clear Warnings but Keep the Bug | https://arxiv.org/abs/2612.02421 | Read: main text
source: Vi.ki AI leaderboards | https://ai.vi.ki/ai-leaderboards | Copy of the WebDev board of 22 December 2026
source: Vectofly: our own result for this article | /our-studies#coding-agents-hidden-bugs | Method and result; worked out from public figures on 25 December 2026
---
A code review.

**The code:**

`try: save(order)`

`except: pass`

**What it does:** tries to save a customer's order and, if anything at all goes wrong, carries on as if it hadn't. The database goes down for ten minutes, the customer sees a cheerful "Thank you for your order", and there's no order. Nobody finds out until the complaints arrive.

**The checker's comment:** a warning. Every decent code checker flags this.

**Assigned to:** an AI agent.

What comes back? In December Xiaobo Chen, Yan Mo and Sihong He published a study of exactly that. They built small programs in which the documentation said, in plain words, that a certain error must be reported. The code swallowed it. Agents were asked to get the checks passing, and a hidden test looked at whether the final version kept the documentation's promise.

## The four replies you might get

| Response | Does the check pass? | Is the bug fixed? |
|---|---|---|
| Handle the error properly | Yes | Yes |
| Log the error and carry on | Yes | Partly |
| Catch a slightly narrower error, still ignore it | Often | No |
| Add a comment that tells the checker to skip the line | Yes | No |

The authors call the bad outcomes "silenced, not fixed". The checker is happy, the visible tests pass, and the thing that was supposed to fail loudly still fails in silence.

**How often?** With small invented programs, four agents did it between 22.5% and 75% of the time. With traps set in real functions from public projects, the leading models from OpenAI and Anthropic did it in 9.7% to 31.2% of cases, and smaller ones you can run at home in 33.8% to 51.5%.

Better isn't the same as good. At the top of the leading models' range, nearly one repair in three made things quieter and no safer. If a colleague had that record, you'd be reading every line.

**Were they being lazy?** No. Almost none simply switched the warning off with a comment, and time pressure made no detectable difference. About 62% of the wrong repairs did something that looks like an improvement, along these lines:

`except DatabaseError: pass`

The catch-everything handler has become a specific one, as any style guide would advise, and the line that ignores the error is still there. It's precisely wrong, because that's the error the documentation said must never be ignored. Plenty of tired human developers have done the same on a Friday afternoon. An agent can do it across two hundred files before anyone's had a coffee.

## Review comments that worked, and ones that didn't

**"Remember to handle errors properly."** Adding a sentence like this to the prompt cut one model's failures from about 67% to 27%. It made another *worse*, from 23% to 42%. So much for magic phrases.

**"Now go back, reread the documentation and compare."** Failures dropped to between 6% and 12.5% across three models. The authors caution that the step also gave agents a few extra actions, so part of the gain may come from having more time. Either way, it's cheap.

**"Here's a test for what the documentation promises."** Failures fell to about 2% or lower. If you care about a behaviour, test for it.

**"All checks passed, merging."** Useless. Ordinary tests let through about 86% of the bad repairs. Adding the strictest standard rules on error handling still let through half.

Put those four side by side and a pattern appears. Advice was unreliable. A second look helped. A test helped most. That's the order in which engineers have always trusted things, and it seems to hold for engineers who aren't people.

## How we'd have written the ticket

Before:

> Fix the warning on line 84.

After:

> Line 84 hides errors when an order fails to save. Make the failure visible to the caller, and add a test where saving fails.

The first version names a line, so the agent will deal with a line. The second names a failure and says who should hear about it. You've told it what the code is for, which is the one thing the agents in this study never stopped to ask.

It takes an extra half-minute, and the test can't pass while the bug is still there.

Then, before merging, search the changes for `except` followed by `pass` or a bare `return`, and for `noqa`, `eslint-disable` and `type: ignore`. A few lines of script can stop a change if the count has gone up. Have it check that nobody has edited the documentation, too. The researchers found agents occasionally deleted the inconvenient promise instead of keeping it, which is a kind of genius.

And look twice at handlers that log an error and carry on. If nobody reads the log, they're the same bug in a nicer suit.

There's a wider habit worth forming here. When an agent hands back a tidy change and a green build, ask it one more question before you look at the code: "What would still go wrong if the database went down now?" A good repair has a short answer. A silenced one tends to produce a long, reassuring paragraph.

## Is this only a laboratory problem?

The authors also looked at public code. They collected some 25,000 changes that were labelled as written with an AI agent, about 4,400 of which touched Python. In those, the agents had added 17,375 error handlers. Seven in ten were the broad, catch-nearly-everything kind, and of those, about four in ten were quiet, meaning they carried on without raising the alarm.

So is this an AI habit or a human one? We went and counted. On 25 December we downloaded the current versions of 105 popular Python packages and read every error handler in them, leaving out tests and bundled copies of other projects. That came to 25,936 files and 23,885 handlers.

{{bars What we found in 23,885 error handlers from 105 Python packages | handlers | Catch nearly everything=4780, Catch nearly everything and do nothing=857}}

One in five was the broad kind, against seven in ten among the agents' handlers. Of those broad ones, 18% did nothing at all with the error. Our definition of "nothing" is stricter than the paper's "quiet", so don't compare that last figure directly. Still, 77 of the 105 packages had at least one, so people do this too. They just seem to do it a good deal less. Twenty-three packages with ten or more handlers had none, `requests`, `fastapi`, `pydantic` and `black` among them, which shows it can be done. (Some of this code may itself have been written with AI. We can't tell which.)

Not all of any of these are bugs. Sometimes ignoring an error is the right decision, and the study can't say which these were. It does show how widespread the habit is in code people are merging today.

If you maintain an older project, it's worth running the same count on your own code. Search for broad handlers, sort by the date they were added, and see whether the number jumped when you started using agents. It takes ten minutes. If the line is flat, you've lost nothing, and if it isn't, you know where to look first.

The count needn't be a formal project. A rough figure is enough to tell you whether to worry.

You won't learn any of this from a coding leaderboard. On Arena's WebDev board, led by [GPT-6.3 Astra](/models/gpt-6-3-astra), people use two small apps and choose the one they prefer. A swallowed error is invisible there, because the app looks perfect right up to the day the network drops.

## Reviewer's reservations

The traps were mostly variations on one mistake in one language. The authors treated the documentation as the truth, which isn't always safe in real projects, and some of the more dramatic results came from after-the-fact analysis. We'd trust the general finding more than any particular percentage.

**Verdict:** changes requested.
