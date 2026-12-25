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
faq: What is the fastest capable AI model? | Gemini Helium has the best mix in our data: 240 tokens per second, a first answer in about 26 seconds and 55 on the Intelligence Index.
faq: Why does the same model feel slower on some days? | Shared services slow down when they are busy. Your location, the length of your prompt and the effort setting also change the wait.
---
Ask which AI model is the fastest and you'll get a confident answer from almost anyone. Ask what they mean by fast and the conversation slows down.

There are three separate things people have in mind. One is how long you wait before anything happens. Another is how quickly the words come once they've started. The third is how soon the whole job is finished. A model can be excellent at one of these and poor at the others, and picking on the wrong one is an easy way to end up disappointed.

## The wait before the first word

This is the pause between pressing Enter and seeing an answer begin. For models that reason, it includes all the thinking they do beforehand, which is why it can be surprisingly long.

{{bars Seconds to first answer at the tested effort | seconds | Muse Ember 1.1=13, Muse Wonder=24, Gemini Helium=26, Gemini 4 Neon=58, GPT-6.2 Sol=95, Claude Opus 5.6=132, GPT-6.3 Astra=168, Claude Fable 5.2=244}}

Those are seconds, at the high effort settings used by Artificial Analysis. Nearly three minutes for GPT-6.3 Astra. Just over four for Claude Fable 5.2. If you put either of them behind a chat window at that setting, most people would assume it had crashed.

In practice you wouldn't. Turning the effort down changes this figure more than anything else, and the same models can respond within a few seconds at a gentler setting. We've looked at [what you give up by doing that](/research/reasoning-effort-is-it-worth-it), and for simple requests it's often very little.

This is the number to care about whenever a person is sitting there waiting: chat, search, voice, anything with a blinking cursor.

## The rate of writing

Once the answer has started, a different figure takes over, usually given as tokens per second. A token is a short word or a piece of a longer one.

{{bars Output speed in tokens | per second | Gemini Helium=240, Claude Sonnet 5.6=161, Claude Opus 5.6=130, Gemini 4 Neon=127, Claude Opus 5.5=119, Claude Fable 5.2=110, Gemini 4 Carbon=94, GPT-6.3 Astra=53}}

[Gemini Helium](/models/gemini-helium) is well out in front, at 240 tokens a second. GPT-6.3 Astra trails at 53.

Before you write Astra off, consider how fast you read. An average adult gets through something like 250 words a minute, which works out at five or six tokens a second. Even the slowest model on this chart is writing at eight or nine times that speed. If a person is going to read the output as it appears, everything here is comfortably quick enough, and a higher number won't make any difference to them.

It does matter when nobody's reading along. If the model is producing a forty-page report, or converting a large codebase, or feeding its output into another program, the time adds up. At 53 tokens a second, 50,000 tokens takes about sixteen minutes. At 240, it's under four.

## The time until it's done

The third kind of speed is the one most people actually want, and it's the one you see quoted least.

| Model | Minutes per task | Intelligence Index |
|---|---:|---:|
| [Muse Ember 1.1](/models/muse-ember-1-1) | 6.3 | 37 |
| [GPT-6.2 Sol](/models/gpt-6-2-sol) | 11.5 | 54 |
| [Gemini Helium](/models/gemini-helium) | 11.8 | 55 |
| [GPT-6.3 Astra](/models/gpt-6-3-astra) | 16.5 | 61 |
| [Claude Opus 5.6](/models/claude-opus-5-6) | 26.0 | 65 |
| [Claude Fable 5.2](/models/claude-fable-5-2) | 51.0 | 62 |

These are average minutes to complete one of the tasks in the Artificial Analysis set, beginning to end. Apart from Fable, which we've added for contrast, nothing else in our data scores higher in less time than the models listed here.

Now put this table beside the previous chart. GPT-6.3 Astra was the slowest writer of the eight. Yet it completes a task in 16.5 minutes, while Claude Opus 5.6, which writes more than twice as fast, takes 26. The likely explanation is that Astra gets there with fewer words. A slow talker who comes straight to the point can finish before a fast one who thinks out loud.

It works in the other direction too. Kimi K3.1 Pro took an average of 40.5 minutes per task and scored 43. GPT-6.1 Terra took 17.3 and scored 47, and its tokens cost less. Nothing on either price list hints at the difference. If you'd picked Kimi for an overnight job with a couple of dozen tasks run one after another, you'd have come in the next morning to find a good part of the list still waiting.

## Matching the number to the job

| You are building | Look first at |
|---|---|
| A chat assistant | Time to first answer |
| Voice or live help | Time to first answer, at low effort |
| A report writer | Throughput |
| A coding agent | Minutes per task |
| An overnight batch | Cost per task, then minutes |

It's worth being honest with yourself about which of these you're building. A lot of teams optimise for the first word because it's what they notice when they try the system themselves. Then they deploy it on a job that runs unattended at two in the morning, where nobody will ever see the first word.

The reverse happens as well. Somebody chooses a model for its excellent task times, puts it behind a chat box, and discovers that users won't wait twenty seconds for a greeting.

## Making a slow model feel quick

If you've settled on a model for its quality and it's a bit slow, there's quite a lot you can do before you give up on it.

Show the words as they arrive. This is called streaming, and nearly every provider supports it. The total time doesn't change at all, but people are far more patient once something's moving on the screen.

Say what's going on. "Checking your last three orders" tells the user that the system is alive and doing something relevant. A spinning circle tells them nothing. If the model is using tools, you already know what it's doing at each step, so you might as well pass it on.

Send the easy questions elsewhere. Most systems get a stream of simple requests with a few hard ones mixed in. A quick, cheap model can deal with the first kind and hand over the second, and the average wait drops sharply.

Do things at the same time. If a job has four parts that don't depend on each other, there's no reason to run them one after another. This is often the biggest single gain available in agent work, and it costs nothing in quality.

Finally, look at how much you're sending. The model has to read the whole prompt before it can begin, so a long preamble is a tax on every request. System prompts tend to swell over time, as each new problem gets its own paragraph. An occasional clear-out is good for speed and for the bill.

## Testing it yourself

All the figures above are averages from other people's measurements, on their connections, with their prompts. Yours will differ. Distance from the provider's servers plays a part. So does time of day, since these are shared services and they slow down when everybody's using them.

If you're about to promise somebody a response time, run a proper check first. Send 100 realistic requests during your busiest hour. Then don't look at the average. Sort them and look at the slowest five.

Those are the ones your users will remember and complain about, and they can be many times worse than the typical case. A service that usually takes two seconds and occasionally takes forty will be described by everyone who uses it as slow. If the slow tail is unacceptable, a model with a slightly worse average and a steadier temperament might serve you better.

If you'd like a single recommendation to begin with, Gemini Helium has the best balance in our current data. It starts answering in about 26 seconds even at a high setting, writes faster than anything else we've listed, finishes tasks in under twelve minutes and scores 55 on the Intelligence Index. It isn't the cleverest model available. For most things where time matters, it's the one we'd try first.

After that, let the job decide. Work out which of the three speeds your users will actually feel, and ignore the other two until you've got that one right.
