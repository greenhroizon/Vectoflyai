---
seo: Speculative Decoding on MoE Models: Why It Can Slow Down
date: 2026-12-23
updated: 2026-12-25
order: 15
topic: cost-and-speed
alt: A run of arrows racing ahead with several faded and crossed out
title: The speed trick that made one model slower
description: Speculative decoding is meant to make AI faster. When researchers tried it on a popular mixture-of-experts model running on a Mac, it usually did the reverse.
source: Speculative Decoding for Mixture-of-Experts Models | https://arxiv.org/abs/2610.34440 | Read: main text and most appendices
source: Why Speculative Decoding Works Better Than Predicted on Sparse MoE Models | https://arxiv.org/abs/2610.38981 | Title and reference list seen; findings not summarised here
source: The Limits of Speculation | https://arxiv.org/abs/2609.22156 | Title and reference list seen; findings not summarised here
faq: Should I turn off speculative decoding? | Not automatically. If you run a mixture-of-experts model on your own machine, measure your speed with it on and off, then keep whichever is faster.
faq: Does this affect models I use through an API? | Only indirectly. The provider chooses and tunes the method. You would see it as faster or slower output.
source: Vectofly: our own result for this article | /our-studies#speculative-decoding-mixture-of-experts | Method and result; worked out from public figures on 25 December 2026
---
This one starts with something to do, because the answer depends on your computer and not on ours.

## The one-hour test

If you run AI models at home, you've probably been told to switch on speculative decoding. Check whether it's helping.

1. Pick about twenty prompts of the kind you really use. Include your main type of work. Code is easy to guess, being full of repeated names and stock phrases, and a short story isn't.
2. Run them all with speculation off. Note the tokens per second.
3. Switch it on with the guess length at one. Repeat with two, four and eight.
4. Do the whole thing three times, since other programs will disturb the results, and take the middle figure for each setting.
5. Use whichever was fastest. If that's "off", leave it off, however many forum posts tell you otherwise.

## Why it might be "off"

A study from October ran this sort of test on Qwen3-30B-A3B, a popular model, on an Apple M4 Max with the well-known llama.cpp software. A tiny Qwen model did the guessing.

| Setup | Median speed compared with no speculation |
|---|---:|
| No speculation | 1.00 |
| Guess 1 token ahead | 0.88 |
| Guess 8 tokens ahead | 0.52 |

At 1.00 you have ordinary speed. Guessing one token ahead was about 12% slower. Guessing eight ahead was close to half speed. In 33 of the 37 prompts with complete results, the fastest option was not to guess at all.

Read that figure carefully. Those are 37 prompts, on one model, on one machine. It's a clear result for that combination and a hint for others.

The spread between those rows is the reason for step three in the test. The penalty wasn't fixed. It grew with the length of the guess, so somebody who tried only the default setting could have come away thinking the whole idea was hopeless, or that it was harmless, depending on what the default happened to be.

## What the trick is

A language model writes one token at a time, a token being a word or part of one, and each needs a full pass through the model. With a big model, that means reading an enormous amount of data from memory for every few letters.

Speculative decoding brings in an assistant. A much smaller, quicker model guesses the next several tokens, and the big one checks all the guesses in a single pass. Correct guesses are kept. At the first mistake you throw away the rest and carry on. The output is just what the big model would have written alone, so it feels like a free lunch, and for many models it nearly is.

## Who pays for lunch

The trouble starts with a design called mixture of experts. These models are split into many parts, and each token uses only a few of them. That's how a very large model can run at a tolerable speed: most of it is idle at any moment.

In an ordinary model, eight guessed tokens all pass through the same machinery, so the data is loaded once. In a mixture of experts, each may want different parts. It's like sending one person to the shop for eight housemates. If they all want milk, it's a great system. If each wants something different from a different shop, you may as well have gone yourself.

You can usually tell which kind you've got from the name. "30B-A3B" means 30 billion parameters in total with about 3 billion active at once, which is a mixture of experts. If yours isn't one, most of this article doesn't apply to you and the trick probably works.

You can see now why the kind of text matters too. When the small model guesses badly, the big one has fetched a great many parts to check words it then throws away. When it guesses well, at least the shopping trip produced some shopping. Predictable text softens the penalty. It didn't soften it enough in this study, but your text isn't theirs.

We simulated the shopping. In a layer with 128 experts, where each token uses eight, how many different experts do you have to fetch?

| Tokens checked together | If each picks at random | If half are shared | If 90% are shared |
|---:|---:|---:|---:|
| 1 | 1.0× | 1.0× | 1.0× |
| 2 | 1.9× | 1.5× | 1.1× |
| 4 | 3.6× | 2.3× | 1.3× |
| 8 | 6.3× | 4.0× | 1.6× |

Checking eight tokens at random costs over six times the fetching of one, so nearly all the promised saving is gone before you start. If neighbouring tokens mostly want the same experts, the trick works again. Real models fall somewhere in between, which is why you have to measure.

## The software's share of the blame

You'd think a clever program would notice when several tokens need the same expert, load it once, and share it. The authors looked at how three popular engines actually behave, and on the short bursts used in speculation, they mostly don't. Each token's experts are handled separately, so the same data can be read more than once.

The reason turns out to be sensible. A version that shares the work does exist, but it has overheads of its own, and for very short bursts those cost more than the sharing saves. By the authors' measurements it starts to pay off only from around five to eight tokens per pass, and on some setups never.

So part of this could change with an update, and may have by the time you read it.

## Three things that make it worse

**A model that doesn't fit.** If part of it lives in ordinary memory or on disk, loading extra experts becomes very slow, and the penalty for guessing should grow.

**Company.** If several people share the machine, the software is probably already grouping their requests, and there's less idle capacity to use. The study tested one user at a time, so it can't say how much.

**An expectation set by somebody else's machine.** Fast graphics cards have plenty of memory bandwidth, and a laptop has much less. A setting recommended by someone with the first may be quite wrong for someone with the second. When you read a tip, look for the hardware before you look at the number.

## The argument isn't over

Another October paper has the cheerful title *Why Speculative Decoding Works Better Than Predicted on Sparse MoE Models*, and a third looks at the limits of the approach. We haven't read either closely enough to report on.

What we can say is that prediction is hard. The authors tried forecasting one model's behaviour from measurements of the others and were out by anything from 9% to 206%.

There's nothing wrong with speculative decoding. It's an elegant technique, and it has saved a great deal of time and electricity. What went wrong here is something that happens to most good advice as it's passed along. "This made ordinary models much faster on fast graphics cards" got shortened to "this makes models faster", and then to a tick-box that's on by default.

It's worth keeping your notes from the hour. Write down the model, the software version, the setting and the speed. The next time an update promises that everything is faster now, you can repeat the test in a quarter of the time and know whether it's true for you.

If your model is hosted by somebody else, you can skip all of this. The provider has made the choice, and our [leaderboard](/leaderboard) shows minutes per task wherever an independent lab has published them.
