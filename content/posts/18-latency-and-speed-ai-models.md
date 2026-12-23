---
title: Fast at what? The three speeds of an AI model
seo: Fastest AI Models: Latency, Throughput and Time per Task
description: Time to first answer, writing speed and time to finish are three different things. We show which models lead on each and when it matters.
date: 2026-12-23
order: 18
topic: cost-and-speed
alt: Three racing lanes with a different marker leading in each
source: Artificial Analysis model leaderboard | https://artificialanalysis.ai/leaderboards/models | Minutes per task and first-answer time at the tested effort, read 23 December 2026
source: BenchLeader | https://www.benchleader.com/ | Output tokens per second, read 22 December 2026
faq: What is the fastest capable AI model? | Gemini Helium has the best mix in our data: 240 tokens per second, a first answer in about 26 seconds and 55 on the Intelligence Index.
faq: Why does the same model feel slower on some days? | Shared services slow down when they are busy. Your location, the length of your prompt and the effort setting also change the wait.
---
"Which model is fastest?" has three answers, because a model can be quick in three separate ways. Mixing them up is an easy way to buy the wrong one.

## Speed one: how soon it starts

This is the wait between sending a request and seeing the first words of the answer. For reasoning models it includes the hidden thinking.

{{bars Seconds to first answer at the tested effort | seconds | Muse Ember 1.1=13, Muse Wonder=24, Gemini Helium=26, Gemini 4 Neon=58, GPT-6.2 Sol=95, Claude Opus 5.6=132, GPT-6.3 Astra=168, Claude Fable 5.2=244}}

These come from high effort settings, so they are long. At a lower setting the same models can respond in a few seconds. Our article on [reasoning effort](/research/reasoning-effort-is-it-worth-it) shows how much difference it makes.

**It matters most** for chat, search boxes, voice and anything else with a person waiting.

## Speed two: how quickly it writes

Once the answer starts, throughput takes over. It is measured in tokens per second.

{{bars Output speed in tokens | per second | Gemini Helium=240, Claude Sonnet 5.6=161, Claude Opus 5.6=130, Gemini 4 Neon=127, Claude Opus 5.5=119, Claude Fable 5.2=110, Gemini 4 Carbon=94, GPT-6.3 Astra=53}}

A person reads at around five to seven tokens per second, so even the slowest model here writes about eight times faster than you can read. For chat, everything on this chart is fast enough.

**It matters most** for long documents, large code changes, and jobs where another program is waiting for the full text.

## Speed three: how soon the job is done

This is the one most people care about, and the one least often quoted.

| Model | Minutes per task | Intelligence Index |
|---|---:|---:|
| [Muse Ember 1.1](/models/muse-ember-1-1) | 6.3 | 37 |
| [GPT-6.2 Sol](/models/gpt-6-2-sol) | 11.5 | 54 |
| [Gemini Helium](/models/gemini-helium) | 11.8 | 55 |
| [GPT-6.3 Astra](/models/gpt-6-3-astra) | 16.5 | 61 |
| [Claude Opus 5.6](/models/claude-opus-5-6) | 26.0 | 65 |
| [Claude Fable 5.2](/models/claude-fable-5-2) | 51.0 | 62 |

Those first five are the time frontier: nothing in our data scores higher in less time. Fable 5.2 is there for contrast.

Now compare the charts. GPT-6.3 Astra is the slowest writer on the second one, at 53 tokens per second. On finished tasks it beats Opus 5.6, which writes more than twice as fast. The likely reason is that Astra writes less to get there.

> Writing speed is how fast a model talks. Task time is how soon it stops needing to.

## The extreme case

Muse Glimmer 1.5 took 308 minutes per task in the same test, which is more than five hours. Its token price is low, at $0.30 in and $1.20 out, and nothing in the price list hints at that figure. If you had chosen it for an evening batch job on price alone, you would have found out the next morning.

## Which speed to optimise

| You are building | Look first at |
|---|---|
| A chat assistant | Time to first answer |
| Voice or live help | Time to first answer, at low effort |
| A report writer | Throughput |
| A coding agent | Minutes per task |
| An overnight batch | Cost per task, then minutes |

## Making a slow model feel faster

**Stream the answer.** Show words as they arrive. People tolerate a wait far better once something is happening.

**Say what is going on.** "Checking three documents" is better than a spinner.

**Split the work.** Let a quick model handle simple requests and pass on the hard ones.

**Run steps side by side.** If a job has four independent parts, send them together.

**Shorten the prompt.** The model reads all of it before it writes anything.

**Lower the effort setting,** then check whether quality really suffered. Often it did not.

## One last check

All of these figures are averages from someone else's tests. Networks, time of day and prompt length will change yours. Before you promise a response time to customers, run 100 requests at your busiest hour and look at the slowest five. Those are the ones people remember.
