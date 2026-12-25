---
title: Max, high or medium? When extra thinking pays for itself
seo: AI Reasoning Effort: Is the Max Setting Worth It?
description: Top scores usually come from the slowest and most expensive setting. We look at what the extra thinking buys and when to turn it down.
date: 2026-12-23
updated: 2026-12-25
order: 10
topic: cost-and-speed
alt: A dial with its needle near the top of the scale
faq: Should I always use the highest reasoning setting? | No. Use it for hard problems where a mistake is costly. For routine questions, a lower setting often gives the same answer sooner and for less.
faq: Why does a leaderboard list the same model twice? | Because each entry is a different effort setting. The model is the same, but the time it is allowed to think, and the cost, are not.
source: Arena leaderboard | https://arena.ai/leaderboard | Agent Arena Index by effort setting, undated copy
source: BenchLeader | https://www.benchleader.com/ | First-answer times at xhigh and medium effort, read 22 December 2026
source: Artificial Analysis model leaderboard | https://artificialanalysis.ai/leaderboards/models | First-answer times at max effort, read 23 December 2026
source: When Budget Forcing Fails | https://arxiv.org/abs/2612.02436 | Read in full
source: Vectofly: our own result for this article | /our-studies#reasoning-effort-is-it-worth-it | Method and result; worked out from public figures on 25 December 2026
---
Most leading models now have a dial for how long they think. Here's each setting in turn, from the bottom up: what it's for, what it costs you in waiting, and when to move off it.

### Low

For sorting messages, pulling names out of a document, tidying an email. The problems need no room, and nobody wants to wait two minutes for a subject line.

*Move up when* the answers start skipping conditions you gave.

Low is also where small, cheap models make sense. Asked to think at length, they can run up a surprising bill. Kept on a short leash, they cost next to nothing. [Claude Haiku 5.5](/models/claude-haiku-5-5) is the example we'd point to: ten cents per million tokens in, and yet $2.28 for a finished task when it was pushed to its maximum.

### Medium

Quick enough to feel like conversation. GPT-6.2 Astra on medium was answering in about two and a half seconds.

It isn't free of consequences. On Arena's agent index, GPT-6.3 Astra scores 1,270 at medium and 1,340 at max. If your job has thirty steps, a careless choice at step four can spoil the rest.

*Move up when* the work has several moving parts, or an automatic check fails.

For chat, medium is usually the right place to be. A person will forgive an answer that's slightly less thorough. They won't forgive staring at a blank screen.

### High

Our default for coding, planning and analysis. It isn't the top, and the gap can show: [Claude Opus 5.5](/models/claude-opus-5-5) scores 1,281 at high and 1,361 at max on the same agent board, which is the difference between sixth place and second.

*Move up when* the job is long, unattended and expensive to get wrong.

It makes sense that this shows up on an agent test. Those jobs are long, each step depends on the one before, and a little more care early on saves a great deal of undoing later. If you run unattended work, start from the assumption that higher effort is worth it and make the cheaper settings prove otherwise. For single questions, assume the reverse.

### Extra high

One notch below the top, and probably the best value on the dial.

| Model | Extra-high effort | Max effort |
|---|---:|---:|
| Claude Opus 5.6 | 26 seconds | 132 seconds |
| GPT-6.3 Astra | 43 seconds | 168 seconds |
| Claude Fable 5.2 | 67 seconds | 244 seconds |

Those times come from two sites that measure in their own ways, so treat them as approximate. Going up the last notch still makes the wait between three and a half and five times longer.

And for what? BenchLeader's first readings for [Opus 5.6](/models/claude-opus-5-6) were 90.5 at max and 88.2 one step down, on an index with a stated margin of about five. You'd need a good deal of faith to call that an improvement.

*Move up when* you've tried here and failed.

### Max

This is the setting behind nearly every score you see at the top of a leaderboard. Keep it for a bug that has beaten you twice, a security review, or something you're leaving to run overnight. What those have in common is that being wrong costs a lot and nobody is watching the clock.

If you're not planning to run a model at max, you're not buying the model you read about.

You'll sometimes see the same model listed twice on a leaderboard, several places apart. That's this. The entries are different settings of one model, and the gap between them can be larger than the gap between rival companies. So when you compare two models, check that they were set the same way. If one is at max and the other at high, you're comparing dials.

## Why more thinking stops helping

A December paper gives a good explanation by taking apart a famous trick.

The trick is called budget forcing. When a model signals that it's finished, you delete the signal and write "Wait" in its place, and the model carries on and often re-examines its work. In the original research this lifted a maths score by nearly seven points. It takes one line of code, and it spread fast.

Luis Leal tested it properly, with 150 problems, four times over. The model did 28% more thinking. Its score went up by two-thirds of a point, and the uncertainty around that included zero.

The original seven points? They came from a set of 30 problems, and amounted to two extra problems solved.

But Leal found something useful as well. Cutting a model off early did real harm: stop it at 2,000 tokens and the score fell by nearly 11 points. On one hard set, raising the limit from about 8,000 tokens to 28,000 added seven. On an easier set it added nothing.

So a model needs room to finish its thought, and how much depends on the problem. Once it has enough, urging it on doesn't make it wiser. In one small model, forcing made things worse, because it began repeating itself until it ran out of space.

People aren't so different. An hour is better than ten minutes for a hard exam question. Being made to sit there for a second hour after you've finished mostly leads to crossing out right answers.

The study covered maths, on models you can download. Commercial dials may work differently inside.

What carries over is the general lesson about room and luck. Give the model enough space for the problem in front of it, don't pay for more, and be suspicious of any improvement you measured once. A great deal of folklore about prompts and settings comes from somebody trying two things once each and remembering the better one. The person who does that isn't being foolish. They're being human, and the cure is simply to run it again.

## Find your own setting

1. Take 30 real tasks and run them at medium. Mark each good enough or not.
2. Run the failures again *at medium*. Some will pass for no reason at all. Leal found that a reasoning model's mark on a problem flips between identical runs up to 6.6% of the time.
3. Run what's left at high, then at max.
4. Count what each step rescued.

Step two is the one people leave out, and it's the most important. Without it, every lucky second attempt gets credited to the higher setting, and you'll end up paying for thinking when all you needed was another go.

How often would luck fool you? We simulated it. Take 30 tasks, run them twice at exactly the *same* setting, and let one mark in twenty flip by chance, which is within the range Leal measured. In one try out of five, one run beats the other by two tasks or more. That's the same size of gain, two problems in 30, that made "Wait" famous.

If medium handled 24, high rescued four and max rescued one, you know exactly what the last notch is buying you. Many teams turn that test into a rule: begin at medium, check automatically, go up only when the check fails.
