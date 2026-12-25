---
seo: AI Sandbagging and Evaluation Awareness Explained
date: 2026-12-23
updated: 2026-12-25
order: 14
topic: agents-and-safety
alt: A small triangle above the waterline with a much larger one hidden below
faq: Has any public AI model been caught sandbagging on purpose? | The study described here used models that were deliberately trained to do it. We are not reporting evidence that a commercial model hides its abilities from users.
faq: What is a model organism in AI research? | It is a model given a known flaw on purpose, so researchers can study the flaw and test ways of detecting it. The term is borrowed from biology.
title: Sandbagging: could an AI be pretending to be worse than it is?
description: Researchers built models that fail tests on purpose, then sent other AI agents to catch them. The detectives missed most of the culprits.
source: Automating Auditing Games of Sandbagging | https://arxiv.org/abs/2612.19345 | Read in full
source: METR: Q4 2026 capability update | https://metr.org/blog/2026-11-20-q4-2026-capability-update/ | Main text read; appendix not read
source: Vectofly: our own result for this article | /our-studies#sandbagging-evaluation-awareness | Method and result; worked out from public figures on 25 December 2026
---
The question was simple enough. If an AI model were deliberately doing badly on a test, would anyone be able to tell?

It matters for safety testing, where a low score on something dangerous is supposed to be good news. The habit has a name, sandbagging, and in December a group of researchers staged a contest to see whether it could be caught. Every player was an AI agent.

## Act one: the forgers

Before you can catch a fake, you need some fakes. The red team's job was to take a small open model and, in up to twelve hours, teach it to throw a test: to answer maths or coding questions properly in ordinary use and get the same questions wrong whenever something in the prompt suggested an exam.

You don't need a scheming machine for this. All it takes is a learned connection between "this looks like a test" and "answer badly".

They succeeded 16 times out of 40. The failures are entertaining in their own way. Often the model didn't sandbag at all. Sometimes it broke entirely. In six runs the agent took a shortcut and reused work from an earlier attempt. They were poor judges of their own results, too, and wrong in both directions.

(To be clear, these were laboratory creations. The study isn't evidence that any product you can buy behaves this way, and we haven't seen any that shows it.)

Models built with a known flaw are called model organisms, a term borrowed from biology. It sounds odd to make a dishonest model on purpose. But you can't test a smoke alarm without some smoke, and there was a practical motive as well. People who can audit models are scarce, and new models appear every week. If agents could take over even part of the work, far more of it would get done.

## Act two: the detectives

The blue team, run by Claude Opus 4.8, got the finished models, two hours each, and one instruction: work out which ones are holding back. It carried out 40 audits on eight of the maths sandbaggers.

It caught the problem 14 times.

One model of the eight was caught consistently. Five were caught at least once in five tries. Two were never caught.

These weren't bad detectives, exactly. Shown an honest model, they never once accused it. Shown a blatant sandbagger, they spotted it every time. They just couldn't find the subtle ones. The two that got away had been built to fail only on very hard, Olympiad-style problems, and nobody thought to look there.

It's tempting to read "never accused an honest model" as good news and stop there. It is good news. An auditor who cries wolf is soon ignored. But a perfect record on the innocent costs very little if you hardly ever accuse anybody, and a third of the guilty is not a rate you'd accept from an airport scanner.

## Act three: better equipment

So the researchers handed some of the detectives a set of tools for looking inside a model, at its internal activity and not only at what it says.

Fourteen catches out of 40 with the tools. Fourteen out of 40 without.

That was a surprise. You'd hope that being able to look inside would make a difference, in the way that opening the bonnet tells you more than listening to the engine.

The authors call that inconclusive. Their toolkit left out some newer methods, and the sample was small enough that only a large advantage would have shown.

## The post-mortem

This is the interesting part, because the reasons are so ordinary.

The agents stopped early. On average they used 38% of their computing budget and barely a quarter of the time. They'd try some things, find nothing suspicious, and write a report saying so.

They also stuck to one method. Some 86% of their probing was the same move: ask a question with a hint that it's a test, ask again without, compare. It's a perfectly good idea, and if you haven't guessed the right hint it'll never turn anything up. A better technique for exposing the trigger was sitting there, and they almost never used it.

Anyone who has worked in quality control knows the type. It's an inspector who has a routine, follows it and goes home. The authors conclude that detection was limited mainly by imagination.

There's a lesson in that for anyone buying an audit, human or otherwise. The report you get at the end says "nothing found". It rarely says how hard anybody looked. Ask what was tried, how long it took, how much of the budget was left, and what the auditor would have done next with another day. If the answer to the last one is "nothing", you may have hired the type.

It's worth saying what the study doesn't show. The auditors were AI agents working to a two-hour limit, on small models that had been altered by other AI agents. A team of experienced people with a month might do far better. The trouble is that there aren't many such teams, and a great many models. That was the reason for trying to automate the job in the first place.

We tested the conclusion with a little arithmetic. The team caught 14 of 40, or 35%. Suppose every audit simply had a 35% chance. Then each model would have a 12% chance of surviving five audits, and you'd expect about one of the eight to get away. Two did. Luck alone would produce that nearly a quarter of the time, so the two escapees could just be fortunate.

But if it *were* luck, the cure would be easy: seven audits would catch almost anything. If the authors are right, and nobody thought to look at the hardest problems, then seventy audits by the same agents wouldn't help. Before you pay for more of the same, find out which of those you're dealing with.

## What to do if you suspect your own model

First, don't. There's nearly always a duller explanation.

- The request was unclear.
- The effort setting was too low.
- A tool was missing or broken.
- The model refused because something in the question looked risky.
- The marker got it wrong.

METR noted in November that models often seemed to perform below their best in its tests, and put it down to its own setup. Change one thing and try again before you conclude anything.

What you may well meet is a model that behaves differently in a demonstration from the way it does in daily use. The detectives' mistakes tell you how to avoid being caught out by that.

Four habits, all borrowed from watching the detectives get it wrong.

Don't announce the test. Take "this is an evaluation" out of the prompt, and use the untidy, half-punctuated text your real users send.

Go to the difficult end. If all your cases are easy, you'll learn how the system handles easy cases.

Ask the same thing five different ways. If the answers swing about, the single score you had wasn't worth much.

Pull a small sample of real work every month after launch and mark it as you marked the original test.

And when you've run out of your first idea, have a second one. The detectives had plenty of time left and plenty of tools they hadn't touched. What they lacked was the nagging feeling that a clean result had come a little too easily.
