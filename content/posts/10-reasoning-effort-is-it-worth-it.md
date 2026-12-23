---
title: Max, high or medium? When extra thinking pays for itself
seo: AI Reasoning Effort: Is the Max Setting Worth It?
description: Top scores usually come from the slowest and most expensive setting. We look at what the extra thinking buys and when to turn it down.
date: 2026-12-23
order: 10
topic: cost-and-speed
alt: A dial with its needle near the top of the scale
faq: Should I always use the highest reasoning setting? | No. Use it for hard problems where a mistake is costly. For routine questions, a lower setting often gives the same answer sooner and for less.
faq: Why does a leaderboard list the same model twice? | Because each entry is a different effort setting. The model is the same, but the time it is allowed to think, and the cost, are not.
source: Arena leaderboard | https://arena.ai/leaderboard | Agent Arena Index by effort setting, undated copy
source: BenchLeader | https://www.benchleader.com/ | First-answer times at xhigh and medium effort, read 22 December 2026
source: Artificial Analysis model leaderboard | https://artificialanalysis.ai/leaderboards/models | First-answer times at max effort, read 23 December 2026
source: When Budget Forcing Fails | https://arxiv.org/abs/2612.02436 | Read in full
---
When you see a model at the top of a leaderboard, look for the small word after its name. It's nearly always "max". The version you'll use day to day is probably set to something lower, and it won't score quite the same.

Most of the leading models now have a dial like this. Turn it up and the model spends longer working through the problem before it answers. You pay for the extra thinking, and you wait for it. What you'd like to know is whether you get anything back.

The answer is yes, up to a point, and the point comes sooner than the leaderboards suggest.

## Where the dial clearly helps

Arena's agent index happens to list some models at two settings, which gives us a rare like-for-like comparison.

| Model | Higher setting | Lower setting | Difference |
|---|---:|---:|---:|
| Claude Opus 5.5 | 1,361 (max) | 1,281 (high) | 80 |
| GPT-6.3 Astra | 1,340 (max) | 1,270 (medium) | 70 |

These are meaningful differences. At its maximum setting, [Claude Opus 5.5](/models/claude-opus-5-5) sits in second place on that board. At high, it's sixth. Seventy or eighty points is about what separates third place from tenth.

It makes sense that this would show up on an agent test. When a model has to take thirty steps in a row, a careless choice at step four can spoil everything that follows. A little more thought early on is worth paying for. If you run long, unattended jobs, we'd start from the assumption that higher effort is worth it and make the cheaper settings prove otherwise.

## Where it mostly helps the invoice

Now look at what the last notch costs you in waiting. These times come from two sites that measure in their own ways, so treat them as approximate.

| Model | Extra-high effort | Max effort |
|---|---:|---:|
| Claude Opus 5.6 | 26 seconds | 132 seconds |
| GPT-6.3 Astra | 43 seconds | 168 seconds |
| Claude Fable 5.2 | 67 seconds | 244 seconds |

Going from the second-highest setting to the highest makes the wait between three and a half and five times longer. Opus 5.6 goes from under half a minute to more than two. For comparison, GPT-6.2 Astra on its medium setting was answering in about two and a half seconds.

And the reward for that patience? BenchLeader's first readings for [Opus 5.6](/models/claude-opus-5-6) were 90.5 at max and 88.2 one step down. That's 2.3 points, on an index with a stated margin of about five. You'd need a good deal of faith to call it an improvement at all.

So the same dial can be worth 80 points in one place and nothing you could measure in another. It depends on where you're turning it from, and on what you're asking the model to do.

## The curious case of "Wait"

A paper published in December throws some light on this, by taking apart one of the best-known tricks in the field.

The trick is called budget forcing. When a model signals that it's finished thinking, you delete the signal and write the word "Wait" instead. The model, finding that it has apparently just said "Wait", carries on and often re-examines its work. In the original research this was reported to lift a model's score on a set of competition maths problems by nearly seven points, and the idea spread quickly. It's charming, and it takes one line of code.

Luis Leal went back and tested it properly. He ran the same model on 150 problems, four times over, with up to four forced "Waits". The model did 28% more thinking. Its score went up by two-thirds of a point, and the uncertainty around that figure included zero.

What about the seven points? The original comparison used 30 problems. When Leal examined the published files, he found that the whole gain came down to two extra problems solved. Two out of thirty is 6.7%, and it's also well within what you'd get by running the same model twice.

That's worth dwelling on. Leal measured how often a model's mark on a problem simply flips between identical runs, with nothing changed. For the reasoning models he tested it was between 2.7% and 6.6% of the time. If you try two settings once each on a small set of questions, you can easily "discover" an improvement that's pure luck.

## Room matters, pushing doesn't

There's a positive finding in the same paper, and it's more useful than the debunking.

Though forcing the model to continue did almost nothing, cutting it off early did a lot of damage. When thinking was stopped at 2,000 tokens, the score fell by nearly 11 points. On one hard set of problems, raising the limit from about 8,000 tokens to 28,000 added seven points. On an easier set it added nothing.

Put those together and you get a sensible picture. A model needs enough room to finish its thought. How much room depends on how hard the problem is. Once it has enough, urging it to keep going doesn't make it wiser. In one small model, forcing made things worse, because it began repeating itself until it ran out of space.

People aren't so different. An hour is better than ten minutes for a hard exam question. Being made to sit there for a second hour after you've finished mostly leads to crossing out right answers.

We should add that this study was limited to maths and to models you can download, and that Leal couldn't fully reproduce the original starting score. The effort dials on commercial models may work differently inside. But the general lesson about room and luck should carry over.

## Choosing a setting

For quick, routine work, such as sorting messages, pulling names out of a document or tidying up an email, use low or medium. The problems don't need much room, and nobody wants to wait two minutes for a subject line.

For work with several moving parts, high is a sensible default. That covers most coding, planning and analysis where the answer has to satisfy a few conditions at once.

Keep the maximum for a short list of occasions: a bug that has beaten you twice, a security review, a long job you're leaving to run overnight. What those have in common is that being wrong is expensive and nobody is watching the clock.

## Finding out what it's worth to you

You can settle this for your own work in an afternoon. Take 30 real tasks and run them at medium. Mark each result as good enough or not. Take only the failures and run those at high, then take whatever still fails and run it at max.

You'll finish with a simple tally. If medium handled 24 of the 30, high rescued four and max rescued one, you know what each step is buying and can decide whether it's worth it.

One caution, given everything above. Run the failures twice at the *same* setting before you turn the dial. Some of them will pass the second time for no reason at all, and you don't want to pay extra for what a second attempt would have given you.

Many teams end up with a rule that looks a lot like that test: begin at medium, check the result automatically, and go up only when the check fails. Easy work stays quick, hard work gets the time it needs, and the bill reflects the difference.

And when you copy a model from the top of somebody's leaderboard, ours included, check which setting earned the score. If you're not planning to run it that way, you're not buying the model you read about.
