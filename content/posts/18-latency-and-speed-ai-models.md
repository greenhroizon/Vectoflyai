---
title: Fast at what? The three speeds of an AI model
seo: Fastest AI Models: Latency, Throughput and Time per Task
description: Time to first answer, writing speed and time to finish are three different things. We show which models lead on each and when it matters.
date: 2026-12-23
updated: 2026-12-25
note: On 25 December we removed an example about Muse Glimmer 1.5. The source had listed 308 minutes per task, and a later reading showed 10.9, so the first figure was probably a glitch.
order: 18
topic: cost-and-speed
alt: Three racing lanes with a different marker leading in each
source: Artificial Analysis model leaderboard | https://artificialanalysis.ai/leaderboards/models | Minutes per task and first-answer time at the tested effort, read 23 December 2026
source: BenchLeader | https://www.benchleader.com/ | Output tokens per second, read 22 December 2026
source: Vectofly: our own result for this article | /our-studies#latency-and-speed-ai-models | Method and result; worked out from public figures on 25 December 2026
---
**The short answer:** [Gemini Helium](/models/gemini-helium). It starts answering in about 26 seconds even at a high setting, writes at 240 tokens a second, finishes a task in under twelve minutes and scores 55 on the Intelligence Index. It isn't the cleverest model available. For most things where time matters, it's the one we'd try first.

**The long answer** is that "fast" means three things, and a model can be excellent at one and poor at the others.

| Speed | What it is | Who feels it | Leader among the models below |
|---|---|---|---|
| Start | Seconds before the first word | Anyone watching a cursor | Muse Ember 1.1 |
| Pace | Tokens written per second | Programs waiting for long output | Gemini Helium |
| Finish | Minutes until the job is done | Whoever needs the result | Muse Ember 1.1 |

## Start

{{bars Seconds to first answer at the tested effort | seconds | Muse Ember 1.1=13, Muse Wonder=24, Gemini Helium=26, Gemini 4 Neon=58, GPT-6.2 Sol=95, Claude Opus 5.6=132, GPT-6.3 Astra=168, Claude Fable 5.2=244}}

Those are at the high effort settings Artificial Analysis uses, and they include the thinking a model does before it speaks. Nearly three minutes for GPT-6.3 Astra. Just over four for Claude Fable 5.2. Behind a chat window at that setting, most people would assume it had crashed.

You wouldn't run it that way. Turning the effort down changes this figure more than anything else, and for simple requests [you often give up very little](/research/reasoning-effort-is-it-worth-it).

This is the number for chat, search, voice and anything else with a blinking cursor. If you're comparing suppliers for one of those, ask what setting their quoted time was measured at. "Under a second" and "nearly three minutes" can both be true of the same model.

## Pace

{{bars Output speed in tokens | per second | Gemini Helium=240, Claude Sonnet 5.6=161, Claude Opus 5.6=130, Gemini 4 Neon=127, Claude Opus 5.5=119, Claude Fable 5.2=110, Gemini 4 Carbon=94, GPT-6.3 Astra=53}}

Before you write Astra off for its 53, consider how fast you read. An average adult gets through something like 250 words a minute, which is five or six tokens a second. Even the slowest model here writes at eight or nine times that. If a person is reading along, everything on this chart is quick enough.

It matters when nobody's reading. At 53 tokens a second, 50,000 tokens takes about sixteen minutes. At 240, it's under four.

It also matters when the output goes straight into another program, because then every step waits for the one before. Ten steps that each write 5,000 tokens is the same sixteen minutes, only harder to notice, since no single step looks slow.

## Finish

| Model | Minutes per task | Intelligence Index |
|---|---:|---:|
| [Muse Ember 1.1](/models/muse-ember-1-1) | 6.3 | 37 |
| [GPT-6.2 Sol](/models/gpt-6-2-sol) | 11.5 | 54 |
| [Gemini Helium](/models/gemini-helium) | 11.8 | 55 |
| [GPT-6.3 Astra](/models/gpt-6-3-astra) | 16.5 | 61 |
| [Claude Opus 5.6](/models/claude-opus-5-6) | 26.0 | 65 |
| [Claude Fable 5.2](/models/claude-fable-5-2) | 51.0 | 62 |

