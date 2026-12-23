---
title: The speed trick that slows some models down
seo: Speculative Decoding on MoE Models: Why It Can Slow Down
description: Speculative decoding is supposed to make AI models faster. On many mixture-of-experts setups, a recent study measured the opposite.
date: 2026-12-23
order: 15
topic: cost-and-speed
alt: A run of arrows racing ahead with several faded and crossed out
source: Speculative Decoding for Mixture-of-Experts Models | https://arxiv.org/abs/2610.34440 | Read in part
source: Why Speculative Decoding Works Better Than Predicted on Sparse MoE Models | https://arxiv.org/abs/2610.38981 | Title and reference list seen; findings not summarised here
source: The Limits of Speculation | https://arxiv.org/abs/2609.22156 | Title and reference list seen; findings not summarised here
faq: Should I turn off speculative decoding? | Not automatically. If you run a mixture-of-experts model on your own hardware, measure your speed with it on and off. For dense models on a graphics card, it often helps.
faq: Does this affect models I use through an API? | Only indirectly. The provider chooses and tunes the method. You would see it as faster or slower output.
---
Language models write one token at a time, and each token means a full trip through the model. Speculative decoding is a clever way round that. A quick, cheap method guesses the next few tokens. The big model then checks all of them in one pass. Good guesses are kept, and you gain time.

On ordinary models this works well, so many people switch it on by default. A study from October 2026 suggests they should check first if their model is a mixture of experts.

## Why experts complicate things

A mixture-of-experts model is divided into many parts, called experts. Each token uses only a few. The model can be huge while each step reads just a small slice of it. Many leading open-weight models are built this way.

Here is the catch. Checking one token means loading a few experts. Checking eight guessed tokens can mean loading many more, because each may need different ones. The saving from checking in a batch is eaten up by the extra reading.

If neighbouring tokens tend to need the *same* experts, a smart program can load each one once and share it. The study looked at whether the software does so.

## What was measured

| Setup | Median speed compared with no speculation |
|---|---:|
| No speculation | 1.00 |
| Guess 1 token ahead | 0.88 |
| Guess 8 tokens ahead | 0.52 |

A figure below 1 means slower. In the typical case, guessing eight tokens ahead cut the speed almost in half. Plain decoding was the fastest option in 33 of the 37 cases tested.

{{bars Median relative speed, where 1 is plain decoding | - | No speculation=1, One token ahead=0.88, Eight tokens ahead=0.52}}

> An optimisation is a claim about your hardware, your software and your model. Change one of them and the claim needs testing again.

## The software matters as much as the theory

The authors found that several popular engines, including versions of llama.cpp and MLX, process each token's experts separately during these short checking passes, so shared experts are loaded more than once. The program that does share the work turned out to be slower at very short lengths, which explains why nobody was using it there.

In other words, part of the slowdown is a property of today's software, not a law of nature. Newer versions may behave differently.

The question is not closed either. A second October paper is titled *Why Speculative Decoding Works Better Than Predicted on Sparse MoE Models*, and others look at the limits of the method. We have not reviewed them in depth. Their existence is a good reason not to treat one benchmark as the final word.

## How to test your own setup

1. Pick 20 prompts like the ones you really use. Code and prose behave differently, because code is easier to guess.
2. Run them with speculation off. Record tokens per second.
3. Run them with a draft length of 1, then 2, 4 and 8.
4. Repeat each run three times and use the middle value.
5. Keep the fastest setting, even if that turns out to be off.

It takes about an hour, and the result can be worth more than a hardware upgrade.

## Three settings that change the answer

**Where the model lives.** If it does not fit in graphics memory and spills into ordinary memory, loading extra experts becomes very slow, and the penalty grows.

**How many people share it.** On a busy server, requests are already grouped together. Speculation adds work to a machine that has none to spare.

**How predictable the text is.** Repetitive output leads to better guesses. Creative writing leads to more rejected ones, and a rejected guess is pure waste.

## The bigger point

Published speed figures come from a particular model on a particular machine. The ones quoted most often tend to come from dense models on fast graphics cards. If you run something else, you need your own numbers.

When you compare hosted models, look at measured speed instead of the technique behind it. Our [leaderboard](/leaderboard) shows minutes per task where an independent lab has published it.
