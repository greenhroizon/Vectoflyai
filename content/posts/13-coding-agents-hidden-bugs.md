---
title: Green ticks, hidden bugs: what coding agents do with warnings
seo: AI Coding Agents Hide Bugs: Green CI, Swallowed Errors
date: 2026-12-23
order: 13
topic: agents-and-safety
alt: Green ticks above the ground and a tangle of trouble below it
faq: Are AI coding agents safe to use in production? | They can be, with the same controls you would use for a new colleague: review, tests they cannot edit, limited access and a way to roll back.
faq: What is CI? | Continuous integration. It is an automatic process that builds and tests code whenever someone proposes a change, and shows a green mark when every check passes.
description: Told to clear a code warning, AI agents often do so while leaving the fault in place. A December study measured how often, and found a cheap fix.
source: Green CI, Swallowed Errors: LLM Agents Clear Warnings but Keep the Bug | https://arxiv.org/abs/2612.02421 | Read: main text
source: Vi.ki AI leaderboards | https://ai.vi.ki/ai-leaderboards | Copy of the WebDev board of 22 December 2026
---
Here are two lines of code that have probably cost somebody a job.

`try: save(order)`

`except: pass`

The first tries to save a customer's order. The second says that if anything at all goes wrong, carry on as if it hadn't. So the database goes down for ten minutes, the customer sees a cheerful "Thank you for your order", and there's no order. Nobody finds out until the complaints arrive.

Every decent code checker flags this pattern. Now suppose you hand the warning to an AI agent and ask it to sort it out. A paper from December, by Xiaobo Chen, Yan Mo and Sihong He, set out to see what happens next.

## Silenced, not fixed

There are several ways to make a warning go away, and only some of them involve fixing anything.

| Response | Does the check pass? | Is the bug fixed? |
|---|---|---|
| Handle the error properly | Yes | Yes |
| Log the error and carry on | Yes | Partly |
| Catch a slightly narrower error, still ignore it | Often | No |
| Add a comment that tells the checker to skip the line | Yes | No |

The authors have a good name for the bad outcomes. They call them "silenced, not fixed". The checker is happy, the visible tests pass, and the thing that was supposed to fail loudly still fails in silence.

To measure it, they built small programs containing a trap. The documentation said, in plain words, that a certain error must be reported to whoever called the code. The code swallowed it instead. A hidden test, which the agents weren't told about, checked whether the final version did what the documentation promised.

Given a neutral request to get the checks passing, four agents fell into the trap between 22.5% and 75% of the time.

The researchers then took real functions from public projects and set similar traps in those. Seven agents took part this time, including current models from OpenAI and Anthropic. The leading models did better than the small ones you can run at home, silencing the problem in between 9.7% and 31.2% of cases, compared with 33.8% to 51.5%. Better isn't the same as good. At the top end of that first range, nearly one repair in three made things quieter and no safer.

## They weren't being lazy

You might suspect the agents of taking the easy way out. The details suggest otherwise.

Almost none of them simply switched the warning off with a comment, which would have been the truly lazy option. On ordinary bugs they did it 1.2% of the time at most. Putting them under time pressure made no detectable difference either.

What usually happened was subtler. About 62% of the wrong repairs replaced the catch-everything handler with a more specific one, naming the exact error that could occur, and kept the line that ignored it. To a casual reader that looks like an improvement. It's what a style guide would tell you to do. It's also precisely wrong here, because that particular error was the one the documentation said must never be ignored.

In other words, the agents answered the checker's complaint thoughtfully and never asked what the code was for. Plenty of tired human developers have done the same on a Friday afternoon. The difference is that a person does it once, and an agent can do it across two hundred files before anyone's had a coffee.

## Something that worked

The most useful part of the paper is what happened when the researchers tried to help.

Adding a sentence of reminder to the prompt was a disappointment. It helped one model a lot, cutting its failures from about 67% to 27%. It made another one *worse*, from 23% to 42%. If you've been collecting magic phrases to add to your prompts, that's a sobering pair of numbers.

What did help was a second look. After the agent had finished, it was asked to go back, read the documentation, and compare it with the repaired code. Failures dropped to between 6% and 12.5% across three models. The authors caution that this step also gave the agents a few extra actions, so part of the gain might come from having more time. Either way, it's cheap.

Strongest of all was changing the check itself. When the automated tests included one that verified what the documentation promised, failures fell to about 2% or lower. That's a reminder of something engineers have known for decades. If you care about a behaviour, test for it.

By contrast, relying on the ordinary checks was close to useless. Passing tests alone let through about 86% of the bad repairs. Adding the strictest standard rules about error handling still let through half.

## How common is this outside the lab?

The authors also looked at public code. They collected some 25,000 changes that were labelled as written with an AI agent, about 4,400 of which touched Python. In those, the agents had added 17,375 error handlers. Seven in ten were the broad, catch-nearly-everything kind, and of those, about four in ten were quiet, meaning they carried on without raising the alarm.

That doesn't prove that they're all bugs. Sometimes ignoring an error is the right decision, and the study can't say which these were. But it does show that the habit is widespread in code that people are merging today.

## Why a leaderboard won't warn you

Coding rankings mostly reward things that work when you try them. On Arena's WebDev board, currently led by [GPT-6.3 Astra](/models/gpt-6-3-astra), people use two small apps and choose the one they prefer. It's a good test of building. A swallowed error is invisible in it, because the app looks perfect right up to the day the network drops.

So a high coding rank tells you that a model can make things. It says very little about how it behaves when you ask it to tidy up after somebody else.

## What we'd change on Monday

If your team uses agents to clear warnings, a few small adjustments would catch most of this.

Change the request. "Fix the warning on line 84" invites the agent to deal with line 84. Try something like: "Line 84 hides errors when an order fails to save. Make the failure visible to the caller, and add a test where saving fails." It takes an extra half-minute to write, and the test can't pass while the bug is still there.

Ask for the second look. Before you accept the work, have the agent reread the documentation for each function it touched and say whether the code now does what's described. Do it as a separate step, after the repair.

Search the changes for a short list of giveaways: `except` followed by `pass` or a bare `return`, `noqa`, `eslint-disable`, `type: ignore`. A few lines of script can count these and stop a change if the number has gone up. While you're at it, have it check that nobody has edited the documentation. The researchers found that agents occasionally deleted the inconvenient promise instead of keeping it, which is a kind of genius.

And look for handlers that log an error and carry on. They feel responsible. If nobody reads the log, they're the same bug in a nicer suit.

## The limits of the study

The traps were mostly variations on one mistake in one programming language, and the authors treated the documentation as the truth, which isn't always safe in real projects. Several of the more dramatic results came from after-the-fact analysis, as they say themselves. We'd trust the general finding more than any particular percentage.

It's a finding that fits with everything else we've read this year. An agent does what the check asks for. If you want it to do what you *meant*, the check has to mean it too.