This is the speed most people want and the one you see quoted least. Apart from Fable, added for contrast, nothing else in our data scores higher in less time than the models listed here.

Put it beside the last chart. Astra was the slowest writer of the eight, yet it finishes in 16.5 minutes while Claude Opus 5.6, which writes more than twice as fast, takes 26. A slow talker who comes straight to the point can beat a fast one who thinks out loud.

It works the other way too. Kimi K3.1 Pro took an average of 40.5 minutes and scored 43. GPT-6.1 Terra took 17.3 and scored 47, for less per token. Nothing on either price list hints at it.

If you'd picked Kimi for an overnight job with a couple of dozen tasks run one after another, you'd have come in the next morning to find a good part of the list still waiting. That's the kind of surprise this third number exists to prevent. When a provider doesn't publish it, time ten of your own jobs from start to finish with a stopwatch. It's crude, and it's better than either of the other two figures.

## Can you guess one speed from another?

We checked, with the 29 models that have both a start time and a finish time. The two are related, with a rank correlation of 0.68, and there are plenty of exceptions. A better surprise is how little of the job the first wait accounts for. For GPT-6.3 Astra it's 17% of the total, the most of any model. For Muse Wonder and ERNIE 5.5 Flash it's about 2%.

Quality costs time as well, though less strictly than you'd think. The correlation between score and minutes per task is only 0.48. Slow and clever often go together. They don't have to.

## Which one is yours?

| You are building | Look first at |
|---|---|
| A chat assistant | Time to first answer |
| Voice or live help | Time to first answer, at low effort |
| A report writer | Throughput |
| A coding agent | Minutes per task |
| An overnight batch | Cost per task, then minutes |

Be honest about this. A lot of teams optimise for the first word because it's what they notice when they try the system themselves, then deploy it on a job that runs at two in the morning, where nobody will ever see it.

The reverse happens as well. Somebody chooses a model for its excellent task times, puts it behind a chat box and discovers that users won't wait twenty seconds for a greeting. Write down which row you're in before you look at any chart. It takes a minute, and it stops you being impressed by the wrong one.

## Stuck with a slow one?

In order of effort, least first:

You don't have to replace it. Users judge speed partly by the clock and partly by whether anything seems to be happening, and you control the second one.

*Stream the answer.* The total time doesn't change, but people are far more patient once something's moving.

*Say what's going on.* "Checking your last three orders" beats a spinning circle.

*Trim the prompt.* The model reads all of it before it can begin, and system prompts swell over time.

*Run independent parts at the same time.* This is often the biggest single gain in agent work, and it costs nothing in quality.

*Send easy questions to a quicker model.* The average wait drops sharply.

*Offer something at once.* If the full answer takes a minute, give a one-line reply straight away and let the detail follow. People will wait quite happily for the second half of something they already have the first half of.

## Before you promise anybody a number

Averages are the easiest number to find and the least useful one to quote.

Ask yourself what you'd be promising. "It usually takes two seconds" and "it never takes more than ten" are different commitments, and customers hear the second even when you've said the first.

Every figure here is an average from somebody else's connection. Send 100 realistic requests in your busiest hour. Don't look at the average. Sort them and look at the slowest five, because those are the ones your users will remember. A service that usually takes two seconds and occasionally takes forty will be described by everyone who uses it as slow.

Do the test again after a month. Providers move models around, traffic grows, and the figure you promised in the spring may no longer be true in the summer.

Distance from the provider's servers plays a part, and so does the time of day, since these are shared services and they slow down when everybody's using them. If the slow tail turns out to be unacceptable, a model with a slightly worse average and a steadier temperament may serve you better. You won't find that in any ranking, ours included. You'll find it in your hundred requests.
